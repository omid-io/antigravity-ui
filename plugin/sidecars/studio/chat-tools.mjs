/**
 * Response End Sound & Smart Turn Navigator for Antigravity UI Studio (Group 3)
 * - respSound: Plays assets/notify.mp3 (or WebAudio chime fallback) when AI finishes replying
 * - turnNav: Sleek 2-button (↑ / ↓) navigator aligned beside Antigravity's native timeline dots
 *   - Uses native timeline dot .click() first (even if CSS-hidden on narrow screens)
 *   - Falls back to [data-testid="user-input-step"] scrolling only if dots are absent from DOM
 *   - Smart first ↑ press: when at the bottom of the latest turn, jumps to the current turn's
 *     prompt first; subsequent ↑ presses jump to previous turns.
 * - B7 Fix: Zero background setInterval timers run when features are disabled.
 */

export function getChatToolsCss() {
  return `
    /* Group 3: Smart 2-Button Turn Navigator (↑ / ↓) */
    #agy-turn-nav {
      position: fixed;
      z-index: 99985;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      padding: 4px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.88);
      border: 1px solid rgba(15, 23, 42, 0.14);
      box-shadow: 0 6px 20px rgba(15, 23, 42, 0.12);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      transform: translateY(-50%);
      transition: opacity 0.16s ease, box-shadow 0.16s ease;
      user-select: none;
      direction: ltr !important;
      opacity: 0.78;
    }
    #agy-turn-nav:hover {
      opacity: 1;
      box-shadow: 0 8px 24px rgba(15, 23, 42, 0.18);
    }
    #agy-turn-nav[hidden] { display: none !important; }
    .theme-dark #agy-turn-nav,
    .dark #agy-turn-nav,
    body.dark #agy-turn-nav,
    body.theme-dark #agy-turn-nav,
    html.dark #agy-turn-nav,
    html.theme-dark #agy-turn-nav {
      background: rgba(24, 32, 48, 0.82);
      border-color: rgba(148, 163, 184, 0.26);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.42);
    }
    #agy-turn-nav button {
      width: 28px;
      height: 28px;
      border-radius: 999px;
      border: none;
      background: transparent;
      color: #334155;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      transition: background-color 0.14s ease, color 0.14s ease, transform 0.12s ease;
    }
    #agy-turn-nav button:hover {
      background: rgba(59, 130, 246, 0.16);
      color: #1d4ed8;
    }
    #agy-turn-nav button:active {
      transform: scale(0.92);
    }
    .theme-dark #agy-turn-nav button,
    .dark #agy-turn-nav button,
    body.dark #agy-turn-nav button,
    body.theme-dark #agy-turn-nav button {
      color: #e2e8f0;
    }
    .theme-dark #agy-turn-nav button:hover,
    .dark #agy-turn-nav button:hover,
    body.dark #agy-turn-nav button:hover,
    body.theme-dark #agy-turn-nav button:hover {
      background: rgba(96, 165, 250, 0.22);
      color: #ffffff;
    }
  `;
}

export function getChatToolsRuntimeJs(soundDataUrl = '') {
  const safeSoundUrl = JSON.stringify(soundDataUrl || '');
  return `
  (function initAgyChatToolsV6() {
    const TURN_NAV_VER = 'v6';
    if (window.__AGY_TURN_NAV_VER__ === TURN_NAV_VER) {
      if (window.__AGY_SYNC_CHAT_TOOLS__) window.__AGY_SYNC_CHAT_TOOLS__();
      return;
    }
    // Tear down any previous version cleanly (including orphaned timers from older hot-reloads)
    if (typeof window.__AGY_TURN_NAV_CLEANUP__ === 'function') {
      try { window.__AGY_TURN_NAV_CLEANUP__(); } catch (_) {}
    }
    if (window.__AGY_SOUND_TIMER_ID__) {
      clearInterval(window.__AGY_SOUND_TIMER_ID__);
      window.__AGY_SOUND_TIMER_ID__ = null;
    }
    if (window.__AGY_COMPLETE_TIMER_ID__) {
      clearTimeout(window.__AGY_COMPLETE_TIMER_ID__);
      window.__AGY_COMPLETE_TIMER_ID__ = null;
    }
    window.__AGY_TURN_NAV_VER__ = TURN_NAV_VER;

    const getCfg = () => {
      if (window.__ANTIGRAVITY_CONFIG__) return window.__ANTIGRAVITY_CONFIG__;
      try {
        const raw = localStorage.getItem('__antigravity_ui_config__');
        if (raw) return JSON.parse(raw);
      } catch (_) {}
      return {};
    };
    const RESP_SOUND_URL = ${safeSoundUrl};
    let audioCtx = null;

    const playChimeFallback = () => {
      try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
        if (audioCtx.state !== 'running') return;
        const t = audioCtx.currentTime;
        [[880, 0], [1174.66, 0.09]].forEach(([f, off]) => {
          const o = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          o.type = 'sine';
          o.frequency.value = f;
          g.gain.setValueAtTime(0.0001, t + off);
          g.gain.exponentialRampToValueAtTime(0.12, t + off + 0.015);
          g.gain.exponentialRampToValueAtTime(0.0001, t + off + 0.35);
          o.connect(g); g.connect(audioCtx.destination);
          o.start(t + off); o.stop(t + off + 0.4);
        });
      } catch (_) {}
    };

    window.__AGY_PLAY_RESP_SOUND__ = (force) => {
      const now = Date.now();
      // Global cooldown prevents double playback even if an older closure exists
      if (!force && now - (window.__AGY_LAST_RESP_SOUND_AT__ || 0) < 2500) return;
      window.__AGY_LAST_RESP_SOUND_AT__ = now;
      if (RESP_SOUND_URL) {
        try {
          const a = new Audio(RESP_SOUND_URL);
          a.volume = 0.85;
          a.play().catch(playChimeFallback);
          return;
        } catch (_) {}
      }
      playChimeFallback();
    };

    // --- Response End Sound (B7: timer runs ONLY when respSound === true) ---
    let wasBusy = false;

    const composerBusy = () => {
      try {
        if (document.querySelector('[data-testid="send-button-loading"], [data-testid="send-button-pending"], [data-testid="input-cancel-button"]')) return true;
        const box = document.querySelector('[data-testid="agent-input-box"]');
        return Boolean(box && box.querySelector('[data-testid*="stop"], [aria-label*="Stop" i], [aria-label*="Cancel" i]'));
      } catch (_) { return false; }
    };

    const syncSoundTimer = () => {
      const want = Boolean(getCfg().respSound);
      if (want && !window.__AGY_SOUND_TIMER_ID__) {
        window.__AGY_SOUND_TIMER_ID__ = setInterval(() => {
          if (!getCfg().respSound) { syncSoundTimer(); return; }
          try {
            const busy = composerBusy();
            if (busy) {
              wasBusy = true;
              if (window.__AGY_COMPLETE_TIMER_ID__) {
                clearTimeout(window.__AGY_COMPLETE_TIMER_ID__);
                window.__AGY_COMPLETE_TIMER_ID__ = null;
              }
            } else if (wasBusy) {
              wasBusy = false;
              if (!window.__AGY_COMPLETE_TIMER_ID__) {
                window.__AGY_COMPLETE_TIMER_ID__ = setTimeout(() => {
                  window.__AGY_COMPLETE_TIMER_ID__ = null;
                  if (composerBusy() || !getCfg().respSound) return;
                  window.__AGY_PLAY_RESP_SOUND__(false);
                }, 850);
              }
            }
          } catch (_) {}
        }, 650);
      } else if (!want && window.__AGY_SOUND_TIMER_ID__) {
        clearInterval(window.__AGY_SOUND_TIMER_ID__);
        window.__AGY_SOUND_TIMER_ID__ = null;
        wasBusy = false;
        if (window.__AGY_COMPLETE_TIMER_ID__) {
          clearTimeout(window.__AGY_COMPLETE_TIMER_ID__);
          window.__AGY_COMPLETE_TIMER_ID__ = null;
        }
      }
    };

    // --- Clean up removed Group 3 artifacts ---
    const cleanupRemovedArtifacts = () => {
      ['agy-chat-nav-bar', 'agy-reply-banner', 'agy-edit-banner', 'agy-chat-toast'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.remove();
      });
      document.querySelectorAll('.agy-quick-edit-btn, .agy-quick-reply-btn, .agy-quick-edit-fallback-row, .agy-quick-reply-row-ai').forEach((n) => n.remove());
    };

    // --- Smart 2-Button Turn Navigator (↑ / ↓) ---
    const getUserSteps = () => {
      const list = Array.from(document.querySelectorAll('[data-testid="user-input-step"]'));
      return list.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
    };

    const getConvKey = () => location.pathname + location.search + location.hash;

    const findScrollContainer = () => {
      const root = document.querySelector('[data-testid="conversation-view"]') || document.querySelector('main') || document.body;
      let best = null;
      let bestScore = 0;
      const nodes = root.querySelectorAll('div, section, ul');
      for (let i = 0; i < nodes.length; i++) {
        const el = nodes[i];
        if (el.closest('#antigravity-ui-popup, #agy-turn-nav, [role="navigation"][aria-label="Sidebar"]')) continue;
        const sh = el.scrollHeight, ch = el.clientHeight;
        if (sh <= ch + 30 || ch < 120) continue;
        const cs = window.getComputedStyle(el);
        if (cs.overflowY === 'auto' || cs.overflowY === 'scroll') {
          const score = sh - ch;
          if (score > bestScore) { bestScore = score; best = el; }
        }
      }
      return best;
    };

    const getMarkerSignature = (el) => {
      const target = el.firstElementChild || el;
      const cs = window.getComputedStyle(target);
      const bcs = window.getComputedStyle(el);
      return [cs.backgroundColor, bcs.backgroundColor, cs.opacity, bcs.opacity, Math.round(parseFloat(cs.width) || 0), Math.round(parseFloat(cs.height) || 0)].join('|');
    };

    // Detect Antigravity's native vertical dot timeline (supports button, a, role=button, li, AND clickable div dots)
    const findNativeDots = () => {
      const root = document.querySelector('[data-testid="conversation-view"]') || document.querySelector('main') || document.body;
      const sb = document.querySelector('[role="navigation"][aria-label="Sidebar"]');
      const sbRight = sb ? sb.getBoundingClientRect().right : 0;
      const candidates = root.querySelectorAll('div, nav, aside, ul');
      let best = null;
      let bestScore = -1;

      for (let i = 0; i < candidates.length; i++) {
        const container = candidates[i];
        if (container.closest('#antigravity-ui-popup, #agy-turn-nav, [role="navigation"][aria-label="Sidebar"], [data-testid="agent-input-box"], [data-testid="user-input-step"], [role="toolbar"], [role="menu"]')) continue;

        const allKids = Array.from(container.children).filter((el) => el.tagName !== 'SCRIPT' && el.tagName !== 'STYLE');
        if (allKids.length < 2 || allKids.length > 250) continue;

        const interactiveKids = allKids.filter((el) => {
          const tag = el.tagName;
          return tag === 'BUTTON' || tag === 'A' || el.getAttribute('role') === 'button' || (tag === 'LI' && el.querySelector('button'));
        });
        const useSemantic = interactiveKids.length >= 2 && interactiveKids.length === allKids.length;
        const buttons = (useSemantic ? interactiveKids : allKids).map((el) => (el.tagName === 'LI' ? (el.querySelector('button, a, [role="button"]') || el) : el));

        const cs = window.getComputedStyle(container);
        const rect = container.getBoundingClientRect();
        const isHidden = rect.width === 0 || rect.height === 0 || cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity || '1') <= 0.05;

        // Visible strip check: must be narrow and positioned right beside the sidebar on the left edge
        if (!isHidden) {
          if (rect.width > 56) continue;
          if (rect.left > window.innerWidth * 0.45) continue;
          if (sbRight > 40 && rect.left < sbRight - 8) continue;
          if (sbRight > 40 && rect.left > sbRight + 100) continue;
        } else if (!useSemantic) {
          continue;
        }

        const looksLikeDots = buttons.every((b) => {
          const txt = (b.textContent || '').trim();
          if (txt.length > 2) return false;
          const svg = b.querySelector('svg');
          if (svg) {
            const sr = svg.getBoundingClientRect();
            if (sr.width >= 14 || sr.height >= 14) return false;
          }
          const r = b.getBoundingClientRect();
          if (isHidden || (r.width === 0 && r.height === 0)) return useSemantic;
          if (r.width > 34 || r.height > 44) return false;
          if (!useSemantic) {
            const bcs = window.getComputedStyle(b);
            const innerDot = b.firstElementChild;
            const hasBg = (bcs.backgroundColor && bcs.backgroundColor !== 'rgba(0, 0, 0, 0)' && bcs.backgroundColor !== 'transparent') ||
              (innerDot && window.getComputedStyle(innerDot).backgroundColor !== 'rgba(0, 0, 0, 0)' && window.getComputedStyle(innerDot).backgroundColor !== 'transparent');
            return bcs.cursor === 'pointer' || hasBg;
          }
          return true;
        });
        if (!looksLikeDots) continue;

        let isVertical = cs.flexDirection === 'column' || cs.display === 'grid';
        if (!isHidden && buttons.length >= 2) {
          const r0 = buttons[0].getBoundingClientRect();
          const r1 = buttons[1].getBoundingClientRect();
          if (r1.top > r0.top + 1) isVertical = true;
          else if (Math.abs(r1.top - r0.top) <= 6) isVertical = false;
        }
        if (!isVertical) continue;

        const visible = !isHidden;
        const leftProximity = visible && sbRight > 40 ? Math.max(0, 80 - Math.abs(rect.left - sbRight)) : 0;
        const score = buttons.length * 10 + (visible ? 500 : 0) + (useSemantic ? 100 : 0) + leftProximity;
        if (score > bestScore) {
          bestScore = score;
          best = { container, buttons, rect, visible };
        }
      }
      return best;
    };

    const getCurrentStepIndex = (steps, sc) => {
      if (!steps.length) return -1;
      const viewTop = (sc ? sc.getBoundingClientRect().top : 0) + 140;
      let idx = 0;
      for (let i = 0; i < steps.length; i++) {
        if (steps[i].getBoundingClientRect().top <= viewTop) idx = i;
        else break;
      }
      return idx;
    };

    const getActiveDotIndex = (dotsInfo) => {
      if (!dotsInfo || !dotsInfo.buttons.length) return -1;
      const { buttons } = dotsInfo;
      // 1) Explicit ARIA / data attributes
      for (let i = 0; i < buttons.length; i++) {
        const b = buttons[i];
        const st = b.getAttribute('data-state');
        if (
          b.getAttribute('aria-current') === 'true' ||
          b.getAttribute('aria-selected') === 'true' ||
          b.getAttribute('aria-pressed') === 'true' ||
          b.dataset.active === 'true' ||
          st === 'active' ||
          st === 'on'
        ) {
          return i;
        }
      }
      // 2) Visual outlier detection (active dot has a distinct darker/accent background among identical siblings)
      if (buttons.length >= 3) {
        const counts = new Map();
        const sigs = buttons.map((b) => getMarkerSignature(b));
        for (const s of sigs) counts.set(s, (counts.get(s) || 0) + 1);
        let majoritySig = null, majorityCount = 0;
        for (const [s, c] of counts.entries()) {
          if (c > majorityCount) { majorityCount = c; majoritySig = s; }
        }
        const outliers = [];
        for (let i = 0; i < sigs.length; i++) {
          if (sigs[i] !== majoritySig) outliers.push(i);
        }
        if (outliers.length === 1 && majorityCount >= buttons.length - 1) {
          return outliers[0];
        }
      }
      return -1;
    };

    // Stateful tracking so repeated ↑ / ↓ ALWAYS step 1-by-1 with the native dots
    let jumpedToCurrentTop = false;
    let lastConvKey = getConvKey();
    let trackedIdx = -1;
    let lastDotsCount = -1;
    let lastNavClickAt = 0;
    let navResizeBound = false;

    const resetIfConversationChanged = (dotsCount) => {
      const ck = getConvKey();
      if (ck !== lastConvKey || (dotsCount > 0 && lastDotsCount > 0 && Math.abs(dotsCount - lastDotsCount) > 3)) {
        lastConvKey = ck;
        trackedIdx = -1;
        jumpedToCurrentTop = false;
      }
      if (dotsCount > 0) lastDotsCount = dotsCount;
    };

    const resolveCurrentIndex = (dots, steps, sc) => {
      const total = dots ? dots.buttons.length : steps.length;
      if (total <= 0) return -1;

      resetIfConversationChanged(dots ? dots.buttons.length : 0);

      // 1) If we clicked ↑/↓ very recently, trust our tracked index so we step 1-by-1 cleanly
      if (trackedIdx >= 0 && trackedIdx < total && Date.now() - lastNavClickAt < 8000) {
        return trackedIdx;
      }

      if (dots) {
        const attrIdx = getActiveDotIndex(dots);
        if (attrIdx >= 0 && attrIdx < total) {
          trackedIdx = attrIdx;
          return attrIdx;
        }
      }

      // 2) Match against rendered user-input-step positions
      if (steps.length > 0 && (!dots || steps.length === total)) {
        const stepIdx = getCurrentStepIndex(steps, sc);
        if (stepIdx >= 0 && stepIdx < total) {
          trackedIdx = stepIdx;
          return stepIdx;
        }
      }

      // 3) Reuse valid tracked index if user is still in same conversation
      if (trackedIdx >= 0 && trackedIdx < total) return trackedIdx;

      // 4) Estimate from scroll ratio (never arbitrarily jump to 0 or end unless actually there)
      if (sc && sc.scrollHeight > sc.clientHeight) {
        const ratio = Math.max(0, Math.min(1, sc.scrollTop / (sc.scrollHeight - sc.clientHeight)));
        const est = Math.round(ratio * (total - 1));
        trackedIdx = est;
        return est;
      }

      trackedIdx = total - 1;
      return trackedIdx;
    };

    const positionTurnNav = (pill) => {
      if (!pill) return;
      const dots = findNativeDots();
      const maxLeft = Math.max(8, window.innerWidth - 46);
      const maxTop = Math.max(96, window.innerHeight - 110);
      if (dots && dots.visible) {
        const centerY = Math.round(dots.rect.top + dots.rect.height / 2);
        const clampedY = Math.max(96, Math.min(maxTop, centerY));
        const clampedX = Math.max(8, Math.min(maxLeft, Math.round(dots.rect.right + 14)));
        pill.style.left = clampedX + 'px';
        pill.style.top = clampedY + 'px';
        pill.style.right = 'auto';
        return;
      }
      // Fallback: never sit on top of the native dot lane in wide mode; hug edge in narrow mode
      const sb = document.querySelector('[role="navigation"][aria-label="Sidebar"]');
      const sbRect = sb ? sb.getBoundingClientRect() : null;
      const chatEl = document.querySelector('[data-testid="conversation-view"]') || document.querySelector('main');
      const cRect = chatEl ? chatEl.getBoundingClientRect() : null;
      const wideOffset = window.innerWidth >= 900 ? 44 : 12;
      let rawLeft = wideOffset;
      if (sbRect && sbRect.width > 40 && sbRect.right < window.innerWidth * 0.6) rawLeft = Math.round(sbRect.right + wideOffset);
      else if (cRect && cRect.left > 0 && cRect.left < window.innerWidth * 0.6) rawLeft = Math.round(cRect.left + wideOffset);
      const centerY = Math.round(window.innerHeight * 0.56);
      pill.style.left = Math.max(8, Math.min(maxLeft, rawLeft)) + 'px';
      pill.style.top = Math.max(96, Math.min(maxTop, centerY)) + 'px';
      pill.style.right = 'auto';
    };

    const navigateTurn = (dir) => {
      const dots = findNativeDots();
      const steps = getUserSteps();
      const sc = findScrollContainer();

      const distFromBottom = sc ? (sc.scrollHeight - sc.scrollTop - sc.clientHeight) : 0;
      let isBelowLatestPrompt = false;
      if (steps.length) {
        const lastStep = steps[steps.length - 1];
        const viewTop = sc ? sc.getBoundingClientRect().top : 0;
        if (lastStep.getBoundingClientRect().top < viewTop - 60) {
          isBelowLatestPrompt = true;
        }
      }

      if (dots && dots.buttons.length) {
        const total = dots.buttons.length;
        const activeIdx = resolveCurrentIndex(dots, steps, sc);
        lastNavClickAt = Date.now();

        if (dir === 'up') {
          // Smart first ↑: if on the latest turn and scrolled down into its AI reply, click the last dot first
          if (activeIdx === total - 1 && isBelowLatestPrompt && !jumpedToCurrentTop) {
            jumpedToCurrentTop = true;
            trackedIdx = activeIdx;
            dots.buttons[activeIdx].click();
            return;
          }
          jumpedToCurrentTop = true;
          const targetIdx = Math.max(0, activeIdx - 1);
          trackedIdx = targetIdx;
          dots.buttons[targetIdx].click();
          return;
        } else {
          if (activeIdx >= total - 1) {
            jumpedToCurrentTop = false;
            trackedIdx = total - 1;
            if (sc && distFromBottom > 40) sc.scrollTo({ top: sc.scrollHeight, behavior: 'smooth' });
            return;
          }
          jumpedToCurrentTop = true;
          const targetIdx = Math.min(total - 1, activeIdx + 1);
          trackedIdx = targetIdx;
          dots.buttons[targetIdx].click();
          return;
        }
      }

      // Fallback when native dots are not in DOM at all
      if (!steps.length) return;
      const curIdx = resolveCurrentIndex(null, steps, sc);
      lastNavClickAt = Date.now();
      if (dir === 'up') {
        if (curIdx === steps.length - 1 && isBelowLatestPrompt && !jumpedToCurrentTop) {
          jumpedToCurrentTop = true;
          trackedIdx = curIdx;
          steps[curIdx].scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        jumpedToCurrentTop = true;
        const targetIdx = Math.max(0, curIdx - 1);
        trackedIdx = targetIdx;
        steps[targetIdx].scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        if (curIdx >= steps.length - 1) {
          jumpedToCurrentTop = false;
          trackedIdx = steps.length - 1;
          if (sc && distFromBottom > 40) sc.scrollTo({ top: sc.scrollHeight, behavior: 'smooth' });
          return;
        }
        jumpedToCurrentTop = true;
        const targetIdx = Math.min(steps.length - 1, curIdx + 1);
        trackedIdx = targetIdx;
        steps[targetIdx].scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    const onResizeReposition = () => {
      const pill = document.getElementById('agy-turn-nav');
      if (pill && !pill.hidden) positionTurnNav(pill);
    };

    const syncTurnNav = () => {
      const enabled = Boolean(getCfg().turnNav);
      let pill = document.getElementById('agy-turn-nav');
      if (!enabled) {
        if (pill) pill.remove();
        if (navResizeBound) {
          window.removeEventListener('resize', onResizeReposition);
          navResizeBound = false;
        }
        return;
      }
      if (!pill) {
        pill = document.createElement('div');
        pill.id = 'agy-turn-nav';
        pill.setAttribute('aria-label', 'Turn navigator');
        pill.innerHTML =
          '<button type="button" data-dir="up" title="Previous turn (↑)" aria-label="Previous turn">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>' +
          '</button>' +
          '<button type="button" data-dir="down" title="Next turn (↓)" aria-label="Next turn">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>' +
          '</button>';
        pill.addEventListener('click', (e) => {
          const btn = e.target && e.target.closest ? e.target.closest('button[data-dir]') : null;
          if (!btn) return;
          e.preventDefault(); e.stopPropagation();
          navigateTurn(btn.getAttribute('data-dir'));
          setTimeout(() => positionTurnNav(pill), 120);
        });
        document.body.appendChild(pill);
      }
      if (!navResizeBound) {
        window.addEventListener('resize', onResizeReposition, { passive: true });
        navResizeBound = true;
      }
      pill.hidden = false;
      positionTurnNav(pill);
      setTimeout(() => positionTurnNav(pill), 200);
      setTimeout(() => positionTurnNav(pill), 600);
      setTimeout(() => positionTurnNav(pill), 1400);
    };

    window.__AGY_TURN_NAV_CLEANUP__ = () => {
      if (window.__AGY_SOUND_TIMER_ID__) { clearInterval(window.__AGY_SOUND_TIMER_ID__); window.__AGY_SOUND_TIMER_ID__ = null; }
      if (window.__AGY_COMPLETE_TIMER_ID__) { clearTimeout(window.__AGY_COMPLETE_TIMER_ID__); window.__AGY_COMPLETE_TIMER_ID__ = null; }
      if (navResizeBound) { window.removeEventListener('resize', onResizeReposition); navResizeBound = false; }
      const pill = document.getElementById('agy-turn-nav');
      if (pill) pill.remove();
    };

    window.__AGY_SYNC_CHAT_TOOLS__ = () => {
      cleanupRemovedArtifacts();
      syncSoundTimer();
      syncTurnNav();
    };
    window.__AGY_SYNC_CHAT_TOOLS__();
  })();
  `;
}
