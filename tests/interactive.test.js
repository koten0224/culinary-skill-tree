const assert = require("assert");
const path = require("path");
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

const { chromium } = loadPlaywright();

async function getNormalizedText(locator) {
  return (await locator.innerText()).replace(/\s+/g, " ").trim();
}

async function runTests() {
  const rootDir = path.resolve(__dirname, "..");
  const homeUrl = pathToFileURL(path.join(rootDir, "index.html")).href;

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

    // 1. Home page
    await test("1. 首頁載入完整（系統簡介、兩子頁入口、366 道料理初始進度）且無 Console 錯誤", async () => {
      assert.strictEqual(consoleErrors.length, 0, `Console errors: ${consoleErrors.join("; ")}`);
      assert.strictEqual(pageErrors.length, 0, `Page errors: ${pageErrors.join("; ")}`);
      assert.strictEqual(await page.locator(".portal-card").count(), 2);
      const stats = await getNormalizedText(page.locator("#heroStats"));
      assert(stats.includes("0 / 50 階"), stats);
      assert(stats.includes("0 / 366 道"), stats);
      // At Lv.0, all 147 Tier-1 dishes are immediate stretch challenges
      assert(stats.includes("147 道"), `Expected 147 initial stretch dishes: ${stats}`);
    });

    // 2. Assessment page
    await test("2. 技能程度檢定頁：修改技能高度、自檢勾選晉升與全 5 階展開", async () => {
      await page.locator('a.portal-card[href="./assessment.html"]').click();
      await page.waitForLoadState("networkidle");
      assert.strictEqual(await page.locator(".skill-assess-card").count(), 10);

      const knifeCard = page.locator('[data-skill-card="刀工"]');
      await knifeCard.locator('[data-action="set-skill"][data-lv="1"]').click();
      assert((await getNormalizedText(knifeCard)).includes("目前：入門"));

      const boxes = knifeCard.locator('.criteria-panel input[type="checkbox"]');
      for (let i = 0; i < (await boxes.count()); i++) await boxes.nth(i).check();
      await knifeCard.locator('[data-action="promote-skill"]').click();
      assert((await getNormalizedText(knifeCard)).includes("目前：初級"));

      // Set preset 全入門 (10 / 50)
      await page.locator('[data-action="preset"][data-lv="1"]').click();
      assert((await getNormalizedText(page.locator("#heroStats"))).includes("10 / 50 階"));
    });

    // 3. Menu page: all 366 recipe links, category tag filtering, and lazy variants
    await test("3. 料理菜單頁：全 366 道皆附外部食譜連結、分類標籤篩選（含懶人簡化 78 道）與卡片標籤互動", async () => {
      await page.locator('.top-nav .nav-link[href="./menu.html"]').click();
      await page.waitForLoadState("networkidle");

      assert.strictEqual(await page.locator(".dish-card").count(), 366);
      assert.strictEqual(await page.locator(".dish-card a.recipe-link-btn").count(), 366);

      // Verify every single link starts with https:// and opens in new tab
      const invalidLinks = await page.evaluate(() => {
        return [...document.querySelectorAll(".dish-card a.recipe-link-btn")]
          .filter(a => !a.href.startsWith("https://") || a.target !== "_blank")
          .map(a => a.href);
      });
      assert.strictEqual(invalidLinks.length, 0, `Invalid recipe links: ${invalidLinks.join(", ")}`);

      // Filter by Tag: 懶人簡化 => 78 downgraded lazy variants
      await page.locator('[data-action="filter"][data-key="tag"][data-val="懶人簡化"]').click();
      assert.strictEqual(await page.locator(".dish-card").count(), 78);
      assert.strictEqual(await page.locator(".lazy-pill").count(), 78);
      const lazyText = await getNormalizedText(page.locator("#milestonesContainer"));
      assert(lazyText.includes("法式可頌（市售酥皮簡化版）"), lazyText);
      assert(lazyText.includes("威靈頓牛排（冷凍酥皮簡化版）"), lazyText);

      // Click tag badge on card directly to toggle off -> returns to 366 dishes
      await page.locator('.dish-card .tag-badge[data-tag="懶人簡化"]').first().click();
      assert.strictEqual(await page.locator(".dish-card").count(), 366);

      // Filter by Tag: 烘焙甜點 & 川菜
      await page.locator('[data-action="filter"][data-key="tag"][data-val="烘焙甜點"]').click();
      const bakeCount = await page.locator(".dish-card").count();
      assert.strictEqual(bakeCount, 39, `Expected 39 烘焙甜點 dishes, got ${bakeCount}`);

      await page.locator('[data-action="filter"][data-key="tag"][data-val="川菜"]').click();
      const sichuanCount = await page.locator(".dish-card").count();
      assert.strictEqual(sichuanCount, 14, `Expected 14 川菜 dishes, got ${sichuanCount}`);
      await page.locator('[data-action="filter"][data-key="tag"][data-val="all"]').click();
    });

    // 4. Stretch Challenge mode with 366 dishes
    await test("4. 升階挑戰模式：全入門下顯示 148 道初級升階菜單並依差值升冪排序", async () => {
      await page.locator('[data-action="filter"][data-key="status"][data-val="unlocked"]').click();
      assert.strictEqual(await page.locator(".dish-card").count(), 147);

      await page.locator('[data-action="filter"][data-key="status"][data-val="stretch"]').click();
      assert.strictEqual(await page.locator(".stretch-banner").count(), 1);
      assert.strictEqual(await page.locator(".dish-card").count(), 148);

      const firstCard = await getNormalizedText(page.locator(".dish-card").first());
      assert(firstCard.includes("差 +1 階"), `Expected +1 gap dish first, got: ${firstCard}`);

      // Sub-filter: 微升階（+1~3 階）
      await page.locator('[data-action="filter"][data-key="stretchRange"][data-val="mild"]').click();
      const mildCount = await page.locator(".dish-card").count();
      assert(mildCount >= 20 && mildCount < 148, `Unexpected mild stretch count: ${mildCount}`);
    });

    // 5. Ultimate Tier (6 dishes) & dynamic modal with recipe link
    await test("5. 終極 Ultimate（6 道殿堂料理）工序詳解彈窗含參考連結、完成標記與首頁同步", async () => {
      await page.locator('[data-action="filter"][data-key="status"][data-val="all"]').click();
      await page.locator('[data-action="filter"][data-key="tier"][data-val="6"]').click();
      assert.strictEqual(await page.locator(".dish-card").count(), 6);

      // Check audited 拆燴鰱魚頭 modal
      await page.locator('[data-action="open-ultimate"][data-dish="ult-4"]').click();
      const modalText = await getNormalizedText(page.locator("#ultimateModalBody"));
      assert(modalText.includes("蔥薑初煮去腥與零破皮拆骨"), modalText);
      assert.strictEqual(await page.locator("#ultimateModalBody a.recipe-link-btn").count(), 1);
      await page.locator('#ultimateModalBody [data-action="toggle-complete"]').click();
      assert((await getNormalizedText(page.locator("#heroStats"))).includes("1 / 366 道"));
      await page.keyboard.press("Escape");

      // Return to Home
      await page.locator('.top-nav .nav-link[href="./index.html"]').click();
      await page.waitForLoadState("networkidle");
      assert((await getNormalizedText(page.locator("#heroStats"))).includes("1 / 366 道"));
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
