#!/usr/bin/env python3
"""
Culinary Skill Tree - On-Demand Recipe Crawler & Filter CLI

Supports two modes:
  1) Specific dish names:  --dishes "宮保雞丁" "日式漢堡排"
  2) Random discovery:     --random 5 [--topic "日式"] [--lazy]

Sources (public HTML JSON-LD / official MediaWiki API only, with polite rate limits):
  - 愛料理 iCook (icook.tw)
  - Cookpad 台灣 (cookpad.com/tw)
  - BBC Good Food (bbcgoodfood.com)
  - Wikipedia MediaWiki API (zh / en / fr)
"""

import argparse
import json
import random
import re
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from html import unescape
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parents[4]
USER_AGENT = "CulinarySkillTreeCrawler/1.2 (+https://github.com/koten0224/culinary-skill-tree)"

WIKI_LOCK = threading.Lock()
LAST_WIKI_TS = 0.0
DOMAIN_LOCKS = {}
DOMAIN_LAST_TS = {}
DOMAIN_META_LOCK = threading.Lock()


def throttle_domain(domain, min_interval=0.25):
    with DOMAIN_META_LOCK:
        if domain not in DOMAIN_LOCKS:
            DOMAIN_LOCKS[domain] = threading.Lock()
            DOMAIN_LAST_TS[domain] = 0.0
        lock = DOMAIN_LOCKS[domain]
    with lock:
        wait = min_interval - (time.time() - DOMAIN_LAST_TS[domain])
        if wait > 0:
            time.sleep(wait)
        DOMAIN_LAST_TS[domain] = time.time()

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
    "統籌": [r"同時|預熱|另起一鍋|分批|靜置一晚|冷藏隔夜|隔夜|多道|overnight|meanwhile|preheat"],
}

LAZY_SIGNALS = {
    "電鍋／萬用鍋": r"電鍋|電子鍋|萬用鍋",
    "氣炸鍋": r"氣炸",
    "市售冷凍酥皮": r"冷凍酥皮|起酥片|市售酥皮",
    "免油炸": r"免炸|不油炸|免油炸",
    "現成高湯／免滷包": r"高湯塊|雞湯塊|市售高湯|免滷包",
    "微波／一鍋到底": r"微波|一鍋到底",
}

LAZY_TITLE_KEYWORDS = [
    "懶人", "電鍋", "氣炸", "微波", "簡易", "快速", "快手", "一鍋到底",
    "免炸", "不油炸", "冷凍酥皮", "起酥片", "零失敗", "3分鐘", "5分鐘"
]

RANDOM_TOPIC_POOL = [
    # 家常／台式／中式
    "家常菜", "台式料理", "熱炒", "下飯菜", "滷味", "紅燒", "清蒸", "乾煸", "糖醋", "三杯",
    "古早味", "客家料理", "年菜", "宴客菜", "功夫菜", "眷村菜", "台式小吃", "夜市小吃", "蔥爆", "麻油",
    "醬燒", "宮保", "椒鹽", "酥炸", "燉肉", "肉燥", "控肉", "白斬", "醉雞", "鹽酥",
    # 中式各菜系
    "川菜", "麻辣", "水煮牛", "粵菜", "港式點心", "煲仔飯", "燒臘", "江浙菜", "上海菜", "杭州菜",
    "湘菜", "魯菜", "東北菜", "北方麵食", "水餃", "鍋貼", "包子", "饅頭", "捲餅", "蔥油餅", "燒餅",
    # 日韓東南亞與異國
    "日式料理", "居酒屋", "丼飯", "拉麵", "壽喜燒", "照燒", "天婦羅", "玉子燒", "味噌", "親子丼",
    "烏龍麵", "壽司", "飯糰", "大阪燒", "章魚燒", "關東煮", "茶碗蒸", "日式咖哩", "炸豬排",
    "韓式料理", "泡菜", "韓式烤肉", "拌飯", "部隊鍋", "海鮮煎餅", "年糕",
    "泰式料理", "打拋", "綠咖哩", "月亮蝦餅", "冬蔭功", "越南料理", "南洋咖哩", "星馬料理", "印度咖哩", "墨西哥料理",
    # 西式／義法／烘焙
    "義大利麵", "千層麵", "燉飯", "披薩", "法式料理", "油封", "紅酒燉", "西式排餐", "牛排", "地中海料理",
    "西班牙料理", "希臘料理", "早午餐", "歐姆蛋", "班尼迪克蛋", "濃湯", "巧達湯", "羅宋湯", "沙拉", "溫沙拉",
    "手工麵包", "歐式麵包", "吐司", "貝果", "司康", "瑪芬", "磅蛋糕", "戚風蛋糕", "起司蛋糕", "海綿蛋糕",
    "提拉米蘇", "塔派", "鹹派", "檸檬塔", "千層酥", "泡芙", "可麗露", "瑪德蓮", "餅乾", "布丁奶酪", "奶酪", "果醬",
    # 食材與技藝專題
    "海鮮料理", "蝦料理", "魚料理", "鮭魚", "鯖魚", "鱸魚", "鯛魚", "鱈魚", "蛤蜊", "干貝", "牡蠣", "透抽", "花枝", "螃蟹",
    "牛肉料理", "牛腩", "牛腱", "牛小排", "豬肉料理", "五花肉", "松阪豬", "梅花肉", "里肌肉", "絞肉", "排骨",
    "雞肉料理", "雞腿", "雞胸肉", "雞翅", "羊肉料理", "鴨肉料理", "內臟料理", "豬肝", "大腸",
    "豆腐料理", "豆干", "豆皮", "蛋料理", "皮蛋", "鹹蛋", "菇類料理", "杏鮑菇", "香菇", "金針菇", "素食料理", "蔬食",
    "高麗菜", "花椰菜", "菠菜", "青江菜", "空心菜", "苦瓜", "絲瓜", "冬瓜", "白蘿蔔", "紅蘿蔔", "蓮藕", "竹筍", "玉米筍",
    "南瓜", "馬鈴薯", "芋頭", "茄子", "地瓜", "番茄", "洋蔥", "甜椒", "秋葵", "毛豆", "四季豆",
    "湯品", "煲湯", "雞湯", "牛肉湯", "排骨湯", "魚湯", "蛤蜊湯", "味噌湯", "粥品", "燉湯",
    "炒飯", "炊飯", "油飯", "炒麵", "拌麵", "湯麵", "乾麵", "冬粉", "米粉", "粄條", "河粉", "涼拌", "醃漬", "開胃菜",
    "便當菜", "常備菜", "下酒菜", "宵夜", "下午茶", "三明治", "漢堡", "烤雞", "烤肉", "火鍋", "壽司捲",
    # 懶人簡化比例自然融入
    "電鍋料理", "氣炸鍋料理", "一鍋到底", "免油炸", "電子鍋料理", "萬用鍋料理", "微波料理",
]

RANDOM_LAZY_TOPIC_POOL = [
    "電鍋 懶人", "氣炸鍋 懶人", "一鍋到底", "免炸 懶人", "冷凍酥皮 簡易",
    "懶人 家常菜", "微波 簡易", "零失敗 電鍋", "氣炸鍋 肉", "一鍋到底 義大利麵",
    "免烤箱 甜點", "懶人 湯",
]

SPAM_TITLE_KEYWORDS = [
    "抽獎", "活動", "開箱", "團購", "試吃", "食譜募集", "介紹", "心得", "教學影片", "優惠", "免運"
]


def split_csv_args(values):
    items = []
    for v in values or []:
        for part in re.split(r"[,，\n]+", v):
            cleaned = part.strip()
            if cleaned:
                items.append(cleaned)
    return items


def load_existing_menu():
    """Load existing dish names and URLs from data/dishes.js and data/finale.js if present."""
    dishes_js = ROOT_DIR / "data" / "dishes.js"
    if not dishes_js.exists():
        return set(), set()
    script = r"""
    const fs = require('fs'), vm = require('vm'), path = require('path');
    const root = process.argv[1];
    const ctx = { window: {} };
    vm.createContext(ctx);
    for (const f of ['data/skills.js', 'data/dishes.js', 'data/finale.js']) {
      const p = path.join(root, f);
      if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, 'utf8'), ctx);
    }
    const all = [...(ctx.window.CulinaryApp.DISHES || []), ...(ctx.window.CulinaryApp.ULTIMATE_DISHES || [])];
    console.log(JSON.stringify(all.map(d => ({ name: d.name, url: d.recipeUrl || '' }))));
    """
    try:
        out = subprocess.check_output(["node", "-e", script, str(ROOT_DIR)], text=True, stderr=subprocess.DEVNULL)
        rows = json.loads(out)
        names = {re.sub(r"（.*?）|\(.*?\)", "", r["name"]).strip().lower() for r in rows if r.get("name")}
        urls = {r["url"].rstrip("/") for r in rows if r.get("url")}
        return names, urls
    except Exception:
        return set(), set()


def fetch_url(url, timeout=7):
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": USER_AGENT,
            "Accept-Language": "zh-TW,zh;q=0.9,en;q=0.8",
        },
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.status, resp.geturl(), resp.read().decode("utf-8", "ignore")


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
            if not is_recipe:
                continue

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
                "totalTime": str(item.get("totalTime") or item.get("cookTime") or ""),
                "ingredients": [unescape(str(x)).strip() for x in ings if x],
                "steps": [unescape(re.sub(r"<[^>]+>", "", str(x))).strip() for x in steps if x],
            }
    return None


def analyze_recipe(rec):
    title = rec.get("title", "")
    full_text = " ".join([title] + rec.get("ingredients", []) + rec.get("steps", []))

    detected_skills = [
        sk for sk, pats in TECHNIQUE_PATTERNS.items()
        if any(re.search(p, full_text, re.I) for p in pats)
    ]
    lazy_signals = [
        label for label, pat in LAZY_SIGNALS.items()
        if re.search(pat, full_text, re.I)
    ]
    title_has_lazy = any(k in title for k in LAZY_TITLE_KEYWORDS)
    if title_has_lazy and not lazy_signals:
        lazy_signals.append("標題標註懶人／簡易")

    return {
        "detectedSkills": detected_skills,
        "ingredientCount": len(rec.get("ingredients", [])),
        "stepCount": len(rec.get("steps", [])),
        "isLazyDetected": bool(title_has_lazy or len(lazy_signals) >= 1),
        "lazySignals": lazy_signals,
    }


def extract_query_tokens(dish_name):
    cleaned = re.sub(r"（.*?）|\(.*?\)", " ", dish_name)
    tokens = [t.strip() for t in re.split(r"[\s/／、・·\-]+", cleaned) if len(t.strip()) >= 2]
    if not tokens and cleaned.strip():
        tokens = [cleaned.strip()]
    return tokens


def title_passes(title, must_words, reject_words, fallback_tokens=None):
    low = title.lower()
    for bad in reject_words:
        if bad.lower() in low:
            return False
    checks = must_words if must_words else (fallback_tokens or [])
    if checks:
        if any(c.lower() in low for c in checks):
            return True
        # For CJK compound dish names like "紅燒獅子頭", allow matching a 2+ char suffix/core if full phrase didn't match
        for tok in checks:
            if len(tok) >= 4 and (tok[-2:].lower() in low or tok[:2].lower() in low):
                return True
        return False
    return True


def score_candidate(rec, query, lazy_mode):
    title = rec["title"]
    score = 10.0
    for tok in extract_query_tokens(query):
        if tok.lower() in title.lower():
            score += 10.0

    title_lazy = any(k in title for k in LAZY_TITLE_KEYWORDS)
    if lazy_mode:
        score += 14.0 if title_lazy else -8.0
    elif title_lazy:
        score -= 6.0

    score += min(len(rec["steps"]), 15) * 1.0 + min(len(rec["ingredients"]), 15) * 0.6
    return score


def search_icook(query, must_words, reject_words, lazy_mode, max_inspect=7):
    q = f"懶人 {query}" if (lazy_mode and not any(k in query for k in LAZY_TITLE_KEYWORDS)) else query
    search_url = "https://icook.tw/search/" + urllib.parse.quote(q) + "/"
    try:
        _, _, html = fetch_url(search_url)
    except Exception:
        return None

    links = list(dict.fromkeys(re.findall(r'href="(/recipes/\d+)"', html)))
    tokens = extract_query_tokens(query)
    best, best_score = None, -999.0

    for rel in links[:max_inspect]:
        time.sleep(0.25)
        try:
            _, final_url, rhtml = fetch_url("https://icook.tw" + rel)
        except Exception:
            continue
        rec = extract_jsonld_recipe(rhtml)
        if not rec or len(rec["steps"]) < 2 or len(rec["ingredients"]) < 2:
            continue
        if not title_passes(rec["title"], must_words, reject_words, fallback_tokens=tokens):
            continue
        sc = score_candidate(rec, query, lazy_mode)
        if sc > best_score:
            best_score = sc
            best = {"source": "愛料理 iCook", "url": final_url, **rec}
    return best


def search_cookpad(query, must_words, reject_words, lazy_mode, max_inspect=6):
    q = f"懶人 {query}" if (lazy_mode and not any(k in query for k in LAZY_TITLE_KEYWORDS)) else query
    search_url = "https://cookpad.com/tw/%E6%90%9C%E5%B0%8B/" + urllib.parse.quote(q)
    try:
        _, _, html = fetch_url(search_url)
    except Exception:
        return None

    links = list(dict.fromkeys(re.findall(r'href="(/tw/%E9%A3%9F%E8%AD%9C/\d+)"', html)))
    tokens = extract_query_tokens(query)
    best, best_score = None, -999.0

    for rel in links[:max_inspect]:
        time.sleep(0.25)
        try:
            _, final_url, rhtml = fetch_url("https://cookpad.com" + rel)
        except Exception:
            continue
        rec = extract_jsonld_recipe(rhtml)
        if not rec or len(rec["steps"]) < 2 or len(rec["ingredients"]) < 2:
            continue
        if not title_passes(rec["title"], must_words, reject_words, fallback_tokens=tokens):
            continue
        sc = score_candidate(rec, query, lazy_mode)
        if sc > best_score:
            best_score = sc
            best = {"source": "Cookpad 台灣", "url": final_url, **rec}
    return best


def search_bbc(query, must_words, reject_words, lazy_mode, max_inspect=5):
    search_url = "https://www.bbcgoodfood.com/search?q=" + urllib.parse.quote(query)
    try:
        _, _, html = fetch_url(search_url)
    except Exception:
        return None

    links = [
        l for l in dict.fromkeys(re.findall(r'href="(https://www\.bbcgoodfood\.com/recipes/[a-z0-9-]+)"', html))
        if "/collection/" not in l and "/category/" not in l
    ]
    tokens = extract_query_tokens(query)
    best, best_score = None, -999.0

    for rurl in links[:max_inspect]:
        time.sleep(0.25)
        try:
            _, final_url, rhtml = fetch_url(rurl)
        except Exception:
            continue
        rec = extract_jsonld_recipe(rhtml)
        if not rec or len(rec["steps"]) < 2:
            continue
        if not title_passes(rec["title"], must_words, reject_words, fallback_tokens=tokens):
            continue
        sc = score_candidate(rec, query, lazy_mode)
        if sc > best_score:
            best_score = sc
            best = {"source": "BBC Good Food", "url": final_url, **rec}
    return best


def fetch_wikipedia(query):
    global LAST_WIKI_TS
    is_ascii = all(ord(c) < 128 for c in query)
    lang = "en" if is_ascii else "zh"

    with WIKI_LOCK:
        wait = 0.65 - (time.time() - LAST_WIKI_TS)
        if wait > 0:
            time.sleep(wait)
        LAST_WIKI_TS = time.time()
        api = (
            f"https://{lang}.wikipedia.org/w/api.php?action=query&prop=extracts|info"
            f"&inprop=url&explaintext=1&redirects=1&titles={urllib.parse.quote(query)}&format=json"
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
    lang_label = "English Wikipedia" if lang == "en" else "中文維基百科"
    return {
        "source": f"{lang_label}（工藝條目）",
        "url": pg.get("fullurl"),
        "title": pg.get("title", query),
        "totalTime": "",
        "ingredients": [],
        "steps": paragraphs[:8],
    }


def crawl_by_dish_name(dish_name, source_mode, must_words, reject_words, lazy_mode):
    if source_mode == "auto":
        is_ascii = all(ord(c) < 128 for c in dish_name)
        order = ["bbc", "wiki"] if is_ascii else ["icook", "cookpad", "bbc", "wiki"]
    else:
        order = [source_mode]

    for src in order:
        res = None
        if src == "icook":
            res = search_icook(dish_name, must_words, reject_words, lazy_mode)
        elif src == "cookpad":
            res = search_cookpad(dish_name, must_words, reject_words, lazy_mode)
        elif src == "bbc":
            res = search_bbc(dish_name, must_words, reject_words, lazy_mode)
        elif src == "wiki":
            res = fetch_wikipedia(dish_name)

        if res:
            return {
                "query": dish_name,
                "status": "found",
                **res,
                "analysis": analyze_recipe(res),
            }

    return {
        "query": dish_name,
        "status": "not_found",
        "source": None,
        "url": None,
        "title": None,
        "ingredients": [],
        "steps": [],
        "analysis": None,
    }


def normalize_dish_core_name(title):
    s = re.sub(r"\s+by\s+.*$", "", title, flags=re.I)
    s = re.sub(r"[\[\]【】《》「」『』()（）｜|•·★☆✨❤️🔥💡🎉👍😋🤤]", " ", s)
    s = re.sub(r"\s+", "", s).strip().lower()
    return s


def crawl_random_dishes(count, topic, lazy_mode, must_words, reject_words, exclude_existing, rng):
    existing_names, existing_urls = load_existing_menu() if exclude_existing else (set(), set())

    if topic:
        topics = [f"懶人 {topic}" if (lazy_mode and not any(k in topic for k in LAZY_TITLE_KEYWORDS)) else topic]
    else:
        pool = list(RANDOM_LAZY_TOPIC_POOL if lazy_mode else RANDOM_TOPIC_POOL)
        rng.shuffle(pool)
        topics = pool[: max(6, min(len(pool), count))]

    # Collect candidate URLs as tuples: (source_key, topic_kw, full_url)
    candidate_urls = []
    seen_urls = set()

    def add_candidate(src_key, kw, full_url):
        norm_u = full_url.rstrip("/")
        if norm_u in seen_urls or norm_u in existing_urls:
            return
        seen_urls.add(norm_u)
        candidate_urls.append((src_key, kw, full_url))

    # 1) Pull from iCook popular page (deeper randomized pages on large batches)
    if not topic and not lazy_mode:
        if count >= 500:
            pop_pages = list(range(1, 26))
            pop_take = 10
        elif count >= 200:
            pop_pages = list(range(1, 13))
            pop_take = 6
        elif count >= 80:
            pop_pages = list(range(1, 7))
            pop_take = 6
        else:
            pop_pages = [1]
            pop_take = 1
        rng.shuffle(pop_pages)
        for pg in pop_pages[:pop_take]:
            try:
                throttle_domain("icook.tw", 0.15)
                url = "https://icook.tw/recipes/popular" + (f"?page={pg}" if pg > 1 else "")
                _, _, pop_html = fetch_url(url, timeout=7)
                for rel in re.findall(r'href="(/recipes/\d+)"', pop_html):
                    add_candidate("icook", "popular", "https://icook.tw" + rel)
            except Exception:
                continue

    # 2) Pull from randomized search topics across iCook & Cookpad Taiwan (randomized deeper pages)
    target_candidates = max(int(count * (2.8 if count >= 500 else 2.2)), count + (300 if count >= 500 else 150))
    per_topic_limit = 24 if count >= 500 else (18 if count >= 80 else 8)
    search_pages = list(range(1, 11)) if count >= 500 else ([1, 2, 3, 4, 5] if count >= 200 else ([1, 2, 3] if count >= 80 else [1]))
    cookpad_pages = list(range(1, 7)) if count >= 500 else ([1, 2, 3] if count >= 200 else ([1, 2] if count >= 80 else [1]))
    icook_page_take = 4 if count >= 500 else 3
    cookpad_page_take = 3 if count >= 500 else 2
    use_cookpad = count >= 30
    stop_discover = threading.Event()

    def collect_topic_links(kw):
        if stop_discover.is_set():
            return []
        found = []
        pages_icook = list(search_pages)
        rng.shuffle(pages_icook)
        # iCook search (randomized deeper pages so repeat runs quickly discover unseen recipes)
        for pg in pages_icook[:icook_page_take]:
            if stop_discover.is_set():
                break
            try:
                throttle_domain("icook.tw", 0.15)
                if stop_discover.is_set():
                    break
                url = "https://icook.tw/search/" + urllib.parse.quote(kw) + "/" + (f"?page={pg}" if pg > 1 else "")
                _, _, html = fetch_url(url, timeout=7)
                links = list(dict.fromkeys(re.findall(r'href="(/recipes/\d+)"', html)))
                for rel in links[:per_topic_limit]:
                    found.append(("icook", kw, "https://icook.tw" + rel))
            except Exception:
                break
        # Cookpad Taiwan search for broader diversity on large batches
        if use_cookpad and not stop_discover.is_set():
            pages_cp = list(cookpad_pages)
            rng.shuffle(pages_cp)
            for pg in pages_cp[:cookpad_page_take]:
                if stop_discover.is_set():
                    break
                try:
                    throttle_domain("cookpad.com", 0.25)
                    if stop_discover.is_set():
                        break
                    curl = "https://cookpad.com/tw/%E6%90%9C%E5%B0%8B/" + urllib.parse.quote(kw) + (f"?page={pg}" if pg > 1 else "")
                    _, _, chtml = fetch_url(curl, timeout=6)
                    clinks = list(dict.fromkeys(re.findall(r'href="(/tw/%E9%A3%9F%E8%AD%9C/\d+)"', chtml)))
                    for rel in clinks[: max(6, per_topic_limit // 2)]:
                        found.append(("cookpad", kw, "https://cookpad.com" + rel))
                except Exception:
                    break
        return found

    with ThreadPoolExecutor(max_workers=6) as pool:
        futs = [pool.submit(collect_topic_links, kw) for kw in topics]
        for fut in as_completed(futs):
            for src_key, kw, full_url in fut.result():
                add_candidate(src_key, kw, full_url)
            if len(candidate_urls) >= target_candidates:
                stop_discover.set()

    rng.shuffle(candidate_urls)
    print(f"[crawler] Collected {len(candidate_urls)} unique candidate URLs; fetching details for target={count}...", file=sys.stderr, flush=True)

    results = []
    picked_urls = set()
    picked_cores = set()
    state_lock = threading.Lock()
    stop_event = threading.Event()

    def fetch_and_validate(item):
        if stop_event.is_set():
            return None
        src_key, kw, full_url = item
        domain = "icook.tw" if src_key == "icook" else "cookpad.com"
        throttle_domain(domain, 0.15 if domain == "icook.tw" else 0.25)
        if stop_event.is_set():
            return None
        try:
            _, final_url, rhtml = fetch_url(full_url, timeout=7)
        except Exception:
            return None

        rec = extract_jsonld_recipe(rhtml)
        if not rec or len(rec["steps"]) < 2 or len(rec["ingredients"]) < 2:
            return None

        title = rec["title"]
        if not title or len(title) < 2:
            return None
        if any(sp in title for sp in SPAM_TITLE_KEYWORDS):
            return None
        if not title_passes(title, must_words, reject_words, fallback_tokens=None):
            return None

        norm_title = re.sub(r"\s+by\s+.*$", "", title, flags=re.I).strip().lower()
        core = normalize_dish_core_name(title)
        if not core or len(core) < 2:
            return None

        if exclude_existing and any(ex and len(ex) >= 2 and (ex == core or (len(ex) >= 3 and ex in norm_title)) for ex in existing_names):
            return None

        meta = analyze_recipe(rec)
        if lazy_mode and not meta["isLazyDetected"]:
            return None

        source_label = "愛料理 iCook" if src_key == "icook" else "Cookpad 台灣"
        with state_lock:
            if len(results) >= count:
                stop_event.set()
                return None
            if final_url.rstrip("/") in existing_urls or final_url.rstrip("/") in picked_urls or core in picked_cores:
                return None
            picked_urls.add(final_url.rstrip("/"))
            picked_cores.add(core)
            results.append({
                "query": f"random:{kw}",
                "status": "found",
                "source": source_label,
                "url": final_url,
                **rec,
                "analysis": meta,
            })
            if len(results) % 25 == 0 or len(results) == count:
                print(f"[crawler] Progress: {len(results)}/{count} recipes collected", file=sys.stderr, flush=True)
            if len(results) >= count:
                stop_event.set()
        return True

    # Process candidates in chunks so we stop cleanly once count is reached
    chunk_size = 64
    with ThreadPoolExecutor(max_workers=8) as pool:
        for i in range(0, len(candidate_urls), chunk_size):
            if stop_event.is_set():
                break
            chunk = candidate_urls[i : i + chunk_size]
            futs = [pool.submit(fetch_and_validate, item) for item in chunk]
            for fut in as_completed(futs):
                fut.result()

    return results


def main():
    parser = argparse.ArgumentParser(
        description="Crawl and filter real recipes by specific dish names or random count."
    )
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--dishes", nargs="+", help="One or more dish names (space or comma separated).")
    group.add_argument("--random", type=int, metavar="N", help="Randomly discover and crawl N verified recipes.")

    parser.add_argument("--source", choices=["auto", "icook", "cookpad", "bbc", "wiki"], default="auto",
                        help="Recipe source for --dishes mode (default: auto).")
    parser.add_argument("--topic", default="", help="Optional topic keyword for --random mode (e.g. 日式, 川菜).")
    parser.add_argument("--lazy", action="store_true", help="Prefer/filter lazy & simplified recipes.")
    parser.add_argument("--must", nargs="*", default=[], help="Title must contain at least one of these words.")
    parser.add_argument("--reject", nargs="*", default=[], help="Reject titles containing any of these words.")
    parser.add_argument("--include-existing", action="store_true",
                        help="Allow dishes already present in data/dishes.js during --random mode.")
    parser.add_argument("--seed", type=int, default=None, help="Random seed for reproducible --random sampling.")
    parser.add_argument("--out", default="", help="Write JSON output to file instead of stdout.")

    args = parser.parse_args()
    must_words = split_csv_args(args.must)
    reject_words = split_csv_args(args.reject)

    if args.dishes:
        dishes = split_csv_args(args.dishes)
        results = [
            crawl_by_dish_name(name, args.source, must_words, reject_words, args.lazy)
            for name in dishes
        ]
        mode = "by_name"
    else:
        if args.random <= 0:
            parser.error("--random must be a positive integer.")
        rng = random.Random(args.seed)
        results = crawl_random_dishes(
            count=args.random,
            topic=args.topic.strip(),
            lazy_mode=args.lazy,
            must_words=must_words,
            reject_words=reject_words,
            exclude_existing=not args.include_existing,
            rng=rng,
        )
        mode = "random"

    payload = {
        "mode": mode,
        "lazyMode": args.lazy,
        "requested": len(split_csv_args(args.dishes)) if args.dishes else args.random,
        "found": sum(1 for r in results if r["status"] == "found"),
        "results": results,
    }

    encoded = json.dumps(payload, ensure_ascii=False, indent=2)
    if args.out:
        out_path = Path(args.out)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(encoded, encoding="utf-8")
        print(f"Saved {payload['found']}/{payload['requested']} recipes to {out_path}", file=sys.stderr)
    else:
        print(encoded)


if __name__ == "__main__":
    main()
