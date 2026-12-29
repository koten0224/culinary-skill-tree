#!/usr/bin/env python3
"""
Culinary Skill Tree - Multi-Source Recipe Crawler & Accuracy Auditor
Crawls real recipe pages (Schema.org JSON-LD from iCook, Cookpad Taiwan, BBC Good Food,
plus official MediaWiki API fallback for classical banquet/haute cuisine) for all 56 dishes,
saves structured recipe data, and generates an audit report verifying descriptions and tiers.
"""

import json
import re
import subprocess
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from html import unescape
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
CRAWLER_DIR = Path(__file__).resolve().parent
USER_AGENT = "CulinarySkillTreeCrawler/1.1 (+https://github.com/koten0224/culinary-skill-tree)"

WIKI_LOCK = threading.Lock()
LAST_WIKI_TS = 0.0

# Per-dish search strategy:
# - icook: query on icook.tw
# - cookpad: query on cookpad.com/tw
# - bbc: query on bbcgoodfood.com
# - wiki: (lang, exact_title) on wikipedia.org
# - must: list of substrings where at least one MUST appear in the matched recipe title
# - reject: list of substrings that disqualify off-target / simplified variants
# - order: optional explicit source priority list (default: ['icook', 'cookpad', 'bbc', 'wiki'])
QUERY_MAP = {
    "d1-1": {"icook": "番茄炒蛋", "must": ["番茄", "蛋"]},
    "d1-2": {"icook": "蒜炒空心菜", "must": ["空心菜", "青菜", "高麗菜"]},
    "d1-3": {"icook": "蔥花蛋", "must": ["蔥花蛋", "荷包蛋"], "reject": ["干貝", "蝦", "蚵"]},
    "d1-4": {"icook": "豆腐味噌湯", "cookpad": "豆腐味噌湯", "must": ["豆腐"], "reject": ["魚湯", "鮭魚", "豬肉"]},
    "d1-5": {"icook": "蛋炒飯", "must": ["蛋炒飯"], "reject": ["豬排", "蝦仁", "牛肉", "鮭魚", "排骨"]},
    "d1-6": {"icook": "電鍋瓜仔肉", "must": ["瓜仔肉"]},
    "d1-7": {"icook": "親子丼", "must": ["親子丼"], "reject": ["定食"]},
    "d1-8": {"icook": "香煎雞腿排", "must": ["雞腿排"], "reject": ["玉米濃湯", "便當"]},
    "d1-9": {"icook": "蒜香烤時蔬", "cookpad": "烤時蔬", "must": ["烤時蔬", "烤蔬菜"], "reject": ["鵝肝", "火腿", "鮭魚", "雞"]},
    "d1-10": {"icook": "蘿蔔排骨湯", "must": ["蘿蔔", "排骨"]},

    "d2-1": {"icook": "青椒肉絲", "must": ["青椒肉絲"]},
    "d2-2": {"icook": "紅燒肉", "must": ["紅燒肉", "紅燒五花"]},
    "d2-3": {"icook": "清蒸鱸魚", "must": ["清蒸鱸魚", "蒸鱸魚"]},
    "d2-4": {"icook": "日式茶碗蒸", "must": ["茶碗蒸"]},
    "d2-5": {"icook": "糖醋排骨", "must": ["糖醋排骨"]},
    "d2-6": {"icook": "日式炸豬排", "must": ["炸豬排"]},
    "d2-7": {"icook": "三杯雞", "must": ["三杯雞"]},
    "d2-8": {"icook": "酸辣湯", "must": ["酸辣湯"]},
    "d2-9": {"icook": "蔥油餅", "must": ["蔥油餅"]},
    "d2-10": {"icook": "滷肉飯", "must": ["滷肉飯", "肉燥"]},

    "d3-1": {"icook": "麻婆豆腐", "must": ["麻婆豆腐"]},
    "d3-2": {"icook": "宮保雞丁", "must": ["宮保雞丁"]},
    "d3-3": {"icook": "魚香肉絲", "must": ["魚香肉絲"]},
    "d3-4": {"icook": "紅燒牛肉麵", "must": ["牛肉麵"]},
    "d3-5": {"cookpad": "爆炒腰花", "icook": "炒豬腰", "order": ["cookpad", "icook"], "must": ["腰花", "豬腰"], "reject": ["素"]},
    "d3-6": {"bbc": "salmon tarragon hollandaise", "cookpad": "荷蘭醬 鮭魚", "order": ["bbc", "cookpad"], "must": ["salmon", "hollandaise", "荷蘭醬"]},
    "d3-7": {"cookpad": "炸蝦天婦羅", "icook": "天婦羅 炸蝦", "order": ["cookpad", "icook"], "must": ["天婦羅", "炸蝦"], "reject": ["餐盒", "飯糰"]},
    "d3-8": {"icook": "東坡肉", "must": ["東坡肉"]},
    "d3-9": {"icook": "手工小籠包", "must": ["小籠包"]},
    "d3-10": {"bbc": "ultimate spaghetti carbonara", "order": ["bbc"], "must": ["carbonara"]},

    "d4-1": {"icook": "松鼠黃魚", "must": ["松鼠"]},
    "d4-2": {"icook": "油爆雙脆", "must": ["雙脆"]},
    "d4-3": {"icook": "清燉獅子頭", "must": ["獅子頭"]},
    "d4-4": {"icook": "威靈頓牛排", "bbc": "beef wellington", "must": ["威靈頓", "wellington"]},
    "d4-5": {"icook": "脆皮燒肉", "must": ["脆皮燒肉"]},
    "d4-6": {"icook": "蔥燒海參", "must": ["海參"]},
    "d4-7": {"wiki": ("zh", "九转大肠"), "order": ["wiki"]},
    "d4-8": {"wiki": ("en", "Consommé"), "order": ["wiki"]},
    "d4-9": {"bbc": "croissants", "order": ["bbc"], "must": ["croissant"], "reject": ["salmon", "scramble", "pudding"]},
    "d4-10": {"icook": "佛跳牆", "must": ["佛跳牆"]},

    "d5-1": {"icook": "文思豆腐", "wiki": ("zh", "文思豆腐"), "must": ["文思豆腐"]},
    "d5-2": {"wiki": ("zh", "三不沾"), "order": ["wiki"]},
    "d5-3": {"icook": "北京烤鴨", "wiki": ("zh", "北京烤鴨"), "must": ["烤鴨"]},
    "d5-4": {"icook": "八寶鴨", "wiki": ("zh", "八寶鴨"), "must": ["八寶鴨"]},
    "d5-5": {"wiki": ("zh", "扬州菜"), "order": ["wiki"]},
    "d5-6": {"wiki": ("zh", "川菜"), "order": ["wiki"]},
    "d5-7": {"wiki": ("zh", "龙须面"), "order": ["wiki"]},
    "d5-8": {"wiki": ("en", "Pâté en croûte"), "order": ["wiki"]},
    "d5-9": {"wiki": ("zh", "江南百花雞"), "order": ["wiki"]},
    "d5-10": {"cookpad": "一番出汁", "wiki": ("zh", "懷石料理"), "order": ["cookpad", "wiki"], "must": ["出汁", "高湯"]},

    # Tier 6: Ultimate
    "special-ksbc": {"wiki": ("zh", "开水白菜"), "order": ["wiki"]},
    "ult-2": {"wiki": ("zh", "鸡豆花"), "order": ["wiki"]},
    "ult-3": {"wiki": ("zh", "燒乳豬"), "order": ["wiki"]},
    "ult-4": {"wiki": ("zh", "淮扬菜"), "order": ["wiki"]},
    "ult-5": {"wiki": ("fr", "Lièvre à la royale"), "order": ["wiki"]},
    "ult-6": {"cookpad": "握壽司", "wiki": ("zh", "寿司"), "order": ["cookpad", "wiki"], "must": ["壽司", "握壽司"], "reject": ["素", "餐肉", "便當"]},
}

TECHNIQUE_PATTERNS = {
    "刀工": [r"切絲|切丁|切片|滾刀|劃刀|花刀|去骨|脫骨|片開|細切|剁|切碎|薄片|slice|julienne|debone|fillet|chop"],
    "備料": [r"焯水|汆燙|川燙|去腥|醃|上漿|泡發|漲發|風乾|血水|去筋|吐沙|洗淨|brine|marinate|blanch|cure"],
    "火候": [r"大火|中火|小火|微火|油溫|餘溫|微沸|靜置|回溫|°C|℃|simmer|medium heat|high heat|rest"],
    "煎炒": [r"翻炒|爆炒|滑炒|乾煸|熱鍋|煎至|翻面|煸|爆香|炒散|stir-fry|sear|sauté|pan-fry|fry"],
    "蒸燉": [r"清蒸|電鍋|蒸熟|紅燒|燉|滷|燜|煨|煮沸|水煮|steam|braise|stew|poach|boil"],
    "炸烤": [r"油炸|炸至|複炸|搶酥|掛糊|裹粉|麵包糠|烤箱|氣炸|烘烤|炭火|炙烤|deep-fry|bake|roast|oven"],
    "調味": [r"鹽|醬油|糖|醋|米酒|味醂|花椒|豆瓣|胡椒|香料|調味|試味|season|vinegar|soy sauce|wine|salt|pepper"],
    "湯汁": [r"高湯|勾芡|太白粉水|糖色|乳化|收汁|掃湯|肉茸|出汁|醬汁|dashi|stock|consommé|sauce|emulsif|glaze|hollandaise"],
    "塑形": [r"揉麵|醒麵|發酵|擀|開酥|摔打|打水|上勁|絞肉|肉餡|過篩|捲|捆|捏|knead|ferment|laminat|fold|shape|roll|dough"],
}

SIMPLIFIED_KEYWORDS = ["懶人", "電鍋版", "微波", "簡易", "快速版", "3分鐘", "一鍋到底", "免炸", "偽"]


def load_dishes_from_js():
    script = r"""
    const fs = require('fs'), vm = require('vm'), path = require('path');
    const root = process.argv[1];
    const ctx = { window: {} };
    vm.createContext(ctx);
    for (const f of ['data/skills.js', 'data/dishes.js', 'data/finale.js']) {
      vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx);
    }
    const all = [...ctx.window.CulinaryApp.DISHES, ...ctx.window.CulinaryApp.ULTIMATE_DISHES];
    console.log(JSON.stringify(all));
    """
    out = subprocess.check_output(["node", "-e", script, str(ROOT_DIR)], text=True)
    return json.loads(out)


def fetch_url(url, timeout=12):
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": USER_AGENT,
            "Accept-Language": "zh-TW,zh;q=0.9,en;q=0.8",
        },
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.status, resp.geturl(), resp.read().decode("utf-8", "ignore")


def title_passes(title, cfg):
    low = title.lower()
    for bad in cfg.get("reject", []):
        if bad.lower() in low:
            return False
    must = cfg.get("must", [])
    if must and not any(m.lower() in low for m in must):
        return False
    return True


def extract_jsonld_recipe(html):
    scripts = re.findall(r'<script[^>]*type=["\']application/ld\+json["\'][^>]*>([\s\S]*?)</script>', html, re.I)
    for raw in scripts:
        raw = raw.strip()
        if not raw:
            continue
        try:
            data = json.loads(raw)
        except Exception:
            continue

        candidates = []
        if isinstance(data, list):
            candidates.extend(data)
        elif isinstance(data, dict):
            if "@graph" in data and isinstance(data["@graph"], list):
                candidates.extend(data["@graph"])
            candidates.append(data)

        for item in candidates:
            if not isinstance(item, dict):
                continue
            t = item.get("@type")
            is_recipe = (t == "Recipe") or (isinstance(t, list) and "Recipe" in t)
            if is_recipe:
                steps = []
                raw_steps = item.get("recipeInstructions", [])
                if isinstance(raw_steps, str):
                    steps = [raw_steps]
                elif isinstance(raw_steps, list):
                    for s in raw_steps:
                        if isinstance(s, str):
                            steps.append(s)
                        elif isinstance(s, dict):
                            if s.get("text"):
                                steps.append(s["text"])
                            elif isinstance(s.get("itemListElement"), list):
                                for sub in s["itemListElement"]:
                                    if isinstance(sub, dict) and sub.get("text"):
                                        steps.append(sub["text"])
                ings = item.get("recipeIngredient", [])
                if not isinstance(ings, list):
                    ings = []
                return {
                    "title": unescape(str(item.get("name", ""))).strip(),
                    "totalTime": item.get("totalTime") or item.get("cookTime") or "",
                    "ingredients": [unescape(str(x)).strip() for x in ings if x],
                    "steps": [unescape(re.sub(r"<[^>]+>", "", str(x))).strip() for x in steps if x],
                }
    return None


def score_recipe(rec, query, dish_tier):
    title = rec["title"]
    score = 10.0
    for tok in [t for t in re.split(r"\s+", query) if t]:
        if tok.lower() in title.lower():
            score += 8.0
    if dish_tier >= 3 and any(k in title for k in SIMPLIFIED_KEYWORDS):
        score -= 12.0
    score += min(len(rec["steps"]), 15) * 1.1 + min(len(rec["ingredients"]), 15) * 0.7
    return score


def search_icook(query, dish_tier, cfg):
    search_url = "https://icook.tw/search/" + urllib.parse.quote(query) + "/"
    try:
        _, _, html = fetch_url(search_url)
    except Exception:
        return None

    links = list(dict.fromkeys(re.findall(r'href="(/recipes/\d+)"', html)))
    best, best_score = None, -999.0
    for rel in links[:7]:
        url = "https://icook.tw" + rel
        time.sleep(0.18)
        try:
            _, final_url, rhtml = fetch_url(url)
        except Exception:
            continue
        rec = extract_jsonld_recipe(rhtml)
        if not rec or not rec["steps"] or not title_passes(rec["title"], cfg):
            continue
        sc = score_recipe(rec, query, dish_tier)
        if sc > best_score:
            best_score = sc
            best = {"source": "愛料理 iCook", "url": final_url, **rec}
    return best


def search_cookpad(query, dish_tier, cfg):
    search_url = "https://cookpad.com/tw/%E6%90%9C%E5%B0%8B/" + urllib.parse.quote(query)
    try:
        _, _, html = fetch_url(search_url)
    except Exception:
        return None

    links = list(dict.fromkeys(re.findall(r'href="(/tw/%E9%A3%9F%E8%AD%9C/\d+)"', html)))
    best, best_score = None, -999.0
    for rel in links[:6]:
        url = "https://cookpad.com" + rel
        time.sleep(0.22)
        try:
            _, final_url, rhtml = fetch_url(url)
        except Exception:
            continue
        rec = extract_jsonld_recipe(rhtml)
        if not rec or not rec["steps"] or not title_passes(rec["title"], cfg):
            continue
        sc = score_recipe(rec, query, dish_tier)
        if sc > best_score:
            best_score = sc
            best = {"source": "Cookpad 台灣", "url": final_url, **rec}
    return best


def search_bbc(query, dish_tier, cfg):
    search_url = "https://www.bbcgoodfood.com/search?q=" + urllib.parse.quote(query)
    try:
        _, _, html = fetch_url(search_url)
    except Exception:
        return None

    links = [
        l for l in dict.fromkeys(re.findall(r'href="(https://www\.bbcgoodfood\.com/recipes/[a-z0-9-]+)"', html))
        if "/collection/" not in l and "/category/" not in l
    ]
    best, best_score = None, -999.0
    for rurl in links[:5]:
        time.sleep(0.2)
        try:
            _, final_url, rhtml = fetch_url(rurl)
        except Exception:
            continue
        rec = extract_jsonld_recipe(rhtml)
        if not rec or not rec["steps"] or not title_passes(rec["title"], cfg):
            continue
        sc = score_recipe(rec, query, dish_tier)
        if sc > best_score:
            best_score = sc
            best = {"source": "BBC Good Food", "url": final_url, **rec}
    return best


def fetch_wikipedia(lang, title):
    global LAST_WIKI_TS
    with WIKI_LOCK:
        wait = 0.65 - (time.time() - LAST_WIKI_TS)
        if wait > 0:
            time.sleep(wait)
        LAST_WIKI_TS = time.time()
        api = (
            f"https://{lang}.wikipedia.org/w/api.php?action=query&prop=extracts|info"
            f"&inprop=url&explaintext=1&redirects=1&titles={urllib.parse.quote(title)}&format=json"
        )
        try:
            _, _, raw = fetch_url(api)
            data = json.loads(raw)
        except Exception:
            return None

    pages = data.get("query", {}).get("pages", {})
    pg = next(iter(pages.values()), None)
    if not pg or "missing" in pg:
        return None
    extract = pg.get("extract", "").strip()
    if not extract:
        return None
    paragraphs = [p.strip() for p in extract.split("\n") if len(p.strip()) > 15]
    lang_label = {"zh": "中文維基百科", "en": "English Wikipedia", "fr": "Wikipédia (FR)"}.get(lang, "Wikipedia")
    return {
        "source": f"{lang_label}（工藝條目）",
        "url": pg.get("fullurl"),
        "title": pg.get("title", title),
        "totalTime": "",
        "ingredients": [],
        "steps": paragraphs[:8],
    }


def analyze_recipe_vs_dish(dish, crawled):
    full_text = " ".join([crawled.get("title", "")] + crawled.get("ingredients", []) + crawled.get("steps", []))
    detected = [sk for sk, pats in TECHNIQUE_PATTERNS.items() if any(re.search(p, full_text, re.I) for p in pats)]

    current_skills = set(dish["reqs"].keys())
    detected_set = set(detected)
    extra = sorted(detected_set - current_skills)
    missing = sorted(current_skills - detected_set)
    step_count = len(crawled.get("steps", []))
    ing_count = len(crawled.get("ingredients", []))

    notes = []
    if "維基百科" in crawled["source"] or "Wikipedia" in crawled["source"] or "Wikipédia" in crawled["source"]:
        notes.append("經典名菜工藝條目核對")
    else:
        notes.append(f"實爬食譜含 {ing_count} 食材、{step_count} 步驟")
    if extra:
        notes.append("食譜另見：" + "、".join(extra))
    if missing and ing_count > 0:
        notes.append("食譜隱含或簡化：" + "、".join(missing))

    return {
        "detectedSkills": detected,
        "extraInRecipe": extra,
        "missingInRecipe": missing,
        "ingredientCount": ing_count,
        "stepCount": step_count,
        "notes": "；".join(notes),
    }


def crawl_one(dish):
    cfg = QUERY_MAP.get(dish["id"], {"icook": dish["name"]})
    order = cfg.get("order", ["icook", "cookpad", "bbc", "wiki"])
    crawled = None

    for src in order:
        if crawled:
            break
        if src == "icook" and "icook" in cfg:
            crawled = search_icook(cfg["icook"], dish["tier"], cfg)
        elif src == "cookpad" and "cookpad" in cfg:
            crawled = search_cookpad(cfg["cookpad"], dish["tier"], cfg)
        elif src == "bbc" and "bbc" in cfg:
            crawled = search_bbc(cfg["bbc"], dish["tier"], cfg)
        elif src == "wiki" and "wiki" in cfg:
            crawled = fetch_wikipedia(cfg["wiki"][0], cfg["wiki"][1])

    if not crawled:
        return {"dish": dish, "crawled": None, "audit": None}

    return {"dish": dish, "crawled": crawled, "audit": analyze_recipe_vs_dish(dish, crawled)}


def main():
    dishes = load_dishes_from_js()
    print(f"Loaded {len(dishes)} dishes. Starting verified multi-source crawl...")

    results = {}
    with ThreadPoolExecutor(max_workers=4) as pool:
        futures = {pool.submit(crawl_one, d): d for d in dishes}
        done = 0
        for fut in as_completed(futures):
            d = futures[fut]
            res = fut.result()
            results[d["id"]] = res
            done += 1
            c = res["crawled"]
            status = f"{c['source']} -> {c['title']}" if c else "NOT FOUND"
            print(f"[{done:02d}/{len(dishes)}] {d['name']}: {status}")

    ordered = [results[d["id"]] for d in dishes]
    out_json = CRAWLER_DIR / "crawled_recipes.json"
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(ordered, f, ensure_ascii=False, indent=2)

    found_count = sum(1 for r in ordered if r["crawled"])
    tier_names = {1: "入門", 2: "初級", 3: "中級", 4: "高級", 5: "大成", 6: "終極"}
    lines = [
        "# 56 道料理食譜爬蟲結果與分級準確性核對報告",
        "",
        f"- 爬取總數：{len(ordered)} 道（成功取得精準食譜／工藝來源：**{found_count} / {len(ordered)} 道**）",
        "",
        "| 階級 | 料理名稱 | 來源 | 實爬食譜標題 | 核對摘要 |",
        "| :---: | :--- | :--- | :--- | :--- |",
    ]
    for r in ordered:
        d, c, a = r["dish"], r["crawled"], r["audit"]
        if c:
            lines.append(f"| {tier_names[d['tier']]} | {d['name']} | {c['source']} | [{c['title']}]({c['url']}) | {a['notes']} |")
        else:
            lines.append(f"| {tier_names[d['tier']]} | {d['name']} | 未找到 | — | 需人工補查 |")

    out_md = CRAWLER_DIR / "audit_report.md"
    with open(out_md, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")

    print(f"\nSuccess rate: {found_count}/{len(ordered)}")


if __name__ == "__main__":
    main()
