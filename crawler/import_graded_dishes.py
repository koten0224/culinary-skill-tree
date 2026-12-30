#!/usr/bin/env python3
"""
Subagent Batch Preparation & Validated Database Importer

Replaces rule-based regex grading. All skill/tier/lazy/tag grading is performed
semantically by subagents following `.agents/skills/skill-tier-grading/SKILL.md`.

Modes:
  1) Prepare raw crawled recipes into clean batches for parallel subagent grading:
     python3 crawler/import_graded_dishes.py --prepare crawler/batch_raw.json --limit 300 --batch-size 50 --out-dir crawler/audit_batches

  2) Validate subagent-graded JSON files and import into data/dishes.js:
     python3 crawler/import_graded_dishes.py --import crawler/audit_batches/batch_*_graded.json --write
"""

import argparse
import json
import re
import subprocess
from collections import Counter
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
DISHES_JS_PATH = ROOT_DIR / "data" / "dishes.js"
VALIDATION_RULES_PATH = ROOT_DIR / "data" / "validation-rules.json"
VENDOR_MONGORY_PATH = ROOT_DIR / "vendor" / "mongory.js"

SKILL_ORDER = ["刀工", "備料", "火候", "煎炒", "蒸燉", "炸烤", "調味", "湯汁", "塑形", "統籌"]
VALID_SKILLS = set(SKILL_ORDER)
LEVEL_NAMES = ["未入門", "入門", "初級", "中級", "高級", "大成"]

# Hard non-dish exclusions only (pet food, infant puree, non-recipe promos)
NON_DISH_TITLE_PATTERNS = [
    r"狗狗|貓咪|毛孩|寵物|鮮食犬",
    r"副食品|寶寶泥|月齡|\d+M\+|\d+m\+",
    r"抽獎|開箱|團購|試吃|優惠|免運|食譜募集|活動",
]


def load_existing_data():
    script = r"""
    const fs = require('fs'), vm = require('vm'), path = require('path');
    const root = process.argv[1];
    const ctx = { window: {} };
    vm.createContext(ctx);
    for (const f of ['data/skills.js', 'data/dishes.js', 'data/finale.js']) {
      vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx);
    }
    console.log(JSON.stringify({
      DISH_TAGS: ctx.window.CulinaryApp.DISH_TAGS,
      TIER_META: ctx.window.CulinaryApp.TIER_META,
      DISHES: ctx.window.CulinaryApp.DISHES,
      ULTIMATE_DISHES: ctx.window.CulinaryApp.ULTIMATE_DISHES
    }));
    """
    out = subprocess.check_output(["node", "-e", script, str(ROOT_DIR)], text=True)
    return json.loads(out)


def serialize_dishes_js(dish_tags, tier_meta, dishes):
    return (
        "(function (app) {\n"
        f"  app.DISH_TAGS = {json.dumps(dish_tags, ensure_ascii=False, indent=2)};\n\n"
        f"  app.TIER_META = {json.dumps(tier_meta, ensure_ascii=False, indent=2)};\n\n"
        f"  app.DISHES = {json.dumps(dishes, ensure_ascii=False, indent=2)};\n"
        "})(window.CulinaryApp = window.CulinaryApp || {});\n"
    )


def prepare_batches(input_paths, limit, batch_size, out_dir, prefix):
    existing = load_existing_data()
    existing_urls = {
        d.get("recipeUrl", "").rstrip("/")
        for d in existing["DISHES"] + existing["ULTIMATE_DISHES"]
    }

    raw_items = []
    for p in input_paths:
        payload = json.loads(Path(p).read_text(encoding="utf-8"))
        rows = payload.get("results", payload) if isinstance(payload, dict) else payload
        raw_items.extend([r for r in rows if r.get("status", "found") == "found"])

    seen_urls = set(existing_urls)
    selected = []
    skipped = Counter()

    for r in raw_items:
        if limit and len(selected) >= limit:
            break
        url = (r.get("url") or r.get("recipeUrl") or "").rstrip("/")
        title = (r.get("title") or r.get("recipeTitle") or "").strip()
        ings = r.get("ingredients") or r.get("rawIngredients") or []
        steps = r.get("steps") or r.get("rawSteps") or []

        if not url.startswith("https://") or url in seen_urls:
            skipped["duplicate_or_bad_url"] += 1
            continue
        is_wiki = "wikipedia.org" in url
        if not title or len(steps) < 2 or (not is_wiki and len(ings) < 2):
            skipped["incomplete_recipe"] += 1
            continue
        if any(re.search(pat, title, re.I) for pat in NON_DISH_TITLE_PATTERNS):
            skipped["non_dish"] += 1
            continue

        seen_urls.add(url)
        selected.append({
            "index": len(selected) + 1,
            "recipeSource": r.get("source") or r.get("recipeSource") or "愛料理 iCook",
            "recipeTitle": title,
            "recipeUrl": r.get("url") or r.get("recipeUrl"),
            "rawIngredients": ings,
            "rawSteps": steps,
        })

    out_path = Path(out_dir)
    out_path.mkdir(parents=True, exist_ok=True)
    batch_files = []
    for i in range(0, len(selected), batch_size):
        chunk = selected[i : i + batch_size]
        b_idx = (i // batch_size) + 1
        fp = out_path / f"{prefix}batch_{b_idx}_input.json"
        fp.write_text(json.dumps(chunk, ensure_ascii=False, indent=2), encoding="utf-8")
        batch_files.append(fp)
        print(f"Wrote {fp} ({len(chunk)} dishes, idx {chunk[0]['index']}..{chunk[-1]['index']})")

    print(f"Prepared {len(selected)} recipes into {len(batch_files)} batch(es) (skipped: {dict(skipped)})")


def run_shared_mongory_rules(entries):
    """Validate dishes against shared cross-language data/validation-rules.json via Mongory."""
    if not VALIDATION_RULES_PATH.exists():
        return []
    rules_doc = json.loads(VALIDATION_RULES_PATH.read_text(encoding="utf-8"))
    rules = rules_doc.get("rules", [])
    if not rules:
        return []

    # Try native mongory-py first if installed; otherwise execute the exact same JSON rules via node_modules/mongory-js (fallback: vendor/mongory.js)
    try:
        import mongory  # type: ignore
        violations = []
        for r in rules:
            matcher = mongory.compile(r["condition"])
            bad = [d.get("id") or d.get("name") for d in entries if matcher.match(d)]
            if bad:
                violations.append(f"Mongory rule '{r['id']}' matched {len(bad)} dishes (e.g. {bad[0]})")
        return violations
    except Exception:
        pass

    node_pkg_exists = (ROOT_DIR / "node_modules" / "mongory-js").exists()
    if not node_pkg_exists and not VENDOR_MONGORY_PATH.exists():
        return []

    script = r"""
    const fs = require("fs");
    let Mongory;
    try {
      Mongory = require("mongory-js");
    } catch {
      Mongory = require(process.argv[1]);
    }
    const rules = JSON.parse(fs.readFileSync(process.argv[2], "utf8")).rules || [];
    const entries = JSON.parse(fs.readFileSync(0, "utf8"));
    const violations = [];
    for (const r of rules) {
      const m = Mongory.mongory.compile(r.condition);
      const bad = entries.filter(d => m.match(d));
      if (bad.length > 0) {
        violations.push(`Mongory rule '${r.id}' matched ${bad.length} dishes (e.g. ${bad[0].id || bad[0].name})`);
      }
    }
    console.log(JSON.stringify(violations));
    """
    out = subprocess.check_output(
        ["node", "-e", script, str(VENDOR_MONGORY_PATH), str(VALIDATION_RULES_PATH)],
        cwd=str(ROOT_DIR),
        input=json.dumps(entries, ensure_ascii=False),
        text=True,
    )
    return json.loads(out)


def import_graded(input_paths, write, allow_tiers=None, tier_caps=None):
    existing = load_existing_data()
    valid_tags = list(existing["DISH_TAGS"])
    valid_tag_set = set(valid_tags)
    existing_dishes = existing["DISHES"]
    ultimate_dishes = existing["ULTIMATE_DISHES"]

    seen_urls = {d.get("recipeUrl", "").rstrip("/") for d in existing_dishes + ultimate_dishes}
    seen_names = {d["name"] for d in existing_dishes + ultimate_dishes}
    parent_tier_lookup = {d["name"]: d["tier"] for d in existing_dishes if not d.get("isLazy")}

    # Next ID & per-tier num counters
    tier_max_num = Counter()
    tier_max_std_idx = Counter()
    max_lazy_idx = 0
    for d in existing_dishes:
        t = d["tier"]
        tier_max_num[t] = max(tier_max_num[t], d["num"])
        m_std = re.match(r"^d(\d+)-(\d+)$", d["id"])
        if m_std:
            tier_max_std_idx[int(m_std.group(1))] = max(tier_max_std_idx[int(m_std.group(1))], int(m_std.group(2)))
        m_lazy = re.match(r"^lazy-(\d+)$", d["id"])
        if m_lazy:
            max_lazy_idx = max(max_lazy_idx, int(m_lazy.group(1)))

    graded_items = []
    for p in input_paths:
        chunk = json.loads(Path(p).read_text(encoding="utf-8"))
        if isinstance(chunk, dict) and "results" in chunk:
            chunk = chunk["results"]
        graded_items.extend(chunk)

    new_entries = []
    disambiguated = []
    filtered_out = Counter()
    added_by_tier = Counter()
    errors = []

    for idx, item in enumerate(graded_items, 1):
        label = f"item#{idx} ({item.get('name', '?')})"
        url = (item.get("recipeUrl") or "").strip()
        url_key = url.rstrip("/")
        if not url.startswith("https://"):
            errors.append(f"{label}: invalid recipeUrl '{url}'")
            continue
        if url_key in seen_urls:
            errors.append(f"{label}: duplicate recipeUrl '{url}'")
            continue

        name = (item.get("name") or "").strip()
        analysis = (item.get("analysis") or "").strip()
        if not name or not analysis:
            errors.append(f"{label}: missing name or analysis")
            continue

        reqs_raw = item.get("reqs") or {}
        if not isinstance(reqs_raw, dict) or len(reqs_raw) < 2:
            errors.append(f"{label}: reqs must contain at least 2 skills")
            continue

        bad_skills = [k for k in reqs_raw if k not in VALID_SKILLS]
        if bad_skills:
            errors.append(f"{label}: unknown skills {bad_skills}")
            continue

        reqs = {k: int(reqs_raw[k]) for k in SKILL_ORDER if k in reqs_raw}
        if any(lv < 1 or lv > 5 for lv in reqs.values()):
            errors.append(f"{label}: skill level out of 1..5 in {reqs}")
            continue

        tier = int(item.get("tier", 0))
        if tier < 1 or tier > 5:
            errors.append(f"{label}: tier must be 1..5 (got {tier})")
            continue
        if max(reqs.values()) != tier:
            errors.append(f"{label}: max(reqs)={max(reqs.values())} != tier={tier}")
            continue

        is_lazy = bool(item.get("isLazy", False))
        tags = item.get("tags") or []
        bad_tags = [t for t in tags if t not in valid_tag_set]
        if not tags or bad_tags:
            errors.append(f"{label}: invalid or empty tags {tags}")
            continue
        if is_lazy != ("懶人簡化" in tags):
            errors.append(f"{label}: isLazy={is_lazy} mismatch with tags={tags}")
            continue
        if is_lazy and tier > 3:
            errors.append(f"{label}: lazy dish tier {tier} > 3")
            continue

        if allow_tiers and tier not in allow_tiers:
            filtered_out[f"tier_{tier}_excluded"] += 1
            continue
        if tier_caps and tier in tier_caps and added_by_tier[tier] >= tier_caps[tier]:
            filtered_out[f"tier_{tier}_capped"] += 1
            continue

        parent_name = item.get("parentName") if is_lazy else None
        if parent_name:
            base_pname = re.sub(r"（[^）]+）$", "", parent_name).strip()
            if base_pname in parent_tier_lookup and not re.search(r"（(?:入門|初級|中級|高級|大成)）$", parent_name):
                parent_name = f"{base_pname}（{LEVEL_NAMES[parent_tier_lookup[base_pname]]}）"

        final_name = name
        if final_name in seen_names:
            orig_name = final_name
            m_paren = re.match(r"^(.+)（([^）]+)）$", final_name)
            suffix_idx = 2
            if m_paren:
                base, note = m_paren.group(1), m_paren.group(2)
                cand = f"{base}（{note}・變奏）"
                while cand in seen_names:
                    cand = f"{base}（{note}・變奏 {suffix_idx}）"
                    suffix_idx += 1
            else:
                cand = f"{final_name}（風味變奏）"
                while cand in seen_names:
                    cand = f"{final_name}（風味變奏 {suffix_idx}）"
                    suffix_idx += 1
            final_name = cand
            disambiguated.append((orig_name, final_name))

        seen_urls.add(url_key)
        seen_names.add(final_name)
        added_by_tier[tier] += 1

        tier_max_num[tier] += 1
        if is_lazy:
            max_lazy_idx += 1
            dish_id = f"lazy-{max_lazy_idx}"
        else:
            tier_max_std_idx[tier] += 1
            dish_id = f"d{tier}-{tier_max_std_idx[tier]}"

        entry = {
            "id": dish_id,
            "tier": tier,
            "num": tier_max_num[tier],
            "name": final_name,
        }
        if is_lazy:
            entry["isLazy"] = True
            if parent_name:
                entry["parentName"] = parent_name
        entry.update({
            "analysis": analysis,
            "reqs": reqs,
            "tags": tags,
            "recipeSource": item.get("recipeSource") or "愛料理 iCook",
            "recipeTitle": item.get("recipeTitle") or final_name,
            "recipeUrl": url,
        })
        new_entries.append(entry)

    if errors:
        print(f"VALIDATION FAILED ({len(errors)} errors):")
        for e in errors[:20]:
            print("  -", e)
        raise SystemExit(1)

    # Cross-language mongory-spec validation using shared data/validation-rules.json
    mongory_violations = run_shared_mongory_rules(new_entries)
    if mongory_violations:
        print(f"MONGORY RULE VALIDATION FAILED ({len(mongory_violations)} rules violated):")
        for v in mongory_violations:
            print("  -", v)
        raise SystemExit(1)

    tier_dist = Counter(d["tier"] for d in new_entries)
    lazy_cnt = sum(1 for d in new_entries if d.get("isLazy"))
    print(f"VALIDATED {len(new_entries)} subagent-graded dishes: tiers={dict(sorted(tier_dist.items()))}, lazy={lazy_cnt}")
    if filtered_out:
        print(f"Filtered by tier quota: {dict(filtered_out)}")
    if disambiguated:
        print(f"Disambiguated {len(disambiguated)} duplicate names: {disambiguated}")

    if write:
        merged = existing_dishes + new_entries
        merged.sort(key=lambda d: (d["tier"], d["num"]))
        DISHES_JS_PATH.write_text(
            serialize_dishes_js(valid_tags, existing["TIER_META"], merged),
            encoding="utf-8",
        )
        print(f"Wrote {DISHES_JS_PATH}: total DISHES={len(merged)} (+ {len(ultimate_dishes)} Ultimate = {len(merged) + len(ultimate_dishes)})")
    else:
        print("Dry-run only (pass --write to update data/dishes.js).")


def main():
    parser = argparse.ArgumentParser(description="Prepare raw batches for subagent grading or import graded JSON into data/dishes.js.")
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--prepare", nargs="+", metavar="RAW_JSON", help="Raw crawled JSON file(s) to clean and split into subagent batches.")
    mode.add_argument("--import", dest="import_files", nargs="+", metavar="GRADED_JSON", help="Subagent-graded JSON file(s) to validate and import.")

    parser.add_argument("--limit", type=int, default=0, help="Optional max dishes to prepare (0 = all).")
    parser.add_argument("--batch-size", type=int, default=50, help="Dishes per subagent batch (default: 50).")
    parser.add_argument("--out-dir", default="crawler/audit_batches", help="Output directory for prepared batches.")
    parser.add_argument("--prefix", default="", help="Optional filename prefix for prepared batches.")
    parser.add_argument("--allow-tiers", nargs="*", type=int, default=None, help="Optional subset of tiers (1..5) to import.")
    parser.add_argument("--tier-cap", nargs="*", default=None, help="Optional max imported dishes per tier, e.g. 1:300 4:55.")
    parser.add_argument("--write", action="store_true", help="Write validated dishes to data/dishes.js (for --import mode).")

    args = parser.parse_args()
    if args.prepare:
        prepare_batches(args.prepare, args.limit, args.batch_size, args.out_dir, args.prefix)
    else:
        allow_tiers = set(args.allow_tiers) if args.allow_tiers else None
        tier_caps = {}
        for spec in args.tier_cap or []:
            t_str, cap_str = spec.split(":", 1)
            tier_caps[int(t_str)] = int(cap_str)
        import_graded(args.import_files, args.write, allow_tiers=allow_tiers, tier_caps=tier_caps or None)


if __name__ == "__main__":
    main()
