(function (app) {
  const CULINARY_DOMAIN_OPTIONS = {
    maxDepth: 16,
    maxNodes: 256,
    fields: {
      skillCount: (rec) => {
        const reqs = rec && rec.dish ? rec.dish.reqs : (rec && rec.reqs);
        return reqs && typeof reqs === "object" ? Object.keys(reqs).length : 0;
      },
      reqSum: (rec) => {
        const reqs = rec && rec.dish ? rec.dish.reqs : (rec && rec.reqs);
        if (!reqs || typeof reqs !== "object") return 0;
        return Object.values(reqs).reduce((sum, v) => sum + (Number(v) || 0), 0);
      },
      tagCount: (rec) => {
        const tags = rec && rec.dish ? rec.dish.tags : (rec && rec.tags);
        return Array.isArray(tags) ? tags.length : 0;
      },
      glossaryTermCount: (rec) => {
        if (rec && rec.glossaryInfo) return rec.glossaryInfo.termCount || 0;
        const dish = rec && rec.dish ? rec.dish : rec;
        return app.glossary ? app.glossary.analyzeDishGlossary(dish).termCount : 0;
      },
      unfamiliarTermCount: (rec) => {
        if (rec && rec.glossaryInfo) return rec.glossaryInfo.unfamiliarCount || 0;
        const dish = rec && rec.dish ? rec.dish : rec;
        return app.glossary ? app.glossary.analyzeDishGlossary(dish).unfamiliarCount : 0;
      },
      maxGlossaryLevel: (rec) => {
        if (rec && rec.glossaryInfo) return rec.glossaryInfo.maxLevel || 0;
        const dish = rec && rec.dish ? rec.dish : rec;
        return app.glossary ? app.glossary.analyzeDishGlossary(dish).maxLevel : 0;
      }
    },
    operators: {
      $unlockableBy: {
        compile(targetSkills) {
          if (!targetSkills || typeof targetSkills !== "object" || Array.isArray(targetSkills)) {
            throw new Error("$unlockableBy requires a skill-level object");
          }
          return (val, exists) => {
            if (!exists || !val || typeof val !== "object") return false;
            for (const [sk, lv] of Object.entries(val)) {
              if ((targetSkills[sk] || 0) < lv) return false;
            }
            return true;
          };
        }
      },
      $hasAllSkills: {
        compile(skillList) {
          if (!Array.isArray(skillList) || skillList.length === 0) {
            throw new Error("$hasAllSkills requires a non-empty skill array");
          }
          return (val, exists) => {
            if (!exists || !val || typeof val !== "object") return false;
            return skillList.every(sk => Object.prototype.hasOwnProperty.call(val, sk));
          };
        }
      }
    }
  };

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function compileSafe(condition) {
    if (!window.Mongory || !window.Mongory.mongory) {
      throw new Error("Mongory library is not loaded.");
    }
    return window.Mongory.mongory.compile(condition, CULINARY_DOMAIN_OPTIONS);
  }

  /**
   * Build the user progress profile document evaluated by achievement rules.
   */
  function buildUserProfile() {
    const { SKILLS, DISH_TAGS, store } = app;
    const allDishes = store.getAllDishes();
    const skillVals = SKILLS.map(s => store.state.skills[s.id] || 0);
    const totalSkillPoints = skillVals.reduce((a, b) => a + b, 0);
    const minSkillLevel = skillVals.length ? Math.min(...skillVals) : 0;
    const maxSkillLevel = skillVals.length ? Math.max(...skillVals) : 0;

    const doneByTag = {};
    (DISH_TAGS || []).forEach(t => {
      doneByTag[t] = 0;
    });

    let completedCount = 0;
    let completedUltimateCount = 0;
    const completedIds = [];

    allDishes.forEach(d => {
      if (store.state.completed[d.id]) {
        completedCount++;
        completedIds.push(d.id);
        if (d.tier === 6) completedUltimateCount++;
        (d.tags || []).forEach(t => {
          doneByTag[t] = (doneByTag[t] || 0) + 1;
        });
      }
    });

    return {
      skills: { ...store.state.skills },
      totalSkillPoints,
      minSkillLevel,
      maxSkillLevel,
      completedCount,
      completedUltimateCount,
      completedIds,
      doneByTag
    };
  }

  function evaluateAchievements() {
    const profile = buildUserProfile();
    const list = (app.ACHIEVEMENTS || []).map(ach => {
      const matcher = compileSafe(ach.rule);
      const traceResult = matcher.traceTree(profile);
      return {
        achievement: ach,
        unlocked: traceResult.matched,
        traceTree: traceResult.tree,
        explainText: matcher.explain()
      };
    });
    return { profile, list };
  }

  /**
   * Build a Mongory rule for checking whether a user's skill map unlocks a given dish.
   */
  function buildDishUnlockRule(reqs) {
    const rule = {};
    Object.entries(reqs || {}).forEach(([skill, lv]) => {
      rule[skill] = { $gte: lv };
    });
    return rule;
  }

  /**
   * Evaluate promotion checklist eligibility using mongory-js `$every` operator.
   */
  const PROMO_CHECK_RULE = { checks: { $every: { $eq: true } } };
  let promoCheckMatcher = null;

  function evaluatePromotionChecks(skill, lv) {
    const items = (skill.checks && skill.checks[lv]) || [];
    const checks = items.map((_, i) => !!app.store.state.checks[`${skill.id}:${lv}:${i}`]);
    if (!promoCheckMatcher) {
      promoCheckMatcher = compileSafe(PROMO_CHECK_RULE);
    }
    return {
      eligible: promoCheckMatcher.match({ checks }),
      checkedCount: checks.filter(Boolean).length,
      totalCount: checks.length
    };
  }

  /**
   * Dish-first practice recommendation: find real dishes the user should try and
   * stabilize in order to level up `skillId` from `curLv` -> `curLv + 1`.
   *
   * 1) Primary Mongory query: dishes requiring `skillId === nextLv` where all other
   *    skills are already satisfied (`$unlockableBy: simulatedSkills`), i.e. focused
   *    single-skill stretch training.
   * 2) Fallback Mongory query (e.g. when starting from Lv.0 across all skills):
   *    dishes at `tier === nextLv` requiring `skillId === nextLv`, picking lowest-gap dishes.
   */
  function buildEvaluatedRecords() {
    const { store } = app;
    return store.getAllDishes().map(dish => ({
      dish,
      evalInfo: store.evaluateDish(dish.reqs),
      completed: !!store.state.completed[dish.id]
    }));
  }

  function findSkillPracticeDishes(skillId, evaluatedRecords) {
    const { store } = app;
    const curLv = store.state.skills[skillId] || 0;
    if (curLv >= 5) {
      return {
        skillId,
        curLv,
        nextLv: 5,
        practiceCount: 0,
        completedPracticeCount: 0,
        focused: false,
        sampleDishes: [],
        query: null
      };
    }

    const nextLv = curLv + 1;
    const records = evaluatedRecords || buildEvaluatedRecords();
    const simulatedSkills = { ...store.state.skills, [skillId]: nextLv };

    const focusedQuery = {
      "evalInfo.unlocked": false,
      [`dish.reqs.${skillId}`]: nextLv,
      "dish.reqs": { $unlockableBy: simulatedSkills }
    };
    const focusedMatcher = compileSafe(focusedQuery);
    const focusedCount = focusedMatcher.count(records);

    let activeQuery = focusedQuery;
    let activeMatcher = focusedMatcher;
    let practiceCount = focusedCount;
    let focused = true;

    if (focusedCount === 0) {
      focused = false;
      activeQuery = {
        "evalInfo.unlocked": false,
        "dish.tier": nextLv,
        [`dish.reqs.${skillId}`]: nextLv
      };
      activeMatcher = compileSafe(activeQuery);
      practiceCount = activeMatcher.count(records);
    }

    const completedMatcher = compileSafe({ ...activeQuery, completed: true });
    const completedPracticeCount = completedMatcher.count(records);

    // Pick 3 concrete, approachable sample dishes (prefer lowest totalGap & standard dishes first)
    const sampleCandidates = activeMatcher.filterLimit(records, 40);
    sampleCandidates.sort((a, b) =>
      a.evalInfo.totalGap - b.evalInfo.totalGap ||
      Number(!!a.dish.isLazy) - Number(!!b.dish.isLazy) ||
      a.dish.num - b.dish.num
    );
    const sampleDishes = sampleCandidates.slice(0, 3).map(r => r.dish);

    return {
      skillId,
      curLv,
      nextLv,
      practiceCount,
      completedPracticeCount,
      focused,
      sampleDishes,
      query: activeQuery
    };
  }

  function buildSkillPracticePlan() {
    const records = buildEvaluatedRecords();
    return app.SKILLS
      .map(s => findSkillPracticeDishes(s.id, records))
      .sort((a, b) =>
        Number(b.focused) - Number(a.focused) ||
        b.practiceCount - a.practiceCount ||
        a.curLv - b.curLv
      );
  }

  /**
   * Render a mongory-js `traceTree()` AST node into a clean interactive visual tree.
   */
  function renderTraceNodeHtml(node, depth) {
    if (!node) return "";
    const status = node.status || "skip";
    const statusLabel = status === "pass" ? "PASS" : (status === "fail" ? "FAIL" : "SKIP");
    const valStr = node.detail
      ? node.detail
      : (node.valueText !== undefined ? `value=${node.valueText}` : "");
    const children = Array.isArray(node.children) ? node.children : [];

    return `
      <div class="m-trace-node m-trace-${status}" style="--depth:${depth || 0};">
        <div class="m-trace-row">
          <span class="m-trace-badge m-badge-${status}">${statusLabel}</span>
          <code class="m-trace-label">${escapeHtml(node.label || node.kind)}</code>
          ${valStr ? `<span class="m-trace-val">${escapeHtml(valStr)}</span>` : ""}
        </div>
        ${children.length ? `
          <div class="m-trace-children">
            ${children.map(ch => renderTraceNodeHtml(ch, (depth || 0) + 1)).join("")}
          </div>
        ` : ""}
      </div>
    `;
  }

  app.mongoryHelpers = {
    CULINARY_DOMAIN_OPTIONS,
    escapeHtml,
    compileSafe,
    buildUserProfile,
    evaluateAchievements,
    buildDishUnlockRule,
    evaluatePromotionChecks,
    findSkillPracticeDishes,
    buildSkillPracticePlan,
    renderTraceNodeHtml
  };
})(window.CulinaryApp = window.CulinaryApp || {});
