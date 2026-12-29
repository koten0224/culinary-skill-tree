---
name: skill-tier-grading
description: >-
  Semantically analyze real recipe ingredients and cooking steps via agent or
  parallel subagents (never regex heuristics) to determine required culinary
  skills (10 skills, Lv.1–Lv.5), dish tier (Tier 1–6), lazy/simplified
  downgrades, clean dish names, and category tags in culinary-skill-tree.
---

# 技能與分級判定（Subagent Semantic Grading）

一律由 **Agent／平行子代理語意判讀真實食譜** 的食材清單與製作步驟，對照專案基準完成分級、懶人降級、菜名清理與標籤分類。**不使用純正規表達式規則初判**（實測正則階級誤判率達 30%+、核心欄位誤判率達 62%）。

## 批次策略

- **單道～少數料理（≤ 10 道）**：直接由當前 Agent 逐道語意評級。
- **批量新增料理（> 10 道，如 50～300 道）**：
  1. 執行分批切分工具（去重並排除既有網址與非料理項目）：
     ```bash
     python3 crawler/import_graded_dishes.py \
       --prepare <raw_crawled.json> --limit 300 --batch-size 50 --out-dir crawler/audit_batches
     ```
  2. 平行派發子代理（`invoke_subagent`，每批約 50 道），每位子代理完整讀取自己的 `batch_<k>_input.json`、`data/skills.js` 與本 Skill，逐道產出語意評級結果 `batch_<k>_graded.json` 並自行以 Python 驗過 Schema。
  3. 全數回傳後執行驗證與匯入：
     ```bash
     python3 crawler/import_graded_dishes.py \
       --import crawler/audit_batches/batch_*_graded.json --write
     ```

## 逐道語意評級標準

### 1. 載入權威基準
先讀取：
- [data/skills.js](../../../data/skills.js)：10 項技能（`刀工`、`備料`、`火候`、`煎炒`、`蒸燉`、`炸烤`、`調味`、`湯汁`、`塑形`、`統籌`）的 `Lv.1`～`Lv.5` 定義與自檢題。
- [data/dishes.js](../../../data/dishes.js)：`TIER_META`（6 階定義）與 `DISH_TAGS`（15 個分類標籤）。

### 2. 拆解真實工序與技能等級（Lv.1～Lv.5）
以 `rawIngredients` 與 `rawSteps` 為唯一依據，排除作者閒聊、品牌業配、與主菜無關的搭配建議（例如文末寫「可搭烤法棍」不計 `炸烤`、模具名「磅蛋糕模」不計烘焙）：

| 等級 | 典型工序門檻 |
| :--: | :--- |
| **1（入門）** | 基本切塊切末、熱鍋防沾、單一火候煎炒煮、電鍋／氣炸定時、基礎鹽醬調味 |
| **2（初級）** | 均勻切絲丁逆紋切、抓醃上漿、家常紅燒／清蒸、掛粉油炸、基礎勾芡、單純揉麵與定型 |
| **3（中級）** | 花刀／全魚開背片魚、內臟深度去腥、爆炒鑊氣／厚排控溫回溫、經典複合味型、炒糖色／乳化醬汁、發酵揉出薄膜／擀皮捏摺／戚風打發蛋白 |
| **4（高級）** | 整魚全禽拆骨造型、高階乾貨多日漲發、80–90°C 極窄溫區或油爆、法式三折低溫開酥、清湯澄清 |
| **5（大成）** | 微雕刀工（髮絲／透光薄片）、整禽脫骨不破皮、紅白肉茸掃湯、多日極限統籌與零容錯溫控 |

- 每道保留 **2～6 項真正影響成敗的核心技能**。
- **Tier 1～5**：嚴格滿足 `tier === max(reqs.values())`，各項不可高於 `tier`。
- **Tier 6（終極 Ultimate）**：須同時具備 6～8 項核心技能達 Lv.5、多階段零容錯工藝並拆解 3 段 `stages`。

### 3. 懶人／簡化版語意判定與降級
僅當食譜**確實以簡化手段取代傳統繁複工序**時設 `isLazy: true`：
- 包含明確工具替代（電鍋／電飯煲／萬用鍋取代顧火慢燉、氣炸鍋取代油炸／多段烤溫、微波、一鍋到底、免油炸、免烤箱）與**隱性半成品簡化**（市售炸雞爪、現成蛋糕體、冷凍漢堡排、市售水餃皮代燙麵皮、冷凍起酥片、即食湯包／調理醬包）。
- **不可誤判**：僅配菜或結尾復熱提及電鍋／微波、作者帳號含「懶人」、或原本就是簡單涼拌／家常菜者，均設 `isLazy: false`。
- 降級與命名：依實際簡化後工序評級（`tier <= 3`，若有對應原版 `parentName` 須嚴格低於原版階級）；`name` 以括號標註精準簡化方式（如 `（電鍋懶人版）`、`（氣炸鍋懶人版）`、`（市售酥皮簡化版）`、`（免油炸懶人版）`、`（半成品懶人版）`、`（懶人簡化版）`），且 `tags` 必含 `"懶人簡化"`。

### 4. 菜名、標籤與工序摘要
- **name**：簡潔自然繁體中文菜名，去除品牌名、行銷口號（零失敗／新手必學等）、Emoji、系列前綴與重複括號。
- **tags**：選 2～3 個合法標籤（1 菜系 + 1 型態／烹調法，僅於 `isLazy: true` 時含 `"懶人簡化"`）。
- **analysis**：改寫為精準流暢的 1～2 句繁體中文實作摘要，忠於真實食材與步驟，無業配文與斷句殘缺。
