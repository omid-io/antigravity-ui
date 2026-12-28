/**
 * Modular Chat Tools & Response Sound for Antigravity UI Studio (Group 3)
 * - chatNavBar: Floating message scroll navigator (Top / Prev / Next / Bottom)
 * - quickEditBtn: Quick edit button on user messages (loads directly into composer)
 * - quickReplyBtn: Quick reply / quote button on user & AI messages
 * - respSound: Plays assets/notify.mp3 (or WebAudio chime fallback) when AI finishes replying
 *
 * B7 Fix: Zero background setInterval timers run when features are disabled.
 */

export function getChatToolsCss() {
  return `
    /* Group 3: Chat Scroll Navigator */
    #agy-chat-nav-bar {
      position: fixed;
      right: 18px;
      bottom: 108px;
      z-index: 99990;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 3px;
      padding: 5px 4px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.88);
      border: 1px solid rgba(15, 23, 42, 0.14);
      box-shadow: 0 8px 24px rgba(15, 23, 42, 0.14);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      direction: ltr !important;
      user-select: none;
    }
    html[data-ag-fa="1"][data-ag-layout="rtl"] #agy-chat-nav-bar {
      right: auto !important;
      left: var(--ag-nav-bar-left, 16px) !important;
    }
    .theme-dark #agy-chat-nav-bar,
    .dark #agy-chat-nav-bar,
    body.dark #agy-chat-nav-bar,
    body.theme-dark #agy-chat-nav-bar,
    html.dark #agy-chat-nav-bar,
    html.theme-dark #agy-chat-nav-bar {
      background: rgba(24, 32, 48, 0.78);
      border-color: rgba(148, 163, 184, 0.24);
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.42);
    }
    html[data-ag-global-theme="liquid-glass"] #agy-chat-nav-bar,
    html[data-ag-global-theme="glassmorphism"] #agy-chat-nav-bar,
    html[data-ag-global-theme="apple"] #agy-chat-nav-bar {
      backdrop-filter: blur(22px) saturate(165%) !important;
      -webkit-backdrop-filter: blur(22px) saturate(165%) !important;
    }
    #agy-chat-nav-bar[hidden] { display: none !important; }
    #agy-chat-nav-bar button {
      width: 26px;
      height: 26px;
      border-radius: 999px;
      border: none;
      background: transparent;
      color: #334155;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      font-size: 13px;
      line-height: 1;
      transition: background-color 0.14s ease, color 0.14s ease;
    }
    .theme-dark #agy-chat-nav-bar button,
    .dark #agy-chat-nav-bar button,
    body.dark #agy-chat-nav-bar button,
    body.theme-dark #agy-chat-nav-bar button { color: #e2e8f0 !important; }
    #agy-chat-nav-bar button:hover {
      background: rgba(59, 130, 246, 0.18);
      color: #1d4ed8;
    }
    .theme-dark #agy-chat-nav-bar button:hover,
    .dark #agy-chat-nav-bar button:hover,
    body.dark #agy-chat-nav-bar button:hover,
    body.theme-dark #agy-chat-nav-bar button:hover {
      background: rgba(96, 165, 250, 0.24);
      color: #f8fafc;
    }
    #agy-chat-nav-count {
      font-size: 9.5px;
      font-weight: 600;
      color: #64748b;
      padding: 2px 3px;
      line-height: 1.1;
      font-variant-numeric: tabular-nums;
      direction: ltr !important;
    }
    .theme-dark #agy-chat-nav-count,
    .dark #agy-chat-nav-count,
    body.dark #agy-chat-nav-count,
    body.theme-dark #agy-chat-nav-count { color: #cbd5e1 !important; }

    /* Group 3: Quick Edit & Quick Reply Buttons */
    .agy-quick-edit-btn,
    .agy-quick-reply-btn {
      display: inline-flex !important;
      align-items: center !important;
      gap: 4px !important;
      height: 22px !important;
      padding: 0 7px !important;
      border-radius: 999px !important;
      border: 1px solid rgba(15, 23, 42, 0.14) !important;
      background: rgba(255, 255, 255, 0.78) !important;
      color: #334155 !important;
      font-size: 11px !important;
      font-weight: 500 !important;
      line-height: 1 !important;
      cursor: pointer !important;
      opacity: 0.82 !important;
      transition: opacity 0.15s ease, background-color 0.15s ease, border-color 0.15s ease !important;
      pointer-events: auto !important;
    }
    .theme-dark .agy-quick-edit-btn,
    .dark .agy-quick-edit-btn,
    body.dark .agy-quick-edit-btn,
    body.theme-dark .agy-quick-edit-btn,
    .theme-dark .agy-quick-reply-btn,
    .dark .agy-quick-reply-btn,
    body.dark .agy-quick-reply-btn,
    body.theme-dark .agy-quick-reply-btn {
      background: rgba(30, 41, 59, 0.76) !important;
      border-color: rgba(148, 163, 184, 0.24) !important;
      color: #e2e8f0 !important;
    }
    .agy-quick-edit-btn:hover {
      opacity: 1 !important;
      border-color: rgba(59, 130, 246, 0.52) !important;
      background: rgba(59, 130, 246, 0.16) !important;
    }
    .agy-quick-reply-btn:hover {
      opacity: 1 !important;
      border-color: rgba(16, 185, 129, 0.55) !important;
      background: rgba(16, 185, 129, 0.16) !important;
    }
    .agy-quick-edit-fallback-row {
      display: flex !important;
      justify-content: flex-end !important;
      gap: 6px !important;
      margin-top: 4px !important;
      width: 100% !important;
    }
    .agy-quick-reply-row-ai {
      display: flex !important;
      justify-content: flex-start !important;
      gap: 6px !important;
      margin-top: 6px !important;
      width: 100% !important;
    }
    [data-testid="user-input-step"] [data-testid="user-message-actions"] {
      gap: 4px !important;
    }

    /* Group 3: Reply & Edit Banners */
    #agy-reply-banner,
    #agy-edit-banner {
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      gap: 8px !important;
      margin: 0 0 6px 0 !important;
      padding: 7px 10px !important;
      border-radius: 10px !important;
      font-size: 11.5px !important;
      line-height: 1.4 !important;
      max-width: 100% !important;
      box-sizing: border-box !important;
      backdrop-filter: blur(12px) !important;
      -webkit-backdrop-filter: blur(12px) !important;
    }
    #agy-reply-banner {
      background: rgba(59, 130, 246, 0.1) !important;
      border: 1px solid rgba(59, 130, 246, 0.28) !important;
      border-inline-start: 3px solid #3b82f6 !important;
      color: #1e293b !important;
    }
    .theme-dark #agy-reply-banner,
    .dark #agy-reply-banner,
    body.dark #agy-reply-banner,
    body.theme-dark #agy-reply-banner {
      background: rgba(59, 130, 246, 0.16) !important;
      border-color: rgba(96, 165, 250, 0.34) !important;
      border-inline-start-color: #60a5fa !important;
      color: #e2e8f0 !important;
    }
    #agy-edit-banner {
      background: rgba(245, 158, 11, 0.12) !important;
      border: 1px solid rgba(245, 158, 11, 0.34) !important;
      border-inline-start: 3px solid #f59e0b !important;
      color: #78350f !important;
    }
    .theme-dark #agy-edit-banner,
    .dark #agy-edit-banner,
    body.dark #agy-edit-banner,
    body.theme-dark #agy-edit-banner {
      background: rgba(245, 158, 11, 0.16) !important;
      border-color: rgba(251, 191, 36, 0.36) !important;
      border-inline-start-color: #fbbf24 !important;
      color: #fef3c7 !important;
    }
    #agy-reply-banner .agy-banner-body,
    #agy-edit-banner .agy-banner-body {
      flex: 1 1 auto !important;
      min-width: 0 !important;
      display: flex !important;
      flex-direction: column !important;
      gap: 2px !important;
    }
    #agy-reply-banner .agy-banner-who { font-size: 10.5px !important; font-weight: 600 !important; color: #2563eb !important; }
    .theme-dark #agy-reply-banner .agy-banner-who,
    .dark #agy-reply-banner .agy-banner-who { color: #93c5fd !important; }
    #agy-edit-banner .agy-banner-who { font-size: 10.5px !important; font-weight: 600 !important; color: #b45309 !important; }
    .theme-dark #agy-edit-banner .agy-banner-who,
    .dark #agy-edit-banner .agy-banner-who { color: #fcd34d !important; }
    .agy-banner-snippet {
      white-space: nowrap !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
      opacity: 0.88 !important;
      unicode-bidi: plaintext !important;
    }
    .agy-banner-close {
      flex: 0 0 auto !important;
      width: 22px !important;
      height: 22px !important;
      border-radius: 6px !important;
      border: none !important;
      background: transparent !important;
      color: inherit !important;
      cursor: pointer !important;
      font-size: 14px !important;
      line-height: 1 !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      opacity: 0.72 !important;
    }
    .agy-banner-close:hover { opacity: 1 !important; background: rgba(148, 163, 184, 0.22) !important; }
    #agy-chat-toast {
      position: fixed;
      bottom: 104px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 99999;
      padding: 6px 12px;
      border-radius: 999px;
      background: rgba(15, 23, 42, 0.9);
      color: #f8fafc;
      font-size: 11.5px;
      font-weight: 500;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28);
      pointer-events: none;
    }
  `;
}

export function getChatToolsRuntimeJs(soundDataUrl = '') {
  const safeSoundUrl = JSON.stringify(soundDataUrl || '');
  return `
  (function initAgyChatTools() {
    if (window.__AGY_CHAT_TOOLS_INSTALLED__) {
      if (window.__AGY_SYNC_CHAT_TOOLS__) window.__AGY_SYNC_CHAT_TOOLS__();
      return;
    }
    window.__AGY_CHAT_TOOLS_INSTALLED__ = true;

    const getCfg = () => window.__ANTIGRAVITY_CONFIG__ || {};
    const isFaUi = () => {
      const c = getCfg();
      return String(c.uiLang || 'en').toLowerCase() === 'fa';
    };

    const showToast = (msg) => {
      try {
        let el = document.getElementById('agy-chat-toast');
        if (!el) {
          el = document.createElement('div');
          el.id = 'agy-chat-toast';
          document.body.appendChild(el);
        }
        el.textContent = msg;
        clearTimeout(el.__t);
        el.__t = setTimeout(() => { if (el.parentNode) el.remove(); }, 2400);
      } catch (_) {}
    };

    // --- Response End Sound (B7: timer runs ONLY when respSound === true) ---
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

    // --- DOM Helpers for Chat Tools ---
    const getComposerEl = () => {
      const box = document.querySelector('[data-testid="agent-input-box"]') || document;
      return box.querySelector('[contenteditable="true"], textarea');
    };

    const setComposerText = (text, append = false) => {
      const comp = getComposerEl();
      if (!comp) return false;
      comp.focus();
      if (comp.tagName === 'TEXTAREA') {
        const next = append && comp.value ? (comp.value.trimEnd() + '\\n\\n' + text) : text;
        const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value')?.set;
        if (setter) setter.call(comp, next); else comp.value = next;
        comp.dispatchEvent(new Event('input', { bubbles: true }));
        return true;
      }
      const next = append && comp.innerText?.trim() ? (comp.innerText.trimEnd() + '\\n\\n' + text) : text;
      try {
        const sel = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(comp);
        sel.removeAllRanges();
        sel.addRange(range);
        document.execCommand('insertText', false, next);
      } catch (_) {
        comp.textContent = next;
        comp.dispatchEvent(new Event('input', { bubbles: true }));
      }
      return true;
    };

    const extractCleanText = (el) => {
      if (!el) return '';
      const clone = el.cloneNode(true);
      clone.querySelectorAll('[data-testid="thinking-collapsible-content"], .agy-quick-edit-btn, .agy-quick-reply-btn, .agy-quick-edit-fallback-row, .agy-quick-reply-row-ai, [data-testid="user-message-actions"], button, svg, script, style').forEach((n) => n.remove());
      return (clone.innerText || clone.textContent || '').trim();
    };

    const findScrollContainer = () => {
      const root = document.querySelector('[data-testid="conversation-view"]') || document.querySelector('main') || document.body;
      let best = null;
      let bestScore = 0;
      const nodes = root.querySelectorAll('div, section, ul');
      for (let i = 0; i < nodes.length; i++) {
        const el = nodes[i];
        if (el.closest('#antigravity-ui-popup, #agy-chat-nav-bar, [role="navigation"][aria-label="Sidebar"]')) continue;
        const sh = el.scrollHeight, ch = el.clientHeight;
        if (sh <= ch + 40 || ch < 120) continue;
        const cs = window.getComputedStyle(el);
        if (cs.overflowY === 'auto' || cs.overflowY === 'scroll') {
          const score = sh - ch;
          if (score > bestScore) { bestScore = score; best = el; }
        }
      }
      return best;
    };

    const getMessageNodes = () => {
      const all = Array.from(document.querySelectorAll('[data-testid="user-input-step"], [data-testid="agent-message-bubble"], [data-testid="agent-response"]'));
      return all.filter((el) => !all.some((o) => o !== el && o.contains(el)));
    };

    const removeBanner = (id) => {
      const b = document.getElementById(id);
      if (b) b.remove();
    };

    const showBanner = (id, who, snippet, onClose) => {
      removeBanner(id);
      const box = document.querySelector('[data-testid="agent-input-box"]');
      if (!box || !box.parentElement) return;
      const b = document.createElement('div');
      b.id = id;
      const body = document.createElement('div');
      body.className = 'agy-banner-body';
      const whoEl = document.createElement('div');
      whoEl.className = 'agy-banner-who';
      whoEl.textContent = who;
      const snEl = document.createElement('div');
      snEl.className = 'agy-banner-snippet';
      snEl.textContent = snippet;
      body.appendChild(whoEl);
      body.appendChild(snEl);
      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'agy-banner-close';
      closeBtn.textContent = '×';
      closeBtn.addEventListener('click', () => { removeBanner(id); if (onClose) onClose(); });
      b.appendChild(body);
      b.appendChild(closeBtn);
      box.parentElement.insertBefore(b, box);
    };

    // --- Quick Edit ---
    const attachEditButtons = () => {
      const enabled = Boolean(getCfg().quickEditBtn);
      if (!enabled) {
        document.querySelectorAll('.agy-quick-edit-btn').forEach((n) => n.remove());
        document.querySelectorAll('.agy-quick-edit-fallback-row').forEach((r) => { if (!r.children.length) r.remove(); });
        removeBanner('agy-edit-banner');
        return;
      }
      const label = isFaUi() ? 'ویرایش' : 'Edit';
      const tip = isFaUi() ? 'ویرایش سریع در کادر پیام' : 'Edit message directly in composer';
      document.querySelectorAll('[data-testid="user-input-step"]').forEach((step) => {
        if (step.querySelector('.agy-quick-edit-btn')) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'agy-quick-edit-btn';
        btn.setAttribute('title', tip);
        btn.setAttribute('aria-label', label);
        btn.innerHTML = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg><span>' + label + '</span>';
        btn.addEventListener('click', (e) => {
          e.preventDefault(); e.stopPropagation();
          const txt = extractCleanText(step);
          if (!txt) { showToast(isFaUi() ? 'متن پیام خوانده نشد.' : 'Could not read message text.'); return; }
          if (setComposerText(txt, false)) {
            showBanner('agy-edit-banner', isFaUi() ? 'ویرایش پیام' : 'Editing message', txt.slice(0, 110));
          }
        });
        const actions = step.querySelector('[data-testid="user-message-actions"]');
        if (actions) actions.appendChild(btn);
        else {
          let row = step.querySelector('.agy-quick-edit-fallback-row');
          if (!row) { row = document.createElement('div'); row.className = 'agy-quick-edit-fallback-row'; step.appendChild(row); }
          row.appendChild(btn);
        }
      });
    };

    // --- Quick Reply / Quote ---
    const makeReplyBtn = (el, isUser) => {
      const label = isFaUi() ? 'پاسخ' : 'Reply';
      const tip = isFaUi() ? 'پاسخ با نقل‌قول' : 'Reply with quote';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'agy-quick-reply-btn';
      btn.setAttribute('title', tip);
      btn.setAttribute('aria-label', label);
      btn.innerHTML = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 17 4 12 9 7"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/></svg><span>' + label + '</span>';
      btn.addEventListener('click', (e) => {
        e.preventDefault(); e.stopPropagation();
        const txt = extractCleanText(el);
        if (!txt) { showToast(isFaUi() ? 'متن پیام خوانده نشد.' : 'Could not read message text.'); return; }
        const snippet = txt.length > 220 ? txt.slice(0, 220) + '…' : txt;
        const quote = snippet.split('\\n').map((l) => '> ' + l).join('\\n') + '\\n\\n';
        if (setComposerText(quote, true)) {
          const who = isUser ? (isFaUi() ? 'نقل‌قول از پیام شما' : 'Quoting your message') : (isFaUi() ? 'نقل‌قول از پاسخ' : 'Quoting reply');
          showBanner('agy-reply-banner', who, snippet.replace(/\\n/g, ' '));
        }
      });
      return btn;
    };

    const attachReplyButtons = () => {
      const enabled = Boolean(getCfg().quickReplyBtn);
      if (!enabled) {
        document.querySelectorAll('.agy-quick-reply-btn, .agy-quick-reply-row-ai').forEach((n) => n.remove());
        document.querySelectorAll('.agy-quick-edit-fallback-row').forEach((r) => { if (!r.children.length) r.remove(); });
        removeBanner('agy-reply-banner');
        return;
      }
      document.querySelectorAll('[data-testid="user-input-step"]').forEach((step) => {
        if (step.querySelector('.agy-quick-reply-btn')) return;
        const btn = makeReplyBtn(step, true);
        const actions = step.querySelector('[data-testid="user-message-actions"]');
        if (actions) actions.appendChild(btn);
        else {
          let row = step.querySelector('.agy-quick-edit-fallback-row');
          if (!row) { row = document.createElement('div'); row.className = 'agy-quick-edit-fallback-row'; step.appendChild(row); }
          row.appendChild(btn);
        }
      });
      const rawAi = Array.from(document.querySelectorAll('[data-testid="agent-message-bubble"], [data-testid="agent-response"]'));
      const aiMsgs = rawAi.filter((el) => !rawAi.some((o) => o !== el && o.contains(el)));
      aiMsgs.forEach((msgEl) => {
        if (msgEl.querySelector('.agy-quick-reply-btn')) return;
        const row = document.createElement('div');
        row.className = 'agy-quick-reply-row-ai';
        row.appendChild(makeReplyBtn(msgEl, false));
        msgEl.appendChild(row);
      });
    };

    // --- Quick Nav Bar ---
    const ensureNavBar = () => {
      const enabled = Boolean(getCfg().chatNavBar);
      let bar = document.getElementById('agy-chat-nav-bar');
      if (!enabled) { if (bar) bar.remove(); return null; }
      if (!bar) {
        bar = document.createElement('div');
        bar.id = 'agy-chat-nav-bar';
        bar.setAttribute('aria-label', 'Chat scroll navigator');
        bar.innerHTML =
          '<button type="button" data-act="top" title="First message">⤒</button>' +
          '<button type="button" data-act="prev" title="Previous message">↑</button>' +
          '<span id="agy-chat-nav-count">–</span>' +
          '<button type="button" data-act="next" title="Next message">↓</button>' +
          '<button type="button" data-act="bottom" title="Latest message">⤓</button>';
        bar.addEventListener('click', (e) => {
          const b = e.target && e.target.closest ? e.target.closest('button[data-act]') : null;
          if (!b) return;
          e.preventDefault(); e.stopPropagation();
          const act = b.getAttribute('data-act');
          const sc = findScrollContainer();
          const msgs = getMessageNodes();
          if (act === 'top' && sc) sc.scrollTo({ top: 0, behavior: 'smooth' });
          else if (act === 'bottom' && sc) sc.scrollTo({ top: sc.scrollHeight, behavior: 'smooth' });
          else if (act === 'prev' && msgs.length) {
            const viewTop = sc ? sc.getBoundingClientRect().top : 0;
            let target = msgs[0];
            for (let i = msgs.length - 1; i >= 0; i--) {
              if (msgs[i].getBoundingClientRect().top < viewTop - 24) { target = msgs[i]; break; }
            }
            try { target.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (_) {}
          } else if (act === 'next' && msgs.length) {
            const viewTop = sc ? sc.getBoundingClientRect().top : 0;
            let target = msgs[msgs.length - 1];
            for (let i = 0; i < msgs.length; i++) {
              if (msgs[i].getBoundingClientRect().top > viewTop + 48) { target = msgs[i]; break; }
            }
            try { target.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (_) {}
          }
        });
        document.body.appendChild(bar);
      }
      return bar;
    };

    const updateNavBar = () => {
      const bar = ensureNavBar();
      if (!bar) return;
      const msgs = getMessageNodes();
      const sc = findScrollContainer();
      if (!msgs.length && !sc) { bar.hidden = true; return; }
      bar.hidden = !document.querySelector('[data-testid="conversation-view"]') && msgs.length < 2;
      const countEl = bar.querySelector('#agy-chat-nav-count');
      if (countEl && msgs.length) {
        const refY = (sc ? sc.getBoundingClientRect().top : 0) + 120;
        let idx = 1;
        for (let i = 0; i < msgs.length; i++) {
          if (msgs[i].getBoundingClientRect().top <= refY) idx = i + 1;
          else break;
        }
        countEl.textContent = idx + '/' + msgs.length;
      } else if (countEl) {
        countEl.textContent = '–';
      }
    };

    const refreshAll = () => {
      attachEditButtons();
      attachReplyButtons();
      updateNavBar();
    };

    let toolsTimerId = null;
    const syncToolsTimer = () => {
      const c = getCfg();
      const anyEnabled = Boolean(c.chatNavBar || c.quickEditBtn || c.quickReplyBtn);
      refreshAll();
      if (anyEnabled && !toolsTimerId) {
        toolsTimerId = setInterval(() => {
          const cur = getCfg();
          if (!cur.chatNavBar && !cur.quickEditBtn && !cur.quickReplyBtn) {
            syncToolsTimer();
            return;
          }
          refreshAll();
        }, 1200);
      } else if (!anyEnabled && toolsTimerId) {
        clearInterval(toolsTimerId);
        toolsTimerId = null;
      }
    };

    window.__AGY_SYNC_CHAT_TOOLS__ = () => {
      syncSoundTimer();
      syncToolsTimer();
    };
    window.__AGY_SYNC_CHAT_TOOLS__();
  })();
  `;
}
