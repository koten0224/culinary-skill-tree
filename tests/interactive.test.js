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

    // 1. Home page: intro, 2 subpage portal cards, live stats
    await test("1. 首頁載入完整（系統簡介、兩個子頁面入口卡、初始進度）且無 Console 錯誤", async () => {
      assert.strictEqual(consoleErrors.length, 0, `Console errors: ${consoleErrors.join("; ")}`);
      assert.strictEqual(pageErrors.length, 0, `Page errors: ${pageErrors.join("; ")}`);
      assert.strictEqual(await page.locator(".portal-card").count(), 2);
      assert.strictEqual(await page.locator('a.portal-card[href="./assessment.html"]').count(), 1);
      assert.strictEqual(await page.locator('a.portal-card[href="./menu.html"]').count(), 1);
      const stats = await getNormalizedText(page.locator("#heroStats"));
      assert(stats.includes("0 / 50 階"), stats);
      assert(stats.includes("0 / 56 道"), stats);
      // At Lv.0 across all skills, all 10 Tier-1 dishes have maxSingleGap=1 => 10 stretch dishes!
      assert(stats.includes("10 道"), `Expected 10 initial stretch dishes: ${stats}`);
    });

    // 2. Navigate from Home -> Assessment page, inspect criteria & adjust skill height
    await test("2. 首頁導航至技能程度檢定頁：修改技能高度、切換自檢分頁、展開全 5 階並勾選晉升", async () => {
      await page.locator('a.portal-card[href="./assessment.html"]').click();
      await page.waitForLoadState("networkidle");
      assert(page.url().endsWith("assessment.html"));
      assert.strictEqual(await page.locator(".skill-assess-card").count(), 10);

      // Direct level height change on 刀工 -> 入門 (Lv.1)
      const knifeCard = page.locator('[data-skill-card="刀工"]');
      await knifeCard.locator('[data-action="set-skill"][data-lv="1"]').click();
      assert((await getNormalizedText(knifeCard)).includes("目前：入門"));
      assert((await getNormalizedText(page.locator("#heroStats"))).includes("1 / 50 階"));

      // By default after setting to Lv.1, suggested criteria tab switches to 初級 (Lv.2)
      assert((await getNormalizedText(knifeCard.locator(".criteria-panel"))).includes("初級自檢標準"));

      // Tick all 3 checkboxes for 初級 and promote
      const boxes = knifeCard.locator('.criteria-panel input[type="checkbox"]');
      assert.strictEqual(await boxes.count(), 3);
      for (let i = 0; i < 3; i++) await boxes.nth(i).check();

      const promoteBtn = knifeCard.locator('[data-action="promote-skill"]');
      assert.strictEqual((await promoteBtn.innerText()).trim(), "符合資格・晉升初級");
      await promoteBtn.click();
      assert((await getNormalizedText(knifeCard)).includes("目前：初級"));
      assert((await getNormalizedText(page.locator("#heroStats"))).includes("2 / 50 階"));

      // Toggle "展開全部 5 階自檢標準"
      await page.locator("#toggleAllLevelsBtn").click();
      assert.strictEqual(await knifeCard.locator(".criteria-panel").count(), 5);
      await page.locator("#toggleAllLevelsBtn").click();
      assert.strictEqual(await knifeCard.locator(".criteria-panel").count(), 1);

      // Branch filter: 前處理系 has 2 skills
      await page.locator('[data-action="filter-branch"][data-branch="prep"]').click();
      assert.strictEqual(await page.locator(".skill-assess-card").count(), 2);
      await page.locator('[data-action="filter-branch"][data-branch="all"]').click();

      // Set preset 全入門 (10 / 50 階) so we have a clean profile for Menu tests
      await page.locator('[data-action="preset"][data-lv="1"]').click();
      assert((await getNormalizedText(page.locator("#heroStats"))).includes("10 / 50 階"));
    });

    // 3. Navigate Assessment -> Menu page & verify cross-page sync + Stretch Challenge mode
    await test("3. 跨頁同步至料理菜單頁：依目前技能篩選與「升階挑戰」排序及差值篩選", async () => {
      await page.locator('.top-nav a[href="./menu.html"]').click();
      await page.waitForLoadState("networkidle");
      assert(page.url().endsWith("menu.html"));

      // Verify synced skill total = 10 / 50
      const stats = await getNormalizedText(page.locator("#heroStats"));
      assert(stats.includes("10 / 50 階"), stats);
      assert(stats.includes("10 / 56 道"), stats);
      assert.strictEqual(await page.locator(".dish-card").count(), 56);

      // Filter: 目前可挑戰 => exactly 10 Tier-1 dishes
      await page.locator('[data-action="filter"][data-key="status"][data-val="unlocked"]').click();
      assert.strictEqual(await page.locator(".dish-card").count(), 10);

      // Filter: 升階挑戰 => all 10 Tier-2 dishes (maxSingleGap === 1), sorted by totalGap ascending
      await page.locator('[data-action="filter"][data-key="status"][data-val="stretch"]').click();
      assert.strictEqual(await page.locator(".stretch-banner").count(), 1);
      assert.strictEqual(await page.locator(".dish-card").count(), 10);

      // Verify ascending gap order: first dish should be 蔥油餅 (+3), last should be 酸辣湯 (+6)
      const firstStretch = await getNormalizedText(page.locator(".dish-card").first());
      const lastStretch = await getNormalizedText(page.locator(".dish-card").last());
      assert(firstStretch.includes("手工燙麵蔥油餅") && firstStretch.includes("差 +3 階"), firstStretch);
      assert(lastStretch.includes("經典酸辣湯") && lastStretch.includes("差 +6 階"), lastStretch);

      // Sub-filter inside stretch mode: 微升階（+1~3 階） => only 手工燙麵蔥油餅 (1 dish)
      await page.locator('[data-action="filter"][data-key="stretchRange"][data-val="mild"]').click();
      assert.strictEqual(await page.locator(".dish-card").count(), 1);
      assert((await getNormalizedText(page.locator(".dish-card").first())).includes("手工燙麵蔥油餅"));

      // Sub-filter: 完整跳階（+4 階以上） => 9 dishes
      await page.locator('[data-action="filter"][data-key="stretchRange"][data-val="step"]').click();
      assert.strictEqual(await page.locator(".dish-card").count(), 9);
    });

    // 4. Ultimate Tier (6 dishes) filter, dynamic modal detail, completion & cross-page persistence back to Home
    await test("4. 終極 Ultimate（6 道殿堂料理）篩選、多料理工序詳解彈窗、完成標記與返回首頁同步", async () => {
      await page.locator('[data-action="filter"][data-key="status"][data-val="all"]').click();
      await page.locator('[data-action="filter"][data-key="tier"][data-val="6"]').click();
      assert.strictEqual(await page.locator(".dish-card").count(), 6);
      const ultListText = await getNormalizedText(page.locator("#milestonesContainer"));
      for (const name of ["開水白菜", "國宴雞豆花", "古法大紅麻皮烤乳豬", "拆燴鰱魚頭", "法式皇家野兔", "江戶前熟成握壽司"]) {
        assert(ultListText.includes(name), `Missing ultimate dish: ${name}`);
      }

      // Open Ultimate recipe breakdown modal for 開水白菜
      await page.locator('[data-action="open-ultimate"][data-dish="special-ksbc"]').click();
      const modal = page.locator("#ultimateModal");
      assert(await modal.evaluate(el => el.classList.contains("open")));
      assert.strictEqual(await page.locator("#ultimateModalBody .stage-box").count(), 3);
      assert((await getNormalizedText(page.locator("#ultimateModalBody"))).includes("紅白肉茸"));

      // Mark 開水白菜 completed inside modal & close
      await page.locator('#ultimateModalBody [data-action="toggle-complete"]').click();
      assert((await getNormalizedText(page.locator("#heroStats"))).includes("1 / 56 道"));
      await page.keyboard.press("Escape");
      assert(!(await modal.evaluate(el => el.classList.contains("open"))));

      // Open Ultimate recipe breakdown modal for 法式皇家野兔 to verify dynamic multi-dish modal
      await page.locator('[data-action="open-ultimate"][data-dish="ult-5"]').click();
      assert(await modal.evaluate(el => el.classList.contains("open")));
      assert((await getNormalizedText(page.locator("#ultimateModalBody"))).includes("70°C"));
      await page.locator('[data-action="close-ultimate"]').click();
      assert(!(await modal.evaluate(el => el.classList.contains("open"))));

      // Return to Home and verify stats & portal counters reflect synced state
      await page.locator('.top-nav .nav-link[href="./index.html"]').click();
      await page.waitForLoadState("networkidle");
      assert((await getNormalizedText(page.locator("#heroStats"))).includes("10 / 50 階"));
      assert((await getNormalizedText(page.locator("#heroStats"))).includes("1 / 56 道"));
      assert((await getNormalizedText(page.locator("#portalAssessStatus"))).includes("10 / 50 階"));
      assert((await getNormalizedText(page.locator("#portalMenuStatus"))).includes("可挑戰 10 道 · 升階挑戰 10 道"));
    });

    // 5. Query param shortcut from Assessment -> Menu (?mode=stretch)
    await test("5. 檢定頁快捷連結（?mode=stretch）直接開啟菜單頁「升階挑戰」模式", async () => {
      await page.locator('.top-nav a[href="./assessment.html"]').click();
      await page.waitForLoadState("networkidle");
      await page.locator('a[href="./menu.html?mode=stretch"]').click();
      await page.waitForLoadState("networkidle");
      assert.strictEqual(await page.locator(".stretch-banner").count(), 1);
      assert.strictEqual(await page.locator(".dish-card").count(), 10);
    });

    // 6. Responsive check (390x844 mobile) across all 3 pages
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
    if (results.some(r => !r.passed)) {
      process.exitCode = 1;
    }
  } finally {
    await browser.close();
  }
}

runTests().catch((err) => {
  console.error("Test runner crashed:", err);
  process.exit(1);
});
