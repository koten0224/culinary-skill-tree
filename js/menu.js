(function (app) {
  const PAGE_SIZE = 30;
  const SEARCH_DEBOUNCE_MS = 180;

  const MONGORY_PRESETS = {
    "sichuan-canton": {
      "dish.tags": { $in: ["川菜", "粵菜／閩菜"] },
      "dish.isLazy": { $ne: true },
      "dish.reqs.火候": { $gte: 3 }
    },
    "baking-craft": {
      "dish.tags": "烘焙甜點",
      "dish.reqs.塑形": { $gte: 3 }
    },
    "minimal-craft": {
      skillCount: { $lte: 3 },
      "dish.tier": { $gte: 2 },
      "dish.isLazy": { $ne: true }
    },
    "wok-duo": {
      "dish.reqs": { $hasAllSkills: ["火候", "煎炒"] },
      reqSum: { $gte: 8 }
    },
    "quick-stretch": {
      "evalInfo.isStretch": true,
      "evalInfo.totalGap": { $lte: 2 },
      "dish.tags": "快手熱炒"
    },
    "beginner-safe": {
      unfamiliarTermCount: 0,
      "dish.tier": { $lte: 2 }
    }
  };

  const filters = {
    status: "all",              // all | unlocked | stretch | locked | completed
    stretchRange: "all",        // all | mild (1..3) | step (4..7)
    tier: "all",
    skill: "all",
    tags: [],                   // multi-select tags
    tagMode: "and",             // and (交集) | or (聯集)
    excludeLazy: false,         // hide lazy/simplified variants
    hideUnfamiliarTerms: false, // only show dishes with 0 terms above current skill levels
    search: "",
    customQuery: null,          // user-supplied JSON query object (overrides UI filters when active)
    customQueryText: ""
  };

  let visibleLimit = PAGE_SIZE;
  let searchDebounceTimer = null;
  let activeUltimateDishId = null;
  let activeTraceDishId = null;
  let activeSavedViewId = null;
  let customQueryError = "";
  let shareFeedbackText = "";
  let lastActiveQuery = {};
  let lastActiveMatcher = null;

  // Cache per-dish evaluations & lowercase search haystacks per skill + completion signature
  let evalCacheKey = "";
  let evalCacheList = [];

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function getEvaluatedDishes() {
    const { store } = app;
    const allDishes = store.getAllDishes();
    const key = `${allDishes.length}:${JSON.stringify(store.state.skills)}:${JSON.stringify(store.state.completed)}`;
    if (key !== evalCacheKey) {
      evalCacheKey = key;
      evalCacheList = allDishes.map(dish => {
        const extra = (dish.tierLabel ? " " + dish.tierLabel : "") + " " + (dish.tags || []).join(" ");
        return {
          dish,
          evalInfo: store.evaluateDish(dish.reqs),
          glossaryInfo: app.glossary
            ? app.glossary.analyzeDishGlossary(dish, store.state.skills)
            : { terms: [], unfamiliarTerms: [], termCount: 0, unfamiliarCount: 0, maxLevel: 0 },
          completed: !!store.state.completed[dish.id],
          searchHay: (dish.name + extra + " " + dish.analysis + " " + Object.keys(dish.reqs).join(" ")).toLowerCase()
        };
      });
    }
    return evalCacheList;
  }

  /**
   * Compile UI filter state into a clean MongoDB-style JSON query for mongory-js.
   */
  function buildMenuQueryFromUI() {
    const clauses = [];

    if (filters.tier !== "all") {
      clauses.push({ "dish.tier": Number(filters.tier) });
    }
    if (filters.skill !== "all") {
      clauses.push({ [`dish.reqs.${filters.skill}`]: { $exists: true } });
    }
    if (filters.tags.length === 1) {
      clauses.push({ "dish.tags": filters.tags[0] });
    } else if (filters.tags.length > 1) {
      if (filters.tagMode === "and") {
        filters.tags.forEach(t => clauses.push({ "dish.tags": t }));
      } else {
        clauses.push({ "dish.tags": { $in: [...filters.tags] } });
      }
    }
    if (filters.excludeLazy) {
      clauses.push({ "dish.isLazy": { $ne: true } });
    }
    if (filters.hideUnfamiliarTerms) {
      clauses.push({ unfamiliarTermCount: 0 });
    }

    if (filters.status === "unlocked") {
      clauses.push({ "evalInfo.unlocked": true });
    } else if (filters.status === "stretch") {
      clauses.push({ "evalInfo.isStretch": true });
      if (filters.stretchRange === "mild") {
        clauses.push({ "evalInfo.totalGap": { $lte: 3 } });
      } else if (filters.stretchRange === "step") {
        clauses.push({ "evalInfo.totalGap": { $gte: 4 } });
      }
    } else if (filters.status === "locked") {
      clauses.push({ "evalInfo.unlocked": false });
    } else if (filters.status === "completed") {
      clauses.push({ completed: true });
    }

    const q = filters.search.trim().toLowerCase();
    if (q) {
      clauses.push({ searchHay: { $regex: escapeRegex(q), $options: "i" } });
    }

    if (clauses.length === 0) return {};
    if (clauses.length === 1) return clauses[0];

    // Flatten into a single readable object when keys don't collide; otherwise use $and
    const merged = {};
    let hasCollision = false;
    for (const c of clauses) {
      for (const k of Object.keys(c)) {
        if (Object.prototype.hasOwnProperty.call(merged, k)) {
          hasCollision = true;
          break;
        }
        merged[k] = c[k];
      }
      if (hasCollision) break;
    }
    return hasCollision ? { $and: clauses } : merged;
  }

  function resolveActiveMatcher() {
    const query = filters.customQuery !== null ? filters.customQuery : buildMenuQueryFromUI();
    const matcher = app.mongoryHelpers.compileSafe(query);
    lastActiveQuery = query;
    lastActiveMatcher = matcher;
    return { query, matcher };
  }

  function readQueryParams() {
    try {
      const params = new URLSearchParams(window.location.search);
      const qRaw = params.get("q");
      if (qRaw) {
        const parsed = JSON.parse(qRaw);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          app.mongoryHelpers.compileSafe(parsed);
          filters.customQuery = parsed;
          filters.customQueryText = JSON.stringify(parsed, null, 2);
          const panel = document.getElementById("mongoryPanel");
          if (panel) panel.open = true;
          return;
        }
      }
      const mode = params.get("mode");
      if (["all", "unlocked", "stretch", "locked", "completed"].includes(mode)) {
        filters.status = mode;
      }
    } catch {}
  }

  function renderSavedViewsBar() {
    const wrap = document.getElementById("savedViewsBar");
    if (!wrap) return;
    const { escapeHtml } = app.mongoryHelpers;
    const views = app.store.state.savedViews || [];

    wrap.innerHTML = `
      <div class="saved-view-input-row">
        <input id="savedViewNameInput" class="saved-view-input" type="text" placeholder="命名目前查詢（如：平日快手菜）…" maxlength="24" />
        <button type="button" class="btn btn-sm btn-dark" data-action="save-current-view">儲存為書籤</button>
      </div>
      <div class="chip-wrap">
        ${views.length === 0
          ? `<span class="tag-mode-hint">尚無已儲存的常用查詢書籤</span>`
          : views.map(v => `
              <span class="saved-view-pill ${activeSavedViewId === v.id ? "active" : ""}">
                <button type="button" class="saved-view-load" data-action="load-saved-view" data-view-id="${v.id}">${escapeHtml(v.name)}</button>
                <button type="button" class="saved-view-del" data-action="delete-saved-view" data-view-id="${v.id}" aria-label="刪除書籤">×</button>
              </span>
            `).join("")}
      </div>
    `;
  }

  function renderFilterChips() {
    const { SKILLS } = app;
    const evaluated = getEvaluatedDishes();
    let unlockedCount = 0;
    let stretchCount = 0;
    let lockedCount = 0;
    let completedCount = 0;
    const tierCounts = {};
    const tagCounts = {};

    evaluated.forEach(({ dish, evalInfo, completed }) => {
      if (evalInfo.unlocked) unlockedCount++;
      else lockedCount++;
      if (evalInfo.isStretch) stretchCount++;
      if (completed) completedCount++;
      tierCounts[dish.tier] = (tierCounts[dish.tier] || 0) + 1;
      (dish.tags || []).forEach(t => {
        tagCounts[t] = (tagCounts[t] || 0) + 1;
      });
    });

    const statusOptions = [
      { id: "all", label: `全部料理（${evaluated.length}）` },
      { id: "unlocked", label: `目前可挑戰（${unlockedCount}）` },
      { id: "stretch", label: `升階挑戰（${stretchCount}）`, extraClass: "chip-stretch" },
      { id: "locked", label: `尚未達標（${lockedCount}）` },
      { id: "completed", label: `已完成（${completedCount}）` }
    ];

    document.getElementById("statusChips").innerHTML = statusOptions.map(opt => `
      <button type="button"
        class="chip ${opt.extraClass || ""} ${filters.customQuery === null && filters.status === opt.id ? "active" : ""}"
        data-action="filter" data-key="status" data-val="${opt.id}">${opt.label}</button>
    `).join("");

    const tierOptions = [
      { id: "all", label: "全部階級" },
      { id: "1", label: `入門階（${tierCounts[1] || 0}）` },
      { id: "2", label: `初級階（${tierCounts[2] || 0}）` },
      { id: "3", label: `中級階（${tierCounts[3] || 0}）` },
      { id: "4", label: `高級階（${tierCounts[4] || 0}）` },
      { id: "5", label: `大成階（${tierCounts[5] || 0}）` },
      { id: "6", label: `終極 Ultimate（${tierCounts[6] || 0}）` }
    ];

    document.getElementById("tierChips").innerHTML = tierOptions.map(opt => `
      <button type="button"
        class="chip ${filters.customQuery === null && filters.tier === opt.id ? "active" : ""}"
        data-action="filter" data-key="tier" data-val="${opt.id}">${opt.label}</button>
    `).join("");

    const skillOptions = [{ id: "all", label: "全部技能" }, ...SKILLS.map(s => ({ id: s.id, label: s.id }))];
    document.getElementById("skillChips").innerHTML = skillOptions.map(opt => `
      <button type="button"
        class="chip ${filters.customQuery === null && filters.skill === opt.id ? "active" : ""}"
        data-action="filter" data-key="skill" data-val="${opt.id}">${opt.label}</button>
    `).join("");

    // Multi-tag mode, exclude-lazy & beginner-safe glossary controls
    const tagModeWrap = document.getElementById("tagModeControls");
    if (tagModeWrap) {
      tagModeWrap.innerHTML = `
        <span class="tag-mode-hint">支援多選標籤：</span>
        <button type="button"
          class="chip chip-sm ${filters.tagMode === "and" ? "active" : ""}"
          data-action="set-tag-mode" data-val="and">交集 AND</button>
        <button type="button"
          class="chip chip-sm ${filters.tagMode === "or" ? "active" : ""}"
          data-action="set-tag-mode" data-val="or">聯集 OR</button>
        <button type="button"
          class="chip chip-sm chip-exclude ${filters.excludeLazy ? "active" : ""}"
          data-action="toggle-exclude-lazy">${filters.excludeLazy ? "✓ 已隱藏懶人版" : "隱藏懶人版"}</button>
        <button type="button"
          class="chip chip-sm chip-beginner ${filters.hideUnfamiliarTerms ? "active" : ""}"
          data-action="toggle-beginner-safe"
          title="僅顯示所有出現術語皆符合你目前技能等級的料理">${filters.hideUnfamiliarTerms ? "✓ 僅看零陌生術語" : "只看零陌生術語"}</button>
      `;
    }

    const orderedTags = (app.DISH_TAGS || Object.keys(tagCounts)).filter(t => tagCounts[t]);
    const tagWrap = document.getElementById("tagChips");
    if (tagWrap) {
      const allActive = filters.customQuery === null && filters.tags.length === 0;
      tagWrap.innerHTML = `
        <button type="button"
          class="chip ${allActive ? "active" : ""}"
          data-action="filter" data-key="tag" data-val="all">全部標籤</button>
        ${orderedTags.map(t => {
          const active = filters.customQuery === null && filters.tags.includes(t);
          return `
            <button type="button"
              class="chip ${active ? "active" : ""}"
              data-action="filter" data-key="tag" data-val="${t}">${t}（${tagCounts[t]}）</button>
          `;
        }).join("")}
      `;
    }
  }

  function renderMongoryPanel(query, matcher) {
    const editor = document.getElementById("mongoryQueryInput");
    const explainEl = document.getElementById("mongoryExplainOutput");
    const badge = document.getElementById("mongoryModeBadge");
    const errEl = document.getElementById("mongoryQueryError");

    if (badge) {
      badge.textContent = filters.customQuery !== null ? "自訂 JSON 規則作用中" : "同步 UI 篩選";
      badge.classList.toggle("is-custom", filters.customQuery !== null);
    }
    if (editor && document.activeElement !== editor) {
      editor.value = filters.customQuery !== null
        ? filters.customQueryText
        : JSON.stringify(query, null, 2);
    }
    if (explainEl && matcher) {
      explainEl.textContent = matcher.explain();
    }
    if (errEl) {
      errEl.textContent = customQueryError;
      errEl.style.display = customQueryError ? "block" : "none";
    }
    const shareEl = document.getElementById("mongoryShareFeedback");
    if (shareEl) {
      shareEl.textContent = shareFeedbackText;
      shareEl.style.display = shareFeedbackText ? "block" : "none";
    }
  }

  function renderStretchBanner() {
    const el = document.getElementById("stretchBannerWrap");
    if (!el) return;

    if (filters.customQuery !== null || filters.status !== "stretch") {
      el.innerHTML = "";
      return;
    }

    const totalPts = app.store.getTotalSkillPoints();
    const rangeOpts = [
      { id: "all", label: "全部升階（單項最多高 1 階）" },
      { id: "mild", label: "微升階（技能總和差 +1～3 階）" },
      { id: "step", label: "完整跳階（技能總和差 +4 階以上）" }
    ];

    el.innerHTML = `
      <div class="stretch-banner">
        <div style="margin-bottom:10px;">
          <strong>升階挑戰模式</strong>（目前總技能：${totalPts} / 50 階）——
          系統自動挑出「尚未達標、但每項不足技能都只比目前高 1 階」的料理，並依<strong>技能總和差值由小到大</strong>排序，橘框標示需要再練 +1 階的技能。
        </div>
        <div class="chip-wrap">
          ${rangeOpts.map(opt => `
            <button type="button"
              class="chip chip-stretch ${filters.stretchRange === opt.id ? "active" : ""}"
              data-action="filter" data-key="stretchRange" data-val="${opt.id}">${opt.label}</button>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderDishCard(dish, evalInfo, glossaryInfo) {
    const { LEVELS, store } = app;
    const done = !!store.state.completed[dish.id];
    const isUltimate = dish.tier === 6;

    let statusBadgeHtml = "";
    if (evalInfo.unlocked) {
      statusBadgeHtml = `<span class="status-tag status-ready">可挑戰</span>`;
    } else if (evalInfo.isStretch) {
      statusBadgeHtml = `<span class="status-tag status-stretch">升階挑戰・差 +${evalInfo.totalGap} 階</span>`;
    } else {
      statusBadgeHtml = `<span class="status-tag status-locked">待修煉・差 +${evalInfo.totalGap} 階</span>`;
    }

    const unfamiliarTerms = (glossaryInfo && glossaryInfo.unfamiliarTerms) || [];
    const glossaryAlertHtml = unfamiliarTerms.length > 0
      ? `
        <div class="dish-glossary-alert" data-unfamiliar-count="${unfamiliarTerms.length}">
          <span class="glossary-alert-label">⚠ 含 ${unfamiliarTerms.length} 個超階術語（點擊先懂再做）：</span>
          <span class="glossary-alert-terms">
            ${unfamiliarTerms.map(t => `
              <button type="button" class="glossary-term is-unfamiliar glossary-chip-sm" data-glossary-term="${t.term}">
                ${t.term}<em>${t.skill}·${LEVELS[t.level] || `Lv.${t.level}`}</em>
              </button>
            `).join("")}
          </span>
        </div>
      `
      : "";

    return `
      <article class="dish-card ${isUltimate ? "tier-ultimate" : ""} ${evalInfo.unlocked ? "unlocked" : ""} ${evalInfo.isStretch ? "stretch-card" : ""} ${done ? "completed" : ""}">
        <div>
          <div class="dish-top">
            <div class="dish-title-wrap">
              <span class="dish-num">#${String(dish.num).padStart(2, "0")}</span>
              <h4 class="dish-name">${dish.name}</h4>
              ${isUltimate ? `<span class="lv-pill lv-6">終極 Ultimate</span>` : ""}
              ${dish.isLazy ? (() => {
                const parentTierLabel = dish.parentName ? (dish.parentName.match(/（([^）]+)）/)?.[1] || "") : "";
                const label = parentTierLabel ? `懶人簡化・原${parentTierLabel}降級` : "懶人簡化版";
                const tip = dish.parentName ? `簡化降級自：${dish.parentName}` : "懶人／簡化做法（已依簡化工序降級）";
                return `<span class="lazy-pill" title="${tip}">${label}</span>`;
              })() : ""}
            </div>
            <div class="dish-actions">
              ${isUltimate ? `<button type="button" class="btn btn-sm" data-action="open-ultimate" data-dish="${dish.id}">查看三階段工序詳解</button>` : ""}
              <button type="button" class="btn btn-sm btn-trace" data-action="open-trace" data-dish="${dish.id}" title="檢視這道料理的技能門檻與篩選條件命中明細">診斷</button>
              ${statusBadgeHtml}
              <button type="button" class="check-btn ${done ? "done" : ""}"
                data-action="toggle-complete" data-dish="${dish.id}">
                ${done ? (isUltimate ? "✓ 已登巔峰" : "✓ 已完成") : "標記完成"}
              </button>
            </div>
          </div>
          <p class="dish-analysis">${app.glossary ? app.glossary.annotateText(dish.analysis) : dish.analysis}</p>
          ${glossaryAlertHtml}
          <div class="tag-row">
            <div class="dish-tags">
              ${(dish.tags || []).map(tag => `
                <button type="button"
                  class="tag-badge ${filters.tags.includes(tag) ? "active" : ""}"
                  data-action="toggle-tag"
                  data-tag="${tag}">#${tag}</button>
              `).join("")}
            </div>
            ${dish.recipeUrl ? `
              <a class="recipe-link-btn"
                href="${dish.recipeUrl}"
                target="_blank"
                rel="noopener noreferrer"
                title="${dish.recipeTitle || dish.name}（${dish.recipeSource || "參考食譜"}）">
                參考食譜（${dish.recipeSource || "查看"}）↗
              </a>
            ` : ""}
          </div>
        </div>

        <div>
          <div class="dish-meta-bar" style="margin-bottom:6px;">
            <span>需求技能總和：<strong>${evalInfo.reqSum} 階</strong>（你目前對應：${evalInfo.currentSumOnDish} 階）</span>
            ${evalInfo.missingSkills.length > 0
              ? `<span>待補強：${evalInfo.missingSkills.map(m => `${m.skill}+${m.gap}`).join("、")}</span>`
              : `<span style="color:#216e3f;font-weight:700;">全部技能已達標</span>`}
          </div>
          <div class="req-list">
            ${Object.entries(dish.reqs).map(([skill, lv]) => {
              const userLv = store.state.skills[skill] || 0;
              const met = userLv >= lv;
              const needOne = !met && (lv - userLv === 1);
              return `<span class="req-badge lv-${lv} ${met ? "met" : ""} ${needOne ? "need-one" : ""}">${skill}：${LEVELS[lv]}</span>`;
            }).join("")}
          </div>
        </div>
      </article>
    `;
  }

  function renderPaginationBar(shownCount, totalCount) {
    if (shownCount >= totalCount) return "";
    const remaining = totalCount - shownCount;
    const nextBatch = Math.min(PAGE_SIZE, remaining);
    return `
      <div class="pagination-bar" data-shown="${shownCount}" data-total="${totalCount}">
        <span class="pagination-info">目前顯示 <strong>${shownCount}</strong> / <strong>${totalCount}</strong> 道（尚餘 ${remaining} 道）</span>
        <div class="pagination-actions">
          <button type="button" class="btn btn-dark" data-action="load-more">載入更多（+${nextBatch} 道）</button>
          <button type="button" class="btn" data-action="show-all">顯示全部 ${totalCount} 道</button>
        </div>
      </div>
    `;
  }

  function renderMilestones() {
    const { TIER_META, LEVELS, store } = app;
    const container = document.getElementById("milestonesContainer");
    const evaluated = getEvaluatedDishes();
    const { query, matcher } = resolveActiveMatcher();
    renderMongoryPanel(query, matcher);

    const isStretchFlat = (filters.customQuery === null && filters.status === "stretch")
      || (filters.customQuery !== null && filters.customQuery["evalInfo.isStretch"] === true);

    // Use mongory-js native `count()` & `filterLimit()` for early-stop pagination in grouped mode!
    let totalMatches = 0;
    let visibleItems = [];
    let allMatchedForStretch = null;

    if (isStretchFlat) {
      allMatchedForStretch = evaluated
        .filter(rec => matcher.match(rec))
        .sort((a, b) => a.evalInfo.totalGap - b.evalInfo.totalGap || a.dish.tier - b.dish.tier || a.dish.num - b.dish.num);
      totalMatches = allMatchedForStretch.length;
      visibleItems = visibleLimit === Infinity ? allMatchedForStretch : allMatchedForStretch.slice(0, visibleLimit);
    } else {
      totalMatches = matcher.count(evaluated);
      visibleItems = visibleLimit === Infinity
        ? evaluated.filter(rec => matcher.match(rec))
        : matcher.filterLimit(evaluated, visibleLimit);
    }

    if (totalMatches === 0) {
      let emptyMsg = "找不到符合目前篩選條件的料理，請嘗試放寬條件或清除搜尋／自訂規則。";
      if (filters.customQuery === null && filters.status === "stretch" && store.getTotalSkillPoints() === 50) {
        emptyMsg = `你已達成全技能大成，全部 ${evaluated.length} 道料理（含 ${(app.ULTIMATE_DISHES || []).length} 道終極 Ultimate 殿堂料理）皆已達標可挑戰！`;
      } else if (filters.customQuery === null && filters.status === "unlocked" && store.getTotalSkillPoints() === 0) {
        emptyMsg = "目前尚未設定任何技能等級，請先前往「技能程度檢定」頁設定程度，或切換到「升階挑戰」查看入門料理！";
      }
      container.innerHTML = `<div class="empty-state">${emptyMsg}</div>`;
      return;
    }

    const paginationHtml = renderPaginationBar(visibleItems.length, totalMatches);
    const summaryBarHtml = `
      <div class="results-summary-bar" data-total-matches="${totalMatches}" data-shown-count="${visibleItems.length}">
        <span>篩選結果：共 <strong>${totalMatches}</strong> 道料理（目前顯示 ${visibleItems.length} 道）${filters.customQuery !== null ? " · <strong>自訂查詢規則</strong>" : ""}</span>
        ${visibleItems.length < totalMatches
          ? `<button type="button" class="btn btn-sm" data-action="show-all">一次展開全部 ${totalMatches} 道</button>`
          : ""}
      </div>
    `;

    if (isStretchFlat) {
      container.innerHTML = `
        ${summaryBarHtml}
        <div class="tier-block">
          <div class="tier-banner" style="background:#fff6e8;border-color:#ebb781;">
            <div>
              <h3>升階挑戰推薦菜單（依技能總和差值由小到大）</h3>
              <p>以下料理皆略高於你目前的技能總和，每項尚缺技能最多只需再進步 1 階即可達成。</p>
            </div>
            <div class="tier-count">顯示 ${visibleItems.length} / ${totalMatches} 道推薦</div>
          </div>
          <div class="dish-grid">
            ${visibleItems.map(({ dish, evalInfo, glossaryInfo }) => renderDishCard(dish, evalInfo, glossaryInfo)).join("")}
          </div>
        </div>
        ${paginationHtml}
      `;
      return;
    }

    const tiersToShow = [1, 2, 3, 4, 5, 6].filter(t => visibleItems.some(item => item.dish.tier === t));

    container.innerHTML = summaryBarHtml + tiersToShow.map(tier => {
      const list = visibleItems.filter(item => item.dish.tier === tier);
      const tierTotal = visibleLimit === Infinity
        ? list.length
        : matcher.count(evaluated.filter(item => item.dish.tier === tier));
      const meta = TIER_META[tier];
      const badgeLabel = meta.badge || LEVELS[tier];
      const doneInShown = list.filter(item => store.state.completed[item.dish.id]).length;
      const countText = list.length < tierTotal
        ? `顯示 ${list.length} / ${tierTotal} 道`
        : `共 ${tierTotal} 道 · 已完成 ${doneInShown} 道`;

      return `
        <div class="tier-block">
          <div class="tier-banner tier-${tier}">
            <div>
              <h3>
                <span class="lv-pill lv-${tier}">${badgeLabel}</span>
                ${meta.name}
              </h3>
              <p>${meta.goal}</p>
            </div>
            <div class="tier-count">${countText}</div>
          </div>
          <div class="dish-grid">
            ${list.map(({ dish, evalInfo, glossaryInfo }) => renderDishCard(dish, evalInfo, glossaryInfo)).join("")}
          </div>
        </div>
      `;
    }).join("") + paginationHtml;
  }

  function renderTraceModal() {
    const backdrop = document.getElementById("traceModal");
    if (!backdrop) return;

    if (!activeTraceDishId) {
      backdrop.classList.remove("open");
      backdrop.setAttribute("aria-hidden", "true");
      return;
    }

    const rec = getEvaluatedDishes().find(item => item.dish.id === activeTraceDishId);
    if (!rec) {
      activeTraceDishId = null;
      backdrop.classList.remove("open");
      backdrop.setAttribute("aria-hidden", "true");
      return;
    }

    const { escapeHtml, compileSafe, buildDishUnlockRule, renderTraceNodeHtml } = app.mongoryHelpers;
    const unlockRule = buildDishUnlockRule(rec.dish.reqs);
    const unlockMatcher = compileSafe(unlockRule);
    const unlockTrace = unlockMatcher.traceTree(app.store.state.skills);

    const activeMatcher = lastActiveMatcher || resolveActiveMatcher().matcher;
    const filterTrace = activeMatcher.traceTree(rec);

    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");

    document.getElementById("traceModalBody").innerHTML = `
      <div class="modal-head">
        <div>
          <div style="margin-bottom:6px;">
            <span class="m-mode-badge is-custom">條件診斷明細</span>
          </div>
          <h3 class="serif" style="font-size:24px;">${escapeHtml(rec.dish.name)}</h3>
          <p style="font-size:13.5px;color:var(--ink-muted);margin-top:4px;">
            逐項檢視這道料理的技能門檻判定與目前篩選條件的命中過程。
          </p>
        </div>
        <button type="button" class="modal-close" data-action="close-trace" aria-label="關閉">×</button>
      </div>

      <div class="trace-section">
        <div class="trace-section-head">
          <h4>1. 技能門檻判定明細</h4>
          <span class="status-tag ${unlockTrace.matched ? "status-ready" : "status-locked"}">
            ${unlockTrace.matched ? "PASS · 已達標可挑戰" : "FAIL · 尚有不足技能"}
          </span>
        </div>
        <pre class="m-code-block">${escapeHtml(JSON.stringify(unlockRule, null, 2))}</pre>
        <div class="m-trace-wrap">${renderTraceNodeHtml(unlockTrace.tree, 0)}</div>
      </div>

      <div class="trace-section">
        <div class="trace-section-head">
          <h4>2. 目前篩選條件命中明細</h4>
          <span class="status-tag ${filterTrace.matched ? "status-ready" : "status-locked"}">
            ${filterTrace.matched ? "PASS · 命中目前條件" : "FAIL · 未命中"}
          </span>
        </div>
        <pre class="m-code-block">${escapeHtml(JSON.stringify(lastActiveQuery, null, 2))}</pre>
        <div class="m-trace-wrap">${renderTraceNodeHtml(filterTrace.tree, 0)}</div>
      </div>
    `;
  }

  function renderUltimateModal() {
    const backdrop = document.getElementById("ultimateModal");
    if (!backdrop) return;

    const d = activeUltimateDishId
      ? (app.ULTIMATE_DISHES || []).find(item => item.id === activeUltimateDishId)
      : null;

    if (!d) {
      backdrop.classList.remove("open");
      backdrop.setAttribute("aria-hidden", "true");
      return;
    }

    const { LEVELS, store } = app;
    const evalInfo = store.evaluateDish(d.reqs);
    const done = !!store.state.completed[d.id];

    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");

    document.getElementById("ultimateModalBody").innerHTML = `
      <div class="modal-head">
        <div>
          <div style="margin-bottom:6px;">
            <span class="lv-pill lv-6" style="margin-right:8px;">${d.tierLabel}</span>
            <span style="font-size:12px;font-weight:700;color:var(--gold);letter-spacing:0.1em;">${d.kicker}</span>
          </div>
          <h3 class="serif" style="font-size:28px;">${d.name}</h3>
          <p style="font-size:14px;color:var(--ink-muted);margin-top:4px;">${d.quote}</p>
        </div>
        <button type="button" class="modal-close" data-action="close-ultimate" aria-label="關閉">×</button>
      </div>

      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:16px;">
        <span class="status-tag ${evalInfo.unlocked ? "status-ready" : (evalInfo.isStretch ? "status-stretch" : "status-locked")}">
          ${evalInfo.unlocked ? "已達宗師門檻・可挑戰" : (evalInfo.isStretch ? `升階挑戰・差 +${evalInfo.totalGap} 階` : `尚未達標・差 +${evalInfo.totalGap} 階`)}
        </span>
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
          ${d.recipeUrl ? `
            <a class="recipe-link-btn" href="${d.recipeUrl}" target="_blank" rel="noopener noreferrer">
              參考食譜／工藝條目（${d.recipeSource || "查看"}）↗
            </a>
          ` : ""}
          <button type="button" class="check-btn ${done ? "done" : ""}" data-action="toggle-complete" data-dish="${d.id}">
            ${done ? "✓ 已登巔峰" : "標記完成"}
          </button>
        </div>
      </div>

      <div class="finale-stages">
        ${d.stages.map(st => `
          <div class="stage-box">
            <div class="stage-num">${st.num}</div>
            <h4>${st.title}</h4>
            <ul>
              ${st.points.map(p => `<li>${app.glossary ? app.glossary.annotateText(p) : p}</li>`).join("")}
            </ul>
          </div>
        `).join("")}
      </div>

      <div class="finale-table-wrap">
        <table class="finale-table">
          <thead>
            <tr>
              <th style="width:110px;">核心技能</th>
              <th style="width:130px;">要求等級</th>
              <th style="width:110px;">目前狀態</th>
              <th>對應食譜核心依據</th>
            </tr>
          </thead>
          <tbody>
            ${d.reqDetails.map(row => {
              const isNA = row.level === 0;
              const userLv = store.state.skills[row.skill] || 0;
              const met = isNA ? true : userLv >= row.level;
              const badge = isNA
                ? `<span class="na-pill">不適用</span>`
                : `<span class="lv-pill lv-${row.level}">${LEVELS[row.level]}${row.note ? `（${row.note}）` : ""}</span>`;
              const statusHtml = isNA
                ? `<span style="color:var(--ink-light);font-size:12px;">—</span>`
                : (met
                    ? `<span style="color:#216e3f;font-weight:700;font-size:12px;">✓ 已達標</span>`
                    : `<span style="color:#a44a2a;font-weight:600;font-size:12px;">目前：${LEVELS[userLv]}</span>`);
              return `
                <tr>
                  <td><strong>${row.skill}</strong></td>
                  <td>${badge}</td>
                  <td>${statusHtml}</td>
                  <td style="color:var(--ink-muted);">${app.glossary ? app.glossary.annotateText(row.desc) : row.desc}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderAll() {
    app.common.renderTopNav("menu");
    const allDishes = app.store.getAllDishes();
    const lazyCount = allDishes.filter(d => d.isLazy).length;
    const ultimateCount = allDishes.filter(d => d.tier === 6).length;
    const menuHeading = document.getElementById("menuHeading");
    if (menuHeading) menuHeading.textContent = `六階里程碑料理菜單（${allDishes.length} 道）`;
    const menuFooter = document.getElementById("menuFooter");
    if (menuFooter) {
      menuFooter.textContent = `廚藝技能樹與六階里程碑料理圖鑑 · 六階共 ${allDishes.length} 道里程碑料理（含 ${lazyCount} 道懶人簡化版與 ${ultimateCount} 道終極 Ultimate 料理，皆附參考食譜連結）。`;
    }
    app.common.renderHeroStats("heroStats");
    app.common.renderSkillSummaryStrip("menuSkillSummary", "./assessment.html", "修改技能等級 →");
    renderFilterChips();
    renderSavedViewsBar();
    renderStretchBanner();
    renderMilestones();
    renderUltimateModal();
    renderTraceModal();
  }

  function clearCustomMode() {
    filters.customQuery = null;
    filters.customQueryText = "";
    activeSavedViewId = null;
    customQueryError = "";
    shareFeedbackText = "";
  }

  function toggleTagInFilters(tag) {
    clearCustomMode();
    if (tag === "all") {
      filters.tags = [];
    } else if (filters.tags.includes(tag)) {
      filters.tags = filters.tags.filter(t => t !== tag);
    } else {
      filters.tags = [...filters.tags, tag];
    }
    visibleLimit = PAGE_SIZE;
    renderFilterChips();
    renderStretchBanner();
    renderMilestones();
  }

  function applyCustomQueryText(rawText) {
    try {
      const parsed = JSON.parse(rawText);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("查詢必須是 JSON 物件（例如 {\"dish.tier\": 3}）。");
      }
      // Validate compilation with Mongory safety limits before activating
      app.mongoryHelpers.compileSafe(parsed);
      filters.customQuery = parsed;
      filters.customQueryText = JSON.stringify(parsed, null, 2);
      customQueryError = "";
      visibleLimit = PAGE_SIZE;
      renderFilterChips();
      renderStretchBanner();
      renderMilestones();
    } catch (err) {
      customQueryError = `規則語法或編譯錯誤：${err.message}`;
      const errEl = document.getElementById("mongoryQueryError");
      if (errEl) {
        errEl.textContent = customQueryError;
        errEl.style.display = "block";
      }
    }
  }

  function bindEvents() {
    const { store } = app;

    document.addEventListener("click", (e) => {
      const target = e.target.closest("[data-action]");
      if (!target) {
        if (e.target.id === "ultimateModal") {
          activeUltimateDishId = null;
          renderUltimateModal();
        } else if (e.target.id === "traceModal") {
          activeTraceDishId = null;
          renderTraceModal();
        }
        return;
      }

      const action = target.dataset.action;

      if (action === "filter") {
        const key = target.dataset.key;
        const val = target.dataset.val;
        if (key === "tag") {
          toggleTagInFilters(val);
          return;
        }
        clearCustomMode();
        filters[key] = val;
        if (key === "status" && val !== "stretch") {
          filters.stretchRange = "all";
        }
        visibleLimit = PAGE_SIZE;
        renderFilterChips();
        renderStretchBanner();
        renderMilestones();
      } else if (action === "set-tag-mode") {
        clearCustomMode();
        filters.tagMode = target.dataset.val === "or" ? "or" : "and";
        visibleLimit = PAGE_SIZE;
        renderFilterChips();
        renderMilestones();
      } else if (action === "toggle-exclude-lazy") {
        clearCustomMode();
        filters.excludeLazy = !filters.excludeLazy;
        if (filters.excludeLazy) {
          filters.tags = filters.tags.filter(t => t !== "懶人簡化");
        }
        visibleLimit = PAGE_SIZE;
        renderFilterChips();
        renderMilestones();
      } else if (action === "toggle-beginner-safe") {
        clearCustomMode();
        filters.hideUnfamiliarTerms = !filters.hideUnfamiliarTerms;
        visibleLimit = PAGE_SIZE;
        renderFilterChips();
        renderMilestones();
      } else if (action === "toggle-tag") {
        toggleTagInFilters(target.dataset.tag);
      } else if (action === "apply-custom-query") {
        const editor = document.getElementById("mongoryQueryInput");
        if (editor) applyCustomQueryText(editor.value);
      } else if (action === "clear-custom-query") {
        clearCustomMode();
        visibleLimit = PAGE_SIZE;
        renderFilterChips();
        renderSavedViewsBar();
        renderStretchBanner();
        renderMilestones();
      } else if (action === "copy-share-url") {
        const shareUrl = `${window.location.href.split("?")[0]}?q=${encodeURIComponent(JSON.stringify(lastActiveQuery))}`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).catch(() => {});
        }
        shareFeedbackText = `✓ 分享連結已產生：${shareUrl}`;
        const shareEl = document.getElementById("mongoryShareFeedback");
        if (shareEl) {
          shareEl.textContent = shareFeedbackText;
          shareEl.style.display = "block";
        }
      } else if (action === "save-current-view") {
        const inp = document.getElementById("savedViewNameInput");
        const name = inp ? inp.value.trim() : "";
        const label = name || `自訂查詢 #${(store.state.savedViews || []).length + 1}`;
        const created = store.addSavedView(label, JSON.parse(JSON.stringify(lastActiveQuery)));
        if (created) {
          activeSavedViewId = created.id;
          renderSavedViewsBar();
        }
      } else if (action === "load-saved-view") {
        const vid = target.dataset.viewId;
        const found = (store.state.savedViews || []).find(v => v.id === vid);
        if (found) {
          activeSavedViewId = found.id;
          const text = JSON.stringify(found.query, null, 2);
          const editor = document.getElementById("mongoryQueryInput");
          if (editor) editor.value = text;
          applyCustomQueryText(text);
          renderSavedViewsBar();
        }
      } else if (action === "delete-saved-view") {
        const vid = target.dataset.viewId;
        store.removeSavedView(vid);
        if (activeSavedViewId === vid) activeSavedViewId = null;
        renderSavedViewsBar();
      } else if (action === "mongory-preset") {
        const preset = MONGORY_PRESETS[target.dataset.preset];
        if (preset) {
          activeSavedViewId = null;
          const text = JSON.stringify(preset, null, 2);
          const editor = document.getElementById("mongoryQueryInput");
          if (editor) editor.value = text;
          applyCustomQueryText(text);
          renderSavedViewsBar();
        }
      } else if (action === "load-more") {
        visibleLimit += PAGE_SIZE;
        renderMilestones();
      } else if (action === "show-all") {
        visibleLimit = Infinity;
        renderMilestones();
      } else if (action === "toggle-complete") {
        store.toggleComplete(target.dataset.dish);
        renderAll();
      } else if (action === "open-ultimate") {
        activeUltimateDishId = target.dataset.dish || (app.ULTIMATE_DISHES && app.ULTIMATE_DISHES[0].id);
        renderUltimateModal();
      } else if (action === "close-ultimate") {
        activeUltimateDishId = null;
        renderUltimateModal();
      } else if (action === "open-trace") {
        activeTraceDishId = target.dataset.dish;
        renderTraceModal();
      } else if (action === "close-trace") {
        activeTraceDishId = null;
        renderTraceModal();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (activeTraceDishId) {
          activeTraceDishId = null;
          renderTraceModal();
        } else if (activeUltimateDishId) {
          activeUltimateDishId = null;
          renderUltimateModal();
        }
      }
    });

    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
      const applySearch = (val) => {
        clearCustomMode();
        filters.search = val;
        visibleLimit = PAGE_SIZE;
        renderFilterChips();
        renderMilestones();
      };
      searchInput.addEventListener("input", (e) => {
        const val = e.target.value;
        clearTimeout(searchDebounceTimer);
        searchDebounceTimer = setTimeout(() => applySearch(val), SEARCH_DEBOUNCE_MS);
      });
      searchInput.addEventListener("search", (e) => {
        clearTimeout(searchDebounceTimer);
        applySearch(e.target.value);
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    readQueryParams();
    bindEvents();
    renderAll();
  });
})(window.CulinaryApp = window.CulinaryApp || {});
