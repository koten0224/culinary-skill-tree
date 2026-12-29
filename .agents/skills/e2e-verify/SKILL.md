---
name: e2e-verify
description: >-
  Run automated verification for culinary-skill-tree, including JS data schema
  integrity validation, Playwright headless Chromium E2E interaction tests, and
  mobile RWD overflow checks. Use after editing data, UI, styles, or tests.
---

# 自動驗證（Automated Verification）

在變更資料、頁面互動、樣式或測試後，依序執行靜態資料檢查與 Playwright Headless E2E 測試，確保專案在零建置 `file://` 環境與手機版皆零錯誤。

## 步驟

### 1. 資料結構完整性檢查

執行以下 Node 單行驗證腳本，檢查 `data/skills.js`、`data/dishes.js`、`data/finale.js` 的語法、Schema 與參照一致性（完全在沙盒內執行）：

```bash
node -e '
const fs = require("fs"), vm = require("vm"), assert = require("assert");
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ["data/skills.js", "data/dishes.js", "data/finale.js"]) {
  vm.runInContext(fs.readFileSync(f, "utf8"), ctx);
}
const { SKILLS, DISH_TAGS, DISHES, ULTIMATE_DISHES } = ctx.window.CulinaryApp;
const validSkills = new Set(SKILLS.map(s => s.id));
const validTags = new Set(DISH_TAGS);
const all = [...DISHES, ...ULTIMATE_DISHES];
const ids = new Set();

for (const d of all) {
  assert(d.id && !ids.has(d.id), `Duplicate or missing id: ${d.id}`);
  ids.add(d.id);
  assert(Number.isInteger(d.tier) && d.tier >= 1 && d.tier <= 6, `Bad tier: ${d.id}`);
  assert(typeof d.recipeUrl === "string" && d.recipeUrl.startsWith("https://"), `Bad URL: ${d.id}`);
  assert(Array.isArray(d.tags) && d.tags.length > 0, `Missing tags: ${d.id}`);
  for (const t of d.tags) assert(validTags.has(t), `Unknown tag "${t}" on ${d.id}`);
  for (const [sk, lv] of Object.entries(d.reqs)) {
    assert(validSkills.has(sk), `Unknown skill "${sk}" on ${d.id}`);
    assert(Number.isInteger(lv) && lv >= 1 && lv <= 5, `Bad level ${lv} on ${d.id}.${sk}`);
    if (d.tier <= 5) assert(lv <= d.tier, `Req ${sk}:${lv} exceeds tier ${d.tier} on ${d.id}`);
  }
  if (d.isLazy) assert(d.tags.includes("懶人簡化"), `Lazy dish missing 懶人簡化 tag: ${d.id}`);
  if (d.tier === 6) {
    assert(Array.isArray(d.stages) && d.stages.length === 3, `Ultimate needs 3 stages: ${d.id}`);
    assert(Array.isArray(d.reqDetails) && d.reqDetails.length > 0, `Ultimate needs reqDetails: ${d.id}`);
  }
}
const lazyCount = DISHES.filter(d => d.isLazy).length;
console.log(`SCHEMA OK: total=${all.length} (standard=${DISHES.length - lazyCount}, lazy=${lazyCount}, ultimate=${ULTIMATE_DISHES.length})`);
'
```

### 2. 同步測試斷言（若有增刪料理）

若本次變更調整了料理總數、懶人版數量或 Tier 1 料理數，先檢查並同步更新 [tests/interactive.test.js](../../../tests/interactive.test.js) 中的對應數字斷言：
- 總料理數（例如 `0 / 66 道`、`.dish-card` count、`.recipe-link-btn` count）
- 初始升階挑戰數（Lv.0 時等於 Tier 1 全部料理數）
- `#懶人簡化` 篩選結果數與 `.lazy-pill` 數

### 3. 執行 Playwright Headless E2E 測試

在專案根目錄執行（預設於沙盒內即可執行，無需開啟網路）：

```bash
node tests/interactive.test.js
```

確認所有測項皆輸出 `PASS:` 且摘要為 `Summary: N/N passed`、結束碼為 `0`。測試涵蓋：
1. 首頁儀表板、雙子頁入口、無 Console / Page 錯誤
2. 技能程度檢定頁操作、自檢勾選晉升、快速預設值
3. 料理菜單頁外部連結檢查（全 `https://` + `target="_blank"`）、分類標籤與懶人版篩選
4. 升階挑戰（Stretch Challenge）缺口升冪排序與微升階／完整跳階子篩選
5. Ultimate 6 道工序彈窗切換與跨頁 `localStorage` 同步
6. 手機版（`390×844`）三頁零橫向溢出（`scrollWidth <= clientWidth`）

### 4. 常見失敗排錯指南

- **`innerText` 斷言不符**：Flexbox 元素會帶換行符，須透過測試內的 `getNormalizedText()` 正規化空白。
- **Playwright strict mode 命中多個節點**：導覽列連結須限定 `.top-nav .nav-link[href="..."]`，避免同時匹配 `.brand-link`。
- **手機版出現橫向溢出**：檢查卡片標頭 `.dish-top`、`.dish-title-wrap`、`.dish-actions` 是否漏掉 `flex-wrap: wrap` 或長連結未斷行。
- **找不到 Playwright 模組**：[tests/interactive.test.js](../../../tests/interactive.test.js) 內建 `loadPlaywright()` 會自動 fallback 至全域 NVM 路徑；若切換 Node 版本，設定 `NODE_PATH` 指向全域 `node_modules`。
