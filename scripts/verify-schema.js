#!/usr/bin/env node
"use strict";

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const Mongory = require("mongory-js");

const ROOT_DIR = path.resolve(__dirname, "..");

function main() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  for (const rel of [
    "data/skills.js",
    "data/dishes.js",
    "data/finale.js",
    "data/achievements.js",
    "data/glossary.js",
    "data/quiz.js",
  ]) {
    vm.runInContext(fs.readFileSync(path.join(ROOT_DIR, rel), "utf8"), ctx);
  }

  const { SKILLS, DISH_TAGS, DISHES, ULTIMATE_DISHES, ACHIEVEMENTS, GLOSSARY, QUIZ_BANK, QUIZ_OPTIONS } =
    ctx.window.CulinaryApp;
  const validSkills = new Set(SKILLS.map((s) => s.id));
  const validTags = new Set(DISH_TAGS);
  const allDishes = [...DISHES, ...ULTIMATE_DISHES];
  const ids = new Set();

  for (const d of allDishes) {
    assert(d.id && !ids.has(d.id), `Duplicate or missing id: ${d.id}`);
    ids.add(d.id);
    assert(Number.isInteger(d.tier) && d.tier >= 1 && d.tier <= 6, `Bad tier: ${d.id}`);
    assert(typeof d.recipeUrl === "string" && d.recipeUrl.startsWith("https://"), `Bad URL: ${d.id}`);
    assert(Array.isArray(d.tags) && d.tags.length > 0, `Missing tags: ${d.id}`);
    for (const t of d.tags) {
      assert(validTags.has(t), `Unknown tag "${t}" on ${d.id}`);
    }
    const reqEntries = Object.entries(d.reqs || {});
    assert(reqEntries.length > 0, `Missing reqs on ${d.id}`);
    for (const [sk, lv] of reqEntries) {
      assert(validSkills.has(sk), `Unknown skill "${sk}" on ${d.id}`);
      assert(Number.isInteger(lv) && lv >= 1 && lv <= 5, `Bad level ${lv} on ${d.id}.${sk}`);
      if (d.tier <= 5) {
        assert(lv <= d.tier, `Req ${sk}:${lv} exceeds tier ${d.tier} on ${d.id}`);
      }
    }
    if (d.isLazy) {
      assert(d.tags.includes("懶人簡化"), `Lazy dish missing 懶人簡化 tag: ${d.id}`);
    }
    if (d.tier === 6) {
      assert(Array.isArray(d.stages) && d.stages.length === 3, `Ultimate needs 3 stages: ${d.id}`);
      assert(Array.isArray(d.reqDetails) && d.reqDetails.length > 0, `Ultimate needs reqDetails: ${d.id}`);
    }
  }

  // Glossary schema & 10-skill coverage
  assert(Array.isArray(GLOSSARY) && GLOSSARY.length >= 50, "Expected >= 50 glossary entries");
  const coveredSkills = new Set();
  for (const g of GLOSSARY) {
    assert(validSkills.has(g.skill), `Invalid glossary skill on "${g.term}": ${g.skill}`);
    assert(Number.isInteger(g.level) && g.level >= 1 && g.level <= 5, `Invalid glossary level on "${g.term}": ${g.level}`);
    coveredSkills.add(g.skill);
  }
  assert.strictEqual(coveredSkills.size, SKILLS.length, "Glossary must cover all 10 skills");

  // Achievements sanity check
  assert(Array.isArray(ACHIEVEMENTS) && ACHIEVEMENTS.length > 0, "Expected achievements");

  // 30-question random quiz bank schema check: 10 skills × 3 bands × >=3 variants
  assert(Array.isArray(QUIZ_OPTIONS) && QUIZ_OPTIONS.length === 4, "Expected 4 quiz options (0..3)");
  assert(Array.isArray(QUIZ_BANK) && QUIZ_BANK.length >= 90, `Expected >= 90 quiz questions, got ${QUIZ_BANK?.length}`);
  const quizIds = new Set();
  const bucketCounts = {};
  for (const q of QUIZ_BANK) {
    assert(q.id && !quizIds.has(q.id), `Duplicate or missing quiz id: ${q.id}`);
    quizIds.add(q.id);
    assert(validSkills.has(q.skill), `Invalid quiz skill on ${q.id}: ${q.skill}`);
    assert([1, 2, 3].includes(q.band), `Invalid quiz band on ${q.id}: ${q.band}`);
    assert(typeof q.prompt === "string" && q.prompt.trim().length >= 12, `Prompt too short on ${q.id}`);
    const key = `${q.skill}:${q.band}`;
    bucketCounts[key] = (bucketCounts[key] || 0) + 1;
  }
  for (const sk of validSkills) {
    for (const band of [1, 2, 3]) {
      const cnt = bucketCounts[`${sk}:${band}`] || 0;
      assert(cnt >= 3, `Quiz bucket ${sk}:band${band} needs >=3 variants, got ${cnt}`);
    }
  }

  // Shared cross-language Mongory validation rules
  const rulesPath = path.join(ROOT_DIR, "data", "validation-rules.json");
  const rulesDoc = JSON.parse(fs.readFileSync(rulesPath, "utf8"));
  assert(Array.isArray(rulesDoc.rules) && rulesDoc.rules.length >= 5, "Expected >= 5 validation rules");
  for (const { id, condition } of rulesDoc.rules) {
    const matcher = Mongory.mongory.compile(condition);
    const bad = allDishes.filter((d) => matcher.match(d));
    assert.strictEqual(bad.length, 0, `Validation rule "${id}" matched ${bad.length} dishes (e.g. ${bad[0]?.id})`);
  }

  const lazyCount = DISHES.filter((d) => d.isLazy).length;
  console.log(
    `SCHEMA OK: total=${allDishes.length} (standard=${DISHES.length - lazyCount}, lazy=${lazyCount}, ultimate=${ULTIMATE_DISHES.length}), glossary=${GLOSSARY.length}, quiz=${QUIZ_BANK.length}, rules=${rulesDoc.rules.length}`
  );
}

main();
