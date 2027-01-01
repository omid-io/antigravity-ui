/**
 * Unified Theme Presets Module (Group 1 — Issue #1 integration)
 *
 * Single-Source-of-Truth theme engine for all 6 unified presets:
 *   - default       (master off-switch: disables all theme overrides)
 *   - soft          (existing Soft preset expanded to full Antigravity shell)
 *   - clay          (existing Clay preset expanded to full Antigravity shell)
 *   - glassmorphism (contributor Issue #1 theme + matching user bubble & vars)
 *   - apple         (contributor Issue #1 theme + matching user bubble & vars)
 *   - liquid-glass  (contributor Issue #1 theme + matching user bubble & vars)
 *
 * Every theme is organized into clean, independently editable sections:
 *   { shell, sidebar, menus, composer, bubble, cards }
 *
 * Co-authored-by: sadeghimahdi <73689310+sadeghimahdi@users.noreply.github.com>
 */

export const GLOBAL_THEMES = ['default', 'soft', 'clay', 'glassmorphism', 'apple', 'liquid-glass'];

export const DEFAULT_THEME_SECTIONS = {
  shell: true,
  sidebar: true,
  composer: true,
  bubble: true,
  cards: true,
};

export function normalizeGlobalTheme(raw) {
  return ['soft', 'clay', 'glassmorphism', 'apple', 'liquid-glass'].includes(raw) ? raw : 'default';
}

export function normalizeThemeSections(raw) {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_THEME_SECTIONS };
  return {
    shell: raw.shell !== false,
    sidebar: raw.sidebar !== false,
    composer: raw.composer !== false,
    bubble: raw.bubble !== false,
    cards: raw.cards !== false,
  };
}

/**
 * Matching user message bubble palette/style for the 3 contributor themes.
 */
export function getThemeBubbleStyle(theme, isDark) {
  const t = normalizeGlobalTheme(theme);
  if (t === 'glassmorphism') {
    return isDark
      ? {
          bg: 'linear-gradient(135deg, rgba(30, 41, 69, 0.80) 0%, rgba(18, 26, 48, 0.72) 100%)',
          text: '#f1f5f9',
          border: 'rgba(165, 180, 252, 0.28)',
          borderWidth: '1',
          borderRadius: '14',
          shadow: '0 10px 28px -8px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.18)',
        }
      : {
          bg: 'linear-gradient(135deg, rgba(255, 255, 255, 0.90) 0%, rgba(238, 244, 255, 0.82) 100%)',
          text: '#0f172a',
          border: 'rgba(99, 102, 241, 0.24)',
          borderWidth: '1',
          borderRadius: '14',
          shadow: '0 8px 22px -6px rgba(30, 58, 138, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.96)',
        };
  }
  if (t === 'apple') {
    return isDark
      ? {
          bg: 'linear-gradient(180deg, #1b8dff 0%, #0a84ff 100%)',
          text: '#ffffff',
          border: 'rgba(255, 255, 255, 0.16)',
          borderWidth: '1',
          borderRadius: '16',
          shadow: '0 4px 14px rgba(10, 132, 255, 0.30), inset 0 1px 0 rgba(255, 255, 255, 0.24)',
        }
      : {
          bg: 'linear-gradient(180deg, #1a8cff 0%, #007aff 100%)',
          text: '#ffffff',
          border: 'rgba(0, 122, 255, 0.22)',
          borderWidth: '1',
          borderRadius: '16',
          shadow: '0 4px 12px rgba(0, 122, 255, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.30)',
        };
  }
  if (t === 'liquid-glass') {
    return isDark
      ? {
          bg: 'linear-gradient(155deg, rgba(255, 255, 255, 0.16) 0%, rgba(16, 28, 54, 0.74) 55%, rgba(56, 189, 248, 0.18) 100%)',
          text: '#f8fafc',
          border: 'rgba(186, 230, 253, 0.32)',
          borderWidth: '1',
          borderRadius: '18',
          shadow: '0 12px 30px -8px rgba(0, 0, 0, 0.48), 0 0 0 0.5px rgba(125, 211, 252, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.40)',
        }
      : {
          bg: 'linear-gradient(155deg, rgba(255, 255, 255, 0.94) 0%, rgba(226, 242, 255, 0.88) 60%, rgba(255, 255, 255, 0.92) 100%)',
          text: '#0f172a',
          border: 'rgba(56, 189, 248, 0.34)',
          borderWidth: '1',
          borderRadius: '18',
          shadow: '0 10px 26px -8px rgba(30, 64, 175, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.98)',
        };
  }
  return null;
}

/**
 * Matching component CSS custom properties for Glassmorphism, Apple Style, and Liquid Glass.
 */
export function getGlobalThemePresetVars(theme, isDark) {
  const t = normalizeGlobalTheme(theme);
  if (t === 'glassmorphism') {
    return isDark
      ? `
        --code-card-bg: rgba(16, 24, 42, 0.72);
        --code-card-border: rgba(255, 255, 255, 0.14);
        --code-card-border-hover: rgba(165, 180, 252, 0.42);
        --code-card-radius: 14px;
        --code-card-shadow: 0 12px 32px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.12);
        --code-header-bg: rgba(24, 34, 58, 0.68);
        --code-header-border: rgba(255, 255, 255, 0.12);
        --table-bg: rgba(16, 24, 42, 0.66);
        --table-border: rgba(255, 255, 255, 0.14);
        --table-radius: 12px;
        --table-th-bg: rgba(99, 102, 241, 0.16);
        --artifact-card-bg: rgba(18, 26, 48, 0.72);
        --artifact-card-border: rgba(255, 255, 255, 0.16);
        --artifact-card-radius: 14px;
        --artifact-card-shadow: 0 12px 30px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.14);`
      : `
        --code-card-bg: rgba(255, 255, 255, 0.80);
        --code-card-border: rgba(15, 23, 42, 0.10);
        --code-card-border-hover: rgba(99, 102, 241, 0.42);
        --code-card-radius: 14px;
        --code-card-shadow: 0 10px 26px rgba(30, 58, 138, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.94);
        --code-header-bg: rgba(244, 247, 252, 0.86);
        --code-header-border: rgba(15, 23, 42, 0.08);
        --table-bg: rgba(255, 255, 255, 0.82);
        --table-border: rgba(15, 23, 42, 0.10);
        --table-radius: 12px;
        --table-th-bg: rgba(99, 102, 241, 0.08);
        --artifact-card-bg: rgba(255, 255, 255, 0.86);
        --artifact-card-border: rgba(15, 23, 42, 0.12);
        --artifact-card-radius: 14px;
        --artifact-card-shadow: 0 10px 26px rgba(30, 58, 138, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.96);`;
  }
  if (t === 'apple') {
    return isDark
      ? `
        --code-card-bg: #1c1c1e;
        --code-card-border: rgba(255, 255, 255, 0.10);
        --code-card-border-hover: rgba(10, 132, 255, 0.45);
        --code-card-radius: 14px;
        --code-card-shadow: 0 4px 16px rgba(0, 0, 0, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.06);
        --code-header-bg: #242426;
        --code-header-border: rgba(255, 255, 255, 0.08);
        --table-bg: #1c1c1e;
        --table-border: rgba(255, 255, 255, 0.10);
        --table-radius: 12px;
        --table-th-bg: #242426;
        --artifact-card-bg: rgba(38, 38, 42, 0.88);
        --artifact-card-border: rgba(255, 255, 255, 0.10);
        --artifact-card-radius: 14px;
        --artifact-card-shadow: 0 8px 24px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.08);`
      : `
        --code-card-bg: #ffffff;
        --code-card-border: rgba(0, 0, 0, 0.09);
        --code-card-border-hover: rgba(0, 122, 255, 0.38);
        --code-card-radius: 14px;
        --code-card-shadow: 0 4px 14px rgba(0, 0, 0, 0.06);
        --code-header-bg: #f5f5f7;
        --code-header-border: rgba(0, 0, 0, 0.08);
        --table-bg: #ffffff;
        --table-border: rgba(0, 0, 0, 0.09);
        --table-radius: 12px;
        --table-th-bg: #f5f5f7;
        --artifact-card-bg: rgba(255, 255, 255, 0.94);
        --artifact-card-border: rgba(0, 0, 0, 0.08);
        --artifact-card-radius: 14px;
        --artifact-card-shadow: 0 6px 20px rgba(0, 0, 0, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.96);`;
  }
  if (t === 'liquid-glass') {
    return isDark
      ? `
        --code-card-bg: linear-gradient(155deg, rgba(255, 255, 255, 0.08) 0%, rgba(15, 23, 42, 0.66) 100%);
        --code-card-border: rgba(255, 255, 255, 0.18);
        --code-card-border-hover: rgba(125, 211, 252, 0.52);
        --code-card-radius: 16px;
        --code-card-shadow: 0 14px 36px rgba(2, 6, 23, 0.46), inset 0 1px 0 rgba(255, 255, 255, 0.24);
        --code-header-bg: linear-gradient(180deg, rgba(30, 58, 138, 0.28) 0%, rgba(15, 23, 42, 0.55) 100%);
        --code-header-border: rgba(255, 255, 255, 0.16);
        --table-bg: rgba(15, 23, 42, 0.62);
        --table-border: rgba(255, 255, 255, 0.18);
        --table-radius: 14px;
        --table-th-bg: rgba(56, 189, 248, 0.14);
        --artifact-card-bg: linear-gradient(155deg, rgba(255, 255, 255, 0.12) 0%, rgba(16, 26, 48, 0.68) 100%);
        --artifact-card-border: rgba(255, 255, 255, 0.22);
        --artifact-card-radius: 16px;
        --artifact-card-shadow: 0 16px 38px rgba(0, 0, 0, 0.44), inset 0 1px 0 rgba(255, 255, 255, 0.30);`
      : `
        --code-card-bg: linear-gradient(155deg, rgba(255, 255, 255, 0.90) 0%, rgba(235, 245, 255, 0.78) 100%);
        --code-card-border: rgba(56, 189, 248, 0.24);
        --code-card-border-hover: rgba(37, 99, 235, 0.42);
        --code-card-radius: 16px;
        --code-card-shadow: 0 12px 28px rgba(30, 64, 175, 0.11), inset 0 1px 0 rgba(255, 255, 255, 0.96);
        --code-header-bg: linear-gradient(180deg, rgba(239, 246, 255, 0.92) 0%, rgba(219, 234, 254, 0.66) 100%);
        --code-header-border: rgba(15, 23, 42, 0.08);
        --table-bg: rgba(255, 255, 255, 0.88);
        --table-border: rgba(15, 23, 42, 0.10);
        --table-radius: 14px;
        --table-th-bg: rgba(56, 189, 248, 0.10);
        --artifact-card-bg: linear-gradient(155deg, rgba(255, 255, 255, 0.92) 0%, rgba(235, 245, 255, 0.84) 100%);
        --artifact-card-border: rgba(255, 255, 255, 0.90);
        --artifact-card-radius: 16px;
        --artifact-card-shadow: 0 12px 30px rgba(15, 23, 42, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.98);`;
  }
  return '';
}

function buildShellBlock(name, darkBg, lightBg, darkSbHeader, lightSbHeader, extraDarkVars = '', extraLightVars = '', darkMesh = '', lightMesh = '') {
  const bodyDarkBg = darkMesh || darkBg;
  const bodyLightBg = lightMesh || lightBg;
  return `
      html[data-ag-global-theme="${name}"],
      html[data-ag-global-theme="${name}"] body,
      html[data-ag-global-theme="${name}"] body.dark,
      html[data-ag-global-theme="${name}"] body.theme-dark,
      html[data-ag-global-theme="${name}"] .dark {
        ${extraDarkVars}
        --background: ${darkBg} !important;
        --shell-canvas: ${darkBg} !important;
        --titlebar-bg: ${darkBg} !important;
        --sb-header-bg: ${darkSbHeader} !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"],
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] body,
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] body.light,
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] body.theme-light {
        ${extraLightVars}
        --background: ${lightBg} !important;
        --shell-canvas: ${lightBg} !important;
        --titlebar-bg: ${lightBg} !important;
        --sb-header-bg: ${lightSbHeader} !important;
      }
      html[data-ag-global-theme="${name}"]:not([data-has-browser-hole="true"]):not(:has([data-browser-hole]:not([data-browser-hole="false"]))) body:not([data-has-browser-hole="true"]):not(:has([data-browser-hole]:not([data-browser-hole="false"]))) {
        background: ${bodyDarkBg} !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"]:not([data-has-browser-hole="true"]):not(:has([data-browser-hole]:not([data-browser-hole="false"]))) body:not([data-has-browser-hole="true"]):not(:has([data-browser-hole]:not([data-browser-hole="false"]))) {
        background: ${bodyLightBg} !important;
      }
      html[data-ag-global-theme="${name}"] [data-ag-app-shell="1"]:not([data-has-browser-hole="true"]):not(:has([data-browser-hole]:not([data-browser-hole="false"]))),
      html[data-ag-global-theme="${name}"] [data-ag-app-shell="1"] > div:not([data-has-browser-hole="true"]):not(:has([data-browser-hole]:not([data-browser-hole="false"]))),
      html[data-ag-global-theme="${name}"] [data-testid="sidebar-split"]:not([data-has-browser-hole="true"]):not(:has([data-browser-hole]:not([data-browser-hole="false"]))),
      html[data-ag-global-theme="${name}"] [data-testid="aux-pane-split"]:not([data-has-browser-hole="true"]):not(:has([data-browser-hole]:not([data-browser-hole="false"]))),
      html[data-ag-global-theme="${name}"] [data-testid="conversation-view"]:not([data-has-browser-hole="true"]):not(:has([data-browser-hole]:not([data-browser-hole="false"]))),
      html[data-ag-global-theme="${name}"] .agy-home:not([data-has-browser-hole="true"]):not(:has([data-browser-hole]:not([data-browser-hole="false"]))),
      html[data-ag-global-theme="${name}"] [data-testid="settings-main-scroller"]:not([data-has-browser-hole="true"]),
      html[data-ag-global-theme="${name}"] [data-testid="settings-sidebar"]:not([data-has-browser-hole="true"]),
      html[data-ag-global-theme="${name}"] main:not([data-has-browser-hole="true"]):not(:has([data-browser-hole]:not([data-browser-hole="false"]))),
      html[data-ag-global-theme="${name}"] div.shrink-0:has(> [data-testid="title-menu-bar"]):not([data-has-browser-hole="true"]),
      html[data-ag-global-theme="${name}"] [data-testid="title-menu-bar"]:not([data-has-browser-hole="true"]) {
        background: transparent !important;
        background-color: transparent !important;
      }
      html[data-ag-global-theme="${name}"] [data-ag-left-header="1"]:not([data-has-browser-hole="true"]),
      html[data-ag-global-theme="${name}"] .\\@container\\/browser-bar:not([data-has-browser-hole="true"]) {
        background: ${darkBg} !important;
        background-color: ${darkBg} !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [data-ag-left-header="1"]:not([data-has-browser-hole="true"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] .\\@container\\/browser-bar:not([data-has-browser-hole="true"]) {
        background: ${lightBg} !important;
        background-color: ${lightBg} !important;
      }
      /* Browser-hole safe surrounding chrome (keep tab strips & headers opaque on themselves, NEVER via a top overlay) */
      html[data-ag-global-theme="${name}"] body[data-has-browser-hole="true"] [data-tiling-pane]:not([data-has-browser-hole="true"]):not(:has([data-browser-hole]:not([data-browser-hole="false"]))),
      html[data-ag-global-theme="${name}"] body[data-has-browser-hole="true"] [data-testid="conversation-view"]:not([data-has-browser-hole="true"]):not(:has([data-browser-hole]:not([data-browser-hole="false"]))),
      html[data-ag-global-theme="${name}"] body[data-has-browser-hole="true"] [data-testid="sidebar-split"] > div:not([data-has-browser-hole="true"]):not(:has([data-browser-hole]:not([data-browser-hole="false"]))),
      html[data-ag-global-theme="${name}"] body[data-has-browser-hole="true"] [data-ag-app-shell="1"] > div:not([data-has-browser-hole="true"]):not(:has([data-browser-hole]:not([data-browser-hole="false"]))) {
        background: ${darkBg} !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] body[data-has-browser-hole="true"] [data-tiling-pane]:not([data-has-browser-hole="true"]):not(:has([data-browser-hole]:not([data-browser-hole="false"]))),
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] body[data-has-browser-hole="true"] [data-testid="conversation-view"]:not([data-has-browser-hole="true"]):not(:has([data-browser-hole]:not([data-browser-hole="false"]))),
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] body[data-has-browser-hole="true"] [data-testid="sidebar-split"] > div:not([data-has-browser-hole="true"]):not(:has([data-browser-hole]:not([data-browser-hole="false"]))),
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] body[data-has-browser-hole="true"] [data-ag-app-shell="1"] > div:not([data-has-browser-hole="true"]):not(:has([data-browser-hole]:not([data-browser-hole="false"]))) {
        background: ${lightBg} !important;
      }
  `;
}

function buildSidebarStickyHeaders(name, darkBg, lightBg) {
  return `
      html[data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] div[data-sidebar-section-drop-id="main-section-header"],
      html[data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] div[data-sidebar-section-drop-id*="header"],
      html[data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] div[data-sidebar-section-drop-id="pinned"],
      html[data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] div[data-sidebar-section-drop-id="standalone"],
      html[data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] div:has(> [data-testid="section-header"]),
      html[data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] [data-testid="section-header"],
      html[data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] div[class*="group/section-header"],
      html[data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] div[style*="position: sticky"] {
        background: ${darkBg} !important;
        background-color: ${darkBg} !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] div[data-sidebar-section-drop-id="main-section-header"],
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] div[data-sidebar-section-drop-id*="header"],
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] div[data-sidebar-section-drop-id="pinned"],
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] div[data-sidebar-section-drop-id="standalone"],
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] div:has(> [data-testid="section-header"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] [data-testid="section-header"],
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] div[class*="group/section-header"],
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] div[style*="position: sticky"] {
        background: ${lightBg} !important;
        background-color: ${lightBg} !important;
      }
  `;
}

const MENU_SELECTORS = (name) => `
      html[data-ag-global-theme="${name}"] .agy-overlay:has([data-testid="model-selector-panel"]),
      html[data-ag-global-theme="${name}"] .agy-overlay:has([data-testid="model-quota-panel"]),
      html[data-ag-global-theme="${name}"] .agy-overlay:has([data-testid="context-usage-panel"]),
      html[data-ag-global-theme="${name}"] [data-radix-popper-content-wrapper] > div:has([data-testid="model-selector-panel"]),
      html[data-ag-global-theme="${name}"] [data-radix-popper-content-wrapper] > div:has([data-testid="model-quota-panel"]),
      html[data-ag-global-theme="${name}"] [data-radix-popper-content-wrapper] > div:has([data-testid="context-usage-panel"]),
      html[data-ag-global-theme="${name}"] [data-testid="model-selector-panel"]:not([role="menu"] *):not([role="dialog"] *):not([data-radix-popper-content-wrapper] *),
      html[data-ag-global-theme="${name}"] [data-testid="model-quota-panel"]:not([role="menu"] *):not([role="dialog"] *):not([data-radix-popper-content-wrapper] *),
      html[data-ag-global-theme="${name}"] [role="menu"],
      html[data-ag-global-theme="${name}"] [role="dialog"]:not(#antigravity-update-modal):not([data-cards-overlay="true"]),
      html[data-ag-global-theme="${name}"] #antigravity-ui-popup`;

const MENU_SELECTORS_LIGHT = (name) => `
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] .agy-overlay:has([data-testid="model-selector-panel"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] .agy-overlay:has([data-testid="model-quota-panel"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] .agy-overlay:has([data-testid="context-usage-panel"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [data-radix-popper-content-wrapper] > div:has([data-testid="model-selector-panel"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [data-radix-popper-content-wrapper] > div:has([data-testid="model-quota-panel"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [data-radix-popper-content-wrapper] > div:has([data-testid="context-usage-panel"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [data-testid="model-selector-panel"]:not([role="menu"] *):not([role="dialog"] *):not([data-radix-popper-content-wrapper] *),
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [data-testid="model-quota-panel"]:not([role="menu"] *):not([role="dialog"] *):not([data-radix-popper-content-wrapper] *),
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [role="menu"],
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [role="dialog"]:not(#antigravity-update-modal):not([data-cards-overlay="true"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] #antigravity-ui-popup`;

const COMPOSER_SELECTORS = (name) => `
      html[data-ag-global-theme="${name}"] [id*="agentSidePanelInputBox"] .surface-composer-card,
      html[data-ag-global-theme="${name}"] [data-testid="agent-input-box"] .surface-composer-card,
      html[data-ag-global-theme="${name}"] [data-testid="queued-messages-card"],
      html[data-ag-global-theme="${name}"] [data-ag-ask-card="1"]`;

const COMPOSER_SELECTORS_LIGHT = (name) => `
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [id*="agentSidePanelInputBox"] .surface-composer-card,
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [data-testid="agent-input-box"] .surface-composer-card,
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [data-testid="queued-messages-card"],
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [data-ag-ask-card="1"]`;

/**
 * Modular theme definitions — every theme is cleanly split into:
 *   shell | sidebar | menus | composer | bubble | cards
 */
export const THEME_MODULES = {
  glassmorphism: {
    shell: buildShellBlock(
      'glassmorphism',
      '#0e1118',
      '#f3f5f9',
      '#121826',
      '#f4f7fc',
      '',
      '',
      'radial-gradient(ellipse 62% 52% at 86% 12%, rgba(99, 102, 241, 0.24) 0%, transparent 64%), radial-gradient(ellipse 56% 48% at 14% 88%, rgba(56, 189, 248, 0.18) 0%, transparent 62%), radial-gradient(ellipse 46% 40% at 48% 42%, rgba(139, 92, 246, 0.10) 0%, transparent 65%), #0e1118',
      'radial-gradient(ellipse 62% 52% at 86% 12%, rgba(129, 140, 248, 0.22) 0%, transparent 64%), radial-gradient(ellipse 56% 48% at 14% 88%, rgba(56, 189, 248, 0.18) 0%, transparent 62%), radial-gradient(ellipse 46% 40% at 50% 44%, rgba(196, 181, 253, 0.14) 0%, transparent 65%), #f3f5f9'
    ),
    sidebar: `
      ${buildSidebarStickyHeaders('glassmorphism', '#121826', '#f4f7fc')}
      html[data-ag-global-theme="glassmorphism"] [role="navigation"][aria-label="Sidebar"] {
        background: rgba(18, 26, 48, 0.72) !important;
        backdrop-filter: blur(22px) saturate(165%) !important;
        -webkit-backdrop-filter: blur(22px) saturate(165%) !important;
        border: 1px solid rgba(255, 255, 255, 0.16) !important;
        border-radius: 14px !important;
        box-shadow: 0 16px 40px -10px rgba(0, 0, 0, 0.46), inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="glassmorphism"] [role="navigation"][aria-label="Sidebar"] {
        background: rgba(255, 255, 255, 0.86) !important;
        border: 1px solid rgba(15, 23, 42, 0.12) !important;
        box-shadow: 0 12px 32px -8px rgba(30, 58, 138, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.94) !important;
      }
      html[data-ag-global-theme="glassmorphism"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"][data-selected="true"],
      html[data-ag-global-theme="glassmorphism"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"].bg-sidebar-secondary {
        background: rgba(99, 102, 241, 0.24) !important;
        border: 1px solid rgba(165, 180, 252, 0.30) !important;
        backdrop-filter: blur(12px) !important;
      }
      html[data-ag-global-theme="glassmorphism"] [role="navigation"][aria-label="Sidebar"] a[href="/"] {
        background: linear-gradient(135deg, rgba(99, 102, 241, 0.72) 0%, rgba(56, 189, 248, 0.58) 100%) !important;
        color: #f8fafc !important;
        border: 1px solid rgba(255, 255, 255, 0.28) !important;
        border-radius: 12px !important;
        backdrop-filter: blur(12px) saturate(145%) !important;
        -webkit-backdrop-filter: blur(12px) saturate(145%) !important;
        box-shadow: 0 6px 18px rgba(79, 70, 229, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.34) !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="glassmorphism"] [role="navigation"][aria-label="Sidebar"] a[href="/"] {
        background: linear-gradient(135deg, rgba(99, 102, 241, 0.90) 0%, rgba(56, 189, 248, 0.84) 100%) !important;
        color: #ffffff !important;
        border: 1px solid rgba(255, 255, 255, 0.55) !important;
        box-shadow: 0 6px 18px rgba(79, 70, 229, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.45) !important;
      }
      html[data-ag-global-theme="glassmorphism"] [role="navigation"][aria-label="Sidebar"] a[href="/"] *,
      html[data-ag-global-theme="glassmorphism"] [role="navigation"][aria-label="Sidebar"] a[href="/"] svg {
        color: #ffffff !important;
        stroke: currentColor !important;
      }
    `,
    menus: `
      ${MENU_SELECTORS('glassmorphism')} {
        background: rgba(18, 26, 48, 0.72) !important;
        backdrop-filter: blur(22px) saturate(165%) !important;
        -webkit-backdrop-filter: blur(22px) saturate(165%) !important;
        border: 1px solid rgba(255, 255, 255, 0.16) !important;
        border-radius: 14px !important;
        box-shadow: 0 16px 40px -10px rgba(0, 0, 0, 0.46), inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;
      }
      ${MENU_SELECTORS_LIGHT('glassmorphism')} {
        background: rgba(255, 255, 255, 0.86) !important;
        border: 1px solid rgba(15, 23, 42, 0.12) !important;
        box-shadow: 0 12px 32px -8px rgba(30, 58, 138, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.94) !important;
      }
      html[data-ag-global-theme="glassmorphism"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="model-quota-panel"]),
      html[data-ag-global-theme="glassmorphism"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="context-usage-panel"]),
      html[data-ag-global-theme="glassmorphism"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="model-selector-effort-header"]) {
        background: rgba(16, 23, 42, 0.96) !important;
        border: 1px solid rgba(255, 255, 255, 0.20) !important;
        box-shadow: 0 18px 44px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.20) !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="glassmorphism"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="model-quota-panel"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme="glassmorphism"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="context-usage-panel"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme="glassmorphism"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="model-selector-effort-header"]) {
        background: rgba(255, 255, 255, 0.90) !important;
        border: 1px solid rgba(255, 255, 255, 0.88) !important;
        box-shadow: 0 12px 32px -8px rgba(30, 58, 138, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.94) !important;
      }
    `,
    composer: `
      ${COMPOSER_SELECTORS('glassmorphism')} {
        background: rgba(18, 26, 48, 0.72) !important;
        backdrop-filter: blur(22px) saturate(165%) !important;
        -webkit-backdrop-filter: blur(22px) saturate(165%) !important;
        border: 1px solid rgba(255, 255, 255, 0.16) !important;
        border-radius: 14px !important;
        box-shadow: 0 16px 40px -10px rgba(0, 0, 0, 0.46), inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;
      }
      html[data-ag-global-theme="glassmorphism"] [data-ag-ask-card="1"] {
        background: rgba(18, 26, 48, 0.86) !important;
      }
      ${COMPOSER_SELECTORS_LIGHT('glassmorphism')} {
        background: rgba(255, 255, 255, 0.86) !important;
        border: 1px solid rgba(15, 23, 42, 0.12) !important;
        box-shadow: 0 12px 32px -8px rgba(30, 58, 138, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.94) !important;
      }
    `,
    cards: `
      html[data-ag-global-theme="glassmorphism"] { ${getGlobalThemePresetVars('glassmorphism', true)} }
      html[data-ag-color-scheme="light"][data-ag-global-theme="glassmorphism"] { ${getGlobalThemePresetVars('glassmorphism', false)} }
      html[data-ag-global-theme="glassmorphism"] pre > div.rounded-xl.bg-muted.border,
      html[data-ag-global-theme="glassmorphism"] [data-testid="changed-files-card-header"] {
        background: rgba(16, 24, 42, 0.72) !important;
        backdrop-filter: blur(16px) !important;
        border-color: rgba(255, 255, 255, 0.14) !important;
        border-radius: 12px !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="glassmorphism"] pre > div.rounded-xl.bg-muted.border,
      html[data-ag-color-scheme="light"][data-ag-global-theme="glassmorphism"] [data-testid="changed-files-card-header"] {
        background: rgba(255, 255, 255, 0.82) !important;
        border-color: rgba(15, 23, 42, 0.10) !important;
      }
      html[data-ag-global-theme="glassmorphism"] [data-testid="settings-main-scroller"] .border,
      html[data-ag-global-theme="glassmorphism"] [data-ag-settings-rtl="1"] .rounded-xl.border {
        background: rgba(255, 255, 255, 0.055) !important;
        backdrop-filter: blur(16px) !important;
        border-color: rgba(255, 255, 255, 0.14) !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="glassmorphism"] [data-testid="settings-main-scroller"] .border,
      html[data-ag-color-scheme="light"][data-ag-global-theme="glassmorphism"] [data-ag-settings-rtl="1"] .rounded-xl.border {
        background: rgba(255, 255, 255, 0.78) !important;
        border-color: rgba(15, 23, 42, 0.10) !important;
      }
    `,
    bubble: `
      html[data-ag-global-theme="glassmorphism"] [data-testid="user-input-step"] [data-testid="user-message-bubble"],
      html[data-ag-global-theme="glassmorphism"] [data-testid="user-input-step"] .agy-user-bubble {
        backdrop-filter: blur(16px) saturate(160%) !important;
        -webkit-backdrop-filter: blur(16px) saturate(160%) !important;
      }
    `,
  },

  apple: {
    shell: buildShellBlock(
      'apple',
      '#141416',
      '#f5f5f7',
      '#1e1e22',
      '#f2f2f7',
      '--primary: #0a84ff !important; --primary-foreground: #ffffff !important;',
      '--primary: #007aff !important;',
      'radial-gradient(ellipse 55% 45% at 82% 8%, rgba(10, 132, 255, 0.11) 0%, transparent 64%), radial-gradient(ellipse 50% 42% at 16% 92%, rgba(148, 163, 184, 0.08) 0%, transparent 60%), #141416',
      'radial-gradient(ellipse 55% 45% at 82% 8%, rgba(0, 122, 255, 0.09) 0%, transparent 64%), radial-gradient(ellipse 50% 42% at 16% 92%, rgba(203, 213, 225, 0.28) 0%, transparent 62%), #f5f5f7'
    ),
    sidebar: `
      ${buildSidebarStickyHeaders('apple', '#1e1e22', '#f2f2f7')}
      html[data-ag-global-theme="apple"] [role="navigation"][aria-label="Sidebar"] {
        background: rgba(32, 32, 36, 0.88) !important;
        backdrop-filter: blur(22px) saturate(140%) !important;
        -webkit-backdrop-filter: blur(22px) saturate(140%) !important;
        border: 1px solid rgba(255, 255, 255, 0.10) !important;
        border-radius: 14px !important;
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.08) !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="apple"] [role="navigation"][aria-label="Sidebar"] {
        background: rgba(242, 242, 247, 0.90) !important;
        border: 1px solid rgba(0, 0, 0, 0.08) !important;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.94) !important;
      }
      html[data-ag-global-theme="apple"] [role="navigation"][aria-label="Sidebar"] a[href="/"] {
        background: linear-gradient(180deg, #1b8dff 0%, #0a84ff 100%) !important;
        border-radius: 10px !important;
        border: 1px solid rgba(255, 255, 255, 0.16) !important;
        box-shadow: 0 2px 8px rgba(10, 132, 255, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.25) !important;
      }
    `,
    menus: `
      ${MENU_SELECTORS('apple')} {
        background: rgba(38, 38, 42, 0.90) !important;
        backdrop-filter: blur(24px) saturate(145%) !important;
        -webkit-backdrop-filter: blur(24px) saturate(145%) !important;
        border: 1px solid rgba(255, 255, 255, 0.11) !important;
        border-radius: 14px !important;
        box-shadow: 0 16px 38px rgba(0, 0, 0, 0.44), 0 0 0 0.5px rgba(255, 255, 255, 0.06) inset !important;
      }
      ${MENU_SELECTORS_LIGHT('apple')} {
        background: rgba(255, 255, 255, 0.92) !important;
        border: 1px solid rgba(0, 0, 0, 0.09) !important;
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.96) !important;
      }
      html[data-ag-global-theme="apple"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="model-quota-panel"]),
      html[data-ag-global-theme="apple"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="context-usage-panel"]),
      html[data-ag-global-theme="apple"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="model-selector-effort-header"]) {
        background: rgba(30, 30, 34, 0.97) !important;
        border: 1px solid rgba(255, 255, 255, 0.14) !important;
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.56), 0 0 0 0.5px rgba(255, 255, 255, 0.08) inset !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="apple"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="model-quota-panel"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme="apple"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="context-usage-panel"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme="apple"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="model-selector-effort-header"]) {
        background: rgba(255, 255, 255, 0.95) !important;
        border: 1px solid rgba(0, 0, 0, 0.09) !important;
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.96) !important;
      }
    `,
    composer: `
      ${COMPOSER_SELECTORS('apple')} {
        background: rgba(38, 38, 42, 0.90) !important;
        backdrop-filter: blur(24px) saturate(145%) !important;
        -webkit-backdrop-filter: blur(24px) saturate(145%) !important;
        border: 1px solid rgba(255, 255, 255, 0.11) !important;
        border-radius: 14px !important;
        box-shadow: 0 16px 38px rgba(0, 0, 0, 0.44), 0 0 0 0.5px rgba(255, 255, 255, 0.06) inset !important;
      }
      ${COMPOSER_SELECTORS_LIGHT('apple')} {
        background: rgba(255, 255, 255, 0.92) !important;
        border: 1px solid rgba(0, 0, 0, 0.09) !important;
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.96) !important;
      }
    `,
    cards: `
      html[data-ag-global-theme="apple"] { ${getGlobalThemePresetVars('apple', true)} }
      html[data-ag-color-scheme="light"][data-ag-global-theme="apple"] { ${getGlobalThemePresetVars('apple', false)} }
      html[data-ag-global-theme="apple"] pre > div.rounded-xl.bg-muted.border,
      html[data-ag-global-theme="apple"] [data-testid="changed-files-card-header"],
      html[data-ag-global-theme="apple"] [data-ag-settings-rtl="1"] .rounded-xl.border {
        border-radius: 14px !important;
        border-color: rgba(255, 255, 255, 0.10) !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="apple"] pre > div.rounded-xl.bg-muted.border,
      html[data-ag-color-scheme="light"][data-ag-global-theme="apple"] [data-testid="changed-files-card-header"],
      html[data-ag-color-scheme="light"][data-ag-global-theme="apple"] [data-ag-settings-rtl="1"] .rounded-xl.border {
        border-color: rgba(0, 0, 0, 0.09) !important;
      }
    `,
    bubble: '',
  },

  'liquid-glass': {
    shell: buildShellBlock(
      'liquid-glass',
      '#0c1018',
      '#f1f5f9',
      '#111827',
      '#eef4fb',
      '',
      '',
      'radial-gradient(ellipse 64% 52% at 16% 14%, rgba(56, 189, 248, 0.24) 0%, transparent 62%), radial-gradient(ellipse 58% 50% at 86% 84%, rgba(99, 102, 241, 0.22) 0%, transparent 64%), radial-gradient(ellipse 44% 38% at 62% 28%, rgba(34, 211, 238, 0.14) 0%, transparent 60%), linear-gradient(135deg, rgba(14, 22, 38, 0.96) 0%, rgba(10, 15, 26, 0.98) 100%)',
      'radial-gradient(ellipse 64% 52% at 16% 14%, rgba(125, 211, 252, 0.30) 0%, transparent 62%), radial-gradient(ellipse 58% 50% at 86% 84%, rgba(165, 180, 252, 0.24) 0%, transparent 64%), radial-gradient(ellipse 44% 38% at 62% 28%, rgba(165, 243, 252, 0.22) 0%, transparent 60%), linear-gradient(135deg, #f4f9ff 0%, #eaf2fc 100%)'
    ),
    sidebar: `
      ${buildSidebarStickyHeaders('liquid-glass', '#111827', '#eef4fb')}
      html[data-ag-global-theme="liquid-glass"] [role="navigation"][aria-label="Sidebar"] {
        background: linear-gradient(155deg, rgba(255, 255, 255, 0.14) 0%, rgba(16, 26, 48, 0.68) 52%, rgba(56, 189, 248, 0.12) 100%) !important;
        backdrop-filter: blur(26px) saturate(190%) brightness(1.04) !important;
        -webkit-backdrop-filter: blur(26px) saturate(190%) brightness(1.04) !important;
        border: 1px solid rgba(255, 255, 255, 0.24) !important;
        border-radius: 16px !important;
        box-shadow: 0 18px 46px -12px rgba(0, 0, 0, 0.50), 0 0 0 0.5px rgba(125, 211, 252, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.40), inset 0 -1px 0 rgba(255, 255, 255, 0.10) !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="liquid-glass"] [role="navigation"][aria-label="Sidebar"] {
        background: linear-gradient(155deg, rgba(255, 255, 255, 0.90) 0%, rgba(235, 245, 255, 0.84) 60%, rgba(255, 255, 255, 0.88) 100%) !important;
        border: 1px solid rgba(255, 255, 255, 0.90) !important;
        box-shadow: 0 16px 38px -10px rgba(15, 23, 42, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.98), inset 0 -1px 0 rgba(148, 163, 184, 0.22) !important;
      }
      html[data-ag-global-theme="liquid-glass"] [role="navigation"][aria-label="Sidebar"] a[href="/"] {
        background: linear-gradient(135deg, rgba(56, 189, 248, 0.90) 0%, rgba(99, 102, 241, 0.90) 100%) !important;
        border-radius: 999px !important;
        border: 1px solid rgba(255, 255, 255, 0.36) !important;
        box-shadow: 0 8px 22px rgba(56, 189, 248, 0.30), inset 0 1px 0 rgba(255, 255, 255, 0.46) !important;
      }
      html[data-ag-global-theme="liquid-glass"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"][data-selected="true"],
      html[data-ag-global-theme="liquid-glass"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"].bg-sidebar-secondary {
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.18) 0%, rgba(56, 189, 248, 0.14) 100%) !important;
        border: 1px solid rgba(255, 255, 255, 0.24) !important;
        border-radius: 12px !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.26) !important;
      }
    `,
    menus: `
      ${MENU_SELECTORS('liquid-glass')} {
        background: linear-gradient(155deg, rgba(255, 255, 255, 0.14) 0%, rgba(16, 26, 48, 0.68) 52%, rgba(56, 189, 248, 0.12) 100%) !important;
        backdrop-filter: blur(26px) saturate(190%) brightness(1.04) !important;
        -webkit-backdrop-filter: blur(26px) saturate(190%) brightness(1.04) !important;
        border: 1px solid rgba(255, 255, 255, 0.24) !important;
        border-radius: 16px !important;
        box-shadow: 0 18px 46px -12px rgba(0, 0, 0, 0.50), 0 0 0 0.5px rgba(125, 211, 252, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.40), inset 0 -1px 0 rgba(255, 255, 255, 0.10) !important;
      }
      ${MENU_SELECTORS_LIGHT('liquid-glass')} {
        background: linear-gradient(155deg, rgba(255, 255, 255, 0.90) 0%, rgba(235, 245, 255, 0.84) 60%, rgba(255, 255, 255, 0.88) 100%) !important;
        border: 1px solid rgba(255, 255, 255, 0.90) !important;
        box-shadow: 0 16px 38px -10px rgba(15, 23, 42, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.98), inset 0 -1px 0 rgba(148, 163, 184, 0.22) !important;
      }
      html[data-ag-global-theme="liquid-glass"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="model-quota-panel"]),
      html[data-ag-global-theme="liquid-glass"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="context-usage-panel"]),
      html[data-ag-global-theme="liquid-glass"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="model-selector-effort-header"]) {
        background: linear-gradient(155deg, rgba(24, 34, 60, 0.96) 0%, rgba(12, 20, 40, 0.97) 100%) !important;
        border: 1px solid rgba(255, 255, 255, 0.26) !important;
        box-shadow: 0 20px 48px rgba(0, 0, 0, 0.60), inset 0 1px 0 rgba(255, 255, 255, 0.36) !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="liquid-glass"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="model-quota-panel"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme="liquid-glass"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="context-usage-panel"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme="liquid-glass"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="model-selector-effort-header"]) {
        background: linear-gradient(155deg, rgba(255, 255, 255, 0.95) 0%, rgba(235, 245, 255, 0.92) 60%, rgba(255, 255, 255, 0.94) 100%) !important;
        border: 1px solid rgba(255, 255, 255, 0.90) !important;
        box-shadow: 0 16px 38px -10px rgba(15, 23, 42, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.98), inset 0 -1px 0 rgba(148, 163, 184, 0.22) !important;
      }
    `,
    composer: `
      ${COMPOSER_SELECTORS('liquid-glass')} {
        background: linear-gradient(155deg, rgba(255, 255, 255, 0.14) 0%, rgba(16, 26, 48, 0.68) 52%, rgba(56, 189, 248, 0.12) 100%) !important;
        backdrop-filter: blur(26px) saturate(190%) brightness(1.04) !important;
        -webkit-backdrop-filter: blur(26px) saturate(190%) brightness(1.04) !important;
        border: 1px solid rgba(255, 255, 255, 0.24) !important;
        border-radius: 16px !important;
        box-shadow: 0 18px 46px -12px rgba(0, 0, 0, 0.50), 0 0 0 0.5px rgba(125, 211, 252, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.40), inset 0 -1px 0 rgba(255, 255, 255, 0.10) !important;
      }
      html[data-ag-global-theme="liquid-glass"] [data-ag-ask-card="1"] {
        background: linear-gradient(155deg, rgba(28, 38, 66, 0.88) 0%, rgba(14, 24, 46, 0.90) 100%) !important;
      }
      ${COMPOSER_SELECTORS_LIGHT('liquid-glass')} {
        background: linear-gradient(155deg, rgba(255, 255, 255, 0.90) 0%, rgba(235, 245, 255, 0.84) 60%, rgba(255, 255, 255, 0.88) 100%) !important;
        border: 1px solid rgba(255, 255, 255, 0.90) !important;
        box-shadow: 0 16px 38px -10px rgba(15, 23, 42, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.98), inset 0 -1px 0 rgba(148, 163, 184, 0.22) !important;
      }
    `,
    cards: `
      html[data-ag-global-theme="liquid-glass"] { ${getGlobalThemePresetVars('liquid-glass', true)} }
      html[data-ag-color-scheme="light"][data-ag-global-theme="liquid-glass"] { ${getGlobalThemePresetVars('liquid-glass', false)} }
      html[data-ag-global-theme="liquid-glass"] pre > div.rounded-xl.bg-muted.border,
      html[data-ag-global-theme="liquid-glass"] [data-testid="changed-files-card-header"],
      html[data-ag-global-theme="liquid-glass"] [data-ag-settings-rtl="1"] .rounded-xl.border {
        background: linear-gradient(155deg, rgba(255, 255, 255, 0.08) 0%, rgba(15, 23, 42, 0.66) 100%) !important;
        backdrop-filter: blur(18px) saturate(165%) !important;
        border: 1px solid rgba(255, 255, 255, 0.18) !important;
        border-radius: 14px !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="liquid-glass"] pre > div.rounded-xl.bg-muted.border,
      html[data-ag-color-scheme="light"][data-ag-global-theme="liquid-glass"] [data-testid="changed-files-card-header"],
      html[data-ag-color-scheme="light"][data-ag-global-theme="liquid-glass"] [data-ag-settings-rtl="1"] .rounded-xl.border {
        background: linear-gradient(155deg, rgba(255, 255, 255, 0.88) 0%, rgba(235, 245, 255, 0.78) 100%) !important;
        border-color: rgba(15, 23, 42, 0.10) !important;
      }
    `,
    bubble: `
      html[data-ag-global-theme="liquid-glass"] [data-testid="user-input-step"] [data-testid="user-message-bubble"],
      html[data-ag-global-theme="liquid-glass"] [data-testid="user-input-step"] .agy-user-bubble {
        backdrop-filter: blur(20px) saturate(185%) !important;
        -webkit-backdrop-filter: blur(20px) saturate(185%) !important;
      }
    `,
  },

  soft: {
    shell: buildShellBlock(
      'soft',
      '#141923',
      '#f2f5fb',
      '#171d29',
      '#eaf1fb',
      '',
      '',
      'radial-gradient(ellipse 60% 48% at 18% 12%, rgba(59, 130, 246, 0.13) 0%, transparent 64%), radial-gradient(ellipse 54% 46% at 84% 88%, rgba(99, 102, 241, 0.12) 0%, transparent 62%), #141923',
      'radial-gradient(ellipse 60% 48% at 18% 12%, rgba(147, 197, 253, 0.24) 0%, transparent 64%), radial-gradient(ellipse 54% 46% at 84% 88%, rgba(199, 210, 254, 0.24) 0%, transparent 62%), #f2f5fb'
    ),
    sidebar: `
      ${buildSidebarStickyHeaders('soft', '#171d29', '#eaf1fb')}
      html[data-ag-global-theme="soft"] [role="navigation"][aria-label="Sidebar"] {
        background: linear-gradient(145deg, rgba(28, 37, 54, 0.94) 0%, rgba(20, 26, 39, 0.95) 100%) !important;
        border: 1px solid rgba(255, 255, 255, 0.11) !important;
        border-radius: 16px !important;
        box-shadow: 0 12px 30px -8px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.08) !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="soft"] [role="navigation"][aria-label="Sidebar"] {
        background: linear-gradient(145deg, rgba(255, 255, 255, 0.96) 0%, rgba(234, 241, 251, 0.94) 100%) !important;
        border: 1px solid rgba(194, 213, 237, 0.9) !important;
        box-shadow: 0 10px 26px -6px rgba(67, 105, 169, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.98) !important;
      }
      html[data-ag-global-theme="soft"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"][data-selected="true"],
      html[data-ag-global-theme="soft"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"].bg-sidebar-secondary {
        background: rgba(59, 130, 246, 0.16) !important;
        border: 1px solid rgba(147, 197, 253, 0.28) !important;
        border-radius: 10px !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="soft"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"][data-selected="true"],
      html[data-ag-color-scheme="light"][data-ag-global-theme="soft"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"].bg-sidebar-secondary {
        background: rgba(219, 234, 254, 0.72) !important;
        border: 1px solid rgba(147, 197, 253, 0.65) !important;
      }
      html[data-ag-global-theme="soft"] [role="navigation"][aria-label="Sidebar"] a[href="/"] {
        background: linear-gradient(135deg, rgba(59, 130, 246, 0.18) 0%, rgba(99, 102, 241, 0.18) 100%) !important;
        border: 1px solid rgba(147, 197, 253, 0.30) !important;
        border-radius: 12px !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.10) !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="soft"] [role="navigation"][aria-label="Sidebar"] a[href="/"] {
        background: linear-gradient(135deg, #ffffff 0%, #eaf1fb 100%) !important;
        color: #0f172a !important;
        border: 1px solid #c2d5ed !important;
        box-shadow: 0 3px 10px rgba(67, 105, 169, 0.08), inset 0 1px 0 rgba(255, 255, 255, 1) !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="soft"] [role="navigation"][aria-label="Sidebar"] a[href="/"] *,
      html[data-ag-color-scheme="light"][data-ag-global-theme="soft"] [role="navigation"][aria-label="Sidebar"] a[href="/"] svg {
        color: #0f172a !important;
        stroke: currentColor !important;
      }
    `,
    menus: `
      ${MENU_SELECTORS('soft')} {
        background: linear-gradient(145deg, rgba(28, 37, 54, 0.94) 0%, rgba(20, 26, 39, 0.95) 100%) !important;
        border: 1px solid rgba(255, 255, 255, 0.11) !important;
        border-radius: 16px !important;
        box-shadow: 0 12px 30px -8px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.08) !important;
      }
      ${MENU_SELECTORS_LIGHT('soft')} {
        background: linear-gradient(145deg, rgba(255, 255, 255, 0.96) 0%, rgba(234, 241, 251, 0.94) 100%) !important;
        border: 1px solid rgba(194, 213, 237, 0.9) !important;
        box-shadow: 0 10px 26px -6px rgba(67, 105, 169, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.98) !important;
      }
      html[data-ag-global-theme="soft"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="model-quota-panel"]),
      html[data-ag-global-theme="soft"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="context-usage-panel"]),
      html[data-ag-global-theme="soft"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="model-selector-effort-header"]) {
        background: rgba(22, 29, 43, 0.97) !important;
        border: 1px solid rgba(255, 255, 255, 0.12) !important;
        box-shadow: 0 16px 38px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.10) !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="soft"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="model-quota-panel"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme="soft"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="context-usage-panel"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme="soft"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="model-selector-effort-header"]) {
        background: linear-gradient(145deg, rgba(255, 255, 255, 0.97) 0%, rgba(234, 241, 251, 0.95) 100%) !important;
        border: 1px solid rgba(194, 213, 237, 0.9) !important;
        box-shadow: 0 10px 26px -6px rgba(67, 105, 169, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.98) !important;
      }
    `,
    composer: `
      ${COMPOSER_SELECTORS('soft')} {
        background: linear-gradient(145deg, rgba(28, 37, 54, 0.94) 0%, rgba(20, 26, 39, 0.95) 100%) !important;
        border: 1px solid rgba(255, 255, 255, 0.11) !important;
        border-radius: 16px !important;
        box-shadow: 0 12px 30px -8px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.08) !important;
      }
      ${COMPOSER_SELECTORS_LIGHT('soft')} {
        background: linear-gradient(145deg, rgba(255, 255, 255, 0.96) 0%, rgba(234, 241, 251, 0.94) 100%) !important;
        border: 1px solid rgba(194, 213, 237, 0.9) !important;
        box-shadow: 0 10px 26px -6px rgba(67, 105, 169, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.98) !important;
      }
    `,
    cards: `
      html[data-ag-global-theme="soft"] pre > div.rounded-xl.bg-muted.border,
      html[data-ag-global-theme="soft"] [data-testid="changed-files-card-header"],
      html[data-ag-global-theme="soft"] [data-testid="settings-main-scroller"] .border,
      html[data-ag-global-theme="soft"] [data-ag-settings-rtl="1"] .rounded-xl.border {
        background: rgba(25, 33, 49, 0.88) !important;
        border-color: rgba(255, 255, 255, 0.10) !important;
        border-radius: 14px !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="soft"] pre > div.rounded-xl.bg-muted.border,
      html[data-ag-color-scheme="light"][data-ag-global-theme="soft"] [data-testid="changed-files-card-header"],
      html[data-ag-color-scheme="light"][data-ag-global-theme="soft"] [data-testid="settings-main-scroller"] .border,
      html[data-ag-color-scheme="light"][data-ag-global-theme="soft"] [data-ag-settings-rtl="1"] .rounded-xl.border {
        background: rgba(255, 255, 255, 0.90) !important;
        border-color: rgba(194, 213, 237, 0.85) !important;
      }
    `,
    bubble: '',
  },

  clay: {
    shell: buildShellBlock(
      'clay',
      '#141b29',
      '#eaf0f8',
      '#1c2538',
      '#f0f6ff',
      '',
      '',
      'radial-gradient(ellipse 58% 48% at 14% 16%, rgba(59, 130, 246, 0.16) 0%, transparent 64%), radial-gradient(ellipse 52% 44% at 88% 84%, rgba(129, 140, 248, 0.12) 0%, transparent 62%), #141b29',
      'radial-gradient(ellipse 58% 48% at 14% 16%, rgba(191, 219, 254, 0.36) 0%, transparent 64%), radial-gradient(ellipse 52% 44% at 88% 84%, rgba(224, 231, 255, 0.34) 0%, transparent 62%), #eaf0f8'
    ),
    sidebar: `
      ${buildSidebarStickyHeaders('clay', '#1c2538', '#f0f6ff')}
      html[data-ag-global-theme="clay"] [role="navigation"][aria-label="Sidebar"] {
        background: linear-gradient(155deg, #1f293d 0%, #161e2e 100%) !important;
        border: 1.5px solid rgba(147, 197, 253, 0.16) !important;
        border-radius: 18px !important;
        box-shadow: 8px 14px 28px rgba(0, 0, 0, 0.48), inset -3px -3px 8px rgba(0, 0, 0, 0.35), inset 3px 3px 8px rgba(255, 255, 255, 0.08) !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="clay"] [role="navigation"][aria-label="Sidebar"] {
        background: linear-gradient(155deg, #f8fbff 0%, #e7eef8 100%) !important;
        border: 1.5px solid rgba(255, 255, 255, 0.95) !important;
        box-shadow: 8px 12px 26px rgba(166, 180, 200, 0.34), inset -4px -4px 8px rgba(210, 224, 240, 0.62), inset 4px 4px 8px rgba(255, 255, 255, 0.96) !important;
      }
      html[data-ag-global-theme="clay"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"][data-selected="true"],
      html[data-ag-global-theme="clay"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"].bg-sidebar-secondary {
        background: linear-gradient(180deg, #25334d 0%, #1c273b 100%) !important;
        border: 1px solid rgba(147, 197, 253, 0.30) !important;
        border-radius: 12px !important;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.10) !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="clay"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"][data-selected="true"],
      html[data-ag-color-scheme="light"][data-ag-global-theme="clay"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"].bg-sidebar-secondary {
        background: linear-gradient(180deg, #f0f6ff 0%, #e2ecfa 100%) !important;
        border: 1px solid rgba(147, 197, 253, 0.72) !important;
        box-shadow: 0 4px 10px rgba(166, 180, 200, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.96) !important;
      }
      html[data-ag-global-theme="clay"] [role="navigation"][aria-label="Sidebar"] a[href="/"] {
        background: linear-gradient(180deg, #3b82f6 0%, #2563eb 100%) !important;
        color: #ffffff !important;
        border: 1px solid rgba(255, 255, 255, 0.18) !important;
        border-radius: 14px !important;
        box-shadow: 0 6px 14px rgba(59, 130, 246, 0.38), inset 0 2px 4px rgba(255, 255, 255, 0.28), inset 0 -2px 4px rgba(29, 78, 216, 0.45) !important;
      }
    `,
    menus: `
      ${MENU_SELECTORS('clay')} {
        background: linear-gradient(155deg, #1f293d 0%, #161e2e 100%) !important;
        border: 1.5px solid rgba(147, 197, 253, 0.16) !important;
        border-radius: 18px !important;
        box-shadow: 8px 14px 28px rgba(0, 0, 0, 0.48), inset -3px -3px 8px rgba(0, 0, 0, 0.35), inset 3px 3px 8px rgba(255, 255, 255, 0.08) !important;
      }
      ${MENU_SELECTORS_LIGHT('clay')} {
        background: linear-gradient(155deg, #f8fbff 0%, #e7eef8 100%) !important;
        border: 1.5px solid rgba(255, 255, 255, 0.95) !important;
        box-shadow: 8px 12px 26px rgba(166, 180, 200, 0.34), inset -4px -4px 8px rgba(210, 224, 240, 0.62), inset 4px 4px 8px rgba(255, 255, 255, 0.96) !important;
      }
      html[data-ag-global-theme="clay"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="model-quota-panel"]),
      html[data-ag-global-theme="clay"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="context-usage-panel"]),
      html[data-ag-global-theme="clay"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="model-selector-effort-header"]) {
        background: linear-gradient(155deg, #212c42 0%, #172033 100%) !important;
        border: 1.5px solid rgba(147, 197, 253, 0.20) !important;
        box-shadow: 10px 18px 36px rgba(0, 0, 0, 0.56), inset 2px 2px 6px rgba(255, 255, 255, 0.08) !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="clay"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="model-quota-panel"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme="clay"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="context-usage-panel"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme="clay"] .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="model-selector-effort-header"]) {
        background: linear-gradient(155deg, #f8fbff 0%, #e7eef8 100%) !important;
        border: 1.5px solid rgba(255, 255, 255, 0.95) !important;
        box-shadow: 8px 12px 26px rgba(166, 180, 200, 0.34), inset -4px -4px 8px rgba(210, 224, 240, 0.62), inset 4px 4px 8px rgba(255, 255, 255, 0.96) !important;
      }
    `,
    composer: `
      ${COMPOSER_SELECTORS('clay')} {
        background: linear-gradient(155deg, #1f293d 0%, #161e2e 100%) !important;
        border: 1.5px solid rgba(147, 197, 253, 0.16) !important;
        border-radius: 18px !important;
        box-shadow: 8px 14px 28px rgba(0, 0, 0, 0.48), inset -3px -3px 8px rgba(0, 0, 0, 0.35), inset 3px 3px 8px rgba(255, 255, 255, 0.08) !important;
      }
      ${COMPOSER_SELECTORS_LIGHT('clay')} {
        background: linear-gradient(155deg, #f8fbff 0%, #e7eef8 100%) !important;
        border: 1.5px solid rgba(255, 255, 255, 0.95) !important;
        box-shadow: 8px 12px 26px rgba(166, 180, 200, 0.34), inset -4px -4px 8px rgba(210, 224, 240, 0.62), inset 4px 4px 8px rgba(255, 255, 255, 0.96) !important;
      }
    `,
    cards: `
      html[data-ag-global-theme="clay"] pre > div.rounded-xl.bg-muted.border,
      html[data-ag-global-theme="clay"] [data-testid="changed-files-card-header"],
      html[data-ag-global-theme="clay"] [data-testid="settings-main-scroller"] .border,
      html[data-ag-global-theme="clay"] [data-ag-settings-rtl="1"] .rounded-xl.border {
        background: linear-gradient(180deg, #1b2538 0%, #141c2b 100%) !important;
        border-color: rgba(147, 197, 253, 0.16) !important;
        border-radius: 16px !important;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.08) !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="clay"] pre > div.rounded-xl.bg-muted.border,
      html[data-ag-color-scheme="light"][data-ag-global-theme="clay"] [data-testid="changed-files-card-header"],
      html[data-ag-color-scheme="light"][data-ag-global-theme="clay"] [data-testid="settings-main-scroller"] .border,
      html[data-ag-color-scheme="light"][data-ag-global-theme="clay"] [data-ag-settings-rtl="1"] .rounded-xl.border {
        background: linear-gradient(180deg, #f8fbff 0%, #edf3fc 100%) !important;
        border-color: rgba(210, 224, 240, 0.95) !important;
        box-shadow: 0 8px 18px rgba(166, 180, 200, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.98) !important;
      }
    `,
    bubble: '',
  },
};

function getSharedGuardsCss() {
  return `
      /* Keep main Model Picker overlay flush & unclipped */
      .agy-overlay:has([data-testid="model-selector-panel"]),
      [data-radix-popper-content-wrapper] > div:has([data-testid="model-selector-panel"]) {
        padding: 0 !important;
        overflow: visible !important;
      }
      .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="model-quota-panel"]),
      .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="context-usage-panel"]),
      .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="model-selector-effort-header"]),
      [data-radix-popper-content-wrapper] > div:not(:has([data-testid="model-selector-panel"])):has([data-testid="model-quota-panel"]),
      [data-radix-popper-content-wrapper] > div:not(:has([data-testid="model-selector-panel"])):has([data-testid="context-usage-panel"]) {
        padding: 6px !important;
        overflow: visible !important;
      }
      /* Prevent nested double borders inside .agy-overlay */
      html[data-ag-global-theme] .agy-overlay [role="menu"]:not(.agy-overlay),
      html[data-ag-global-theme] .agy-overlay [role="dialog"]:not(.agy-overlay),
      html[data-ag-global-theme] .agy-overlay [data-testid="model-selector-panel"]:not(.agy-overlay),
      html[data-ag-global-theme] .agy-overlay [data-testid="model-quota-panel"]:not(.agy-overlay),
      html[data-ag-global-theme] .agy-overlay [data-testid="context-usage-panel"]:not(.agy-overlay),
      html[data-ag-global-theme] .agy-overlay div:not(.agy-overlay):has(> [data-testid="model-selector-panel"]),
      html[data-ag-global-theme] .agy-overlay div:not(.agy-overlay):has(> [data-testid="model-quota-panel"]),
      html[data-ag-global-theme] .agy-overlay div:not(.agy-overlay):has(> [data-testid="context-usage-panel"]) {
        background: transparent !important;
        background-color: transparent !important;
        border: none !important;
        box-shadow: none !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
        border-radius: 0 !important;
      }
      .agy-overlay:not(:has([data-testid="model-selector-panel"])):has([data-testid="model-quota-panel"]),
      [data-radix-popper-content-wrapper] > div:not(:has([data-testid="model-selector-panel"])):has([data-testid="model-quota-panel"]) {
        width: 320px !important;
        max-width: min(320px, calc(100vw - 16px)) !important;
        box-sizing: border-box !important;
        max-height: min(480px, calc(100dvh - 40px)) !important;
        overflow-y: auto !important;
        overflow-x: hidden !important;
      }
      /* Seasonal Frost priority */
      [data-testid="holiday-frost-overlay"] {
        z-index: 0 !important;
        opacity: 1 !important;
        pointer-events: none !important;
      }
      .surface-composer-card:has([data-testid="holiday-frost-overlay"]) {
        isolation: isolate !important;
        background: linear-gradient(180deg, rgba(22, 32, 48, 0.72) 0%, rgba(16, 23, 36, 0.80) 100%) !important;
        backdrop-filter: blur(18px) saturate(135%) !important;
        -webkit-backdrop-filter: blur(18px) saturate(135%) !important;
        border: 1px solid rgba(186, 218, 255, 0.24) !important;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(226, 240, 255, 0.30), inset 0 -1px 16px rgba(148, 197, 255, 0.08) !important;
      }
      .surface-composer-card:has([data-testid="holiday-frost-overlay"]) > :not([data-testid="holiday-frost-overlay"]):not([data-testid="input-card-drag-highlight"]):not([data-testid="holiday-snow-overlay"]) {
        position: relative;
        z-index: 1;
      }
      /* Keep composer drop highlight filling the full card in ALL themes (even with seasonal frost active) */
      [data-testid="input-card-drag-highlight"] {
        position: absolute !important;
        inset: 0 !important;
        z-index: 5000 !important;
        pointer-events: none !important;
        border-radius: inherit !important;
      }
      html[data-ag-color-scheme="light"] .surface-composer-card:has([data-testid="holiday-frost-overlay"]) {
        background: linear-gradient(180deg, rgba(235, 245, 255, 0.86) 0%, rgba(222, 236, 255, 0.90) 100%) !important;
        border: 1px solid rgba(92, 152, 216, 0.36) !important;
        box-shadow: 0 10px 28px rgba(30, 64, 175, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.95) !important;
      }
      /* Browser Hole-Punch Transparency Guard (WebContentsView) — high specificity & emitted LAST */
      html[data-has-browser-hole="true"],
      html[data-ag-global-theme][data-has-browser-hole="true"],
      html[data-ag-global-theme] body[data-has-browser-hole="true"],
      html[data-ag-global-theme] [data-has-browser-hole="true"],
      html[data-ag-global-theme] [data-ag-app-shell="1"][data-has-browser-hole="true"],
      html[data-ag-global-theme] [data-ag-app-shell="1"] > div[data-has-browser-hole="true"],
      html[data-ag-global-theme] [data-testid="sidebar-split"][data-has-browser-hole="true"],
      html[data-ag-global-theme] [data-testid="aux-pane-split"][data-has-browser-hole="true"],
      html[data-ag-global-theme] [data-testid="conversation-view"][data-has-browser-hole="true"],
      html[data-ag-global-theme] main[data-has-browser-hole="true"],
      html[data-ag-global-theme] [data-browser-hole]:not([data-browser-hole="false"]),
      html[data-ag-global-theme] [data-testid="browser-pane"][data-has-browser-hole="true"],
      html[data-ag-global-theme] [data-testid="builtin-browser-pane"][data-has-browser-hole="true"],
      html[data-ag-global-theme] [data-side-panel-body][data-has-browser-hole="true"],
      html[data-ag-global-theme] [data-main-content-body][data-has-browser-hole="true"],
      html[data-ag-global-theme] [data-pane-id][data-has-browser-hole="true"],
      html[data-ag-global-theme] [data-tiling-pane][data-has-browser-hole="true"],
      html[data-ag-global-theme] .browser-hole-ancestor[data-has-browser-hole="true"],
      html[data-ag-global-theme] [data-testid="builtin-browser-placeholder"],
      html[data-ag-global-theme] div:has(> [data-testid="builtin-browser-placeholder"]),
      html[data-ag-global-theme] body[data-has-browser-hole="true"] [data-ag-app-shell="1"] > div:has([data-browser-hole]:not([data-browser-hole="false"])),
      html[data-ag-global-theme] body[data-has-browser-hole="true"] [data-testid="sidebar-split"] > div:has([data-browser-hole]:not([data-browser-hole="false"])),
      html[data-ag-global-theme] body[data-has-browser-hole="true"] [data-testid="aux-pane-split"] > div:has([data-browser-hole]:not([data-browser-hole="false"])),
      html[data-ag-global-theme] body:has([data-browser-hole]:not([data-browser-hole="false"])) {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
      }
      /* Keep side-panel tab strip & headers opaque on themselves (higher specificity than mod.shell transparent rule) */
      html[data-ag-global-theme] body[data-has-browser-hole="true"] .\\@container\\/browser-bar:not([data-has-browser-hole="true"]),
      html[data-ag-global-theme] body[data-has-browser-hole="true"] div:has(> [data-testid="side-panel-tab-strip-scroller"]):not([data-has-browser-hole="true"]),
      html[data-ag-global-theme] body[data-has-browser-hole="true"] [data-ag-left-header="1"]:not([data-has-browser-hole="true"]),
      html[data-ag-global-theme] body[data-has-browser-hole="true"] div:has(> [data-ag-chat-header="1"]):not([data-has-browser-hole="true"]),
      html[data-ag-global-theme] body[data-has-browser-hole="true"] [data-testid="conversation-view"]:not([data-has-browser-hole="true"]):not(:has([data-browser-hole]:not([data-browser-hole="false"]))) {
        background: var(--shell-canvas, var(--background)) !important;
        background-color: var(--shell-canvas, var(--background)) !important;
      }
      html[data-ag-global-theme] div:has(> [data-testid="side-panel-tab-strip-scroller"]),
      html[data-ag-global-theme] [data-testid="side-panel-tab-strip-scroller"] {
        position: relative !important;
        z-index: 5 !important;
        visibility: visible !important;
        opacity: 1 !important;
      }
      html[data-ag-global-theme] [data-testid="side-panel-tab-strip-scroller"] .agy-aux-tab,
      html[data-ag-global-theme] [data-testid="side-panel-new-tab-button"] {
        visibility: visible !important;
        opacity: 1 !important;
      }
      /* Live Mirrored RTL fixes (hot-reloadable without Restart AGY):
         1) Separate Settings search magnifying glass (right) and trailing icon/clear button (left) */
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] [data-testid="settings-search-input"] {
        padding-right: 32px !important;
        padding-left: 32px !important;
      }
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] div:has(> [data-testid="settings-search-input"]) > svg:first-of-type {
        left: auto !important;
        right: 10px !important;
      }
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] div:has(> [data-testid="settings-search-input"]) > svg:last-of-type:not(:first-of-type),
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] div:has(> [data-testid="settings-search-input"]) > button {
        right: auto !important;
        left: 10px !important;
      }
      /* 1b) Move Settings modal Close (×) button from top-right to top-left in mirrored RTL mode */
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] > button[aria-label*="Close" i],
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] > button[aria-label="بستن"],
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] button[data-testid="settings-close-button"],
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] button[aria-label="Close settings" i],
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] div:has(> [data-testid="settings-sidebar"]) > button,
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] [class*="absolute"][class*="top-"][class*="right-"]:has(svg) {
        right: auto !important;
        left: 14px !important;
      }
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] [role="dialog"] > button[aria-label*="Close" i],
      html[data-ag-layout="rtl"] [role="dialog"]:has([data-testid="settings-sidebar"]) > button[aria-label*="Close" i],
      html[data-ag-layout="rtl"] [role="dialog"]:has([data-testid="settings-sidebar"]) > button[aria-label="بستن"] {
        right: auto !important;
        left: 14px !important;
      }
      /* 2) Preserve soft floating sidebar border & unclipped drop-shadow in mirrored RTL mode */
      html[data-ag-layout="rtl"][data-ag-global-theme] [data-testid="sidebar-split"] [role="navigation"][aria-label="Sidebar"] {
        border-right: revert !important;
        border-left: revert !important;
      }
      html[data-ag-layout="rtl"] [data-testid="sidebar-split"] > div:has([role="navigation"][aria-label="Sidebar"]) {
        overflow: visible !important;
      }
      html[data-ag-global-theme] [role="menu"]:not([data-ending-style]):not([data-state="closed"]) {
        opacity: 1 !important;
        visibility: visible !important;
        pointer-events: auto !important;
      }
      html[data-ag-global-theme] [role="menu"][data-ending-style],
      html[data-ag-global-theme] [role="menu"][data-state="closed"] {
        opacity: 0 !important;
        pointer-events: none !important;
        transition: opacity 100ms ease !important;
      }
      /* Align floating Sidebar top edge flush with the 46px chat pane header */
      html[data-ag-global-theme] [role="navigation"][aria-label="Sidebar"] {
        margin-top: 46px !important;
        height: calc(100% - 56px) !important;
      }
      /* 3) Cohesive Overview panel ("نمای کلی") surface across ALL non-default themes
            (avoid heavy backdrop-filter on animated absolute host to prevent Electron compositor hit-test/render bugs) */
      html[data-ag-global-theme] [data-testid="overview-panel-host-overlay"][data-cards-overlay="true"],
      html[data-ag-global-theme] [data-testid="overview-panel-host-gutter"][data-cards-overlay="true"],
      html[data-ag-global-theme] [data-testid="overview-panel-host-sibling"][data-cards-overlay="true"] {
        background: transparent !important;
        background-color: transparent !important;
        border: none !important;
        box-shadow: none !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
      }
      html[data-ag-global-theme] [data-testid="overview-panel-host-overlay"]:not([data-cards-overlay="true"]),
      html[data-ag-global-theme] [data-testid="overview-panel-host-gutter"]:not([data-cards-overlay="true"]),
      html[data-ag-global-theme] [data-testid="overview-panel-host-sibling"]:not([data-cards-overlay="true"]),
      html[data-ag-global-theme] [data-testid="overview-panel-overview-card"],
      html[data-ag-global-theme] [data-testid="overview-panel-host-header"] {
        background: rgba(28, 30, 36, 0.96) !important;
        border: 1px solid rgba(255, 255, 255, 0.12) !important;
        border-radius: 14px !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
        box-shadow: 0 14px 36px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.08) !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme] [data-testid="overview-panel-host-overlay"]:not([data-cards-overlay="true"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme] [data-testid="overview-panel-host-gutter"]:not([data-cards-overlay="true"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme] [data-testid="overview-panel-host-sibling"]:not([data-cards-overlay="true"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme] [data-testid="overview-panel-overview-card"],
      html[data-ag-color-scheme="light"][data-ag-global-theme] [data-testid="overview-panel-host-header"] {
        background: rgba(255, 255, 255, 0.97) !important;
        border: 1px solid rgba(0, 0, 0, 0.09) !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.96) !important;
      }
  `;
}

const LIGHT_THEME_ENHANCEMENTS = {
  glassmorphism: {
    base: '#eef1f8',
    shadowRgb: '88, 101, 168',
    mesh: [
      'radial-gradient(ellipse 52% 46% at 12% 16%, rgba(129, 140, 248, 0.30) 0%, transparent 64%)',
      'radial-gradient(ellipse 46% 48% at 16% 86%, rgba(56, 189, 248, 0.24) 0%, transparent 66%)',
      'radial-gradient(ellipse 48% 42% at 86% 14%, rgba(167, 139, 250, 0.24) 0%, transparent 64%)',
      'radial-gradient(ellipse 46% 42% at 82% 88%, rgba(196, 181, 253, 0.22) 0%, transparent 64%)',
    ].join(', '),
    sbGrad: 'linear-gradient(155deg, rgba(255,255,255,1.00) 0%, rgba(238,242,255,0.97) 48%, rgba(245,243,255,0.99) 100%)',
    rimBottom: 'rgba(165, 180, 252, 0.42)',
    rimRight: 'rgba(196, 181, 253, 0.34)',
  },
  apple: {
    base: '#f2f2f7',
    shadowRgb: '74, 112, 168',
    mesh: [
      'radial-gradient(ellipse 48% 42% at 10% 14%, rgba(0, 122, 255, 0.16) 0%, transparent 64%)',
      'radial-gradient(ellipse 44% 46% at 18% 88%, rgba(148, 163, 184, 0.20) 0%, transparent 66%)',
      'radial-gradient(ellipse 50% 42% at 86% 10%, rgba(10, 132, 255, 0.14) 0%, transparent 64%)',
      'radial-gradient(ellipse 46% 42% at 84% 88%, rgba(203, 213, 225, 0.26) 0%, transparent 64%)',
    ].join(', '),
    sbGrad: 'linear-gradient(155deg, rgba(255,255,255,1.00) 0%, rgba(244,246,250,0.98) 50%, rgba(248,249,252,1.00) 100%)',
    rimBottom: 'rgba(147, 197, 253, 0.34)',
    rimRight: 'rgba(203, 213, 225, 0.38)',
  },
  'liquid-glass': {
    base: '#eef2f6',
    shadowRgb: '74, 112, 168',
    mesh: [
      'radial-gradient(ellipse 46% 42% at 10% 18%, rgba(56, 189, 248, 0.34) 0%, transparent 65%)',
      'radial-gradient(ellipse 44% 48% at 16% 84%, rgba(129, 140, 248, 0.30) 0%, transparent 68%)',
      'radial-gradient(ellipse 40% 36% at 6% 52%, rgba(45, 212, 191, 0.22) 0%, transparent 62%)',
      'radial-gradient(ellipse 52% 46% at 88% 12%, rgba(165, 180, 252, 0.20) 0%, transparent 64%)',
      'radial-gradient(ellipse 46% 42% at 84% 88%, rgba(125, 211, 252, 0.20) 0%, transparent 64%)',
    ].join(', '),
    sbGrad: 'linear-gradient(155deg, rgba(255,255,255,1.00) 0%, rgba(232,245,255,0.97) 46%, rgba(244,240,255,0.99) 100%)',
    rimBottom: 'rgba(125, 211, 252, 0.42)',
    rimRight: 'rgba(196, 181, 253, 0.30)',
  },
  soft: {
    base: '#ffffff',
    shadowRgb: '67, 105, 169',
    mesh: [
      'radial-gradient(ellipse 52% 46% at 12% 16%, rgba(147, 197, 253, 0.16) 0%, transparent 64%)',
      'radial-gradient(ellipse 46% 48% at 16% 86%, rgba(199, 210, 254, 0.18) 0%, transparent 66%)',
      'radial-gradient(ellipse 48% 42% at 86% 14%, rgba(191, 219, 254, 0.14) 0%, transparent 64%)',
      'radial-gradient(ellipse 46% 42% at 82% 88%, rgba(219, 234, 254, 0.16) 0%, transparent 64%)',
    ].join(', '),
    sbGrad: 'linear-gradient(145deg, rgba(255,255,255,1.00) 0%, rgba(238,244,252,0.98) 100%)',
    sbBorder: 'rgba(194, 213, 237, 0.85)',
    sbShadow: '0 20px 44px -12px rgba(67, 105, 169, 0.24), 0 6px 16px -6px rgba(59, 130, 246, 0.14), inset 0 1.5px 0 rgba(255, 255, 255, 0.98)',
    rimBottom: 'rgba(147, 197, 253, 0.36)',
    rimRight: 'rgba(199, 210, 254, 0.30)',
  },
  clay: {
    base: '#eaf0f8',
    shadowRgb: '100, 128, 168',
    mesh: [
      'radial-gradient(ellipse 56% 48% at 12% 16%, rgba(191, 219, 254, 0.42) 0%, transparent 65%)',
      'radial-gradient(ellipse 48% 46% at 16% 86%, rgba(199, 210, 254, 0.36) 0%, transparent 66%)',
      'radial-gradient(ellipse 52% 44% at 86% 14%, rgba(219, 234, 254, 0.38) 0%, transparent 64%)',
      'radial-gradient(ellipse 48% 44% at 84% 86%, rgba(224, 231, 255, 0.38) 0%, transparent 64%)',
    ].join(', '),
    sbGrad: 'linear-gradient(155deg, #f8fbff 0%, #e7eef8 100%)',
    sbBorder: 'rgba(255, 255, 255, 0.96)',
    sbShadow: '8px 14px 28px rgba(130, 152, 184, 0.36), 0 4px 10px rgba(74, 112, 168, 0.16), inset -4px -4px 9px rgba(196, 212, 234, 0.68), inset 4px 4px 9px rgba(255, 255, 255, 0.98)',
    sbRadius: '18px',
    rimBottom: 'rgba(191, 219, 254, 0.50)',
    rimRight: 'rgba(224, 231, 255, 0.45)',
  },
};

function buildLightThemeEnhancementCss(name, sec) {
  const p = LIGHT_THEME_ENHANCEMENTS[name];
  if (!p) return '';
  let css = `
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"],
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] body {
        --shell-canvas: ${p.base} !important;
        --titlebar-bg: ${p.base} !important;
        --background: ${p.base} !important;
      }`;
  if (sec.shell) {
    css += `
      /* Matched Light Mode outer shell & titlebar gradient (automatically deactivates when built-in browser opens) */
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] body:not([data-has-browser-hole="true"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] .agy-inset-shell:not([data-has-browser-hole="true"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [data-testid="title-menu-bar"]:not([data-has-browser-hole="true"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] div.shrink-0:has(> [data-testid="title-menu-bar"]):not([data-has-browser-hole="true"]) {
        background-color: ${p.base} !important;
        background-image: ${p.mesh} !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] .agy-inset-shell > div.absolute.right-0,
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] .agy-inset-shell > div.absolute.right-0 > div,
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] .agy-inset-shell > div.absolute.left-0.top-0,
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [data-testid="window-controls-reserve"] {
        background: transparent !important;
        background-color: transparent !important;
      }`;
  }
  if (sec.sidebar) {
    css += `
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] {
        background: ${p.sbGrad} !important;
        backdrop-filter: blur(30px) saturate(215%) contrast(1.04) brightness(1.05) !important;
        -webkit-backdrop-filter: blur(30px) saturate(215%) contrast(1.04) brightness(1.05) !important;
        border: 1.5px solid ${p.sbBorder || 'rgba(255, 255, 255, 0.92)'} !important;
        ${p.sbRadius ? `border-radius: ${p.sbRadius} !important;` : ''}
        box-shadow: ${p.sbShadow || `
          0 20px 44px -12px rgba(${p.shadowRgb}, 0.24),
          0 6px 16px -6px rgba(${p.shadowRgb}, 0.14),
          0 0 0 0.5px rgba(${p.shadowRgb}, 0.16),
          inset 0 1.5px 0 rgba(255, 255, 255, 0.98),
          inset 1.5px 0 0 rgba(255, 255, 255, 0.72),
          inset 0 -1px 0 ${p.rimBottom},
          inset -1px 0 0 ${p.rimRight}`} !important;
      }
      /* Keep Conversations, Projects & Pinned sticky headers completely transparent inside Sidebar */
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] div[data-sidebar-section-drop-id="main-section-header"],
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] div[data-sidebar-section-drop-id*="header"],
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] div[data-sidebar-section-drop-id="pinned"],
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] div[data-sidebar-section-drop-id="standalone"],
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] div:has(> [data-testid="section-header"]),
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] [data-testid="section-header"],
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] div[class*="group/section-header"],
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] div[style*="position: sticky"] {
        background: transparent !important;
        background-color: transparent !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
        box-shadow: none !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"]:hover {
        background: rgba(255, 255, 255, 0.55) !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.90), 0 2px 8px rgba(${p.shadowRgb}, 0.12) !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"][data-selected="true"],
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"].bg-sidebar-secondary {
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.80) 0%, rgba(255, 255, 255, 0.62) 100%) !important;
        border: 1px solid rgba(255, 255, 255, 0.92) !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.98), 0 4px 12px -4px rgba(${p.shadowRgb}, 0.20) !important;
      }
      /* Keep UI Studio sidebar footer button transparent like native sidebar rows */
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] #antigravity-ui-sidebar-btn {
        background: transparent !important;
        background-color: transparent !important;
        border: none !important;
        box-shadow: none !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
      }
      html[data-ag-color-scheme="light"][data-ag-global-theme="${name}"] #antigravity-ui-sidebar-btn:hover {
        background: rgba(255, 255, 255, 0.55) !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.90), 0 2px 8px rgba(${p.shadowRgb}, 0.12) !important;
      }`;
  }
  return css;
}

export function getGlobalThemesCss(globalTheme, themeSections) {
  const theme = normalizeGlobalTheme(globalTheme);
  if (theme === 'default') return '';
  const mod = THEME_MODULES[theme];
  if (!mod) return '';
  const sec = normalizeThemeSections(themeSections);
  const parts = [];
  if (sec.shell) parts.push(mod.shell, mod.menus);
  if (sec.sidebar) parts.push(mod.sidebar);
  if (sec.composer) parts.push(mod.composer);
  if (sec.cards) parts.push(mod.cards);
  if (sec.bubble && mod.bubble) parts.push(mod.bubble);
  parts.push(getSharedGuardsCss());
  parts.push(buildLightThemeEnhancementCss(theme, sec));
  return parts.join('\n');
}

export function getGlobalThemeRuntimeJs(globalTheme, themeSections) {
  const theme = normalizeGlobalTheme(globalTheme);
  const sec = normalizeThemeSections(themeSections);
  return `
    /* Unified Theme Preset Sync (Single Source of Truth) */
    (function syncGlobalTheme() {
      try {
        const htmlEl = document.documentElement;
        const bodyEl = document.body;
        const cfg = window.__ANTIGRAVITY_CONFIG__ || {};
        const gt = cfg.globalTheme || ${JSON.stringify(theme)};
        const sections = cfg.themeSections || ${JSON.stringify(sec)};
        if (gt && gt !== 'default') {
          htmlEl.setAttribute('data-ag-global-theme', gt);
        } else {
          htmlEl.removeAttribute('data-ag-global-theme');
        }
        htmlEl.setAttribute('data-ag-theme-sections', Object.entries(sections).filter(([,v]) => v !== false).map(([k]) => k).join(','));
        const computeScheme = () => {
          const hasDark = Boolean(
            (htmlEl && (htmlEl.classList.contains('dark') || htmlEl.classList.contains('theme-dark') || htmlEl.getAttribute('data-theme') === 'dark')) ||
            (bodyEl && (bodyEl.classList.contains('dark') || bodyEl.classList.contains('theme-dark') || bodyEl.getAttribute('data-theme') === 'dark'))
          );
          const hasLight = Boolean(
            (htmlEl && (htmlEl.classList.contains('light') || htmlEl.classList.contains('theme-light') || htmlEl.getAttribute('data-theme') === 'light')) ||
            (bodyEl && (bodyEl.classList.contains('light') || bodyEl.classList.contains('theme-light') || bodyEl.getAttribute('data-theme') === 'light'))
          );
          if (hasDark) return 'dark';
          if (hasLight) return 'light';
          if (bodyEl) {
            const bg = getComputedStyle(bodyEl).backgroundColor || '';
            const m = bg.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)/);
            if (m) {
              const lum = 0.299 * (+m[1]) + 0.587 * (+m[2]) + 0.114 * (+m[3]);
              return lum > 150 ? 'light' : 'dark';
            }
          }
          return 'dark';
        };
        const schemeVal = computeScheme();
        if (htmlEl.getAttribute('data-ag-color-scheme') !== schemeVal) {
          htmlEl.setAttribute('data-ag-color-scheme', schemeVal);
        }
        const appShell = document.querySelector('#root > div') || document.querySelector('body > div');
        if (appShell && !appShell.hasAttribute('data-ag-app-shell')) {
          appShell.setAttribute('data-ag-app-shell', '1');
        }
        let chatHeader = document.querySelector('[data-testid="pane-title-bar"]');
        if (chatHeader && chatHeader.closest('[role="navigation"][aria-label="Sidebar"]')) chatHeader = null;
        if (!chatHeader) {
          const candHeader = document.querySelector('[data-testid="conversation-view"] div[class*="@container/titlebar"]')
            || document.querySelector('[data-testid="conversation-view"] > div:first-child');
          if (candHeader) {
            const hr = candHeader.getBoundingClientRect();
            if (hr.height >= 24 && hr.height <= 64) chatHeader = candHeader;
          }
        }
        if (chatHeader && !chatHeader.hasAttribute('data-ag-chat-header')) {
          chatHeader.setAttribute('data-ag-chat-header', '1');
        }
        const leftHeader = document.querySelector('header[class*="titlebar"], [class*="browser-bar"]');
        if (leftHeader && !leftHeader.hasAttribute('data-ag-left-header')) {
          leftHeader.setAttribute('data-ag-left-header', '1');
        }
        if (!window.__AGY_GLOBAL_THEME_OBS__ && typeof MutationObserver !== 'undefined') {
          window.__AGY_GLOBAL_THEME_OBS__ = new MutationObserver(() => {
            try {
              const s = computeScheme();
              if (htmlEl.getAttribute('data-ag-color-scheme') !== s) {
                htmlEl.setAttribute('data-ag-color-scheme', s);
              }
            } catch (_) {}
          });
          window.__AGY_GLOBAL_THEME_OBS__.observe(htmlEl, { attributes: true, attributeFilter: ['class', 'data-theme'] });
          if (bodyEl) window.__AGY_GLOBAL_THEME_OBS__.observe(bodyEl, { attributes: true, attributeFilter: ['class', 'data-theme'] });
        }
      } catch (_) {}
    })();
  `;
}
