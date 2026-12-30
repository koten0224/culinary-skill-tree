#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const esbuild = require("esbuild");

const ROOT_DIR = path.resolve(__dirname, "..");
const VENDOR_DIR = path.join(ROOT_DIR, "vendor");
const VENDOR_OUT = path.join(VENDOR_DIR, "mongory.js");
const DIST_DIR = path.join(ROOT_DIR, "dist");

const STATIC_ENTRIES = [
  "index.html",
  "assessment.html",
  "menu.html",
  "styles",
  "data",
  "js",
  "vendor",
];

async function buildVendor() {
  const pkgPath = path.join(ROOT_DIR, "node_modules", "mongory-js", "package.json");
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
  const entry = require.resolve("mongory-js", { paths: [ROOT_DIR] });

  fs.mkdirSync(VENDOR_DIR, { recursive: true });

  await esbuild.build({
    entryPoints: [entry],
    outfile: VENDOR_OUT,
    bundle: true,
    format: "iife",
    globalName: "Mongory",
    platform: "browser",
    target: ["es2018"],
    minify: true,
    banner: {
      js: `/*! mongory-js v${pkg.version} (${pkg.license || "MIT"} License) | Bundled via esbuild from node_modules/mongory-js */`,
    },
  });

  const kb = (fs.statSync(VENDOR_OUT).size / 1024).toFixed(1);
  console.log(`Built vendor/mongory.js (v${pkg.version}, ${kb} KB)`);
}

function buildDist() {
  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  fs.mkdirSync(DIST_DIR, { recursive: true });

  for (const rel of STATIC_ENTRIES) {
    const src = path.join(ROOT_DIR, rel);
    const dst = path.join(DIST_DIR, rel);
    fs.cpSync(src, dst, { recursive: true });
  }

  // Prevent GitHub Pages from running Jekyll processing
  fs.writeFileSync(path.join(DIST_DIR, ".nojekyll"), "");
  console.log(`Built dist/ (${STATIC_ENTRIES.length} entries + .nojekyll)`);
}

async function main() {
  const vendorOnly = process.argv.includes("--vendor-only");
  await buildVendor();
  if (!vendorOnly) {
    buildDist();
  }
}

main().catch((err) => {
  console.error("Build failed:", err);
  process.exit(1);
});
