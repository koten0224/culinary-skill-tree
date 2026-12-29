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

  function renderLevelPanel(skill, lv) {
    const { LEVELS, store } = app;
    const cur = store.state.skills[skill.id] || 0;
    const items = skill.checks[lv] || [];
    const checkedCount = items.filter((_, i) => store.state.checks[`${skill.id}:${lv}:${i}`]).length;
    const allChecked = items.length > 0 && checkedCount === items.length;
    const reached = cur >= lv;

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
        <div class="criteria-def"><strong>能力定義：</strong>${skill.levels[lv - 1]}</div>
        <div>
          ${items.map((text, idx) => {
            const key = `${skill.id}:${lv}:${idx}`;
            const checked = !!store.state.checks[key];
            return `
              <label class="promo-check-item">
                <input type="checkbox" data-action="toggle-check" data-key="${key}" ${checked ? "checked" : ""} />
                <span>${text}</span>
              </label>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  function renderAssessmentList() {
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

  function renderAll() {
    app.common.renderTopNav("assessment");
    app.common.renderHeroStats("heroStats");
    renderRules();
    renderToolbar();
    renderAssessmentList();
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
        renderAssessmentList();
      } else if (action === "filter-branch") {
        activeBranch = target.dataset.branch;
        renderToolbar();
        renderAssessmentList();
      } else if (action === "toggle-all-levels") {
        showAllLevels = !showAllLevels;
        renderToolbar();
        renderAssessmentList();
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
        renderAssessmentList();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    renderAll();
  });
})(window.CulinaryApp = window.CulinaryApp || {});
