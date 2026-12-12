# Antigravity Update Change Tree & Blast Radius

> **Active Baseline Version:** `2.40.0`  
> **Captured At:** `2026-12-12T19:27:13.907Z`  
> **ASAR SHA-256:** `1978f8a2f7b9caf8...` (7655039 bytes)  

## 1. Current Architecture Tree

```text
Antigravity v2.40.0
├── Entrypoint: agy-boot.js (bootloaderActive=true)
├── Fuses: AsarIntegrity=false, OnlyLoadAsar=false, RunAsNode=true
├── Origin & CDP: http://127.0.0.1 | cdpDisabledByDefault=true
├── Views: WebContentsView=true | CustomWindowControls=true | McpAppViews=true
├── Dist Modules: 202 files
└── Bridges: 23 IPC channels | 14 Preload APIs
```

## 2. Latest Update Diff Tree

Comparison: `2.38.0` -> `2.40.0`

- **App & Fuse Changes:** 2
  - App `version`: `2.38.0` -> `2.40.0`
  - App `mainEntry`: `dist/main.js` -> `agy-boot.js`
- **Runtime Flags & Switches:** 8
  - Runtime `windowOrigin`: `https://127.0.0.1` -> `http://127.0.0.1`
  - Flag Added `CUA_AX_DIFF_FLAG` = `enable-agy-hub-cua-ax-diff`
  - Flag Added `CUA_BG_INPUT_FLAG` = `enable-agy-hub-cua-bg-input`
  - Flag Added `CUA_BG_PASSTHROUGH_FLAG` = `enable-agy-hub-cua-bg-passthrough`
  - Flag Added `CUA_BG_PERMISSIVE_FLAG` = `enable-agy-hub-cua-bg-permissive`
  - Flag Added `CUA_FG_SCREEN_INDICATOR_FLAG` = `enable-agy-hub-cua-fg-screen-indicator`
  - Flag Added `CUA_FG_STAGE_MODE_FLAG` = `enable-agy-hub-cua-fg-stage-mode`
  - Flag Added `CUA_TRAY_FLAG` = `enable-agy-hub-cua-tray`
- **Dist Modules:** +4 added, ~61 modified, -0 removed
  - [+] `dist/actuator/rendererProxy.js`
  - [+] `dist/certTrust.js`
  - [+] `dist/computer/fgStage.js`
  - [+] `dist/desktopHost/finalScreenshots.js`
  - [~] `dist/actuator/index.js` (7768d7f9d8f2 -> 5f57da3866fb)
  - [~] `dist/actuator/mainClient.js` (fc2dda1eca0d -> c8278564208b)
  - [~] `dist/actuator/nodeTransport.js` (e140027469d4 -> 3efc7ad9d0e2)
  - [~] `dist/cablev2.js` (9587de6e9ad8 -> fc108fab352d)
  - [~] `dist/chromeCookieWriter.js` (4bf58fcce8c5 -> 637fef8f02b2)
  - [~] `dist/computer/appTiers.js` (36e8c3344e33 -> afe022bdad9d)
  - [~] `dist/computer/computerTray.js` (b0497a790781 -> 4fef407ff4b0)
  - [~] `dist/computer/desktopHelper.js` (75f3b40989ce -> 1415ca06e574)
  - [~] `dist/computer/desktopTrayController.js` (e0de4fe76832 -> 4721e72fa8d8)
  - [~] `dist/computer/gate.js` (50b6a84403b0 -> b44369fd346f)
  - [~] `dist/computer/index.js` (d2acdc9f9d05 -> f453dd0ba93a)
  - [~] `dist/computer/macComputerDriver.js` (b20839af0e14 -> aff24d8aa077)
  - [~] `dist/computer/permissionsIpc.js` (190dd9a96880 -> db777989bc16)
  - [~] `dist/computer/previewIpc.js` (d451cda4b96d -> 6d711640ca12)
  - [~] `dist/computer/previewViewers.js` (a8ebb26403b4 -> 27c76f3913bf)
  - [~] `dist/computer/windowsComputerDriver.js` (42ddb0c497c7 -> 45fb03823fb5)
  - [~] `dist/computerActuator/appAdmission.js` (6956dc11d05a -> f9c316b5070f)
  - [~] `dist/computerActuator/computerActuatorHandler.js` (d449a539266d -> d4fd8ebec771)
  - [~] `dist/computerActuator/computerOps.js` (f89613829d26 -> fa29fe899102)
  - [~] `dist/computerActuator/fakeComputerDriver.js` (6ae4a40168e1 -> d3441f78360e)
  - [~] `dist/computerActuator/scriptMediator.js` (fc1e883f4300 -> 705959cdadf3)
  - [~] `dist/computerActuator/scriptRunner.js` (48550668b539 -> 9fd3abf600e0)
  - [~] `dist/constants.js` (ce21134b0b2d -> 9641023f7c6e)
  - [~] `dist/customWindowControls.js` (2238e725781b -> d4ba1e1be4c4)
  - [~] `dist/desktopHost/appLock.js` (bc44e839ec0b -> 908a511b3b48)
  - [~] `dist/desktopHost/frames.js` (007fbb827cca -> 80c22b1a16fa)
  - [~] `dist/desktopHost/host.js` (8bd2a05d71c2 -> 92d2e8c63535)
  - [~] `dist/desktopHost/index.js` (f1df57a72eb1 -> 3f7a3c76fedc)
  - [~] `dist/desktopHost/main.js` (8471d9d96ae0 -> 5ceb87671278)
  - [~] `dist/desktopHost/previewManager.js` (f0fc41971ccf -> 52f75e84c73b)
  - [~] `dist/desktopHost/rtcSender.js` (92ae49c82a67 -> 6e07965fe35e)
  - [~] `dist/deviceChooser.js` (2a1ea3968680 -> cbf298119a02)
  - [~] `dist/guestPromptController.js` (acdec4c90df0 -> b2e44ebc8c7f)
  - [~] `dist/ideInstall/wizard.js` (20814ba365ce -> 73f83f872497)
  - [~] `dist/ipcHandlers.js` (8d9bbabdcb51 -> c6224d76fdfd)
  - [~] `dist/languageServer.js` (a2b074868d01 -> 967e1dea29ff)
  - [~] `dist/loadingOverlay.js` (a3af1746f032 -> 50e864cb4828)
  - [~] `dist/lsDefaults.js` (11bec4bac29b -> 078b2238b215)
  - [~] `dist/main.js` (3c9e29d53d8c -> d97696a7208b)
  - [~] `dist/mcpAppViews.js` (c3978cf23fc7 -> 91a4e0dd1dd6)
  - [~] `dist/mendelFlagSync.js` (cff2c0cda94e -> 1ab1b729f23f)
  - [~] `dist/preload.js` (abd8d90687c5 -> 9ebaff9404e0)
  - [~] `dist/proto/computer_payload_pb.js` (03b991845e48 -> a8518b7c49b2)
  - [~] `dist/provisionSplash.js` (737f40f02130 -> 920010a228d1)
  - [~] `dist/remote/disconnectedPage.js` (b0548d60be04 -> b0040ddd61aa)
  - [~] `dist/remote/remoteIpcChannels.js` (1bc32c6fb378 -> 683d12d840da)
  - [~] `dist/remote/remoteManager.js` (0d3ffc7a698f -> 1a738800db70)
  - [~] `dist/remote/signInUrls.js` (b1bf2c012f44 -> ab5596bb6f44)
  - [~] `dist/remote/sshArgs.js` (6d39c8595dfe -> cc7dd7666c0a)
  - [~] `dist/remote/sshConnection.js` (8e7468806df1 -> 588d7e405c6d)
  - [~] `dist/remote/sshPrompts.js` (4ec996aab572 -> 12908e31a5d0)
  - [~] `dist/remote/transport.js` (23416702bdc8 -> 55bf74993340)
  - [~] `dist/remote/types.js` (2dafa0299d3a -> 596ec2e6dd4c)
  - [~] `dist/services/settingsService.js` (7528d6d535f1 -> 13cec09b9f91)
  - [~] `dist/tray.js` (1ac8513d6ee3 -> 24454b511684)
  - [~] `dist/utils.js` (161ed3ca46b1 -> aaa5f250ad2b)
  - [~] `dist/wcvBrowserRegistry.js` (3a1190c9a73b -> e513be9daa82)
  - [~] `dist/webauthn.js` (006f2e033020 -> 1c325b063d69)
  - [~] `dist/webviewBrowser.js` (cf9a6454f87f -> 92a58485d532)
  - [~] `dist/webviewDownloadRouting.js` (691d020ff071 -> 8c8204292526)
  - [~] `dist/windowState.js` (3ba3375bbe4c -> c76e611efdd3)
- **IPC & Preload:** IPC (+1/-0), Preload (+0/-0)

### Impacted `antigravity-ui` Areas
- **Bootloader & Window Injection** (triggered by: `dist/main.js`, `dist/utils.js`, `dist/constants.js`, `dist/mcpAppViews.js`)
  - Files to review: `plugin/sidecars/studio/agy-boot.js`, `plugin/sidecars/studio/asar-healer.mjs`, `lib/patcher.js`
- **Titlebar & Custom Window Controls** (triggered by: `dist/customWindowControls.js`, `dist/ipcHandlers.js`, `dist/utils.js`)
  - Files to review: `plugin/sidecars/studio/main.mjs`
- **Left Sidebar Button & Floating Popup** (triggered by: `dist/utils.js`, `dist/preload.js`)
  - Files to review: `plugin/sidecars/studio/popup-engine.js`
- **Message Box, Floating Composer Pill & Indicators** (triggered by: `dist/utils.js`, `dist/constants.js`)
  - Files to review: `plugin/sidecars/studio/main.mjs`
- **User Message Bubbles, Streaming & BiDi RTL** (triggered by: `dist/utils.js`, `dist/languageServer.js`)
  - Files to review: `plugin/sidecars/studio/main.mjs`
- **Native Plugin & Sidecar Aux Pane** (triggered by: `dist/main.js`)
  - Files to review: `plugin/plugin.json`, `plugin/sidecars/studio/sidecar.json`, `plugin/sidecars/studio/index.html`, `plugin/sidecars/studio/app.js`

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
