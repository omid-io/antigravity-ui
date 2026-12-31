/**
 * Antigravity UI Studio — Safe Persian UI Localization & Dual-Layout Engine
 * Supports:
 *  - Language: 'fa' (Persian) | 'en' (English)
 *  - Layout (when language is 'fa'): 'ltr' (native left-to-right) | 'rtl' (mirrored right-to-left
 *    with window Minimize/Maximize/Close buttons pinned on the top-right in standard order).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.__ANTIGRAVITY_FA_TRANSLATOR__ = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

  function toPersianDigits(input) {
    return String(input).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]);
  }

  function normalizeKey(text) {
    return String(text || '').replace(/\s+/g, ' ').trim();
  }

  function buildEngine(dictionary) {
    const exactMap = new Map();
    const lowerMap = new Map();
    const rawExact = (dictionary && dictionary.exact) || {};

    for (const [k, v] of Object.entries(rawExact)) {
      if (!k || !v) continue;
      const cleanK = normalizeKey(k);
      exactMap.set(cleanK, v);
      const low = cleanK.toLowerCase();
      if (!lowerMap.has(low)) {
        lowerMap.set(low, v);
      }
    }

    const compiledPatterns = ((dictionary && dictionary.patterns) || [])
      .map((entry) => {
        try {
          return {
            regex: new RegExp(entry.regex, entry.flags || ''),
            replace: entry.replace,
            keepDigits: Boolean(entry.keepDigits),
            allowPersianInput: Boolean(entry.allowPersianInput),
          };
        } catch {
          return null;
        }
      })
      .filter(Boolean);

    function translateText(rawText, options) {
      if (typeof rawText !== 'string') return rawText;
      const trimmed = normalizeKey(rawText);
      if (!trimmed || trimmed.length > 360) return rawText;

      const usePersianDigits = !options || options.persianDigits !== false;
      const preserveWhitespace = (translated) => {
        const lead = rawText.match(/^\s*/)[0];
        const trail = rawText.match(/\s*$/)[0];
        return lead + translated + trail;
      };

      if (/[\u0600-\u06FF]/.test(trimmed)) {
        for (const p of compiledPatterns) {
          if (p.allowPersianInput && p.regex.test(trimmed)) {
            let result = trimmed.replace(p.regex, p.replace);
            if (usePersianDigits && !p.keepDigits) {
              result = toPersianDigits(result);
            }
            return preserveWhitespace(result);
          }
        }
        return rawText;
      }

      if (
        /^(https?:\/\/|\/|[A-Za-z]:\\|--?[a-zA-Z0-9])/.test(trimmed) ||
        /\.[a-zA-Z0-9]{1,5}$/.test(trimmed)
      ) {
        return rawText;
      }

      if (exactMap.has(trimmed)) {
        return preserveWhitespace(exactMap.get(trimmed));
      }

      if (trimmed.length <= 40) {
        const lowerHit = lowerMap.get(trimmed.toLowerCase());
        if (lowerHit) {
          return preserveWhitespace(lowerHit);
        }
      }

      for (const p of compiledPatterns) {
        if (p.regex.test(trimmed)) {
          let result = trimmed.replace(p.regex, p.replace);
          if (usePersianDigits && !p.keepDigits) {
            result = toPersianDigits(result);
          }
          return preserveWhitespace(result);
        }
      }

      return rawText;
    }

    return {
      translateText,
      toPersianDigits,
      exactCount: exactMap.size,
      patternCount: compiledPatterns.length,
    };
  }

  const SKIP_TAGS = new Set([
    'CODE',
    'PRE',
    'SCRIPT',
    'STYLE',
    'NOSCRIPT',
    'TEXTAREA',
    'SVG',
    'PATH',
    'CANVAS',
    'IFRAME',
  ]);

  const SKIP_SELECTOR = [
    'code',
    'pre',
    '.code-line',
    '.line-number',
    '[data-diff-type]',
    '[data-line-number]',
    '[data-current-original-line]',
    '[data-current-modified-line]',
    '.monaco-editor',
    '.view-lines',
    '.xterm',
    '.xterm-screen',
    '.terminal-wrapper',
    '[contenteditable="true"]',
    '[data-no-translate="true"]',
    '#antigravity-ui-popup',
    '#antigravity-update-modal',
    '#antigravity-ui-sidebar-btn',
    '#antigravity-ui-sidebar-btn-wrap',
    '.cm-editor',
    '.diff-line-content',
  ].join(',');

  function isProtectedContainer(el) {
    if (!el || el.nodeType !== 1) return false;
    if (typeof el.closest === 'function' && el.closest(SKIP_SELECTOR)) return true;
    return false;
  }

  function isProtectedElement(el) {
    if (!el || el.nodeType !== 1) return false;
    if (SKIP_TAGS.has(el.tagName)) return true;
    return isProtectedContainer(el);
  }

  function createDOMTranslator(dictionary, opts) {
    const engine = buildEngine(dictionary);
    const originalTextNodes = new WeakMap();
    const originalAttrs = new WeakMap();
    const trackedNodes = new Set();
    const trackedAttrEls = new Set();
    const ATTRS = ['placeholder', 'title', 'aria-label', 'data-tooltip'];
    const PRESERVE_ARIA_LABELS = new Set(['Sidebar', 'Create New Project']);

    let enabled = !opts || opts.enabled !== false;
    let layout = opts && opts.layout === 'rtl' ? 'rtl' : 'ltr';
    let observer = null;
    let isMutating = false;
    let scheduled = false;
    const pendingRoots = new Set();

    // Track flipped LEFT-side submenus & guard Base UI's right-biased safePolygon so moving left into
    // "سطح استدلال" / "میزان مصرف" never jumps or closes on hover/click!
    const flippedSubmenus = new Map();
    let guardedSub = null;

    function clearGuardedSub() {
      if (guardedSub && guardedSub.closeTimer) {
        try { clearTimeout(guardedSub.closeTimer); } catch {}
      }
      guardedSub = null;
    }

    function dispatchAllowedSubClose(entry) {
      if (!entry || !entry.trigger) return;
      const trig = entry.trigger;
      clearGuardedSub();
      if (!trig.isConnected) return;
      try {
        const r = trig.getBoundingClientRect();
        // Force Base UI safePolygon (side="right") to close cleanly by exiting past the left edge
        const ev = new MouseEvent('mouseleave', {
          bubbles: false,
          cancelable: false,
          clientX: Math.max(0, Math.round(r.left - 24)),
          clientY: Math.round(r.top + r.height / 2),
          view: typeof window !== 'undefined' ? window : null,
        });
        ev.__agAllowSubClose = true;
        trig.dispatchEvent(ev);
      } catch {}
    }

    function pointInTriangle(px, py, ax, ay, bx, by, cx, cy) {
      const s = (ax - cx) * (py - cy) - (ay - cy) * (px - cx);
      const t = (bx - ax) * (py - ay) - (by - ay) * (px - ax);
      if ((s < 0) !== (t < 0) && s !== 0 && t !== 0) return false;
      const d = (cx - bx) * (py - by) - (cy - by) * (px - bx);
      return d === 0 || (d < 0) === (s + t <= 0);
    }

    function isPointInLeftSubmenuSafeZone(x, y, trig, subPopWrap) {
      if (!trig || !subPopWrap || !trig.isConnected || !subPopWrap.isConnected) return false;
      const t = trig.getBoundingClientRect();
      const s = subPopWrap.getBoundingClientRect();
      if (s.width < 10 || t.width < 10) return false;
      // 1. Inside submenu itself (with comfortable 10px margin)
      if (x >= s.left - 10 && x <= s.right + 10 && y >= s.top - 10 && y <= s.bottom + 10) return true;
      // 2. Inside trigger row itself
      if (x >= t.left - 2 && x <= t.right + 2 && y >= t.top - 2 && y <= t.bottom + 2) return true;
      // 3. Inside narrow gap corridor directly between trigger left edge and submenu right edge
      if (x >= s.right - 6 && x <= t.left + 8 && y >= Math.min(t.top, s.top) - 8 && y <= Math.max(t.bottom, s.bottom) + 8) {
        return true;
      }
      // 4. Inside diagonal safe triangles from trigger left edge to submenu right edge corners
      const tx = t.left + 14;
      const sx = s.right + 2;
      if (x >= sx - 4 && x <= tx + 4) {
        if (pointInTriangle(x, y, tx, t.top - 4, sx, s.top - 8, sx, s.bottom + 8)) return true;
        if (pointInTriangle(x, y, tx, t.bottom + 4, sx, s.top - 8, sx, s.bottom + 8)) return true;
        if (pointInTriangle(x, y, tx, t.top - 4, tx, t.bottom + 4, sx, (s.top + s.bottom) / 2)) return true;
      }
      return false;
    }

    function findActiveSubmenuEntry(targetNode) {
      for (const [popWrap, info] of flippedSubmenus.entries()) {
        if (!popWrap.isConnected || !info.parentEl || !info.parentEl.isConnected) {
          flippedSubmenus.delete(popWrap);
          continue;
        }
        if (targetNode && info.trigger && (targetNode === info.trigger || info.trigger.contains(targetNode))) {
          return { popWrap, ...info };
        }
      }
      return null;
    }

    function findTriggerForSubmenu(parentEl, popWrap) {
      if (!parentEl || !popWrap) return null;
      const idNodes = popWrap.querySelectorAll('[role="menu"][id], [role="dialog"][id], [id]');
      if (idNodes.length > 0) {
        const ids = [];
        for (let i = 0; i < idNodes.length && ids.length < 10; i++) {
          const id = idNodes[i].id;
          if (id && !ids.includes(id)) ids.push(id);
        }
        for (let i = 0; i < ids.length; i++) {
          const esc = ids[i].replace(/\\/g, '\\\\').replace(/"/g, '\\"');
          const match = parentEl.querySelector('[aria-controls="' + esc + '"]');
          if (match) return match;
        }
      }
      return (
        parentEl.querySelector('[aria-haspopup="menu"][aria-expanded="true"]') ||
        parentEl.querySelector('[data-popup-open]') ||
        parentEl.querySelector('[aria-expanded="true"]') ||
        null
      );
    }

    function attachSubmenuSafeGuard() {
      if (typeof window === 'undefined' || typeof document === 'undefined' || window.__AGY_SUBMENU_GUARD_CLEANUP__) return;

      const onSubMouseLeave = (e) => {
        if (layout !== 'rtl' || e.__agAllowSubClose || flippedSubmenus.size === 0) return;
        const entry = findActiveSubmenuEntry(e.target);
        if (!entry || !entry.trigger) return;
        const sRect = entry.popWrap.getBoundingClientRect();
        const pRect = entry.parentEl.getBoundingClientRect();
        const tRect = entry.trigger.getBoundingClientRect();
        // Only intercept when submenu really sits to the LEFT of the parent menu
        if (sRect.right > pRect.left + 4) return;
        const movedIntoSub = e.relatedTarget && entry.popWrap.contains(e.relatedTarget);
        const exitingLeft = e.clientX <= tRect.left + 18;
        const inSafeZone = isPointInLeftSubmenuSafeZone(e.clientX, e.clientY, entry.trigger, entry.popWrap);
        if (movedIntoSub || exitingLeft || inSafeZone) {
          e.stopImmediatePropagation();
          clearGuardedSub();
          guardedSub = { trigger: entry.trigger, popWrap: entry.popWrap, parentEl: entry.parentEl, closeTimer: 0 };
        }
      };

      const onSubPointerMove = (e) => {
        if (layout !== 'rtl') {
          if (guardedSub) clearGuardedSub();
          return;
        }
        // Prune detached flipped submenus quickly
        for (const [popWrap] of flippedSubmenus.entries()) {
          if (!popWrap.isConnected) flippedSubmenus.delete(popWrap);
        }
        if (!guardedSub) return;
        if (!guardedSub.popWrap.isConnected || !guardedSub.trigger.isConnected) {
          clearGuardedSub();
          return;
        }
        const safe = isPointInLeftSubmenuSafeZone(e.clientX, e.clientY, guardedSub.trigger, guardedSub.popWrap);
        if (safe) {
          if (guardedSub.closeTimer) {
            try { clearTimeout(guardedSub.closeTimer); } catch {}
            guardedSub.closeTimer = 0;
          }
          // Stop diagonal hover over sibling model rows inside the left-edge corridor from hijacking focus
          const onParent = guardedSub.parentEl && guardedSub.parentEl.contains(e.target);
          const onTrigger = guardedSub.trigger.contains(e.target);
          const onSub = guardedSub.popWrap.contains(e.target);
          if (onParent && !onTrigger && !onSub) {
            e.stopPropagation();
          }
        } else if (!guardedSub.closeTimer) {
          const snapshot = guardedSub;
          snapshot.closeTimer = setTimeout(() => {
            if (guardedSub === snapshot) dispatchAllowedSubClose(snapshot);
          }, 95);
        }
      };

      const onSubSiblingEnter = (e) => {
        if (layout !== 'rtl' || !guardedSub) return;
        if (!guardedSub.popWrap.isConnected || !guardedSub.trigger.isConnected) {
          clearGuardedSub();
          return;
        }
        if (guardedSub.popWrap.contains(e.target) || guardedSub.trigger.contains(e.target)) return;
        const insideParent = guardedSub.parentEl && guardedSub.parentEl.contains(e.target);
        if (!insideParent) return;
        const safe = isPointInLeftSubmenuSafeZone(e.clientX, e.clientY, guardedSub.trigger, guardedSub.popWrap);
        if (safe) {
          // User is moving diagonally through the left edge toward the open submenu: keep it locked!
          e.stopPropagation();
        } else {
          // User intentionally moved to another model row: close the previous submenu immediately
          dispatchAllowedSubClose(guardedSub);
        }
      };

      const onSubClick = (e) => {
        if (!guardedSub) return;
        if (guardedSub.popWrap.contains(e.target)) {
          // Let React / Base UI handle selection normally and clear guard
          setTimeout(clearGuardedSub, 0);
        }
      };

      window.addEventListener('mouseleave', onSubMouseLeave, true);
      window.addEventListener('mousemove', onSubPointerMove, true);
      window.addEventListener('pointerover', onSubSiblingEnter, true);
      window.addEventListener('mouseover', onSubSiblingEnter, true);
      window.addEventListener('click', onSubClick, true);
      window.__AGY_SUBMENU_GUARD_CLEANUP__ = () => {
        clearGuardedSub();
        flippedSubmenus.clear();
        try {
          window.removeEventListener('mouseleave', onSubMouseLeave, true);
          window.removeEventListener('mousemove', onSubPointerMove, true);
          window.removeEventListener('pointerover', onSubSiblingEnter, true);
          window.removeEventListener('mouseover', onSubSiblingEnter, true);
          window.removeEventListener('click', onSubClick, true);
        } catch {}
        delete window.__AGY_SUBMENU_GUARD_CLEANUP__;
      };
    }

    function cleanupLayoutMarkers() {
      clearGuardedSub();
      flippedSubmenus.clear();
      if (typeof document === 'undefined') return;
      document.querySelectorAll('[aria-label="نوار کناری"]').forEach((el) => {
        el.setAttribute('aria-label', 'Sidebar');
      });
      [
        'data-ag-titlebar',
        'data-ag-app-shell',
        'data-ag-win-controls',
        'data-ag-keep-ltr',
        'data-ag-overview-item',
        'data-ag-fa-ltr',
        'data-ag-fa-rtl',
        'data-ag-chat-header',
        'data-ag-menu-rtl',
        'data-ag-step-row',
        'data-ag-duration-row',
        'data-ag-settings-rtl',
        'data-ag-settings-split',
        'data-ag-settings-topbar',
        'data-ag-settings-back',
        'data-ag-queue-rtl',
        'data-ag-model-rtl',
        'data-ag-model-sub-side',
        'data-ag-model-shifted',
        'data-ag-flip-chevron',
        'data-ag-submenu-flip-left',
        'data-ag-composer-bar',
        'data-ag-left-header',
        'data-ag-right-controls',
        'data-ag-titlebar-left',
        'data-ag-tb-aux',
        'data-ag-tb-max',
        'data-ag-header-anim',
        'data-ag-working-row',
        'data-ag-ask-card',
        'data-ag-duration-solo',
        'data-ag-sidebar-card-left',
      ].forEach((attr) => {
        document.querySelectorAll('[' + attr + ']').forEach((el) => {
          el.removeAttribute(attr);
          if (attr === 'data-ag-fa-ltr' || attr === 'data-ag-fa-rtl' || attr === 'data-ag-settings-rtl') el.removeAttribute('dir');
          if (attr === 'data-ag-sidebar-card-left') {
            el.removeAttribute('dir');
            el.style.removeProperty('margin-left');
          }
          if (attr === 'data-ag-chat-header' || attr === 'data-ag-left-header') {
            el.style.removeProperty('--ag-left-nav-clear');
            el.style.removeProperty('--ag-right-nav-clear');
          }
          if (attr === 'data-ag-titlebar-left') {
            el.style.removeProperty('--ag-tb-right-offset');
          }
          if (attr === 'data-ag-submenu-flip-left' || attr === 'data-ag-model-shifted') el.style.removeProperty('margin-left');
        });
      });
      document.querySelectorAll('[data-ag-row-time]').forEach((el) => {
        el.removeAttribute('data-ag-row-time');
        el.removeAttribute('data-ag-row-time-fa');
        el.removeAttribute('dir');
      });
      document.querySelectorAll('[data-ag-row-title]').forEach((el) => {
        el.removeAttribute('data-ag-row-title');
        el.removeAttribute('dir');
      });
      if (document.documentElement) {
        document.documentElement.style.removeProperty('--ag-left-tab-pl');
        document.documentElement.style.removeProperty('--ag-title-pr');
        document.documentElement.style.removeProperty('--ag-tb-collapsed-pr');
        document.documentElement.removeAttribute('data-ag-sidebar-collapsed');
      }
      if (enabled && layout === 'ltr') {
        positionCleanerForLtr();
      } else if (!enabled && layout !== 'rtl') {
        releaseCleanerNative();
      }
    }

    function releaseCleanerNative() {
      if (typeof document === 'undefined') return;
      if (document.documentElement) {
        document.documentElement.style.removeProperty('--ag-cleaner-right');
      }
      const cleanerPill = document.getElementById('ag-cleaner-pill');
      if (!cleanerPill || window.__AGY_FIXING_CLEANER__) return;
      window.__AGY_FIXING_CLEANER__ = true;
      try {
        cleanerPill.classList.remove('ag-pill-floating');
        ['position', 'top', 'left', 'right', 'margin-right', 'margin-left', 'z-index'].forEach((k) => {
          cleanerPill.style.removeProperty(k);
        });
      } finally {
        window.__AGY_FIXING_CLEANER__ = false;
      }
    }

    function positionCleanerForLtr() {
      if (!enabled && layout !== 'rtl') {
        releaseCleanerNative();
        return;
      }
      if (typeof document === 'undefined' || !document.body) return;
      const cleanerPill = document.getElementById('ag-cleaner-pill');
      if (!cleanerPill || window.__AGY_FIXING_CLEANER__) return;
      const vw = window.innerWidth || 0;
      if (!vw) return;
      const isMac = typeof navigator !== 'undefined' && /Mac/i.test(navigator.platform || '');
      if (isMac) return;
      // Compute leftmost edge of ALL visible top-right controls ([⋮], [📄], [◧], [⛶], window controls)
      // excluding #ag-cleaner-pill itself so it always sits cleanly 12px to the LEFT of the whole cluster!
      const winCtrl = document.querySelector('[data-testid="window-controls-reserve"]');
      let minLeft = winCtrl ? winCtrl.getBoundingClientRect().left : (vw - 138);
      const rightEls = document.querySelectorAll(
        'button[data-testid="toggle-aux-sidebar"], button[data-testid="toggle-maximize-pane"], button[data-testid="toggle-overview-panel"], [data-testid="pane-titlebar-toolbar"] button, [data-testid="pane-titlebar-toolbar"]'
      );
      for (let i = 0; i < rightEls.length; i++) {
        const el = rightEls[i];
        if (el.closest('#ag-cleaner-pill')) continue;
        const r = el.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0 || r.top > 48 || r.bottom < 0) continue;
        if (r.left < vw * 0.45) continue;
        if (r.left < minLeft) minLeft = r.left;
      }
      const wantRight = Math.max(148, Math.min(vw - 200, Math.ceil(vw - minLeft) + 12));
      const wantPx = wantRight + 'px';
      if (document.documentElement.style.getPropertyValue('--ag-cleaner-right') !== wantPx) {
        document.documentElement.style.setProperty('--ag-cleaner-right', wantPx);
      }
      window.__AGY_FIXING_CLEANER__ = true;
      try {
        if (!cleanerPill.classList.contains('ag-pill-floating')) {
          cleanerPill.classList.add('ag-pill-floating');
        }
        cleanerPill.style.setProperty('position', 'fixed', 'important');
        cleanerPill.style.setProperty('top', '12px', 'important');
        cleanerPill.style.setProperty('left', 'auto', 'important');
        cleanerPill.style.setProperty('right', wantPx, 'important');
        cleanerPill.style.setProperty('margin-right', '0px', 'important');
        cleanerPill.style.setProperty('z-index', '2147483645', 'important');
        if (cleanerPill.parentElement !== document.body) {
          document.body.appendChild(cleanerPill);
        }
      } finally {
        window.__AGY_FIXING_CLEANER__ = false;
      }
    }

    function markChatLtrChips() {
      if (!enabled || typeof document === 'undefined' || !document.body) return;
      try {
        const FILE_EXT_RE = /^[A-Za-z0-9_.\/\\:@-]+\.(?:dmp|txt|bat|cmd|ps1|sh|mjs|cjs|js|jsx|ts|tsx|json|jsonc|yaml|yml|toml|ini|cfg|log|md|csv|xml|html|htm|css|scss|svg|png|jpg|jpeg|webp|gif|mp4|mkv|webm|mov|mp3|wav|m4a|srt|vtt|ass|pdf|zip|rar|7z|asar|exe|dll|sys|pdb|py|go|rs|java|kt|c|cpp|h|hpp|sql|env)$/i;
        const containers = document.querySelectorAll('[data-testid="planner-response-text"], .leading-relaxed, .prose, .markdown-body');
        for (let c = 0; c < containers.length; c++) {
          const chips = containers[c].querySelectorAll('a, button, span.inline-flex, span[data-uri], [data-testid*="file"]');
          for (let i = 0; i < chips.length; i++) {
            const el = chips[i];
            if (el.closest('pre, code, .monaco-editor, #antigravity-ui-popup')) continue;
            const raw = normalizeKey(el.textContent || '');
            if (!raw || raw.length > 140 || /[\u0600-\u06FF]/.test(raw)) continue;
            if (FILE_EXT_RE.test(raw) || /^[A-Za-z]:\\/.test(raw) || /^0x[0-9a-fA-F]+$/.test(raw)) {
              if (el.getAttribute('data-ag-fa-ltr') !== '1') {
                el.setAttribute('data-ag-fa-ltr', '1');
                el.setAttribute('dir', 'ltr');
              }
            }
          }
        }
      } catch {}
    }

    // Guarantee every text container with direct Persian text (including mixed phrases like
    // "اصلاح ریشه‌ای BiDi جملات ترکیبی و فلش مدت‌زمان" or "بررسی رویدادهای sash و ...")
    // has explicit dir="rtl" so English words inside never split the sentence backwards.
    function applyPersianLeafRtl() {
      if (!enabled || layout !== 'rtl' || typeof document === 'undefined' || !document.body) return;
      try {
        const els = document.querySelectorAll('span, p, div, li, label, h1, h2, h3, h4, h5, h6');
        for (let i = 0; i < els.length; i++) {
          const el = els[i];
          if (el.closest('pre, code, kbd, .monaco-editor, .xterm, #antigravity-ui-popup, [data-ag-fa-ltr="1"], [data-ag-keep-ltr="1"], [data-ag-row-time="1"], [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"], [data-ag-chat-header="1"], [data-ag-left-header="1"], [data-testid="model-selector-trigger"], [data-testid="model-selector-orchestrator"]')) continue;
          // Check direct text nodes inside el (skip wrappers with no direct text or block children)
          let hasDirectText = false;
          let firstText = '';
          for (let c = 0; c < el.childNodes.length; c++) {
            const cn = el.childNodes[c];
            if (cn.nodeType === 3) {
              const s = (cn.nodeValue || '').trim();
              if (s) {
                hasDirectText = true;
                if (!firstText) firstText = s;
              }
            }
          }
          if (!hasDirectText) continue;
          const t = normalizeKey(el.textContent || '');
          if (!t || t.length > 360) continue;
          if (/^[\u0600-\u06FF]/.test(firstText) && /[A-Za-z]/.test(t)) {
            if (el.getAttribute('dir') !== 'rtl' || el.getAttribute('data-ag-fa-rtl') !== '1') {
              el.setAttribute('dir', 'rtl');
              el.setAttribute('data-ag-fa-rtl', '1');
            }
          }
        }
      } catch {}
    }

    function applyRtlMirrorMarkers() {
      if (layout !== 'rtl' || typeof document === 'undefined' || !document.body) return;
      try {
        const vw = window.innerWidth || 0;
        if (!vw) return;

        // 1. Find the main workspace flex container that holds Sidebar + Chat + Overview
        //    and mirror column order via flex-direction: row-reverse ONLY — keeping <html>,
        //    the top titlebar, window controls, and chat header strictly LTR so zero icons overlap.
        const sidebarNav = document.querySelector('[role="navigation"][aria-label="Sidebar"]');
        if (sidebarNav) {
          let cur = sidebarNav.parentElement;
          let depth = 0;
          while (cur && cur !== document.body && cur !== document.documentElement && depth < 6) {
            const cs = typeof getComputedStyle === 'function' ? getComputedStyle(cur) : null;
            const r = cur.getBoundingClientRect();
            const isRowFlex = cs && cs.display.includes('flex') && (cs.flexDirection === 'row' || cs.flexDirection === 'row-reverse');
            if (isRowFlex && cur.children.length >= 2 && r.width >= vw * 0.85 && r.height >= (window.innerHeight || 400) * 0.6) {
              if (cur.getAttribute('data-ag-app-shell') !== '1') {
                cur.setAttribute('data-ag-app-shell', '1');
              }
              break;
            }
            cur = cur.parentElement;
            depth++;
          }
        }

        // 1b. Mark top-right window controls wrapper (Cleaner / Split / Minimize / Maximize / Close)
        //     so its background stays transparent and never clips the floating sidebar top-right corner.
        const winCtrlReserve = document.querySelector('[data-testid="window-controls-reserve"]');
        const winCtrl = winCtrlReserve || document.querySelector('[data-testid*="window-control"], button[aria-label*="Minimize" i]');
        if (winCtrl) {
          let c = winCtrl;
          let d = 0;
          while (c && c !== document.body && d < 6) {
            const r = c.getBoundingClientRect();
            const cs = typeof getComputedStyle === 'function' ? getComputedStyle(c) : null;
            if (cs && (cs.position === 'absolute' || cs.position === 'fixed') && r.top <= 4 && r.height <= 56 && r.right >= vw - 4) {
              c.setAttribute('data-ag-right-controls', '1');
              break;
            }
            c = c.parentElement;
            d++;
          }
        }

        // 2. Pin top titlebar clusters inside the dedicated 40px top band (above [data-ag-app-shell="1"]).
        //    Because app-shell starts at y=40px, Chat header & Browser tab bar NEVER overlap or collide
        //    with ANY titlebar button during sidebar open/close, sash drag, resize, or streaming!
        const setAttrIf = (el, k, v) => { if (el && el.getAttribute(k) !== v) el.setAttribute(k, v); };
        const setVarIf = (el, k, v) => { if (el && el.style.getPropertyValue(k) !== v) el.style.setProperty(k, v); };

        const auxToggleBtn = document.querySelector('button[data-testid="toggle-aux-sidebar"]');
        const maxPaneBtn = document.querySelector('button[data-testid="toggle-maximize-pane"]');
        const isBtnVisibleTop = (btn) => {
          if (!btn || !btn.isConnected) return false;
          const r = btn.getBoundingClientRect();
          const cs = typeof getComputedStyle === 'function' ? getComputedStyle(btn) : null;
          if (cs && (cs.display === 'none' || cs.visibility === 'hidden' || cs.pointerEvents === 'none' || parseFloat(cs.opacity || '1') === 0)) return false;
          return r.width > 0 && r.height > 0 && r.top < 52;
        };
        const hasAuxTop = isBtnVisibleTop(auxToggleBtn);
        const hasMaxTop = isBtnVisibleTop(maxPaneBtn);
        if (auxToggleBtn && hasAuxTop) setAttrIf(auxToggleBtn, 'data-ag-tb-aux', '1');
        else if (auxToggleBtn) auxToggleBtn.removeAttribute('data-ag-tb-aux');
        if (maxPaneBtn && hasMaxTop) setAttrIf(maxPaneBtn, 'data-ag-tb-max', '1');
        else if (maxPaneBtn) maxPaneBtn.removeAttribute('data-ag-tb-max');
        const leftTabPl = hasMaxTop ? '78px' : (hasAuxTop ? '44px' : '12px');
        setVarIf(document.documentElement, '--ag-left-tab-pl', leftTabPl);
        document.querySelectorAll('[data-testid="side-panel-drag-spacer"]').forEach((sp) => {
          sp.style.setProperty('-webkit-app-region', 'no-drag', 'important');
          sp.style.setProperty('app-region', 'no-drag', 'important');
          sp.style.setProperty('pointer-events', 'none', 'important');
        });

        const ovToggleBtn = document.querySelector('button[data-testid="toggle-overview-panel"]');
        const ovToolbar = ovToggleBtn ? ovToggleBtn.closest('[data-testid="pane-titlebar-toolbar"]') : null;
        const ovChatHdr = document.querySelector('[data-ag-chat-header="1"]');
        if (ovChatHdr) {
          if (ovChatHdr.parentElement) {
            ovChatHdr.parentElement.style.setProperty('-webkit-app-region', 'no-drag', 'important');
            ovChatHdr.parentElement.style.setProperty('app-region', 'no-drag', 'important');
          }
          ovChatHdr.style.setProperty('-webkit-app-region', 'no-drag', 'important');
          ovChatHdr.style.setProperty('app-region', 'no-drag', 'important');
        }
        if (ovToolbar) {
          ovToolbar.style.setProperty('-webkit-app-region', 'no-drag', 'important');
          ovToolbar.style.setProperty('app-region', 'no-drag', 'important');
          ovToolbar.style.setProperty('pointer-events', 'auto', 'important');
          ovToolbar.querySelectorAll('button, [role="button"]').forEach((b) => {
            b.style.setProperty('-webkit-app-region', 'no-drag', 'important');
            b.style.setProperty('app-region', 'no-drag', 'important');
            b.style.setProperty('pointer-events', 'auto', 'important');
          });
        }
        if (ovToggleBtn) {
          ovToggleBtn.style.setProperty('-webkit-app-region', 'no-drag', 'important');
          ovToggleBtn.style.setProperty('app-region', 'no-drag', 'important');
          ovToggleBtn.style.setProperty('pointer-events', 'auto', 'important');
        }
        const topLeftNav = document.querySelector('div.absolute.left-0.top-0:has(button[data-testid="sidebar-search-button"])')
          || document.querySelector('div.absolute.left-0.top-0:has(button[data-testid="sidebar-toggle"])');
        const appShell = document.querySelector('[data-ag-app-shell="1"]');

        // Measure Cleaner pill + window-controls-reserve stably & collision-free so topLeftNav NEVER overlaps Cleaner
        // even during resize, late injection, transient re-renders, or state/text changes.
        let rightClusterEdge = winCtrlReserve ? winCtrlReserve.getBoundingClientRect().left : (vw - 138);
        // Rescue external #ag-cleaner-pill if its titlebar finder accidentally reparents it into the scrolling Sidebar
        // (e.g. inside section-header "سنجاق‌شده") or topLeftNav during scroll, keeping all listeners intact.
        const cleanerPill = document.getElementById('ag-cleaner-pill');
        if (cleanerPill && !window.__AGY_FIXING_CLEANER__) {
          const isMac = typeof navigator !== 'undefined' && /Mac/i.test(navigator.platform || '');
          const pinRight = isMac ? 16 : Math.max(138, Math.ceil(vw - rightClusterEdge) + 8);
          const pinPx = pinRight + 'px';
          if (document.documentElement.style.getPropertyValue('--ag-cleaner-right') !== pinPx) {
            document.documentElement.style.setProperty('--ag-cleaner-right', pinPx);
          }
          const badHost = cleanerPill.closest('[role="navigation"][aria-label="Sidebar"], [data-sidebar-scroll-container="true"], [data-testid="conversation-list-sidebar"], [data-testid="section-header"], [data-testid="conversation-row-sidebar"], [data-testid="conversation-view"], [data-ag-titlebar-left="1"]');
          const prPill = cleanerPill.getBoundingClientRect();
          const isMisplaced = Boolean(badHost)
            || cleanerPill.parentElement !== document.body
            || Math.abs(prPill.top - 12) > 2
            || prPill.bottom <= 4
            || (rightClusterEdge < vw - 80 && prPill.right > rightClusterEdge + 2);
          if (isMisplaced) {
            window.__AGY_FIXING_CLEANER__ = true;
            try {
              cleanerPill.classList.add('ag-pill-floating');
              cleanerPill.style.setProperty('position', 'fixed', 'important');
              cleanerPill.style.setProperty('top', '12px', 'important');
              cleanerPill.style.setProperty('left', 'auto', 'important');
              cleanerPill.style.setProperty('right', pinPx, 'important');
              cleanerPill.style.setProperty('margin-right', '0px', 'important');
              cleanerPill.style.setProperty('z-index', '2147483645', 'important');
              if (cleanerPill.parentElement !== document.body) {
                document.body.appendChild(cleanerPill);
              }
            } finally {
              window.__AGY_FIXING_CLEANER__ = false;
            }
          }
        }
        let foundCleaner = false;
        const cleanerCandidates = document.querySelectorAll('button, a, [role="button"], [id*="cleaner" i], [class*="cleaner" i], div[style*="position: fixed"], div[style*="position:fixed"]');
        for (let i = 0; i < cleanerCandidates.length; i++) {
          const el = cleanerCandidates[i];
          if (topLeftNav && (el === topLeftNav || topLeftNav.contains(el) || el.contains(topLeftNav))) continue;
          if (el.getAttribute('data-ag-titlebar-left') === '1') continue;
          const r = el.getBoundingClientRect();
          if (r.top < -2 || r.top > 24 || r.bottom > 48 || r.height < 16 || r.height > 44 || r.width < 32 || r.width > 220) continue;
          if (r.right < vw - 460 || r.left < vw - 520) continue;
          const txt = normalizeKey(el.textContent || '');
          const meta = ((el.id || '') + ' ' + (el.getAttribute('aria-label') || '') + ' ' + (el.getAttribute('title') || '')).toLowerCase();
          const isCleaner = /(?:^|\s)(?:cleaner|پاک‌سازی|پاکسازی|clean)(?:\s|$)/i.test(txt)
            || /cleaner|پاک‌سازی|پاکسازی/.test(meta);
          if (isCleaner) {
            if (r.left < rightClusterEdge) rightClusterEdge = r.left;
            foundCleaner = true;
            if (typeof window !== 'undefined') {
              window.__AGY_LAST_CLEANER_SEEN_AT__ = Date.now();
              window.__AGY_LAST_CLEANER_OFFSET__ = Math.ceil(vw - r.left) + 10;
            }
          }
        }
        const nowTs = Date.now();
        let rawRightOffset = Math.max(138, Math.min(vw - 240, Math.ceil(vw - rightClusterEdge) + 10));
        if (foundCleaner) {
          window.__AGY_NO_CLEANER_TICKS__ = 0;
          window.__AGY_STABLE_RIGHT_OFFSET__ = rawRightOffset;
        } else {
          window.__AGY_NO_CLEANER_TICKS__ = (window.__AGY_NO_CLEANER_TICKS__ || 0) + 1;
          const sbScroller = document.querySelector('[data-sidebar-scroll-container="true"], [data-testid="conversation-list-sidebar"]');
          const sbScrolled = Boolean(sbScroller && sbScroller.scrollTop > 0);
          const recentlySawCleaner = window.__AGY_LAST_CLEANER_OFFSET__
            && (sbScrolled || (window.__AGY_LAST_CLEANER_SEEN_AT__ && (nowTs - window.__AGY_LAST_CLEANER_SEEN_AT__) < 4000));
          if (recentlySawCleaner) {
            rawRightOffset = Math.max(rawRightOffset, Math.min(vw - 240, window.__AGY_LAST_CLEANER_OFFSET__));
            window.__AGY_STABLE_RIGHT_OFFSET__ = rawRightOffset;
          } else if (!window.__AGY_STABLE_RIGHT_OFFSET__ || Math.abs(window.__AGY_STABLE_RIGHT_OFFSET__ - rawRightOffset) >= 6 || Math.abs((window.__AGY_LAST_VW__ || 0) - vw) >= 8) {
            window.__AGY_STABLE_RIGHT_OFFSET__ = rawRightOffset;
          }
        }
        window.__AGY_LAST_VW__ = vw;
        if (topLeftNav) {
          setAttrIf(topLeftNav, 'data-ag-titlebar-left', '1');
          setVarIf(topLeftNav, '--ag-tb-right-offset', window.__AGY_STABLE_RIGHT_OFFSET__ + 'px');
        }

        // Dynamic right-clearance for the single-row chat titlebar so it never collides with top-right icons
        // or the Cleaner pill when the sidebar is collapsed, narrow, floating, or wide.
        const tlCluster = document.querySelector('.agy-inset-shell > div.absolute.left-0.top-0:has(button[data-testid="sidebar-toggle"])');
        if (tlCluster) {
          const tlRect = tlCluster.getBoundingClientRect();
          const chNow = document.querySelector('[data-ag-chat-header="1"]');
          const sbNode = document.querySelector('[role="navigation"][aria-label="Sidebar"]');
          let sbVisibleW = 0;
          if (sbNode) {
            const sr = sbNode.getBoundingClientRect();
            const scs = typeof getComputedStyle === 'function' ? getComputedStyle(sbNode) : null;
            if (sr.width >= 40 && sr.left < vw - 20 && (!scs || (scs.display !== 'none' && scs.visibility !== 'hidden'))) {
              sbVisibleW = Math.max(0, Math.round(vw - sr.left));
            }
          }
          const isSbCollapsed = sbVisibleW < 40;
          setAttrIf(document.documentElement, 'data-ag-sidebar-collapsed', isSbCollapsed ? '1' : '0');
          const chRight = (!isSbCollapsed && chNow && chNow.getBoundingClientRect().width > 120)
            ? chNow.getBoundingClientRect().right
            : (vw - sbVisibleW);
          const tlLeftByOffset = (window.__AGY_STABLE_RIGHT_OFFSET__ && tlRect.width > 20)
            ? (vw - window.__AGY_STABLE_RIGHT_OFFSET__ - tlRect.width)
            : tlRect.left;
          const effectiveTlLeft = tlRect.width > 20 ? Math.min(tlRect.left, tlLeftByOffset) : vw;
          const collapsedPr = tlRect.width > 20 ? Math.max(12, Math.ceil(vw - effectiveTlLeft) + 14) : 12;
          const overlap = tlRect.width > 20 ? Math.max(12, Math.ceil(chRight - effectiveTlLeft) + 14) : 12;
          const maxPr = Math.max(440, Math.round(vw * 0.68));
          setVarIf(document.documentElement, '--ag-tb-collapsed-pr', Math.min(maxPr, collapsedPr) + 'px');
          setVarIf(document.documentElement, '--ag-title-pr', Math.min(maxPr, overlap) + 'px');
        }

        if (appShell) {
          const prevChatHeaders = Array.from(document.querySelectorAll('[data-ag-chat-header="1"]'));
          const prevLeftHeaders = Array.from(document.querySelectorAll('[data-ag-left-header="1"]'));
          let activeChatHeader = null;
          let activeLeftHeader = null;

          // 2a. Browser/Aux pane top tab bar (now sits at y=40px, clear of [◧][⛶])
          const browserPane = document.querySelector('[data-testid="aux-pane-split"] .browser-hole-ancestor');
          if (browserPane) {
            const bRect = browserPane.getBoundingClientRect();
            if (bRect.width > 80) {
              const bCandidates = browserPane.querySelectorAll('div, header, nav');
              for (let i = 0; i < bCandidates.length; i++) {
                const el = bCandidates[i];
                if (topLeftNav && (el === topLeftNav || topLeftNav.contains(el) || el.contains(topLeftNav))) continue;
                const r = el.getBoundingClientRect();
                if (r.top < 32 || r.top > 60 || r.height > 54 || r.height < 24 || r.width < Math.min(180, bRect.width * 0.65)) continue;
                const cs = typeof getComputedStyle === 'function' ? getComputedStyle(el) : null;
                if (!cs || !cs.display.includes('flex')) continue;
                setAttrIf(el, 'data-ag-left-header', '1');
                activeLeftHeader = el;
                break;
              }
            }
          }

          // 2b. Chat header (locked deterministically onto @container/titlebar or pane-title-bar — zero swapping!)
          let target = document.querySelector('[data-testid="pane-title-bar"]');
          if (target && (target.closest('[role="navigation"][aria-label="Sidebar"]') || (browserPane && browserPane.contains(target)))) {
            target = null;
          }
          if (!target) {
            const tbList = appShell.querySelectorAll('div[class*="@container/titlebar"]');
            for (let i = 0; i < tbList.length; i++) {
              const el = tbList[i];
              if (el.closest('[role="navigation"][aria-label="Sidebar"]')) continue;
              if (browserPane && browserPane.contains(el)) continue;
              target = el;
              break;
            }
          }
          if (!target) {
            const ovBtn = document.querySelector('button[data-testid="toggle-overview-panel"]');
            if (ovBtn && !ovBtn.closest('[role="navigation"][aria-label="Sidebar"]') && !(browserPane && browserPane.contains(ovBtn))) {
              let p = ovBtn.parentElement;
              while (p && p !== appShell && p !== document.body) {
                const pr = p.getBoundingClientRect();
                if (pr.top >= 28 && pr.top <= 62 && pr.height >= 30 && pr.height <= 58 && !(topLeftNav && p.contains(topLeftNav)) && !(browserPane && p.contains(browserPane))) {
                  const cs = typeof getComputedStyle === 'function' ? getComputedStyle(p) : null;
                  if (cs && cs.display.includes('flex') && pr.width >= 200) target = p;
                  p = p.parentElement;
                } else {
                  break;
                }
              }
            }
          }
          if (!target && prevChatHeaders.length === 1 && prevChatHeaders[0].isConnected && !prevChatHeaders[0].closest('[role="navigation"][aria-label="Sidebar"]')) {
            target = prevChatHeaders[0];
          }
          if (target) {
            setAttrIf(target, 'data-ag-chat-header', '1');
            activeChatHeader = target;
          }

          prevChatHeaders.forEach((old) => {
            if (old !== activeChatHeader) {
              old.removeAttribute('data-ag-chat-header');
              old.removeAttribute('data-ag-header-anim');
              old.style.removeProperty('--ag-left-nav-clear');
              old.style.removeProperty('--ag-right-nav-clear');
            }
          });
          prevLeftHeaders.forEach((old) => {
            if (old !== activeLeftHeader) {
              old.removeAttribute('data-ag-left-header');
              old.style.removeProperty('--ag-left-nav-clear');
            }
          });
        }

        // 3. Preserve LTR on video controls & file-path breadcrumbs (e.g. D: > Project > file.mp4)
        document.querySelectorAll('video').forEach((v) => {
          const wrap = v.parentElement;
          if (wrap && wrap.getAttribute('data-ag-keep-ltr') !== '1') {
            wrap.setAttribute('data-ag-keep-ltr', '1');
            wrap.setAttribute('dir', 'ltr');
          }
        });
        document.querySelectorAll('[aria-label*="breadcrumb" i], nav[aria-label*="path" i]').forEach((el) => {
          el.setAttribute('data-ag-keep-ltr', '1');
          el.setAttribute('dir', 'ltr');
        });
        document.querySelectorAll('div, nav').forEach((el) => {
          if (el.closest('#antigravity-ui-popup') || el.closest('[role="navigation"][aria-label="Sidebar"]') || el.closest('[role="menu"]')) return;
          const r = el.getBoundingClientRect();
          if (r.height > 44 || r.height < 16 || r.width < 60) return;
          const txt = normalizeKey(el.textContent || '');
          if (!txt || txt.length > 160) return;
          const hasDrive = /^[A-Za-z]:/.test(txt) || /(?:^|\s)[A-Za-z]:(?:\s|$|>|\\|\/)/.test(txt);
          const hasMediaFile = /\.(?:mp4|mkv|webm|mov|mp3|wav|m4a|srt|png|jpg|jpeg|webp|html|pdf|json|js|mjs|ts|tsx)\b/i.test(txt);
          if ((hasDrive && el.querySelectorAll('svg').length >= 1) || (hasMediaFile && el.querySelectorAll('svg').length >= 1 && txt.length < 130 && !/[\u0600-\u06FF].{12,}/.test(txt))) {
            if (el.getAttribute('data-ag-keep-ltr') !== '1') {
              el.setAttribute('data-ag-keep-ltr', '1');
              el.setAttribute('dir', 'ltr');
            }
            el.querySelectorAll('[data-ag-fa-rtl="1"]').forEach((child) => {
              child.removeAttribute('data-ag-fa-rtl');
              child.setAttribute('dir', 'ltr');
            });
          }
        });

        // 4. Mark sidebar conversation timestamps (including Now / اکنون / الان) & smart title direction
        const rows = document.querySelectorAll('[role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"]');
        for (let r = 0; r < rows.length; r++) {
          const row = rows[r];
          const leaves = row.querySelectorAll('span, div, time');
          for (let s = 0; s < leaves.length; s++) {
            const sp = leaves[s];
            if (sp.childElementCount > 0) continue;
            const txt = normalizeKey(sp.textContent || '');
            if (/^(?:\d+[smhdwy]|now|اکنون|الان)$/i.test(txt)) {
              const isFaNow = /^(?:اکنون|الان)$/.test(txt);
              if (sp.getAttribute('data-ag-row-time') !== '1') {
                sp.setAttribute('data-ag-row-time', '1');
              }
              if (isFaNow) {
                sp.setAttribute('data-ag-row-time-fa', '1');
                if (sp.getAttribute('dir') !== 'rtl') sp.setAttribute('dir', 'rtl');
              } else {
                sp.removeAttribute('data-ag-row-time-fa');
                if (sp.getAttribute('dir') !== 'ltr') sp.setAttribute('dir', 'ltr');
              }
            }
          }
          const truncs = row.querySelectorAll('.truncate');
          for (let t = 0; t < truncs.length; t++) {
            const tEl = truncs[t];
            const tTxt = normalizeKey(tEl.textContent || '');
            const wantDir = /[\u0600-\u06FF]/.test(tTxt) ? 'rtl' : 'ltr';
            if (tEl.getAttribute('data-ag-row-title') !== '1') {
              tEl.setAttribute('data-ag-row-title', '1');
            }
            if (tEl.getAttribute('dir') !== wantDir) {
              tEl.setAttribute('dir', wantDir);
            }
          }
        }

        // 5. Mirror ALL Persian [role="menu"] popups (filter/sort/grouping/context/project/composer menus),
        //    leaving Model Picker / Quota / Effort panels to dedicated rule 5b.
        const FILTER_MENU_RE = /(?:گروه‌بندی بر اساس|مرتب‌سازی بر اساس|فیلترها|فقط بایگانی‌شده|زیرعنوان|نشانگرها|سنجاق خودکار|پروژه \+ شاخه کاری|آخرین فعالیت|نمایش خودکارسازی‌ها|نمایش پلاگین‌ها|علامت‌گذاری همه به‌عنوان خوانده‌شده|Group By|Sort By|Archived Only|Show Automations)/;
        document.querySelectorAll('[role="menu"], [data-radix-popper-content-wrapper] > div').forEach((menu) => {
          if (menu.closest('#antigravity-ui-popup') || menu.closest('#antigravity-update-modal')) return;
          const mTxt = menu.textContent || '';
          const isModelMenu = menu.querySelector('[data-testid="model-selector-panel"], [data-testid="model-quota-panel"], [data-testid="model-selector-effort-header"]') || /Gemini Helium|Gemini Hydrogen|Claude Opus|Claude Sonnet/.test(mTxt);
          if (isModelMenu) return;
          const isGroupSub = /پروژه/.test(mTxt) && /مخزن|محیط/.test(mTxt) && /هیچ‌کدام/.test(mTxt);
          const hasPersianMenu = menu.getAttribute('role') === 'menu' && /[\u0600-\u06FF]/.test(mTxt);
          if (FILTER_MENU_RE.test(mTxt) || isGroupSub || hasPersianMenu) {
            if (menu.getAttribute('data-ag-menu-rtl') !== '1') {
              menu.setAttribute('data-ag-menu-rtl', '1');
              menu.setAttribute('dir', 'rtl');
            }
          }
        });

        // 5b. Fully mirror the Model Picker, Usage Quota & Effort Submenu panels while keeping English model names LTR
        document.querySelectorAll('[data-testid="model-selector-panel"], [data-testid="model-quota-panel"], [data-testid="model-selector-effort-header"]').forEach((node) => {
          const panel = node.getAttribute('data-testid') === 'model-selector-effort-header'
            ? (node.closest('[role="menu"], [data-radix-popper-content-wrapper] > div') || node.parentElement)
            : node;
          if (!panel) return;
          if (panel.getAttribute('data-ag-model-rtl') !== '1') {
            panel.setAttribute('data-ag-model-rtl', '1');
            panel.setAttribute('dir', 'rtl');
          }
          // Protect English model names & "Google AI Pro · آزمایشی"
          panel.querySelectorAll('[data-testid="model-selector-row-label"] > span:first-child').forEach((lbl) => {
            if (lbl.getAttribute('dir') !== 'ltr') lbl.setAttribute('dir', 'ltr');
            if (lbl.getAttribute('data-ag-fa-ltr') !== '1') lbl.setAttribute('data-ag-fa-ltr', '1');
          });
          panel.querySelectorAll('span, div').forEach((el) => {
            if (el.childElementCount > 0) return;
            const t = normalizeKey(el.textContent || '');
            if (/^Google AI Pro\b/.test(t) && el.getAttribute('dir') !== 'ltr') {
              el.setAttribute('dir', 'ltr');
              el.setAttribute('data-ag-fa-ltr', '1');
            }
          });
        });

        // 5c. Force DOM dir="ltr" on ALL toggle switches (both role="switch" AND menu span iTb switches!)
        //     so Tailwind rtl:-translate-x-* and inline translateX(14px) NEVER eject the white knob outside the track!
        document.querySelectorAll('[role="switch"], button[aria-checked], [data-ag-menu-rtl="1"] span[aria-hidden="true"].rounded-full, [data-ag-settings-rtl="1"] span[aria-hidden="true"].rounded-full').forEach((sw) => {
          if (sw.closest('#antigravity-ui-popup')) return;
          if (sw.tagName === 'SPAN') {
            const cls = String(sw.className || '');
            if (!cls.includes('w-7') && !cls.includes('w-11') && !cls.includes('h-4') && !cls.includes('h-6')) return;
          }
          if (sw.getAttribute('dir') !== 'ltr') {
            sw.setAttribute('dir', 'ltr');
          }
        });

        // 5d. Mark submenu chevron_right icons inside mirrored menus/panels so they point LEFT (‹)
        document.querySelectorAll('[data-ag-menu-rtl="1"] [aria-haspopup="menu"], [data-ag-menu-rtl="1"] [role="menuitem"], [data-ag-model-rtl="1"] [aria-haspopup="menu"], [data-ag-model-rtl="1"] [data-testid="model-selector-view-usage"], [data-ag-model-rtl="1"] [data-testid="model-selector-picker-row"]').forEach((item) => {
          const isSub = item.getAttribute('aria-haspopup') === 'menu' || item.getAttribute('data-testid') === 'model-selector-view-usage';
          // Also detect Antigravity $M submenu triggers via trailing material symbol / small chevron svg
          const icons = item.querySelectorAll(':scope > svg, :scope > .material-symbols-outlined, :scope > span > svg, :scope > span.material-symbols-outlined');
          for (let i = 0; i < icons.length; i++) {
            const ic = icons[i];
            const txt = normalizeKey(ic.textContent || '');
            const cls = String(ic.getAttribute('class') || '');
            const isChev = txt === 'chevron_right' || txt === 'keyboard_arrow_right' || txt === 'navigate_next' || cls.includes('chevron');
            const isTrailingSubSvg = isSub && i === icons.length - 1 && ic.tagName.toLowerCase() === 'svg';
            if (isChev || isTrailingSubSvg) {
              if (ic.getAttribute('data-ag-flip-chevron') !== '1') {
                ic.setAttribute('data-ag-flip-chevron', '1');
              }
            }
          }
        });

        // 5e. In Persian RTL mode, anchor the Model Picker right-aligned to the composer card (leaving >= 340px
        //     clearance on the LEFT) so BOTH "سطح استدلال" & "میزان مصرف" ALWAYS open cleanly on the LEFT
        //     matching left-pointing ‹ chevrons — with 4px gap + invisible hover bridge + safe-polygon guard!
        const findPopWrap = (node) => {
          let popWrap = node && node.parentElement;
          while (popWrap && popWrap !== document.body) {
            const cs = typeof getComputedStyle === 'function' ? getComputedStyle(popWrap) : null;
            if (popWrap.hasAttribute('data-radix-popper-content-wrapper') || (cs && cs.position === 'fixed')) {
              return popWrap;
            }
            popWrap = popWrap.parentElement;
          }
          return null;
        };

        const alignModelPickerForLeftSubmenus = (mpEl) => {
          const mpWrap = findPopWrap(mpEl);
          if (!mpWrap) return;
          const mRect = mpWrap.getBoundingClientRect();
          const curShift = parseFloat(mpWrap.style.marginLeft) || 0;
          const mWidth = mpWrap.offsetWidth >= 120 ? mpWrap.offsetWidth : mRect.width;
          if (mWidth < 120) return;
          const rawLeft = mRect.left - curShift;
          const composer = document.querySelector('[data-testid="agent-input-box"], [id*="agentSidePanelInputBox"]');
          const cRect = composer ? composer.getBoundingClientRect() : null;
          let targetLeft = rawLeft;
          const minLeftClear = 360;
          const maxLeft = Math.max(8, vw - mWidth - 8);
          if (cRect && cRect.width >= 200) {
            // Align Model Picker right edge with composer right edge so submenus open into open left space
            targetLeft = cRect.right - mWidth;
          }
          if (targetLeft < minLeftClear && maxLeft >= minLeftClear) {
            targetLeft = minLeftClear;
          }
          targetLeft = Math.max(8, Math.min(targetLeft, maxLeft));
          const shift = Math.round(targetLeft - rawLeft);
          const shiftPx = shift + 'px';
          if (Math.abs(shift) > 2) {
            if (mpWrap.getAttribute('data-ag-model-shifted') !== '1') {
              mpWrap.setAttribute('data-ag-model-shifted', '1');
            }
            if (mpWrap.style.marginLeft !== shiftPx) {
              mpWrap.style.marginLeft = shiftPx;
            }
          }
          if (!mpWrap.__agModelShiftObserver) {
            mpWrap.__agModelShiftObserver = new MutationObserver(() => {
              if (layout !== 'rtl' || !mpWrap.isConnected || !mpEl.isConnected) return;
              if (mpWrap.__agInModelSync) return;
              mpWrap.__agInModelSync = true;
              try { alignModelPickerForLeftSubmenus(mpEl); } finally { mpWrap.__agInModelSync = false; }
            });
            mpWrap.__agModelShiftObserver.observe(mpWrap, { attributes: true, attributeFilter: ['style'] });
          }
        };

        const flipSubmenuLeftOfParent = (parentEl, subNode) => {
          if (!parentEl || !subNode) return;
          const popWrap = findPopWrap(subNode);
          if (!popWrap || popWrap === document.body || popWrap.contains(parentEl)) return;
          const pRect = parentEl.getBoundingClientRect();
          const curShift = parseFloat(popWrap.style.marginLeft) || 0;
          const qRect = popWrap.getBoundingClientRect();
          // Use layout width (unaffected by animate-slideIn scale) when available to avoid post-animation jump
          const stableWidth = popWrap.offsetWidth >= 40 ? popWrap.offsetWidth : qRect.width;
          if (stableWidth < 40 || pRect.width < 40) return;
          const rawLeft = qRect.left - curShift;
          // In Persian RTL mode, keep BOTH Effort & Usage Quota submenus on the LEFT whenever there is
          // >= 200px left of the Model Picker (only fall back to RIGHT on ultra-narrow windows).
          if (parentEl.getAttribute('data-ag-model-sub-side') === 'right' && pRect.left < 200) {
            if (popWrap.style.marginLeft) popWrap.style.removeProperty('margin-left');
            popWrap.removeAttribute('data-ag-submenu-flip-left');
            flippedSubmenus.delete(popWrap);
            if (guardedSub && guardedSub.popWrap === popWrap) clearGuardedSub();
            return;
          }
          // True ONLY if Base UI / Radix already positioned the submenu completely clear to the LEFT of parentEl
          const alreadyClearLeft = (rawLeft + stableWidth <= pRect.left - 1) && (rawLeft >= 4);
          if (alreadyClearLeft) {
            if (popWrap.style.marginLeft) popWrap.style.removeProperty('margin-left');
            if (popWrap.getAttribute('data-ag-submenu-flip-left') !== '1') {
              popWrap.setAttribute('data-ag-submenu-flip-left', '1');
            }
            flippedSubmenus.set(popWrap, {
              parentEl,
              subNode,
              trigger: findTriggerForSubmenu(parentEl, popWrap),
            });
          } else {
            let targetLeft;
            let placedLeft = true;
            if (pRect.left >= 200) {
              // Keep submenu strictly on the LEFT of Model Picker (hug left viewport edge only if needed)
              targetLeft = Math.max(4, pRect.left - stableWidth - 4);
            } else if (vw - pRect.right >= stableWidth + 6) {
              // Ultra-narrow fallback: leave Base UI native right placement untouched
              placedLeft = false;
            } else {
              targetLeft = Math.max(4, pRect.left - stableWidth - 4);
            }
            if (placedLeft) {
              const shift = Math.round(targetLeft - rawLeft);
              const shiftPx = shift + 'px';
              if (popWrap.getAttribute('data-ag-submenu-flip-left') !== '1') {
                popWrap.setAttribute('data-ag-submenu-flip-left', '1');
              }
              flippedSubmenus.set(popWrap, {
                parentEl,
                subNode,
                trigger: findTriggerForSubmenu(parentEl, popWrap),
              });
              if (popWrap.style.marginLeft !== shiftPx) {
                popWrap.style.marginLeft = shiftPx;
              }
            } else {
              if (popWrap.style.marginLeft) popWrap.style.removeProperty('margin-left');
              popWrap.removeAttribute('data-ag-submenu-flip-left');
              flippedSubmenus.delete(popWrap);
              if (guardedSub && guardedSub.popWrap === popWrap) clearGuardedSub();
            }
          }
          // Watch Base UI / Radix transform updates on popWrap so zero single-frame overlap ever appears
          if (!popWrap.__agSubFlipObserver) {
            popWrap.__agSubFlipObserver = new MutationObserver(() => {
              if (layout !== 'rtl' || !popWrap.isConnected || !parentEl.isConnected) {
                flippedSubmenus.delete(popWrap);
                return;
              }
              if (popWrap.__agInSubSync) return;
              popWrap.__agInSubSync = true;
              try { flipSubmenuLeftOfParent(parentEl, subNode); } finally { popWrap.__agInSubSync = false; }
            });
            popWrap.__agSubFlipObserver.observe(popWrap, { attributes: true, attributeFilter: ['style'] });
          }
        };

        const modelPanel = document.querySelector('[data-testid="model-selector-panel"]');
        if (modelPanel) {
          // 1) Shift Model Picker right-aligned to the composer card first so submenus always fit on the LEFT
          alignModelPickerForLeftSubmenus(modelPanel);
          // 2) Re-measure after alignment; keep LEFT whenever >= 200px clearance exists on the left
          const mpRect = modelPanel.getBoundingClientRect();
          const spaceLeft = mpRect.left;
          const spaceRight = vw - mpRect.right;
          const subSide = (spaceLeft < 200 && spaceRight >= 240) ? 'right' : 'left';
          if (modelPanel.getAttribute('data-ag-model-sub-side') !== subSide) {
            modelPanel.setAttribute('data-ag-model-sub-side', subSide);
          }
          document.querySelectorAll('[data-testid="model-quota-panel"], [data-testid="model-selector-effort-header"]').forEach((subEl) => {
            const sr = subEl.getBoundingClientRect();
            if (sr.width > 0 || sr.height > 0) flipSubmenuLeftOfParent(modelPanel, subEl);
            // Second-pass alignment after Base UI commits its initial transform on the next frame
            if (typeof requestAnimationFrame === 'function') {
              requestAnimationFrame(() => {
                if (layout === 'rtl' && modelPanel.isConnected && subEl.isConnected) {
                  alignModelPickerForLeftSubmenus(modelPanel);
                  flipSubmenuLeftOfParent(modelPanel, subEl);
                }
              });
            }
          });
        }
        // Also flip any secondary Radix/Base UI submenu opened from a mirrored Persian menu (e.g. Sidebar "گروه‌بندی بر اساس")
        const openMenus = Array.from(document.querySelectorAll('[data-radix-popper-content-wrapper] > [data-ag-menu-rtl="1"]'));
        if (openMenus.length >= 2) {
          for (let mi = 1; mi < openMenus.length; mi++) {
            flipSubmenuLeftOfParent(openMenus[0], openMenus[mi]);
          }
        }
        for (const [popWrap] of flippedSubmenus.entries()) {
          if (!popWrap.isConnected) flippedSubmenus.delete(popWrap);
        }

        // 5e-2. In RTL mode, flip ALL Sidebar hover preview cards (conversation / coordinator / agent)
        //       to open cleanly on the LEFT of the right-hand Sidebar (native code hardcodes side:"right" with collisionAvoidance:"none").
        const sbEl = document.querySelector('[role="navigation"][aria-label="Sidebar"]');
        if (sbEl) {
          const sbRect = sbEl.getBoundingClientRect();
          if (sbRect.width > 80 && sbRect.left > 160) {
            const positionCardLeftOfSidebar = (popup) => {
              if (!popup || sbEl.contains(popup)) return;
              let popWrap = findPopWrap(popup);
              if (!popWrap) {
                let c = popup;
                while (c && c !== document.body && c.parentElement !== document.body) {
                  const cs = typeof getComputedStyle === 'function' ? getComputedStyle(c) : null;
                  if (cs && (cs.position === 'fixed' || cs.position === 'absolute') && (c.hasAttribute('data-side') || c.style.transform)) {
                    popWrap = c;
                    break;
                  }
                  c = c.parentElement;
                }
                if (!popWrap) popWrap = popup;
              }
              if (!popWrap || popWrap === document.body || sbEl.contains(popWrap)) return;
              const curShift = parseFloat(popWrap.style.marginLeft) || 0;
              const qRect = popWrap.getBoundingClientRect();
              const cardW = popWrap.offsetWidth >= 60 ? popWrap.offsetWidth : qRect.width;
              if (cardW < 60) return;
              const rawLeft = qRect.left - curShift;
              // Only flip cards that Base UI placed on/right-of the right-hand Sidebar
              if (rawLeft < sbRect.left - 24 && qRect.right <= sbRect.left + 4) return;
              const targetLeft = Math.max(8, sbRect.left - cardW - 10);
              const shiftPx = Math.round(targetLeft - rawLeft) + 'px';
              if (popWrap.getAttribute('data-ag-sidebar-card-left') !== '1') {
                popWrap.setAttribute('data-ag-sidebar-card-left', '1');
              }
              if (popup.getAttribute('data-ag-sidebar-card-left') !== '1') {
                popup.setAttribute('data-ag-sidebar-card-left', '1');
                if (enabled) popup.setAttribute('dir', 'rtl');
              }
              if (popWrap.style.marginLeft !== shiftPx) {
                popWrap.style.marginLeft = shiftPx;
              }
              if (!popWrap.__agSbCardObs) {
                popWrap.__agSbCardObs = new MutationObserver(() => {
                  if (layout !== 'rtl' || !popWrap.isConnected || !sbEl.isConnected) return;
                  if (popWrap.__agInSbCardSync) return;
                  popWrap.__agInSbCardSync = true;
                  try { positionCardLeftOfSidebar(popup); } finally { popWrap.__agInSbCardSync = false; }
                });
                popWrap.__agSbCardObs.observe(popWrap, { attributes: true, attributeFilter: ['style', 'data-side'] });
              }
            };
            document.querySelectorAll('[data-hover-card-popup], [data-testid="coordinator-hover-card"], [data-testid="sidebar-agent-hover-card"]').forEach((node) => {
              const popup = node.matches('[data-hover-card-popup]') ? node : (node.closest('[data-hover-card-popup]') || node);
              const pr = popup.getBoundingClientRect();
              if (pr.width > 0 || pr.height > 0) {
                positionCardLeftOfSidebar(popup);
                if (typeof requestAnimationFrame === 'function') {
                  requestAnimationFrame(() => {
                    if (layout === 'rtl' && popup.isConnected && sbEl.isConnected) {
                      positionCardLeftOfSidebar(popup);
                    }
                  });
                }
              }
            });
            // Also keep any right-clipped [role="menu"] opened from the right Sidebar inside left of Sidebar
            document.querySelectorAll('[role="menu"]').forEach((menuEl) => {
              if (menuEl.closest('#antigravity-ui-popup, [data-testid="model-selector-panel"], [data-testid="model-quota-panel"]')) return;
              const mr = menuEl.getBoundingClientRect();
              if (mr.width < 80 || mr.height < 24) return;
              const mWrap = findPopWrap(menuEl) || menuEl;
              const curShift = parseFloat(mWrap.style.marginLeft) || 0;
              const rawLeft = mWrap.getBoundingClientRect().left - curShift;
              if (rawLeft >= sbRect.left - 16 && rawLeft + mr.width > vw - 6) {
                positionCardLeftOfSidebar(menuEl);
              }
            });
          }
        }

        // 5f. Also mirror external-link arrow icon next to "طرح پولی"
        document.querySelectorAll('[data-testid="model-selector-plan-locked-item"] svg, [data-testid="model-selector-plan-locked-item"] .material-symbols-outlined').forEach((ic) => {
          const t = normalizeKey(ic.textContent || '');
          if (t === 'open_in_new' || ic.tagName.toLowerCase() === 'svg') {
            if (!ic.closest('[data-testid="model-selector-icon"]') && ic.getAttribute('data-ag-flip-chevron') !== '1') {
              const parentItem = ic.closest('[data-testid="model-selector-plan-locked-item"]');
              const svgs = parentItem ? parentItem.querySelectorAll('svg, .material-symbols-outlined') : [];
              if (svgs.length > 0 && ic === svgs[svgs.length - 1]) {
                ic.setAttribute('data-ag-flip-chevron', '1');
              }
            }
          }
        });

        // 6. Align Persian step/checklist rows inside chat so check icons sit on the RIGHT
        //    and flip the chevron on Persian duration summary rows (e.g. "۸ دقیقه و ۴۶ ثانیه < ...")
        const chatRoots = document.querySelectorAll('[data-testid="planner-response-text"], [data-testid="chat-message"], .leading-relaxed, main');
        const seenRoots = chatRoots.length > 0 ? chatRoots : [document.body];
        const FA_RE = /[\u0600-\u06FF]/;
        const DUR_RE = /(?:دقیقه|ثانیه|ساعت)\s*(?:و|\s)/;
        const isSvgNode = (n) => n && n.tagName && n.tagName.toLowerCase() === 'svg';
        const isIconOnlyEl = (n) => {
          if (!n) return false;
          if (isSvgNode(n)) return true;
          const cls = String((n.className && typeof n.className === 'string' ? n.className : '') || '');
          if (cls.includes('material-symbols-outlined')) return true;
          if (n.querySelector && n.querySelector('svg, .material-symbols-outlined') && normalizeKey(n.textContent || '') === '') return true;
          return false;
        };
        for (let cr = 0; cr < seenRoots.length; cr++) {
          const scope = seenRoots[cr];
          const flexRows = scope.querySelectorAll('div, button');
          for (let i = 0; i < flexRows.length; i++) {
            const el = flexRows[i];
            if (el.closest('[role="navigation"][aria-label="Sidebar"], [role="menu"], #antigravity-ui-popup, [data-ag-keep-ltr="1"], [data-ag-chat-header="1"], [id*="agentSidePanelInputBox"], pre, .monaco-editor')) continue;
            if (el.matches('a, [data-ag-fa-ltr="1"]')) continue;
            const r = el.getBoundingClientRect();
            if (r.height < 16 || r.height > 58 || r.width < 110) continue;
            const txt = normalizeKey(el.textContent || '');
            if (!txt || txt.length > 180 || !FA_RE.test(txt)) continue;
            const cs = typeof getComputedStyle === 'function' ? getComputedStyle(el) : null;
            if (!cs || !cs.display.includes('flex') || (cs.flexDirection !== 'row' && cs.flexDirection !== 'row-reverse')) continue;
            const firstChild = el.firstElementChild;
            if (!firstChild) continue;
            const hasDirectSvg = Array.from(el.children).some((ch) => isIconOnlyEl(ch));
            const firstHasSvg = isIconOnlyEl(firstChild);
            const hasIconDesc = Boolean(el.querySelector('svg, .material-symbols-outlined'));
            const iconCount = el.querySelectorAll('svg, .material-symbols-outlined').length;
            const isDurationRow = DUR_RE.test(txt) && txt.length >= 10 && txt.length <= 160 && (hasDirectSvg || hasIconDesc) && iconCount <= 2 &&
              (el.tagName === 'BUTTON' || el.getAttribute('role') === 'button' || cs.cursor === 'pointer');
            if (isDurationRow) {
              if (el.getAttribute('data-ag-duration-row') !== '1') {
                el.setAttribute('data-ag-duration-row', '1');
              }
              if (el.parentElement && el.parentElement.children.length === 1) {
                el.setAttribute('data-ag-duration-solo', '1');
              } else {
                el.removeAttribute('data-ag-duration-solo');
              }
              Array.from(el.children).forEach((ch) => {
                if (!isIconOnlyEl(ch) && ch.getAttribute('dir') !== 'rtl') ch.setAttribute('dir', 'rtl');
              });
              continue;
            }
            // Step/checklist row: check circle/spinner icon + Persian label text
            const lastChild = el.lastElementChild;
            const lastHasSvg = isIconOnlyEl(lastChild);
            if ((firstHasSvg || lastHasSvg) && el.children.length >= 2 && el.children.length <= 3) {
              const iconEl = firstHasSvg ? firstChild : lastChild;
              const textEl = firstHasSvg ? el.children[1] : el.children[0];
              const iconRect = iconEl.getBoundingClientRect();
              if (iconRect.width >= 10 && iconRect.width <= 28 && iconRect.height >= 10 && iconRect.height <= 28) {
                const labelTxt = normalizeKey((textEl && textEl.textContent) || '');
                if (FA_RE.test(labelTxt) && !el.querySelector('input, textarea, select') && el.querySelectorAll('button').length === 0 && el.querySelectorAll('svg').length <= 2) {
                  // Skip rows that are just inline code/file links or feedback icon rows
                  if (!el.closest('[data-testid="chat-input"]') && !DUR_RE.test(labelTxt)) {
                    if (el.getAttribute('data-ag-step-row') !== '1') {
                      el.setAttribute('data-ag-step-row', '1');
                    }
                    if (textEl && textEl.getAttribute('dir') !== 'rtl') {
                      textEl.setAttribute('dir', 'rtl');
                    }
                    el.querySelectorAll('span, div').forEach((sub) => {
                      if (sub.closest('code, pre, [data-ag-fa-ltr="1"]')) return;
                      if (!isIconOnlyEl(sub) && /[\u0600-\u06FF]/.test(sub.textContent || '')) {
                        if (sub.getAttribute('dir') !== 'rtl') sub.setAttribute('dir', 'rtl');
                      }
                    });
                  }
                }
              }
            }
          }
        }
        // 6b. Catch any untagged live status row ("در حال انجام کار" / "در حال کار…") inside conversation-view
        const convView = document.querySelector('[data-testid="conversation-view"]');
        if (convView) {
          convView.querySelectorAll('div, span').forEach((el) => {
            if (el.childElementCount > 3) return;
            const t = normalizeKey(el.textContent || '');
            if (/^در حال (?:انجام کار|کار|فکر کردن|تفکر|تولید)(?:[.…\s·\dثانیه]*)?$/.test(t)) {
              const row = el.closest('[data-testid="agent-loading"], [data-testid="ephemeral-tool-status"], [data-testid="live-status-row"]') || (el.tagName === 'DIV' ? el : el.parentElement);
              if (row && row !== convView && row.getAttribute('data-ag-working-row') !== '1') {
                row.setAttribute('data-ag-working-row', '1');
              }
            }
          });
        }

        // 7. Full native RTL mirror for the ENTIRE Settings screen (sidebar on RIGHT, content on LEFT,
        //    breadcrumbs & back button mirrored right, all cards/rows/labels/descriptions right-aligned).
        const settingsSidebar = document.querySelector('[data-testid="settings-sidebar"]');
        const settingsScroller = document.querySelector('[data-testid="settings-main-scroller"]');
        if (settingsSidebar) {
          settingsSidebar.setAttribute('data-ag-settings-rtl', '1');
          settingsSidebar.setAttribute('dir', 'rtl');
        }
        if (settingsScroller) {
          settingsScroller.setAttribute('data-ag-settings-rtl', '1');
          settingsScroller.setAttribute('dir', 'rtl');
        }
        if (settingsSidebar && settingsScroller) {
          // Find the exact common flex container (k1c) holding both settingsSidebar & settingsScroller
          let cur = settingsSidebar.parentElement;
          let depth = 0;
          while (cur && cur !== document.body && depth < 6) {
            if (cur.contains(settingsScroller)) {
              const cs = typeof getComputedStyle === 'function' ? getComputedStyle(cur) : null;
              if (cs && cs.display.includes('flex') && (cs.flexDirection === 'row' || cs.flexDirection === 'row-reverse')) {
                cur.setAttribute('data-ag-settings-split', '1');
                break;
              }
            }
            cur = cur.parentElement;
            depth++;
          }
        }
        const settingsCrumbs = document.querySelector('[data-testid="settings-fullscreen-breadcrumbs"]');
        if (settingsCrumbs) {
          const topBar = settingsCrumbs.parentElement;
          if (topBar) {
            topBar.setAttribute('data-ag-settings-topbar', '1');
            topBar.setAttribute('dir', 'rtl');
            const outer = topBar.parentElement;
            if (outer) {
              outer.querySelectorAll('button').forEach((btn) => {
                const cls = String(btn.className || '');
                if (cls.includes('absolute') && (cls.includes('left-4') || cls.includes('left-'))) {
                  btn.setAttribute('data-ag-settings-back', '1');
                }
              });
            }
          }
          settingsCrumbs.setAttribute('dir', 'rtl');
        }
        // Fallback for Settings modal / sub-views lacking settings-sidebar + settings-main-scroller
        const settingsMarker = document.querySelector(
          '[data-testid="settings-nav-item-Account"], [data-testid="settings-search-input"], [data-testid="voice-settings-change"], [data-testid="seasonal-touches-setting-row"], [data-testid="settings-import-section"], [data-testid="telemetry-setting-row"]'
        );
        if (settingsMarker && !settingsScroller) {
          let sRoot = settingsMarker;
          const appShellEl = document.querySelector('[data-ag-app-shell="1"]');
          while (
            sRoot.parentElement &&
            sRoot.parentElement !== document.body &&
            sRoot.parentElement !== appShellEl &&
            !sRoot.parentElement.matches('[data-ag-app-shell="1"]')
          ) {
            const p = sRoot.parentElement;
            if (p.matches('[role="dialog"]')) { sRoot = p; break; }
            const pr = p.getBoundingClientRect();
            if (appShellEl && p.contains(appShellEl)) break;
            if (pr.width >= vw * 0.45 && pr.height >= (window.innerHeight || 400) * 0.5) {
              sRoot = p;
              if (p.parentElement && (p.parentElement === appShellEl || p.parentElement === document.body)) break;
            } else {
              sRoot = p;
            }
          }
          if (sRoot && sRoot !== document.body && sRoot !== appShellEl && !sRoot.closest('#antigravity-ui-popup')) {
            sRoot.setAttribute('data-ag-settings-rtl', '1');
            sRoot.setAttribute('dir', 'rtl');
          }
        }
        // Also mirror any native app dialog / settings modal (excluding Antigravity UI popup & Overview floating panel)
        document.querySelectorAll('[role="dialog"]').forEach((dlg) => {
          if (dlg.closest('#antigravity-ui-popup') || dlg.closest('#antigravity-update-modal')) return;
          if (dlg.matches('[data-testid="overview-panel-host-overlay"]')) {
            if (dlg.getAttribute('dir') !== 'rtl' && /[\u0600-\u06FF]/.test(dlg.textContent || '')) {
              dlg.setAttribute('dir', 'rtl');
            }
            return;
          }
          if (/[\u0600-\u06FF]/.test(dlg.textContent || '')) {
            if (dlg.getAttribute('data-ag-settings-rtl') !== '1') {
              dlg.setAttribute('data-ag-settings-rtl', '1');
              dlg.setAttribute('dir', 'rtl');
            }
          }
        });

        // 8. Mirror Queued Messages card cleanly in RTL mode
        document.querySelectorAll('[data-testid="queued-messages-card"]').forEach((qc) => {
          if (qc.getAttribute('data-ag-queue-rtl') !== '1') {
            qc.setAttribute('data-ag-queue-rtl', '1');
          }
        });

        // 8a. Mark interactive ask-question card so RTL layout & theme surface rules stay crisp and above Santa hat/snow
        document.querySelectorAll('[data-testid="ask-question-header-text"]').forEach((hdr) => {
          let cur = hdr.parentElement;
          let depth = 0;
          let best = null;
          while (cur && cur !== document.body && depth < 10) {
            if (cur.matches('[data-testid="agent-input-box"], [id*="agentSidePanelInputBox"], [data-testid="conversation-view"]')) break;
            if (cur.querySelector('[data-testid="ask-question-option"], [data-testid="ask-question-writein"], [data-testid="ask-question-collapse-button"]')) {
              best = cur;
            }
            if (best && cur.querySelector('button') && cur.querySelector('.ml-auto')) {
              best = cur;
              break;
            }
            cur = cur.parentElement;
            depth++;
          }
          if (best && best.getAttribute('data-ag-ask-card') !== '1') {
            best.setAttribute('data-ag-ask-card', '1');
          }
        });

        // 8b. Flip chevron inside Persian "فایل تغییر کرد" diff-summary cards so > points LEFT (<)
        document.querySelectorAll('div, button').forEach((el) => {
          if (el.closest('#antigravity-ui-popup, [role="navigation"][aria-label="Sidebar"], [role="menu"]')) return;
          const r = el.getBoundingClientRect();
          if (r.height < 20 || r.height > 64 || r.width < 120) return;
          const txt = normalizeKey(el.textContent || '');
          if (!/فایل\s+تغییر\s+کرد/.test(txt) || txt.length > 90) return;
          const svgs = el.querySelectorAll('svg');
          if (svgs.length >= 1 && svgs.length <= 3) {
            const chev = Array.from(svgs).find((s) => {
              const cls = String(s.getAttribute('class') || '');
              const sr = s.getBoundingClientRect();
              return sr.width >= 10 && sr.width <= 18 && !cls.includes('lucide-file') && !s.closest('button[aria-label*="بازبینی"], button:has(span)');
            });
            if (chev && chev.getAttribute('data-ag-flip-chevron') !== '1') {
              chev.setAttribute('data-ag-flip-chevron', '1');
            }
          }
        });

        // 9. Mark the real bottom action bar inside the composer card (holds [+] + Model + Mode + Mic + Send)
        //    so flex-direction: row-reverse reliably puts [+] & Model on the RIGHT and Send on the LEFT!
        document.querySelectorAll('[data-testid="model-selector-trigger-label"]').forEach((lbl) => {
          let cur = lbl.parentElement;
          let depth = 0;
          while (cur && cur !== document.body && depth < 8) {
            const cs = typeof getComputedStyle === 'function' ? getComputedStyle(cur) : null;
            const r = cur.getBoundingClientRect();
            if (cs && cs.display.includes('flex') && cur.children.length >= 2 && r.width >= 260 && r.height <= 64) {
              if (cur.querySelectorAll('button').length >= 3 && !cur.querySelector('[contenteditable="true"], [data-lexical-editor="true"], textarea')) {
                if (cur.getAttribute('data-ag-composer-bar') !== '1') {
                  cur.setAttribute('data-ag-composer-bar', '1');
                }
                break;
              }
            }
            cur = cur.parentElement;
            depth++;
          }
        });
      } catch {}
    }

    function syncHtmlFlag() {
      if (typeof document === 'undefined' || !document.documentElement) return;
      const html = document.documentElement;
      if (typeof window !== 'undefined' && window.__ANTIGRAVITY_CONFIG__) {
        const gCfg = window.__ANTIGRAVITY_CONFIG__;
        if (gCfg.uiLayout === 'rtl' || gCfg.uiLayout === 'ltr') {
          layout = gCfg.uiLayout;
        }
      }
      if (enabled) {
        html.setAttribute('data-ag-fa', '1');
        html.setAttribute('data-ag-lang', 'fa');
        html.setAttribute('data-ag-fa-ver', '3.9.9');
      } else {
        html.removeAttribute('data-ag-fa');
        html.removeAttribute('data-ag-fa-ver');
        html.setAttribute('data-ag-lang', 'en');
      }
      // Decoupled layout state (independent of Persian translation)
      html.setAttribute('data-ag-layout', layout === 'rtl' ? 'rtl' : 'ltr');
      // Always keep <html> free of dir="rtl" so the top titlebar & Minimize/Maximize/Close stay native LTR.
      html.removeAttribute('dir');
    }

    function translateAttributes(el) {
      if (isProtectedContainer(el)) return;
      let saved = originalAttrs.get(el);
      for (const attr of ATTRS) {
        const current = el.getAttribute(attr);
        if (!current) continue;
        if (enabled) {
          const orig = saved && attr in saved ? saved[attr] : current;
          if (attr === 'aria-label' && PRESERVE_ARIA_LABELS.has(normalizeKey(orig))) {
            continue;
          }
          const translated = engine.translateText(orig);
          if (translated !== orig) {
            if (!saved) {
              saved = {};
              originalAttrs.set(el, saved);
            }
            if (!(attr in saved)) saved[attr] = orig;
            trackedAttrEls.add(el);
            if (current !== translated) {
              el.setAttribute(attr, translated);
            }
          }
        } else if (saved && attr in saved && current !== saved[attr]) {
          el.setAttribute(attr, saved[attr]);
        }
      }
    }

    function restoreAll() {
      isMutating = true;
      try {
        for (const node of Array.from(trackedNodes)) {
          if (originalTextNodes.has(node) && node.isConnected !== false) {
            const orig = originalTextNodes.get(node);
            if (node.nodeValue !== orig) node.nodeValue = orig;
          }
        }
        for (const el of Array.from(trackedAttrEls)) {
          const saved = originalAttrs.get(el);
          if (!saved || el.isConnected === false) continue;
          for (const attr of ATTRS) {
            if (attr in saved && el.getAttribute(attr) !== saved[attr]) {
              el.setAttribute(attr, saved[attr]);
            }
          }
        }
        cleanupLayoutMarkers();
      } finally {
        isMutating = false;
      }
    }

    function walkAndApply(root) {
      if (!root || typeof document === 'undefined') return;
      if (root.nodeType === 1 && isProtectedContainer(root)) return;

      let changed = false;
      isMutating = true;
      try {
        if (root.nodeType === 1) {
          translateAttributes(root);
          const allEls = root.querySelectorAll('[placeholder],[title],[aria-label],[data-tooltip]');
          for (let i = 0; i < allEls.length; i++) {
            translateAttributes(allEls[i]);
          }
        }

        if (root.nodeType === 1 && SKIP_TAGS.has(root.tagName)) return;

        const walker = document.createTreeWalker(
          root,
          NodeFilter.SHOW_TEXT,
          {
            acceptNode(node) {
              const parent = node.parentElement;
              if (!parent || isProtectedElement(parent)) {
                return NodeFilter.FILTER_REJECT;
              }
              if (!node.nodeValue || !node.nodeValue.trim()) {
                return NodeFilter.FILTER_SKIP;
              }
              return NodeFilter.FILTER_ACCEPT;
            },
          }
        );

        let node;
        while ((node = walker.nextNode())) {
          if (enabled) {
            const curVal = node.nodeValue;
            const orig = (originalTextNodes.has(node) && /[\u0600-\u06FF]/.test(curVal))
              ? originalTextNodes.get(node)
              : curVal;
            const peCheck = node.parentElement;
            const keepModelTermEn = peCheck
              && (normalizeKey(orig) === 'Orchestrator' || normalizeKey(curVal) === 'هماهنگ‌کننده')
              && Boolean(peCheck.closest('[data-testid="model-selector-panel"], [data-testid="model-selector-trigger"], [data-testid="model-selector-orchestrator"]'));
            let translated = keepModelTermEn ? 'Orchestrator' : engine.translateText(orig);
            if (keepModelTermEn && curVal !== 'Orchestrator') {
              node.nodeValue = 'Orchestrator';
              changed = true;
            }
            if (translated === orig && normalizeKey(orig) === 'and' && peCheck && peCheck.closest('[data-testid="post-onboarding-terms-body"]')) {
              const lead = orig.match(/^\s*/)[0];
              const trail = orig.match(/\s*$/)[0];
              translated = lead + 'و' + trail;
            }
            if (translated !== orig) {
              originalTextNodes.set(node, orig);
              trackedNodes.add(node);
              if (node.nodeValue !== translated) {
                node.nodeValue = translated;
                changed = true;
              }
              const pe = node.parentElement;
              const isActionWithInlineText = pe && (pe.tagName === 'BUTTON' || pe.tagName === 'A') && pe.childElementCount <= 2
                && !pe.closest('[data-ag-composer-bar="1"], [data-testid="input-box-bottom-toolbar"], .agy-composer-footer, [data-testid="model-selector-trigger"], [role="navigation"][aria-label="Sidebar"], [data-ag-chat-header="1"], [data-ag-left-header="1"], [data-ag-menu-rtl="1"]');
              if (pe && (pe.childElementCount === 0 || isActionWithInlineText) && !pe.hasAttribute('data-ag-fa-ltr') && !pe.closest('[data-ag-keep-ltr="1"]') && !pe.closest('[role="navigation"][aria-label="Sidebar"] [data-ag-row-time="1"]')) {
                const tr = normalizeKey(translated);
                const startsFaOrFaDigit = /^[\u0600-\u06FF\u06F0-\u06F9]/.test(tr);
                const isBrandDot = /^Google AI Pro/.test(tr);
                if (startsFaOrFaDigit && /[\u0600-\u06FF]/.test(tr) && !isBrandDot) {
                  if (pe.getAttribute('data-ag-fa-rtl') !== '1') {
                    pe.setAttribute('data-ag-fa-rtl', '1');
                    pe.setAttribute('dir', 'rtl');
                  }
                } else if (isBrandDot && pe.getAttribute('dir') !== 'ltr') {
                  pe.setAttribute('data-ag-fa-ltr', '1');
                  pe.setAttribute('dir', 'ltr');
                }
              }
            }
          } else if (originalTextNodes.has(node)) {
            const orig = originalTextNodes.get(node);
            if (node.nodeValue !== orig) {
              node.nodeValue = orig;
              changed = true;
            }
          }
        }
      } finally {
        isMutating = false;
      }

      if (changed && typeof window !== 'undefined' && typeof window.__ANTIGRAVITY_SCAN_RTL__ === 'function') {
        try {
          window.__ANTIGRAVITY_FA_IN_FLUSH__ = true;
          window.__ANTIGRAVITY_SCAN_RTL__();
        } finally {
          window.__ANTIGRAVITY_FA_IN_FLUSH__ = false;
        }
      }
    }

    function flush() {
      scheduled = false;
      if (!enabled && layout !== 'rtl') return;
      const roots = Array.from(pendingRoots);
      pendingRoots.clear();
      if (enabled) {
        for (const r of roots) {
          if (r && r.isConnected !== false) {
            walkAndApply(r);
          }
        }
        markChatLtrChips();
      }
      if (layout === 'rtl') {
        applyRtlMirrorMarkers();
        if (enabled) applyPersianLeafRtl();
      }
    }

    function schedule(root) {
      pendingRoots.add(root || document.body);
      if (!scheduled) {
        scheduled = true;
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(flush);
        } else {
          setTimeout(flush, 16);
        }
      }
    }

    // Invert horizontal drag delta on mirrored SplitPane sashes (side-panel-sash & sidebar-sash)
    // so dragging RIGHT moves the divider RIGHT (widening the left Browser pane) naturally in RTL mode!
    let sashDragState = null;
    function onSashMouseDown(e) {
      if (layout !== 'rtl') return;
      const t = e.target;
      if (!t || typeof t.closest !== 'function') return;
      const sash = t.closest('[data-testid="side-panel-sash"], [data-testid="sidebar-sash"]');
      if (!sash) return;
      sashDragState = { startX: e.clientX, startScreenX: e.screenX, target: t };
    }
    function onSashMouseMove(e) {
      if (!sashDragState || e.__agMirrored) return;
      if (layout !== 'rtl' || e.buttons === 0) { sashDragState = null; return; }
      e.stopImmediatePropagation();
      const mirroredX = Math.round(2 * sashDragState.startX - e.clientX);
      const mirroredScreenX = Math.round(2 * sashDragState.startScreenX - e.screenX);
      const ev = new MouseEvent('mousemove', {
        bubbles: true,
        cancelable: true,
        clientX: mirroredX,
        clientY: e.clientY,
        screenX: mirroredScreenX,
        screenY: e.screenY,
        buttons: e.buttons,
        button: e.button,
        ctrlKey: e.ctrlKey,
        shiftKey: e.shiftKey,
        altKey: e.altKey,
        metaKey: e.metaKey,
        view: typeof window !== 'undefined' ? window : null,
      });
      ev.__agMirrored = true;
      (sashDragState.target || document).dispatchEvent(ev);
    }
    function onSashMouseUp(e) {
      if (!sashDragState || e.__agMirrored) return;
      const st = sashDragState;
      sashDragState = null;
      e.stopImmediatePropagation();
      const mirroredX = Math.round(2 * st.startX - e.clientX);
      const mirroredScreenX = Math.round(2 * st.startScreenX - e.screenX);
      const ev = new MouseEvent('mouseup', {
        bubbles: true,
        cancelable: true,
        clientX: mirroredX,
        clientY: e.clientY,
        screenX: mirroredScreenX,
        screenY: e.screenY,
        buttons: 0,
        button: e.button,
        view: typeof window !== 'undefined' ? window : null,
      });
      ev.__agMirrored = true;
      (st.target || document).dispatchEvent(ev);
    }

    function attachSashMirror() {
      if (typeof window === 'undefined' || window.__AGY_SASH_MIRROR_CLEANUP__) return;
      window.addEventListener('mousedown', onSashMouseDown, true);
      window.addEventListener('mousemove', onSashMouseMove, true);
      window.addEventListener('mouseup', onSashMouseUp, true);
      window.addEventListener('blur', () => { sashDragState = null; });
      window.__AGY_SASH_MIRROR_CLEANUP__ = () => {
        try {
          window.removeEventListener('mousedown', onSashMouseDown, true);
          window.removeEventListener('mousemove', onSashMouseMove, true);
          window.removeEventListener('mouseup', onSashMouseUp, true);
        } catch {}
        delete window.__AGY_SASH_MIRROR_CLEANUP__;
      };
    }

    let titlebarGuardCleanup = null;
    let fontsResizeTimer = null;
    let isDestroyed = false;
    function attachTitlebarGuard() {
      if (typeof window === 'undefined' || titlebarGuardCleanup) return;
      let rafId = 0;
      const syncNow = () => {
        if (isDestroyed || layout !== 'rtl') return;
        if (rafId) return;
        const run = () => {
          rafId = 0;
          if (isDestroyed || layout !== 'rtl') return;
          try { applyRtlMirrorMarkers(); } catch {}
        };
        rafId = typeof requestAnimationFrame === 'function' ? requestAnimationFrame(run) : setTimeout(run, 16);
      };
      const onResize = () => syncNow();
      window.addEventListener('resize', onResize, { passive: true });
      const sidebarTimers = [];
      const onDocClick = (e) => {
        if (isDestroyed || layout !== 'rtl') return;
        const t = e.target;
        if (!t || typeof t.closest !== 'function') return;
        if (t.closest('button[data-testid="sidebar-toggle"], button[data-testid="toggle-aux-sidebar"], button[data-testid="toggle-maximize-pane"]')) {
          syncNow();
          [60, 180, 340].forEach((ms) => {
            const id = setTimeout(() => { if (!isDestroyed) syncNow(); }, ms);
            sidebarTimers.push(id);
          });
        }
      };
      document.addEventListener('click', onDocClick, false);
      let ro = null;
      if (typeof ResizeObserver !== 'undefined') {
        try {
          ro = new ResizeObserver(() => syncNow());
          const ch0 = document.querySelector('[data-ag-chat-header="1"]');
          const sb0 = document.querySelector('[role="navigation"][aria-label="Sidebar"]');
          if (ch0) ro.observe(ch0);
          if (sb0) ro.observe(sb0);
          if (document.body) ro.observe(document.body);
        } catch {}
      }
      const timerId = setInterval(() => {
        if (isDestroyed || document.hidden) return;
        if (layout === 'rtl') syncNow();
        else if (enabled) { try { positionCleanerForLtr(); } catch {} }
      }, 500);
      titlebarGuardCleanup = () => {
        try { window.removeEventListener('resize', onResize); } catch {}
        try { document.removeEventListener('click', onDocClick, false); } catch {}
        try { if (ro) ro.disconnect(); } catch {}
        sidebarTimers.forEach((id) => { try { clearTimeout(id); } catch {} });
        sidebarTimers.length = 0;
        try { clearInterval(timerId); } catch {}
        if (rafId) {
          try {
            if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(rafId);
            else clearTimeout(rafId);
          } catch {}
          rafId = 0;
        }
        titlebarGuardCleanup = null;
      };
    }

    function start() {
      if (typeof document === 'undefined' || !document.body) return;
      isDestroyed = false;
      cleanupLayoutMarkers();
      syncHtmlFlag();
      attachSashMirror();
      attachSubmenuSafeGuard();
      attachTitlebarGuard();
      if (enabled && typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
        try {
          document.fonts.ready.then(() => {
            if (isDestroyed || typeof window === 'undefined' || typeof window.dispatchEvent !== 'function') return;
            if (fontsResizeTimer) clearTimeout(fontsResizeTimer);
            fontsResizeTimer = setTimeout(() => {
              fontsResizeTimer = null;
              if (isDestroyed) return;
              try { window.dispatchEvent(new Event('resize')); } catch {}
            }, 120);
          });
        } catch {}
      }
      if (enabled) {
        walkAndApply(document.body);
        markChatLtrChips();
        if (layout === 'rtl') { applyRtlMirrorMarkers(); applyPersianLeafRtl(); }
      } else {
        restoreAll();
        if (layout === 'rtl') { applyRtlMirrorMarkers(); }
      }
      if (observer) return;

      observer = new MutationObserver((mutations) => {
        if (isMutating || (!enabled && layout !== 'rtl')) return;
        for (const m of mutations) {
          if (m.type === 'childList') {
            for (const added of m.addedNodes) {
              if (added.nodeType === 1) {
                if (!window.__AGY_FIXING_CLEANER__ && (added.id === 'ag-cleaner-pill' || (added.querySelector && added.querySelector('#ag-cleaner-pill')))) {
                  try {
                    if (layout === 'rtl') applyRtlMirrorMarkers();
                    else if (enabled) positionCleanerForLtr();
                  } catch {}
                }
                schedule(added);
              }
              else if (added.nodeType === 3 && added.parentElement) schedule(added.parentElement);
            }
          } else if (m.type === 'characterData' && m.target && m.target.parentElement) {
            schedule(m.target.parentElement);
          }
        }
      });

      observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
      });
    }

    function setState(nextEnabled, nextLayout) {
      const en = Boolean(nextEnabled);
      const lay = nextLayout === 'rtl' ? 'rtl' : 'ltr';
      const changed = en !== enabled || lay !== layout;
      enabled = en;
      layout = lay;
      syncHtmlFlag();

      if (!enabled) {
        pendingRoots.clear();
        restoreAll();
        if (lay === 'rtl') {
          applyRtlMirrorMarkers();
        } else {
          cleanupLayoutMarkers();
        }
      } else {
        if (lay === 'ltr') {
          cleanupLayoutMarkers();
        }
        if (typeof document !== 'undefined' && document.body) {
          walkAndApply(document.body);
          markChatLtrChips();
        }
        if (lay === 'rtl') {
          applyRtlMirrorMarkers();
          applyPersianLeafRtl();
        }
      }

      if (changed && typeof window !== 'undefined' && typeof window.__ANTIGRAVITY_SCAN_RTL__ === 'function') {
        try {
          window.__ANTIGRAVITY_FA_IN_FLUSH__ = true;
          window.__ANTIGRAVITY_SCAN_RTL__();
        } finally {
          window.__ANTIGRAVITY_FA_IN_FLUSH__ = false;
        }
      }
    }

    function setEnabled(nextState) {
      setState(nextState, layout);
    }

    function setLayout(nextLayout) {
      setState(enabled, nextLayout);
    }

    function destroy() {
      if (window.__AGY_SASH_MIRROR_CLEANUP__) {
        try { window.__AGY_SASH_MIRROR_CLEANUP__(); } catch {}
      }
      isDestroyed = true;
      if (fontsResizeTimer) {
        try { clearTimeout(fontsResizeTimer); } catch {}
        fontsResizeTimer = null;
      }
      if (window.__AGY_SUBMENU_GUARD_CLEANUP__) {
        try { window.__AGY_SUBMENU_GUARD_CLEANUP__(); } catch {}
      }
      if (titlebarGuardCleanup) {
        try { titlebarGuardCleanup(); } catch {}
      }
      sashDragState = null;
      if (observer) {
        try { observer.disconnect(); } catch {}
        observer = null;
      }
      restoreAll();
      if (typeof document !== 'undefined' && document.documentElement) {
        document.documentElement.removeAttribute('data-ag-fa');
        document.documentElement.removeAttribute('data-ag-lang');
        document.documentElement.removeAttribute('data-ag-layout');
        document.documentElement.removeAttribute('data-ag-fa-ver');
        document.documentElement.removeAttribute('dir');
      }
      trackedNodes.clear();
      trackedAttrEls.clear();
    }

    return {
      engine,
      start,
      setEnabled,
      setLayout,
      setState,
      destroy,
      isEnabled: () => enabled,
      getLayout: () => layout,
      translateText: engine.translateText,
    };
  }

  return {
    buildEngine,
    createDOMTranslator,
    toPersianDigits,
    isProtectedElement,
  };
});
