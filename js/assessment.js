(function (app) {
  let activeBranch = "all";
  let showAllLevels = false;
  const selectedLevelTab = {};

  function getSelectedTabForSkill(skillId) {
    if (selectedLevelTab[skillId]) return selectedLevelTab[skillId];
    const cur = app.store.state.skills[skillId] || 0;
    return Math.min(cur + 1, 5);
  }

  function renderToolbar() {
    const { BRANCHES, SKILLS } = app;
    const branchWrap = document.getElementById("branchChips");
    const options = [
      { id: "all", label: `全部領域（${SKILLS.length}）` },
      ...BRANCHES.map(b => ({
        id: b.id,
        label: `${b.name.split("（")[0]}（${SKILLS.filter(s => s.branch === b.id).length}）`
      }))
    ];

    branchWrap.innerHTML = options.map(opt => `
      <button type="button" class="chip ${activeBranch === opt.id ? "active" : ""}"
        data-action="filter-branch" data-branch="${opt.id}">${opt.label}</button>
    `).join("");

    const modeBtn = document.getElementById("toggleAllLevelsBtn");
    if (modeBtn) {
      modeBtn.textContent = showAllLevels ? "切換為：單階分頁檢視" : "展開全部 5 階自檢標準";
      modeBtn.classList.toggle("active", showAllLevels);
    }
  }

  function buildMenuQueryUrl(query) {
    if (!query) return "./menu.html";
    return "./menu.html?q=" + encodeURIComponent(JSON.stringify(query));
  }

  function renderPracticeGuideBanner(planList) {
    const el = document.getElementById("practiceGuideBanner");
    if (!el || !planList) return;

    const { LEVELS } = app;
    const topPlans = planList.filter(p => p.practiceCount > 0 && p.curLv < 5).slice(0, 3);

    if (topPlans.length === 0) {
      el.innerHTML = "";
      return;
    }

    el.innerHTML = `
      <div class="practice-banner">
        <div class="practice-banner-head">
          <div>
            <strong>以菜練功・解鎖下一階技能</strong>
            <p>不知道怎麼把技能練上去？從下面挑幾道實戰料理反覆試做並穩定成功，自然就能解鎖對應的下一階技能：</p>
          </div>
        </div>
        <div class="practice-cards">
          ${topPlans.map(p => `
            <a class="practice-card" href="${buildMenuQueryUrl(p.query)}" data-practice-skill="${p.skillId}">
              <div class="practice-card-body">
                <div class="practice-target">
                  <span class="lv-pill lv-${p.nextLv}">解鎖 ${p.skillId}：${LEVELS[p.nextLv]}</span>
                  ${p.focused ? `<span class="practice-focus-tag">單點突破</span>` : ""}
                </div>
                <div class="practice-dishes">
                  嘗試並穩定完成 <strong>${p.sampleDishes.map(d => `「${d.name}」`).join("、")}</strong> 等 ${p.practiceCount} 道料理
                </div>
                <div class="practice-sub">
                  ${p.completedPracticeCount > 0 ? `你已實戰完成其中 ${p.completedPracticeCount} 道 · ` : ""}目前${p.skillId}：${LEVELS[p.curLv]} → 目標：${LEVELS[p.nextLv]}
                </div>
              </div>
              <span class="practice-go">去挑戰菜單 →</span>
            </a>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderLevelPanel(skill, lv) {
    const { LEVELS, store, mongoryHelpers } = app;
    const cur = store.state.skills[skill.id] || 0;
    const items = skill.checks[lv] || [];
    const promoEval = mongoryHelpers.evaluatePromotionChecks(skill, lv);
    const checkedCount = promoEval.checkedCount;
    const allChecked = promoEval.eligible;
    const reached = cur >= lv;

    const levelTerms = app.glossary ? app.glossary.getTermsBySkillLevel(skill.id, lv) : [];
    const termsHtml = levelTerms.length
      ? `
        <div class="criteria-terms-row" data-level-terms="${skill.id}:${lv}">
          <span class="criteria-terms-label">本階應懂關鍵術語（點擊看白話解釋）：</span>
          <div class="criteria-terms-chips">
            ${levelTerms.map(entry => {
              const cls = reached ? "glossary-term glossary-chip is-met" : "glossary-term glossary-chip is-unfamiliar";
              return `<button type="button" class="${cls}" data-glossary-term="${entry.term}">${entry.term}</button>`;
            }).join("")}
          </div>
        </div>
      `
      : "";

    return `
      <div class="criteria-panel" data-panel-lv="${lv}">
        <div class="criteria-panel-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="lv-pill lv-${lv}">${LEVELS[lv]}自檢標準</span>
            <span style="font-size:12px;color:var(--ink-muted);font-weight:600;">已勾選 ${checkedCount} / ${items.length}</span>
          </div>
          ${reached
            ? `<span class="status-tag status-ready">✓ 已達${LEVELS[lv]}</span>`
            : `<button type="button"
                 class="btn btn-sm ${allChecked ? "btn-primary" : ""}"
                 data-action="promote-skill"
                 data-skill="${skill.id}"
                 data-lv="${lv}">
                 ${allChecked ? `符合資格・晉升${LEVELS[lv]}` : `設為${LEVELS[lv]}`}
               </button>`}
        </div>
        <div class="criteria-def"><strong>能力定義：</strong>${app.glossary ? app.glossary.annotateText(skill.levels[lv - 1]) : skill.levels[lv - 1]}</div>
        ${termsHtml}
        <div>
          ${items.map((text, idx) => {
            const key = `${skill.id}:${lv}:${idx}`;
            const checked = !!store.state.checks[key];
            return `
              <label class="promo-check-item">
                <input type="checkbox" data-action="toggle-check" data-key="${key}" ${checked ? "checked" : ""} />
                <span>${app.glossary ? app.glossary.annotateText(text) : text}</span>
              </label>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  function renderAssessmentList(planBySkill) {
    const { BRANCHES, SKILLS, LEVELS, store } = app;
    const container = document.getElementById("assessmentContainer");

    const branchesToShow = activeBranch === "all"
      ? BRANCHES
      : BRANCHES.filter(b => b.id === activeBranch);

    container.innerHTML = branchesToShow.map(branch => {
      const list = SKILLS.filter(s => s.branch === branch.id);
      return `
        <div class="branch-block">
          <div class="branch-title">${branch.name}</div>
          <div class="assessment-grid">
            ${list.map(skill => {
              const cur = store.state.skills[skill.id] || 0;
              const activeTab = getSelectedTabForSkill(skill.id);
              const panelsHtml = showAllLevels
                ? [1, 2, 3, 4, 5].map(lv => renderLevelPanel(skill, lv)).join("")
                : renderLevelPanel(skill, activeTab);
              const plan = planBySkill && planBySkill[skill.id];
              const practiceHtml = (plan && cur < 5 && plan.practiceCount > 0)
                ? `<div class="practice-bar" data-practice-bar="${skill.id}">
                     <span>
                       實戰練功：嘗試並穩定完成 <strong>${plan.sampleDishes.map(d => d.name).join("、")}</strong>${plan.practiceCount > plan.sampleDishes.length ? ` 等 ${plan.practiceCount} 道菜` : ""}，即可解鎖 <strong>${skill.id}：${LEVELS[plan.nextLv]}</strong>${plan.completedPracticeCount > 0 ? `（已練過 ${plan.completedPracticeCount} 道）` : ""}
                     </span>
                     <a class="practice-link" href="${buildMenuQueryUrl(plan.query)}">看這 ${plan.practiceCount} 道練功菜 →</a>
                   </div>`
                : "";

              return `
                <article class="skill-assess-card" data-skill-card="${skill.id}">
                  <div class="skill-card-head">
                    <div class="skill-name-wrap">
                      <div class="skill-icon">${skill.icon}</div>
                      <div>
                        <div class="skill-name">${skill.id} <span class="lv-pill lv-${cur}" style="margin-left:6px;vertical-align:middle;">目前：${LEVELS[cur]}</span></div>
                        <div class="skill-subtitle">${skill.subtitle}</div>
                      </div>
                    </div>
                    <div class="level-stepper" aria-label="修改${skill.id}技能等級">
                      <span class="stepper-label">修改等級：</span>
                      ${[0, 1, 2, 3, 4, 5].map(lv => `
                        <button type="button"
                          class="step-btn ${cur === lv ? "active" : ""}"
                          data-action="set-skill"
                          data-skill="${skill.id}"
                          data-lv="${lv}">${LEVELS[lv]}</button>
                      `).join("")}
                    </div>
                  </div>
                  ${practiceHtml}

                  ${showAllLevels ? "" : `
                    <div class="criteria-tabs-bar">
                      <div class="criteria-tabs">
                        ${[1, 2, 3, 4, 5].map(lv => {
                          const items = skill.checks[lv] || [];
                          const doneCount = items.filter((_, i) => store.state.checks[`${skill.id}:${lv}:${i}`]).length;
                          const checkMark = cur >= lv ? " ✓" : (doneCount === items.length && items.length > 0 ? " ★" : "");
                          return `
                            <button type="button"
                              class="criteria-tab ${activeTab === lv ? "active" : ""}"
                              data-action="select-tab"
                              data-skill="${skill.id}"
                              data-lv="${lv}">
                              ${LEVELS[lv]}標準${checkMark}
                            </button>
                          `;
                        }).join("")}
                      </div>
                      <span style="font-size:12px;color:var(--ink-light);">
                        ${cur < 5 ? `建議檢核目標：${LEVELS[cur + 1]}` : "已達此項技能最高境界"}
                      </span>
                    </div>
                  `}

                  <div>${panelsHtml}</div>
                </article>
              `;
            }).join("")}
          </div>
        </div>
      `;
    }).join("");
  }

  function renderRules() {
    const el = document.getElementById("promoRulesBox");
    if (!el) return;
    el.innerHTML = `
      <strong>各階晉升通用判定原則：</strong>
      <ul>
        ${app.PROMO_RULES.map(r => `<li>${r}</li>`).join("")}
      </ul>
    `;
  }

  let cachedPlanMap = {};

  function renderAll() {
    app.common.renderTopNav("assessment");
    app.common.renderHeroStats("heroStats");
    renderRules();
    const planList = app.mongoryHelpers.buildSkillPracticePlan();
    cachedPlanMap = {};
    planList.forEach(item => { cachedPlanMap[item.skillId] = item; });
    renderPracticeGuideBanner(planList);
    renderToolbar();
    renderAssessmentList(cachedPlanMap);
  }

  function bindEvents() {
    const { store } = app;

    document.addEventListener("click", (e) => {
      const target = e.target.closest("[data-action]");
      if (!target) return;

      const action = target.dataset.action;

      if (action === "set-skill") {
        const skillId = target.dataset.skill;
        const lv = Number(target.dataset.lv);
        store.setSkillLevel(skillId, lv, true);
        selectedLevelTab[skillId] = Math.min(lv + 1, 5);
        renderAll();
      } else if (action === "promote-skill") {
        const skillId = target.dataset.skill;
        const lv = Number(target.dataset.lv);
        store.setSkillLevel(skillId, lv, true);
        selectedLevelTab[skillId] = Math.min(lv + 1, 5);
        renderAll();
      } else if (action === "select-tab") {
        selectedLevelTab[target.dataset.skill] = Number(target.dataset.lv);
        renderAssessmentList(cachedPlanMap);
      } else if (action === "filter-branch") {
        activeBranch = target.dataset.branch;
        renderToolbar();
        renderAssessmentList(cachedPlanMap);
      } else if (action === "toggle-all-levels") {
        showAllLevels = !showAllLevels;
        renderToolbar();
        renderAssessmentList(cachedPlanMap);
      } else if (action === "preset") {
        const lv = Number(target.dataset.lv);
        store.applyPreset(lv);
        app.SKILLS.forEach(s => { selectedLevelTab[s.id] = Math.min(lv + 1, 5); });
        renderAll();
      } else if (action === "reset") {
        store.resetAll();
        app.SKILLS.forEach(s => { selectedLevelTab[s.id] = 1; });
        renderAll();
      }
    });

    document.addEventListener("change", (e) => {
      const target = e.target;
      if (target.dataset && target.dataset.action === "toggle-check") {
        store.toggleCheckItem(target.dataset.key);
        renderAssessmentList(cachedPlanMap);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    renderAll();
    if (app.quiz) {
      app.quiz.init({
        onSkillsChange(newSkills) {
          app.SKILLS.forEach(s => {
            const lv = (newSkills && newSkills[s.id]) || 0;
            selectedLevelTab[s.id] = Math.min(lv + 1, 5);
          });
          renderAll();
        }
      });
    }
  });
})(window.CulinaryApp = window.CulinaryApp || {});
