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
  (function initAgyChatToolsV2() {
    const TURN_NAV_VER = 'v1';
    if (window.__AGY_TURN_NAV_VER__ === TURN_NAV_VER) {
      if (window.__AGY_SYNC_CHAT_TOOLS__) window.__AGY_SYNC_CHAT_TOOLS__();
      return;
    }
    // Tear down any previous version cleanly
    if (typeof window.__AGY_TURN_NAV_CLEANUP__ === 'function') {
      try { window.__AGY_TURN_NAV_CLEANUP__(); } catch (_) {}
    }
    window.__AGY_TURN_NAV_VER__ = TURN_NAV_VER;

    const getCfg = () => window.__ANTIGRAVITY_CONFIG__ || {};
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

    window.__AGY_PLAY_RESP_SOUND__ = () => {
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
    let soundTimerId = null;
    let wasBusy = false;
    let lastPlay = 0;
    let completeTimer = null;

    const composerBusy = () => {
      try {
        if (document.querySelector('[data-testid="send-button-loading"], [data-testid="send-button-pending"], [data-testid="input-cancel-button"]')) return true;
        const box = document.querySelector('[data-testid="agent-input-box"]');
        return Boolean(box && box.querySelector('[data-testid*="stop"], [aria-label*="Stop" i], [aria-label*="Cancel" i]'));
      } catch (_) { return false; }
    };

    const syncSoundTimer = () => {
      const want = Boolean(getCfg().respSound);
      if (want && !soundTimerId) {
        soundTimerId = setInterval(() => {
          if (!getCfg().respSound) { syncSoundTimer(); return; }
          try {
            const busy = composerBusy();
            if (busy) {
              wasBusy = true;
              if (completeTimer) { clearTimeout(completeTimer); completeTimer = null; }
            } else if (wasBusy) {
              wasBusy = false;
              if (!completeTimer) {
                completeTimer = setTimeout(() => {
                  completeTimer = null;
                  if (composerBusy() || !getCfg().respSound) return;
                  const now = Date.now();
                  if (now - lastPlay < 1200) return;
                  lastPlay = now;
                  window.__AGY_PLAY_RESP_SOUND__();
                }, 850);
              }
            }
          } catch (_) {}
        }, 650);
      } else if (!want && soundTimerId) {
        clearInterval(soundTimerId);
        soundTimerId = null;
        wasBusy = false;
        if (completeTimer) { clearTimeout(completeTimer); completeTimer = null; }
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
    const getUserSteps = () => Array.from(document.querySelectorAll('[data-testid="user-input-step"]'));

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

    // Detect Antigravity's native vertical dot timeline (works even if CSS-hidden on narrow widths)
    const findNativeDots = () => {
      const root = document.querySelector('[data-testid="conversation-view"]') || document.querySelector('main') || document.body;
      const candidates = root.querySelectorAll('div, nav, aside, ul');
      let best = null;
      for (let i = 0; i < candidates.length; i++) {
        const container = candidates[i];
        if (container.closest('#antigravity-ui-popup, #agy-turn-nav, [role="navigation"][aria-label="Sidebar"], [data-testid="agent-input-box"]')) continue;
        const kids = Array.from(container.children).filter((el) => {
          const tag = el.tagName;
          return tag === 'BUTTON' || tag === 'A' || el.getAttribute('role') === 'button' || (tag === 'LI' && el.querySelector('button'));
        });
        if (kids.length < 2 || kids.length > 200) continue;
        const buttons = kids.map((el) => (el.tagName === 'LI' ? (el.querySelector('button') || el) : el));
        const cs = window.getComputedStyle(container);
        const isVertical = cs.flexDirection === 'column' || cs.display === 'grid' || (buttons[0].getBoundingClientRect && buttons[1].getBoundingClientRect && buttons[0].getBoundingClientRect().top !== buttons[1].getBoundingClientRect().top);
        if (!isVertical) continue;
        // Native dots are compact markers, not text rows
        const looksLikeDots = buttons.every((b) => {
          const txt = (b.textContent || '').trim();
          if (txt.length > 2) return false;
          const r = b.getBoundingClientRect();
          if (r.width === 0 && r.height === 0) return true; // CSS-hidden dot in narrow mode
          return r.width <= 32 && r.height <= 42;
        });
        if (!looksLikeDots) continue;
        const rect = container.getBoundingClientRect();
        const visible = rect.width > 0 && rect.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity || '1') > 0.05;
        if (!best || buttons.length > best.buttons.length) {
          best = { container, buttons, rect, visible };
        }
      }
      return best;
    };

    const getCurrentStepIndex = (steps, sc) => {
      if (!steps.length) return -1;
      const viewTop = (sc ? sc.getBoundingClientRect().top : 0) + 120;
      let idx = 0;
      for (let i = 0; i < steps.length; i++) {
        if (steps[i].getBoundingClientRect().top <= viewTop) idx = i;
        else break;
      }
      return idx;
    };

    const getActiveDotIndex = (dotsInfo) => {
      if (!dotsInfo) return -1;
      const { buttons } = dotsInfo;
      for (let i = 0; i < buttons.length; i++) {
        const b = buttons[i];
        if (b.getAttribute('aria-current') === 'true' || b.getAttribute('aria-selected') === 'true' || b.dataset.active === 'true') {
          return i;
        }
      }
      return -1;
    };

    // Remember whether the user already jumped up to the current turn's prompt
    let jumpedToCurrentTop = false;
    let navResizeBound = false;

    const positionTurnNav = (pill) => {
      if (!pill) return;
      const dots = findNativeDots();
      if (dots && dots.visible) {
        const centerY = Math.round(dots.rect.top + dots.rect.height / 2);
        const clampedY = Math.max(96, Math.min(window.innerHeight - 130, centerY));
        pill.style.left = Math.round(dots.rect.right + 10) + 'px';
        pill.style.top = clampedY + 'px';
        pill.style.right = 'auto';
        return;
      }
      // Narrow / vertical monitor (dots hidden): dock cleanly beside left edge of chat column
      const chatEl = document.querySelector('[data-testid="conversation-view"]') || document.querySelector('main');
      const cRect = chatEl ? chatEl.getBoundingClientRect() : null;
      const leftPx = cRect && cRect.left >= 0 ? Math.round(cRect.left + 8) : 12;
      const centerY = Math.round(window.innerHeight * 0.56);
      pill.style.left = Math.max(6, leftPx) + 'px';
      pill.style.top = Math.max(96, Math.min(window.innerHeight - 130, centerY)) + 'px';
      pill.style.right = 'auto';
    };

    const navigateTurn = (dir) => {
      const dots = findNativeDots();
      const steps = getUserSteps();
      const sc = findScrollContainer();

      // Determine whether we are scrolled below the start of the latest turn's prompt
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
        let activeIdx = getActiveDotIndex(dots);
        if (activeIdx < 0 && steps.length === total) {
          activeIdx = getCurrentStepIndex(steps, sc);
        }
        if (activeIdx < 0) activeIdx = total - 1;

        if (dir === 'up') {
          // Smart first ↑: if on the latest turn and scrolled down into its AI reply, click the active/last dot first!
          if (activeIdx === total - 1 && isBelowLatestPrompt && !jumpedToCurrentTop) {
            jumpedToCurrentTop = true;
            dots.buttons[activeIdx].click();
            return;
          }
          jumpedToCurrentTop = true;
          const targetIdx = Math.max(0, activeIdx - 1);
          dots.buttons[targetIdx].click();
          return;
        } else {
          if (activeIdx >= total - 1) {
            jumpedToCurrentTop = false;
            if (sc) sc.scrollTo({ top: sc.scrollHeight, behavior: 'smooth' });
            return;
          }
          jumpedToCurrentTop = true;
          const targetIdx = Math.min(total - 1, activeIdx + 1);
          dots.buttons[targetIdx].click();
          return;
        }
      }

      // Fallback when native dots are not in DOM at all
      if (!steps.length) return;
      const curIdx = getCurrentStepIndex(steps, sc);
      if (dir === 'up') {
        if (curIdx === steps.length - 1 && isBelowLatestPrompt && !jumpedToCurrentTop) {
          jumpedToCurrentTop = true;
          steps[curIdx].scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        jumpedToCurrentTop = true;
        const targetIdx = Math.max(0, curIdx - 1);
        steps[targetIdx].scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        if (curIdx >= steps.length - 1) {
          jumpedToCurrentTop = false;
          if (sc) sc.scrollTo({ top: sc.scrollHeight, behavior: 'smooth' });
          return;
        }
        jumpedToCurrentTop = true;
        steps[Math.min(steps.length - 1, curIdx + 1)].scrollIntoView({ behavior: 'smooth', block: 'start' });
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
      const hasTurns = Boolean(document.querySelector('[data-testid="conversation-view"]') || getUserSteps().length);
      pill.hidden = !hasTurns;
      if (hasTurns) positionTurnNav(pill);
    };

    window.__AGY_TURN_NAV_CLEANUP__ = () => {
      if (soundTimerId) { clearInterval(soundTimerId); soundTimerId = null; }
      if (completeTimer) { clearTimeout(completeTimer); completeTimer = null; }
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
