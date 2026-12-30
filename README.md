# 廚藝技能樹與六階里程碑料理圖鑑（三頁式專案）

以實際食譜工序與烹調原理拆解的互動式廚藝技能樹專案，拆分為三個專責頁面，進度透過 `localStorage` 自動跨頁同步。

## 三頁架構

1. **首頁（`index.html`）**：系統用途簡介、三步驟修煉流程、目前進度儀表板、廚藝稱號成就與兩個子頁面入口。
2. **技能程度檢定（`assessment.html`）**：列出 10 項核心技能從「入門」至「大成」的各級自我檢驗標準、對應等級的烹飪術語小卡、以練菜帶動升級的推薦料理，支援勾選驗收題一鍵晉升或直接修改技能高度。
3. **料理菜單（`menu.html`）**：依目前技能程度即時篩選六階共 1,500 道實爬料理（含正統料理、懶人／簡化降級版與 10 道終極 Ultimate 殿堂料理），每道皆附真實參考食譜連結，支援 15 項分類標籤篩選、「升階挑戰」模式、「只看零陌生術語」新手安全篩選、條件書籤與連結分享。

## 專案結構

```text
culinary-skill-tree/
├── index.html                    # 首頁：系統簡介、儀表板與稱號成就
├── assessment.html               # 技能程度檢定：各級自檢標準、術語徽章與練菜建議
├── menu.html                     # 料理菜單：多維篩選、升階挑戰與 Ultimate 工序彈窗
├── package.json                  # npm 依賴（mongory-js、esbuild）與建置／驗證腳本
├── .github/workflows/pages.yml   # GitHub Actions 自動驗證、建置並部署 GitHub Pages
├── scripts/
│   ├── build.js                  # 以 esbuild 從 ES Modules 與 node_modules 打包乾淨的 dist/
│   └── verify-schema.js          # 全量資料 Schema、術語覆蓋率與跨語言守門規則檢查
├── styles/
│   ├── variables.css             # 色彩系統、六階色票與設計變數
│   ├── base.css                  # 共用導覽列、Hero、按鈕與版面
│   └── components.css            # 卡片、技能檢定、術語浮窗與彈窗樣式
├── data/
│   ├── skills.js                 # 4 大領域、10 項技能與 Lv.1～Lv.5 自檢標準
│   ├── dishes.js                 # 第 1～5 階里程碑料理與 15 項分類標籤
│   ├── finale.js                 # 第 6 階「終極 Ultimate」10 道殿堂料理
│   ├── achievements.js           # 廚藝稱號與條件規則
│   ├── glossary.js               # 60 個技能綁定烹飪術語與白話解釋
│   └── validation-rules.json     # 跨語言資料品質守門規則
├── js/
│   ├── store.js                  # 共用狀態管理、localStorage 持久化與升階差值計算
│   ├── mongory-helpers.js        # 菜單篩選、自訂條件、成就與練菜推薦引擎
│   ├── glossary.js               # 術語標註、陌生術語偵測與互動浮窗
│   ├── common.js                 # 共用導覽列、統計卡片與技能總覽條
│   ├── home.js                   # 首頁邏輯
│   ├── assessment.js             # 技能程度檢定頁邏輯
│   └── menu.js                   # 料理菜單頁篩選、分頁、書籤與彈窗邏輯
├── crawler/                      # 多來源公開食譜爬蟲與語意定級匯入工具
└── tests/
    └── interactive.test.js       # Playwright 三頁跨頁端對端互動測試
```

## 快速開始

需要 Node.js 18+：

```bash
# 1. 安裝依賴（mongory-js 與 esbuild）
npm install

# 2. 以 esbuild 從 ES Modules 與 node_modules 打包靜態產物至 dist/
npm run build

# 3. 本機預覽（或直接雙擊 dist/index.html 以 file:// 開啟）
npm run serve
```

## 驗證與測試

```bash
# 檢查所有料理、術語 Schema 與資料守門規則
npm run verify:schema

# 自動打包並執行 Playwright Headless E2E 互動測試（含手機版 RWD 檢查）
npm test
```

## GitHub Pages 部署

本專案已配置 [.github/workflows/pages.yml](.github/workflows/pages.yml)：推送到 `main` 時會自動執行 `npm ci`、`npm run verify:schema`、`npm run build`，並將乾淨的 `dist/` 部署至 GitHub Pages。

> 首次切換時，請於 GitHub 倉庫 **Settings → Pages → Build and deployment → Source** 選擇 **GitHub Actions**。
