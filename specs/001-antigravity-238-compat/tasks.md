# Tasks: Antigravity 2.38+ Compatibility, Self-Healing & Update Change Tree

**Input**: Design documents from `specs/001-antigravity-238-compat/`

## Phase 1: Update Change Tree & Baseline Scanner
- [x] T001 Create `scripts/antigravity-diff-tree.mjs` to inspect `Antigravity.exe` fuses, `app.asar` entrypoint, `dist/*.js` hashes, IPC/preload exports, and `antigravity-ui` selector blast radius
- [x] T002 Add `"diff:antigravity"` script to `package.json` and generate `.specify/memory/update-tree.json` + `.specify/memory/update-tree.md` baseline for `2.38.0`

## Phase 2: Zero-Dependency ASAR Healer & Bootloader (US1)
- [x] T003 Create `plugin/sidecars/studio/agy-boot.js` hooking `app.on('web-contents-created')` with `contents.getType() !== 'webview'`, `https://127.0.0.1:<port>/` guard, `insertCSS`, `executeJavaScript`, and SSE live updates
- [x] T004 Create `plugin/sidecars/studio/asar-healer.mjs` implementing pure-Node ASAR unpack/repack (`process.noAsar = true`), pristine backup (`app.asar.bak` + `.meta.json`), bootloader injection (`package.json` `"main": "agy-boot.js"`), restore, and staged exit-swap fallback

## Phase 3: Sidecar Upgrade, Native Aux Pane & 2.38 CSS Hardening (US1, US2, US3)
- [x] T005 Update `plugin/sidecars/studio/sidecar.json` (`has_web_ui: true`, `SIDECAR_UI_ENTRYPOINT_AUX_PANE`) and `plugin/plugin.json`
- [x] T006 Refactor `plugin/sidecars/studio/main.mjs` to separate `generateCss(config)` + `generateRuntimeJs(config)`, expose `/api/runtime-bundle`, `/api/events`, `/api/config`, `/api/bootloader-status`, `/api/relaunch`, and run `runSelfHealingCheck()` on startup
- [x] T007 Harden CSS & observers in `main.mjs` and `popup-engine.js` for Antigravity `2.30.0`–`2.38.0` (`customWindowControls`, `floating composer pill`, quota indicator, seasonal snow/`Hide snow`, streamed span consolidation, sidebar Settings button fallbacks)
- [x] T008 Update `plugin/sidecars/studio/index.html`, `app.js`, and `styles.css` to surface bootloader/self-healing status and 1-click restart banner

## Phase 4: CLI, Patcher & Verification (US1, US4)
- [x] T009 Update `lib/patcher.js` and `bin/index.js` to install/restore the `agy-boot.js` bootloader and support `debugConsole.isDebugConsoleEnabled()` for `--devtools`
- [x] T010 Extend `tests/smoke-test.js` with `asar-healer.mjs`, bootloader URL guard, and `antigravity-diff-tree.mjs` verification; run `npm test` and `npm run diff:antigravity`
- [x] T011 Sync plugin to `~/.gemini/config/plugins/antigravity-ui`, update `.specify/memory/system-map.md`, `progress.md`, and `PROJECT_STATE.md`, and verify live on Antigravity `2.38.0`
