# Feature Specification: Antigravity 2.38+ Compatibility, Self-Healing Bootloader & Update Change Tree

**Feature Branch**: `001-antigravity-238-compat`  
**Created**: 2026-12-06  
**Status**: Approved  
**Input**: User request to diagnose why `antigravity-ui` stopped rendering in Antigravity 2.36–2.38, build a native zero-shortcut self-healing architecture resilient to app updates, preserve the sidebar Galaxy button + popup menu, enable native Aux Pane UI, and introduce an automated Update Change Tree.

---

## User Scenarios & Testing

### User Story 1 - Zero-Manual-Setup UI Injection via Self-Healing Bootloader (Priority: P1)
Any user who installs `antigravity-ui` receives full RTL/BiDi typography, Vazirmatn font, custom chat bubbles, sidebar ergonomics, and the sidebar `🌌 Antigravity UI` popup button automatically on Antigravity Desktop (`2.38.0+`) without adding CLI flags or editing OS shortcuts.

**Independent Test**: Run `node bin/index.js` on a clean Antigravity `2.38.0` installation (or simulate an app update wiping `app.asar`), start the sidecar/Electron boot flow, and verify `hubWcv` receives CSS (`insertCSS`) and JS (`executeJavaScript`) while `catcherWcv`, `curtainView`, and `agy-mcp-app://` guests are untouched.

**Acceptance Scenarios**:
1. **Given** Antigravity `2.38.0` has `--remote-debugging-port` disabled and no `DevToolsActivePort`, **When** Antigravity starts with the `agy-boot.js` entrypoint wrapper, **Then** `app.on('web-contents-created')` injects styles via `contents.insertCSS(..., { cssOrigin: 'user' })` and runtime JS into `https://127.0.0.1:<port>/` Hub `WebContents` only.
2. **Given** an Antigravity auto-update overwrites `app.asar`, **When** Antigravity launches the `antigravity-ui/studio` sidecar on startup, **Then** `asar-healer.mjs` automatically detects the missing bootloader, creates a pristine backup, stages/installs `agy-boot.js` without `node_modules`, and surfaces a one-click restart trigger (plus exit-swap fallback).

---

### User Story 2 - Preserved Sidebar Popup + Native Aux Pane (`has_web_ui: true`) (Priority: P1)
Users keep the familiar `🌌 Antigravity UI` button in the left sidebar opening `#antigravity-ui-popup`, while also gaining native access inside Antigravity's Side Panel (`SIDECAR_UI_ENTRYPOINT_AUX_PANE`) with live Self-Healing status.

**Independent Test**: Verify `sidecar.json` conforms to Agent Plugins `1.1.0` with `has_web_ui: true`, `app.js` displays bootloader/healing status and triggers `/api/relaunch` or `/api/config`, and `popup-engine.js` mounts `#antigravity-ui-sidebar-btn` with resilient Settings button fallbacks.

---

### User Story 3 - Antigravity 2.38.0 UI/CSS Conflict Hardening (Priority: P2)
Injected styles and observers cooperate cleanly with Antigravity `2.30.0`–`2.38.0` UI features: `customWindowControls`, `floating composer pill`, message box context/quota indicator, seasonal snowfall/Hide snow button, streamed response DOM consolidation, native font size (`12/14/16px`), and per-tab Markdown RTL toggle.

---

### User Story 4 - Automated Update Change Tree & Diff Scanner (Priority: P2)
Maintainers can run `npm run diff:antigravity` after any Antigravity update to inspect a structural tree diff comparing the newly installed `Antigravity.exe` + `app.asar` against the stored baseline (`.specify/memory/update-tree.json`), highlighting exact changed surfaces and impacted `antigravity-ui` modules.

---

## Functional Requirements

- **FR-001**: System MUST provide a zero-dependency ASAR reader/patcher (`plugin/sidecars/studio/asar-healer.mjs`) that operates with `process.noAsar = true` inside Electron's `ELECTRON_RUN_AS_NODE` sidecar runtime.
- **FR-002**: System MUST install a thin entrypoint wrapper (`agy-boot.js`) via `package.json` `"main"` inside `app.asar` instead of fragile string-matching inside `dist/utils.js`.
- **FR-003**: `agy-boot.js` MUST hook `app.on('web-contents-created')`, exclude `contents.getType() === 'webview'`, and match only `^https?:\/\/127\.0\.0\.1:\d+\/`.
- **FR-004**: `agy-boot.js` MUST inject CSS via `contents.insertCSS(..., { cssOrigin: 'user' })` and track CSS keys per `webContents.id` for clean live updates without page reload.
- **FR-005**: Sidecar (`main.mjs`) MUST expose `GET /api/runtime-bundle` (CSS + runtime/popup JS + version), `GET /api/bootloader-status`, and `POST /api/relaunch` on its local HTTP server (`58888`/`58889`).
- **FR-006**: `sidecar.json` MUST enable `"has_web_ui": true` with `SIDECAR_UI_ENTRYPOINT_AUX_PANE` pointing to `/`.
- **FR-007**: `scripts/antigravity-diff-tree.mjs` MUST extract fuses, entrypoint, `dist/` file hashes, IPC/preload channels, and UI blast-radius mappings, outputting a diff tree against `.specify/memory/update-tree.json` and updating `.specify/memory/update-tree.md`.
- **FR-008**: `lib/patcher.js` and `bin/index.js` MUST align install/restore flows with `agy-boot.js` and `debugConsole.isDebugConsoleEnabled()`.

## Success Criteria

- **SC-001**: `npm test` (including syntax validation `node -c` on all JS/MJS files plus ASAR healer and diff-tree tests) exits with code 0.
- **SC-002**: `npm run diff:antigravity` generates a clean baseline & tree report for Antigravity `2.38.0` with 0 errors.
- **SC-003**: Sidecar self-healing restores a stripped mock `app.asar` to bootloaded state without external `node_modules` and passes SHA-256 backup verification.
