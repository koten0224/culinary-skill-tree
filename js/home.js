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
  }

  document.addEventListener("DOMContentLoaded", renderHome);
})(window.CulinaryApp = window.CulinaryApp || {});
