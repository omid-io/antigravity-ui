# 🗺️ Antigravity UI Architecture Mindmap & Component Registry

> **SSOT (Single Source of Truth):** Complete mapping of components, injection pathways, DOM selectors, and configuration stores for `antigravity-ui`.
> **Agent Protocol:** Read this map before making changes to selectors, styles, or patch logic to prevent regressions across Antigravity IDE updates.

---

## 🏛️ System Overview
- **Name:** Antigravity UI & Multilingual Studio
- **Domain:** UI Customization, Workspace Ergonomics, RTL/BiDi typography, Zero-CDP Electron Bootloader.
- **Target Host:** Google Antigravity (`2.40.0+`, `WebContentsView` Hub UI on `http://127.0.0.1:<port>/`) & Antigravity IDE (VS Code-based).
- **Core Runtime:** Node.js ESM/CJS + Electron `ELECTRON_RUN_AS_NODE` sidecar (`sidecar_sdk`).

---

## 🧩 Architectural Topology

```
[antigravity-ui]
   │
   ├── bin/
   │    ├── index.js          ──> CLI Entrypoint (Plugin sync + Bootloader install + Restore)
   │    └── payload.js        ──> Legacy --patch payload (updated for WebContentsView)
   │
   ├── lib/
   │    ├── patcher.js        ──> ASAR backup/verify/restore + Bootloader exports
   │    ├── updater.js        ──> Auto-update check & SemVer synchronization
   │    └── banner.js         ──> Terminal ASCII headers
   │
   ├── plugin/
   │    ├── plugin.json       ──> Native Antigravity Plugin manifest (1.1.0 compliant)
   │    └── sidecars/studio/
   │         ├── sidecar.json      ──> has_web_ui: false (Sidebar popup only)
   │         ├── agy-boot.js       ──> Electron entrypoint wrapper (web-contents-created + Menu hook)
   │         ├── asar-healer.mjs   ──> Zero-dependency ASAR reader/writer & self-healer
   │         ├── main.mjs          ──> Sidecar server (SSE /api/events, /api/reload, /api/fonts*, /api/relaunch)
   │         ├── global-themes.mjs ──> Unified 6-theme engine + shared CSS guards (hot-reloadable)
   │         ├── fonts-manager.mjs ──> System font catalog & custom font upload/remove
   │         ├── chat-tools.mjs    ──> Turn Navigator (↑/↓) & Response End Sound (hot-reloadable)
   │         ├── fa-translator.js  ──> Opt-in Persian translator + independent Mirrored RTL marker engine
   │         ├── fa-dict.json      ──> Persian UI & slash-action dictionary (loaded only when uiLang === 'fa')
   │         └── popup-engine.js   ──> 3-tab unified popup (`Themes`, `Workspace`, `Text & RTL`, `575px`, hot-reloadable)
   │
   ├── scripts/
   │    └── antigravity-diff-tree.mjs ──> Automated Update Change Tree & Blast-Radius Scanner
   │
   └── .specify/memory/       ──> Living Memory Bank (Constitution, System Map, Progress, Update Tree)
```

---

## 🎯 Runtime Injection & Platform Bindings

| Component / Feature | Host Trigger / Lifecycle | DOM / IPC Target | Storage / State File |
| :--- | :--- | :--- | :--- |
| **Electron Bootloader** | `agy-boot.js` (`package.json:main` -> `app.on('web-contents-created')`) | `contents.getType() !== 'webview'` & `https://127.0.0.1:\d+/` (`hubWcv` only) | `contents.insertCSS({ cssOrigin: 'user' })` + `executeJavaScript` |
| **Live Config & SSE Sync** | `GET /api/events` (SSE) & `POST /api/config` on `127.0.0.1:58888/58889` | Instant CSS/JS re-apply without window reload | `~/.antigravity-ui.json` |
| **Self-Healing Watchdog** | Sidecar startup (`runSelfHealingCheck()` in `main.mjs`) | Re-installs `agy-boot.js` if Antigravity update overwrote `app.asar` | `app.asar.bak` + `app.asar.meta.json` |
| **Native Aux Pane UI** | `sidecar.json` (`has_web_ui: true`, `SIDECAR_UI_ENTRYPOINT_AUX_PANE`) | `SidecarApp` + `window.sidecar` + Bootloader status banner | `~/.antigravity-ui.json` |
| **Hot-Reload Endpoint** | `POST http://127.0.0.1:58888/api/reload` | Reloads `global-themes.mjs`, `popup-engine.js`, `chat-tools.mjs` without restarting Antigravity (`main.mjs` & `fa-translator.js` require restart) | In-memory sidecar modules |
| **Mirrored RTL Shell (`uiLayout`)** | `fa-translator.js` + `mirroredLayoutCSS` + `getSharedGuardsCss()` | `.agy-inset-shell`, `[data-testid="sidebar-split"]`, `[data-testid="aux-pane-split"]`, `[data-testid="window-controls-reserve"]`, `button[data-testid="toggle-aux-sidebar"]`, `[data-testid="custom-window-controls"]`, `div[class*="@container/titlebar"]`, `[data-testid="settings-search-input"]`, `[role="switch"].h-6.w-11`, `[role="switch"].h-4.w-7` | `data-ag-layout="rtl"` (decoupled from `uiLang`) |
| **Turn Navigator & Sound** | `chat-tools.mjs` | `[data-testid="conversation-view"]`, `[data-testid="conversation-navigator-turn"]`, `[data-testid="agent-input-box"]`, `assets/notify.mp3` | `~/.antigravity-ui.json` |
| **Sidebar Button & Popup** | `popup-engine.js` DOM mount | `[role="navigation"][aria-label="Sidebar"]`, `button[data-testid="settings-button"]` -> `#antigravity-ui-sidebar-btn` + `#antigravity-ui-popup` (`338×575px`, `.rtl-is-light` light mode class, 3 tabs: `ptab-global-themes`, `ptab-theme`, `ptab-typo`) | `localStorage` + `/api/config` |
| **2.38.0 Conflict Guards** | Scoped CSS + rAF coalesced `MutationObserver` | Excludes `customWindowControls` min/max/close, `floating-composer`, quota indicator, seasonal snow/`Hide snow`, `.monaco-editor`, `agy-mcp-app://` | Dynamic CSS via `insertCSS` |

---

## 🛡️ Critical Invariants & Blast Radius Controls
1. **ASAR Safety Guarantee:**
   - `asar-healer.mjs` & `lib/patcher.js` ALWAYS preserve a SHA-256 verified `.bak` + `.meta.json` of the pristine official `app.asar` before wrapping `package.json:main`.
   - `agy-boot.js` wraps `dist/main.js` inside a `try/catch` so UI injection errors can never block Antigravity startup.
2. **Strict Hub WebContents Guard:**
   - `agy-boot.js` MUST exclude `contents.getType() === 'webview'` (`agy-mcp-app://`, browser tabs) and only activate when URL matches `/^https?:\/\/127\.0\.0\.1:\d+\//i` (skipping `catcherWcv` and `curtainView` `data:` URLs).
3. **Update Change Tree Protocol:**
   - Run `npm run diff:antigravity` after every Antigravity release to compare against `.specify/memory/update-tree.json` and identify impacted UI/selector branches in `.specify/memory/update-tree.md`.
4. **Pre-Save Syntax Validation:**
   - Always run `npm test` (validates `node -c` on all CLI, patcher, bootloader, healer, diff-tree, and sidecar files + 12-stage smoke test).
