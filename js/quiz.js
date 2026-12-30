(function (app) {
  const QUIZ_LENGTH = 30;
  const REC_COUNT = 5;
  const PASS_THRESHOLD = 2; // Score >= 2 ("穩定完成") unlocks the next difficulty band for that skill

  const state = {
    phase: "idle", // "idle" | "taking" | "result"
    viewMode: "single", // "single" | "all"
    questions: [],
    answers: {}, // { [questionId]: 0..3 }
    currentIndex: 0,
    previousSkills: null,
    appliedToStore: false,
    result: null, // { skills, details, totalPoints, avgLevel, suitable, stretch, suitableNote, stretchNote, answeredCount, skippedCount }
    validationHint: "",
    skipNotice: ""
  };

  let onSkillsChangeCallback = null;

  function shuffleArray(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  /**
   * Randomly draw 30 balanced questions (10 canonical skills × 3 difficulty bands, 1 each),
   * ordered progressively by band (Band 1 -> Band 2 -> Band 3) with skills shuffled within each band.
   */
  function generateRandomQuiz() {
    const bank = app.QUIZ_BANK || [];
    const ordered = [];

    for (const band of [1, 2, 3]) {
      const bandQuestions = [];
      for (const skill of app.SKILLS) {
        const pool = bank.filter(q => q.skill === skill.id && q.band === band);
        if (pool.length > 0) {
          const picked = pool[Math.floor(Math.random() * pool.length)];
          bandQuestions.push(picked);
        }
      }
      ordered.push(...shuffleArray(bandQuestions));
    }

    return ordered;
  }

  /**
   * Determine whether a question is auto-skipped because an earlier band of the same skill
   * did not reach PASS_THRESHOLD (< 2).
   */
  function isQuestionSkipped(q, questions, answers) {
    if (!q || q.band <= 1) return false;
    const qs = questions || state.questions;
    const ans = answers || state.answers;

    const b1 = qs.find(item => item.skill === q.skill && item.band === 1);
    if (b1 && ans[b1.id] !== undefined && Number(ans[b1.id]) < PASS_THRESHOLD) {
      return true;
    }

    if (q.band >= 3) {
      const b2 = qs.find(item => item.skill === q.skill && item.band === 2);
      if (b2 && ans[b2.id] !== undefined && Number(ans[b2.id]) < PASS_THRESHOLD) {
        return true;
      }
    }

    return false;
  }

  function getQuizProgress(questions, answers) {
    const qs = questions || state.questions;
    const ans = answers || state.answers;
    let activeTotal = 0;
    let answeredCount = 0;
    let skippedCount = 0;

    for (const q of qs) {
      if (isQuestionSkipped(q, qs, ans)) {
        skippedCount += 1;
      } else {
        activeTotal += 1;
        if (ans[q.id] !== undefined) answeredCount += 1;
      }
    }

    return {
      activeTotal,
      answeredCount,
      skippedCount,
      remainingCount: Math.max(0, activeTotal - answeredCount),
      allDone: activeTotal > 0 && answeredCount === activeTotal
    };
  }

  function findNextActiveIndex(fromIdx, direction) {
    const qs = state.questions;
    if (direction >= 0) {
      for (let i = fromIdx; i < qs.length; i++) {
        if (!isQuestionSkipped(qs[i], qs, state.answers)) return i;
      }
    } else {
      for (let i = fromIdx; i >= 0; i--) {
        if (!isQuestionSkipped(qs[i], qs, state.answers)) return i;
      }
    }
    return -1;
  }

  function findNextUnansweredActiveIndex(afterIdx) {
    const qs = state.questions;
    for (let i = afterIdx + 1; i < qs.length; i++) {
      const q = qs[i];
      if (!isQuestionSkipped(q, qs, state.answers) && state.answers[q.id] === undefined) {
        return i;
      }
    }
    for (let i = 0; i <= afterIdx && i < qs.length; i++) {
      const q = qs[i];
      if (!isQuestionSkipped(q, qs, state.answers) && state.answers[q.id] === undefined) {
        return i;
      }
    }
    return -1;
  }

  /**
   * Compute Lv.0..Lv.5 for each of the 10 canonical skills from its 3 band answers (0..3 each).
   * Auto-skipped higher bands are treated as 0 and align strictly with progressive mastery tiers:
   * - Band 1 == 0              -> Lv.0 (未入門)
   * - Band 1 == 1              -> Lv.1 (入門)
   * - Band 1 >= 2 & Band 2 < 2 -> Lv.2 (初級)
   * - Band 1 >= 2 & Band 2 >= 2 & Band 3 < 2 -> Lv.3 (中級)
   * - Band 1 >= 2 & Band 2 >= 2 & Band 3 >= 2 -> Lv.4 (高級), or Lv.5 (大成) when Band 3 == 3 & sum >= 8
   */
  function computeSkillLevels(questions, answers) {
    const skills = {};
    const details = [];
    let totalPoints = 0;

    for (const s of app.SKILLS) {
      const qs = questions.filter(q => q.skill === s.id);
      const bandScores = { 1: 0, 2: 0, 3: 0 };
      const skippedBands = [];
      qs.forEach(q => {
        if (isQuestionSkipped(q, questions, answers)) {
          bandScores[q.band] = 0;
          skippedBands.push(q.band);
        } else {
          const val = Number(answers[q.id]);
          bandScores[q.band] = Number.isFinite(val) ? val : 0;
        }
      });

      const b1 = bandScores[1];
      const b2 = bandScores[2];
      const b3 = bandScores[3];
      const sum = b1 + b2 + b3; // 0..9

      let level = 0;
      if (b1 === 0) {
        level = 0;
      } else if (b1 < PASS_THRESHOLD) {
        level = 1;
      } else if (b2 < PASS_THRESHOLD) {
        level = 2;
      } else if (b3 < PASS_THRESHOLD) {
        level = 3;
      } else if (b3 === 3 && sum >= 8) {
        level = 5;
      } else {
        level = 4;
      }

      skills[s.id] = level;
      totalPoints += level;
      details.push({
        skillId: s.id,
        icon: s.icon,
        bandScores,
        skippedBands,
        rawSum: sum,
        level
      });
    }

    const avgLevel = app.SKILLS.length ? totalPoints / app.SKILLS.length : 0;
    return { skills, details, totalPoints, avgLevel };
  }

  function evaluateDishAgainstSkills(reqs, skillsMap) {
    let totalGap = 0;
    let maxSingleGap = 0;
    let reqSum = 0;
    const missingSkills = [];

    for (const [skill, reqLv] of Object.entries(reqs || {})) {
      const userLv = skillsMap[skill] || 0;
      reqSum += reqLv;
      const gap = Math.max(0, reqLv - userLv);
      if (gap > 0) {
        totalGap += gap;
        if (gap > maxSingleGap) maxSingleGap = gap;
        missingSkills.push({ skill, userLv, reqLv, gap });
      }
    }

    const unlocked = totalGap === 0;
    const isStretch = !unlocked && maxSingleGap === 1;
    return { unlocked, isStretch, totalGap, maxSingleGap, reqSum, missingSkills };
  }

  function pickDiverseDishes(scoredCandidates, count, usedIds, diversifyByMissingSkill) {
    const sorted = [...scoredCandidates].sort((a, b) => b.score - a.score);
    const picked = [];
    const tagUsage = {};
    const skillUsage = {};

    // First pass: prefer distinct primary tags (and distinct missing skills for stretch)
    for (const item of sorted) {
      if (picked.length >= count) break;
      if (usedIds.has(item.dish.id)) continue;

      const primaryTag = (item.dish.tags && item.dish.tags[0]) || "other";
      if ((tagUsage[primaryTag] || 0) >= 2) continue;

      if (diversifyByMissingSkill && item.evalInfo.missingSkills.length > 0) {
        const keySkill = item.evalInfo.missingSkills[0].skill;
        if ((skillUsage[keySkill] || 0) >= 2 && sorted.length > count * 2) continue;
        skillUsage[keySkill] = (skillUsage[keySkill] || 0) + 1;
      }

      tagUsage[primaryTag] = (tagUsage[primaryTag] || 0) + 1;
      usedIds.add(item.dish.id);
      picked.push(item);
    }

    // Fallback pass if strict diversity left slots unfilled
    if (picked.length < count) {
      for (const item of sorted) {
        if (picked.length >= count) break;
        if (usedIds.has(item.dish.id)) continue;
        usedIds.add(item.dish.id);
        picked.push(item);
      }
    }

    return picked;
  }

  /**
   * Recommend 5 suitable (unlocked) dishes + 5 stretch challenge (+1 single-skill gap) dishes
   * tailored to the user's assessed skill profile, using mongory-js where applicable.
   */
  function recommendDishes(assessedSkills) {
    const { store, mongoryHelpers, glossary } = app;
    const allDishes = store.getAllDishes();
    const skillVals = app.SKILLS.map(s => assessedSkills[s.id] || 0);
    const totalPoints = skillVals.reduce((a, b) => a + b, 0);
    const avgLevel = app.SKILLS.length ? totalPoints / app.SKILLS.length : 0;
    const maxLevel = skillVals.length ? Math.max(...skillVals) : 0;
    const allMaxed = skillVals.every(v => v >= 5);

    const records = allDishes.map(dish => {
      const evalInfo = evaluateDishAgainstSkills(dish.reqs, assessedSkills);
      const glossaryInfo = glossary ? glossary.analyzeDishGlossary(dish) : { unfamiliarCount: 0 };
      return {
        dish,
        evalInfo,
        glossaryInfo,
        completed: !!store.state.completed[dish.id]
      };
    });

    const usedIds = new Set();

    // 1. Suitable 5 dishes (currently unlocked via mongory-js $unlockableBy)
    const unlockMatcher = mongoryHelpers.compileSafe({
      "dish.reqs": { $unlockableBy: assessedSkills }
    });
    const unlockedRecords = unlockMatcher.filter(records);

    const targetSuitableTier = allMaxed
      ? 5
      : Math.max(1, Math.min(5, Math.round(avgLevel * 0.75 + maxLevel * 0.25)));

    const scoreSuitable = (rec) => {
      let s = 100;
      const tierDiff = Math.abs(rec.dish.tier - targetSuitableTier);
      s -= tierDiff * 24;
      if (rec.dish.tier === targetSuitableTier) s += 14;
      if (!rec.completed) s += 15;
      if (allMaxed && rec.dish.tier === 6) s -= 25; // keep Tier 6 mostly for the 5 peak challenges
      if (avgLevel >= 2 && rec.dish.isLazy) s -= 12;
      if (avgLevel <= 1.5 && rec.glossaryInfo.unfamiliarCount === 0) s += 10;
      // Richer skill usage closer to current capabilities
      s += Math.min(rec.evalInfo.reqSum, 18) * 0.6;
      // Gentle randomness so re-rolling yields fresh recommendations
      s += Math.random() * 28;
      return s;
    };

    let suitable = pickDiverseDishes(
      unlockedRecords.map(r => ({ ...r, score: scoreSuitable(r) })),
      REC_COUNT,
      usedIds,
      false
    );

    let suitableNote = `完全符合你目前的 10 項技能門檻（共 ${unlockedRecords.length} 道可挑戰料理中精選 5 道），打開食譜即可開煮。`;

    if (suitable.length < REC_COUNT) {
      const needed = REC_COUNT - suitable.length;
      const starterPool = records
        .filter(r => !usedIds.has(r.dish.id) && r.dish.tier === 1)
        .map(r => ({
          ...r,
          score:
            100 -
            r.evalInfo.totalGap * 20 -
            r.evalInfo.reqSum * 4 +
            (r.dish.isLazy ? 14 : 0) +
            (r.glossaryInfo.unfamiliarCount === 0 ? 12 : 0) +
            Math.random() * 18
        }));
      const extra = pickDiverseDishes(starterPool, needed, usedIds, false);
      suitable = [...suitable, ...extra];

      if (unlockedRecords.length === 0) {
        suitableNote = "你目前處於零基礎起手階段，以下精選 5 道門檻最低、步驟最友善的入門／懶人啟蒙料理帶你安全開第一鍋。";
      } else {
        suitableNote = `目前完全達標料理共 ${unlockedRecords.length} 道，已全數列入並補上最溫和的入門起手菜湊足 5 道。`;
      }
    }

    // 2. Stretch Challenge 5 dishes (isStretch: totalGap > 0 && maxSingleGap === 1)
    const stretchMatcher = mongoryHelpers.compileSafe({
      "evalInfo.isStretch": true
    });
    const stretchRecords = stretchMatcher.filter(records).filter(r => !usedIds.has(r.dish.id));

    const targetStretchTier = Math.min(6, Math.max(1, Math.round(avgLevel) + 1));

    const scoreStretch = (rec) => {
      let s = 100;
      // Sweet spot: +1 to +3 total gap is immediately actionable
      if (rec.evalInfo.totalGap === 1) s += 26;
      else if (rec.evalInfo.totalGap === 2) s += 22;
      else if (rec.evalInfo.totalGap === 3) s += 16;
      else s -= (rec.evalInfo.totalGap - 3) * 8;

      const tierDiff = Math.abs(rec.dish.tier - targetStretchTier);
      s -= tierDiff * 14;
      if (!rec.completed) s += 14;
      if (rec.dish.isLazy && avgLevel >= 1.5) s -= 10;
      if (totalPoints === 0 && !rec.dish.isLazy && rec.dish.tier === 1) s += 16;
      s += Math.random() * 26;
      return s;
    };

    let stretch = pickDiverseDishes(
      stretchRecords.map(r => ({ ...r, score: scoreStretch(r) })),
      REC_COUNT,
      usedIds,
      true
    );

    let stretchNote = `每項不足的技能至多只差 +1 階（共 ${stretchRecords.length} 道升階挑戰菜中精選 5 道），練穩即可實質拉高技能樹。`;

    if (stretch.length < REC_COUNT) {
      const needed = REC_COUNT - stretch.length;
      if (allMaxed) {
        const ultimatePool = records
          .filter(r => !usedIds.has(r.dish.id) && r.dish.tier === 6)
          .map(r => ({
            ...r,
            score: 100 + (!r.completed ? 20 : 0) + Math.random() * 30
          }));
        stretch = [...stretch, ...pickDiverseDishes(ultimatePool, needed, usedIds, false)];
        stretchNote = "你的 10 項技能已全數登頂大成！特別精選 5 道終極 Ultimate 殿堂料理作為巔峰試煉。";
      } else {
        const fallbackPool = records
          .filter(r => !usedIds.has(r.dish.id) && !r.evalInfo.unlocked)
          .map(r => ({
            ...r,
            score:
              100 -
              r.evalInfo.maxSingleGap * 25 -
              r.evalInfo.totalGap * 6 +
              Math.random() * 18
          }));
        stretch = [...stretch, ...pickDiverseDishes(fallbackPool, needed, usedIds, true)];
        stretchNote = "已優先納入所有 +1 階升階挑戰料理，並依缺口由小到大補足 5 道突破目標。";
      }
    }

    return {
      suitable,
      stretch,
      suitableNote,
      stretchNote,
      unlockedTotal: unlockedRecords.length,
      stretchTotal: stretchRecords.length
    };
  }

  function applySkillsToStore(newSkills) {
    const { store } = app;
    state.previousSkills = { ...store.state.skills };
    for (const s of app.SKILLS) {
      store.setSkillLevel(s.id, newSkills[s.id] || 0, true);
    }
    state.appliedToStore = true;
    if (typeof onSkillsChangeCallback === "function") {
      onSkillsChangeCallback(newSkills);
    }
  }

  function restorePreviousSkills() {
    if (!state.previousSkills) return;
    const { store } = app;
    for (const s of app.SKILLS) {
      store.setSkillLevel(s.id, state.previousSkills[s.id] || 0, true);
    }
    state.appliedToStore = false;
    if (typeof onSkillsChangeCallback === "function") {
      onSkillsChangeCallback(state.previousSkills);
    }
    render();
  }

  function startQuiz() {
    state.questions = generateRandomQuiz();
    state.answers = {};
    state.currentIndex = 0;
    state.phase = "taking";
    state.validationHint = "";
    state.skipNotice = "";
    render();
    scrollToQuiz();
  }

  function submitQuiz() {
    const unansweredIdx = state.questions.findIndex(
      q => !isQuestionSkipped(q, state.questions, state.answers) && state.answers[q.id] === undefined
    );
    if (unansweredIdx !== -1) {
      const progress = getQuizProgress();
      state.validationHint = `還有 ${progress.remainingCount} 題尚未作答，已為你跳至第 ${unansweredIdx + 1} 題。`;
      state.currentIndex = unansweredIdx;
      render();
      if (state.viewMode === "all") {
        const card = document.querySelector(`[data-quiz-index="${unansweredIdx}"]`);
        if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    const prevSnapshot = { ...app.store.state.skills };
    const progress = getQuizProgress();
    const evalResult = computeSkillLevels(state.questions, state.answers);
    applySkillsToStore(evalResult.skills);
    const recs = recommendDishes(evalResult.skills);

    state.result = {
      ...evalResult,
      beforeSkills: prevSnapshot,
      answeredCount: progress.answeredCount,
      skippedCount: progress.skippedCount,
      ...recs
    };
    state.phase = "result";
    state.validationHint = "";
    state.skipNotice = "";
    render();
    scrollToQuiz();
  }

  function rerollRecommendations() {
    if (!state.result) return;
    const recs = recommendDishes(state.result.skills);
    state.result = {
      ...state.result,
      ...recs
    };
    render();
  }

  function scrollToQuiz() {
    const host = document.getElementById("quizSection");
    if (host) {
      host.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function renderDishCardHtml(item, kind) {
    const { LEVELS, glossary, mongoryHelpers } = app;
    const { dish, evalInfo } = item;
    const escapeHtml = mongoryHelpers.escapeHtml;
    const isUltimate = dish.tier === 6;
    const tierBadge = isUltimate
      ? `<span class="lv-pill lv-6">終極 Ultimate</span>`
      : `<span class="lv-pill lv-${dish.tier}">${LEVELS[dish.tier]}階</span>`;

    let statusBadge = "";
    if (evalInfo.unlocked) {
      statusBadge = `<span class="status-tag status-ready">✓ 符合門檻</span>`;
    } else if (evalInfo.isStretch) {
      statusBadge = `<span class="status-tag status-stretch">升階 +${evalInfo.totalGap}</span>`;
    } else {
      statusBadge = `<span class="status-tag status-locked">缺口 +${evalInfo.totalGap}</span>`;
    }

    const assessedSkills = state.result ? state.result.skills : app.store.state.skills;
    const reqBadges = Object.entries(dish.reqs || {}).map(([sk, reqLv]) => {
      const userLv = assessedSkills[sk] || 0;
      const met = userLv >= reqLv;
      const needOne = !met && (reqLv - userLv === 1);
      const cls = `req-badge lv-${reqLv} ${met ? "met" : ""} ${needOne ? "need-one" : ""}`;
      return `<span class="${cls}">${sk} ${LEVELS[reqLv]}</span>`;
    }).join("");

    const analysisHtml = glossary
      ? glossary.annotateText(dish.analysis || "")
      : escapeHtml(dish.analysis || "");

    const tagBadges = (dish.tags || []).slice(0, 3).map(t =>
      `<span class="quiz-rec-tag">${escapeHtml(t)}</span>`
    ).join("");

    return `
      <article class="quiz-rec-card ${kind === "stretch" ? "is-stretch" : "is-suitable"} ${isUltimate ? "tier-ultimate" : ""}" data-rec-kind="${kind}" data-dish-id="${escapeHtml(dish.id)}">
        <div class="quiz-rec-top">
          <div class="quiz-rec-title-wrap">
            ${tierBadge}
            ${dish.isLazy ? `<span class="lazy-pill">懶人簡化</span>` : ""}
            <h4 class="quiz-rec-name">${escapeHtml(dish.name)}</h4>
          </div>
          ${statusBadge}
        </div>
        <p class="quiz-rec-analysis">${analysisHtml}</p>
        <div class="quiz-rec-tags">${tagBadges}</div>
        <div class="req-list">${reqBadges}</div>
        <div class="quiz-rec-foot">
          <a class="recipe-link-btn" href="${escapeHtml(dish.recipeUrl)}" target="_blank" rel="noopener noreferrer">
            參考食譜：${escapeHtml(dish.recipeSource || "外部食譜")} ↗
          </a>
        </div>
      </article>
    `;
  }

  function renderQuestionCard(q, idx) {
    const { QUIZ_BANDS, QUIZ_OPTIONS, glossary } = app;
    const bandInfo = QUIZ_BANDS[q.band] || { label: "實作檢核", tierHint: "" };
    const selectedScore = state.answers[q.id];
    const promptHtml = glossary ? glossary.annotateText(q.prompt) : q.prompt;

    return `
      <div class="quiz-q-card ${selectedScore !== undefined ? "is-answered" : ""}" data-quiz-index="${idx}" data-quiz-id="${q.id}" data-quiz-skill="${q.skill}" data-quiz-band="${q.band}">
        <div class="quiz-q-meta">
          <span class="quiz-q-num">第 ${idx + 1} / ${state.questions.length} 題</span>
          <span class="quiz-skill-pill">${q.skill}</span>
          <span class="quiz-band-pill band-${q.band}">${bandInfo.label}（${bandInfo.tierHint}）</span>
        </div>
        <div class="quiz-q-prompt">${promptHtml}</div>
        <div class="quiz-options" role="radiogroup" aria-label="第 ${idx + 1} 題作答選項">
          ${QUIZ_OPTIONS.map(opt => {
            const active = selectedScore === opt.score;
            return `
              <button type="button"
                class="quiz-opt-btn ${active ? "active" : ""}"
                data-quiz-action="answer"
                data-qid="${q.id}"
                data-qidx="${idx}"
                data-score="${opt.score}"
                aria-pressed="${active ? "true" : "false"}">
                <span class="quiz-opt-score">${opt.score}</span>
                <span class="quiz-opt-text">
                  <strong>${opt.label}</strong>
                  <small>${opt.desc}</small>
                </span>
              </button>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  function renderIdle() {
    const hasLast = !!state.result;
    return `
      <div class="quiz-launch-card" id="quizLaunchCard">
        <div class="quiz-launch-body">
          <div class="quiz-kicker">ADAPTIVE SELF-ASSESSMENT · 10～30 題分階適性自檢</div>
          <h2>分階隨機廚藝自檢問卷（最多 30 題）</h2>
          <p>
            不確定自己的 10 項技能分別落在哪一階？系統從 <strong>${(app.QUIZ_BANK || []).length} 道實戰廚房情境題庫</strong>中，
            依序從 <strong>基礎 → 進階 → 高階</strong> 隨機出題；若某技能在較低難度尚未達穩定（&lt; 2 分），
            系統會<strong>自動略過該技能後續的高階題</strong>，省時不卡關（約 10～30 題）。完成後即時換算 10 項技能等級，
            並推薦 <strong>5 款適合料理</strong> 與 <strong>5 款升階挑戰料理</strong>。
          </p>
        </div>
        <div class="quiz-launch-actions">
          <button type="button" class="btn btn-primary quiz-start-btn" data-quiz-action="start">
            開始分階自檢問卷 →
          </button>
          ${hasLast ? `<button type="button" class="btn" data-quiz-action="show-result">查看上次測驗結果與推薦料理</button>` : ""}
        </div>
      </div>
    `;
  }

  function renderTaking() {
    const progress = getQuizProgress();
    const pct = progress.activeTotal ? Math.round((progress.answeredCount / progress.activeTotal) * 100) : 0;
    const allDone = progress.allDone;

    // Ensure currentIndex points to a non-skipped question
    if (isQuestionSkipped(state.questions[state.currentIndex], state.questions, state.answers)) {
      const nextValid = findNextActiveIndex(state.currentIndex, 1);
      const prevValid = findNextActiveIndex(state.currentIndex, -1);
      state.currentIndex = nextValid !== -1 ? nextValid : Math.max(0, prevValid);
    }

    const prevActiveIdx = findNextActiveIndex(state.currentIndex - 1, -1);
    const nextActiveIdx = findNextActiveIndex(state.currentIndex + 1, 1);

    const navDots = state.questions.map((q, idx) => {
      const skipped = isQuestionSkipped(q, state.questions, state.answers);
      const answered = !skipped && state.answers[q.id] !== undefined;
      const isCur = !skipped && state.viewMode === "single" && idx === state.currentIndex;
      const bandShort = q.band === 1 ? "基礎" : (q.band === 2 ? "進階" : "高階");
      const titleText = skipped
        ? `第 ${idx + 1} 題（${q.skill}・${bandShort}：較低難度未達穩定，已自動略過）`
        : `第 ${idx + 1} 題（${q.skill}・${bandShort}）`;
      return `
        <button type="button"
          class="quiz-dot band-dot-${q.band} ${skipped ? "skipped" : ""} ${answered ? "answered" : ""} ${isCur ? "current" : ""}"
          data-quiz-action="jump"
          data-qidx="${idx}"
          ${skipped ? "disabled" : ""}
          title="${titleText}">
          ${idx + 1}
        </button>
      `;
    }).join("");

    const activeCardsHtml = state.questions
      .map((q, idx) => (isQuestionSkipped(q, state.questions, state.answers) ? "" : renderQuestionCard(q, idx)))
      .join("");

    const bodyHtml = state.viewMode === "single"
      ? renderQuestionCard(state.questions[state.currentIndex], state.currentIndex)
      : `<div class="quiz-all-list">${activeCardsHtml}</div>`;

    const skipBadgeHtml = progress.skippedCount > 0
      ? `<span class="quiz-skip-pill">已智慧略過 ${progress.skippedCount} 題高階題</span>`
      : "";

    return `
      <div class="quiz-panel" id="quizActivePanel">
        <div class="quiz-panel-head">
          <div>
            <div class="quiz-kicker">分階適性廚藝自檢問卷 · 基礎 → 進階 → 高階</div>
            <h3>
              已作答 ${progress.answeredCount} / ${progress.activeTotal} 題（${pct}%）
              ${skipBadgeHtml}
            </h3>
          </div>
          <div class="quiz-head-controls">
            <button type="button" class="btn btn-sm" data-quiz-action="toggle-view">
              ${state.viewMode === "single" ? `一覽需作答題目（${progress.activeTotal} 題）` : "切換單題專注模式"}
            </button>
            <button type="button" class="btn btn-sm" data-quiz-action="start">重新隨機抽題</button>
            <button type="button" class="btn btn-sm" data-quiz-action="close">暫時收合</button>
          </div>
        </div>

        <div class="quiz-progress-track" aria-hidden="true">
          <div class="quiz-progress-fill" style="width:${pct}%"></div>
        </div>

        <div class="quiz-dots-bar" aria-label="題號導覽">${navDots}</div>

        ${state.skipNotice ? `<div class="quiz-skip-notice" role="status">${state.skipNotice}</div>` : ""}
        ${state.validationHint ? `<div class="quiz-hint-alert" role="alert">${state.validationHint}</div>` : ""}

        ${bodyHtml}

        <div class="quiz-footer-bar">
          ${state.viewMode === "single" ? `
            <div class="quiz-step-nav">
              <button type="button" class="btn" data-quiz-action="prev" ${prevActiveIdx === -1 ? "disabled" : ""}>← 上一題</button>
              <button type="button" class="btn" data-quiz-action="next" ${nextActiveIdx === -1 ? "disabled" : ""}>下一題 →</button>
            </div>
          ` : `<div></div>`}
          <button type="button"
            class="btn ${allDone ? "btn-primary" : "btn-dark"} quiz-submit-btn"
            data-quiz-action="submit">
            ${allDone ? "完成問卷・查看技能診斷與 10 道推薦料理 →" : `提交問卷（尚餘 ${progress.remainingCount} 題）`}
          </button>
        </div>
      </div>
    `;
  }

  function renderResult() {
    const res = state.result;
    if (!res) return renderIdle();
    const { LEVELS } = app;
    const beforeSum = Object.values(res.beforeSkills || {}).reduce((a, b) => a + b, 0);
    const diff = res.totalPoints - beforeSum;
    const diffText = diff === 0 ? "與測驗前持平" : (diff > 0 ? `較測驗前 +${diff} 階` : `較測驗前 ${diff} 階`);

    const skillBadgesHtml = res.details.map(item => {
      const prevLv = (res.beforeSkills && res.beforeSkills[item.skillId]) || 0;
      const changed = prevLv !== item.level;
      return `
        <div class="quiz-skill-result-item" data-result-skill="${item.skillId}" data-result-lv="${item.level}">
          <div class="quiz-skill-result-head">
            <span class="quiz-skill-mini-icon">${item.icon}</span>
            <strong>${item.skillId}</strong>
            <span class="quiz-skill-raw">${item.rawSum}/9 分</span>
          </div>
          <div class="quiz-skill-result-lv">
            ${changed ? `<span class="quiz-prev-lv">${LEVELS[prevLv]} →</span>` : ""}
            <span class="lv-pill lv-${item.level}">${LEVELS[item.level]}</span>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="quiz-result-panel" id="quizResultPanel">
        <div class="quiz-result-head">
          <div>
            <div class="quiz-kicker">ASSESSMENT COMPLETE · 實際作答 ${res.answeredCount || 30} 題${res.skippedCount ? `（略過 ${res.skippedCount} 題高階題）` : ""}</div>
            <h2>你的廚藝技能診斷結果：總和 ${res.totalPoints} / 50 階</h2>
            <p>
              ${state.appliedToStore
                ? `已自動同步更新你的 10 項技能等級（${diffText}），料理菜單與首頁稱號進度已即時連動。`
                : `已還原回測驗前等級；你仍可參考本次診斷結果與推薦料理。`}
            </p>
          </div>
          <div class="quiz-result-actions">
            <button type="button" class="btn btn-primary btn-sm" data-quiz-action="reroll">換一批 5＋5 推薦</button>
            <button type="button" class="btn btn-sm" data-quiz-action="start">重新隨機抽 30 題</button>
            ${state.appliedToStore && state.previousSkills
              ? `<button type="button" class="btn btn-sm" data-quiz-action="undo">還原測驗前等級</button>`
              : (state.result ? `<button type="button" class="btn btn-sm" data-quiz-action="reapply">重新套用本次等級</button>` : "")}
            <button type="button" class="btn btn-sm" data-quiz-action="close">收合結果</button>
          </div>
        </div>

        <div class="quiz-skill-result-grid">${skillBadgesHtml}</div>

        <div class="quiz-rec-section" id="quizSuitableSection">
          <div class="quiz-rec-head">
            <div>
              <h3>推薦 5 款適合你的料理（目前程度可駕馭）</h3>
              <p>${res.suitableNote}</p>
            </div>
            <a class="btn btn-sm" href="./menu.html">前往菜單看全部可挑戰 →</a>
          </div>
          <div class="quiz-rec-grid">
            ${res.suitable.map(item => renderDishCardHtml(item, "suitable")).join("")}
          </div>
        </div>

        <div class="quiz-rec-section" id="quizStretchSection">
          <div class="quiz-rec-head">
            <div>
              <h3>推薦 5 款升階挑戰料理（下一階練功突破）</h3>
              <p>${res.stretchNote}</p>
            </div>
            <a class="btn btn-sm btn-dark" href="./menu.html?mode=stretch">前往菜單看全部升階挑戰 →</a>
          </div>
          <div class="quiz-rec-grid">
            ${res.stretch.map(item => renderDishCardHtml(item, "stretch")).join("")}
          </div>
        </div>
      </div>
    `;
  }

  function render() {
    const host = document.getElementById("quizSection");
    if (!host) return;

    if (state.phase === "taking") {
      host.innerHTML = renderTaking();
    } else if (state.phase === "result") {
      host.innerHTML = renderResult();
    } else {
      host.innerHTML = renderIdle();
    }
  }

  function bindEvents() {
    document.addEventListener("click", (e) => {
      // Ignore glossary popover clicks inside question prompts or dish analyses
      if (e.target.closest(".glossary-term")) return;

      const btn = e.target.closest("[data-quiz-action]");
      if (!btn) return;

      const action = btn.dataset.quizAction;
      if (action === "start") {
        startQuiz();
      } else if (action === "close") {
        state.phase = "idle";
        render();
      } else if (action === "show-result") {
        if (state.result) {
          state.phase = "result";
          render();
        }
      } else if (action === "toggle-view") {
        state.viewMode = state.viewMode === "single" ? "all" : "single";
        render();
      } else if (action === "answer") {
        const qid = btn.dataset.qid;
        const qidx = Number(btn.dataset.qidx);
        const score = Number(btn.dataset.score);
        const answeredQ = state.questions[qidx];
        state.answers[qid] = score;
        state.validationHint = "";

        if (answeredQ && answeredQ.band < 3 && score < PASS_THRESHOLD) {
          const skipText = answeredQ.band === 1 ? "進階與高階 2 題" : "高階 1 題";
          state.skipNotice = `「${answeredQ.skill}」尚未達穩定門檻（< 2 分），已自動為你略過其${skipText}。`;
        } else {
          state.skipNotice = "";
        }

        if (state.viewMode === "single") {
          const nextUnanswered = findNextUnansweredActiveIndex(qidx);
          if (nextUnanswered !== -1) {
            state.currentIndex = nextUnanswered;
          }
        }
        render();
      } else if (action === "prev") {
        const prevIdx = findNextActiveIndex(state.currentIndex - 1, -1);
        if (prevIdx !== -1) {
          state.currentIndex = prevIdx;
          render();
        }
      } else if (action === "next") {
        const nextIdx = findNextActiveIndex(state.currentIndex + 1, 1);
        if (nextIdx !== -1) {
          state.currentIndex = nextIdx;
          render();
        }
      } else if (action === "jump") {
        const qidx = Number(btn.dataset.qidx);
        if (
          Number.isFinite(qidx) &&
          qidx >= 0 &&
          qidx < state.questions.length &&
          !isQuestionSkipped(state.questions[qidx], state.questions, state.answers)
        ) {
          state.currentIndex = qidx;
          render();
          if (state.viewMode === "all") {
            const card = document.querySelector(`[data-quiz-index="${qidx}"]`);
            if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }
      } else if (action === "submit") {
        submitQuiz();
      } else if (action === "reroll") {
        rerollRecommendations();
      } else if (action === "undo") {
        restorePreviousSkills();
      } else if (action === "reapply") {
        if (state.result) {
          applySkillsToStore(state.result.skills);
          render();
        }
      }
    });
  }

  function init(options) {
    onSkillsChangeCallback = options && options.onSkillsChange;
    bindEvents();

    const params = new URLSearchParams(window.location.search);
    if (params.get("quiz") === "1") {
      startQuiz();
    } else {
      render();
    }
  }

  app.quiz = {
    QUIZ_LENGTH,
    REC_COUNT,
    PASS_THRESHOLD,
    state,
    init,
    render,
    startQuiz,
    submitQuiz,
    generateRandomQuiz,
    isQuestionSkipped,
    getQuizProgress,
    computeSkillLevels,
    recommendDishes
  };
})(window.CulinaryApp = window.CulinaryApp || {});
