---
name: recipe-crawler
description: >-
  Crawl and filter real recipes from public sources (iCook, Cookpad Taiwan, BBC
  Good Food, Wikipedia API) by specific dish names OR by a random count. Use
  when the user asks to crawl recipes, search verified recipe URLs, discover
  random new dishes, or find lazy/simplified recipe variants.
---

# 食譜爬取與過濾（Recipe Crawler & Filter）

透過封裝好的 CLI 腳本 [scripts/fetch_recipes.py](./scripts/fetch_recipes.py)，支援**指定菜名爬取**與**指定數量隨機爬取**兩種模式，並自動解析 Schema.org JSON-LD、過濾離題／過短食譜、偵測技能關鍵字與懶人簡化信號。

## 支援模式與指令

> 注意：本腳本需要對外網路連線；若在沙盒內連線被阻擋，再對單一爬蟲指令申請外部執行。

### 模式一：指定菜名爬取（`--dishes`）

支援以空白或逗號傳入一至多道菜名，依序嘗試 `iCook -> Cookpad 台灣 -> BBC Good Food -> Wikipedia API`：

```bash
# 爬取指定菜名（自動多來源 fallback）
python3 .agents/skills/recipe-crawler/scripts/fetch_recipes.py \
  --dishes "宮保雞丁" "日式漢堡排" "提拉米蘇"

# 只爬指定菜名的懶人／簡化版（自動附帶電鍋/氣炸/懶人搜尋策略與過濾）
python3 .agents/skills/recipe-crawler/scripts/fetch_recipes.py \
  --dishes "紅燒肉,馬鈴薯燉肉" --lazy

# 指定來源與自訂標題過濾詞
python3 .agents/skills/recipe-crawler/scripts/fetch_recipes.py \
  --dishes "beef wellington" --source bbc --must "wellington" --reject "salmon"
```

### 模式二：輸入數量隨機爬取（`--random N`）

從 iCook 公開熱門頁與隨機洗牌的多元料理主題池抓取 `N` 道真實食譜，預設自動排除已在 `data/dishes.js` 與 `data/finale.js` 中的料理：

```bash
# 隨機爬取 5 道尚未收錄的真實食譜
python3 .agents/skills/recipe-crawler/scripts/fetch_recipes.py --random 5

# 隨機爬取 3 道懶人／電鍋／氣炸簡化版食譜
python3 .agents/skills/recipe-crawler/scripts/fetch_recipes.py --random 3 --lazy

# 依特定主題隨機爬取（例：日式、川菜、湯品）並存成 JSON 檔
python3 .agents/skills/recipe-crawler/scripts/fetch_recipes.py \
  --random 5 --topic "日式" --out /tmp/crawled_batch.json
```

## 常用參數說明

| 參數 | 說明 |
| :--- | :--- |
| `--dishes <names...>` | 指定一或多個菜名（支援空白或逗號分隔） |
| `--random <N>` | 隨機爬取 `N` 道食譜（與 `--dishes` 擇一） |
| `--lazy` | 啟用懶人／簡化版模式（優先鎖定電鍋、氣炸、免炸、冷凍酥皮、簡易等食譜） |
| `--source <auto\|icook\|cookpad\|bbc\|wiki>` | 限定爬取來源，預設 `auto` |
| `--topic <keyword>` | 隨機模式限定主題關鍵字（預設由內建多菜系主題池隨機抽樣） |
| `--must <words...>` | 標題至少須包含其中一詞（可用逗號分隔） |
| `--reject <words...>` | 標題包含任一詞即排除（可用逗號分隔） |
| `--include-existing` | 隨機模式下允許抓到菜單中已存在的料理（預設自動去重排除） |
| `--seed <int>` | 指定隨機種子以便重現抽樣結果 |
| `--out <path>` | 將完整 JSON 結果寫入檔案（未指定時輸出摘要並將 JSON 印至 stdout） |

## 內建過濾與避坑規則

腳本已內建下列保護機制，無須人工重複處理：
1. **iCook 無結果 Fallback 防護**：iCook 查無結果時仍會回傳熱門食譜連結，腳本強制比對菜名關鍵字與 `--must` / `--reject` 規則，避免抓到完全不相關的料理。
2. **JSON-LD 完整性驗證**：僅保留具備 Schema.org `Recipe`、至少 2 項食材與 2 個步驟的真實食譜頁面（Wikipedia 工藝條目除外）。
3. **懶人信號自動標記**：自動偵測 `電鍋/萬用鍋`、`氣炸鍋`、`冷凍酥皮`、`免油炸`、`現成高湯/懶人`，輸出 `isLazyDetected` 與 `lazySignals` 供後續交給 `skill-tier-grading` 進行降級判定。
4. **站點紅線與禮貌限速**：僅存取公開來源（已排除已知失效或 403 站點），iCook/Cookpad/BBC 間隔 ≥ 0.25s，Wikipedia API 間隔 ≥ 0.65s。

## 批次全站重爬（維護既有菜單）

若需重新稽核專案內既有的全部 56 道標準／終極料理或 10 道懶人變體，直接執行專案既有批次腳本：
- [crawler/crawl_recipes.py](../../../crawler/crawl_recipes.py)
- [crawler/crawl_lazy_variants.py](../../../crawler/crawl_lazy_variants.py)

## 輸出後的銜接流程

取得爬取結果 JSON 後，若要將新菜納入菜單：
1. 批量（> 10 道）先以 [import_graded_dishes.py](../../../crawler/import_graded_dishes.py) `--prepare` 去重並切分為每批 50 道。
2. 依 `skill-tier-grading` 派發平行子代理逐道語意評級（不再使用正則初判）。
3. 以 `import_graded_dishes.py --import ... --write` 驗證 Schema 並寫入 `data/dishes.js`。
4. 使用 `e2e-verify` 執行 Schema 檢查與動態 Playwright 測試。
