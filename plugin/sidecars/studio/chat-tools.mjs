/**
 * Response End Sound & Per-Pane Smart Turn Navigator for Antigravity UI Studio (Group 3)
 * - respSound: Plays assets/notify.mp3 (or WebAudio chime fallback) when AI finishes replying
 * - turnNav: Independent 2-button (↑ / ↓) navigator mounted INSIDE each chat pane
 *   - Uses position: absolute; right: 14px; top: 50%; inside each chat host so it tracks the
 *     chat pane when sidecars/diffs open and never overlaps code or neighboring chats.
 *   - Supports split-view (two chats side by side): each pane has its own isolated state,
 *     native dot detection, user-step fallback, and scroll container.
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
  (function initAgyChatToolsV10() {
    const TURN_NAV_VER = 'v10';
    if (window.__AGY_TURN_NAV_VER__ === TURN_NAV_VER) {
      if (window.__AGY_SYNC_CHAT_TOOLS__) window.__AGY_SYNC_CHAT_TOOLS__();
      return;
    }
    // Tear down any previous version cleanly (including orphaned timers/observers from older hot-reloads)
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

    // --- Clean up removed Group 3 & legacy singleton navigator artifacts ---
    const cleanupRemovedArtifacts = () => {
      ['agy-chat-nav-bar', 'agy-reply-banner', 'agy-edit-banner', 'agy-chat-toast', 'agy-turn-nav'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.remove();
      });
      document.querySelectorAll('.agy-quick-edit-btn, .agy-quick-reply-btn, .agy-quick-edit-fallback-row, .agy-quick-reply-row-ai').forEach((n) => n.remove());
    };

    // --- Per-Pane Smart 2-Button Turn Navigator (↑ / ↓) ---
    const paneStates = new WeakMap();
    const getPaneState = (host) => {
      let st = paneStates.get(host);
      if (!st) {
        st = { jumpedToCurrentTop: false, trackedIdx: -1, lastDotsCount: -1, lastNavClickAt: 0, lastKey: '' };
        paneStates.set(host, st);
      }
      return st;
    };

    const isVisiblePane = (el) => {
      if (!el || !el.isConnected) return false;
      if (el.closest('#antigravity-ui-popup, [role="navigation"][aria-label="Sidebar"]')) return false;
      const r = el.getBoundingClientRect();
      return r.width >= 200 && r.height >= 160;
    };

    // Discover every visible chat pane (supports single chat and side-by-side split chats)
    const findChatHosts = () => {
      const convViews = Array.from(document.querySelectorAll('[data-testid="conversation-view"]')).filter(isVisiblePane);
      if (convViews.length > 0) {
        // Keep innermost views if nested
        return convViews.filter((el) => !convViews.some((other) => other !== el && el.contains(other)));
      }
      // Fallback: find unique containers around each visible composer or main area
      const boxes = Array.from(document.querySelectorAll('[data-testid="agent-input-box"]')).filter((el) => !el.closest('#antigravity-ui-popup, [role="navigation"][aria-label="Sidebar"]'));
      if (boxes.length > 0) {
        const found = [];
        for (const box of boxes) {
          let cur = box.parentElement;
          let picked = null;
          while (cur && cur !== document.body && cur !== document.documentElement) {
            const r = cur.getBoundingClientRect();
            const hasSteps = Boolean(cur.querySelector('[data-testid="user-input-step"]'));
            if (r.width >= 220 && r.height >= 260 && hasSteps) {
              picked = cur;
              break;
            }
            cur = cur.parentElement;
          }
          if (!picked) {
            const mainEl = box.closest('main');
            if (mainEl && isVisiblePane(mainEl)) picked = mainEl;
          }
          if (picked && !found.includes(picked)) found.push(picked);
        }
        if (found.length > 0) return found;
      }
      const mainEl = document.querySelector('main');
      return mainEl && isVisiblePane(mainEl) ? [mainEl] : [];
    };

    const getUserSteps = (host) => {
      const list = Array.from(host.querySelectorAll('[data-testid="user-input-step"]'));
      return list.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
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

    const getMarkerSignature = (el) => {
      const target = el.firstElementChild || el;
      const cs = window.getComputedStyle(target);
      const bcs = window.getComputedStyle(el);
      return [cs.backgroundColor, bcs.backgroundColor, cs.opacity, bcs.opacity, Math.round(parseFloat(cs.width) || 0), Math.round(parseFloat(cs.height) || 0)].join('|');
    };

    // Detect Antigravity's native vertical dot timeline for THIS chat host (checks host and immediate parent sibling strip)
    const findNativeDots = (host) => {
      const hostRect = host.getBoundingClientRect();
      const searchRoots = [host];
      if (host.parentElement && host.parentElement !== document.body && host.parentElement !== document.documentElement) {
        searchRoots.push(host.parentElement);
      }

      let best = null;
      let bestScore = -1;
      const seen = new Set();

      for (const root of searchRoots) {
        const candidates = root.querySelectorAll('div, nav, aside, ul');
        for (let i = 0; i < candidates.length; i++) {
          const container = candidates[i];
          if (seen.has(container)) continue;
          seen.add(container);
          if (container.closest('#antigravity-ui-popup, .agy-turn-nav, [role="navigation"][aria-label="Sidebar"], [data-testid="agent-input-box"], [data-testid="user-input-step"], [role="toolbar"], [role="menu"]')) continue;

          const allKids = Array.from(container.children).filter((el) => el.tagName !== 'SCRIPT' && el.tagName !== 'STYLE');
          if (allKids.length < 2 || allKids.length > 250) continue;

          const buttons = allKids.map((el) => {
            if (el.tagName === 'BUTTON' || el.tagName === 'A' || el.getAttribute('role') === 'button') return el;
            const inner = el.querySelector('button, a, [role="button"]');
            return inner || el;
          });
          const semanticCount = buttons.filter((b) => b.tagName === 'BUTTON' || b.tagName === 'A' || b.getAttribute('role') === 'button').length;
          const useSemantic = semanticCount === buttons.length;

          const cs = window.getComputedStyle(container);
          const rect = container.getBoundingClientRect();
          const isHidden = rect.width === 0 || rect.height === 0 || cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity || '1') <= 0.05;

          // Visible dot strip must be narrow and positioned on the left edge of THIS chat host (never steal sibling pane dots)
          if (!isHidden) {
            if (rect.width > 64) continue;
            const relLeft = rect.left - hostRect.left;
            if (relLeft < -56 || relLeft > Math.min(120, hostRect.width * 0.25)) continue;
            const overlapsVert = rect.bottom > hostRect.top + 10 && rect.top < hostRect.bottom - 10;
            if (!overlapsVert) continue;
          } else if (!useSemantic) {
            continue;
          }

          const looksLikeDots = buttons.every((b, idx) => {
            const wrapper = allKids[idx];
            const txt = ((wrapper && wrapper.textContent) || b.textContent || '').trim();
            if (txt.length > 2) return false;
            const svg = b.querySelector('svg');
            if (svg) {
              const sr = svg.getBoundingClientRect();
              if (sr.width >= 14 || sr.height >= 14) return false;
            }
            const r = b.getBoundingClientRect();
            const wr = wrapper.getBoundingClientRect();
            if (isHidden || (r.width === 0 && r.height === 0 && wr.width === 0 && wr.height === 0)) return useSemantic;
            if (r.width > 36 || r.height > 44 || wr.width > 44 || wr.height > 44) return false;
            if (!useSemantic) {
              const bcs = window.getComputedStyle(b);
              const innerDot = b.firstElementChild;
              const ics = innerDot ? window.getComputedStyle(innerDot) : null;
              const hasBg = (bcs.backgroundColor && bcs.backgroundColor !== 'rgba(0, 0, 0, 0)' && bcs.backgroundColor !== 'transparent') ||
                (ics && ics.backgroundColor && ics.backgroundColor !== 'rgba(0, 0, 0, 0)' && ics.backgroundColor !== 'transparent');
              const isRound = parseFloat(bcs.borderRadius || '0') > 0 || (ics && parseFloat(ics.borderRadius || '0') > 0);
              return bcs.cursor === 'pointer' || window.getComputedStyle(wrapper).cursor === 'pointer' || (hasBg && isRound);
            }
            return true;
          });
          if (!looksLikeDots) continue;

          let isVertical = cs.flexDirection === 'column' || cs.display === 'grid';
          if (!isHidden && buttons.length >= 2) {
            const r0 = allKids[0].getBoundingClientRect();
            const r1 = allKids[1].getBoundingClientRect();
            if (r1.top > r0.top + 1) isVertical = true;
            else if (Math.abs(r1.top - r0.top) <= 6) isVertical = false;
          }
          if (!isVertical) continue;

          const visible = !isHidden;
          const insideHostBonus = root === host ? 150 : 0;
          const leftProximity = visible ? Math.max(0, 80 - Math.abs(rect.left - hostRect.left)) : 0;
          const score = buttons.length * 10 + (visible ? 500 : 0) + (useSemantic ? 120 : 0) + insideHostBonus + leftProximity;
          if (score > bestScore) {
            bestScore = score;
            best = { container, buttons, rect, visible };
          }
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

    const getPaneKey = (host) => {
      return location.pathname + location.search + '|' + (host.getAttribute('data-conversation-id') || '');
    };

    const resolveCurrentIndex = (host, dots, steps, sc) => {
      const st = getPaneState(host);
      const total = dots ? dots.buttons.length : steps.length;
      if (total <= 0) return -1;

      const pk = getPaneKey(host);
      if (pk !== st.lastKey) {
        st.lastKey = pk;
        st.trackedIdx = -1;
        st.lastDotsCount = dots ? dots.buttons.length : -1;
        st.jumpedToCurrentTop = false;
      } else if (dots && st.lastDotsCount > 0 && total !== st.lastDotsCount) {
        const delta = total - st.lastDotsCount;
        // Older turns loaded at the top: keep pointer anchored on the exact same turn
        if (delta > 0 && st.trackedIdx >= 0) {
          st.trackedIdx = Math.min(total - 1, st.trackedIdx + delta);
        } else if (delta < 0 && st.trackedIdx >= total) {
          st.trackedIdx = -1;
        }
        st.lastDotsCount = total;
      } else if (dots) {
        st.lastDotsCount = total;
      }

      // 1) Keep our tracked index rock-solid across clicks & pauses (never jump via scroll ratio!)
      const recentClick = Date.now() - st.lastNavClickAt < 1200;
      if (st.trackedIdx >= 0 && st.trackedIdx < total && recentClick) {
        return st.trackedIdx;
      }

      // 2) Trust explicit active dot state if Antigravity marks one
      if (dots) {
        const attrIdx = getActiveDotIndex(dots);
        if (attrIdx >= 0 && attrIdx < total) {
          st.trackedIdx = attrIdx;
          return attrIdx;
        }
      }

      // 3) Match rendered user-input-step ONLY when it maps 1-to-1 with dots (or no dots exist)
      if (steps.length > 0 && (!dots || steps.length === total)) {
        const stepIdx = getCurrentStepIndex(steps, sc);
        if (stepIdx >= 0 && stepIdx < total) {
          st.trackedIdx = stepIdx;
          return stepIdx;
        }
      }

      // 4) Reuse valid tracked index indefinitely inside the same conversation
      if (st.trackedIdx >= 0 && st.trackedIdx < total) return st.trackedIdx;

      // 5) First-click-only fallback when nothing else matched
      if (sc && sc.scrollHeight > sc.clientHeight) {
        const ratio = Math.max(0, Math.min(1, sc.scrollTop / (sc.scrollHeight - sc.clientHeight)));
        const est = Math.round(ratio * (total - 1));
        st.trackedIdx = est;
        return est;
      }

      st.trackedIdx = total - 1;
      return st.trackedIdx;
    };

    const navigatePaneTurn = (host, dir) => {
      if (!host || !host.isConnected) return;
      const st = getPaneState(host);
      const dots = findNativeDots(host);
      const steps = getUserSteps(host);
      const sc = findScrollContainer(host);
      const distFromBottom = sc ? (sc.scrollHeight - sc.scrollTop - sc.clientHeight) : 0;

      let isBelowLatestPrompt = false;
      if (steps.length) {
        const lastStep = steps[steps.length - 1];
        const viewTop = sc ? sc.getBoundingClientRect().top : host.getBoundingClientRect().top;
        if (lastStep.getBoundingClientRect().top < viewTop - 60) {
          isBelowLatestPrompt = true;
        }
      }

      if (dots && dots.buttons.length) {
        const total = dots.buttons.length;
        const activeIdx = resolveCurrentIndex(host, dots, steps, sc);
        st.lastNavClickAt = Date.now();

        if (dir === 'up') {
          if (activeIdx === total - 1 && isBelowLatestPrompt && !st.jumpedToCurrentTop) {
            st.jumpedToCurrentTop = true;
            st.trackedIdx = activeIdx;
            dots.buttons[activeIdx].click();
            return;
          }
          st.jumpedToCurrentTop = true;
          const targetIdx = Math.max(0, activeIdx - 1);
          st.trackedIdx = targetIdx;
          dots.buttons[targetIdx].click();
          return;
        } else {
          if (activeIdx >= total - 1) {
            st.jumpedToCurrentTop = false;
            st.trackedIdx = total - 1;
            if (sc && distFromBottom > 40) sc.scrollTo({ top: sc.scrollHeight, behavior: 'smooth' });
            return;
          }
          st.jumpedToCurrentTop = true;
          const targetIdx = Math.min(total - 1, activeIdx + 1);
          st.trackedIdx = targetIdx;
          dots.buttons[targetIdx].click();
          return;
        }
      }

      if (!steps.length) return;
      const curIdx = resolveCurrentIndex(host, null, steps, sc);
      st.lastNavClickAt = Date.now();
      if (dir === 'up') {
        if (curIdx === steps.length - 1 && isBelowLatestPrompt && !st.jumpedToCurrentTop) {
          st.jumpedToCurrentTop = true;
          st.trackedIdx = curIdx;
          steps[curIdx].scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        if (curIdx <= 0 && sc) {
          // Hit topmost loaded turn: scroll container to top to trigger history lazy-loading
          st.trackedIdx = 0;
          sc.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        st.jumpedToCurrentTop = true;
        const targetIdx = Math.max(0, curIdx - 1);
        st.trackedIdx = targetIdx;
        steps[targetIdx].scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        if (curIdx >= steps.length - 1) {
          st.jumpedToCurrentTop = false;
          st.trackedIdx = steps.length - 1;
          if (sc && distFromBottom > 40) sc.scrollTo({ top: sc.scrollHeight, behavior: 'smooth' });
          return;
        }
        st.jumpedToCurrentTop = true;
        const targetIdx = Math.min(steps.length - 1, curIdx + 1);
        st.trackedIdx = targetIdx;
        steps[targetIdx].scrollIntoView({ behavior: 'smooth', block: 'start' });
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

      // Remove pills whose host vanished or is no longer a valid chat pane
      document.querySelectorAll('.agy-turn-nav').forEach((pill) => {
        if (!pill.parentElement || !hostSet.has(pill.parentElement)) pill.remove();
      });
      document.querySelectorAll('[data-agy-nav-host]').forEach((el) => {
        if (!hostSet.has(el)) el.removeAttribute('data-agy-nav-host');
      });

      // Ensure every active chat pane has its own anchored pill
      hosts.forEach((host) => {
        if (window.getComputedStyle(host).position === 'static') {
          host.setAttribute('data-agy-nav-host', '1');
        }
        const existing = Array.from(host.children).find((el) => el.classList && el.classList.contains('agy-turn-nav'));
        if (!existing) {
          host.appendChild(createPillForHost(host));
        }
      });
    };

    const scheduleMount = () => {
      if (!getCfg().turnNav) return;
      if (syncTimer) return;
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
