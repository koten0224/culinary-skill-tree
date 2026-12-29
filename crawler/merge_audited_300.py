#!/usr/bin/env python3
"""
Merge all 6 semantically audited batches (300 dishes total) into data/dishes.js,
normalize parentName tier labels and canonical skill ordering, and generate
crawler/audit_300_report.md.
"""

import json
import re
import subprocess
from collections import Counter
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
DISHES_JS_PATH = ROOT_DIR / "data" / "dishes.js"
BATCH_DIR = ROOT_DIR / "crawler" / "audit_batches"
REPORT_MD_PATH = ROOT_DIR / "crawler" / "audit_300_report.md"
GRADED_JSON_PATH = ROOT_DIR / "crawler" / "batch_300_graded.json"

SKILL_ORDER = ["刀工", "備料", "火候", "煎炒", "蒸燉", "炸烤", "調味", "湯汁", "塑形", "統籌"]
LEVEL_NAMES = ["未入門", "入門", "初級", "中級", "高級", "大成"]
VALID_TAGS = [
    "中式家常", "台式", "川菜", "粵菜／閩菜", "江浙／魯豫", "日式", "西式／法餐",
    "快手熱炒", "燉滷煲湯", "蒸烤油炸", "麵點主食", "國宴功夫菜", "韓式／南洋",
    "烘焙甜點", "懶人簡化",
]


def load_base_data():
    """Load current JS files and separate the original 60 core+lazy dishes from the 300 batch."""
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


def is_original_60(dish):
    did = dish["id"]
    m_std = re.match(r"^d([1-5])-(\d+)$", did)
    if m_std and int(m_std.group(2)) <= 10:
        return True
    m_lazy = re.match(r"^lazy-(\d+)$", did)
    if m_lazy and int(m_lazy.group(1)) <= 10:
        return True
    return False


def serialize_dishes_js(dish_tags, tier_meta, dishes):
    return (
        "(function (app) {\n"
        f"  app.DISH_TAGS = {json.dumps(dish_tags, ensure_ascii=False, indent=2)};\n\n"
        f"  app.TIER_META = {json.dumps(tier_meta, ensure_ascii=False, indent=2)};\n\n"
        f"  app.DISHES = {json.dumps(dishes, ensure_ascii=False, indent=2)};\n"
        "})(window.CulinaryApp = window.CulinaryApp || {});\n"
    )


def main():
    base = load_base_data()
    original_60 = [d for d in base["DISHES"] if is_original_60(d)]
    assert len(original_60) == 60, f"Expected 60 original dishes, got {len(original_60)}"
    ultimate_6 = base["ULTIMATE_DISHES"]

    orig_300 = json.loads(GRADED_JSON_PATH.read_text(encoding="utf-8"))
    orig_by_url = {d["recipeUrl"].rstrip("/"): d for d in orig_300}

    # Build lookup for parentName tier suffix normalization
    parent_tier_lookup = {d["name"]: d["tier"] for d in original_60 if not d.get("isLazy")}

    audited_300 = []
    for b in range(1, 7):
        p = BATCH_DIR / f"batch_{b}_audited.json"
        chunk = json.loads(p.read_text(encoding="utf-8"))
        assert len(chunk) == 50, f"Batch {b} has {len(chunk)} items"
        audited_300.extend(chunk)

    assert len(audited_300) == 300

    # Check name collisions against original 60 + Ultimate 6
    orig_names = {d["name"] for d in original_60 + ultimate_6}
    collisions = [d["name"] for d in audited_300 if d["name"] in orig_names]
    if collisions:
        print("NOTE: Name collisions with original 66:", collisions)

    # Counters starting after original 60
    tier_max_num = Counter()
    tier_max_std_idx = Counter()
    max_lazy_idx = 0

    for d in original_60:
        t = d["tier"]
        tier_max_num[t] = max(tier_max_num[t], d["num"])
        m_std = re.match(r"^d(\d+)-(\d+)$", d["id"])
        if m_std:
            tier_max_std_idx[int(m_std.group(1))] = max(tier_max_std_idx[int(m_std.group(1))], int(m_std.group(2)))
        m_lazy = re.match(r"^lazy-(\d+)$", d["id"])
        if m_lazy:
            max_lazy_idx = max(max_lazy_idx, int(m_lazy.group(1)))

    final_300 = []
    report_rows = []
    tier_before = Counter()
    tier_after = Counter()
    stats = Counter()

    for item in audited_300:
        url_key = item["recipeUrl"].rstrip("/")
        before = orig_by_url[url_key]

        tier = int(item["tier"])
        reqs = {k: int(item["reqs"][k]) for k in SKILL_ORDER if k in item["reqs"]}
        assert reqs, f"Empty reqs on {item['name']}"
        assert max(reqs.values()) == tier, f"max(reqs) != tier on {item['name']}: {reqs} vs {tier}"
        assert 1 <= tier <= 5, f"Bad tier {tier} on {item['name']}"

        is_lazy = bool(item.get("isLazy", False))
        tags = [t for t in item["tags"] if t in VALID_TAGS]
        assert len(tags) == len(item["tags"]), f"Invalid tags on {item['name']}: {item['tags']}"
        assert is_lazy == ("懶人簡化" in tags), f"isLazy/tag mismatch on {item['name']}"
        if is_lazy:
            assert tier <= 3, f"Lazy tier > 3 on {item['name']}"

        # Normalize parentName with tier label if present
        parent_name = item.get("parentName") if is_lazy else None
        if parent_name:
            base_pname = re.sub(r"（[^）]+）$", "", parent_name).strip()
            if base_pname in parent_tier_lookup and not re.search(r"（(?:入門|初級|中級|高級|大成)）$", parent_name):
                parent_name = f"{base_pname}（{LEVEL_NAMES[parent_tier_lookup[base_pname]]}）"

        # Assign fresh consistent ID & sequential num per tier
        tier_max_num[tier] += 1
        if is_lazy:
            max_lazy_idx += 1
            new_id = f"lazy-{max_lazy_idx}"
        else:
            tier_max_std_idx[tier] += 1
            new_id = f"d{tier}-{tier_max_std_idx[tier]}"

        # If exact name collides with an original 66 dish, append subtle qualifier
        final_name = item["name"].strip()
        if final_name in orig_names:
            final_name = f"{final_name}（家常變奏）"

        entry = {
            "id": new_id,
            "tier": tier,
            "num": tier_max_num[tier],
            "name": final_name,
        }
        if is_lazy:
            entry["isLazy"] = True
            if parent_name:
                entry["parentName"] = parent_name
        entry.update({
            "analysis": item["analysis"].strip(),
            "reqs": reqs,
            "tags": tags,
            "recipeSource": item["recipeSource"],
            "recipeTitle": item["recipeTitle"],
            "recipeUrl": item["recipeUrl"],
        })
        final_300.append(entry)

        # Track stats
        tier_before[before["tier"]] += 1
        tier_after[tier] += 1
        t_chg = before["tier"] != tier
        l_chg = bool(before.get("isLazy", False)) != is_lazy
        r_chg = before["reqs"] != reqs
        g_chg = set(before["tags"]) != set(tags)
        n_chg = before["name"] != final_name
        if t_chg:
            stats["tier_changed"] += 1
            stats["tier_up" if tier > before["tier"] else "tier_down"] += 1
        if l_chg:
            stats["lazy_changed"] += 1
            stats["lazy_added" if is_lazy else "lazy_removed"] += 1
        if r_chg:
            stats["reqs_changed"] += 1
        if g_chg:
            stats["tags_changed"] += 1
        if n_chg:
            stats["name_changed"] += 1

        report_rows.append({
            "index": item["index"],
            "id": new_id,
            "beforeName": before["name"],
            "afterName": final_name,
            "beforeTier": before["tier"],
            "afterTier": tier,
            "beforeLazy": bool(before.get("isLazy", False)),
            "afterLazy": is_lazy,
            "auditChange": item.get("auditChange", ""),
            "t_chg": t_chg,
            "l_chg": l_chg,
        })

    # Write updated data/dishes.js
    merged_dishes = original_60 + final_300
    merged_dishes.sort(key=lambda d: (d["tier"], d["num"]))
    DISHES_JS_PATH.write_text(
        serialize_dishes_js(VALID_TAGS, base["TIER_META"], merged_dishes),
        encoding="utf-8",
    )

    # Update crawler/batch_300_graded.json with the audited 300 records
    GRADED_JSON_PATH.write_text(json.dumps(final_300, ensure_ascii=False, indent=2), encoding="utf-8")

    # Generate crawler/audit_300_report.md
    lines = [
        "# 新增 300 道料理全數語意分級稽核報告",
        "",
        "本報告彙整對新增 300 道實爬料理逐道對照真實食材、製作步驟與 `data/skills.js`（10 項技能 Lv.1～Lv.5）進行語意稽核與修正之結果。",
        "",
        "## 一、總體修正統計（共 300 道）",
        "",
        "| 稽核項目 | 異動筆數 | 說明 |",
        "| :--- | :---: | :--- |",
        f"| **技能需求（`reqs`）校正** | **{stats['reqs_changed']}** / 300 | 修正正則誤觸發、剔除無關技能、對照實際工序補齊/調整等級 |",
        f"| **料理總階（`tier`）異動** | **{stats['tier_changed']}** / 300 | 下修 {stats['tier_down']} 道（消除家常菜虛高）、上修 {stats['tier_up']} 道（還原發酵烘焙／長時慢燉／煙燻等真實難度） |",
        f"| **懶人狀態（`isLazy`）校正** | **{stats['lazy_changed']}** / 300 | 補判真簡化版 {stats['lazy_added']} 道、取消誤判 {stats['lazy_removed']} 道 |",
        f"| **分類標籤（`tags`）校正** | **{stats['tags_changed']}** / 300 | 修正「味醂→日式」「塔香→烘焙甜點」「甜不辣天婦羅→日式炸物」等誤判 |",
        f"| **菜名（`name`）清理還原** | **{stats['name_changed']}** / 300 | 去除行銷口號、品牌名、Emoji、重複括號，還原被前綴截斷的菜名 |",
        "",
        "## 二、300 道新增料理分階分布變化",
        "",
        "| 階級 | 稽核前（規則初判） | 稽核後（逐道語意審查） | 差異 |",
        "| :--- | :---: | :---: | :---: |",
    ]
    for t in [1, 2, 3, 4, 5]:
        b_cnt, a_cnt = tier_before[t], tier_after[t]
        diff = a_cnt - b_cnt
        diff_str = f"+{diff}" if diff > 0 else str(diff)
        if b_cnt or a_cnt:
            lines.append(f"| 第 {t} 階（{LEVEL_NAMES[t]}） | {b_cnt} | **{a_cnt}** | {diff_str} |")

    total_by_tier = Counter(d["tier"] for d in merged_dishes + ultimate_6)
    total_lazy = sum(1 for d in merged_dishes if d.get("isLazy"))
    lines.extend([
        "",
        "## 三、資料庫更新後全體分布（共 366 道）",
        "",
        f"- **標準版（Tier 1～5）**：{len(merged_dishes) - total_lazy} 道",
        f"- **懶人簡化版（`#懶人簡化`）**：{total_lazy} 道（原 10 道 ＋ 新增 {total_lazy - 10} 道）",
        f"- **終極 Ultimate（Tier 6）**：{len(ultimate_6)} 道",
        f"- **各階總數**：入門 `{total_by_tier[1]}` · 初級 `{total_by_tier[2]}` · 中級 `{total_by_tier[3]}` · 高級 `{total_by_tier[4]}` · 大成 `{total_by_tier[5]}` · 終極 `{total_by_tier[6]}`",
        "",
        "## 四、階級或懶人狀態異動清單（共 "
        + str(sum(1 for r in report_rows if r["t_chg"] or r["l_chg"]))
        + " 道）",
        "",
        "| # | ID | 菜名（修正後） | 階級變化 | 懶人變化 | 稽核修正摘要 |",
        "| :-: | :--- | :--- | :---: | :---: | :--- |",
    ])

    for r in report_rows:
        if not (r["t_chg"] or r["l_chg"]):
            continue
        t_str = f"T{r['beforeTier']}→**T{r['afterTier']}**" if r["t_chg"] else f"T{r['afterTier']}"
        if r["l_chg"]:
            l_str = "標準→**懶人**" if r["afterLazy"] else "懶人→**標準**"
        else:
            l_str = "懶人" if r["afterLazy"] else "標準"
        note = r["auditChange"].replace("|", "／")
        lines.append(f"| {r['index']} | `{r['id']}` | {r['afterName']} | {t_str} | {l_str} | {note} |")

    REPORT_MD_PATH.write_text("\n".join(lines) + "\n", encoding="utf-8")

    print("MERGE OK!")
    print(f"Total dishes in data/dishes.js: {len(merged_dishes)} (+ {len(ultimate_6)} Ultimate = {len(merged_dishes) + len(ultimate_6)})")
    print(f"All-dish tiers: {dict(sorted(total_by_tier.items()))}")
    print(f"Total lazy: {total_lazy} (new lazy: {total_lazy - 10})")
    print(f"Audit stats: {dict(stats)}")
    print(f"Wrote report: {REPORT_MD_PATH}")


if __name__ == "__main__":
    main()
