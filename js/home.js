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

    const assessBadge = document.getElementById("portalAssessStatus");
    if (assessBadge) {
      assessBadge.textContent = `目前技能總和：${skillSum} / 50 階`;
    }

    const menuBadge = document.getElementById("portalMenuStatus");
    if (menuBadge) {
      menuBadge.textContent = `可挑戰 ${unlockedCount} 道 · 升階挑戰 ${stretchCount} 道`;
    }
  }

  document.addEventListener("DOMContentLoaded", renderHome);
})(window.CulinaryApp = window.CulinaryApp || {});
