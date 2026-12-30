const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { pathToFileURL } = require("url");
const { createRequire } = require("module");

function loadPlaywright() {
  try {
    return require("playwright");
  } catch {
    const globalRoot = process.env.NODE_PATH || "/Users/frank0224/.nvm/versions/node/v23.1.0/lib/node_modules";
    const req = createRequire(path.join(globalRoot, "playwright", "package.json"));
    return req(".");
  }
}

function loadDatasetMetrics(rootDir) {
  const ctx = { window: {} };
  vm.createContext(ctx);
  for (const rel of ["data/skills.js", "data/dishes.js", "data/finale.js", "data/achievements.js", "data/glossary.js"]) {
    vm.runInContext(fs.readFileSync(path.join(rootDir, rel), "utf8"), ctx);
  }
  const { SKILLS, DISH_TAGS, DISHES, ULTIMATE_DISHES, ACHIEVEMENTS, GLOSSARY } = ctx.window.CulinaryApp;
  const allDishes = [...DISHES, ...ULTIMATE_DISHES];
  const maxSkillSum = SKILLS.length * 5;
  const lv0StretchCount = allDishes.filter(d => Object.values(d.reqs).every(v => v <= 1)).length;
  const lv1UnlockedCount = lv0StretchCount;
  const lv1StretchDishes = allDishes.filter(d => {
    const vals = Object.values(d.reqs);
    return vals.some(v => v > 1) && vals.every(v => v <= 2);
  });
  const lv1MildCount = lv1StretchDishes.filter(d => {
    const gap = Object.values(d.reqs).reduce((sum, v) => sum + Math.max(0, v - 1), 0);
    return gap <= 3;
  }).length;

  const tagCounts = {};
  for (const d of allDishes) {
    for (const t of d.tags || []) {
      tagCounts[t] = (tagCounts[t] || 0) + 1;
    }
  }

  const searchQuery = "開水白菜";
  const searchMatchCount = allDishes.filter(d => {
    const extra = (d.tierLabel ? " " + d.tierLabel : "") + " " + (d.tags || []).join(" ");
    const hay = (d.name + extra + " " + d.analysis + " " + Object.keys(d.reqs).join(" ")).toLowerCase();
    return hay.includes(searchQuery.toLowerCase());
  }).length;

  const jpSoupAndCount = allDishes.filter(d => (d.tags || []).includes("日式") && (d.tags || []).includes("燉滷煲湯")).length;
  const jpSoupOrCount = allDishes.filter(d => (d.tags || []).includes("日式") || (d.tags || []).includes("燉滷煲湯")).length;
  const nonLazyCount = allDishes.filter(d => !d.isLazy).length;
  const sichuanCantonHighHeat = allDishes.filter(d =>
    !d.isLazy &&
    ((d.tags || []).includes("川菜") || (d.tags || []).includes("粵菜／閩菜")) &&
    (d.reqs["火候"] || 0) >= 3
  ).length;
  const minimalCraftCount = allDishes.filter(d =>
    !d.isLazy &&
    d.tier >= 2 &&
    Object.keys(d.reqs).length <= 3
  ).length;
  const wokDuoCount = allDishes.filter(d =>
    ("火候" in d.reqs) &&
    ("煎炒" in d.reqs) &&
    Object.values(d.reqs).reduce((a, b) => a + b, 0) >= 8
  ).length;

  return {
    allDishes,
    skillIds: SKILLS.map(s => s.id),
    glossary: GLOSSARY,
    skillCount: SKILLS.length,
    maxSkillSum,
    totalDishes: allDishes.length,
    ultimateCount: ULTIMATE_DISHES.length,
    lazyCount: allDishes.filter(d => d.isLazy).length,
    nonLazyCount,
    achievementCount: ACHIEVEMENTS.length,
    lv0StretchCount,
    lv1UnlockedCount,
    lv1StretchCount: lv1StretchDishes.length,
    lv1MildCount,
    tagCounts,
    validTags: DISH_TAGS,
    searchQuery,
    searchMatchCount,
    jpSoupAndCount,
    jpSoupOrCount,
    sichuanCantonHighHeat,
    minimalCraftCount,
    wokDuoCount,
  };
}

const { chromium } = loadPlaywright();

async function getNormalizedText(locator) {
  return (await locator.innerText()).replace(/\s+/g, " ").trim();
}

async function runTests() {
  const rootDir = path.resolve(__dirname, "..");
  const vendorMongoryPath = path.join(rootDir, "vendor", "mongory.js");
  if (!fs.existsSync(vendorMongoryPath)) {
    throw new Error("Missing vendor/mongory.js. Run `npm run build:vendor` first.");
  }
  const homeUrl = pathToFileURL(path.join(rootDir, "index.html")).href;
  const metrics = loadDatasetMetrics(rootDir);
  const Mongory = require("mongory-js");
  const PAGE_SIZE = 30;

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1366, height: 900 } });
  const page = await context.newPage();
  page.setDefaultTimeout(8000);

  const consoleErrors = [];
  const pageErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => pageErrors.push(err.message));

  const results = [];
  async function test(name, fn) {
    try {
      await fn();
      results.push({ name, passed: true });
      console.log(`PASS: ${name}`);
    } catch (err) {
      results.push({ name, passed: false, error: err.message });
      console.error(`FAIL: ${name}\n  -> ${err.message}`);
    }
  }

  try {
    // 0. Mongory shared cross-language data-quality guard (data/validation-rules.json)
    await test(`0. Mongory 跨語言守門規則（data/validation-rules.json）：掃描全 ${metrics.totalDishes} 道料理零違規`, async () => {
      const rulesDoc = JSON.parse(fs.readFileSync(path.join(rootDir, "data", "validation-rules.json"), "utf8"));
      assert(Array.isArray(rulesDoc.rules) && rulesDoc.rules.length >= 5, "Expected >=5 shared validation rules");
      for (const { id, condition } of rulesDoc.rules) {
        const m = Mongory.mongory.compile(condition);
        const bad = metrics.allDishes.filter(d => m.match(d));
        assert.strictEqual(bad.length, 0, `Anomaly rule "${id}" matched ${bad.length} dishes (e.g. ${bad[0]?.id})`);
      }

      // Glossary schema check: every term must bind to a canonical skill + integer level 1..5, covering all 10 skills
      assert(Array.isArray(metrics.glossary) && metrics.glossary.length >= 50, "Expected >=50 glossary entries");
      const coveredSkills = new Set();
      for (const g of metrics.glossary) {
        assert(metrics.skillIds.includes(g.skill), `Invalid glossary skill on "${g.term}": ${g.skill}`);
        assert(Number.isInteger(g.level) && g.level >= 1 && g.level <= 5, `Invalid glossary level on "${g.term}": ${g.level}`);
        coveredSkills.add(g.skill);
      }
      assert.strictEqual(coveredSkills.size, metrics.skillIds.length, "Glossary should cover all 10 skills");
    });

    await page.goto(homeUrl, { waitUntil: "networkidle" });
    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: "networkidle" });

    // 1. Home page & Mongory achievements initial state
    await test(`1. 首頁載入完整（動態同步 ${metrics.totalDishes} 道料理與 ${metrics.achievementCount} 項 Mongory 成就）且無 Console 錯誤`, async () => {
      assert.strictEqual(consoleErrors.length, 0, `Console errors: ${consoleErrors.join("; ")}`);
      assert.strictEqual(pageErrors.length, 0, `Page errors: ${pageErrors.join("; ")}`);
      assert.strictEqual(await page.locator(".portal-card").count(), 2);
      const stats = await getNormalizedText(page.locator("#heroStats"));
      assert(stats.includes(`0 / ${metrics.maxSkillSum} 階`), stats);
      assert(stats.includes(`0 / ${metrics.totalDishes} 道`), stats);
      assert(stats.includes(`${metrics.lv0StretchCount} 道`), `Expected ${metrics.lv0StretchCount} initial stretch dishes: ${stats}`);

      assert.strictEqual(await page.locator(".ach-card").count(), metrics.achievementCount);
      assert((await getNormalizedText(page.locator("#achievementProgressPill"))).includes(`0 / ${metrics.achievementCount}`));

      // Open traceTree on first achievement card
      const firstAch = page.locator(".ach-card").first();
      await firstAch.locator("summary").click();
      assert((await firstAch.locator(".m-trace-badge").count()) >= 1);
    });

    // 2. Assessment page: dish-first practice recommendations (料理 -> 技能升級), no trace tree UI, $every promotion
    await test("2. 技能程度檢定頁：以菜練功解鎖技能推薦（無多餘 Trace 樹）、自檢勾選晉升與快速預設值", async () => {
      await page.locator('a.portal-card[href="./assessment.html"]').click();
      await page.waitForLoadState("networkidle");
      assert.strictEqual(await page.locator(".skill-assess-card").count(), metrics.skillCount);
      assert.strictEqual(await page.locator(".promo-trace-details").count(), 0, "Assessment page should not show trace tree UI");
      assert((await page.locator(".practice-card").count()) >= 1, "Expected dish-first practice guide cards at Lv.0");
      assert((await getNormalizedText(page.locator("#practiceGuideBanner"))).includes("嘗試並穩定完成"));

      // Verify level-bound glossary chips appear on assessment panels (e.g. 備料 Lv.1)
      const prepTerms = page.locator('[data-skill-card="備料"] [data-level-terms="備料:1"] .glossary-chip');
      assert((await prepTerms.count()) >= 3, "Expected >=3 Lv.1 glossary chips under 備料");
      await prepTerms.first().click();
      const prepPopText = await getNormalizedText(page.locator("#glossaryPopover.open"));
      assert(prepPopText.includes("歸屬技能：備料・入門"), `Expected skill binding in popover: ${prepPopText}`);
      assert(prepPopText.includes("高於目前"), `Expected above-level status at Lv.0: ${prepPopText}`);
      await page.keyboard.press("Escape");
      assert.strictEqual(await page.locator("#glossaryPopover.open").count(), 0);

      // Verify glossary term inside assessment checklist opens popover WITHOUT toggling checkbox
      const firstGlossaryInCheck = page.locator(".promo-check-item .glossary-term").first();
      if ((await firstGlossaryInCheck.count()) > 0) {
        const parentCheck = firstGlossaryInCheck.locator("xpath=ancestor::label//input[@type='checkbox']");
        const beforeChecked = await parentCheck.isChecked();
        await firstGlossaryInCheck.click();
        assert(await page.locator("#glossaryPopover.open").count() === 1, "Expected glossary popover to open on click");
        assert.strictEqual(await parentCheck.isChecked(), beforeChecked, "Clicking glossary term should not toggle checkbox");
        await page.keyboard.press("Escape");
        assert.strictEqual(await page.locator("#glossaryPopover.open").count(), 0);
      }

      const knifeCard = page.locator('[data-skill-card="刀工"]');
      await knifeCard.locator('[data-action="set-skill"][data-lv="1"]').click();
      assert((await getNormalizedText(knifeCard)).includes("目前：入門"));

      const boxes = knifeCard.locator('.criteria-panel input[type="checkbox"]');
      for (let i = 0; i < (await boxes.count()); i++) await boxes.nth(i).check();
      await knifeCard.locator('[data-action="promote-skill"]').click();
      assert((await getNormalizedText(knifeCard)).includes("目前：初級"));

      // Set preset 全入門 -> every skill card shows concrete practice dishes to unlock Lv.2!
      await page.locator('[data-action="preset"][data-lv="1"]').click();
      assert((await getNormalizedText(page.locator("#heroStats"))).includes(`${metrics.skillCount} / ${metrics.maxSkillSum} 階`));
      assert((await page.locator(".practice-card").count()) >= 1);
      assert.strictEqual(await page.locator(".practice-bar").count(), metrics.skillCount);
      assert((await getNormalizedText(page.locator(".practice-bar").first())).includes("即可解鎖"));
    });

    // 2b. Progressive Adaptive Self-Assessment Quiz (10~30 Qs) & 5 Suitable + 5 Stretch Recommendations
    await test("2b. 分階適性廚藝自檢問卷：基礎→進階→高階出題、未達標自動跳過高階題、等級換算與 5+5 推薦", async () => {
      // Launch quiz on assessment.html (currently preset 全入門 = 10/50)
      await page.locator('[data-quiz-action="start"]').click();
      assert.strictEqual(await page.locator("#quizActivePanel").count(), 1);
      assert.strictEqual(await page.locator(".quiz-dot").count(), 30);

      // Verify stratified progressive ordering: 0..9 all Band 1, 10..19 all Band 2, 20..29 all Band 3
      const samplingCheck = await page.evaluate(() => {
        const qs = window.CulinaryApp.quiz.state.questions;
        const bySkill = {};
        for (const q of qs) {
          bySkill[q.skill] = bySkill[q.skill] || [];
          bySkill[q.skill].push(q.band);
        }
        return {
          count: qs.length,
          bySkill,
          b1Slice: qs.slice(0, 10).every(q => q.band === 1),
          b2Slice: qs.slice(10, 20).every(q => q.band === 2),
          b3Slice: qs.slice(20, 30).every(q => q.band === 3)
        };
      });
      assert.strictEqual(samplingCheck.count, 30, `Expected 30 quiz questions, got ${samplingCheck.count}`);
      assert.strictEqual(Object.keys(samplingCheck.bySkill).length, metrics.skillCount);
      assert(samplingCheck.b1Slice && samplingCheck.b2Slice && samplingCheck.b3Slice, "Quiz must order Band 1 -> Band 2 -> Band 3");
      for (const sk of metrics.skillIds) {
        const bands = [...(samplingCheck.bySkill[sk] || [])].sort();
        assert.deepStrictEqual(bands, [1, 2, 3], `Skill ${sk} should have bands [1,2,3], got ${bands}`);
      }

      // Clicking submit before answering should show validation hint and NOT enter result phase
      await page.locator('[data-quiz-action="submit"]').click();
      assert.strictEqual(await page.locator(".quiz-hint-alert").count(), 1);
      assert.strictEqual(await page.locator("#quizResultPanel").count(), 0);

      // Adaptive pruning check: answering score=1 on all 10 Band 1 questions auto-skips all 20 Band 2/3 questions!
      for (let i = 0; i < 10; i++) {
        const band = Number(await page.locator(".quiz-q-card").first().getAttribute("data-quiz-band"));
        assert.strictEqual(band, 1, `Question ${i + 1} should be Band 1, got Band ${band}`);
        await page.locator('.quiz-opt-btn[data-score="1"]').click();
      }
      assert.strictEqual(await page.locator(".quiz-dot.skipped").count(), 20, "All 20 higher-band questions should be auto-skipped");
      assert.strictEqual(await page.locator(".quiz-skip-pill").count(), 1);
      await page.locator('[data-quiz-action="submit"]').click();
      assert.strictEqual(await page.locator("#quizResultPanel").count(), 1);
      assert((await getNormalizedText(page.locator("#quizResultPanel"))).includes("實際作答 10 題（略過 20 題高階題）"));
      assert((await getNormalizedText(page.locator("#heroStats"))).includes(`10 / ${metrics.maxSkillSum} 階`));

      // Restart quiz and answer full 30-question progression (Band 1 -> 3, Band 2 -> 2, Band 3 -> 0 => every skill Lv.3 = 30/50)
      await page.locator('[data-quiz-action="start"]').click();
      for (let i = 0; i < 30; i++) {
        const band = Number(await page.locator(".quiz-q-card").first().getAttribute("data-quiz-band"));
        const score = band === 1 ? 3 : (band === 2 ? 2 : 0);
        await page.locator(`.quiz-opt-btn[data-score="${score}"]`).click();
      }
      assert.strictEqual(await page.locator(".quiz-dot.skipped").count(), 0, "Passing Band 1 & 2 should unlock all 30 questions");

      await page.locator('[data-quiz-action="submit"]').click();
      assert.strictEqual(await page.locator("#quizResultPanel").count(), 1);
      assert.strictEqual(await page.locator(".quiz-skill-result-item").count(), metrics.skillCount);
      assert((await getNormalizedText(page.locator("#heroStats"))).includes(`30 / ${metrics.maxSkillSum} 階`));

      // Verify exactly 5 suitable + 5 stretch recommended dishes, zero duplicates, all valid https links
      const suitableCards = page.locator("#quizSuitableSection .quiz-rec-card");
      const stretchCards = page.locator("#quizStretchSection .quiz-rec-card");
      assert.strictEqual(await suitableCards.count(), 5, "Expected exactly 5 suitable dish recommendations");
      assert.strictEqual(await stretchCards.count(), 5, "Expected exactly 5 stretch dish recommendations");

      const recAudit = await page.evaluate(() => {
        const grab = (sel) => [...document.querySelectorAll(sel)].map(card => ({
          id: card.getAttribute("data-dish-id"),
          href: card.querySelector("a.recipe-link-btn")?.href || "",
          status: card.querySelector(".status-tag")?.textContent?.trim() || ""
        }));
        return {
          suitable: grab("#quizSuitableSection .quiz-rec-card"),
          stretch: grab("#quizStretchSection .quiz-rec-card")
        };
      });
      const allRecIds = [...recAudit.suitable, ...recAudit.stretch].map(x => x.id);
      assert.strictEqual(new Set(allRecIds).size, 10, "Recommended 5+5 dishes must all be distinct");
      for (const item of recAudit.suitable) {
        assert(item.href.startsWith("https://"), `Bad suitable recipe URL: ${item.href}`);
        assert(item.status.includes("符合門檻"), `Expected unlocked status on suitable dish: ${item.status}`);
      }
      for (const item of recAudit.stretch) {
        assert(item.href.startsWith("https://"), `Bad stretch recipe URL: ${item.href}`);
        assert(item.status.includes("升階"), `Expected stretch status on stretch dish: ${item.status}`);
      }

      // Edge cases: all Lv.0 & all Lv.5 must also always yield 5 + 5 distinct recommendations
      const edgeCheck = await page.evaluate(() => {
        const zeroSkills = {};
        const maxSkills = {};
        for (const s of window.CulinaryApp.SKILLS) {
          zeroSkills[s.id] = 0;
          maxSkills[s.id] = 5;
        }
        const z = window.CulinaryApp.quiz.recommendDishes(zeroSkills);
        const m = window.CulinaryApp.quiz.recommendDishes(maxSkills);
        return {
          zSuit: z.suitable.length,
          zStr: z.stretch.length,
          zUniq: new Set([...z.suitable, ...z.stretch].map(x => x.dish.id)).size,
          mSuit: m.suitable.length,
          mStr: m.stretch.length,
          mUltCount: m.stretch.filter(x => x.dish.tier === 6).length,
          mUniq: new Set([...m.suitable, ...m.stretch].map(x => x.dish.id)).size
        };
      });
      assert.deepStrictEqual(edgeCheck, { zSuit: 5, zStr: 5, zUniq: 10, mSuit: 5, mStr: 5, mUltCount: 5, mUniq: 10 });

      // Reroll 5+5 recommendations & Undo back to 全入門 (10/50) so subsequent menu tests keep exact baseline!
      await page.locator('[data-quiz-action="reroll"]').click();
      assert.strictEqual(await page.locator("#quizSuitableSection .quiz-rec-card").count(), 5);
      assert.strictEqual(await page.locator("#quizStretchSection .quiz-rec-card").count(), 5);

      await page.locator('[data-quiz-action="undo"]').click();
      assert((await getNormalizedText(page.locator("#heroStats"))).includes(`${metrics.skillCount} / ${metrics.maxSkillSum} 階`));
      await page.locator('[data-quiz-action="close"]').click();
    });

    // 3. Menu page: pagination, multi-tag AND/OR, exclude lazy, debounced search, external links
    await test(`3. 料理菜單頁：分頁、多選標籤交集/聯集、隱藏懶人版、防抖搜尋與全 ${metrics.totalDishes} 道外部連結`, async () => {
      await page.locator('.top-nav .nav-link[href="./menu.html"]').click();
      await page.waitForLoadState("networkidle");

      const expectedInitial = Math.min(PAGE_SIZE, metrics.totalDishes);
      assert.strictEqual(await page.locator(".dish-card").count(), expectedInitial);

      if (metrics.totalDishes > PAGE_SIZE) {
        await page.locator('.pagination-bar [data-action="load-more"]').click();
        assert.strictEqual(await page.locator(".dish-card").count(), Math.min(PAGE_SIZE * 2, metrics.totalDishes));
        await page.locator('.pagination-bar [data-action="show-all"]').click();
      }

      assert.strictEqual(await page.locator(".dish-card").count(), metrics.totalDishes);
      assert.strictEqual(await page.locator(".dish-card a.recipe-link-btn").count(), metrics.totalDishes);
      const invalidLinks = await page.evaluate(() => {
        return [...document.querySelectorAll(".dish-card a.recipe-link-btn")]
          .filter(a => !a.href.startsWith("https://") || a.target !== "_blank")
          .map(a => a.href);
      });
      assert.strictEqual(invalidLinks.length, 0, `Invalid recipe links: ${invalidLinks.join(", ")}`);

      // Multi-tag AND vs OR: 日式 + 燉滷煲湯
      await page.locator('[data-action="filter"][data-key="tag"][data-val="日式"]').click();
      await page.locator('[data-action="filter"][data-key="tag"][data-val="燉滷煲湯"]').click();
      assert.strictEqual(Number(await page.locator(".results-summary-bar").getAttribute("data-total-matches")), metrics.jpSoupAndCount);

      await page.locator('[data-action="set-tag-mode"][data-val="or"]').click();
      assert.strictEqual(Number(await page.locator(".results-summary-bar").getAttribute("data-total-matches")), metrics.jpSoupOrCount);

      // Reset tags & test Exclude Lazy
      await page.locator('[data-action="filter"][data-key="tag"][data-val="all"]').click();
      await page.locator('[data-action="set-tag-mode"][data-val="and"]').click();
      await page.locator('[data-action="toggle-exclude-lazy"]').click();
      assert.strictEqual(Number(await page.locator(".results-summary-bar").getAttribute("data-total-matches")), metrics.nonLazyCount);
      await page.locator('[data-action="toggle-exclude-lazy"]').click();
      assert.strictEqual(Number(await page.locator(".results-summary-bar").getAttribute("data-total-matches")), metrics.totalDishes);

      // Test beginner-safe filter ("只看零陌生術語" -> unfamiliarTermCount === 0)
      await page.locator('[data-action="toggle-beginner-safe"]').click();
      const beginnerSafeTotal = Number(await page.locator(".results-summary-bar").getAttribute("data-total-matches"));
      assert(beginnerSafeTotal > 0 && beginnerSafeTotal < metrics.totalDishes, `Unexpected beginner-safe count: ${beginnerSafeTotal}`);
      assert.strictEqual(await page.locator(".dish-card .dish-glossary-alert").count(), 0, "Beginner-safe view must contain 0 unfamiliar term alerts");
      await page.locator('[data-action="toggle-beginner-safe"]').click();
      assert.strictEqual(Number(await page.locator(".results-summary-bar").getAttribute("data-total-matches")), metrics.totalDishes);

      // Debounced keyword search + Culinary Glossary tooltip & unfamiliar alert check ("蜜地瓜" -> "蜜漬" 調味·初級)
      await page.locator("#searchInput").fill("蜜地瓜");
      await page.waitForTimeout(260);
      const miZiAlert = page.locator('.dish-glossary-alert .glossary-term[data-glossary-term="蜜漬"]').first();
      assert.strictEqual(await miZiAlert.count(), 1, "Expected '蜜漬' unfamiliar alert chip on 古早味蜜地瓜 at Lv.1");
      await miZiAlert.click();
      const popText = await getNormalizedText(page.locator("#glossaryPopover.open"));
      assert(popText.includes("蜜漬") && popText.includes("糖漿"), `Unexpected glossary popover text: ${popText}`);
      assert(popText.includes("歸屬技能：調味・初級") && popText.includes("高於目前"), `Expected skill & gap info in popover: ${popText}`);
      await page.keyboard.press("Escape");
      assert.strictEqual(await page.locator("#glossaryPopover.open").count(), 0);

      await page.locator("#searchInput").fill(metrics.searchQuery);
      await page.waitForTimeout(260);
      assert.strictEqual(await page.locator(".dish-card").count(), Math.min(PAGE_SIZE, metrics.searchMatchCount));
      await page.locator("#searchInput").fill("");
      await page.waitForTimeout(260);
      assert.strictEqual(Number(await page.locator(".results-summary-bar").getAttribute("data-total-matches")), metrics.totalDishes);
    });

    // 4. Mongory Culinary DSL (fields + operators), Saved Views, Share URL ?q=..., explain(), and traceTree() modal
    await test("4. Mongory 廚藝 DSL（skillCount/reqSum/$hasAllSkills）、書籤儲存、?q= 連結分享與 traceTree() 診斷", async () => {
      await page.locator("#mongoryPanel summary").click();

      // Preset 1: standard operators
      await page.locator('[data-action="mongory-preset"][data-preset="sichuan-canton"]').click();
      assert.strictEqual(
        Number(await page.locator(".results-summary-bar").getAttribute("data-total-matches")),
        metrics.sichuanCantonHighHeat
      );

      // Preset 2: virtual field `skillCount`
      await page.locator('[data-action="mongory-preset"][data-preset="minimal-craft"]').click();
      assert.strictEqual(
        Number(await page.locator(".results-summary-bar").getAttribute("data-total-matches")),
        metrics.minimalCraftCount
      );
      assert((await getNormalizedText(page.locator("#mongoryExplainOutput"))).includes('Field("skillCount")'));

      // Preset 3: custom operator `$hasAllSkills` + virtual field `reqSum`
      await page.locator('[data-action="mongory-preset"][data-preset="wok-duo"]').click();
      assert.strictEqual(
        Number(await page.locator(".results-summary-bar").getAttribute("data-total-matches")),
        metrics.wokDuoCount
      );
      assert((await getNormalizedText(page.locator("#mongoryExplainOutput"))).includes("$hasAllSkills"));

      // Save current query as a Saved View bookmark, switch back to all, then re-load bookmark
      await page.locator("#savedViewNameInput").fill("我的火候雙修");
      await page.locator('[data-action="save-current-view"]').click();
      assert.strictEqual(await page.locator(".saved-view-pill").count(), 1);

      // Generate share URL
      await page.locator('[data-action="copy-share-url"]').click();
      const shareText = await getNormalizedText(page.locator("#mongoryShareFeedback"));
      assert(shareText.includes("?q="), shareText);

      // Invalid operator error handling
      await page.locator("#mongoryQueryInput").fill('{"dish.tier": {"$unknownOp": 1}}');
      await page.locator('[data-action="apply-custom-query"]').click();
      assert((await getNormalizedText(page.locator("#mongoryQueryError"))).includes("規則語法或編譯錯誤"));

      // Clear custom query -> returns to UI sync
      await page.locator('[data-action="clear-custom-query"]').click();
      assert.strictEqual(Number(await page.locator(".results-summary-bar").getAttribute("data-total-matches")), metrics.totalDishes);

      // Re-load saved bookmark -> restores exact wokDuoCount!
      await page.locator(".saved-view-load").first().click();
      assert.strictEqual(
        Number(await page.locator(".results-summary-bar").getAttribute("data-total-matches")),
        metrics.wokDuoCount
      );
      // Delete saved bookmark and clear
      await page.locator(".saved-view-del").first().click();
      assert.strictEqual(await page.locator(".saved-view-pill").count(), 0);
      await page.locator('[data-action="clear-custom-query"]').click();

      // Open trace diagnostic modal on first visible dish card
      await page.locator('.dish-card [data-action="open-trace"]').first().click();
      const traceText = await getNormalizedText(page.locator("#traceModalBody"));
      assert(traceText.includes("技能門檻判定明細"), traceText);
      assert(traceText.includes("目前篩選條件命中明細"), traceText);
      assert(!traceText.toLowerCase().includes("mongory"), "UI copy should not expose internal engine name");
      assert((await page.locator("#traceModalBody .m-trace-badge").count()) >= 2);
      await page.keyboard.press("Escape");

      // Direct URL ?q=... deep-link check
      const deepQ = encodeURIComponent(JSON.stringify({ skillCount: { $lte: 3 }, "dish.tier": { $gte: 2 }, "dish.isLazy": { $ne: true } }));
      await page.goto(pathToFileURL(path.join(rootDir, "menu.html")).href + "?q=" + deepQ, { waitUntil: "networkidle" });
      assert.strictEqual(
        Number(await page.locator(".results-summary-bar").getAttribute("data-total-matches")),
        metrics.minimalCraftCount
      );
      await page.locator('[data-action="clear-custom-query"]').click();
    });

    // 5. Stretch Challenge invariants
    await test(`5. 升階挑戰模式：全入門下動態匹配 ${metrics.lv1StretchCount} 道並依差值升冪排序與微升階子篩選`, async () => {
      await page.locator('[data-action="filter"][data-key="status"][data-val="unlocked"]').click();
      assert.strictEqual(Number(await page.locator(".results-summary-bar").getAttribute("data-total-matches")), metrics.lv1UnlockedCount);

      await page.locator('[data-action="filter"][data-key="status"][data-val="stretch"]').click();
      assert.strictEqual(await page.locator(".stretch-banner").count(), 1);
      assert.strictEqual(Number(await page.locator(".results-summary-bar").getAttribute("data-total-matches")), metrics.lv1StretchCount);

      const gaps = await page.evaluate(() => {
        return [...document.querySelectorAll(".dish-card .status-stretch")].map(el => {
          const m = el.textContent.match(/\+(\d+)/);
          return m ? Number(m[1]) : 999;
        });
      });
      assert(gaps.length > 0 && gaps[0] === 1, `Expected +1 gap dish first, got: ${gaps.slice(0, 5)}`);
      for (let i = 1; i < gaps.length; i++) {
        assert(gaps[i] >= gaps[i - 1], `Stretch gaps not sorted ascending at index ${i}: ${gaps}`);
      }

      await page.locator('[data-action="filter"][data-key="stretchRange"][data-val="mild"]').click();
      assert.strictEqual(Number(await page.locator(".results-summary-bar").getAttribute("data-total-matches")), metrics.lv1MildCount);
    });

    // 6. Ultimate Tier modal + Home page achievement live unlocking via Mongory
    await test(`6. 終極 Ultimate 彈窗完成標記與首頁 Mongory 成就即時解鎖同步`, async () => {
      await page.locator('[data-action="filter"][data-key="status"][data-val="all"]').click();
      await page.locator('[data-action="filter"][data-key="tier"][data-val="6"]').click();
      assert.strictEqual(await page.locator(".dish-card").count(), metrics.ultimateCount);

      await page.locator('[data-action="open-ultimate"][data-dish="ult-4"]').click();
      const modalText = await getNormalizedText(page.locator("#ultimateModalBody"));
      assert(modalText.includes("蔥薑初煮去腥與零破皮拆骨"), modalText);
      assert.strictEqual(await page.locator("#ultimateModalBody a.recipe-link-btn").count(), 1);
      await page.locator('#ultimateModalBody [data-action="toggle-complete"]').click();
      assert((await getNormalizedText(page.locator("#heroStats"))).includes(`1 / ${metrics.totalDishes} 道`));
      await page.keyboard.press("Escape");

      // Return to Home: 全入門 (10 pts >= 5) + 1 Ultimate dish -> unlocks 初入庖廚, 首次開火, 國宴傳人 (3 achievements)
      await page.locator('.top-nav .nav-link[href="./index.html"]').click();
      await page.waitForLoadState("networkidle");
      assert((await getNormalizedText(page.locator("#heroStats"))).includes(`1 / ${metrics.totalDishes} 道`));
      assert.strictEqual(await page.locator(".ach-card.ach-unlocked").count(), 3);
      assert(await page.locator('.ach-card[data-ach-id="first-step"].ach-unlocked').count() === 1);
      assert(await page.locator('.ach-card[data-ach-id="first-dish"].ach-unlocked').count() === 1);
      assert(await page.locator('.ach-card[data-ach-id="grand-banquet"].ach-unlocked').count() === 1);
    });

    // 7. Mobile responsive check across all 3 pages (including open glossary popover)
    await test("7. 三個頁面於行動版視窗（390x844）皆無水平溢位破版（含術語提示框開啟）", async () => {
      await page.setViewportSize({ width: 390, height: 844 });
      for (const file of ["index.html", "assessment.html", "menu.html"]) {
        await page.goto(pathToFileURL(path.join(rootDir, file)).href, { waitUntil: "networkidle" });
        await page.waitForTimeout(120);
        if (file === "menu.html") {
          const term = page.locator(".dish-analysis .glossary-term").first();
          if ((await term.count()) > 0) await term.click();
        }
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        );
        assert(overflow <= 2, `Horizontal overflow on ${file}: ${overflow}px`);
      }
      assert.strictEqual(consoleErrors.length, 0, `Console errors: ${consoleErrors.join("; ")}`);
      assert.strictEqual(pageErrors.length, 0, `Page errors: ${pageErrors.join("; ")}`);
    });

    console.log(`\nSummary: ${results.filter(r => r.passed).length}/${results.length} tests passed.`);
    if (results.some(r => !r.passed)) process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

runTests().catch((err) => {
  console.error("Test runner crashed:", err);
  process.exit(1);
});
