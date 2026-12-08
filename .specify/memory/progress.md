# 📊 Antigravity UI Health & Progress Ledger

> **Version Baseline:** 3.6.24 (Antigravity 2.38.0 Verified)  
> **Last Verified Date:** 2026-12-08  

---

## 🟢 Verified Functional Capabilities (Protected)
- [x] **Zero-CDP Electron Bootloader (`agy-boot.js`):** Hooks `app.on('web-contents-created')` for `hubWcv` (`https://127.0.0.1:<port>/`), excluding `webview` (`agy-mcp-app://`) and `data:` helper views, injecting via atomic `<style id="antigravity-ui-style">` and `executeJavaScript` (`/api/runtime-css` + `applySeq` monotonic guard + `window.__ANTIGRAVITY_SCAN_RTL__`).
- [x] **Zero-Dependency Sidecar Self-Healer (`asar-healer.mjs`):** Pure-Node ASAR reader/writer (`process.noAsar = true`) that detects and heals overwritten `app.asar` after Antigravity updates without external `node_modules`.
- [x] **Sidebar Popup Only (`has_web_ui: false`):** Disabled redundant Aux Pane web UI in `sidecar.json` so `#antigravity-ui-sidebar-btn` + `#antigravity-ui-popup` is the single fast entry point, with `POPUP_ENGINE_VERSION` build-stamped for hot-reload, race-free `syncConfigFromUI`, and `MutationObserver` attachment.
- [x] **Clean 2.38.0 DOM Architecture (`main.mjs`):** Rewrote layout/bubble/input/sidebar CSS for `2.38.0` selectors (`sidebar-split`, `aux-pane-split`, `agy-user-bubble`, `surface-composer-card`, `project-header-actions`, `conversation-row-sidebar`), replaced brittle width/sash hijacking with native `Ctrl+B`/`Ctrl+Shift+N` compatibility plus separate `Compact Sidebar Density` (`p-compactDensity`) and pure `max-width` `Narrow Sidebar` (`p-narrowSidebar`, `160px-235px`) switches.
- [x] **Update Change Tree Scanner (`scripts/antigravity-diff-tree.mjs`):** Captures `2.38.0` baseline (198 `dist/*.js` modules, 22 IPC channels, 14 Preload APIs, Electron fuses) in `.specify/memory/update-tree.json` & `update-tree.md`.

---

## 🛡️ Verification Gate
- [x] Syntax verification & 12-stage integration test: `npm test` passing cleanly.
- [x] Update Change Tree scan: `npm run diff:antigravity` verified on Antigravity `2.38.0`.
