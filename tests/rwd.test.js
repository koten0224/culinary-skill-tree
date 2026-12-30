#!/usr/bin/env node
import assert from "assert";
import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
import { createRequire } from "module";
import { SKILLS } from "../data/skills.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);

function loadPlaywright() {
  try {
    return require("playwright");
  } catch {
    const globalRoot =
      process.env.NODE_PATH ||
      "/Users/frank0224/.nvm/versions/node/v23.1.0/lib/node_modules";
    const req = createRequire(path.join(globalRoot, "playwright", "package.json"));
    return req(".");
  }
}

const { chromium } = loadPlaywright();

const VIEWPORTS = [
  { name: "mobile-xs", label: "超窄手機 320x568", width: 320, height: 568, category: "mobile" },
  { name: "mobile-sm", label: "精巧手機 360x740", width: 360, height: 740, category: "mobile" },
  { name: "mobile-md", label: "主流手機 390x844", width: 390, height: 844, category: "mobile" },
  { name: "mobile-lg", label: "大螢幕手機 430x932", width: 430, height: 932, category: "mobile" },
  { name: "tablet", label: "平板直向 768x1024", width: 768, height: 1024, category: "tablet" },
  { name: "desktop", label: "桌面寬螢幕 1280x800", width: 1280, height: 800, category: "desktop" },
];

const PAGES = [
  { file: "index.html", label: "首頁" },
  { file: "assessment.html", label: "技能程度檢定" },
  { file: "menu.html", label: "料理菜單" },
];

async function inspectLayout(page, viewportWidth) {
  return page.evaluate((vw) => {
    const docOverflow =
      document.documentElement.scrollWidth - document.documentElement.clientWidth;
    const bodyOverflow =
      document.body.scrollWidth - document.documentElement.clientWidth;

    const offenders = [];
    const checkSelector = [
      ".top-nav",
      ".top-nav-inner",
      ".brand-link",
      ".nav-link",
      ".hero",
      ".stat-box",
      ".entry-card",
      ".ach-card",
      ".skill-card",
      ".criteria-box",
      ".quiz-launch-card",
      ".quiz-panel",
      ".quiz-result-panel",
      ".quiz-q-card",
      ".quiz-opt-btn",
      ".quiz-rec-card",
      ".dish-card",
      ".filter-bar",
      ".stretch-banner",
      ".custom-query-panel",
      ".modal-dialog",
      ".glossary-popover",
      ".btn",
      "input",
      "select",
      "textarea",
    ].join(", ");

    for (const el of document.querySelectorAll(checkSelector)) {
      const style = window.getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden" || style.opacity === "0") {
        continue;
      }
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;
      if (rect.right > vw + 2 || rect.left < -2) {
        const cls = (el.className || "").toString().trim().slice(0, 60);
        const txt = (el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 28);
        offenders.push({
          tag: el.tagName.toLowerCase(),
          cls,
          txt,
          left: Math.round(rect.left),
          right: Math.round(rect.right),
          width: Math.round(rect.width),
          vw,
        });
      }
    }

    // Check top-nav link overlap (brand vs nav links & sibling nav links)
    const navItems = [...document.querySelectorAll(".top-nav .brand-link, .top-nav .nav-link")]
      .map((el) => {
        const r = el.getBoundingClientRect();
        return {
          text: el.textContent.replace(/\s+/g, " ").trim(),
          left: r.left,
          right: r.right,
          top: r.top,
          bottom: r.bottom,
        };
      })
      .filter((r) => r.right - r.left > 0 && r.bottom - r.top > 0);

    const navOverlaps = [];
    for (let i = 0; i < navItems.length; i++) {
      for (let j = i + 1; j < navItems.length; j++) {
        const a = navItems[i];
        const b = navItems[j];
        const overlapX = Math.min(a.right, b.right) - Math.max(a.left, b.left);
        const overlapY = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if (overlapX > 2 && overlapY > 2) {
          navOverlaps.push(`${a.text} <-> ${b.text}`);
        }
      }
    }

    const navHeight = Math.round(
      (document.querySelector(".top-nav")?.getBoundingClientRect().height) || 0
    );

    return {
      docOverflow: Math.round(docOverflow),
      bodyOverflow: Math.round(bodyOverflow),
      offenders: offenders.slice(0, 10),
      navOverlaps,
      navHeight,
    };
  }, viewportWidth);
}

async function getGridColumns(page, selector) {
  return page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (!el) return 0;
    const cols = window.getComputedStyle(el).gridTemplateColumns;
    if (!cols || cols === "none") return 1;
    return cols.trim().split(/\s+/).length;
  }, selector);
}

async function runRwdTests() {
  const rootDir = path.resolve(__dirname, "..");
  const distDir = path.join(rootDir, "dist");
  if (!fs.existsSync(path.join(distDir, "index.html"))) {
    throw new Error("Missing dist/index.html. Run `npm run build` first.");
  }

  const shotDir = process.env.RWD_SCREENSHOT_DIR || "";
  if (shotDir) {
    fs.mkdirSync(shotDir, { recursive: true });
  }

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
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
    // Seed realistic user state (all Lv.1 + 1 completed dish) so badges, alerts, recommendations & achievements all render
    await page.goto(pathToFileURL(path.join(distDir, "index.html")).href, { waitUntil: "networkidle" });
    const skillIds = SKILLS.map((s) => s.id);
    await page.evaluate((ids) => {
      localStorage.clear();
      const skills = {};
      for (const id of ids) skills[id] = 1;
      localStorage.setItem(
        "culinary_skill_tree_v2",
        JSON.stringify({ skills, checks: {}, completed: ["d1-1"] })
      );
    }, skillIds);

    // 1. Multi-viewport baseline sweep across all 6 viewports x 3 pages (18 combinations)
    for (const vp of VIEWPORTS) {
      await test(`Viewport [${vp.label}]：三頁無橫向溢出、無元素越界、無導覽列重疊`, async () => {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        const failures = [];

        for (const p of PAGES) {
          await page.goto(pathToFileURL(path.join(distDir, p.file)).href, {
            waitUntil: "networkidle",
          });
          await page.waitForTimeout(100);

          const report = await inspectLayout(page, vp.width);
          if (report.docOverflow > 1 || report.bodyOverflow > 1) {
            failures.push(
              `${p.file} overflow: doc=${report.docOverflow}px, body=${report.bodyOverflow}px`
            );
          }
          if (report.offenders.length > 0) {
            const detail = report.offenders
              .slice(0, 3)
              .map((o) => `${o.tag}.${o.cls}(left=${o.left},right=${o.right}/${o.vw},"${o.txt}")`)
              .join("; ");
            failures.push(`${p.file} clipped/out-of-bounds: ${detail}`);
          }
          if (report.navOverlaps.length > 0) {
            failures.push(`${p.file} nav overlaps: ${report.navOverlaps.join(", ")}`);
          }

          if (shotDir && (vp.name === "mobile-sm" || vp.name === "mobile-md" || vp.name === "tablet")) {
            const base = p.file.replace(".html", "");
            await page.screenshot({
              path: path.join(shotDir, `${vp.name}_${base}.png`),
              fullPage: false,
            });
          }
        }

        assert.strictEqual(failures.length, 0, failures.join("\n  "));
      });
    }

    // 2. Grid breakpoint adaptation (Mobile 1-col vs Desktop multi-col)
    await test("響應式格線斷點：行動版單欄堆疊、桌面版多欄展開", async () => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(pathToFileURL(path.join(distDir, "index.html")).href, { waitUntil: "networkidle" });
      const mobilePortalCols = await getGridColumns(page, ".portal-grid");
      const mobileAchCols = await getGridColumns(page, ".achievements-grid");
      const mobileHeroStatCols = await getGridColumns(page, ".hero-stats");
      assert.strictEqual(mobilePortalCols, 1, `Expected 1 col .portal-grid on 390px, got ${mobilePortalCols}`);
      assert.strictEqual(mobileAchCols, 1, `Expected 1 col .achievements-grid on 390px, got ${mobileAchCols}`);
      assert.strictEqual(mobileHeroStatCols, 2, `Expected 2 cols .hero-stats on 390px, got ${mobileHeroStatCols}`);

      await page.goto(pathToFileURL(path.join(distDir, "menu.html")).href, { waitUntil: "networkidle" });
      const mobileDishCols = await getGridColumns(page, ".dish-grid");
      assert.strictEqual(mobileDishCols, 1, `Expected 1 col .dish-grid on 390px, got ${mobileDishCols}`);

      await page.setViewportSize({ width: 768, height: 1024 });
      await page.goto(pathToFileURL(path.join(distDir, "index.html")).href, { waitUntil: "networkidle" });
      const tabletHeroStatCols = await getGridColumns(page, ".hero-stats");
      assert.strictEqual(tabletHeroStatCols, 2, `Expected 2x2 .hero-stats on 768px tablet, got ${tabletHeroStatCols}`);

      await page.setViewportSize({ width: 1280, height: 800 });
      await page.goto(pathToFileURL(path.join(distDir, "index.html")).href, { waitUntil: "networkidle" });
      const desktopPortalCols = await getGridColumns(page, ".portal-grid");
      const desktopAchCols = await getGridColumns(page, ".achievements-grid");
      const desktopHeroStatCols = await getGridColumns(page, ".hero-stats");
      assert.strictEqual(desktopPortalCols, 2, `Expected 2 cols .portal-grid on 1280px, got ${desktopPortalCols}`);
      assert(desktopAchCols >= 2, `Expected >=2 cols .achievements-grid on 1280px, got ${desktopAchCols}`);
      assert.strictEqual(desktopHeroStatCols, 4, `Expected 4 cols .hero-stats on 1280px, got ${desktopHeroStatCols}`);

      await page.goto(pathToFileURL(path.join(distDir, "menu.html")).href, { waitUntil: "networkidle" });
      const desktopDishCols = await getGridColumns(page, ".dish-grid");
      assert.strictEqual(desktopDishCols, 2, `Expected 2 cols .dish-grid on 1280px, got ${desktopDishCols}`);
    });

    // 3. Interactive states on narrow mobile (360x740): achievement details, glossary popover, custom query panel, stretch banner, modals
    await test("窄螢幕手機（360x740）互動元件展開狀態：成就詳情、術語浮窗、自訂條件、升階模式、Ultimate 彈窗", async () => {
      const vw = 360;
      const vh = 740;
      await page.setViewportSize({ width: vw, height: vh });
      const issues = [];

      // 3a. index.html - expand first achievement card
      await page.goto(pathToFileURL(path.join(distDir, "index.html")).href, { waitUntil: "networkidle" });
      const achToggle = page.locator(".ach-card summary").first();
      if ((await achToggle.count()) > 0) await achToggle.click();
      await page.waitForTimeout(80);
      let rep = await inspectLayout(page, vw);
      if (rep.docOverflow > 1 || rep.offenders.length > 0) {
        issues.push(`index expanded achievement: overflow=${rep.docOverflow}, offenders=${JSON.stringify(rep.offenders.slice(0, 2))}`);
      }

      // 3b. assessment.html - expand self-check criteria & open glossary chip popover
      await page.goto(pathToFileURL(path.join(distDir, "assessment.html")).href, { waitUntil: "networkidle" });
      const chip = page.locator(".glossary-chip").first();
      if ((await chip.count()) > 0) {
        await chip.scrollIntoViewIfNeeded();
        await chip.click();
        await page.waitForTimeout(100);
        const popBox = await page.locator("#glossaryPopover").boundingBox();
        if (!popBox) {
          issues.push("assessment glossaryPopover failed to open");
        } else if (popBox.x < 0 || popBox.x + popBox.width > vw + 1) {
          issues.push(`assessment glossaryPopover out of bounds: x=${Math.round(popBox.x)}, right=${Math.round(popBox.x + popBox.width)}/${vw}`);
        }
        if (shotDir) {
          await page.screenshot({ path: path.join(shotDir, "mobile-sm_assessment_popover.png") });
        }
      }
      rep = await inspectLayout(page, vw);
      if (rep.docOverflow > 1 || rep.offenders.length > 0) {
        issues.push(`assessment interactive: overflow=${rep.docOverflow}, offenders=${JSON.stringify(rep.offenders.slice(0, 2))}`);
      }

      // 3b-quiz. assessment.html - 30-question quiz active & result (5+5 recommendation cards) on 360px
      await page.locator('[data-quiz-action="start"]').click();
      await page.waitForTimeout(80);
      rep = await inspectLayout(page, vw);
      if (rep.docOverflow > 1 || rep.offenders.length > 0) {
        issues.push(`assessment quiz taking: overflow=${rep.docOverflow}, offenders=${JSON.stringify(rep.offenders.slice(0, 2))}`);
      }
      await page.evaluate(() => {
        const qz = globalThis.__CULINARY_TEST__.quiz;
        for (const q of qz.state.questions) {
          qz.state.answers[q.id] = q.band === 1 ? 2 : (q.band === 2 ? 1 : 0);
        }
        qz.submitQuiz();
      });
      await page.waitForTimeout(100);
      rep = await inspectLayout(page, vw);
      if (rep.docOverflow > 1 || rep.offenders.length > 0) {
        issues.push(`assessment quiz result: overflow=${rep.docOverflow}, offenders=${JSON.stringify(rep.offenders.slice(0, 2))}`);
      }
      if (shotDir) {
        await page.screenshot({ path: path.join(shotDir, "mobile-sm_assessment_quiz_result.png") });
      }
      await page.locator('[data-quiz-action="undo"]').click();
      await page.locator('[data-quiz-action="close"]').click();

      // 3c. menu.html - stretch mode + custom query panel + glossary popover + Ultimate modal
      await page.goto(pathToFileURL(path.join(distDir, "menu.html")).href, { waitUntil: "networkidle" });
      await page.locator('[data-action="filter"][data-key="status"][data-val="stretch"]').click();
      await page.waitForTimeout(100);
      rep = await inspectLayout(page, vw);
      if (rep.docOverflow > 1 || rep.offenders.length > 0) {
        issues.push(`menu stretch mode: overflow=${rep.docOverflow}, offenders=${JSON.stringify(rep.offenders.slice(0, 2))}`);
      }

      // Activate a quick theme preset chip
      const presetBtn = page.locator('[data-action="theme-preset"]').first();
      if ((await presetBtn.count()) > 0) {
        await presetBtn.click();
        await page.waitForTimeout(100);
        rep = await inspectLayout(page, vw);
        if (rep.docOverflow > 1 || rep.offenders.length > 0) {
          issues.push(`menu theme preset: overflow=${rep.docOverflow}, offenders=${JSON.stringify(rep.offenders.slice(0, 2))}`);
        }
        await presetBtn.click();
      }

      // Open glossary popover on a dish card
      const dishTerm = page.locator(".dish-card .glossary-term").first();
      if ((await dishTerm.count()) > 0) {
        await dishTerm.scrollIntoViewIfNeeded();
        await dishTerm.click();
        await page.waitForTimeout(100);
        const popBox = await page.locator("#glossaryPopover").boundingBox();
        if (!popBox || popBox.x < 0 || popBox.x + popBox.width > vw + 1) {
          issues.push(`menu glossaryPopover out of bounds: ${JSON.stringify(popBox)}`);
        }
        await page.keyboard.press("Escape");
      }

      // Switch to Ultimate tier and open Ultimate modal
      await page.locator('[data-action="filter"][data-key="status"][data-val="all"]').click();
      await page.locator('[data-action="filter"][data-key="tier"][data-val="6"]').click();
      await page.waitForTimeout(100);
      await page.locator('[data-action="open-ultimate"]').first().click();
      await page.waitForTimeout(120);

      const modalBox = await page.locator("#ultimateModal .modal-dialog").boundingBox();
      const closeBtnBox = await page.locator("#ultimateModal .modal-close").boundingBox();
      if (!modalBox || modalBox.x < -1 || modalBox.x + modalBox.width > vw + 1) {
        issues.push(`ultimateModal out of bounds: ${JSON.stringify(modalBox)}`);
      }
      if (!closeBtnBox || closeBtnBox.x + closeBtnBox.width > vw + 1 || closeBtnBox.y < 0) {
        issues.push(`ultimateModal close button clipped: ${JSON.stringify(closeBtnBox)}`);
      }
      if (shotDir) {
        await page.screenshot({ path: path.join(shotDir, "mobile-sm_menu_ultimate_modal.png") });
      }
      rep = await inspectLayout(page, vw);
      if (rep.docOverflow > 1) {
        issues.push(`menu ultimateModal docOverflow=${rep.docOverflow}px`);
      }

      assert.strictEqual(issues.length, 0, issues.join("\n  "));
    });

    // 4. Zero console / runtime errors across all viewports
    await test("全 RWD 切換與互動期間零 Console / Page 錯誤", async () => {
      assert.strictEqual(consoleErrors.length, 0, `Console errors: ${consoleErrors.join("; ")}`);
      assert.strictEqual(pageErrors.length, 0, `Page errors: ${pageErrors.join("; ")}`);
    });

    console.log(`\nRWD Summary: ${results.filter((r) => r.passed).length}/${results.length} tests passed.`);
    if (results.some((r) => !r.passed)) process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

runRwdTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
