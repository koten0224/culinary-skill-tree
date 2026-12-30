(function (app) {
  function renderTopNav(activePage) {
    const navEl = document.getElementById("siteNav");
    if (!navEl) return;

    const links = [
      { id: "home", href: "./index.html", label: "首頁" },
      { id: "assessment", href: "./assessment.html", label: "技能程度檢定" },
      { id: "menu", href: "./menu.html", label: "料理菜單" }
    ];

    navEl.innerHTML = `
      <div class="top-nav-inner">
        <a class="brand-link" href="./index.html">
          <span class="brand-mark">廚</span>
          <span>廚藝技能樹圖鑑</span>
        </a>
        <div class="nav-links">
          ${links.map(l => `
            <a class="nav-link ${activePage === l.id ? "active" : ""}" href="${l.href}">${l.label}</a>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderHeroStats(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;

    const { SKILLS, store } = app;
    const allDishes = store.getAllDishes();
    const skillSum = store.getTotalSkillPoints();
    const maxSkillSum = SKILLS.length * 5;
    const unlockedCount = allDishes.filter(d => store.isDishUnlocked(d.reqs)).length;
    const stretchCount = allDishes.filter(d => store.isDishStretch(d.reqs)).length;
    const completedCount = allDishes.filter(d => store.state.completed[d.id]).length;

    el.innerHTML = `
      <div class="stat-box">
        <div class="stat-label">目前技能總和</div>
        <div class="stat-value">${skillSum} <span class="stat-sub">/ ${maxSkillSum} 階</span></div>
      </div>
      <div class="stat-box">
        <div class="stat-label">目前可挑戰料理</div>
        <div class="stat-value">${unlockedCount} <span class="stat-sub">/ ${allDishes.length} 道</span></div>
      </div>
      <div class="stat-box">
        <div class="stat-label">升階挑戰推薦</div>
        <div class="stat-value">${stretchCount} <span class="stat-sub">道</span></div>
      </div>
      <div class="stat-box">
        <div class="stat-label">已完成里程碑</div>
        <div class="stat-value">${completedCount} <span class="stat-sub">/ ${allDishes.length} 道</span></div>
      </div>
    `;
  }

  function renderSkillSummaryStrip(containerId, actionHref, actionLabel) {
    const el = document.getElementById(containerId);
    if (!el) return;

    const { SKILLS, LEVELS, store } = app;
    const total = store.getTotalSkillPoints();

    el.innerHTML = `
      <div class="skill-summary-card">
        <div class="skill-summary-head">
          <div class="skill-summary-title">目前 10 項技能程度總覽（總和 ${total} / 50 階）</div>
          ${actionHref ? `<a class="btn btn-sm" href="${actionHref}">${actionLabel}</a>` : ""}
        </div>
        <div class="skill-summary-strip">
          ${SKILLS.map(s => {
            const lv = store.state.skills[s.id] || 0;
            return `
              <span class="skill-mini-pill">
                <span>${s.id}</span>
                <span class="lv-pill lv-${lv}">${LEVELS[lv]}</span>
              </span>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  app.common = {
    renderTopNav,
    renderHeroStats,
    renderSkillSummaryStrip
  };
})(window.CulinaryApp = window.CulinaryApp || {});
