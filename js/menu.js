(function (app) {
  const PAGE_SIZE = 30;
  const SEARCH_DEBOUNCE_MS = 180;

  const filters = {
    status: "all",       // all | unlocked | stretch | locked | completed
    stretchRange: "all", // all | mild (1..3) | step (4..7)
    tier: "all",
    skill: "all",
    tag: "all",
    search: ""
  };

  let visibleLimit = PAGE_SIZE;
  let searchDebounceTimer = null;
  let activeUltimateDishId = null;

  // Cache per-dish evaluations & lowercase search haystacks per skill signature
  let evalCacheKey = "";
  let evalCacheList = [];

  function getEvaluatedDishes() {
    const { store } = app;
    const allDishes = store.getAllDishes();
    const key = `${allDishes.length}:${JSON.stringify(store.state.skills)}`;
    if (key !== evalCacheKey) {
      evalCacheKey = key;
      evalCacheList = allDishes.map(dish => {
        const extra = (dish.tierLabel ? " " + dish.tierLabel : "") + " " + (dish.tags || []).join(" ");
        return {
          dish,
          evalInfo: store.evaluateDish(dish.reqs),
          searchHay: (dish.name + extra + " " + dish.analysis + " " + Object.keys(dish.reqs).join(" ")).toLowerCase()
        };
      });
    }
    return evalCacheList;
  }

  function readQueryParams() {
    try {
      const params = new URLSearchParams(window.location.search);
      const mode = params.get("mode");
      if (["all", "unlocked", "stretch", "locked", "completed"].includes(mode)) {
        filters.status = mode;
      }
    } catch {}
  }

  function renderFilterChips() {
    const { SKILLS, store } = app;
    const evaluated = getEvaluatedDishes();
    let unlockedCount = 0;
    let stretchCount = 0;
    let lockedCount = 0;
    let completedCount = 0;
    const tierCounts = {};
    const tagCounts = {};

    evaluated.forEach(({ dish, evalInfo }) => {
      if (evalInfo.unlocked) unlockedCount++;
      else lockedCount++;
      if (evalInfo.isStretch) stretchCount++;
      if (store.state.completed[dish.id]) completedCount++;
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
        class="chip ${opt.extraClass || ""} ${filters.status === opt.id ? "active" : ""}"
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
        class="chip ${filters.tier === opt.id ? "active" : ""}"
        data-action="filter" data-key="tier" data-val="${opt.id}">${opt.label}</button>
    `).join("");

    const skillOptions = [{ id: "all", label: "全部技能" }, ...SKILLS.map(s => ({ id: s.id, label: s.id }))];
    document.getElementById("skillChips").innerHTML = skillOptions.map(opt => `
      <button type="button"
        class="chip ${filters.skill === opt.id ? "active" : ""}"
        data-action="filter" data-key="skill" data-val="${opt.id}">${opt.label}</button>
    `).join("");

    const orderedTags = (app.DISH_TAGS || Object.keys(tagCounts)).filter(t => tagCounts[t]);
    const tagOptions = [
      { id: "all", label: "全部標籤" },
      ...orderedTags.map(t => ({ id: t, label: `${t}（${tagCounts[t]}）` }))
    ];
    const tagWrap = document.getElementById("tagChips");
    if (tagWrap) {
      tagWrap.innerHTML = tagOptions.map(opt => `
        <button type="button"
          class="chip ${filters.tag === opt.id ? "active" : ""}"
          data-action="filter" data-key="tag" data-val="${opt.id}">${opt.label}</button>
      `).join("");
    }
  }

  function renderStretchBanner() {
    const el = document.getElementById("stretchBannerWrap");
    if (!el) return;

    if (filters.status !== "stretch") {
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

  function renderDishCard(dish, evalInfo) {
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
              ${statusBadgeHtml}
              <button type="button" class="check-btn ${done ? "done" : ""}"
                data-action="toggle-complete" data-dish="${dish.id}">
                ${done ? (isUltimate ? "✓ 已登巔峰" : "✓ 已完成") : "標記完成"}
              </button>
            </div>
          </div>
          <p class="dish-analysis">${dish.analysis}</p>
          <div class="tag-row">
            <div class="dish-tags">
              ${(dish.tags || []).map(tag => `
                <button type="button"
                  class="tag-badge ${filters.tag === tag ? "active" : ""}"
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
    const q = filters.search.trim().toLowerCase();
    const evaluated = getEvaluatedDishes();

    const filtered = evaluated.filter(({ dish, evalInfo, searchHay }) => {
      if (filters.tier !== "all" && String(dish.tier) !== filters.tier) return false;
      if (filters.skill !== "all" && !(filters.skill in dish.reqs)) return false;
      if (filters.tag !== "all" && !(dish.tags || []).includes(filters.tag)) return false;
      const done = !!store.state.completed[dish.id];

      if (filters.status === "unlocked" && !evalInfo.unlocked) return false;
      if (filters.status === "stretch") {
        if (!evalInfo.isStretch) return false;
        if (filters.stretchRange === "mild" && evalInfo.totalGap > 3) return false;
        if (filters.stretchRange === "step" && evalInfo.totalGap < 4) return false;
      }
      if (filters.status === "locked" && evalInfo.unlocked) return false;
      if (filters.status === "completed" && !done) return false;

      if (q && !searchHay.includes(q)) return false;
      return true;
    });

    if (filtered.length === 0) {
      let emptyMsg = "找不到符合目前篩選條件的料理，請嘗試放寬條件或清除搜尋關鍵字。";
      if (filters.status === "stretch" && store.getTotalSkillPoints() === 50) {
        emptyMsg = `你已達成全技能大成，全部 ${evaluated.length} 道料理（含 ${(app.ULTIMATE_DISHES || []).length} 道終極 Ultimate 殿堂料理）皆已達標可挑戰！`;
      } else if (filters.status === "unlocked" && store.getTotalSkillPoints() === 0) {
        emptyMsg = "目前尚未設定任何技能等級，請先前往「技能程度檢定」頁設定程度，或切換到「升階挑戰」查看入門料理！";
      }
      container.innerHTML = `<div class="empty-state">${emptyMsg}</div>`;
      return;
    }

    const totalMatches = filtered.length;
    const visibleItems = filtered.slice(0, visibleLimit);
    const paginationHtml = renderPaginationBar(visibleItems.length, totalMatches);
    const summaryBarHtml = `
      <div class="results-summary-bar" data-total-matches="${totalMatches}" data-shown-count="${visibleItems.length}">
        <span>篩選結果：共 <strong>${totalMatches}</strong> 道料理（目前顯示 ${visibleItems.length} 道）</span>
        ${visibleItems.length < totalMatches
          ? `<button type="button" class="btn btn-sm" data-action="show-all">一次展開全部 ${totalMatches} 道</button>`
          : ""}
      </div>
    `;

    // In stretch mode, show a flat list sorted by smallest skill-total gap first so the closest next-step dishes appear at the top!
    if (filters.status === "stretch") {
      const sorted = [...filtered].sort((a, b) => a.evalInfo.totalGap - b.evalInfo.totalGap || a.dish.tier - b.dish.tier || a.dish.num - b.dish.num);
      const visibleSorted = sorted.slice(0, visibleLimit);
      container.innerHTML = `
        ${summaryBarHtml}
        <div class="tier-block">
          <div class="tier-banner" style="background:#fff6e8;border-color:#ebb781;">
            <div>
              <h3>升階挑戰推薦菜單（依技能總和差值由小到大）</h3>
              <p>以下料理皆略高於你目前的技能總和，每項尚缺技能最多只需再進步 1 階即可達成。</p>
            </div>
            <div class="tier-count">顯示 ${visibleSorted.length} / ${totalMatches} 道推薦</div>
          </div>
          <div class="dish-grid">
            ${visibleSorted.map(({ dish, evalInfo }) => renderDishCard(dish, evalInfo)).join("")}
          </div>
        </div>
        ${renderPaginationBar(visibleSorted.length, totalMatches)}
      `;
      return;
    }

    const tiersToShow = [1, 2, 3, 4, 5, 6].filter(t => visibleItems.some(item => item.dish.tier === t));

    container.innerHTML = summaryBarHtml + tiersToShow.map(tier => {
      const tierAll = filtered.filter(item => item.dish.tier === tier);
      const list = visibleItems.filter(item => item.dish.tier === tier);
      const meta = TIER_META[tier];
      const badgeLabel = meta.badge || LEVELS[tier];
      const doneInTier = tierAll.filter(item => store.state.completed[item.dish.id]).length;
      const countText = list.length < tierAll.length
        ? `顯示 ${list.length} / ${tierAll.length} 道 · 已完成 ${doneInTier} 道`
        : `共 ${tierAll.length} 道 · 已完成 ${doneInTier} 道`;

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
            ${list.map(({ dish, evalInfo }) => renderDishCard(dish, evalInfo)).join("")}
          </div>
        </div>
      `;
    }).join("") + paginationHtml;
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
              ${st.points.map(p => `<li>${p}</li>`).join("")}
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
                  <td style="color:var(--ink-muted);">${row.desc}</td>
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
    renderStretchBanner();
    renderMilestones();
    renderUltimateModal();
  }

  function bindEvents() {
    const { store } = app;

    document.addEventListener("click", (e) => {
      const target = e.target.closest("[data-action]");
      if (!target) {
        if (e.target.id === "ultimateModal") {
          activeUltimateDishId = null;
          renderUltimateModal();
        }
        return;
      }

      const action = target.dataset.action;

      if (action === "filter") {
        filters[target.dataset.key] = target.dataset.val;
        if (target.dataset.key === "status" && target.dataset.val !== "stretch") {
          filters.stretchRange = "all";
        }
        visibleLimit = PAGE_SIZE;
        renderFilterChips();
        renderStretchBanner();
        renderMilestones();
      } else if (action === "toggle-tag") {
        const tag = target.dataset.tag;
        filters.tag = filters.tag === tag ? "all" : tag;
        visibleLimit = PAGE_SIZE;
        renderFilterChips();
        renderMilestones();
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
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && activeUltimateDishId) {
        activeUltimateDishId = null;
        renderUltimateModal();
      }
    });

    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
      const applySearch = (val) => {
        filters.search = val;
        visibleLimit = PAGE_SIZE;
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
