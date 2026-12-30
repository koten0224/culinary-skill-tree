# Culinary Skill Tree 專案開發規則

本文件為 `culinary-skill-tree` 專案的常駐規範，適用於本目錄及所有子目錄。

---

## 1. 專案架構與輕量建置原則

- **靜態三頁架構**：
  - `index.html`：首頁簡介、總覽儀表板、雙子頁入口與廚藝稱號成就。
  - `assessment.html`：10 項技能程度調整、`Lv.1`～`Lv.5` 自檢晉升、術語徽章與料理練習推薦。
  - `menu.html`：6 階料理篩選、升階挑戰排序、分類標籤篩選、零陌生術語篩選、參考食譜連結與 Ultimate 工序彈窗。
- **純 ES Modules + `node_modules` 建置原則**：
  - 專案宣告 `"type": "module"`，所有 `data/*.js`、`js/*.js`、`scripts/*.js` 與 `tests/*.js` 皆採標準 ES Module（`import` / `export`），直接從 `node_modules` 匯入 `mongory-js`，不保留 `vendor/` 目錄亦不使用全域 `window.CulinaryApp` 命名空間。
  - 透過 `npm run build`（`scripts/build.js` + `esbuild`）將三頁入口打包至 `dist/assets/*.js` 並輸出靜態 `dist/`（含 `dist/index.html`、`dist/assessment.html`、`dist/menu.html`）；**禁止**將 `node_modules/`、`dist/` 提交至 Git。
  - GitHub Pages 透過 `.github/workflows/pages.yml` 自動執行 `npm ci`、`npm run verify:schema` 與 `npm run build`，僅部署乾淨的 `dist/` 靜態產物（本機執行 `npm run build` 後亦可直接雙擊 `dist/index.html` 離線開啟）。
- **狀態同步**：
  - 跨頁狀態存放於 `localStorage` 鍵 `culinary_skill_tree_v2`（`js/store.js` 向下相容 `v1`）。
  - 升階挑戰定義固定為 `totalGap > 0 && maxSingleGap === 1`（尚未達標且每項缺口至多 +1 階）。

---

## 2. 資料寫入規範

> 資料結構屬於靜態契約與寫入規範，修改資料檔時須嚴格遵守下列 Schema。

### 2.1 技能鍵值與等級範圍（`data/skills.js`）

- 僅限使用以下 10 個技能 ID，不可自創別名：
  `刀工`、`備料`、`火候`、`煎炒`、`蒸燉`、`炸烤`、`調味`、`湯汁`、`塑形`、`統籌`
- 技能等級為整數 `1`～`5`（對應 `入門`、`初級`、`中級`、`高級`、`大成`）。

### 2.2 第 1～5 階料理 Schema（`data/dishes.js` → `app.DISHES`）

每筆物件必填欄位：

```js
{
  id: "d2-11",                // 唯一 ID；標準菜為 d<tier>-<n>，懶人版為 lazy-<n>
  tier: 2,                    // 整數 1..5
  num: 11,                    // 該 tier 內的流水編號
  name: "菜名",
  analysis: "精簡實作工序分析（1～2 句，須與真實食譜步驟一致）",
  reqs: { "刀工": 2, "火候": 2 }, // 各項等級不可大於所屬 tier
  tags: ["中式家常", "快手熱炒"], // 必須皆存在於 app.DISH_TAGS
  recipeSource: "愛料理 iCook",
  recipeTitle: "原始食譜標題",
  recipeUrl: "https://..."    // 必須為可開啟的真實 HTTPS 食譜連結
}
```

**懶人／簡化版額外必填規則**：
- `name` 必須於括號內明確標示簡化性質（如 `紅燒肉（電鍋懶人版）`、`法式可頌（市售酥皮簡化版）`）。
- 加上 `"isLazy": true`；若有對應正統原版料理，補上 `"parentName": "<原菜名>（<原階級>）"`。
- `tags` 必須包含 `"懶人簡化"`。
- `id` 使用連續的 `"lazy-<n>"`。

### 2.3 第 6 階終極料理 Schema（`data/finale.js` → `app.ULTIMATE_DISHES`）

除上述基本欄位（`tier: 6`、`reqs` 須有 6～8 項核心技能達 `5`）外，另須包含：
- `tierLabel: "終極 Ultimate"`
- `kicker`（頁眉標語）、`quote`（引言）
- `stages`：3 段工序陣列，每段包含 `num`、`title`、`points`（陣列）
- `reqDetails`：對應 `reqs` 的詳細說明陣列，每項包含 `skill`、`level`、`desc`

### 2.4 分類標籤（`app.DISH_TAGS`）

- 優先從既有 15 個標籤選取（每道建議 2～3 個：菜系／風味 + 烹調法，懶人版加 `"懶人簡化"`）：
  `中式家常`、`台式`、`川菜`、`粵菜／閩菜`、`江浙／魯豫`、`日式`、`西式／法餐`、`快手熱炒`、`燉滷煲湯`、`蒸烤油炸`、`麵點主食`、`國宴功夫菜`、`韓式／南洋`、`烘焙甜點`、`懶人簡化`
- 若確有新增標籤需求，必須同步更新 `data/dishes.js` 的 `app.DISH_TAGS`。

---

## 3. 外部食譜爬蟲規範

- 僅存取公開食譜頁面與官方 API（iCook、Cookpad 台灣、BBC Good Food、Wikipedia MediaWiki API）。
- **禁止**嘗試繞過 CAPTCHA、Cloudflare、403 阻擋或私人 API；若站點封鎖即跳過並回報。
- 必須維持請求限速（一般食譜站間隔 ≥ 0.15～0.25s，Wikipedia API ≥ 0.65s）與明確 `User-Agent`。
- 新爬取食譜的技能分級、懶人判定與分類標籤**一律交由 Agent／子代理語意判讀**（依 `skill-tier-grading`），不以純正規表達式規則自動定級；入庫前統一經 `crawler/import_graded_dishes.py` 驗證 Schema。

---

## 4. 變更驗證與版本控制

- 任何資料、JS、HTML、CSS 變更後，必須執行 `npm run verify:schema` 與 `npm test`（`npm run build && node tests/interactive.test.js`）確認全部通過（包含資料守門規則、分頁、搜尋防抖、術語提示與 `390×844` 手機版零橫向溢出）。
- E2E 測試採動態不變量驗證（直接讀取資料集計算期望值），增刪料理時**無須**手動修改寫死數量斷言。
- Commit 採 Conventional Commits（`feat` / `fix` / `docs` / `test` / `chore`），依關注點原子拆分。
- 未經使用者明確指示，不刪除桌面上的舊單檔 `../culinary-skill-tree.html`。
