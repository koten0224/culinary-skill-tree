#!/usr/bin/env python3
"""
Lazy / Simplified Recipe Crawler & Skill-Downgrade Analyzer
Searches iCook for genuine lazy/simplified variants (電鍋版, 氣炸鍋版, 冷凍酥皮版, 免油炸版, 懶人版)
of Tier 2-5 dishes, inspects their actual JSON-LD steps/ingredients to determine which
difficult techniques are skipped, computes downgraded skill requirements & downgraded tier,
and outputs crawler/lazy_variants.json ready to be included in the menu.
"""

import json
import re
import subprocess
import time
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from html import unescape
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
CRAWLER_DIR = Path(__file__).resolve().parent
USER_AGENT = "CulinarySkillTreeCrawler/1.1 (+https://github.com/koten0224/culinary-skill-tree)"

LAZY_TARGETS = [
    {
        "parentId": "d2-2",
        "variantName": "紅燒肉（電鍋懶人版）",
        "query": "電鍋 紅燒肉",
        "must": ["紅燒肉"],
        "lazyHint": ["電鍋", "懶人", "一鍋"],
        "skipRules": ["電鍋免顧火慢燉，火候與蒸燉各降 1 階，免炒糖色"],
    },
    {
        "parentId": "d2-5",
        "variantName": "糖醋排骨（免油炸懶人版）",
        "query": "免炸 糖醋排骨",
        "must": ["糖醋排骨"],
        "lazyHint": ["免炸", "懶人", "不油炸", "平底鍋", "電鍋"],
        "skipRules": ["改以平底鍋煎熟或電鍋悶煮取代深油炸，省去油溫控管"],
    },
    {
        "parentId": "d3-1",
        "variantName": "麻婆豆腐（懶人快手版）",
        "query": "懶人 麻婆豆腐",
        "must": ["麻婆豆腐"],
        "lazyHint": ["懶人", "簡易", "快速", "零失敗"],
        "skipRules": ["省去三次勾芡與繁複紅油煸炒，一次勾薄芡快速完成"],
    },
    {
        "parentId": "d3-6",
        "variantName": "香煎鮭魚佐荷蘭醬（懶人版）",
        "query": "荷蘭醬 鮭魚 懶人",
        "must": ["荷蘭醬", "鮭魚"],
        "lazyHint": ["懶人", "簡單", "簡易"],
        "skipRules": ["以快手簡化版荷蘭醬取代隔水慢打澄清奶油，大幅降低乳化失敗風險"],
    },
    {
        "parentId": "d3-8",
        "variantName": "東坡肉（電鍋簡化版）",
        "query": "電鍋 東坡肉",
        "must": ["東坡肉"],
        "lazyHint": ["電鍋", "懶人", "簡易"],
        "skipRules": ["以電鍋蒸燉取代砂鍋極微火看顧，省去綁草繩與烙皮工序"],
    },
    {
        "parentId": "d4-4",
        "variantName": "威靈頓牛排（冷凍酥皮簡化版）",
        "query": "威靈頓牛排 酥皮",
        "must": ["威靈頓"],
        "lazyHint": ["酥皮", "簡易", "簡單", "氣炸"],
        "skipRules": ["使用市售冷凍起酥片省去自製千層開酥，只需掌握煎牛排、炒乾蘑菇泥與烘烤"],
    },
    {
        "parentId": "d4-5",
        "variantName": "脆皮燒肉（氣炸鍋懶人版）",
        "query": "氣炸鍋 脆皮燒肉",
        "must": ["脆皮燒肉"],
        "lazyHint": ["氣炸", "懶人", "簡易"],
        "skipRules": ["以氣炸鍋定溫定時取代多段烤箱爆皮，大幅降低溫控門檻"],
    },
    {
        "parentId": "d4-9",
        "variantName": "法式可頌（市售酥皮簡化版）",
        "query": "酥皮 可頌",
        "must": ["可頌"],
        "lazyHint": ["酥皮", "簡單", "懶人", "氣炸"],
        "skipRules": ["改用市售冷凍酥皮裁切捲起烘烤，完全省去低溫發酵與三折開酥"],
    },
    {
        "parentId": "d4-10",
        "variantName": "佛跳牆（電鍋簡化版）",
        "query": "電鍋 佛跳牆",
        "must": ["佛跳牆"],
        "lazyHint": ["電鍋", "簡易", "懶人"],
        "skipRules": ["改用常見熟料／簡易泡發乾貨與現成高湯入電鍋燉煮，免多日分批漲發"],
    },
    {
        "parentId": "d3-4",
        "variantName": "紅燒牛肉麵（電鍋免炒糖色懶人版）",
        "query": "電鍋 紅燒牛肉麵",
        "must": ["牛肉麵"],
        "lazyHint": ["電鍋", "懶人", "簡易", "免滷包"],
        "skipRules": ["電鍋一鍵燉牛腩並省略炒糖色，只需基本焯水爆香與煮麵組裝"],
    },
]


def load_parent_dishes():
    script = r"""
    const fs = require('fs'), vm = require('vm'), path = require('path');
    const root = process.argv[1];
    const ctx = { window: {} };
    vm.createContext(ctx);
    for (const f of ['data/skills.js', 'data/dishes.js', 'data/finale.js']) {
      vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx);
    }
    console.log(JSON.stringify(ctx.window.CulinaryApp.DISHES));
    """
    out = subprocess.check_output(["node", "-e", script, str(ROOT_DIR)], text=True)
    return {d["id"]: d for d in json.loads(out)}


def fetch_url(url, timeout=12):
    req = urllib.request.Request(
        url,
        headers={"User-Agent": USER_AGENT, "Accept-Language": "zh-TW,zh;q=0.9"},
    )
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.geturl(), r.read().decode("utf-8", "ignore")


def extract_jsonld_recipe(html):
    for raw in re.findall(r'<script[^>]*type=["\']application/ld\+json["\'][^>]*>([\s\S]*?)</script>', html, re.I):
        try:
            data = json.loads(raw.strip())
        except Exception:
            continue
        items = data.get("@graph", [data]) if isinstance(data, dict) else (data if isinstance(data, list) else [])
        for it in items:
            if not isinstance(it, dict):
                continue
            t = it.get("@type")
            if t == "Recipe" or (isinstance(t, list) and "Recipe" in t):
                steps = []
                for s in it.get("recipeInstructions", []):
                    if isinstance(s, str):
                        steps.append(s)
                    elif isinstance(s, dict) and s.get("text"):
                        steps.append(s["text"])
                return {
                    "title": unescape(str(it.get("name", ""))).strip(),
                    "ingredients": [unescape(str(x)).strip() for x in it.get("recipeIngredient", []) if x],
                    "steps": [unescape(re.sub(r"<[^>]+>", "", str(x))).strip() for x in steps if x],
                }
    return None


def downgrade_requirements(parent, target, crawled):
    """Analyze crawled lazy recipe text to compute downgraded skill requirements and tier."""
    full_text = " ".join([crawled["title"]] + crawled["ingredients"] + crawled["steps"])
    uses_rice_cooker = bool(re.search(r"電鍋|電子鍋|萬用鍋", full_text))
    uses_air_fryer = bool(re.search(r"氣炸", full_text))
    uses_store_pastry = bool(re.search(r"冷凍酥皮|起酥片|市售酥皮|酥皮", full_text))
    skips_deep_fry = bool(re.search(r"免炸|不油炸|免油炸", full_text)) or (
        "炸烤" in parent["reqs"] and not re.search(r"油鍋|炸至|油炸", full_text) and not uses_air_fryer
    )
    uses_instant_stock = bool(re.search(r"高湯塊|雞湯塊|市售高湯|滷包|免滷包", full_text))

    new_reqs = {}
    reasons = []

    for skill, lv in parent["reqs"].items():
        new_lv = max(1, lv - 1)  # baseline lazy simplification reduces skill requirement by 1

        if skill == "塑形" and uses_store_pastry:
            new_lv = 1
            reasons.append("改用冷凍起酥片（塑形降至入門）")
        elif skill in ("火候", "蒸燉") and uses_rice_cooker:
            new_lv = max(1, lv - 2) if lv >= 3 else 1
            reasons.append(f"改用電鍋定時加熱（{skill}大幅降階）")
        elif skill in ("火候", "炸烤") and uses_air_fryer:
            new_lv = max(1, lv - 2) if lv >= 4 else max(1, lv - 1)
            reasons.append(f"改用氣炸鍋定溫烘烤（{skill}降階）")
        elif skill == "炸烤" and skips_deep_fry:
            reasons.append("省略深油炸步驟（移除炸烤要求）")
            continue
        elif skill == "湯汁" and uses_instant_stock:
            new_lv = 1
            reasons.append("使用現成湯底或省去繁複熬煮（湯汁降至入門）")
        elif skill == "統籌":
            new_lv = max(1, lv - 2) if lv >= 3 else 1

        new_reqs[skill] = new_lv

    # Determine downgraded tier from max required skill level (strictly lower than parent tier)
    max_req = max(new_reqs.values()) if new_reqs else 1
    new_tier = min(parent["tier"] - 1, max_req)
    new_tier = max(1, new_tier)

    # Cap individual requirements so they don't exceed the downgraded tier
    for k in list(new_reqs.keys()):
        if new_reqs[k] > new_tier:
            new_reqs[k] = new_tier

    return new_tier, new_reqs, list(dict.fromkeys(reasons))


def crawl_lazy_one(target, parents):
    parent = parents[target["parentId"]]
    search_url = "https://icook.tw/search/" + urllib.parse.quote(target["query"]) + "/"
    try:
        _, html = fetch_url(search_url)
    except Exception:
        return None

    links = list(dict.fromkeys(re.findall(r'href="(/recipes/\d+)"', html)))
    best = None
    best_score = -999
    for rel in links[:6]:
        time.sleep(0.18)
        try:
            final_url, rhtml = fetch_url("https://icook.tw" + rel)
        except Exception:
            continue
        rec = extract_jsonld_recipe(rhtml)
        if not rec or not rec["steps"]:
            continue
        title = rec["title"]
        if not all(m in title for m in target["must"]):
            continue
        sc = 10 + sum(8 for h in target["lazyHint"] if h in title) + min(len(rec["steps"]), 12)
        if sc > best_score:
            best_score = sc
            best = {"source": "愛料理 iCook", "url": final_url, **rec}

    if not best:
        return None

    new_tier, new_reqs, reasons = downgrade_requirements(parent, target, best)
    return {
        "parentId": parent["id"],
        "parentName": parent["name"],
        "parentTier": parent["tier"],
        "variantName": target["variantName"],
        "newTier": new_tier,
        "newReqs": new_reqs,
        "downgradeReasons": reasons or target["skipRules"],
        "skipSummary": target["skipRules"][0],
        "crawled": best,
    }


def main():
    parents = load_parent_dishes()
    results = []
    with ThreadPoolExecutor(max_workers=4) as pool:
        futs = [pool.submit(crawl_lazy_one, t, parents) for t in LAZY_TARGETS]
        for fut in as_completed(futs):
            r = fut.result()
            if r:
                results.append(r)
                print(f"FOUND: {r['variantName']} (Tier {r['parentTier']} -> Tier {r['newTier']}) | {r['crawled']['title']} | {r['crawled']['url']}")

    out_path = CRAWLER_DIR / "lazy_variants.json"
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(results, f, ensure_ascii=False, indent=2)
    print(f"\nSaved {len(results)} lazy variants to {out_path}")


if __name__ == "__main__":
    main()
