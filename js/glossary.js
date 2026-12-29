(function (app) {
  let compiledRegex = null;
  let termLookup = null;
  let popoverEl = null;
  let activeTrigger = null;
  let isPinned = false;
  let hideTimer = null;

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function ensureCompiled() {
    if (compiledRegex && termLookup) return;
    termLookup = new Map();
    const tokens = [];

    (app.GLOSSARY || []).forEach(entry => {
      termLookup.set(entry.term, entry);
      tokens.push(entry.term);
      (entry.aliases || []).forEach(alias => {
        if (!termLookup.has(alias)) {
          termLookup.set(alias, entry);
          tokens.push(alias);
        }
      });
    });

    // Longest-match-first prevents shorter substrings from splitting longer terms
    tokens.sort((a, b) => b.length - a.length);
    compiledRegex = tokens.length
      ? new RegExp(tokens.map(escapeRegex).join("|"), "g")
      : null;
  }

  function getCurrentSkills(overrideSkills) {
    if (overrideSkills && typeof overrideSkills === "object") return overrideSkills;
    return (app.store && app.store.state && app.store.state.skills) || {};
  }

  function isEntryUnfamiliar(entry, userSkills) {
    if (!entry || !entry.skill || !entry.level) return false;
    const skills = getCurrentSkills(userSkills);
    return (skills[entry.skill] || 0) < entry.level;
  }

  function getEntry(termKey) {
    ensureCompiled();
    return (termLookup && termLookup.get(termKey)) || null;
  }

  function getTermsBySkillLevel(skillId, level) {
    return (app.GLOSSARY || []).filter(entry => entry.skill === skillId && entry.level === level);
  }

  /**
   * Scan plain text and return deduplicated glossary entries matched in order of appearance.
   */
  function extractTermsFromText(plainText) {
    ensureCompiled();
    if (!compiledRegex || !plainText) return [];
    const seen = new Set();
    const found = [];
    compiledRegex.lastIndex = 0;
    let m;
    while ((m = compiledRegex.exec(String(plainText))) !== null) {
      const entry = termLookup.get(m[0]);
      if (entry && !seen.has(entry.term)) {
        seen.add(entry.term);
        found.push(entry);
      }
    }
    return found;
  }

  /**
   * Analyze all glossary terms appearing in a dish and compare against user's current skill levels.
   */
  function analyzeDishGlossary(dish, userSkills) {
    if (!dish) {
      return { terms: [], unfamiliarTerms: [], termCount: 0, unfamiliarCount: 0, maxLevel: 0 };
    }
    const parts = [dish.name || "", dish.analysis || ""];
    if (Array.isArray(dish.stages)) {
      dish.stages.forEach(st => {
        if (st && st.title) parts.push(st.title);
        if (st && Array.isArray(st.points)) parts.push(st.points.join(" "));
      });
    }
    const terms = extractTermsFromText(parts.join(" "));
    const skills = getCurrentSkills(userSkills);
    const unfamiliarTerms = terms
      .filter(entry => isEntryUnfamiliar(entry, skills))
      .sort((a, b) => (b.level || 0) - (a.level || 0) || a.term.localeCompare(b.term, "zh-Hant"));
    const maxLevel = terms.reduce((max, t) => Math.max(max, t.level || 0), 0);

    return {
      terms,
      unfamiliarTerms,
      termCount: terms.length,
      unfamiliarCount: unfamiliarTerms.length,
      maxLevel
    };
  }

  /**
   * Escape plain text and annotate culinary jargon terms with interactive tooltip triggers.
   * Each canonical glossary entry is highlighted at most once per text block to keep prose clean.
   * Terms above the user's current skill level are tagged with `.is-unfamiliar` for gentle warning.
   */
  function annotateText(plainText, userSkills) {
    const safe = escapeHtml(plainText);
    ensureCompiled();
    if (!compiledRegex) return safe;

    const skills = getCurrentSkills(userSkills);
    const seenEntries = new Set();
    compiledRegex.lastIndex = 0;
    return safe.replace(compiledRegex, (matched) => {
      const entry = termLookup.get(matched);
      if (!entry || seenEntries.has(entry.term)) return matched;
      seenEntries.add(entry.term);
      const unfamiliarCls = isEntryUnfamiliar(entry, skills) ? " is-unfamiliar" : "";
      return `<button type="button" class="glossary-term${unfamiliarCls}" data-glossary-term="${escapeHtml(entry.term)}" aria-label="解釋廚藝術語：${escapeHtml(matched)}">${matched}</button>`;
    });
  }

  function ensurePopover() {
    if (popoverEl) return popoverEl;
    popoverEl = document.createElement("div");
    popoverEl.id = "glossaryPopover";
    popoverEl.className = "glossary-popover";
    popoverEl.setAttribute("role", "tooltip");
    popoverEl.setAttribute("aria-hidden", "true");
    document.body.appendChild(popoverEl);

    popoverEl.addEventListener("mouseenter", () => {
      clearTimeout(hideTimer);
    });
    popoverEl.addEventListener("mouseleave", () => {
      scheduleHide();
    });
    return popoverEl;
  }

  function positionPopover(triggerEl) {
    if (!popoverEl || !triggerEl) return;
    const rect = triggerEl.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const margin = 12;

    popoverEl.style.maxWidth = Math.min(328, vw - margin * 2) + "px";
    const popRect = popoverEl.getBoundingClientRect();

    let left = rect.left + rect.width / 2 - popRect.width / 2;
    left = Math.max(margin, Math.min(left, vw - popRect.width - margin));

    let top = rect.bottom + 8;
    if (top + popRect.height > vh - margin && rect.top - popRect.height - 8 >= margin) {
      top = rect.top - popRect.height - 8;
    } else if (top + popRect.height > vh - margin) {
      top = Math.max(margin, vh - popRect.height - margin);
    }

    popoverEl.style.left = `${Math.round(left)}px`;
    popoverEl.style.top = `${Math.round(top)}px`;
  }

  function showForTrigger(triggerEl, pin) {
    ensureCompiled();
    const termKey = triggerEl.dataset.glossaryTerm;
    const entry = termLookup && termLookup.get(termKey);
    if (!entry) return;

    clearTimeout(hideTimer);
    if (pin !== undefined) {
      isPinned = !!pin;
    }
    const pop = ensurePopover();
    const levels = app.LEVELS || ["未入門", "入門", "初級", "中級", "高級", "大成"];
    const skills = getCurrentSkills();

    let skillMetaHtml = "";
    if (entry.skill && entry.level) {
      const userLv = skills[entry.skill] || 0;
      const met = userLv >= entry.level;
      const statusHtml = met
        ? `<span class="glossary-pop-status is-met">✓ 符合目前程度</span>`
        : `<span class="glossary-pop-status is-above">⚠ 高於目前（你：${escapeHtml(levels[userLv] || "未入門")}）</span>`;
      skillMetaHtml = `
        <div class="glossary-pop-skill-row">
          <span class="glossary-pop-skill">歸屬技能：${escapeHtml(entry.skill)}・${escapeHtml(levels[entry.level] || `Lv.${entry.level}`)}</span>
          ${statusHtml}
        </div>
      `;
    }

    const aliasesHtml = entry.aliases && entry.aliases.length
      ? `<div class="glossary-pop-aliases">相關稱呼：${entry.aliases.map(escapeHtml).join("、")}</div>`
      : "";

    pop.innerHTML = `
      <div class="glossary-pop-head">
        <strong>${escapeHtml(entry.term)}</strong>
        <span class="glossary-pop-cat">${escapeHtml(entry.category)}</span>
      </div>
      ${skillMetaHtml}
      <p class="glossary-pop-desc">${escapeHtml(entry.desc)}</p>
      ${aliasesHtml}
    `;

    if (activeTrigger && activeTrigger !== triggerEl) {
      activeTrigger.classList.remove("is-active");
    }
    activeTrigger = triggerEl;
    activeTrigger.classList.add("is-active");

    pop.classList.add("open");
    pop.setAttribute("aria-hidden", "false");
    positionPopover(triggerEl);
  }

  function hidePopover() {
    clearTimeout(hideTimer);
    isPinned = false;
    if (popoverEl) {
      popoverEl.classList.remove("open");
      popoverEl.setAttribute("aria-hidden", "true");
    }
    if (activeTrigger) {
      activeTrigger.classList.remove("is-active");
      activeTrigger = null;
    }
  }

  function scheduleHide() {
    if (isPinned) return;
    clearTimeout(hideTimer);
    hideTimer = setTimeout(hidePopover, 160);
  }

  function bindGlobalListeners() {
    if (bindGlobalListeners._bound) return;
    bindGlobalListeners._bound = true;

    // Desktop hover preview (only when another term isn't explicitly click-pinned)
    document.addEventListener("mouseover", (e) => {
      const trigger = e.target.closest && e.target.closest(".glossary-term");
      if (trigger && !isPinned) {
        showForTrigger(trigger, false);
      }
    });

    document.addEventListener("mouseout", (e) => {
      const trigger = e.target.closest && e.target.closest(".glossary-term");
      if (trigger && !isPinned && (!e.relatedTarget || !trigger.contains(e.relatedTarget))) {
        scheduleHide();
      }
    });

    // Click / tap pins popover open (or closes if already pinned on this exact term)
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest && e.target.closest(".glossary-term");
      if (trigger) {
        e.preventDefault();
        e.stopPropagation();
        if (activeTrigger === trigger && isPinned && popoverEl && popoverEl.classList.contains("open")) {
          hidePopover();
        } else {
          showForTrigger(trigger, true);
        }
        return;
      }
      if (popoverEl && popoverEl.classList.contains("open") && !popoverEl.contains(e.target)) {
        hidePopover();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && popoverEl && popoverEl.classList.contains("open")) {
        hidePopover();
      }
    });

    window.addEventListener("scroll", () => {
      if (activeTrigger && popoverEl && popoverEl.classList.contains("open")) {
        positionPopover(activeTrigger);
      }
    }, { passive: true });

    window.addEventListener("resize", () => {
      if (activeTrigger && popoverEl && popoverEl.classList.contains("open")) {
        positionPopover(activeTrigger);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", bindGlobalListeners);

  app.glossary = {
    getEntry,
    getTermsBySkillLevel,
    extractTermsFromText,
    analyzeDishGlossary,
    isEntryUnfamiliar,
    annotateText,
    hidePopover
  };
})(window.CulinaryApp = window.CulinaryApp || {});
