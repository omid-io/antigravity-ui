<div align="center">

# 🌌 Antigravity UI & RTL Studio

**The complete zero-CDP UI enhancement, 6-theme visual studio, modular font manager, native RTL & Persian/Arabic (راست‌چین) engine, and workspace ergonomics suite for Google Antigravity & Antigravity IDE.**

[![GitHub stars](https://img.shields.io/github/stars/omid-io/antigravity-ui?style=social&label=Star)](https://github.com/omid-io/antigravity-ui)
[![npm version](https://img.shields.io/npm/v/antigravity-ui.svg?color=cb3837)](https://www.npmjs.com/package/antigravity-ui)
[![npm downloads](https://img.shields.io/npm/dt/antigravity-ui.svg?color=2563eb&label=CLI%20downloads)](https://www.npmjs.com/package/antigravity-ui)
[![Open VSX](https://img.shields.io/open-vsx/v/omid-io/antigravity-rtl.svg?color=purple&label=IDE%20Extension)](https://open-vsx.org/extension/omid-io/antigravity-rtl)
[![Open VSX Downloads](https://img.shields.io/open-vsx/dt/omid-io/antigravity-rtl.svg?color=purple&label=IDE%20downloads)](https://open-vsx.org/extension/omid-io/antigravity-rtl)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![RTL Support](https://img.shields.io/badge/RTL-Native%20BiDi%20(راست%20چین)-10b981.svg)](#-features)
[![CI](https://github.com/omid-io/antigravity-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/omid-io/antigravity-ui/actions/workflows/ci.yml)
[![Latest Release](https://img.shields.io/github/v/release/omid-io/antigravity-ui?color=blue&label=release)](https://github.com/omid-io/antigravity-ui/releases/latest)
[![Node](https://img.shields.io/badge/node-%3E%3D18-brightgreen.svg)](https://nodejs.org)
[![Platform](https://img.shields.io/badge/platform-macOS%20%7C%20Linux%20%7C%20Windows-lightgrey.svg)](https://github.com/google/antigravity)

<p>
  <a href="#-quick-start"><b>🚀 Quick Start</b></a> •
  <a href="https://github.com/omid-io/antigravity-ui/releases/latest"><b>📦 Latest Release (v3.9.0)</b></a> •
  <a href="https://www.npmjs.com/package/antigravity-ui"><b>🌐 npm Package</b></a> •
  <a href="https://open-vsx.org/extension/omid-io/antigravity-rtl"><b>🌌 Open VSX (IDE Extension)</b></a> •
  <a href="#-why-antigravity-ui-the-problems-we-solve">Why Antigravity UI?</a> •
  <a href="#-visual-tour">Visual Tour</a> •
  <a href="#-version-compatibility-matrix">Compatibility</a> •
  <a href="#-راهنمای-فارسی-persian-guide">راهنمای فارسی</a>
</p>

> 🌟 **Enjoying Antigravity UI? Please star the repo on GitHub!** It takes one click and helps the project grow.

```bash
# ⚡ 30-Second Instant Setup (Zero-CDP self-healing bootloader, survives all Google updates)
npx antigravity-ui

# 🔄 Revert anytime back to 100% factory state:
npx antigravity-ui --restore
```

<br>

<img src="assets/screenshots/popup-3tab-showcase.png" alt="Antigravity UI Studio v3.9.0 — 3-Tab Unified Showcase" width="100%">

</div>

---

## 💡 Why Antigravity UI? (The Problems We Solve)

| Default Google Antigravity | With Antigravity UI Studio (`v3.9.0`) |
| :--- | :--- |
| **Invasive Binary Patches / Disabled CDP (`2.33+`):** Upstream disabled `--remote-debugging-port` and updates wipe patches. | **Zero-CDP Self-Healing Bootloader (`2.40.0+`):** Pure-Node ASAR healer + `web-contents-created` bootloader + live hot-reload (`/api/reload`) that survives updates. |
| **Single Rigid Appearance:** No quick way to switch between clean, glass, Apple, or soft tactile surfaces. | **Unified 6-Theme Engine:** `Default`, `Glassmorphism`, `Apple Style`, `Liquid Glass`, `Soft`, and `Clay` with independent toggles for Shell, Floating Sidebar, Composer, User Bubble, and Cards/Settings. |
| **Fixed 256px Docked Sidebar:** Wasted horizontal space on laptops and split views. | **Floating Island + Narrow Sidebar (`160px–235px`):** Compact density, independent sidebar font size, and full `Ctrl+B` compatibility. |
| **Manual Scroll Across Long Chats:** Jumping turn-by-turn inside long or split conversations is tedious. | **Per-Pane Smart Turn Navigator (`↑/↓`) & Response End Sound:** Anchored to official native turn selectors + gentle notification sound with strict completion detection (`v12`). |
| **One-Size-Fits-All Text & UI Scaling:** No independent font controls for Persian, English, Code, or Panel. | **Modular Font Manager & Granular UI Scales:** System font catalogs, custom font upload/remove, and independent pill steppers for `Chat`, `Settings`, and `Model` UI scales. |
| **Broken Multilingual RTL & Inverted Text:** Reversed Persian/Arabic letters, inverted brackets `(abc)`, and no Persian UI option. | **Smart BiDi RTL + Opt-In Persian UI + Independent Mirrored RTL:** Automatic paragraph direction, strict English default, optional full Persian UI translation, and a completely independent Mirrored RTL layout. |
| **Disconnected IDE:** No unified typography between Chat and Code Editor. | **Companion IDE Extension:** Native VS Code status bar toggle and `Ctrl+Alt+R` hotkey. |

---

## 🌟 Visual Tour

### 🎛️ Unified 3-Tab Studio Popup (`338×575px`, Zero Scroll, EN & FA)

<div align="center">
<table>
  <tr>
    <td align="center" width="33%" valign="top">
      <h4>🎨 Themes</h4>
      <img src="assets/screenshots/popup-themes.png" width="100%" alt="Themes Tab (Light Mode)">
      <p><sub>6 unified themes &amp; per-section toggles</sub></p>
    </td>
    <td align="center" width="33%" valign="top">
      <h4>📐 Workspace</h4>
      <img src="assets/screenshots/popup-workspace.png" width="100%" alt="Workspace Tab (Dark Mode)">
      <p><sub>Chat typography, Turn Navigator, Sound &amp; Sidebar</sub></p>
    </td>
    <td align="center" width="33%" valign="top">
      <h4>🔤 Text &amp; RTL (EN)</h4>
      <img src="assets/screenshots/popup-text-rtl-en.png" width="100%" alt="Text and RTL Tab (English)">
      <p><sub>Smart RTL, Mirrored Layout, Fonts &amp; UI Scales</sub></p>
    </td>
  </tr>
</table>
</div>

### 🇮🇷 Full Opt-In Persian UI & Mirrored RTL Mode

<div align="center">
<table>
  <tr>
    <td align="center" width="42%" valign="top">
      <h4>🌙 Persian UI (رابط فارسی)</h4>
      <img src="assets/screenshots/popup-text-rtl-fa.png" width="290" alt="Text and RTL Tab (Persian)">
      <p><sub>Localized popup, Electron OS menus, modals, slash actions &amp; Vazirmatn typography</sub></p>
    </td>
    <td align="center" width="58%" valign="top">
      <h4>✨ Key Highlights in v3.9.0</h4>
      <br>
      <div align="left">
        <ul>
          <li><b>Unified 3-Tab Layout:</b> Consolidated into <code>Themes</code> (default), <code>Workspace</code>, and <code>Text &amp; RTL</code> at a crisp zero-scroll <code>338×575px</code>.</li>
          <li><b>Decoupled Persian UI &amp; Mirrored RTL:</b> Enable <b>Persian UI</b> (translation) and <b>Mirrored RTL</b> (shell layout) completely independently — strict English + LTR default.</li>
          <li><b>Hot-Reload Architecture:</b> Instant updates via <code>POST /api/reload</code> for themes, popup, and chat tools without restarting Antigravity.</li>
          <li><b>Custom Font Upload &amp; Catalogs:</b> Built-in Persian, English, Code, and Panel font pickers with local <code>+ Upload Font</code> / <code>Remove</code>.</li>
          <li><b>Hardened Completion Sound (v12):</b> Eliminates phantom chimes during voice input, attachments, route switches, and multi-step tool turns.</li>
          <li><b>Smart Restart Modal:</b> One-click portable <code>Restart AGY</code> with an optional <i>Don't ask again</i> confirmation modal.</li>
        </ul>
      </div>
    </td>
  </tr>
</table>
</div>

---

## ⚡ Dual-Engine Architecture (Zero-CDP Ecosystem)

```mermaid
flowchart LR
    A["Antigravity UI v3.9.0"] --> B["Zero-CDP Bootloader<br/>(agy-boot.js + asar-healer.mjs)"]
    A --> C["Official Plugin Sidecar<br/>(plugin/sidecars/studio/)"]
    A --> D["IDE Extension Installer"]
    C --> E["Modular Runtime Engines<br/>• global-themes.mjs (6 themes)<br/>• fonts-manager.mjs (upload/catalogs)<br/>• chat-tools.mjs (Turn Nav &amp; Sound)<br/>• fa-translator.js + fa-dict.json<br/>• popup-engine.js (3-tab studio)"]
    D --> F["Antigravity IDE (VS Code Fork)<br/>• Status Bar RTL/LTR Toggle<br/>• Ctrl+Alt+R Shortcut<br/>• Editor Typography Injection"]
```

1. **Antigravity Desktop App (Bootloader + Native Plugin Sidecar):** Survives desktop updates via `asar-healer.mjs` self-healing and injects styles/runtime safely through `agy-boot.js` (`app.on('web-contents-created')`).
2. **Hot-Reloadable Studio Modules:** `global-themes.mjs`, `popup-engine.js`, and `chat-tools.mjs` reload instantaneously via `POST /api/reload` with zero restart.
3. **Antigravity IDE (VS Code Fork):** Automatically detects `antigravity-ide` and installs the companion extension with status bar toggle and `Ctrl+Alt+R` shortcut.

---

## 🧩 Version Compatibility Matrix

| Antigravity Version | Antigravity IDE | Antigravity UI Studio | Status | Architecture & Verification Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Antigravity 2.40.x+** | `1.107.0+` (Code-OSS) | `v3.9.0` | 🟢 **Verified & Tested** | Zero-CDP bootloader + 6 Themes + 3-tab Studio (`575px`) + Modular Fonts + Opt-in Persian UI + Independent Mirrored RTL |
| **Antigravity 2.38.x – 2.39.x** | `1.107.0+` | `v3.9.0` | 🟢 **Compatible** | Zero-CDP Self-Healing Bootloader + Sidecar Engine |
| **Cross-Platform OS** | Windows, macOS, Linux | `v3.9.0` | 🟢 **CI-Verified** | Verified across `ubuntu-latest`, `windows-latest`, and `macos-latest` (`Node 20/22`) |

---

## ✨ Features

### 🎨 Unified 6-Theme Engine (`Themes` Tab)
- **6 Curated Themes:** `Default`, `Glassmorphism`, `Apple Style`, `Liquid Glass`, `Soft`, and `Clay` — each with live light & dark mode support.
- **Granular Section Toggles:** Independently toggle `Shell & Menus`, `Floating Sidebar`, `Composer`, `User Bubble`, and `Cards & Settings`.

### 📐 Workspace Ergonomics & Chat Tools (`Workspace` Tab)
- **Chat Typography Steppers:** Clean pill steppers for `Font Size` (`Aa`) and `Line Height` (`↕`).
- **Per-Pane Smart Turn Navigator (`↑/↓`):** Anchored cleanly inside each chat pane (including split views) using official `[data-testid="conversation-navigator-turn"]` selectors.
- **Response End Sound (`v12`):** Plays a soft notification chime (`assets/notify.mp3`) with a live `[Test]` button when an agent response genuinely finishes — guarded by strict cancel-button selectors, route-switch reset, sustained-busy threshold (`1.2s`), idle debounce (`1.8s`), and cooldown (`6s`) to eliminate false triggers.
- **Sidebar Ergonomics:** Independent `Sidebar Font Size` stepper, `Compact Density`, `Narrow Sidebar`, and `Max Width` slider (`160px–235px`).

### 🔤 Direction, Fonts, Scales & Localization (`Text & RTL` Tab)
- **Smart RTL & Force RTL:** Automatic paragraph-level BiDi detection (including Persian messages starting with English terms inside `agent-input-box`), plus safe LTR enforcement for code blocks and `.monaco-editor`.
- **Opt-In Persian UI (`uiLang: 'fa'`):** Strict English default (`0` dictionary/engine overhead when disabled). Translates the Antigravity UI, native Electron OS menu (after restart), slash actions, restart/update modals, and the Studio popup itself.
- **Independent Mirrored RTL Shell (`uiLayout: 'rtl'`):** Mirrors the entire Antigravity `2.40+` shell (`[Aux Pane] | [Chat] | [Sidebar]`) independently of UI language, with single-row `46px` titlebar alignment, fixed RTL switch knobs, unclipped floating sidebar shadows, and top-left Settings close (`×`) button.
- **Modular Font Manager:** Separate selectors for `Persian Font`, `English Font`, `Code Font`, and `Panel Font`, with local `+ Upload Font` and `Remove` controls.
- **Granular UI Scales:** Independent `Chat`, `Settings`, and `Model` pill steppers (`%`).

---

## 🚀 Quick Start

No repository cloning required. Run the command for your operating system:

### Windows (PowerShell as Administrator)
```powershell
npx antigravity-ui
```
*(Legacy alias `npx antigravity-rtl` is also supported)*

### macOS / Linux
```bash
sudo npx antigravity-ui
```

### ⌨️ Keyboard Shortcuts & CLI Flags

| Shortcut / Flag | Action | Scope |
| :--- | :--- | :--- |
| `Ctrl+Alt+R` / `Cmd+Alt+R` | Toggle Real-time RTL / LTR Direction | Antigravity IDE |
| `Esc` or Click Outside | Dismiss UI Studio Popup | Antigravity Desktop |
| `npx antigravity-ui --restore` | Revert cleanly to 100% factory state (SHA-256 verified) | Desktop + IDE |
| `npx antigravity-ui --update` | Upgrade to latest npm version and resync | Desktop + IDE |
| `npx antigravity-ui --force` | Force restore even on missing/mismatched metadata | Desktop + IDE |
| `npx antigravity-ui --devtools` | Enable Chromium DevTools for DOM debugging | Desktop |

---

## 🛡️ Security, Privacy & Safety Guarantees

- 🔒 **Zero Telemetry:** No code, chats, API keys, or workspace data ever leave your machine.
- 🛡️ **SHA-256 Verified Backups:** Automatically stores pristine `app.asar.bak` + `app.asar.meta.json` before wrapping `package.json:main`, blocking restore on hash mismatch.
- ⚡ **One-Command Revert:** Run `npx antigravity-ui --restore` at any time to restore factory state bit-for-bit.
- 🌐 **Offline-First Assets:** Bundled fonts, sound (`notify.mp3`), icons, and styles run locally with zero CDN dependencies.

---

## ❓ Frequently Asked Questions (FAQ)

<details>
<summary><b>1. Will this survive Google Antigravity desktop updates?</b></summary>
<br>
<b>Yes.</b> The zero-dependency self-healer (<code>asar-healer.mjs</code>) detects overwritten <code>app.asar</code> files on sidecar startup and safely re-installs the lightweight <code>agy-boot.js</code> loader while preserving all your settings.
</details>

<details>
<summary><b>2. Is Persian UI enabled by default?</b></summary>
<br>
<b>No.</b> The default is strictly English + LTR with zero dictionary or translator overhead. Toggle <b>Persian UI</b> and/or <b>Mirrored RTL</b> independently inside the <b>Text &amp; RTL</b> tab anytime.
</details>

<details>
<summary><b>3. Can I upload my own custom fonts?</b></summary>
<br>
<b>Yes.</b> Open the <b>Text &amp; RTL</b> tab and click <b>+ Upload Font</b> to add local <code>.ttf</code>, <code>.otf</code>, <code>.woff</code>, or <code>.woff2</code> files and assign them to Persian, English, Code, or Panel roles.
</details>

<details>
<summary><b>4. How do I install the companion IDE extension directly?</b></summary>
<br>
<pre><code>code --install-extension omid-io.antigravity-rtl</code></pre>
</details>

---

## 🏛️ Attribution & Credits

- **Core Maintainer & Architect:** **Omid Zaferi** (`@omid-io` — `omid-io/antigravity-ui`).
- **Major Feature Contributor (v3.9.0 / Issue #1):** Huge thanks to **[@sadeghimahdi](https://github.com/sadeghimahdi)** for contributing the core Persian localization engine, mirrored RTL layout concepts, unified 6-theme system, modular font catalogs, and UI scale controls in [Issue #1](https://github.com/omid-io/antigravity-ui/issues/1)!
- **Initial Proof-of-Concept:** **Mohammad Mahdi Naderi** (`mmnaderi/antigravity-rtl`).

---

<div dir="rtl">

# 🇮🇷 راهنمای فارسی (Persian Guide)

<div align="center">

## استودیوی جامع رابط کاربری، ۶ تم آماده، فونت‌های ماژولار، راست‌چین هوشمند و فارسی‌سازی اختیاری در Antigravity

> 🌟 **اگر این افزونه برایتان مفید بود، با ثبت یک ستاره (Star) در بالای صفحه گیت‌هاب از پروژه حمایت کنید!**

<br>

<img src="assets/screenshots/popup-3tab-showcase.png" alt="نمایش سه تب یکپارچه استودیو رابط کاربری Antigravity v3.9.0" width="100%">

</div>

---

### ✨ امکانات جدید در نسخه ۳.۹.۰

#### ۱. پاپ‌آپ یکپارچه ۳ تبه (`338×575px` بدون اسکرول)
* **تم‌ها (`Themes`):** ۶ تم کامل (`Default`، `Glassmorphism`، `Apple Style`، `Liquid Glass`، `Soft` و `Clay`) با سوییچ مجزا برای بخش‌های پوسته، سایدبار شناور، باکس پیام، حباب کاربر و کارت‌ها/تنظیمات.
* **محیط کار (`Workspace`):** کنترل‌های `Font Size` و `Line Height`، ناوبری هوشمند پیام‌ها (`↑/↓`) در هر پنل چت، صدای اعلان پایان پاسخ همراه با دکمه `Test` و تنظیمات فشرده‌سازی و عرض سایدبار (`160px–235px`).
* **متن و جهت (`Text & RTL`):** سوییچ‌های `راست‌چین هوشمند`، `راست‌چین اجباری`، `رابط فارسی`، `چیدمان آینه‌ای`، انتخابگرهای مستقل فونت فارسی/انگلیسی/کد/پنل با امکان آپلود و حذف فونت، و مقیاس‌های مستقل `چت`، `تنظیمات` و `مدل`.

#### ۲. فارسی‌سازی اختیاری (`رابط فارسی`) و چیدمان آینه‌ای مستقل (`چیدمان آینه‌ای`)
* پیش‌فرض برنامه کاملاً انگلیسی و چپ‌چین است و تا زمانی که **رابط فارسی** را روشن نکنید، هیچ دیکشنری اضافه‌ای بارگذاری نمی‌شود.
* **چیدمان آینه‌ای** کاملاً از زبان فارسی جدا است؛ می‌توانید آن را حتی روی رابط انگلیسی هم فعال کنید.
* هماهنگی کامل با Antigravity `2.40+` شامل نوار بالایی تک‌خطی `46px`، رفع پرش سوئیچرهای تنظیمات، سایه نرم سایدبار شناور و انتقال ضربدر بستن تنظیمات به چپ.

#### ۳. اصلاح ریشه‌ای صدای اعلان پایان پاسخ (`v12`)
* انتخابگرهای سخت‌گیرانه فقط روی دکمه اصلی توقف/در حال ارسال (حذف حساسیت اشتباه به ویس، آپلود و لغو منوها).
* ریست خودکار وضعیت هنگام جابه‌جایی بین چت‌ها تا خروج از چت مشغول صدای کاذب ایجاد نکند.
* حداقل زمان `1.2s` مشغول بودن و تأخیر تأیید `1.8s` تا در میان ابزارها و مراحل وسط کار صدا پخش نشود.

---

### 🧩 جدول سازگاری نسخه‌ها

| نسخه Antigravity | ادیتور Antigravity IDE | نسخه Antigravity UI | وضعیت | توضیحات |
| :--- | :--- | :--- | :---: | :--- |
| **2.40.x+** | `1.107.0+` | `v3.9.0` | 🟢 **تست و تأیید شده** | بوت‌لودر بدون CDP، پاپ‌آپ ۳ تبه، ۶ تم، فونت ماژولار، رابط فارسی و آینه‌ای مستقل |
| **2.38.x – 2.39.x** | `1.107.0+` | `v3.9.0` | 🟢 **سازگار** | موتور خودترمیم ASAR و سایدکار رسمی |
| **سیستم‌عامل‌ها** | ویندوز، مک، لینوکس | `v3.9.0` | 🟢 **تأیید شده در CI** | تست‌شده در گیت‌هاب اکشن روی هر سه سیستم‌عامل |

---

### 🚀 نصب و اجرا

#### ویندوز (PowerShell با دسترسی Administrator)
```powershell
npx antigravity-ui
```

#### مک و لینوکس
```bash
sudo npx antigravity-ui
```

#### بازگردانی کامل به حالت کارخانه
```bash
npx antigravity-ui --restore
```

---

### 🏛️ تشکر و مشارکت‌کنندگان
* توسعه‌دهنده و نگه‌دارنده اصلی: **امید ظفری** (`@omid-io`).
* مشارکت‌کننده ویژه نسخه `v3.9.0`: با تشکر صمیمانه از **[@sadeghimahdi](https://github.com/sadeghimahdi)** بابت ارائه نسخه اولیه و ایده‌های ارزشمند در [Issue #1](https://github.com/omid-io/antigravity-ui/issues/1) (فارسی‌سازی رابط، چیدمان آینه‌ای، سیستم ۶ تمی، کاتالوگ فونت‌ها و مقیاس‌بندی رابط).
* ایده اولیه پروژه: **محمدمهدی نادری** (`mmnaderi/antigravity-rtl`).

</div>
