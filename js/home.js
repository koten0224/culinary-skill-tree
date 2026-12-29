(function (app) {
  function renderHome() {
    const { store, common } = app;
    common.renderTopNav("home");
    common.renderHeroStats("heroStats");
    common.renderSkillSummaryStrip("homeSkillSummary", "./assessment.html", "前往調整技能程度 →");

    const allDishes = store.getAllDishes();
    const skillSum = store.getTotalSkillPoints();
    const unlockedCount = allDishes.filter(d => store.isDishUnlocked(d.reqs)).length;
    const stretchCount = allDishes.filter(d => store.isDishStretch(d.reqs)).length;
    const lazyCount = allDishes.filter(d => d.isLazy).length;
    const ultimateCount = allDishes.filter(d => d.tier === 6).length;
    const standardCount = allDishes.length - lazyCount - ultimateCount;

    const heroSummary = document.getElementById("homeHeroDishSummary");
    if (heroSummary) {
      heroSummary.textContent = `六階共 ${allDishes.length} 道里程碑料理（${standardCount} 道標準版 ＋ ${lazyCount} 道懶人簡化版 ＋ ${ultimateCount} 道終極 Ultimate）`;
    }

    const menuPoint = document.getElementById("portalMenuDishPoint");
    if (menuPoint) {
      menuPoint.textContent = `六階 ${allDishes.length} 道料理：${standardCount + ultimateCount} 道正統版＋${lazyCount} 道懶人簡化版，每道皆附實爬參考食譜連結`;
    }

    const assessBadge = document.getElementById("portalAssessStatus");
    if (assessBadge) {
      assessBadge.textContent = `目前技能總和：${skillSum} / 50 階`;
    }

    const menuBadge = document.getElementById("portalMenuStatus");
    if (menuBadge) {
      menuBadge.textContent = `可挑戰 ${unlockedCount} 道 · 升階挑戰 ${stretchCount} 道`;
    }

    renderAchievements();
  }

  function renderAchievements() {
    const grid = document.getElementById("achievementsGrid");
    if (!grid || !app.mongoryHelpers) return;

    const { escapeHtml, evaluateAchievements, renderTraceNodeHtml } = app.mongoryHelpers;
    const { list } = evaluateAchievements();
    const unlockedCount = list.filter(x => x.unlocked).length;

    const pill = document.getElementById("achievementProgressPill");
    if (pill) {
      pill.textContent = `已解鎖 ${unlockedCount} / ${list.length} 項稱號`;
    }

    grid.innerHTML = list.map(({ achievement, unlocked, traceTree }) => `
      <article class="ach-card ${unlocked ? "ach-unlocked" : ""}" data-ach-id="${achievement.id}">
        <div class="ach-head">
          <div class="ach-title-wrap">
            <span class="ach-icon">${achievement.icon}</span>
            <div>
              <h3 class="ach-title">${achievement.title}</h3>
              <p class="ach-desc">${achievement.desc}</p>
            </div>
          </div>
          <span class="status-tag ${unlocked ? "status-ready" : "status-locked"}">
            ${unlocked ? "✓ 已解鎖" : "未解鎖"}
          </span>
        </div>
        <details class="ach-trace-details">
          <summary>查看解鎖條件與達標進度</summary>
          <pre class="m-code-block">${escapeHtml(JSON.stringify(achievement.rule, null, 2))}</pre>
          <div class="m-trace-wrap">
            ${renderTraceNodeHtml(traceTree, 0)}
          </div>
        </details>
      </article>
    `).join("");
  }

  document.addEventListener("DOMContentLoaded", renderHome);
})(window.CulinaryApp = window.CulinaryApp || {});
