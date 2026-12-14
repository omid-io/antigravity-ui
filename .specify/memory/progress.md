# 📊 Antigravity UI Health & Progress Ledger

> **Version Baseline:** 3.8.2 (Antigravity 2.40.0 Verified)  
> **Last Verified Date:** 2026-12-12  

---

## 🟢 Verified Functional Capabilities (Protected)
- [x] **Zero-CDP Electron Bootloader (`agy-boot.js`):** Hooks `app.on('web-contents-created')` for `hubWcv` (`https://127.0.0.1:<port>/`), excluding `webview` (`agy-mcp-app://`) and `data:` helper views, injecting via atomic `<style id="antigravity-ui-style">` and `executeJavaScript` (`/api/runtime-css` + `applySeq` monotonic guard + `window.__ANTIGRAVITY_SCAN_RTL__`).
- [x] **Zero-Dependency Sidecar Self-Healer (`asar-healer.mjs`):** Pure-Node ASAR reader/writer (`process.noAsar = true`) that detects and heals overwritten `app.asar` after Antigravity updates without external `node_modules`.
- [x] **Sidebar Popup Only (`has_web_ui: false`):** Disabled redundant Aux Pane web UI in `sidecar.json` so `#antigravity-ui-sidebar-btn` + `#antigravity-ui-popup` is the single fast entry point, with `POPUP_ENGINE_VERSION` build-stamped for hot-reload, race-free `syncConfigFromUI`, and `MutationObserver` attachment.
- [x] **Clean 2.40.0 DOM & Redesigned Sidebar Support (`main.mjs` & `popup-engine.js`):** Adapted `#antigravity-ui-sidebar-btn` to the redesigned `2.40.0` horizontal sidebar footer (inserts compact `UI` pill button immediately after the left-side `⚙️` Settings gear button, flexible with or without extra plugin buttons), cleaned up redundant `a[href="/"]` / `settings-button` CSS overrides, tuned `new-conversation-button` for `narrowSidebar`, and added `window.electronNative?.hasCustomWindowControls` guard in `syncTitleBarOverlay()`.
- [x] **Update Change Tree Scanner (`scripts/antigravity-diff-tree.mjs`):** Captures `2.40.0` baseline (202 `dist/*.js` modules, 23 IPC channels, 14 Preload APIs, `http://127.0.0.1` origin, `WCV_THREE_LAYER_STACK`, Electron fuses) in `.specify/memory/update-tree.json` & `update-tree.md`.
- [x] **Smart RTL for Code & Text Boxes (`plugin/sidecars/studio/main.mjs`):** Added `isCodeContentRTL()` detection in `scanSmartRTL()` and `[data-agy-code-rtl="true"]` CSS overrides for `<pre>` / `div.p-3` / `<code>` blocks containing predominantly Persian/Arabic text, preserving code card header bars (language badge & action buttons) and `.monaco-editor` in LTR, and adding Persian font fallback (`${appCodeStack}, ${appFontStack}`).

---

## 🛡️ Verification Gate
- [x] Syntax verification & 12-stage integration test: `npm test` passing cleanly.
- [x] Update Change Tree scan: `npm run diff:antigravity` verified on Antigravity `2.40.0`.
