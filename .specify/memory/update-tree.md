# Antigravity Update Change Tree & Blast Radius

> **Active Baseline Version:** `2.38.0`  
> **Captured At:** `2026-12-06T09:36:58.387Z`  
> **ASAR SHA-256:** `2c503f76478789fd...` (7237899 bytes)  

## 1. Current Architecture Tree

```text
Antigravity v2.38.0
├── Entrypoint: dist/main.js (bootloaderActive=false)
├── Fuses: AsarIntegrity=false, OnlyLoadAsar=false, RunAsNode=true
├── Origin & CDP: https://127.0.0.1 | cdpDisabledByDefault=true
├── Views: WebContentsView=true | CustomWindowControls=true | McpAppViews=true
├── Dist Modules: 198 files
└── Bridges: 22 IPC channels | 14 Preload APIs
```

## 2. Latest Update Diff Tree

Initial baseline captured for Antigravity `2.38.0`. Re-run `npm run diff:antigravity` after any Antigravity update to compute the change tree.

## 3. UI & Selector Blast-Radius Map

### Bootloader & Window Injection (`bootloader-entrypoint`)
- **Watched Host Modules:** `dist/main.js`, `dist/utils.js`, `dist/constants.js`, `dist/debugConsole.js`, `dist/mcpAppViews.js`
- **Host Anchors / Selectors:** `package.json:main`, `app.on("web-contents-created")`, `WINDOW_ORIGIN (https://127.0.0.1)`, `WebContentsView (hubWcv, catcherWcv, curtainView)`, `agy-mcp-app:// webview guests`
- **Owning Plugin Files:** `plugin/sidecars/studio/agy-boot.js`, `plugin/sidecars/studio/asar-healer.mjs`, `lib/patcher.js`

### Titlebar & Custom Window Controls (`titlebar-window-controls`)
- **Watched Host Modules:** `dist/customWindowControls.js`, `dist/ipcHandlers.js`, `dist/utils.js`
- **Host Anchors / Selectors:** `CUSTOM_WINDOW_CONTROLS_FLAG (enable-custom-window-controls)`, `window:set-title-bar-overlay`, `Page-drawn min/max/close buttons`
- **Owning Plugin Files:** `plugin/sidecars/studio/main.mjs`

### Left Sidebar Button & Floating Popup (`sidebar-popup`)
- **Watched Host Modules:** `dist/utils.js`, `dist/preload.js`
- **Host Anchors / Selectors:** `[role="navigation"][aria-label="Sidebar"]`, `Settings button fallback selectors`, `#antigravity-ui-sidebar-btn`, `#antigravity-ui-popup`
- **Owning Plugin Files:** `plugin/sidecars/studio/popup-engine.js`

### Message Box, Floating Composer Pill & Indicators (`composer-input-box`)
- **Watched Host Modules:** `dist/utils.js`, `dist/constants.js`
- **Host Anchors / Selectors:** `[id="antigravity.agentSidePanelInputBox"]`, `Floating composer pill in maximized panels (2.36+)`, `Context/quota indicator & seasonal snow / Hide snow (2.38+)`
- **Owning Plugin Files:** `plugin/sidecars/studio/main.mjs`

### User Message Bubbles, Streaming & BiDi RTL (`chat-bubbles-bidi`)
- **Watched Host Modules:** `dist/utils.js`, `dist/languageServer.js`
- **Host Anchors / Selectors:** `[data-testid="user-input-step"]`, `Right-aligned user message bubbles (2.30+)`, `Streamed word-span consolidation (2.38+)`, `Per-tab Markdown RTL toggle (2.35+)`
- **Owning Plugin Files:** `plugin/sidecars/studio/main.mjs`

### Native Plugin & Sidecar Aux Pane (`native-aux-pane`)
- **Watched Host Modules:** `dist/customScheme.js`, `dist/main.js`
- **Host Anchors / Selectors:** `plugin://<authority>`, `has_web_ui: true / SIDECAR_UI_ENTRYPOINT_AUX_PANE`, `sidecar_sdk theme-change & workspace-change`
- **Owning Plugin Files:** `plugin/plugin.json`, `plugin/sidecars/studio/sidecar.json`, `plugin/sidecars/studio/index.html`, `plugin/sidecars/studio/app.js`
