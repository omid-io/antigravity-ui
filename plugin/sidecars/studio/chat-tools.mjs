/**
 * Response End Sound & Per-Pane Smart Turn Navigator for Antigravity UI Studio (Group 3)
 * - respSound: Plays assets/notify.mp3 (or WebAudio chime fallback) when AI finishes replying
 * - turnNav: Independent 2-button (↑ / ↓) navigator mounted INSIDE each chat pane
 *   - Uses Antigravity's official native navigator selectors directly:
 *       [data-testid="conversation-navigator-turn"]  (keyed by data-turn-index)
 *       [data-testid="conversation-navigator-group"] (keyed by data-group-key)
 *   - Works in wide mode, narrow/vertical mode (even when dots are CSS-hidden),
 *     right-sidecar/diff mode, and side-by-side split chats.
 *   - Tracks the active button by its stable key (not fragile array index), so rapid clicks,
 *     lazy-loading, or expanding chapter groups always step strictly 1-by-1.
 *   - Ghost opacity (0.28 at rest, 1 on hover/focus), anchored right: 4px; top: 50%; inside each pane.
 *   - B7 Fix: Zero background setInterval timers or MutationObservers run when disabled.
 */

export function getChatToolsCss() {
  return `
    /* Group 3: Per-Pane Smart 2-Button Turn Navigator (↑ / ↓) */
    [data-agy-nav-host="1"] {
      position: relative !important;
    }
    .agy-turn-nav {
      position: absolute;
      right: 4px;
      top: 50%;
      z-index: 40;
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
      transition: opacity 0.18s ease, box-shadow 0.18s ease;
      user-select: none;
      direction: ltr !important;
      opacity: 0.28;
    }
    html[data-ag-layout="rtl"] .agy-turn-nav {
      right: auto !important;
      left: 4px !important;
    }
    .agy-turn-nav:hover,
    .agy-turn-nav:focus-within {
      opacity: 1;
      box-shadow: 0 8px 24px rgba(15, 23, 42, 0.18);
    }
    .agy-turn-nav[hidden] { display: none !important; }
    .theme-dark .agy-turn-nav,
    .dark .agy-turn-nav,
    body.dark .agy-turn-nav,
    body.theme-dark .agy-turn-nav,
    html.dark .agy-turn-nav,
    html.theme-dark .agy-turn-nav {
      background: rgba(24, 32, 48, 0.82);
      border-color: rgba(148, 163, 184, 0.26);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.42);
    }
    .agy-turn-nav button {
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
    .agy-turn-nav button:hover {
      background: rgba(59, 130, 246, 0.16);
      color: #1d4ed8;
    }
    .agy-turn-nav button:active {
      transform: scale(0.92);
    }
    .theme-dark .agy-turn-nav button,
    .dark .agy-turn-nav button,
    body.dark .agy-turn-nav button,
    body.theme-dark .agy-turn-nav button {
      color: #e2e8f0;
    }
    .theme-dark .agy-turn-nav button:hover,
    .dark .agy-turn-nav button:hover,
    body.dark .agy-turn-nav button:hover,
    body.theme-dark .agy-turn-nav button:hover {
      background: rgba(96, 165, 250, 0.22);
      color: #ffffff;
    }
  `;
}

export function getChatToolsRuntimeJs(soundDataUrl = '') {
  const safeSoundUrl = JSON.stringify(soundDataUrl || '');
  return `
  (function initAgyChatToolsV12() {
    const TURN_NAV_VER = 'v12';
    if (window.__AGY_TURN_NAV_VER__ === TURN_NAV_VER) {
      if (window.__AGY_SYNC_CHAT_TOOLS__) window.__AGY_SYNC_CHAT_TOOLS__();
      return;
    }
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
      if (!force && now - (window.__AGY_LAST_RESP_SOUND_AT__ || 0) < 6000) return;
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

    // --- Response End Sound (v12: strict selectors, route-reset, sustained-busy & idle-debounce) ---
    let wasBusy = false;
    let busySince = 0;
    let lastConvPath = location.pathname;

    const resetSoundState = () => {
      wasBusy = false;
      busySince = 0;
      if (window.__AGY_COMPLETE_TIMER_ID__) {
        clearTimeout(window.__AGY_COMPLETE_TIMER_ID__);
        window.__AGY_COMPLETE_TIMER_ID__ = null;
      }
    };

    const isVisibleBtn = (el) => {
      if (!el || !el.isConnected) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    };

    const composerBusy = () => {
      try {
        const candidates = document.querySelectorAll(
          '[data-testid="input-cancel-button"], [data-testid="send-button-loading"], [data-testid="send-button-pending"]'
        );
        for (let i = 0; i < candidates.length; i++) {
          const el = candidates[i];
          if (el.closest('#antigravity-ui-popup, [role="dialog"], [role="menu"]')) continue;
          if (isVisibleBtn(el)) return true;
        }
        return false;
      } catch (_) { return false; }
    };

    const syncSoundTimer = () => {
      const want = Boolean(getCfg().respSound);
      if (want && !window.__AGY_SOUND_TIMER_ID__) {
        lastConvPath = location.pathname;
        window.__AGY_SOUND_TIMER_ID__ = setInterval(() => {
          if (!getCfg().respSound) { syncSoundTimer(); return; }
          try {
            // Reset immediately when user switches conversations so leaving a busy chat never rings
            if (location.pathname !== lastConvPath) {
              lastConvPath = location.pathname;
              resetSoundState();
              return;
            }
            const busy = composerBusy();
            const now = Date.now();
            if (busy) {
              if (!busySince) busySince = now;
              if (now - busySince >= 1200) wasBusy = true;
              if (window.__AGY_COMPLETE_TIMER_ID__) {
                clearTimeout(window.__AGY_COMPLETE_TIMER_ID__);
                window.__AGY_COMPLETE_TIMER_ID__ = null;
              }
            } else if (wasBusy) {
              wasBusy = false;
              busySince = 0;
              if (!window.__AGY_COMPLETE_TIMER_ID__) {
                const convAtStart = lastConvPath;
                window.__AGY_COMPLETE_TIMER_ID__ = setTimeout(() => {
                  window.__AGY_COMPLETE_TIMER_ID__ = null;
                  if (location.pathname !== convAtStart) return;
                  if (composerBusy() || !getCfg().respSound) return;
                  window.__AGY_PLAY_RESP_SOUND__(false);
                }, 1800);
              }
            } else {
              busySince = 0;
            }
          } catch (_) {}
        }, 650);
      } else if (!want && window.__AGY_SOUND_TIMER_ID__) {
        clearInterval(window.__AGY_SOUND_TIMER_ID__);
        window.__AGY_SOUND_TIMER_ID__ = null;
        resetSoundState();
      }
    };

    const cleanupRemovedArtifacts = () => {
      ['agy-chat-nav-bar', 'agy-reply-banner', 'agy-edit-banner', 'agy-chat-toast', 'agy-turn-nav'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.remove();
      });
      document.querySelectorAll('.agy-quick-edit-btn, .agy-quick-reply-btn, .agy-quick-edit-fallback-row, .agy-quick-reply-row-ai').forEach((n) => n.remove());
    };

    // --- Official Native Turn Navigator (↑ / ↓) per Chat Pane ---
    const NATIVE_NAV_SEL = '[data-testid="conversation-navigator-turn"], [data-testid="conversation-navigator-group"]';
    const paneStates = new WeakMap();
    const getPaneState = (host) => {
      let st = paneStates.get(host);
      if (!st) {
        st = { jumpedToCurrentTop: false, trackedKey: '', lastConvKey: '' };
        paneStates.set(host, st);
      }
      return st;
    };

    const getBtnKey = (btn) => {
      if (!btn) return '';
      const turnIdx = btn.getAttribute('data-turn-index');
      if (turnIdx !== null) return 't:' + turnIdx;
      const groupKey = btn.getAttribute('data-group-key');
      if (groupKey !== null) return 'g:' + groupKey;
      return btn.id || btn.getAttribute('aria-label') || '';
    };

    const isVisiblePane = (el) => {
      if (!el || !el.isConnected) return false;
      if (el.closest('#antigravity-ui-popup, [role="navigation"][aria-label="Sidebar"]')) return false;
      const r = el.getBoundingClientRect();
      return r.width >= 200 && r.height >= 160;
    };

    const findChatHosts = () => {
      const convViews = Array.from(document.querySelectorAll('[data-testid="conversation-view"]')).filter(isVisiblePane);
      if (convViews.length > 0) {
        return convViews.filter((el) => !convViews.some((other) => other !== el && el.contains(other)));
      }
      const mainEl = document.querySelector('main');
      return mainEl && isVisiblePane(mainEl) ? [mainEl] : [];
    };

    const findNativeNavButtons = (host) => {
      let btns = Array.from(host.querySelectorAll(NATIVE_NAV_SEL));
      if (!btns.length && host.parentElement) {
        const hr = host.getBoundingClientRect();
        btns = Array.from(host.parentElement.querySelectorAll(NATIVE_NAV_SEL)).filter((b) => {
          const r = b.getBoundingClientRect();
          if (r.width === 0 && r.height === 0) return true;
          return r.left >= hr.left - 60 && r.left <= hr.left + Math.min(120, hr.width * 0.3);
        });
      }
      return btns;
    };

    const findScrollContainer = (host) => {
      let best = null;
      let bestScore = 0;
      const nodes = host.querySelectorAll('div, section, ul');
      for (let i = 0; i < nodes.length; i++) {
        const el = nodes[i];
        if (el.closest('#antigravity-ui-popup, .agy-turn-nav, [role="navigation"][aria-label="Sidebar"]')) continue;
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

    const getUserSteps = (host) => {
      return Array.from(host.querySelectorAll('[data-testid="user-input-step"]'))
        .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
    };

    // Detect Antigravity's currently active dot (ARIA attribute first, then visual color/opacity outlier)
    const getActiveNativeIndex = (btns) => {
      for (let i = 0; i < btns.length; i++) {
        const b = btns[i];
        if (
          b.getAttribute('aria-current') === 'true' ||
          b.getAttribute('aria-selected') === 'true' ||
          b.getAttribute('data-active') === 'true'
        ) return i;
      }
      const turnIndices = [];
      const bgs = [];
      for (let i = 0; i < btns.length; i++) {
        if (btns[i].getAttribute('data-testid') !== 'conversation-navigator-turn') continue;
        const dot = btns[i].firstElementChild || btns[i];
        turnIndices.push(i);
        bgs.push(window.getComputedStyle(dot).backgroundColor);
      }
      if (bgs.length >= 3) {
        const counts = new Map();
        for (const bg of bgs) counts.set(bg, (counts.get(bg) || 0) + 1);
        let majorityBg = null, majorityCount = 0;
        for (const [bg, c] of counts.entries()) {
          if (c > majorityCount) { majorityCount = c; majorityBg = bg; }
        }
        const outliers = [];
        for (let i = 0; i < bgs.length; i++) {
          if (bgs[i] !== majorityBg) outliers.push(turnIndices[i]);
        }
        if (outliers.length === 1 && majorityCount >= bgs.length - 1) return outliers[0];
      }
      return -1;
    };

    const navigatePaneTurn = (host, dir) => {
      if (!host || !host.isConnected) return;
      const st = getPaneState(host);
      const btns = findNativeNavButtons(host);
      const sc = findScrollContainer(host);
      const steps = getUserSteps(host);
      const distFromBottom = sc ? (sc.scrollHeight - sc.scrollTop - sc.clientHeight) : 0;

      let isBelowLatestPrompt = false;
      if (steps.length) {
        const lastStep = steps[steps.length - 1];
        const viewTop = sc ? sc.getBoundingClientRect().top : host.getBoundingClientRect().top;
        if (lastStep.getBoundingClientRect().top < viewTop - 60) isBelowLatestPrompt = true;
      }

      if (btns.length > 0) {
        // Reset state only when switching to a genuinely different conversation
        const firstKey = getBtnKey(btns[0]);
        const lastKey = getBtnKey(btns[btns.length - 1]);
        const convKey = location.pathname + '|' + (firstKey || '') + '|' + (btns[btns.length - 1].getAttribute('aria-label') || '').replace(/^Turn \\d+ of /, 'of ');
        if (st.lastConvKey && st.lastConvKey !== convKey && !btns.some((b) => getBtnKey(b) === st.trackedKey)) {
          st.trackedKey = '';
          st.jumpedToCurrentTop = false;
        }
        st.lastConvKey = convKey;

        // 1) Resolve active button index: prefer our exact stable key, then native active dot, then last button
        let curIdx = st.trackedKey ? btns.findIndex((b) => getBtnKey(b) === st.trackedKey) : -1;
        if (curIdx < 0) {
          curIdx = getActiveNativeIndex(btns);
        }
        if (curIdx < 0) {
          curIdx = distFromBottom < 120 ? btns.length - 1 : btns.length - 1;
        }

        if (dir === 'up') {
          // Smart first ↑: when on the latest turn and scrolled down inside its reply, jump to its own prompt first
          if (curIdx === btns.length - 1 && isBelowLatestPrompt && !st.jumpedToCurrentTop) {
            st.jumpedToCurrentTop = true;
            st.trackedKey = getBtnKey(btns[curIdx]);
            btns[curIdx].click();
            return;
          }
          st.jumpedToCurrentTop = true;
          const targetIdx = Math.max(0, curIdx - 1);
          const target = btns[targetIdx];
          st.trackedKey = getBtnKey(target);
          target.click();
          return;
        } else {
          if (curIdx >= btns.length - 1) {
            st.jumpedToCurrentTop = false;
            st.trackedKey = getBtnKey(btns[btns.length - 1]);
            if (sc && distFromBottom > 40) sc.scrollTo({ top: sc.scrollHeight, behavior: 'smooth' });
            return;
          }
          st.jumpedToCurrentTop = true;
          const targetIdx = Math.min(btns.length - 1, curIdx + 1);
          const target = btns[targetIdx];
          st.trackedKey = getBtnKey(target);
          target.click();
          return;
        }
      }

      // Minimal fallback only if native navigator buttons are absent from DOM
      if (!steps.length) return;
      const viewTop = (sc ? sc.getBoundingClientRect().top : 0) + 140;
      let curIdx = 0;
      for (let i = 0; i < steps.length; i++) {
        if (steps[i].getBoundingClientRect().top <= viewTop) curIdx = i;
        else break;
      }
      if (dir === 'up') {
        if (curIdx <= 0 && sc) { sc.scrollTo({ top: 0, behavior: 'smooth' }); return; }
        steps[Math.max(0, curIdx - 1)].scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        if (curIdx >= steps.length - 1) {
          if (sc && distFromBottom > 40) sc.scrollTo({ top: sc.scrollHeight, behavior: 'smooth' });
          return;
        }
        steps[curIdx + 1].scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    const createPillForHost = (host) => {
      const pill = document.createElement('div');
      pill.className = 'agy-turn-nav';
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
        navigatePaneTurn(host, btn.getAttribute('data-dir'));
      });
      return pill;
    };

    let paneObserver = null;
    let syncTimer = null;

    const removeAllPills = () => {
      document.querySelectorAll('.agy-turn-nav').forEach((el) => el.remove());
      document.querySelectorAll('[data-agy-nav-host]').forEach((el) => el.removeAttribute('data-agy-nav-host'));
    };

    const mountPills = () => {
      const hosts = findChatHosts();
      const hostSet = new Set(hosts);
      document.querySelectorAll('.agy-turn-nav').forEach((pill) => {
        if (!pill.parentElement || !hostSet.has(pill.parentElement)) pill.remove();
      });
      document.querySelectorAll('[data-agy-nav-host]').forEach((el) => {
        if (!hostSet.has(el)) el.removeAttribute('data-agy-nav-host');
      });
      hosts.forEach((host) => {
        if (window.getComputedStyle(host).position === 'static') {
          host.setAttribute('data-agy-nav-host', '1');
        }
        const existing = Array.from(host.children).find((el) => el.classList && el.classList.contains('agy-turn-nav'));
        if (!existing) host.appendChild(createPillForHost(host));
      });
    };

    const scheduleMount = () => {
      if (!getCfg().turnNav || syncTimer) return;
      syncTimer = setTimeout(() => {
        syncTimer = null;
        if (getCfg().turnNav) mountPills();
      }, 140);
    };

    const syncTurnNav = () => {
      const enabled = Boolean(getCfg().turnNav);
      if (!enabled) {
        if (paneObserver) { paneObserver.disconnect(); paneObserver = null; }
        if (syncTimer) { clearTimeout(syncTimer); syncTimer = null; }
        removeAllPills();
        return;
      }
      mountPills();
      setTimeout(() => { if (getCfg().turnNav) mountPills(); }, 350);
      setTimeout(() => { if (getCfg().turnNav) mountPills(); }, 1000);
      if (!paneObserver && document.body) {
        paneObserver = new MutationObserver(scheduleMount);
        paneObserver.observe(document.body, { childList: true, subtree: true });
      }
    };

    window.__AGY_TURN_NAV_CLEANUP__ = () => {
      if (window.__AGY_SOUND_TIMER_ID__) { clearInterval(window.__AGY_SOUND_TIMER_ID__); window.__AGY_SOUND_TIMER_ID__ = null; }
      if (window.__AGY_COMPLETE_TIMER_ID__) { clearTimeout(window.__AGY_COMPLETE_TIMER_ID__); window.__AGY_COMPLETE_TIMER_ID__ = null; }
      if (paneObserver) { paneObserver.disconnect(); paneObserver = null; }
      if (syncTimer) { clearTimeout(syncTimer); syncTimer = null; }
      removeAllPills();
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
