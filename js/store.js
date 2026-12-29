(function (app) {
  const STORAGE_KEY = "culinary_skill_tree_v2";

  function createDefaultState() {
    const skills = {};
    app.SKILLS.forEach(s => {
      skills[s.id] = 0;
    });
    return {
      skills,
      completed: {},
      checks: {},
      savedViews: []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("culinary_skill_tree_v1");
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const base = createDefaultState();
      return {
        skills: { ...base.skills, ...(parsed.skills || {}) },
        completed: parsed.completed || {},
        checks: parsed.checks || {},
        savedViews: Array.isArray(parsed.savedViews) ? parsed.savedViews : []
      };
    } catch {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store.state));
    } catch {}
  }

  const store = {
    state: loadState(),

    getAllDishes() {
      const list = [];
      if (Array.isArray(app.DISHES)) list.push(...app.DISHES);
      if (Array.isArray(app.ULTIMATE_DISHES)) {
        list.push(...app.ULTIMATE_DISHES);
      } else if (app.KAI_SHUI_BAI_CAI) {
        list.push(app.KAI_SHUI_BAI_CAI);
      }
      return list;
    },

    getTotalSkillPoints() {
      return Object.values(this.state.skills).reduce((a, b) => a + b, 0);
    },

    /**
     * Evaluate a dish against the user's current skill levels:
     * - unlocked: every required skill meets or exceeds the recipe's requirement (totalGap === 0)
     * - stretch ("升階挑戰"): not unlocked, every lacking skill is at most +1 level above current
     *   (maxSingleGap === 1), representing the immediate next-step challenge slightly above current total.
     */
    evaluateDish(reqs) {
      let totalGap = 0;
      let maxSingleGap = 0;
      let reqSum = 0;
      let currentSumOnDish = 0;
      const missingSkills = [];

      for (const [skill, reqLv] of Object.entries(reqs)) {
        const userLv = this.state.skills[skill] || 0;
        reqSum += reqLv;
        currentSumOnDish += userLv;
        const gap = Math.max(0, reqLv - userLv);
        if (gap > 0) {
          totalGap += gap;
          if (gap > maxSingleGap) maxSingleGap = gap;
          missingSkills.push({ skill, userLv, reqLv, gap });
        }
      }

      const unlocked = totalGap === 0;
      const isStretch = !unlocked && maxSingleGap === 1;

      return {
        unlocked,
        isStretch,
        totalGap,
        maxSingleGap,
        reqSum,
        currentSumOnDish,
        missingSkills
      };
    },

    isDishUnlocked(reqs) {
      return this.evaluateDish(reqs).unlocked;
    },

    isDishStretch(reqs) {
      return this.evaluateDish(reqs).isStretch;
    },

    setSkillLevel(skillId, lv, force) {
      if (force) {
        this.state.skills[skillId] = lv;
      } else {
        this.state.skills[skillId] = this.state.skills[skillId] === lv ? 0 : lv;
      }
      saveState();
    },

    toggleComplete(dishId) {
      if (this.state.completed[dishId]) {
        delete this.state.completed[dishId];
      } else {
        this.state.completed[dishId] = true;
      }
      saveState();
    },

    toggleCheckItem(key) {
      if (this.state.checks[key]) {
        delete this.state.checks[key];
      } else {
        this.state.checks[key] = true;
      }
      saveState();
    },

    applyPreset(lv) {
      app.SKILLS.forEach(s => {
        this.state.skills[s.id] = lv;
      });
      saveState();
    },

    addSavedView(name, query) {
      const cleanName = String(name || "").trim();
      if (!cleanName) return null;
      const view = {
        id: "sv-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6),
        name: cleanName,
        query
      };
      this.state.savedViews = [...(this.state.savedViews || []), view];
      saveState();
      return view;
    },

    removeSavedView(id) {
      this.state.savedViews = (this.state.savedViews || []).filter(v => v.id !== id);
      saveState();
    },

    resetAll() {
      this.state = createDefaultState();
      saveState();
    }
  };

  app.store = store;
})(window.CulinaryApp = window.CulinaryApp || {});
