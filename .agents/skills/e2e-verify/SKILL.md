---
name: e2e-verify
description: >-
  Run automated verification for culinary-skill-tree, including JS data schema
  integrity validation, Playwright headless Chromium E2E interaction tests, and
  mobile RWD overflow checks. Use after editing data, UI, styles, or tests.
---

# 自動驗證（Automated Verification）

在變更資料、頁面互動、樣式或測試後，依序執行靜態資料檢查與 Playwright Headless E2E 測試，確保建置產物、資料規則與手機版皆零錯誤。

## 步驟

### 1. 資料結構與守門規則檢查

執行 npm 驗證腳本，檢查 `data/skills.js`、`data/dishes.js`、`data/finale.js`、`data/achievements.js`、`data/glossary.js` 與 `data/validation-rules.json`（完全在沙盒內執行）：

```bash
npm run verify:schema
```

確認輸出 `SCHEMA OK: total=...` 且結束碼為 `0`。

### 2. 執行建置與 Playwright Headless E2E 測試（動態不變量驗證）

[tests/interactive.test.js](../../../tests/interactive.test.js) 會於執行時動態讀取資料檔計算期望值（增刪料理無須手動修改斷言常數），在專案根目錄執行：

```bash
npm test
```

（若已先建置過 `vendor/mongory.js`，也可直接執行 `node tests/interactive.test.js`。）

確認所有測項皆輸出 `PASS:` 且摘要為 `Summary: N/N passed`、結束碼為 `0`。測試涵蓋：
1. 首頁儀表板、雙子頁入口、無 Console / Page 錯誤
2. 技能程度檢定頁操作、自檢勾選晉升、快速預設值
3. 料理菜單頁預設分頁（30 道）、載入更多、展開全量外部連結檢查（全 `https://` + `target="_blank"`）、分類標籤／懶人版篩選與 180ms 防抖搜尋
4. 升階挑戰（Stretch Challenge）缺口升冪排序不變量與微升階子篩選
5. Ultimate 工序彈窗切換與跨頁 `localStorage` 同步
6. 手機版（`390×844`）三頁零橫向溢出（`scrollWidth <= clientWidth`）

### 3. 常見失敗排錯指南

- **`innerText` 斷言不符**：Flexbox 元素會帶換行符，須透過測試內的 `getNormalizedText()` 正規化空白。
- **Playwright strict mode 命中多個節點**：導覽列連結須限定 `.top-nav .nav-link[href="..."]`，避免同時匹配 `.brand-link`。
- **手機版出現橫向溢出**：檢查卡片標頭 `.dish-top`、`.dish-title-wrap`、`.dish-actions` 是否漏掉 `flex-wrap: wrap` 或長連結未斷行。
- **找不到 Playwright 模組**：[tests/interactive.test.js](../../../tests/interactive.test.js) 內建 `loadPlaywright()` 會自動 fallback 至全域 NVM 路徑；若切換 Node 版本，設定 `NODE_PATH` 指向全域 `node_modules`。
