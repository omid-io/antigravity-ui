# 📋 Changelog — Antigravity UI

All notable changes to **Antigravity UI** are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [3.9.0] - 2026-12-28

### Added (with thanks to @sadeghimahdi — Issue #1)
- **Unified 6-Theme Engine (`plugin/sidecars/studio/global-themes.mjs`):** `Default`, `Glassmorphism`, `Apple Style`, `Liquid Glass`, `Soft`, and `Clay` with independent section toggles (`Shell & Menus`, `Floating Sidebar`, `Composer`, `User Bubble`, `Cards & Settings`), floating island sidebar, portable `Restart AGY` confirmation modal, and instant hot-reload (`POST /api/reload`).
- **Modular Font System (`plugin/sidecars/studio/fonts-manager.mjs`):** System font catalogs, local `+ Upload Font` / `Remove` endpoints (`/api/fonts*`), and independent `Persian`, `English`, `Code`, and `Panel` font selectors.
- **Per-Pane Smart Turn Navigator (`↑/↓`) & Response End Sound (`plugin/sidecars/studio/chat-tools.mjs`):** Turn stepping anchored to official `[data-testid="conversation-navigator-turn"]` selectors and notification chime (`assets/notify.mp3`) with `[Test]` button.
- **Granular UI Scales:** Independent `Chat`, `Settings`, `Model`, and `Sidebar Font Size` pill steppers targeting full live surfaces.
- **Opt-In Persian Localization (`fa-dict.json`, `fa-translator.js`, `agy-boot.js` Menu hook):** Strict English default (zero dictionary overhead when off), live SSE toggle, localized popup, native OS menu translation, slash actions, restart/update modals, light-mode submenu surfaces, and Smart RTL in `agent-input-box`.
- **Independent Mirrored RTL Shell (`uiLayout: "ltr" | "rtl"`):** Decoupled completely from `uiLang === 'fa'` using official Antigravity `2.40+` selectors (single-row `46px` titlebar, Tailwind v4 switch knob RTL offset fix, unclipped floating sidebar shadow, top-left Settings close `×` button).
- **Unified 3-Tab Studio Popup (`popup-engine.js`, `338×575px`):** Reorganized into `Themes` (default), `Workspace`, and `Text & RTL` with zero scrollbar and crisp icon-badge tiles in both English and Persian.

### Fixed
- **Response End Sound False Triggers (`chat-tools.mjs` v12):** Removed overly broad `[aria-label*="Stop" i]` / `[aria-label*="Cancel" i]` / `[data-testid*="stop"]` selectors that fired during voice/upload/menu actions, added conversation-route reset (`location.pathname`), visible-element filtering, `1.2s` sustained-busy threshold, `1.8s` idle debounce, and `6s` cooldown.
- **Popup Label Truncation at `338px`:** Compacted 2-column tile spacing and tightened Persian `Smart RTL` / `Force RTL` labels (`راست‌چین هوشمند` / `راست‌چین اجباری`) so zero labels truncate in either EN or FA.

---

## [3.8.4] - 2026-12-14

### Fixed
- **Smart RTL for Chat Code & Text Boxes (`plugin/sidecars/studio/main.mjs`):** Added `isCodeContentRTL()` detection in `scanSmartRTL()` and `[data-agy-code-rtl="true"]` CSS overrides for `<pre>`, `div.p-3` / `div:nth-child(2)`, and `<code>` blocks containing predominantly Persian/Arabic text (including Persian sentences starting with Latin terms like `Grok 4.7 ...`), while keeping code card header bars, `.monaco-editor`, and real programming code blocks (`JAVASCRIPT`, etc. even with `forceRTL: true`) strictly `LTR`, with `'AppPersianFont'` fallback.

---

## [3.8.3] - 2026-12-13

### Fixed & Changed
- **Antigravity 2.40.0 Redesigned Sidebar Compatibility:** Adapted `#antigravity-ui-sidebar-btn` in `popup-engine.js` to detect the new `2.40.0` horizontal sidebar footer (`flex-direction: row`) and mount cleanly on its own full-width row directly above the `Settings` footer bar, preventing overlap with the redesigned Settings gear and account avatar buttons.
- **Sidebar CSS Cleanup & Narrow Mode Tuning (`main.mjs`):** Removed redundant `a[href="/"]` / `[aria-label="Create New Project"]` overrides and legacy `settings-button` compact height rules; tuned `[data-testid="new-conversation-button"]` padding and font size under `narrowSidebar` (`160px–235px`) so `+ New Conversation` fits cleanly without truncation.
- **Custom Window Controls Guard (`main.mjs`):** Added `window.electronNative?.hasCustomWindowControls` check inside `syncTitleBarOverlay()` alongside DOM selectors for `2.40.0` page-drawn window controls.
- **Update Baseline (`2.40.0`):** Updated `.specify/memory/update-tree.{json,md}`, `progress.md`, and `system-map.md` to Antigravity `2.40.0` (202 `dist/*.js` modules, 23 IPC channels, `http://127.0.0.1` origin).

---

## [3.8.2] - 2026-12-08

### Fixed
- **RTL Markdown Table Positioning & Single-Frame Styling:** Reset `.md-table-host` horizontal offset/inset/transform (`width: 100%`, `min-width: 0`) so RTL Markdown tables no longer shift off-screen to the left, restricted table card borders/shadows to the outer `.md-table-scroll` container (eliminating double-nested frames on `.md-table-frame`), and enabled `white-space: normal` on table headers.
- **Preset-Independent Chat Content Styling:** Added `generateStableChatContentVars(isDark)` so tables, code blocks, and inline code pills keep a clean, consistent Light/Dark appearance across all UI presets (`3D`, `Clay`, `Glow`, `Soft`, `None`) with subtle layered shadows, gradient headers, and pill-shaped language badges.
- **English Blockquote LTR Enforcement:** Excluded `blockquote` from `forceRtlCSS`, added explicit `blockquote[dir="ltr"]` isolation in `smartRtlCSS`, and evaluated `blockquote` direction solely via `hasPersian(...)` so English blockquotes remain left-aligned even when Force RTL is enabled.
- **Sidebar Project Chat Indentation:** Reduced excessive `20px` left padding (`div.pl-5`) on project-nested conversation rows in the sidebar to `4px`, freeing horizontal space for chat titles.
- **Soft Input Hairline Border:** Added a subtle normal-state hairline border (`rgba(148, 163, 184, 0.28)`) to the `Soft` input composer style without altering focus state.

---

## [3.8.1] - 2026-12-08

### Fixed
- **Popup Hot-Reload Listener Deduplication & Modal CSS Cleanup:** Removed stray legacy template fragments after `.rtl-modal-*` CSS in `popup-engine.js` and deduplicated `document` `click`/`keydown` listeners (`__AGY_POPUP_CLICK_HANDLER__`, `__AGY_POPUP_KEY_HANDLER__`) so the sidebar button and update modal work reliably across hot-reloads.
- **Input Composer Visual Separation:** Upgraded `.surface-composer-card` border contrast, multi-layer drop shadow, and `:focus-within` ring in `main.mjs` (controlled by `inputBoxEnabled`) to cleanly separate the input box from the chat canvas in both Light and Dark themes.

---

## [3.7.2] - 2026-12-08

### Fixed
- **Restored In-App Update Modal Styles:** Restored `.rtl-modal-overlay` and `.rtl-modal-card` styles in `popup-engine.js` so clicking the update capsule renders the full interactive update modal (`npx antigravity-ui` copy box + reload button) on screen.

---

## [3.7.1] - 2026-12-08

### Added
- **Zero-CDP Self-Healing Electron Bootloader (`2.38.0+`):** Added `agy-boot.js` (hooks `app.on('web-contents-created')` for Hub windows) and zero-dependency `asar-healer.mjs` (`process.noAsar = true`), restoring full live UI customization without requiring `--remote-debugging-port` flags or OS shortcut edits.
- **Antigravity Update Change Tree (`npm run diff:antigravity`):** Automated baseline tracker (`scripts/antigravity-diff-tree.mjs`) scanning `dist/*.js` modules, IPC channels, Preload APIs, and Electron fuses across Antigravity updates.
- **Separate `Narrow Sidebar (< 240px)` & `Compact Sidebar Density` Switches:** Pure CSS `max-width` sidebar narrowing (`160px–235px`) and compact row density controls that never interfere with native `Ctrl+B` or `Ctrl+Shift+N`.

### Changed
- **Clean `2.38.0` DOM Rewrite:** Rebuilt sidebar, user bubble (`.agy-user-bubble`), and composer (`.surface-composer-card` + seasonal snow overlay) selectors for Antigravity `2.38.0` (`sidebar-split`, `aux-pane-split`), eliminating split-pane overlap and double borders.
- **Aligned 4-Sided Floating Sidebar Island:** Positioned the floating sidebar card cleanly below the top navigation icons (`margin: 40px 8px 10px 10px`), flush with the chat sheet edge and with an independent 8px right floating gap.
- **Atomic Live Toggle Sync & Slimmer Bundle:** Replaced `insertCSS` key tracking with atomic `<style id="antigravity-ui-style">` updates + `/api/runtime-css` + `window.__ANTIGRAVITY_SCAN_RTL__()`, removed obsolete CDP polling and `applyConfigDirectly` duplication (cutting `popup-engine.js` from 282 KB to 164 KB), and switched sidebar button attachment to `MutationObserver`.

---

## [3.6.24] - 2026-11-15

### Fixed
- **Antigravity 2.32+ Sidebar Alignment & 160px Switch Decoupling:** Resolved a severe layout regression in Antigravity v2.32.1+ where an upstream `<div class="contents">` wrapper broke rigid child CSS selectors (`> div > [role="navigation"]`) and caused the inner absolute container (`right: 0px`) to drift 96px to the right away from the top navigation toolbar.
- **Robust Ancestor Resolution:** Upgraded JavaScript DOM traversal across `main.mjs`, `popup-engine.js`, and `payload.js` from fragile `parentElement.parentElement` to `sidebar.closest('div.flex')`, ensuring all intermediate wrapper divs automatically inherit 100% width and anchor to `left: 0` without horizontal offset.
- **Fluid Resizer Synchronization:** Fixed fluid mouse drag and compact toggle to resize the outer flex container directly, guaranteeing pixel-perfect alignment between the top toolbar buttons and sidebar cards across all future Antigravity releases.

---

## [3.6.23] - 2026-11-09

### Fixed
- **Sidebar Project Titles Un-truncation:** Removed 58px and 64px right-padding restrictions on project headers, expanding project titles to full available width with clean symmetric 6px padding.
- **Solid Folder Action Box Hover Pill:** Fixed unescaped CSS selector in folder action box, ensuring action buttons reliably render with a solid, rounded pill background overlay on hover in both light and dark themes without obscuring underlying text.

---

## [3.6.15] - 2026-10-30

### Fixed
- **Sidebar Sticky Section Headers Background Shield:** Introduced `--sb-header-bg` across all presets (Clay, 3D, Glow, Glass, Minimal) with a solid background and `blur(16px)` backdrop shield to prevent underlying scrolled items from bleeding through sticky `Projects`, `Pinned`, and `Conversations` headers.
- **Slash Commands Menu (`/`) Background Isolation:** Resolved an issue where input composer card transparency leaked into floating slash command suggestion overlays (`[role="listbox"]`), restoring solid cards and crisp readability over chat content.
- **Sidecar Direct-Run Supervision:** Enhanced sidecar runtime detection with `process.argv.some` to support Antigravity supervisor `--import` loader flags and ensure reliable background checks.

---

## [3.6.14] - 2026-10-28

### Fixed
- **Floating Sidebar Drop Shadow & Borderless Edge:** Scoped `overflow: visible !important` strictly to expanded states (`[aria-expanded="true"]`) and removed dividing border lines, restoring ambient right-side drop shadows while preserving native `Ctrl+B` accordion collapse.

---

## [3.6.13] - 2026-10-28

### Changed
- **Zero-Patch Plugin Architecture CLI:** Completely transitioned default CLI execution from invasive ASAR patching to official Gemini plugin installation and auto-synchronization.
- **Smart Disk Update Verification:** Added real-time disk package verification in popup-engine footer capsule, auto-clearing red update badge when local files are updated without requiring app restarts.
- **Live Reload & Studio Restart Button:** Integrated '/api/reload' sidecar endpoint and interactive Studio reload button directly inside the update modal.
- **Legacy ASAR Cleanup:** Automatically restores pristine unpatched app.asar on update while keeping '--patch' available as an opt-in fallback.

---
## [3.6.10] - 2026-10-28

### Fixed
- **Plugin Sidecar Version Synchronization:** Fixed version mismatch between root package.json and plugin/sidecars/studio/package.json.
- **CLI Auto-Synchronization:** Added handleGeminiPlugin() to bin/index.js to automatically synchronize plugin sidecar files under ~/.gemini/config/plugins/antigravity-ui.
- **Sidecar Hot-Reloading:** Ensured sidecar update server stays perfectly synchronized with npm releases.

---
## [3.1.0] - 2026-10-15

### Changed
- **Linear Minimal & Raycast HUD Popup Redesign (Vibe UI Suite v6+):** Complete architectural and visual overhaul of the Antigravity UI Studio popup panel (`popup-engine.js`).
- **Sovereign Dual-Theme Color Engine:** Engineered crisp Swiss Light tokens (`#ffffff` canvas, subtle slate `#f8fafc` surfaces, high-contrast `#0f172a` text, and vivid indigo accents) alongside Deep Obsidian Dark tokens (`#0f131a` canvas, `#171d26` elevated cards, micro-borders `rgba(255,255,255,0.08)`, and multi-layer depth shadows).
- **Tactile Living Controls:** Replaced generic inputs with tactile spring-physics toggle switches (`cubic-bezier(0.16, 1, 0.3, 1)`), precision range sliders with glowing thumbs and monospace badges, and integrated color swatch controls.
- **Micro-Structured DOM & Navigation:** Upgraded segmented pill tabs with vector SVG glyphs (`Typography`, `Themes`, `Sidebar`), added uppercase section subheaders (`DIRECTION & LAYOUT`, `TYPOGRAPHY SCALES`, `USER BUBBLE THEME`, `SIDEBAR ERGONOMICS`), and eliminated raw text emojis.
- **Full-Width Shadow Presets:** Structured the bubble shadow controls into an unconstrained stacked layout (`None`, `Soft`, `3D`, `Glow`), preventing label truncation across both Light and Dark themes.

---

## [3.0.0] - 2026-10-13

### Added
- **Zero-Patch Native Plugin Architecture:** Transitioned from invasive `app.asar` extraction and patching to a 100% official Google Antigravity Plugin structure. Completely eliminates binary tampering and survives desktop updates without breaking.
- **Native Sidebar Activity Docking:** Injected a sleek, integrated Galaxy 🌌 button directly above Settings in the primary chat sidebar.
- **Direct In-Memory Mutation (0ms Latency):** Eliminated network HTTP roundtrips between the main window and sidecar. Toggles, sliders, and color pickers instantly mutate CSS styles and variables directly in client DOM with zero lag.
- **Dynamic Active Theme Auto-Sync:** Integrated real-time Antigravity window theme detection (`theme-light` vs `theme-dark`). The popup customizer automatically defaults to the active theme tab (Light or Dark) upon opening, powered by a reactive `MutationObserver`.
- **Pixel-Crisp Subpixel Typography (Anti AI-Slop Standard):** Removed destructive `backdrop-filter: blur(...)` and fractional GPU matrix scalings (`transform: scale(...)`). When open, the panel enforces `transform: none !important;` with `-webkit-font-smoothing: antialiased;` and Vazirmatn variable font for razor-sharp ClearType readability.
- **Stable 480px Fixed-Height Frame:** Replaced erratic tab-jumping heights with a balanced, rock-solid 480px fixed height frame across all 3 tabs, eliminating visual jitter during tab switching.
- **Interactive GitHub Star Badge Footer:** Replaced basic text link with a polished capsule badge featuring gold animated star SVG (`#f59e0b`), subtle hover elevation, and a minimalist `v3.0 Native` version pill.

### Fixed
- **Periodic 2.5s Reflow Flicker:** Replaced destructive periodic `Runtime.evaluate` stylesheet overwrites with a non-destructive DOM health check. If styles and buttons exist, the DOM is left untouched, permanently resolving shadow blinking and sidebar jumps.
- **Bidirectional Inversion Fix:** Enforced strict `direction: rtl` and `unicode-bidi: isolate` on panel labels, preventing parenthesis inversion (e.g. `(RTL)`) in Persian UI text.

---

## [2.0.10] - 2026-10-06

### Fixed
- **Code Editor Font Isolation:** Fixed unintended override where `rtl.js` forced Vazirmatn onto the entire IDE workbench (`body`, `.monaco-workbench`) and forced Cascadia Code onto `.monaco-editor .view-line`.
- **Chat-Only Typography Mandate:** Scoped `Vazirmatn` font exclusively to Chat, AI Assistant, Composer, Markdown responses, and prompt inputs (`.interactive-session`, `.chat-widget`, `.composer-rendered-message`, etc.).
- **Editor Settings Sanitization:** Removed forced `editor.fontFamily` and `editor.letterSpacing` overrides from workspace `.vscode/settings.json` and user `settings.json`, fully restoring native IDE code font and cursor alignment.
- **Extension Command Guard:** Patched `setupTypography` command in `ide-extension/extension.js` to ensure it never overrides `editor.fontFamily`.

### Added
- **Automated Deployment Pipeline:** Added `scripts/publish-ovsx.js` and `npm run publish:ovsx` script for zero-prompt, automated deployment to Open VSX Registry.
- **Companion Extension v1.0.4:** Released `omid-io.antigravity-rtl@1.0.4` to Open VSX Registry and built `antigravity-rtl-1.0.4.vsix`.

---

## [2.0.9] - 2026-09-30

### Fixed
- **UI & Styling Tab DOM Hierarchy Fix:** Resolved blank UI tab issue caused by missing closing `</div>` in `rtl-card` which nested `#rtl-view-ui` inside `#rtl-view-rtl`.
- **Zero-Scroll Ergonomics:** Verified perfect 520px height layout with zero scrollbars on both RTL and UI tabs.
- **Bin Path Normalization:** Normalized `package.json` executable `bin` field to bare-relative paths to satisfy npm 11 publish specifications.

---

## [2.0.8] - 2026-09-29

### Added
- **Production CLI Re-execution:** Direct physical global CLI re-execution via `npm root -g` and `process.execPath`.
- **Zero-Latency Network Termination:** `AbortController` cancellation for rapid CLI exits.
- **SemVer Dependency:** Formal `semver` npm dependency integration.

---

## [2.0.5] - 2026-09-28

### Added
- **Permanent Sidebar Docking:** Docked sidebar controls directly into native container layout.
- **Atomic Backup Hashes:** Full 64-character SHA-256 backup verification.

---

## [2.0.0] - 2026-09-27

### Added
- **Standalone Fork Launch:** Complete decoupling under MIT License as `antigravity-ui`.
- **UI & Theme Studio:** Real-time controls for line-height, font-size, preview badges, and dark/light themes.
- **Sidebar Resizer:** Dynamic workspace resizing (160px–420px).
- **IDE Companion Extension:** Integrated VS Code / Antigravity IDE companion extension with `Ctrl+Alt+R` toggle.
