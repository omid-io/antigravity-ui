/**
 * Response End Sound Module for Antigravity UI Studio (Group 3)
 * - Plays assets/notify.mp3 (or WebAudio chime fallback) when AI finishes replying
 * - B7 Fix: Zero background setInterval timers run when respSound is disabled.
 *
 * Note: chatNavBar, quickEditBtn, and quickReplyBtn were removed after review
 * because Antigravity natively provides message timeline dots, Copy/Undo, and Ctrl+L quote.
 */

export function getChatToolsCss() {
  return '';
}

export function getChatToolsRuntimeJs(soundDataUrl = '') {
  const safeSoundUrl = JSON.stringify(soundDataUrl || '');
  return `
  (function initAgyRespSound() {
    if (window.__AGY_RESP_SOUND_INSTALLED__) {
      if (window.__AGY_SYNC_CHAT_TOOLS__) window.__AGY_SYNC_CHAT_TOOLS__();
      return;
    }
    window.__AGY_RESP_SOUND_INSTALLED__ = true;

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

    // Clean up any DOM artifacts left over from the removed nav bar / quick buttons
    const cleanupRemovedArtifacts = () => {
      ['agy-chat-nav-bar', 'agy-reply-banner', 'agy-edit-banner', 'agy-chat-toast'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.remove();
      });
      document.querySelectorAll('.agy-quick-edit-btn, .agy-quick-reply-btn, .agy-quick-edit-fallback-row, .agy-quick-reply-row-ai').forEach((n) => n.remove());
    };

    window.__AGY_SYNC_CHAT_TOOLS__ = () => {
      cleanupRemovedArtifacts();
      syncSoundTimer();
    };
    window.__AGY_SYNC_CHAT_TOOLS__();
  })();
  `;
}
