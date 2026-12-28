# 📊 Antigravity UI Health & Progress Ledger

> **Version Baseline:** 3.8.5 (Antigravity 2.40.0+ Verified, `feat/issue-1-integration`)  
> **Last Verified Date:** 2026-12-28  

---

## 🟢 Verified Functional Capabilities (Protected)
- [x] **Zero-CDP Electron Bootloader (`agy-boot.js`):** Hooks `app.on('web-contents-created')` for `hubWcv` (`https://127.0.0.1:<port>/`), excluding `webview` (`agy-mcp-app://`) and `data:` helper views, injecting via atomic `<style id="antigravity-ui-style">` and `executeJavaScript` (`/api/runtime-css` + `applySeq` monotonic guard + `window.__ANTIGRAVITY_SCAN_RTL__`). Also hooks Electron native Menu translation when Persian UI is enabled.
- [x] **Zero-Dependency Sidecar Self-Healer (`asar-healer.mjs`):** Pure-Node ASAR reader/writer (`process.noAsar = true`) that detects and heals overwritten `app.asar` after Antigravity updates without external `node_modules`.
- [x] **Unified 3-Tab Popup (`popup-engine.js`, `575px`, zero-scroll):** Reorganized into `Themes` (default active), `Workspace` (Chat Typography + Tools/Sound + Sidebar Ergonomics), and `Text & RTL` (Direction/Layout + Persian UI + Mirrored RTL + Fonts + 3-col UI Scales). Versioned via `POPUP_ENGINE_VERSION` (`2400ui42-fit-575`), hot-reloaded live via `POST /api/reload`, and verified zero-scroll in both EN & FA with `Compact Density` free of truncation.
- [x] **G1 — Modular 6-Theme System (`global-themes.mjs`):** `default`, `glassmorphism`, `apple`, `liquid-glass`, `soft`, `clay` with per-section toggles (`shell`, `sidebar`, `composer`, `bubble`, `cards`), floating island sidebar, smart `Restart AGY` confirmation modal, and hot-reload (`/api/reload` reloads `global-themes.mjs`, `popup-engine.js`, `chat-tools.mjs`).
- [x] **G2 — Modular Font System (`fonts-manager.mjs`):** System font catalogs, custom font upload/remove (`/api/fonts*`), and independent `Persian`, `English`, `Code`, and `Panel` font selectors.
- [x] **G3 — Chat Tools & Sound (`chat-tools.mjs`):** Response end notification sound (`respSound` + `assets/notify.mp3` + `Test` button) and per-pane `Turn Navigator (↑/↓)` bound to official `[data-testid="conversation-navigator-turn"]` selectors.
- [x] **G4 — Granular UI Scales:** Independent `sidebarFontSize`, `chatUiScale`, `settingsUiScale`, and `modelUiScale` pill steppers targeting full conversation-view, settings, and model surfaces.
- [x] **G5 — Opt-In Persian Localization (`fa-dict.json`, `fa-translator.js`):** Strict English default (`uiLang: 'en'`), zero dict/engine emitted in `EN + LTR`, live SSE toggle, localized popup/modals/slash actions, light-mode submenu surfaces, and Smart RTL detection inside `agent-input-box`.
- [x] **G6 — Independent Mirrored RTL Shell (`uiLayout: "ltr" | "rtl"`):** Fully decoupled from `uiLang === 'fa'`, using official Antigravity `2.40+` selectors (`.agy-inset-shell`, `sidebar-split`, `aux-pane-split`, `window-controls-reserve`, `toggle-aux-sidebar`, `settings-search-input`, `[role="switch"]`). Fixed single-row `46px` mirrored titlebar, Tailwind v4 switch knob RTL offsets, floating sidebar shadow clipping, and Settings modal close (`×`) button repositioned to top-left.
- [x] **Clean 2.40.0 DOM & Redesigned Sidebar Support (`main.mjs` & `popup-engine.js`):** Adapted `#antigravity-ui-sidebar-btn` to the redesigned `2.40.0` horizontal sidebar footer (`UI Studio` / `استودیو رابط کاربری`), preserved `window.electronNative?.hasCustomWindowControls` guard in `syncTitleBarOverlay()`.
- [x] **Update Change Tree Scanner (`scripts/antigravity-diff-tree.mjs`):** Captures `2.40.0` baseline (202 `dist/*.js` modules, 23 IPC channels, 14 Preload APIs, `http://127.0.0.1` origin, `WCV_THREE_LAYER_STACK`, Electron fuses) in `.specify/memory/update-tree.json` & `update-tree.md`.
- [x] **Smart RTL for Code & Text Boxes (`plugin/sidecars/studio/main.mjs`):** `isCodeContentRTL()` detection in `scanSmartRTL()` and `[data-agy-code-rtl="true"]` CSS overrides preserving code headers and `.monaco-editor` in LTR.

---

## 🛡️ Verification Gate
- [x] Syntax verification & 13-stage integration test: `npm test` passing cleanly (`13/13 PASS`).
- [x] Theme/popup diagnostic check: `diag-g1.mjs` (`POPUP JS SYNTAX: OK`, all 6 themes brace-balanced).
- [x] Visual verification: headless Chrome screenshots in `screenshots/ui-verify/popup-3tab-{themes,workspace,textrtl}-{en,fa}.png` (`575px`, `0px` scroll).
- [x] Update Change Tree scan: `npm run diff:antigravity` verified on Antigravity `2.40.0`.
