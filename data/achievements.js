(function (app) {
  // 100% data-driven achievements evaluated by mongory-js (window.Mongory)
  app.ACHIEVEMENTS = [
    {
      id: "first-step",
      icon: "芽",
      title: "初入庖廚",
      desc: "累計技能總和達 5 階以上，正式踏上廚藝修煉之路。",
      rule: { totalSkillPoints: { $gte: 5 } }
    },
    {
      id: "first-dish",
      icon: "鍋",
      title: "首次開火",
      desc: "標記完成任意 1 道里程碑料理。",
      rule: { completedCount: { $gte: 1 } }
    },
    {
      id: "home-cook",
      icon: "家",
      title: "家常熟手",
      desc: "刀工、火候、調味三項核心基本功皆達「初級」以上。",
      rule: {
        "skills.刀工": { $gte: 2 },
        "skills.火候": { $gte: 2 },
        "skills.調味": { $gte: 2 }
      }
    },
    {
      id: "lazy-master",
      icon: "電",
      title: "效率廚師",
      desc: "完成至少 3 道「懶人簡化」料理，善用工具降維打擊。",
      rule: { "doneByTag.懶人簡化": { $gte: 3 } }
    },
    {
      id: "wok-master",
      icon: "鑊",
      title: "鑊氣宗師",
      desc: "火候與煎炒皆達「高級」，並完成至少 2 道「快手熱炒」料理。",
      rule: {
        "skills.火候": { $gte: 4 },
        "skills.煎炒": { $gte: 4 },
        "doneByTag.快手熱炒": { $gte: 2 }
      }
    },
    {
      id: "soup-artisan",
      icon: "湯",
      title: "湯汁大家",
      desc: "湯汁達「高級」、蒸燉達「中級」，並完成至少 2 道「燉滷煲湯」。",
      rule: {
        "skills.湯汁": { $gte: 4 },
        "skills.蒸燉": { $gte: 3 },
        "doneByTag.燉滷煲湯": { $gte: 2 }
      }
    },
    {
      id: "baking-artist",
      icon: "焙",
      title: "烘焙巧手",
      desc: "塑形與炸烤皆達「中級」，並完成至少 2 道「烘焙甜點」。",
      rule: {
        "skills.塑形": { $gte: 3 },
        "skills.炸烤": { $gte: 3 },
        "doneByTag.烘焙甜點": { $gte: 2 }
      }
    },
    {
      id: "taiwan-sichuan",
      icon: "味",
      title: "台川雙絕",
      desc: "「台式」與「川菜」各完成至少 2 道料理，兼具家常與辛香。",
      rule: {
        $and: [
          { "doneByTag.台式": { $gte: 2 } },
          { "doneByTag.川菜": { $gte: 2 } }
        ]
      }
    },
    {
      id: "all-rounder",
      icon: "全",
      title: "全能主廚",
      desc: "全部 10 項技能皆達「中級」以上，且累計完成 10 道料理。",
      rule: {
        minSkillLevel: { $gte: 3 },
        completedCount: { $gte: 10 }
      }
    },
    {
      id: "grand-banquet",
      icon: "宴",
      title: "國宴傳人",
      desc: "完成任 1 道「終極 Ultimate」殿堂料理，或達成全技能大成（50 階）。",
      rule: {
        $or: [
          { completedUltimateCount: { $gte: 1 } },
          { totalSkillPoints: 50 }
        ]
      }
    }
  ];
})(window.CulinaryApp = window.CulinaryApp || {});
