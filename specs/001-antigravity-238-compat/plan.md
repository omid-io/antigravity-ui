# Implementation Plan: Antigravity 2.38+ Compatibility & Self-Healing Architecture

**Branch**: `001-antigravity-238-compat` | **Date**: 2026-12-06 | **Spec**: [spec.md](./spec.md)

## Summary
Replace the deprecated CDP (`DevToolsActivePort`) and brittle `dist/utils.js` ASAR injection with a thin, version-agnostic Electron `app.on('web-contents-created')` bootloader (`agy-boot.js`) backed by a zero-dependency sidecar self-healer (`asar-healer.mjs`), native Aux Pane support (`has_web_ui: true`), `2.38.0`-hardened CSS/DOM selectors, and an automated Update Change Tree scanner (`scripts/antigravity-diff-tree.mjs`).

## Technical Context
- **Language/Runtime**: Node.js ESM/CJS (`node` + Electron `ELECTRON_RUN_AS_NODE` sidecar)
- **Primary Dependencies**: `@electron/asar` (CLI/dev), Zero external deps inside `plugin/sidecars/studio/` (`node:fs`, `node:path`, `node:crypto`, `node:http`, `node:child_process`)
- **Storage**: `~/.antigravity-ui.json`, `~/.gemini/config/plugins/antigravity-ui/`, `.specify/memory/update-tree.json`
- **Testing**: `npm test` (`node -c` syntax gates + `tests/smoke-test.js`)
- **Target Platform**: Windows (verified on `2.38.0`), macOS, Linux

## Constitution Check
1. **Zero IDE Crash Invariant**: `agy-boot.js` wraps `dist/main.js` in `try/catch` so any runtime error in UI injection never blocks Antigravity startup; `node -c` verified across all files.
2. **Scoped CSS & Anti-Pollution**: All CSS injected via `insertCSS(..., { cssOrigin: 'user' })` under scoped selectors (`#antigravity-ui-style` semantics / specific IDs), preserving `customWindowControls`, `floating composer pill`, quota indicator, and seasonal snowfall `Hide snow` button.
3. **Graceful Fallbacks**: Sidebar Settings button lookup supports multiple fallbacks; `agy-boot.js` falls back to disk bundle if port `58888`/`58889` is busy.
4. **Continuous Playbook Codification**: Automated Update Change Tree persists `2.38.0` baseline into `.specify/memory/update-tree.json` and `.specify/memory/update-tree.md`, plus updates `system-map.md` and `progress.md`.

## Project Structure
```text
bin/
├── index.js                 # CLI install/restore/sync + bootloader integration
└── payload.js               # Legacy fallback payload (updated for WebContentsView)
lib/
└── patcher.js               # ASAR backup/verify/restore + agy-boot.js installation helpers
plugin/
├── plugin.json              # Agent Plugins 1.1.0 compliant manifest
└── sidecars/studio/
    ├── sidecar.json         # has_web_ui: true + SIDECAR_UI_ENTRYPOINT_AUX_PANE
    ├── asar-healer.mjs      # Zero-dependency ASAR parser/writer & self-healing manager
    ├── agy-boot.js          # ~45-line Electron entrypoint bootloader (web-contents-created)
    ├── main.mjs             # Sidecar server (/api/runtime-bundle, /api/relaunch) + 2.38 CSS
    ├── popup-engine.js      # Sidebar Galaxy button + floating popup modal (resilient selectors)
    ├── index.html           # Native Aux Pane UI (+ self-healing status banner)
    ├── app.js               # Aux Pane controller (+ restart/re-activate control)
    └── styles.css           # Aux Pane styles
scripts/
└── antigravity-diff-tree.mjs # Update Change Tree generator & diff scanner
.specify/memory/
├── update-tree.json         # Machine-readable baseline snapshot (2.38.0)
├── update-tree.md           # Human-readable Update Change Tree & blast radius map
├── system-map.md            # Updated component registry
└── progress.md              # Updated health ledger
tests/
└── smoke-test.js            # Extended with ASAR healer, bootloader & diff-tree tests
```
