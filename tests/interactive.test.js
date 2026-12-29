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
  for (const rel of ["data/skills.js", "data/dishes.js", "data/finale.js"]) {
    vm.runInContext(fs.readFileSync(path.join(rootDir, rel), "utf8"), ctx);
  }
  const { SKILLS, DISH_TAGS, DISHES, ULTIMATE_DISHES } = ctx.window.CulinaryApp;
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

  return {
    skillCount: SKILLS.length,
    maxSkillSum,
    totalDishes: allDishes.length,
    ultimateCount: ULTIMATE_DISHES.length,
    lazyCount: allDishes.filter(d => d.isLazy).length,
    lv0StretchCount,
    lv1UnlockedCount,
    lv1StretchCount: lv1StretchDishes.length,
    lv1MildCount,
    tagCounts,
    validTags: DISH_TAGS,
    searchQuery,
    searchMatchCount,
  };
}

const { chromium } = loadPlaywright();

async function getNormalizedText(locator) {
  return (await locator.innerText()).replace(/\s+/g, " ").trim();
}

async function runTests() {
  const rootDir = path.resolve(__dirname, "..");
  const homeUrl = pathToFileURL(path.join(rootDir, "index.html")).href;
  const metrics = loadDatasetMetrics(rootDir);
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
    await page.goto(homeUrl, { waitUntil: "networkidle" });
    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: "networkidle" });

    // 1. Home page invariants (works for any dataset size N)
    await test(`1. 首頁載入完整（動態同步 ${metrics.totalDishes} 道料理初始進度）且無 Console 錯誤`, async () => {
      assert.strictEqual(consoleErrors.length, 0, `Console errors: ${consoleErrors.join("; ")}`);
      assert.strictEqual(pageErrors.length, 0, `Page errors: ${pageErrors.join("; ")}`);
      assert.strictEqual(await page.locator(".portal-card").count(), 2);
      const stats = await getNormalizedText(page.locator("#heroStats"));
      assert(stats.includes(`0 / ${metrics.maxSkillSum} 階`), stats);
      assert(stats.includes(`0 / ${metrics.totalDishes} 道`), stats);
      assert(stats.includes(`${metrics.lv0StretchCount} 道`), `Expected ${metrics.lv0StretchCount} initial stretch dishes: ${stats}`);
    });

    // 2. Assessment page
    await test("2. 技能程度檢定頁：修改技能高度、自檢勾選晉升與快速預設值", async () => {
      await page.locator('a.portal-card[href="./assessment.html"]').click();
      await page.waitForLoadState("networkidle");
      assert.strictEqual(await page.locator(".skill-assess-card").count(), metrics.skillCount);

      const knifeCard = page.locator('[data-skill-card="刀工"]');
      await knifeCard.locator('[data-action="set-skill"][data-lv="1"]').click();
      assert((await getNormalizedText(knifeCard)).includes("目前：入門"));

      const boxes = knifeCard.locator('.criteria-panel input[type="checkbox"]');
      for (let i = 0; i < (await boxes.count()); i++) await boxes.nth(i).check();
      await knifeCard.locator('[data-action="promote-skill"]').click();
      assert((await getNormalizedText(knifeCard)).includes("目前：初級"));

      // Set preset 全入門 (skillCount / maxSkillSum)
      await page.locator('[data-action="preset"][data-lv="1"]').click();
      assert((await getNormalizedText(page.locator("#heroStats"))).includes(`${metrics.skillCount} / ${metrics.maxSkillSum} 階`));
    });

    // 3. Menu page: pagination, Load More, Show All, external links, tags, and debounced search
    await test(`3. 料理菜單頁：預設分頁（${PAGE_SIZE} 道）、載入更多、展開全 ${metrics.totalDishes} 道外部連結、標籤篩選與防抖搜尋`, async () => {
      await page.locator('.top-nav .nav-link[href="./menu.html"]').click();
      await page.waitForLoadState("networkidle");

      // Pagination invariant: initial DOM count is capped at PAGE_SIZE when totalDishes > PAGE_SIZE
      const expectedInitial = Math.min(PAGE_SIZE, metrics.totalDishes);
      assert.strictEqual(await page.locator(".dish-card").count(), expectedInitial);

      if (metrics.totalDishes > PAGE_SIZE) {
        assert.strictEqual(await page.locator(".pagination-bar").count(), 1);
        await page.locator('.pagination-bar [data-action="load-more"]').click();
        assert.strictEqual(await page.locator(".dish-card").count(), Math.min(PAGE_SIZE * 2, metrics.totalDishes));

        await page.locator('.pagination-bar [data-action="show-all"]').click();
      }

      // Expanded all: every single dish rendered with a valid external HTTPS link
      assert.strictEqual(await page.locator(".dish-card").count(), metrics.totalDishes);
      assert.strictEqual(await page.locator(".dish-card a.recipe-link-btn").count(), metrics.totalDishes);
      const invalidLinks = await page.evaluate(() => {
        return [...document.querySelectorAll(".dish-card a.recipe-link-btn")]
          .filter(a => !a.href.startsWith("https://") || a.target !== "_blank")
          .map(a => a.href);
      });
      assert.strictEqual(invalidLinks.length, 0, `Invalid recipe links: ${invalidLinks.join(", ")}`);

      // Filter by Tag: 懶人簡化 -> matches exact dynamic lazyCount & resets pagination
      await page.locator('[data-action="filter"][data-key="tag"][data-val="懶人簡化"]').click();
      const summaryLazy = page.locator(".results-summary-bar");
      assert.strictEqual(Number(await summaryLazy.getAttribute("data-total-matches")), metrics.lazyCount);
      assert.strictEqual(await page.locator(".dish-card").count(), Math.min(PAGE_SIZE, metrics.lazyCount));
      if (metrics.lazyCount > PAGE_SIZE) {
        await page.locator('.pagination-bar [data-action="show-all"]').click();
      }
      assert.strictEqual(await page.locator(".lazy-pill").count(), metrics.lazyCount);

      // Click tag badge on card directly to toggle off -> back to all dishes (paginated)
      await page.locator('.dish-card .tag-badge[data-tag="懶人簡化"]').first().click();
      assert.strictEqual(Number(await page.locator(".results-summary-bar").getAttribute("data-total-matches")), metrics.totalDishes);
      assert.strictEqual(await page.locator(".dish-card").count(), expectedInitial);

      // Filter by another tag dynamically (川菜)
      const sichuanExpected = metrics.tagCounts["川菜"] || 0;
      await page.locator('[data-action="filter"][data-key="tag"][data-val="川菜"]').click();
      assert.strictEqual(Number(await page.locator(".results-summary-bar").getAttribute("data-total-matches")), sichuanExpected);
      await page.locator('[data-action="filter"][data-key="tag"][data-val="all"]').click();

      // Debounced keyword search
      await page.locator("#searchInput").fill(metrics.searchQuery);
      await page.waitForTimeout(260);
      assert.strictEqual(await page.locator(".dish-card").count(), Math.min(PAGE_SIZE, metrics.searchMatchCount));
      assert((await getNormalizedText(page.locator("#milestonesContainer"))).includes(metrics.searchQuery));
      await page.locator("#searchInput").fill("");
      await page.waitForTimeout(260);
      assert.strictEqual(Number(await page.locator(".results-summary-bar").getAttribute("data-total-matches")), metrics.totalDishes);
    });

    // 4. Stretch Challenge invariants
    await test(`4. 升階挑戰模式：全入門下動態匹配 ${metrics.lv1StretchCount} 道並依差值升冪排序與微升階子篩選`, async () => {
      await page.locator('[data-action="filter"][data-key="status"][data-val="unlocked"]').click();
      assert.strictEqual(Number(await page.locator(".results-summary-bar").getAttribute("data-total-matches")), metrics.lv1UnlockedCount);

      await page.locator('[data-action="filter"][data-key="status"][data-val="stretch"]').click();
      assert.strictEqual(await page.locator(".stretch-banner").count(), 1);
      assert.strictEqual(Number(await page.locator(".results-summary-bar").getAttribute("data-total-matches")), metrics.lv1StretchCount);

      // Verify ascending gap order across visible cards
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

      // Sub-filter: 微升階（+1~3 階）
      await page.locator('[data-action="filter"][data-key="stretchRange"][data-val="mild"]').click();
      assert.strictEqual(Number(await page.locator(".results-summary-bar").getAttribute("data-total-matches")), metrics.lv1MildCount);
    });

    // 5. Ultimate Tier & dynamic modal with recipe link + cross-page sync
    await test(`5. 終極 Ultimate（${metrics.ultimateCount} 道殿堂料理）工序詳解彈窗含參考連結、完成標記與首頁同步`, async () => {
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

      await page.locator('.top-nav .nav-link[href="./index.html"]').click();
      await page.waitForLoadState("networkidle");
      assert((await getNormalizedText(page.locator("#heroStats"))).includes(`1 / ${metrics.totalDishes} 道`));
    });

    // 6. Mobile responsive check across all 3 pages
    await test("6. 三個頁面於行動版視窗（390x844）皆無水平溢位破版", async () => {
      await page.setViewportSize({ width: 390, height: 844 });
      for (const file of ["index.html", "assessment.html", "menu.html"]) {
        await page.goto(pathToFileURL(path.join(rootDir, file)).href, { waitUntil: "networkidle" });
        await page.waitForTimeout(120);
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
