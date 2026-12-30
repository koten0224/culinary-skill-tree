#!/usr/bin/env node
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import * as esbuild from "esbuild";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const DIST_DIR = path.join(ROOT_DIR, "dist");
const ASSETS_DIR = path.join(DIST_DIR, "assets");

const PAGES = [
  { html: "index.html", entry: "js/home.js", bundle: "home.js" },
  { html: "assessment.html", entry: "js/assessment.js", bundle: "assessment.js" },
  { html: "menu.html", entry: "js/menu.js", bundle: "menu.js" },
];

function copyStaticAssets() {
  fs.mkdirSync(DIST_DIR, { recursive: true });
  fs.mkdirSync(ASSETS_DIR, { recursive: true });

  fs.cpSync(path.join(ROOT_DIR, "styles"), path.join(DIST_DIR, "styles"), { recursive: true });

  for (const page of PAGES) {
    const srcHtml = fs.readFileSync(path.join(ROOT_DIR, page.html), "utf8");
    const rewritten = srcHtml
      .replace(/\s*<script\s+type="importmap">[\s\S]*?<\/script>\s*/g, "\n  ")
      .replace(
        new RegExp(`<script\\s+type="module"\\s+src="\\./${page.entry.replace(".", "\\.")}"></script>`),
        `<script src="./assets/${page.bundle}"></script>`
      );
    fs.writeFileSync(path.join(DIST_DIR, page.html), rewritten, "utf8");
  }

  // Prevent GitHub Pages from running Jekyll processing
  fs.writeFileSync(path.join(DIST_DIR, ".nojekyll"), "");
}

async function build() {
  const watchMode = process.argv.includes("--watch");

  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  copyStaticAssets();

  const buildOptions = {
    entryPoints: PAGES.map((p) => path.join(ROOT_DIR, p.entry)),
    outdir: ASSETS_DIR,
    bundle: true,
    format: "iife",
    platform: "browser",
    target: ["es2018"],
    minify: !watchMode,
  };

  if (watchMode) {
    const ctx = await esbuild.context(buildOptions);
    await ctx.watch();
    console.log("Watching ES module entrypoints -> dist/assets/*.js ...");
    return;
  }

  await esbuild.build(buildOptions);

  const sizes = PAGES.map((p) => {
    const kb = (fs.statSync(path.join(ASSETS_DIR, p.bundle)).size / 1024).toFixed(1);
    return `${p.bundle} (${kb} KB)`;
  }).join(", ");
  console.log(`Built dist/ from ES modules + node_modules: ${sizes}`);
}

build().catch((err) => {
  console.error("Build failed:", err);
  process.exit(1);
});
