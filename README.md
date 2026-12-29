# 廚藝技能樹與六階里程碑料理圖鑑（三頁式專案）

以實際食譜工序與烹調原理拆解的互動式廚藝技能樹專案，拆分為三個精簡專責頁面，進度透過 `localStorage` 自動跨頁同步。

## 三頁架構

1. **首頁（`index.html`）**：系統用途簡介、三步驟修煉流程、目前進度儀表板，以及兩個子頁面的導引入口。
2. **技能程度檢定（`assessment.html`）**：列出 10 項核心技能從「入門」至「大成」的各級自我檢驗標準，支援勾選驗收題一鍵晉升，或直接點擊修改各項技能高度。
3. **料理菜單（`menu.html`）**：依目前技能程度即時篩選六階共 66 道料理（50 道入門～大成正統版 ＋ **10 道懶人／簡化降級版** ＋ **6 道終極 Ultimate 殿堂料理**），每道均附實爬參考食譜連結，支援 **13 項分類標籤（Tag）篩選** 與 **「升階挑戰」** 模式。

## 專案結構

```text
culinary-skill-tree/
├── index.html          # 首頁：系統簡介與子頁入口
├── assessment.html     # 技能程度檢定：各級自檢標準與技能高度修改
├── menu.html           # 料理菜單：依技能篩選、升階挑戰與開水白菜工序詳解
├── README.md           # 專案說明文件
├── styles/
│   ├── variables.css   # 色彩系統、六階色票與設計變數
│   ├── base.css        # 共用導覽列、Hero、按鈕與版面
│   └── components.css  # 首頁入口卡、技能檢定卡、菜單卡片、升階模式與彈窗
├── data/
│   ├── skills.js       # 4 大領域、10 項技能、5 階說明與 Lv.1～Lv.5 自檢標準
│   ├── dishes.js       # 六階里程碑說明（含終極 Ultimate）與 50 道料理資料
│   └── finale.js       # 第六階「終極 Ultimate」6 道殿堂料理三階段工序與技能要求
├── js/
│   ├── store.js        # 共用狀態管理、localStorage 持久化、達標與升階差值計算
│   ├── common.js       # 共用導覽列、統計卡片與技能總覽條
│   ├── home.js         # 首頁邏輯
│   ├── assessment.js   # 技能程度檢定頁邏輯
│   └── menu.js         # 料理菜單頁篩選、升階挑戰與開水白菜詳解彈窗邏輯
├── crawler/
│   ├── crawl_recipes.py       # 多來源食譜爬蟲（愛料理、Cookpad、BBC Good Food、維基百科 API）
│   ├── crawl_lazy_variants.py # 懶人／簡化版食譜爬蟲與自動技能降級分析器
│   ├── crawled_recipes.json   # 56 道正統料理實爬資料
│   ├── lazy_variants.json     # 懶人／簡化版實爬與降級分析資料
│   └── audit_report.md        # 描述與分級準確性核對報告
└── tests/
    └── interactive.test.js    # Playwright 三頁跨頁端對端互動測試
```

## 開啟與測試

- **開啟網頁**：直接雙擊 `index.html` 即可在瀏覽器使用（支援 `file://` 協議），或於專案目錄執行 `python3 -m http.server 8000`。
- **執行 Playwright 互動測試**：
  ```bash
  node tests/interactive.test.js
  ```
