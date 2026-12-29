#!/usr/bin/env python3
"""
Batch Recipe Analyzer, Skill-Tier Grader & Database Importer
Implements `.agents/skills/skill-tier-grading/SKILL.md` and `AGENTS.md` schema rules.

Usage:
  # Preview grading & audit statistics without modifying data/dishes.js
  python3 crawler/grade_and_import_batch.py --input crawler/batch_300_raw.json crawler/batch_topup_raw.json --limit 300 --report /tmp/graded_preview.json

  # Import graded dishes into data/dishes.js
  python3 crawler/grade_and_import_batch.py --input crawler/batch_300_raw.json crawler/batch_topup_raw.json --limit 300 --write
"""

import argparse
import json
import re
import subprocess
from collections import Counter
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
DISHES_JS_PATH = ROOT_DIR / "data" / "dishes.js"

LEVEL_NAMES = ["未入門", "入門", "初級", "中級", "高級", "大成"]

EXCLUDE_TITLE_PATTERNS = [
    r"狗狗|貓咪|毛孩|寵物|鮮食犬",
    r"副食品|寶寶泥|月齡|\d+M\+|\d+m\+",
    r"抽獎|開箱|團購|試吃|優惠|免運|心得|介紹|食譜募集|活動",
    r"減脂便當整理|一週便當|備餐攻略|保存方法|挑選秘訣|清洗方法|清潔",
    r"^(?:自製)?(?:照燒醬|萬用醬|蒜蓉醬|沾醬|淋醬|醬汁|滷汁)$",
]

# Ordered highest -> lowest level per skill (strictly aligned with data/skills.js Lv.1..Lv.5)
SKILL_LEVEL_RULES = {
    "刀工": [
        (5, r"文思豆腐|細如髮絲|薄可透光|全雞脫骨|整鴨脫骨|整禽脫骨"),
        (4, r"全魚去骨|整雞去骨|細切粗斬|牡丹花刀|松鼠魚|立體花刀|全鴨去骨|整隻拆骨"),
        (3, r"十字花刀|麥穗花刀|刻花刀|打花刀|全魚開背|片魚柳|魚菲力|去鱗.*開背|片成薄魚片"),
        (2, r"切絲|切丁|逆紋|斜切|劃刀|劃幾刀|切薄片|切條|去腸泥|開背|去骨|削皮.*切"),
        (1, r"切塊|切段|切片|滾刀|切末|切碎|蔥花|蒜末|拍扁|拍裂|對半切|切小塊|切半|切好"),
    ],
    "備料": [
        (5, r"掃湯.*肉茸|零油脂.*肉茸|老母雞.*老鴨.*火腿"),
        (4, r"泡發.*海參|海參.*泡發|花膠|乾鮑|掛脆皮水|風乾.*小時|插孔.*風乾|熟成.*\d+天|多日泡發"),
        (3, r"腰騷|洗大腸|清洗.*大腸|豬肚.*搓洗|鹽水漬|鹽水醃|去筋膜|內臟.*去腥|刮淨.*黑膜|去除.*血塊"),
        (2, r"抓醃|上漿|泡發|乾香菇.*泡|木耳.*泡|醃漬|醃料|醃\d+分鐘|醃約|醃半小時|醃一|去腥|吐沙|殺青|抓勻.*靜置|抓拌.*靜置|太白粉.*醃|米酒.*醃"),
        (1, r"洗淨|瀝乾|焯水|汆燙|川燙|解凍|退冰|泡水|過血水|去血水|洗乾淨"),
    ],
    "火候": [
        (5, r"似開非開|菊花心|餘溫催熟"),
        (4, r"油爆雙脆|舒肥機|舒肥棒|低溫舒肥.*\d+|多段.*烤溫|高溫爆皮|微沸.*(?:(?<!\d)8[05]|(?<!\d)90)\s*[°℃度]|浸熟.*(?:(?<!\d)8[05]|(?<!\d)90)"),
        (3, r"複炸|搶酥|鑊氣|鍋氣|靜置回溫|中心溫度|油溫.*1[789]0|先大火.*再轉小火|大火快炒|離火.*餘溫|焦糖化|水浴法"),
        (2, r"滑油|四成油溫|六成油溫|小火微沸|微滾|煎至金黃|兩面金黃|煎到金黃|上色|中小火慢|小火慢|中火.*轉小火|小火煮.*分鐘|轉小火"),
        (1, r"大火|中火|小火|煮滾|煮沸|熱鍋|油熱|預熱|電鍋|氣炸|熄火|關火"),
    ],
    "煎炒": [
        (4, r"油爆雙脆|三不沾"),
        (3, r"爆炒|大火快炒|乾煸|鍋氣|鑊氣|翻鍋|煎封|高溫鎖汁"),
        (2, r"滑炒|煎魚|煎至兩面金黃|兩面煎至金黃|煸出油|煸炒|半煎炸|煎牛排|煎雞腿|炒至焦香|煎至酥脆"),
        (1, r"翻炒|爆香|炒勻|炒散|炒香|煎熟|煎蛋|拌炒|煎煮|平底鍋煎|下鍋煎|炒軟"),
    ],
    "蒸燉": [
        (4, r"佛跳牆|微沸養|砂鍋.*慢煨.*[23]小時|燉煮.*[34]小時|燉盅"),
        (3, r"東坡肉|紅酒燉|慢燉.*[123]小時|燉煮.*[12]小時|小火煨|滷.*[12]小時|老滷|茶碗蒸.*過篩|蒸蛋.*過篩|蒸蛋.*氣孔"),
        (2, r"紅燒|清蒸|滷汁|滷煮|燜煮|悶煮|燉煮|熬煮|蒸.*[123]\d分鐘|中小火燉|煨煮|煲湯|燉湯|煮.*[234]\d分鐘"),
        (1, r"電鍋|蒸熟|水煮|煮湯|汆煮|煮滾|煮熟|蒸\d+分鐘|蒸約"),
    ],
    "炸烤": [
        (4, r"威靈頓|千層開酥|三折.*烤|化皮燒肉|脆皮燒肉.*烤|掛爐|馬卡龍|可麗露|達克瓦茲"),
        (3, r"複炸|搶酥|天婦羅|掛糊.*炸|脆皮.*烤|泡芙|塔皮|磅蛋糕|戚風|巴斯克|歐式麵包|法棍|生吐司|可頌|千層派|費南雪|瑪德蓮"),
        (2, r"油炸|油鍋.*炸|炸至金黃|炸熟|裹粉.*炸|麵包粉.*炸|地瓜粉.*炸|唐揚|酥炸|烤箱.*[12]\d\d|烘烤|烤.*[1234]\d分鐘|餅乾|瑪芬|布朗尼|焗烤|乳酪蛋糕|起司蛋糕|蛋糕|麵包"),
        (1, r"氣炸|小烤箱|烤時蔬|烤蔬菜|炙燒|烤吐司|烤一下|烤香"),
    ],
    "調味": [
        (4, r"至味無味|自製咖哩粉|法式醬汁.*平衡"),
        (3, r"麻辣|魚香|宮保|麻婆|花椒.*豆瓣|豆瓣醬.*花椒|泰式酸辣|打拋|紅酒.*月桂|五香.*八角.*桂皮|沙茶.*辛香|椒麻"),
        (2, r"糖醋|三杯|紅燒|滷汁|咖哩|味噌|照燒|韓式辣醬|韓式.*醬|泡菜|黑胡椒醬|蔥燒|茄汁|蒜蓉醬|酸辣|塔香|奶油蒜香|麻油|剝皮辣椒|油蔥|沙茶|五香|八角|義式香料|羅勒|白醬|紅醬|青醬|柚子醋|和風醬"),
        (1, r"鹽|醬油|糖|胡椒|醋|米酒|香油|番茄醬|蠔油|味醂|調味|奶油|蜂蜜|煉乳|可可粉|抹茶粉"),
    ],
    "湯汁": [
        (4, r"掃湯|澄清高湯|Consommé|吊頂湯|肉茸"),
        (3, r"炒糖色|荷蘭醬|乳化|一番出汁|昆布.*柴魚.*高湯|豚骨|濃白湯|三次勾芡|焦化奶油|炒麵糊.*白醬|熬.*高湯.*[12]小時"),
        (2, r"勾芡|太白粉水|玉米粉水|收汁|熬湯|熬煮.*湯|排骨湯|雞骨.*熬|白醬|紅醬|青醬|肉燥|醬汁.*煮稠|煮至濃稠|濃湯|咖哩醬|高湯.*煮"),
        (1, r"高湯粉|高湯塊|烹大師|煮湯|味噌湯|沾醬|淋上.*醬|湯底|醬汁|高湯"),
    ],
    "塑形": [
        (4, r"開酥|三折|折疊.*冷藏|千層派皮|包覆.*酥皮|拉麵.*甩打|龍鬚麵"),
        (3, r"基礎發酵|二次發酵|發酵\d+分|手揉.*薄膜|手套膜|打出薄膜|波蘭種|中種|液種|擀皮|捏摺|小籠包|手工麵條|打發蛋白|打發鮮奶油|打發.*發泡|抹面|擠花|泡芙麵糊"),
        (2, r"揉麵|醒麵|擀平|桿平|摔打|拍打.*空氣|漢堡排|肉丸|獅子頭|包水餃|包餛飩|捲成.*捲|捲壽司|海苔捲|蛋捲|玉子燒|糯米團|湯圓|麻糬|捏成球|搓圓|麵團|麵糰|整形|塑形|派皮|塔皮"),
        (1, r"冷凍酥皮|起酥片|飯糰|捏成|壓平|鋪平|折疊|捲起來|包起來"),
    ],
    "統籌": [
        (4, r"冷藏隔夜.*發酵|前一天.*醃.*隔天|跨日"),
        (3, r"冷藏.*隔夜|靜置一晚|冰一晚|分批.*炸.*再炒|先烤.*再燉|先滷.*再炸|另起一鍋.*同時"),
        (2, r"另起一鍋|同時煮麵|預熱烤箱.*同時|先炒.*盛起.*再|盛出備用.*再"),
    ],
}

LAZY_BODY_SIGNALS = {
    "電鍋": r"電鍋|電子鍋|萬用鍋",
    "氣炸鍋": r"氣炸",
    "市售酥皮": r"冷凍酥皮|起酥片|市售酥皮|現成酥皮",
    "免油炸": r"免炸|不油炸|免油炸",
    "現成高湯": r"高湯塊|雞湯塊|市售高湯|免滷包",
    "微波": r"微波爐|微波加熱|微波\d",
    "一鍋到底": r"一鍋到底",
    "免烤箱": r"免烤箱|免烤",
}

LAZY_TITLE_KEYWORDS = [
    "懶人", "電鍋", "氣炸", "微波", "簡易", "快速", "快手", "一鍋到底",
    "免炸", "不油炸", "免油炸", "冷凍酥皮", "起酥片", "零失敗", "免烤箱", "免烤", "3分鐘", "5分鐘"
]

LAZY_SUFFIX_MAP = [
    ("電鍋", "電鍋懶人版"),
    ("氣炸鍋", "氣炸鍋懶人版"),
    ("市售酥皮", "市售酥皮簡化版"),
    ("免油炸", "免油炸懶人版"),
    ("微波", "微波懶人版"),
    ("一鍋到底", "一鍋到底懶人版"),
    ("免烤箱", "免烤箱簡化版"),
]

# Prefixes that are series/method labels rather than the dish name itself
GENERIC_PREFIX_RE = re.compile(
    r"^(?:一鍋到底|電鍋料理|氣炸鍋料理|懶人料理|烘焙|早午餐系列|早餐盤|零廚藝系列|10分鐘上菜|5分鐘上菜|3分鐘上菜|簡易料理|家常菜|下飯菜|減脂料理|清冰箱料理|便當菜|年菜|點心|甜點|食譜|Chill\s*食客|快速料理)$",
    re.I,
)

NON_FOOD_INGREDIENT_RE = re.compile(r"廚房紙巾|紙巾|烘焙紙|鋁箔紙|保鮮膜|竹籤|牙籤|棉繩|濾紙|蒸籠紙|不沾紙|氣炸紙")

EXTRA_RECOMMENDED_TAGS = ["韓式／南洋", "烘焙甜點"]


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


def strip_emojis(s):
    s = re.sub(r"[0-9#*]\ufe0f?\u20e3", "", s)
    return re.sub(r"[\U00010000-\U0010ffff\u2600-\u27bf\ufe0f]+", "", s)


def clean_dish_name(raw_title):
    s = strip_emojis(raw_title or "")
    # Strip "by Author"
    s = re.sub(r"\s+by\s+.*$", "", s, flags=re.I).strip()
    # Strip leading decorative bars like "｜烘焙｜"
    s = re.sub(r"^[｜|][^｜|]{1,12}[｜|]\s*", "", s)
    # Strip leading bracketed tags like 【氣炸鍋料理】 or [家常菜] if remainder still has >= 2 chars
    stripped = re.sub(r"^(?:【[^】]{1,18}】|\[[^\]]{1,18}\]|《[^》]{1,18}》)\s*", "", s)
    if len(stripped) >= 2:
        s = stripped

    # Split on ｜ / | / / — if left side is a generic prefix (e.g. "一鍋到底｜超入味綜合滷味"), pick right side!
    parts = [p.strip() for p in re.split(r"\s*[｜|／/]\s*", s) if p.strip()]
    if len(parts) > 1:
        if GENERIC_PREFIX_RE.match(parts[0]) or len(parts[0]) <= 2:
            s = parts[1]
        else:
            s = parts[0]

    # Handle "早午餐系列：錫蘭紅茶生吐司" or "10分鐘上菜-熱炒養生青椒"
    m_pref = re.match(r"^([^：:\-－—]{2,14})\s*[：:\-－—]\s*(.+)$", s)
    if m_pref and (GENERIC_PREFIX_RE.match(m_pref.group(1).strip()) or re.search(r"系列|食客|上菜|料理|早餐盤", m_pref.group(1))):
        if len(m_pref.group(2).strip()) >= 2:
            s = m_pref.group(2).strip()

    # Remove trailing bracketed promo tags & Japanese/English duplicate parentheticals
    s2 = re.sub(r"\s*(?:【[^】]*】|\[[^\]]*\])\s*$", "", s).strip()
    if len(s2) >= 2:
        s = s2
    s = re.sub(r"\s*\([^)]{6,}\)\s*$", "", s).strip()

    # Remove quotes and punctuation noise
    s = re.sub(r"[「」『』~～!！。,…・#]+", "", s)
    s = re.sub(r"\s+", " ", s).strip(" -－—–_、，,：:·｜|")

    # Trim long marketing tails
    if len(s) > 20:
        short = re.split(r"[，,、\-－—：:]", s)[0].strip()
        if 3 <= len(short) <= 20:
            s = short
        else:
            s = s[:20].rstrip(" -－—、，,（(")

    if s.count("（") != s.count("）"):
        s = s.replace("（", "").replace("）", "")
    if s.count("(") != s.count(")"):
        s = s.replace("(", "").replace(")", "")
    return s.strip()


def detect_lazy_signals(title, ingredients, steps):
    full_text = " ".join([title] + ingredients + steps)
    ing_text = " ".join(ingredients)
    signals = [label for label, pat in LAZY_BODY_SIGNALS.items() if re.search(pat, full_text, re.I)]

    # Detect store-bought puff pastry: uses "酥皮" in ingredients without flour (not made from scratch)
    if "市售酥皮" not in signals and re.search(r"酥皮", ing_text) and not re.search(r"高筋麵粉|中筋麵粉|低筋麵粉", ing_text):
        signals.append("市售酥皮")

    title_lazy = any(k in title for k in LAZY_TITLE_KEYWORDS)
    is_lazy = bool(title_lazy or signals)
    return is_lazy, signals, title_lazy


def grade_skills_and_tier(rec, existing_standard_dishes):
    title = rec.get("title", "")
    ingredients = rec.get("ingredients", [])
    steps = rec.get("steps", [])
    full_text = " ".join([title] + ingredients + steps)

    reqs = {}
    for skill, rules in SKILL_LEVEL_RULES.items():
        for lv, pat in rules:
            if re.search(pat, full_text, re.I):
                reqs[skill] = lv
                break

    if "統籌" not in reqs and len(steps) >= 10 and len(ingredients) >= 10 and len(reqs) >= 5:
        reqs["統籌"] = 3 if len(steps) >= 14 else 2
    elif "統籌" in reqs and len(steps) < 5:
        del reqs["統籌"]

    if "調味" not in reqs and len(ingredients) >= 3:
        reqs["調味"] = 1
    if len(reqs) < 2:
        if re.search(r"烤|炸|氣炸", full_text):
            reqs.setdefault("炸烤", 1)
        elif re.search(r"蒸|煮|燉|湯", full_text):
            reqs.setdefault("蒸燉", 1)
        elif re.search(r"炒|煎", full_text):
            reqs.setdefault("煎炒", 1)
        else:
            reqs.setdefault("備料", 1)
        reqs.setdefault("火候", 1)

    is_lazy, lazy_signals, _ = detect_lazy_signals(title, ingredients, steps)

    parent_match = None
    cleaned = clean_dish_name(title)
    if is_lazy:
        for d in existing_standard_dishes:
            base = re.sub(r"（.*?）|\(.*?\)", "", d["name"]).strip()
            short_base = re.sub(r"^(?:家常|台式|日式|中式|法式|經典|川味|川菜|港式|廣式|手工|香煎|古法|國宴)", "", base)
            if (len(base) >= 3 and base in cleaned) or (len(short_base) >= 3 and short_base in cleaned):
                if d["tier"] >= 2:
                    parent_match = d
                    break

        sig_set = set(lazy_signals)
        downgraded = {}
        for sk, lv in reqs.items():
            new_lv = max(1, lv - 1) if lv >= 2 else 1
            if sk == "塑形" and "市售酥皮" in sig_set:
                new_lv = 1
            elif sk in ("火候", "蒸燉") and "電鍋" in sig_set:
                new_lv = max(1, lv - 2) if lv >= 3 else 1
            elif sk in ("火候", "炸烤") and "氣炸鍋" in sig_set:
                new_lv = max(1, lv - 2) if lv >= 4 else 1
            elif sk == "炸烤" and "免油炸" in sig_set and not re.search(r"烤箱|氣炸", full_text):
                continue
            elif sk == "湯汁" and "現成高湯" in sig_set:
                new_lv = 1
            elif sk == "統籌":
                if lv <= 2:
                    continue
                new_lv = 1
            downgraded[sk] = new_lv
        reqs = downgraded or {"備料": 1, "火候": 1, "調味": 1}

    max_lv = max(reqs.values())
    tier = min(5, max(1, max_lv))

    if is_lazy:
        if parent_match:
            tier = max(1, min(parent_match["tier"] - 1, tier))
        else:
            tier = min(3, tier)
        for k in list(reqs.keys()):
            if reqs[k] > tier:
                reqs[k] = tier

    for k in list(reqs.keys()):
        if reqs[k] > tier:
            reqs[k] = tier

    skill_order = ["刀工", "備料", "火候", "煎炒", "蒸燉", "炸烤", "調味", "湯汁", "塑形", "統籌"]
    ordered_reqs = {k: reqs[k] for k in skill_order if k in reqs}

    return tier, ordered_reqs, is_lazy, lazy_signals, parent_match


def format_final_name(raw_title, is_lazy, lazy_signals):
    name = clean_dish_name(raw_title)
    if is_lazy:
        already_has_paren = bool(re.search(r"（[^）]*(?:懶人|簡化)[^）]*）", name))
        if not already_has_paren:
            suffix = "懶人簡化版"
            for sig, label in LAZY_SUFFIX_MAP:
                if sig in lazy_signals:
                    suffix = label
                    break
            if re.search(r"懶人", name):
                if suffix != "懶人簡化版" and suffix[:2] not in name:
                    name = f"{name}（{suffix}）"
            else:
                # Avoid redundant prefix+suffix like "電鍋麻辣滷味（電鍋懶人版）"
                if suffix[:2] in name:
                    suffix = "懶人簡化版"
                name = f"{name}（{suffix}）"
    return name


def infer_tags(rec, reqs, is_lazy):
    title = rec.get("title", "")
    full_text = " ".join([title] + rec.get("ingredients", []) + rec.get("steps", []))
    tags = []

    # Check distinctive non-Chinese / regional cuisines first
    if re.search(r"韓式|泡菜|韓式辣醬|辣炒年糕|部隊鍋|石鍋拌飯|雜菜|泰式|打拋|綠咖哩|紅咖哩|冬蔭|酸辣蝦|月亮蝦餅|越南|河粉|南洋|海南雞|叻沙|椒麻雞|檸檬魚|魚露|香茅|椰漿", full_text):
        tags.append("韓式／南洋")
    elif re.search(r"台式|三杯|滷肉|肉燥|剝皮辣椒|古早味|油蔥|客家|沙茶|瓜仔|麻油雞|麻油|破布子|九層塔|米粉湯|鹹酥雞|肉羹|蚵仔|刈包|蔥油餅|胡椒餅|棺材板", full_text):
        tags.append("台式")
    elif re.search(r"川菜|麻辣|麻婆|宮保|魚香|口水雞|水煮牛|水煮魚|花椒|豆瓣醬|酸菜魚|乾煸", full_text):
        tags.append("川菜")
    elif re.search(r"粵菜|港式|廣式|叉燒|煲仔|煲湯|燒臘|燒肉|腸粉|蘿蔔糕|豉汁|避風塘|滑蛋蝦|油雞|菠蘿麵包|閩菜|佛跳牆", full_text):
        tags.append("粵菜／閩菜")
    elif re.search(r"江浙|上海|魯菜|蘇州|揚州|東坡|獅子頭|蔥燒|無錫|糖醋魚|雪菜|醃篤鮮|醉雞|紅燒肉", full_text):
        tags.append("江浙／魯豫")
    elif re.search(r"日式|和風|味噌|照燒|壽喜燒|親子丼|丼飯|天婦羅|唐揚|茶碗蒸|拉麵|烏龍麵|玉子燒|漢堡排|馬鈴薯燉肉|柴魚.*昆布|關東煮|大阪燒|章魚燒|壽司|飯糰|抹茶|焦糖烤布丁", full_text):
        tags.append("日式")
    elif re.search(r"西式|法式|義式|義大利麵|燉飯|披薩|排餐|牛排|白醬|紅醬|青醬|奶油濃湯|濃湯|焗烤|培根|起司|起士|乳酪|帕瑪森|橄欖油|迷迭香|歐式|可頌|布朗尼|提拉米蘇|巴斯克|瑪芬|司康|派|塔|吐司|麵包|餅乾|蛋糕|鬆餅|布丁|奶酪|沙拉|早午餐|墨西哥", full_text):
        tags.append("西式／法餐")
    else:
        tags.append("中式家常")

    is_baking_dessert = bool(re.search(
        r"蛋糕|餅乾|吐司|麵包|布丁|奶酪|鬆餅|塔|派|泡芙|瑪芬|司康|布朗尼|提拉米蘇|巴斯克|馬卡龍|可麗露|甜點|甜湯|湯圓|麻糬|紅豆湯|豆花|果凍|雪Q餅|牛軋糖|可頌|千層酥|饅頭",
        title
    ))
    if is_baking_dessert:
        tags.append("烘焙甜點")
    elif re.search(r"麵|飯|粥|餃|包|餅|捲|壽司|烏龍|拉麵|燉飯|義大利麵|米粉|冬粉|年糕|披薩|吐司|三明治|漢堡", title):
        tags.append("麵點主食")
    elif re.search(r"炒|煎|煸", title) and "煎炒" in reqs:
        tags.append("快手熱炒")
    elif re.search(r"炸|烤|氣炸|焗|酥", title) and "炸烤" in reqs:
        tags.append("蒸烤油炸")
    elif "蒸燉" in reqs and re.search(r"湯|煲|燉|滷|紅燒|清蒸|蒸|燜|煨|鍋|咖哩", title):
        tags.append("燉滷煲湯")
    elif "炸烤" in reqs:
        tags.append("蒸烤油炸")
    elif "煎炒" in reqs:
        tags.append("快手熱炒")
    elif "蒸燉" in reqs:
        tags.append("燉滷煲湯")
    else:
        tags.append("快手熱炒")

    if is_lazy:
        tags.append("懶人簡化")

    return list(dict.fromkeys(tags))


def build_clean_analysis(rec, reqs, is_lazy, lazy_signals):
    ings = []
    for raw in rec.get("ingredients", [])[:7]:
        if NON_FOOD_INGREDIENT_RE.search(raw):
            continue
        item = re.sub(r"^\[[^\]]+\]\s*", "", raw)
        item = re.sub(r"^(?:麵團|麵糰|主料|配料|食材|材料|醬汁|醃料|調味料)[：:]\s*", "", item)
        item = re.sub(r"\.{2,}.*$", "", item)
        item = re.sub(r"\s+[\d./~～\-－一二兩三四五六七八九十半少許適量克g公克毫升mlcc大匙小匙匙碗杯顆粒根條片塊包罐盒把]+.*$", "", item, flags=re.I)
        item = re.sub(r"[（(][^）)]*$", "", item)  # strip unclosed parens
        item = re.sub(r"[（(][^）)]*[）)]", "", item)
        item = re.sub(r"\d+(?:條|個|顆|克|g|包|片|塊|把)$", "", item)
        item = strip_emojis(item).strip(" ：:()（）.,，、")
        if item and 1 <= len(item) <= 10 and item not in ings:
            ings.append(item)
        if len(ings) >= 4:
            break

    clean_steps = []
    for st in rec.get("steps", []):
        line = strip_emojis(st.split("\n")[0])
        line = re.sub(r"https?://\S+", "", line)
        line = re.sub(r"[※★☆]+.*$", "", line)
        line = re.sub(r"^(?:步驟\s*\d+|\d+\s*[.、)）])\s*", "", line)
        line = re.sub(r"^(?:材料|食材)[：:].*$", "", line)
        line = re.sub(r"\s+", " ", line).strip(" 。，,！!~～；;:")
        if len(line) < 6:
            continue
        if re.search(r"準備好?以上食材|準備所有食材|準備食材$|備好材料|備妥材料|這裡不做湯|開動|完成啦|上桌囉|好好吃|超下飯|謝謝|追蹤|分享|一口接一口", line):
            continue
        clean_steps.append(line)

    summary_parts = []
    if ings:
        summary_parts.append(f"以{'、'.join(ings[:4])}為主料")

    step_snippets = []
    for s in clean_steps[:4]:
        clause = re.split(r"[。！？!]", s)[0].strip(" ；;，,")
        if len(clause) > 34:
            sub = re.split(r"[，,；;]", clause)
            clause = "，".join(sub[:2]) if len(sub) >= 2 and len("，".join(sub[:2])) <= 36 else clause[:32]
        clause = clause.strip(" ；;，,（(")
        if len(clause) >= 6 and clause not in step_snippets:
            step_snippets.append(clause)
        if len(step_snippets) >= 2:
            break

    if step_snippets:
        summary_parts.append("；".join(step_snippets))

    if is_lazy and lazy_signals:
        summary_parts.append(f"採{'／'.join(lazy_signals[:2])}簡化工序降低操作門檻")

    text = "，".join(summary_parts[:2])
    if len(summary_parts) >= 3:
        text += "；" + summary_parts[2]
    text = re.sub(r"[；;]{2,}", "；", text)
    text = text.rstrip("，；。 ") + "。"
    return text


def serialize_dishes_js(dish_tags, tier_meta, dishes):
    return (
        "(function (app) {\n"
        f"  app.DISH_TAGS = {json.dumps(dish_tags, ensure_ascii=False, indent=2)};\n\n"
        f"  app.TIER_META = {json.dumps(tier_meta, ensure_ascii=False, indent=2)};\n\n"
        f"  app.DISHES = {json.dumps(dishes, ensure_ascii=False, indent=2)};\n"
        "})(window.CulinaryApp = window.CulinaryApp || {});\n"
    )


def main():
    parser = argparse.ArgumentParser(description="Analyze crawled batch recipes and import into data/dishes.js.")
    parser.add_argument("--input", nargs="+", required=True, help="One or more crawled batch JSON files.")
    parser.add_argument("--limit", type=int, default=300, help="Exact number of new dishes to import.")
    parser.add_argument("--write", action="store_true", help="Write updated data/dishes.js (omit for dry-run).")
    parser.add_argument("--report", default="", help="Optional path to save graded batch preview JSON.")
    args = parser.parse_args()

    raw_items = []
    for p in args.input:
        raw_payload = json.loads(Path(p).read_text(encoding="utf-8"))
        raw_items.extend([r for r in raw_payload.get("results", []) if r.get("status") == "found"])

    existing = load_existing_data()
    existing_dishes = existing["DISHES"]
    existing_ultimate = existing["ULTIMATE_DISHES"]
    existing_standard = [d for d in existing_dishes if not d.get("isLazy")]

    existing_urls = {d.get("recipeUrl", "").rstrip("/") for d in existing_dishes + existing_ultimate}
    existing_base_names = set()
    for d in existing_dishes + existing_ultimate:
        base = re.sub(r"（.*?）|\(.*?\)", "", d["name"]).strip().lower()
        existing_base_names.add(base)
        short = re.sub(r"^(?:家常|台式|日式|中式|法式|經典|川味|川菜|港式|廣式|手工|香煎|古法|國宴)", "", base)
        if len(short) >= 3:
            existing_base_names.add(short)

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

    seen_urls = set(existing_urls)
    seen_names = set(existing_base_names)
    graded_new = []
    skipped = Counter()

    for rec in raw_items:
        if len(graded_new) >= args.limit:
            break
        url = (rec.get("url") or "").rstrip("/")
        title = rec.get("title") or ""
        if not url.startswith("https://") or url in seen_urls:
            skipped["duplicate_or_bad_url"] += 1
            continue
        if any(re.search(pat, title, re.I) for pat in EXCLUDE_TITLE_PATTERNS):
            skipped["excluded_non_dish"] += 1
            continue

        tier, reqs, is_lazy, lazy_signals, parent_match = grade_skills_and_tier(rec, existing_standard)
        final_name = format_final_name(title, is_lazy, lazy_signals)
        base_key = re.sub(r"（.*?）|\(.*?\)", "", final_name).strip().lower()

        if len(base_key) < 2 or any(re.search(pat, final_name, re.I) for pat in EXCLUDE_TITLE_PATTERNS):
            skipped["bad_or_excluded_name"] += 1
            continue
        if base_key in seen_names:
            skipped["duplicate_name"] += 1
            continue

        seen_urls.add(url)
        seen_names.add(base_key)

        tier_max_num[tier] += 1
        if is_lazy:
            max_lazy_idx += 1
            dish_id = f"lazy-{max_lazy_idx}"
        else:
            tier_max_std_idx[tier] += 1
            dish_id = f"d{tier}-{tier_max_std_idx[tier]}"

        tags = infer_tags(rec, reqs, is_lazy)
        analysis = build_clean_analysis(rec, reqs, is_lazy, lazy_signals)

        entry = {
            "id": dish_id,
            "tier": tier,
            "num": tier_max_num[tier],
            "name": final_name,
        }
        if is_lazy:
            entry["isLazy"] = True
            if parent_match:
                entry["parentName"] = f"{parent_match['name']}（{LEVEL_NAMES[parent_match['tier']]}）"
        entry.update({
            "analysis": analysis,
            "reqs": reqs,
            "tags": tags,
            "recipeSource": rec.get("source") or "愛料理 iCook",
            "recipeTitle": title,
            "recipeUrl": rec["url"],
        })
        graded_new.append(entry)

    tier_dist = Counter(d["tier"] for d in graded_new)
    lazy_dist = sum(1 for d in graded_new if d.get("isLazy"))
    tag_dist = Counter(t for d in graded_new for t in d["tags"])
    source_dist = Counter(d["recipeSource"] for d in graded_new)

    print(f"Graded {len(graded_new)}/{args.limit} new dishes (skipped: {dict(skipped)})")
    print(f"Tier distribution: {dict(sorted(tier_dist.items()))}")
    print(f"Lazy variants: {lazy_dist} | Standard: {len(graded_new) - lazy_dist}")
    print(f"Sources: {dict(source_dist)}")
    print(f"Tag counts: {dict(tag_dist.most_common())}")

    if args.report:
        Path(args.report).write_text(json.dumps(graded_new, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"Wrote graded report to {args.report}")

    if args.write:
        new_tags = list(existing["DISH_TAGS"])
        for extra in EXTRA_RECOMMENDED_TAGS:
            if extra not in new_tags and tag_dist[extra] > 0:
                if "懶人簡化" in new_tags:
                    new_tags.insert(new_tags.index("懶人簡化"), extra)
                else:
                    new_tags.append(extra)

        merged = existing_dishes + graded_new
        merged.sort(key=lambda d: (d["tier"], d["num"]))

        DISHES_JS_PATH.write_text(
            serialize_dishes_js(new_tags, existing["TIER_META"], merged),
            encoding="utf-8",
        )
        print(f"Updated {DISHES_JS_PATH}: total DISHES={len(merged)} (+ {len(existing_ultimate)} Ultimate = {len(merged) + len(existing_ultimate)})")


if __name__ == "__main__":
    main()
