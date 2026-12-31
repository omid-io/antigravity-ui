function generateStableChatContentVars(isDark) {
  if (!isDark) {
    return `
      --code-card-bg: #fcfdff;
      --code-card-border: rgba(203, 213, 225, 0.85);
      --code-card-border-hover: rgba(59, 130, 246, 0.45);
      --code-card-radius: 14px;
      --code-card-shadow: 0 4px 16px -2px rgba(15, 23, 42, 0.06), 0 1px 3px rgba(15, 23, 42, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.9);
      --code-header-bg: linear-gradient(180deg, #f8fafc 0%, #eef2f7 100%);
      --code-header-border: #e2e8f0;
      --code-header-color: #475569;
      --code-lang-color: #2563eb;
      --code-lang-bg: rgba(37, 99, 235, 0.09);
      --code-lang-border: rgba(37, 99, 235, 0.22);
      --code-btn-color: #64748b;
      --code-btn-hover-color: #0f172a;
      --code-btn-hover-bg: rgba(15, 23, 42, 0.06);
      --table-bg: #ffffff;
      --table-border: rgba(203, 213, 225, 0.85);
      --table-radius: 14px;
      --table-shadow: 0 4px 16px -2px rgba(15, 23, 42, 0.06), 0 1px 3px rgba(15, 23, 42, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.9);
      --table-th-bg: linear-gradient(180deg, #f8fafc 0%, #eef2f7 100%);
      --table-th-color: #1e293b;
      --table-th-border: #cbd5e1;
      --table-tr-even-bg: rgba(248, 250, 252, 0.78);
      --table-tr-hover-bg: rgba(239, 246, 255, 0.85);
      --table-td-color: #1e293b;
      --table-td-border: #e2e8f0;
    `;
  }
  return `
    --code-card-bg: #0d131f;
    --code-card-border: rgba(148, 163, 184, 0.16);
    --code-card-border-hover: rgba(96, 165, 250, 0.35);
    --code-card-radius: 14px;
    --code-card-shadow: 0 8px 24px -4px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.06);
    --code-header-bg: linear-gradient(180deg, #182234 0%, #121a28 100%);
    --code-header-border: rgba(148, 163, 184, 0.12);
    --code-header-color: #94a3b8;
    --code-lang-color: #60a5fa;
    --code-lang-bg: rgba(59, 130, 246, 0.15);
    --code-lang-border: rgba(59, 130, 246, 0.28);
    --code-btn-color: #94a3b8;
    --code-btn-hover-color: #f8fafc;
    --code-btn-hover-bg: rgba(255, 255, 255, 0.08);
    --table-bg: #0f1623;
    --table-border: rgba(148, 163, 184, 0.16);
    --table-radius: 14px;
    --table-shadow: 0 8px 24px -4px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.06);
    --table-th-bg: linear-gradient(180deg, #1a2436 0%, #141c2b 100%);
    --table-th-color: #f1f5f9;
    --table-th-border: rgba(148, 163, 184, 0.16);
    --table-tr-even-bg: rgba(255, 255, 255, 0.025);
    --table-tr-hover-bg: rgba(59, 130, 246, 0.12);
    --table-td-color: #cbd5e1;
    --table-td-border: rgba(148, 163, 184, 0.08);
  `;
}

function generatePresetComponentVars(preset, isDark) {

  const p = (preset || 'none').toLowerCase();

  const globalVars = getGlobalThemePresetVars(p, isDark);
  if (globalVars) return globalVars;



  if (p === 'clay') {

    if (!isDark) {

      return `

        --code-card-bg: #f8fafc;

        --code-card-border: rgba(210, 224, 240, 0.9);

        --code-card-border-hover: rgba(147, 197, 253, 0.8);

        --code-card-radius: 16px;

        --code-card-shadow: 0 8px 20px rgba(166, 180, 200, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.95);

        --code-header-bg: linear-gradient(180deg, #f0f6ff 0%, #e2ecfa 100%);

        --code-header-border: rgba(210, 224, 240, 0.9);

        --code-header-color: #2d3b55;

        --code-lang-color: #2d3b55;

        --code-lang-bg: #ffffff;

        --code-lang-border: rgba(210, 224, 240, 0.9);

        --code-btn-color: #2d3b55;

        --code-btn-hover-color: #1d4ed8;

        --code-btn-hover-bg: #ffffff;

        --review-bar-bg: linear-gradient(180deg, #f0f6ff 0%, #e2ecfa 100%);

        --review-bar-border: rgba(210, 224, 240, 0.9);

        --review-bar-shadow: 0 8px 20px rgba(166, 180, 200, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.95);

        --review-btn-bg: #3b82f6;

        --review-btn-color: #ffffff;

        --review-btn-border: #2563eb;

        --review-btn-shadow: 0 4px 10px rgba(59, 130, 246, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.4);

        --review-btn-hover-bg: #2563eb;

        --review-btn-hover-color: #ffffff;

        --review-btn-hover-border: #1d4ed8;

        --diff-list-bg: #ffffff;

        --table-bg: #ffffff;

        --table-border: rgba(210, 224, 240, 0.9);

        --table-radius: 14px;

        --table-shadow: 0 8px 20px rgba(166, 180, 200, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.95);

        --table-th-bg: linear-gradient(180deg, #f0f6ff 0%, #e2ecfa 100%);

        --table-th-color: #1e293b;

        --table-th-border: rgba(210, 224, 240, 0.9);

        --table-tr-even-bg: rgba(240, 246, 255, 0.5);

        --table-tr-hover-bg: rgba(226, 238, 255, 0.7);

        --table-td-color: #1e293b;

        --table-td-border: rgba(230, 238, 248, 0.8);

        --artifact-card-bg: linear-gradient(180deg, #f8fafc 0%, #f0f6ff 100%);

        --artifact-card-border: rgba(210, 224, 240, 0.9);

        --artifact-card-border-hover: rgba(147, 197, 253, 0.9);

        --artifact-card-radius: 16px;

        --artifact-card-shadow: 0 8px 20px rgba(166, 180, 200, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.95);

        --artifact-title-color: #0f172a;

        --artifact-summary-color: #475569;

        --titlebar-bg: #eaf0f8;

        --titlebar-border: rgba(210, 224, 240, 0.6);

        --titlebar-shadow: 0 2px 6px rgba(166, 180, 200, 0.15);

        --backdrop-blur: none;

        --sb-bg: #f8fafc;

        --sb-header-bg: #f8fafc;

        --sb-border: rgba(210, 224, 240, 0.85);

        --sb-radius: 18px;

        --sb-shadow: 8px 12px 28px rgba(166, 180, 200, 0.32), inset -4px -4px 8px rgba(210, 224, 240, 0.6), inset 4px 4px 8px rgba(255, 255, 255, 0.95);

        --sb-backdrop-blur: none;

        --sb-item-active-bg: linear-gradient(180deg, #f0f6ff 0%, #e2ecfa 100%);

        --sb-item-active-color: #1d4ed8;

        --sb-item-active-border: rgba(147, 197, 253, 0.7);

        --sb-btn-new-bg: #3b82f6;

        --sb-btn-new-color: #ffffff;

        --sb-btn-new-border: #2563eb;

        --sb-btn-new-shadow: 0 4px 12px rgba(59, 130, 246, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.4);

        --sb-footer-bg: #f0f6ff;

      `;

    } else {

      return `

        --code-card-bg: linear-gradient(180deg, #182234 0%, #141b29 100%);

        --code-card-border: rgba(255, 255, 255, 0.08);

        --code-card-border-hover: rgba(147, 197, 253, 0.35);

        --code-card-radius: 16px;

        --code-card-shadow: 0 10px 24px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08);

        --code-header-bg: #1c273a;

        --code-header-border: rgba(255, 255, 255, 0.08);

        --code-header-color: #94a3b8;

        --code-lang-color: #93c5fd;

        --code-lang-bg: #1e2a40;

        --code-lang-border: rgba(255, 255, 255, 0.08);

        --code-btn-color: #cbd5e1;

        --code-btn-hover-color: #60a5fa;

        --code-btn-hover-bg: #263550;

        --review-bar-bg: linear-gradient(180deg, #182234 0%, #141b29 100%);

        --review-bar-border: rgba(255, 255, 255, 0.08);

        --review-bar-shadow: 0 10px 24px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08);

        --review-btn-bg: #2563eb;

        --review-btn-color: #ffffff;

        --review-btn-border: rgba(147, 197, 253, 0.3);

        --review-btn-shadow: 0 4px 12px rgba(37, 99, 235, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2);

        --review-btn-hover-bg: #1d4ed8;

        --review-btn-hover-color: #ffffff;

        --review-btn-hover-border: rgba(147, 197, 253, 0.5);

        --diff-list-bg: #141b29;

        --table-bg: #101622;

        --table-border: rgba(255, 255, 255, 0.08);

        --table-radius: 14px;

        --table-shadow: 0 10px 24px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.06);

        --table-th-bg: #182234;

        --table-th-color: #e2e8f0;

        --table-th-border: rgba(255, 255, 255, 0.08);

        --table-tr-even-bg: rgba(255, 255, 255, 0.02);

        --table-tr-hover-bg: rgba(59, 130, 246, 0.12);

        --table-td-color: #cbd5e1;

        --table-td-border: rgba(255, 255, 255, 0.06);

        --artifact-card-bg: linear-gradient(180deg, #182234 0%, #141b29 100%);

        --artifact-card-border: rgba(255, 255, 255, 0.08);

        --artifact-card-border-hover: rgba(147, 197, 253, 0.35);

        --artifact-card-radius: 16px;

        --artifact-card-shadow: 0 10px 24px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.06);

        --artifact-title-color: #f1f5f9;

        --artifact-summary-color: #94a3b8;

        --titlebar-bg: #141b29;

        --titlebar-border: rgba(255, 255, 255, 0.06);

        --titlebar-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);

        --backdrop-blur: none;

        --sb-bg: linear-gradient(180deg, #182234 0%, #141b29 100%);

        --sb-header-bg: #161e2d;

        --sb-border: rgba(255, 255, 255, 0.08);

        --sb-radius: 18px;

        --sb-shadow: 10px 16px 36px rgba(0, 0, 0, 0.6), inset -4px -4px 8px rgba(10, 15, 25, 0.7), inset 4px 4px 8px rgba(255, 255, 255, 0.06);

        --sb-backdrop-blur: none;

        --sb-item-active-bg: rgba(59, 130, 246, 0.2);

        --sb-item-active-color: #93c5fd;

        --sb-item-active-border: rgba(147, 197, 253, 0.3);

        --sb-btn-new-bg: #2563eb;

        --sb-btn-new-color: #ffffff;

        --sb-btn-new-border: rgba(147, 197, 253, 0.3);

        --sb-btn-new-shadow: 0 4px 14px rgba(37, 99, 235, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2);

        --sb-footer-bg: #1c273a;

      `;

    }

  }



  if (p === '3d') {

    if (!isDark) {

      return `

        --code-card-bg: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);

        --code-card-border: #94a3b8;

        --code-card-border-hover: #64748b;

        --code-card-radius: 14px;

        --code-card-shadow: 0 6px 0 #94a3b8, 0 14px 26px rgba(15, 23, 42, 0.16), inset 0 1.5px 0 #ffffff;

        --code-header-bg: linear-gradient(180deg, #f8fafc 0%, #e2ecfa 100%);

        --code-header-border: #cbd5e1;

        --code-lang-color: #0f172a;

        --code-lang-bg: #ffffff;

        --code-lang-border: #94a3b8;

        --code-btn-color: #1e293b;

        --code-btn-hover-color: #0f172a;

        --code-btn-hover-bg: #ffffff;

        --review-bar-bg: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);

        --review-bar-border: #94a3b8;

        --review-bar-border-hover: #64748b;

        --review-card-radius: 14px;

        --review-bar-shadow: 0 6px 0 #94a3b8, 0 14px 24px rgba(15, 23, 42, 0.14), inset 0 1.5px 0 #ffffff;

        --review-btn-bg: linear-gradient(180deg, #3b82f6 0%, #1d4ed8 100%);

        --review-btn-color: #ffffff;

        --review-btn-border: #1e40af;

        --review-btn-shadow: 0 3px 0 #1e3a8a, 0 6px 12px rgba(29, 78, 216, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.4);

        --review-btn-hover-bg: linear-gradient(180deg, #2563eb 0%, #1e40af 100%);

        --review-btn-hover-color: #ffffff;

        --review-btn-hover-border: #172554;

        --diff-list-bg: #ffffff;

        --table-bg: #ffffff;

        --table-border: #94a3b8;

        --table-radius: 12px;

        --table-shadow: 0 6px 0 #94a3b8, 0 16px 28px rgba(15, 23, 42, 0.14), inset 0 1.5px 0 #ffffff;

        --table-th-bg: linear-gradient(180deg, #f8fafc 0%, #e2ecfa 100%);

        --table-th-color: #0f172a;

        --table-th-border: #cbd5e1;

        --table-tr-even-bg: #f8fafc;

        --table-tr-hover-bg: #e2e8f0;

        --table-td-color: #0f172a;

        --table-td-border: #e2e8f0;

        --artifact-card-bg: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);

        --artifact-card-border: #94a3b8;

        --artifact-card-border-hover: #64748b;

        --artifact-card-radius: 14px;

        --artifact-card-shadow: 0 6px 0 #94a3b8, 0 14px 26px rgba(15, 23, 42, 0.14), inset 0 1.5px 0 #ffffff;

        --artifact-title-color: #0f172a;

        --artifact-summary-color: #334155;

        --titlebar-bg: #ffffff;

        --titlebar-border: #cbd5e1;

        --titlebar-shadow: 0 3px 0 #cbd5e1, 0 6px 12px rgba(0, 0, 0, 0.04);

        --backdrop-blur: none;

        --sb-bg: #ffffff;

        --sb-header-bg: #ffffff;

        --sb-border: #94a3b8;

        --sb-radius: 16px;

        --sb-shadow: 4px 4px 0 #94a3b8, 6px 10px 20px rgba(15, 23, 42, 0.12), inset 0 1.5px 0 #ffffff;

        --sb-backdrop-blur: none;

        --sb-item-active-bg: #f1f5f9;

        --sb-item-active-color: #0f172a;

        --sb-item-active-border: #94a3b8;

        --sb-btn-new-bg: linear-gradient(180deg, #3b82f6 0%, #1d4ed8 100%);

        --sb-btn-new-color: #ffffff;

        --sb-btn-new-border: #1e40af;

        --sb-btn-new-shadow: 0 3px 0 #1e3a8a, 0 6px 12px rgba(29, 78, 216, 0.3);

        --sb-footer-bg: #ffffff;

      `;

    } else {

      return `

        --code-card-bg: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);

        --code-card-border: #334155;

        --code-card-border-hover: #475569;

        --code-card-radius: 14px;

        --code-card-shadow: 0 6px 0 #020617, 0 18px 32px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.15);

        --code-header-bg: linear-gradient(180deg, #334155 0%, #1e293b 100%);

        --code-header-border: #475569;

        --code-lang-color: #f1f5f9;

        --code-lang-bg: #0f172a;

        --code-lang-border: #334155;

        --code-btn-color: #cbd5e1;

        --code-btn-hover-color: #ffffff;

        --code-btn-hover-bg: #334155;

        --review-bar-bg: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);

        --review-bar-border: #334155;

        --review-card-border-hover: #475569;

        --review-card-radius: 14px;

        --review-bar-shadow: 0 6px 0 #020617, 0 18px 32px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.15);

        --review-btn-bg: linear-gradient(180deg, #3b82f6 0%, #1d4ed8 100%);

        --review-btn-color: #ffffff;

        --review-btn-border: #1e40af;

        --review-btn-shadow: 0 3px 0 #020617, 0 6px 14px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.3);

        --review-btn-hover-bg: linear-gradient(180deg, #2563eb 0%, #1e40af 100%);

        --review-btn-hover-color: #ffffff;

        --review-btn-hover-border: #172554;

        --diff-list-bg: #0f172a;

        --table-bg: #0f172a;

        --table-border: #334155;

        --table-radius: 12px;

        --table-shadow: 0 6px 0 #020617, 0 18px 32px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.12);

        --table-th-bg: linear-gradient(180deg, #334155 0%, #1e293b 100%);

        --table-th-color: #f8fafc;

        --table-th-border: #475569;

        --table-tr-even-bg: rgba(255, 255, 255, 0.02);

        --table-tr-hover-bg: rgba(255, 255, 255, 0.06);

        --table-td-color: #e2e8f0;

        --table-td-border: rgba(255, 255, 255, 0.08);

        --artifact-card-bg: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);

        --artifact-card-border: #334155;

        --artifact-card-border-hover: #475569;

        --artifact-card-radius: 14px;

        --artifact-card-shadow: 0 6px 0 #020617, 0 18px 32px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.15);

        --artifact-title-color: #f1f5f9;

        --artifact-summary-color: #94a3b8;

        --titlebar-bg: #0f172a;

        --titlebar-border: #1e293b;

        --titlebar-shadow: 0 3px 0 #020617, 0 8px 16px rgba(0, 0, 0, 0.4);

        --backdrop-blur: none;

        --sb-bg: #0f172a;

        --sb-header-bg: #0f172a;

        --sb-border: #334155;

        --sb-radius: 16px;

        --sb-shadow: 4px 4px 0 #020617, 8px 16px 30px rgba(0, 0, 0, 0.75), inset 0 1px 0 rgba(255, 255, 255, 0.12);

        --sb-backdrop-blur: none;

        --sb-item-active-bg: #1e293b;

        --sb-item-active-color: #f8fafc;

        --sb-item-active-border: #475569;

        --sb-btn-new-bg: linear-gradient(180deg, #3b82f6 0%, #1d4ed8 100%);

        --sb-btn-new-color: #ffffff;

        --sb-btn-new-border: #1e40af;

        --sb-btn-new-shadow: 0 3px 0 #020617, 0 6px 14px rgba(0, 0, 0, 0.5);

        --sb-footer-bg: #1e293b;

      `;

    }

  }



  if (p === 'glow') {

    if (!isDark) {

      return `

        --code-card-bg: #ffffff;

        --code-card-border: rgba(56, 189, 248, 0.6);

        --code-card-border-hover: rgba(56, 189, 248, 0.9);

        --code-card-radius: 14px;

        --code-card-shadow: 0 0 20px rgba(56, 189, 248, 0.2), 0 4px 12px rgba(14, 165, 233, 0.1);

        --code-header-bg: linear-gradient(90deg, rgba(14, 165, 233, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%);

        --code-header-border: rgba(56, 189, 248, 0.3);

        --code-lang-color: #0284c7;

        --code-lang-bg: rgba(56, 189, 248, 0.12);

        --code-lang-border: rgba(56, 189, 248, 0.3);

        --code-btn-color: #0284c7;

        --code-btn-hover-color: #7c3aed;

        --code-btn-hover-bg: rgba(56, 189, 248, 0.12);

        --review-card-bg: #ffffff;

        --review-card-border: rgba(56, 189, 248, 0.6);

        --review-card-border-hover: rgba(56, 189, 248, 0.9);

        --review-card-radius: 14px;

        --review-card-shadow: 0 0 20px rgba(56, 189, 248, 0.2);

        --review-btn-bg: linear-gradient(135deg, #0284c7 0%, #8b5cf6 100%);

        --review-btn-color: #ffffff;

        --review-btn-border: transparent;

        --review-btn-shadow: 0 0 14px rgba(56, 189, 248, 0.5);

        --review-btn-hover-bg: linear-gradient(135deg, #0369a1 0%, #7c3aed 100%);

        --review-btn-hover-color: #ffffff;

        --review-btn-hover-border: transparent;

        --diff-list-bg: #ffffff;

        --table-bg: #ffffff;

        --table-border: rgba(56, 189, 248, 0.4);

        --table-radius: 12px;

        --table-shadow: 0 0 20px rgba(56, 189, 248, 0.15);

        --table-th-bg: linear-gradient(90deg, rgba(14, 165, 233, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%);

        --table-th-color: #0284c7;

        --table-th-border: rgba(56, 189, 248, 0.3);

        --table-tr-even-bg: rgba(56, 189, 248, 0.03);

        --table-tr-hover-bg: rgba(56, 189, 248, 0.08);

        --table-td-color: #0f172a;

        --table-td-border: rgba(56, 189, 248, 0.15);

        --artifact-card-bg: #ffffff;

        --artifact-card-border: rgba(56, 189, 248, 0.45);

        --artifact-card-border-hover: rgba(56, 189, 248, 0.8);

        --artifact-card-radius: 14px;

        --artifact-card-shadow: 0 0 18px rgba(14, 165, 233, 0.18);

        --artifact-title-color: #0284c7;

        --artifact-summary-color: #334155;

        --titlebar-bg: #ffffff;

        --titlebar-border: rgba(99, 102, 241, 0.1);

        --titlebar-shadow: 0 2px 10px rgba(99, 102, 241, 0.05);

        --backdrop-blur: none;

        --sb-bg: #ffffff;

        --sb-header-bg: #ffffff;

        --sb-border: rgba(56, 189, 248, 0.55);

        --sb-radius: 16px;

        --sb-shadow: 0 0 24px rgba(56, 189, 248, 0.22), 4px 8px 24px rgba(14, 165, 233, 0.1);

        --sb-backdrop-blur: none;

        --sb-item-active-bg: rgba(56, 189, 248, 0.12);

        --sb-item-active-color: #0284c7;

        --sb-item-active-border: rgba(56, 189, 248, 0.45);

        --sb-btn-new-bg: linear-gradient(135deg, #0284c7 0%, #8b5cf6 100%);

        --sb-btn-new-color: #ffffff;

        --sb-btn-new-border: transparent;

        --sb-btn-new-shadow: 0 0 16px rgba(56, 189, 248, 0.5);

        --sb-footer-bg: rgba(56, 189, 248, 0.08);

      `;

    } else {

      return `

        --code-card-bg: rgba(10, 15, 26, 0.95);

        --code-card-border: rgba(56, 189, 248, 0.5);

        --code-card-border-hover: rgba(56, 189, 248, 0.8);

        --code-card-radius: 14px;

        --code-card-shadow: 0 0 24px rgba(56, 189, 248, 0.25), inset 0 1px 0 rgba(56, 189, 248, 0.25);

        --code-header-bg: linear-gradient(90deg, rgba(14, 165, 233, 0.15) 0%, rgba(139, 92, 246, 0.15) 100%);

        --code-header-border: rgba(56, 189, 248, 0.3);

        --code-lang-color: #38bdf8;

        --code-lang-bg: rgba(56, 189, 248, 0.15);

        --code-lang-border: rgba(56, 189, 248, 0.35);

        --code-btn-color: #38bdf8;

        --code-btn-hover-color: #a78bfa;

        --code-btn-hover-bg: rgba(56, 189, 248, 0.18);

        --review-card-bg: rgba(10, 15, 26, 0.95);

        --review-card-border: rgba(56, 189, 248, 0.5);

        --review-card-border-hover: rgba(56, 189, 248, 0.8);

        --review-card-radius: 14px;

        --review-card-shadow: 0 0 22px rgba(56, 189, 248, 0.22);

        --review-btn-bg: linear-gradient(135deg, #0284c7 0%, #8b5cf6 100%);

        --review-btn-color: #ffffff;

        --review-btn-border: transparent;

        --review-btn-shadow: 0 0 16px rgba(56, 189, 248, 0.55);

        --review-btn-hover-bg: linear-gradient(135deg, #0369a1 0%, #7c3aed 100%);

        --review-btn-hover-color: #ffffff;

        --review-btn-hover-border: transparent;

        --diff-list-bg: rgba(10, 15, 26, 0.95);

        --table-bg: rgba(10, 15, 26, 0.95);

        --table-border: rgba(56, 189, 248, 0.4);

        --table-radius: 12px;

        --table-shadow: 0 0 22px rgba(56, 189, 248, 0.2);

        --table-th-bg: linear-gradient(90deg, rgba(14, 165, 233, 0.18) 0%, rgba(139, 92, 246, 0.18) 100%);

        --table-th-color: #38bdf8;

        --table-th-border: rgba(56, 189, 248, 0.3);

        --table-tr-even-bg: rgba(56, 189, 248, 0.04);

        --table-tr-hover-bg: rgba(56, 189, 248, 0.1);

        --table-td-color: #e2e8f0;

        --table-td-border: rgba(56, 189, 248, 0.18);

        --artifact-card-bg: rgba(10, 15, 26, 0.95);

        --artifact-card-border: rgba(56, 189, 248, 0.4);

        --artifact-card-border-hover: rgba(56, 189, 248, 0.7);

        --artifact-card-radius: 14px;

        --artifact-card-shadow: 0 0 20px rgba(56, 189, 248, 0.2);

        --artifact-title-color: #38bdf8;

        --artifact-summary-color: #cbd5e1;

        --titlebar-bg: #090d16;

        --titlebar-border: rgba(99, 102, 241, 0.15);

        --titlebar-shadow: 0 2px 12px rgba(99, 102, 241, 0.12);

        --backdrop-blur: none;

        --sb-bg: rgba(10, 15, 26, 0.92);

        --sb-header-bg: #0b101c;

        --sb-border: rgba(56, 189, 248, 0.45);

        --sb-radius: 16px;

        --sb-shadow: 0 0 28px rgba(56, 189, 248, 0.22), 6px 12px 32px rgba(0, 0, 0, 0.5);

        --sb-backdrop-blur: none;

        --sb-item-active-bg: rgba(56, 189, 248, 0.18);

        --sb-item-active-color: #38bdf8;

        --sb-item-active-border: rgba(56, 189, 248, 0.4);

        --sb-btn-new-bg: linear-gradient(135deg, #0284c7 0%, #8b5cf6 100%);

        --sb-btn-new-color: #ffffff;

        --sb-btn-new-border: transparent;

        --sb-btn-new-shadow: 0 0 18px rgba(56, 189, 248, 0.55);

        --sb-footer-bg: rgba(10, 15, 26, 0.95);

      `;

    }

  }



  if (p === 'soft') {

    if (!isDark) {

      return `

        --code-card-bg: rgba(255, 255, 255, 0.88);

        --code-card-border: rgba(226, 232, 240, 0.85);

        --code-card-border-hover: rgba(186, 215, 248, 1);

        --code-card-radius: 16px;

        --code-card-shadow: 0 8px 24px -4px rgba(67, 105, 169, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.95);

        --code-header-bg: rgba(248, 250, 252, 0.88);

        --code-header-border: rgba(226, 232, 240, 0.7);

        --code-header-color: #475569;

        --code-lang-color: #3b82f6;

        --code-lang-bg: rgba(59, 130, 246, 0.08);

        --code-lang-border: rgba(59, 130, 246, 0.2);

        --code-btn-color: #64748b;

        --code-btn-hover-color: #1e293b;

        --code-btn-hover-bg: rgba(0, 0, 0, 0.04);

        --review-bar-bg: rgba(255, 255, 255, 0.88);

        --review-bar-border: rgba(226, 232, 240, 0.85);

        --review-bar-shadow: 0 8px 24px -4px rgba(67, 105, 169, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.95);

        --review-btn-bg: rgba(255, 255, 255, 0.95);

        --review-btn-color: #1e293b;

        --review-btn-border: rgba(226, 232, 240, 0.95);

        --review-btn-shadow: 0 2px 8px rgba(0, 0, 0, 0.05), inset 0 1px 0 rgba(255, 255, 255, 1);

        --review-btn-hover-bg: #3b82f6;

        --review-btn-hover-color: #ffffff;

        --review-btn-hover-border: #2563eb;

        --diff-list-bg: rgba(255, 255, 255, 0.95);

        --table-bg: rgba(255, 255, 255, 0.92);

        --table-border: rgba(226, 232, 240, 0.85);

        --table-radius: 12px;

        --table-shadow: 0 6px 20px -2px rgba(67, 105, 169, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.95);

        --table-th-bg: linear-gradient(180deg, rgba(248, 250, 252, 0.95) 0%, rgba(241, 245, 249, 0.85) 100%);

        --table-th-color: #334155;

        --table-th-border: rgba(226, 232, 240, 0.9);

        --table-tr-even-bg: rgba(248, 250, 252, 0.5);

        --table-tr-hover-bg: rgba(239, 246, 255, 0.7);

        --table-td-color: #1e293b;

        --table-td-border: rgba(241, 245, 249, 1);

        --artifact-card-bg: linear-gradient(135deg, rgba(255, 255, 255, 0.96) 0%, rgba(248, 250, 252, 0.92) 100%);

        --artifact-card-border: rgba(226, 232, 240, 0.95);

        --artifact-card-border-hover: rgba(186, 215, 248, 1);

        --artifact-card-radius: 14px;

        --artifact-card-shadow: 0 8px 24px -4px rgba(67, 105, 169, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.95);

        --artifact-title-color: #0f172a;

        --artifact-summary-color: #475569;

        --titlebar-bg: #ffffff;

        --titlebar-border: rgba(0, 0, 0, 0.04);

        --titlebar-shadow: 0 2px 8px rgba(0, 0, 0, 0.02), 0 1px 2px rgba(0, 0, 0, 0.01);

        --backdrop-blur: blur(12px);

        --sb-bg: rgba(255, 255, 255, 0.82);

        --sb-header-bg: rgba(255, 255, 255, 0.94);

        --sb-border: rgba(226, 232, 240, 0.85);

        --sb-radius: 16px;

        --sb-shadow: 4px 6px 24px -2px rgba(67, 105, 169, 0.12), 0 2px 8px rgba(0, 0, 0, 0.04), inset 0 1px 1px rgba(255, 255, 255, 0.95);

        --sb-backdrop-blur: blur(16px);

        --sb-item-active-bg: rgba(59, 130, 246, 0.1);

        --sb-item-active-color: #1d4ed8;

        --sb-item-active-border: rgba(59, 130, 246, 0.25);

        --sb-btn-new-bg: #2563eb;

        --sb-btn-new-color: #ffffff;

        --sb-btn-new-border: #1d4ed8;

        --sb-btn-new-shadow: 0 4px 12px rgba(37, 99, 235, 0.25);

        --sb-footer-bg: rgba(255, 255, 255, 0.65);

      `;

    } else {

      return `

        --code-card-bg: rgba(18, 24, 38, 0.85);

        --code-card-border: rgba(255, 255, 255, 0.1);

        --code-card-border-hover: rgba(147, 197, 253, 0.3);

        --code-card-radius: 16px;

        --code-card-shadow: 0 10px 30px -4px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08);

        --code-header-bg: rgba(24, 32, 47, 0.85);

        --code-header-border: rgba(255, 255, 255, 0.08);

        --code-header-color: #94a3b8;

        --code-lang-color: #60a5fa;

        --code-lang-bg: rgba(59, 130, 246, 0.15);

        --code-lang-border: rgba(59, 130, 246, 0.25);

        --code-btn-color: #94a3b8;

        --code-btn-hover-color: #f8fafc;

        --code-btn-hover-bg: rgba(255, 255, 255, 0.06);

        --review-bar-bg: rgba(18, 24, 38, 0.85);

        --review-bar-border: rgba(255, 255, 255, 0.1);

        --review-bar-shadow: 0 10px 30px -4px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08);

        --review-btn-bg: rgba(30, 41, 59, 0.95);

        --review-btn-color: #f8fafc;

        --review-btn-border: rgba(255, 255, 255, 0.12);

        --review-btn-shadow: 0 2px 8px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1);

        --review-btn-hover-bg: #2563eb;

        --review-btn-hover-color: #ffffff;

        --review-btn-hover-border: #3b82f6;

        --diff-list-bg: rgba(18, 24, 38, 0.85);

        --table-bg: rgba(18, 24, 38, 0.85);

        --table-border: rgba(255, 255, 255, 0.1);

        --table-radius: 12px;

        --table-shadow: 0 8px 26px -2px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.08);

        --table-th-bg: rgba(24, 32, 47, 0.9);

        --table-th-color: #cbd5e1;

        --table-th-border: rgba(255, 255, 255, 0.08);

        --table-tr-even-bg: rgba(255, 255, 255, 0.02);

        --table-tr-hover-bg: rgba(59, 130, 246, 0.1);

        --table-td-color: #cbd5e1;

        --table-td-border: rgba(255, 255, 255, 0.06);

        --artifact-card-bg: linear-gradient(135deg, rgba(20, 26, 40, 0.96) 0%, rgba(15, 20, 32, 0.92) 100%);

        --artifact-card-border: rgba(255, 255, 255, 0.1);

        --artifact-card-border-hover: rgba(147, 197, 253, 0.3);

        --artifact-card-radius: 14px;

        --artifact-card-shadow: 0 10px 30px -4px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08);

        --artifact-title-color: #f1f5f9;

        --artifact-summary-color: #94a3b8;

        --titlebar-bg: #12141a;

        --titlebar-border: rgba(255, 255, 255, 0.05);

        --titlebar-shadow: 0 2px 12px rgba(0, 0, 0, 0.2);

        --backdrop-blur: blur(14px);

        --sb-bg: rgba(15, 23, 42, 0.75);

        --sb-header-bg: rgba(15, 23, 42, 0.92);

        --sb-border: rgba(255, 255, 255, 0.08);

        --sb-radius: 16px;

        --sb-shadow: 6px 12px 32px -4px rgba(0, 0, 0, 0.6), inset 0 1px 1px rgba(255, 255, 255, 0.1);

        --sb-backdrop-blur: blur(16px);

        --sb-item-active-bg: rgba(59, 130, 246, 0.2);

        --sb-item-active-color: #93c5fd;

        --sb-item-active-border: rgba(96, 165, 250, 0.35);

        --sb-btn-new-bg: #2563eb;

        --sb-btn-new-color: #ffffff;

        --sb-btn-new-border: rgba(96, 165, 250, 0.3);

        --sb-btn-new-shadow: 0 4px 16px rgba(37, 99, 235, 0.4);

        --sb-footer-bg: rgba(30, 41, 59, 0.65);

      `;

    }

  }



  // Default 'none' (Sleek Linear Minimal)

  if (!isDark) {

    return `

      --code-card-bg: #ffffff;

      --code-card-border: #e2e8f0;

      --code-card-border-hover: #cbd5e1;

      --code-card-radius: 10px;

      --code-card-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);

      --code-header-bg: #f8fafc;

      --code-header-border: #e2e8f0;

      --code-header-color: #475569;

      --code-lang-color: #475569;

      --code-lang-bg: #f1f5f9;

      --code-lang-border: #e2e8f0;

      --code-btn-color: #64748b;

      --code-btn-hover-color: #0f172a;

      --code-btn-hover-bg: #f1f5f9;

      --review-bar-bg: #ffffff;

      --review-bar-border: #e2e8f0;

      --review-bar-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);

      --review-btn-bg: #0f172a;

      --review-btn-color: #ffffff;

      --review-btn-border: #0f172a;

      --review-btn-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);

      --review-btn-hover-bg: #1e293b;

      --review-btn-hover-color: #ffffff;

      --review-btn-hover-border: #1e293b;

      --diff-list-bg: #ffffff;

      --table-bg: #ffffff;

      --table-border: #e2e8f0;

      --table-radius: 8px;

      --table-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);

      --table-th-bg: #f8fafc;

      --table-th-color: #475569;

      --table-th-border: #e2e8f0;

      --table-tr-even-bg: #f8fafc;

      --table-tr-hover-bg: #f1f5f9;

      --table-td-color: #0f172a;

      --table-td-border: #f1f5f9;

      --artifact-card-bg: #ffffff;

      --artifact-card-border: #e2e8f0;

      --artifact-card-border-hover: #cbd5e1;

      --artifact-card-radius: 10px;

      --artifact-card-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);

      --artifact-title-color: #0f172a;

      --artifact-summary-color: #475569;

      --titlebar-bg: #ffffff;

      --titlebar-border: #e2e8f0;

      --titlebar-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);

      --backdrop-blur: none;

      --sb-bg: #ffffff;

      --sb-header-bg: #ffffff;

      --sb-border: #e2e8f0;

      --sb-radius: 14px;

      --sb-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);

      --sb-backdrop-blur: none;

      --sb-item-active-bg: #f1f5f9;

      --sb-item-active-color: #0f172a;

      --sb-item-active-border: #cbd5e1;

      --sb-btn-new-bg: #0f172a;

      --sb-btn-new-color: #ffffff;

      --sb-btn-new-border: #0f172a;

      --sb-btn-new-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);

      --sb-footer-bg: #ffffff;

    `;

  } else {

    return `

      --code-card-bg: #14171f;

      --code-card-border: rgba(255, 255, 255, 0.08);

      --code-card-border-hover: rgba(255, 255, 255, 0.15);

      --code-card-radius: 10px;

      --code-card-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);

      --code-header-bg: #1a1e27;

      --code-header-border: rgba(255, 255, 255, 0.08);

      --code-header-color: #94a3b8;

      --code-lang-color: #cbd5e1;

      --code-lang-bg: #222734;

      --code-lang-border: rgba(255, 255, 255, 0.08);

      --code-btn-color: #94a3b8;

      --code-btn-hover-color: #f1f5f9;

      --code-btn-hover-bg: #222734;

      --review-bar-bg: #14171f;

      --review-bar-border: rgba(255, 255, 255, 0.08);

      --review-bar-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);

      --review-btn-bg: #2563eb;

      --review-btn-color: #ffffff;

      --review-btn-border: #2563eb;

      --review-btn-shadow: 0 1px 2px rgba(0, 0, 0, 0.15);

      --review-btn-hover-bg: #1d4ed8;

      --review-btn-hover-color: #ffffff;

      --review-btn-hover-border: #1d4ed8;

      --diff-list-bg: #14171f;

      --table-bg: #14171f;

      --table-border: rgba(255, 255, 255, 0.08);

      --table-radius: 8px;

      --table-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);

      --table-th-bg: #1a1e27;

      --table-th-color: #cbd5e1;

      --table-th-border: rgba(255, 255, 255, 0.08);

      --table-tr-even-bg: rgba(255, 255, 255, 0.02);

      --table-tr-hover-bg: rgba(255, 255, 255, 0.05);

      --table-td-color: #cbd5e1;

      --table-td-border: rgba(255, 255, 255, 0.05);

      --artifact-card-bg: #14171f;

      --artifact-card-border: rgba(255, 255, 255, 0.1);

      --artifact-card-border-hover: rgba(255, 255, 255, 0.18);

      --artifact-card-radius: 10px;

      --artifact-card-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);

      --artifact-title-color: #f1f5f9;

      --artifact-summary-color: #94a3b8;

      --titlebar-bg: #0e1117;

      --titlebar-border: rgba(255, 255, 255, 0.06);

      --titlebar-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);

      --backdrop-blur: none;

      --sb-bg: #0f172a;

      --sb-header-bg: #0f172a;

      --sb-border: #1e293b;

      --sb-radius: 14px;

      --sb-shadow: 0 4px 14px rgba(0, 0, 0, 0.4);

      --sb-backdrop-blur: none;

      --sb-item-active-bg: #1e293b;

      --sb-item-active-color: #f8fafc;

      --sb-item-active-border: #334155;

      --sb-btn-new-bg: #3b82f6;

      --sb-btn-new-color: #ffffff;

      --sb-btn-new-border: #2563eb;

      --sb-btn-new-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);

      --sb-footer-bg: #1e293b;

    `;

  }

}



import { readFileSync, writeFileSync, existsSync, unlinkSync, mkdirSync } from 'node:fs';

import { dirname, join } from 'node:path';

import { homedir, tmpdir } from 'node:os';

import { fileURLToPath, pathToFileURL } from 'node:url';

import { spawn, spawnSync } from 'node:child_process';

import http from 'node:http';

import { generatePopupBundle as _staticGeneratePopupBundle } from './popup-engine.js';

import { installBootloaderToAsar, inspectBootloaderState, resolveDefaultAsarPath } from './asar-healer.mjs';
import { createCustomFontStore, getCuratedInstalledFonts } from './fonts-manager.mjs';
import {
  getChatToolsCss as _staticGetChatToolsCss,
  getChatToolsRuntimeJs as _staticGetChatToolsRuntimeJs,
} from './chat-tools.mjs';
import {
  normalizeGlobalTheme as _staticNormalizeGlobalTheme,
  normalizeThemeSections as _staticNormalizeThemeSections,
  getGlobalThemesCss as _staticGetGlobalThemesCss,
  getGlobalThemeRuntimeJs as _staticGetGlobalThemeRuntimeJs,
  getGlobalThemePresetVars as _staticGetGlobalThemePresetVars,
  getThemeBubbleStyle as _staticGetThemeBubbleStyle,
  DEFAULT_THEME_SECTIONS,
} from './global-themes.mjs';

let generatePopupBundle = _staticGeneratePopupBundle;
let normalizeGlobalTheme = _staticNormalizeGlobalTheme;
let normalizeThemeSections = _staticNormalizeThemeSections;
let getGlobalThemesCss = _staticGetGlobalThemesCss;
let getGlobalThemeRuntimeJs = _staticGetGlobalThemeRuntimeJs;
let getGlobalThemePresetVars = _staticGetGlobalThemePresetVars;
let getThemeBubbleStyle = _staticGetThemeBubbleStyle;
let getChatToolsCss = _staticGetChatToolsCss;
let getChatToolsRuntimeJs = _staticGetChatToolsRuntimeJs;

async function hotReloadModules() {
  const bust = `?t=${Date.now()}`;
  const reloaded = [];
  try {
    const gt = await import(`./global-themes.mjs${bust}`);
    if (gt.getGlobalThemesCss) {
      normalizeGlobalTheme = gt.normalizeGlobalTheme;
      normalizeThemeSections = gt.normalizeThemeSections;
      getGlobalThemesCss = gt.getGlobalThemesCss;
      getGlobalThemeRuntimeJs = gt.getGlobalThemeRuntimeJs;
      getGlobalThemePresetVars = gt.getGlobalThemePresetVars;
      getThemeBubbleStyle = gt.getThemeBubbleStyle;
      reloaded.push('global-themes.mjs');
    }
  } catch (e) {
    console.warn('[antigravity-ui] hot-reload global-themes.mjs failed:', e?.message || e);
  }
  try {
    const pe = await import(`./popup-engine.js${bust}`);
    if (pe.generatePopupBundle) {
      generatePopupBundle = pe.generatePopupBundle;
      reloaded.push('popup-engine.js');
    }
  } catch (e) {
    console.warn('[antigravity-ui] hot-reload popup-engine.js failed:', e?.message || e);
  }
  try {
    const ct = await import(`./chat-tools.mjs${bust}`);
    if (ct.getChatToolsCss && ct.getChatToolsRuntimeJs) {
      getChatToolsCss = ct.getChatToolsCss;
      getChatToolsRuntimeJs = ct.getChatToolsRuntimeJs;
      reloaded.push('chat-tools.mjs');
    }
  } catch (e) {
    console.warn('[antigravity-ui] hot-reload chat-tools.mjs failed:', e?.message || e);
  }
  return reloaded;
}

let SidecarApp;
let Response;
try {
  ({ SidecarApp, Response } = await import('sidecar_sdk'));
} catch {
  try {
    const sdkFallback = join(homedir(), '.gemini', 'antigravity', 'lib', 'node_modules', 'sidecar_sdk', 'index.mjs');
    if (existsSync(sdkFallback)) {
      ({ SidecarApp, Response } = await import(pathToFileURL(sdkFallback).href));
    }
  } catch (_) {}
}
if (!Response) {
  Response = class {
    constructor(body, opts = {}) {
      this.body = body;
      this.contentType = opts.contentType || 'text/plain';
      this.status = opts.status || 200;
      this.headers = opts.headers;
    }
  };
}



// Immortal Sidecar Process Immunity (Zero-Crash Guarantee)

process.on('uncaughtException', (err) => {

  console.error('[antigravity-ui] Suppressed uncaughtException:', err?.stack || err);

});

process.on('unhandledRejection', (reason) => {

  console.error('[antigravity-ui] Suppressed unhandledRejection:', reason?.message || reason);

});



// Singleton Sidecar Process Guard (Eliminates Zombie Duplicates Permanently)

const isDirectRun = Boolean(process.argv.some(arg => arg && (arg.endsWith('main.mjs') || arg.endsWith('main.js'))));

const SIDECAR_PID_FILE = join(tmpdir(), 'antigravity-ui-sidecar.pid');

if (isDirectRun) {
  try {
    if (existsSync(SIDECAR_PID_FILE)) {
      const oldPid = parseInt(readFileSync(SIDECAR_PID_FILE, 'utf8').trim(), 10);
      if (oldPid && oldPid !== process.pid) {
        try {
          process.kill(oldPid, 0);
          console.log(`[antigravity-ui] Terminating older zombie sidecar instance PID ${oldPid}`);
          process.kill(oldPid, 'SIGKILL');
        } catch (_) {}
      }
    }
    writeFileSync(SIDECAR_PID_FILE, String(process.pid), 'utf8');
  } catch (_) {}

  process.on('exit', () => {
    try {
      if (existsSync(SIDECAR_PID_FILE)) {
        const p = parseInt(readFileSync(SIDECAR_PID_FILE, 'utf8').trim(), 10);
        if (p === process.pid) unlinkSync(SIDECAR_PID_FILE);
      }
    } catch (_) {}
  });
}



const HERE = dirname(fileURLToPath(import.meta.url));
const customFontStore = createCustomFontStore(HERE);
let notifySoundBuf = null;
let notifySoundDataUrl = '';
try {
  const np = join(HERE, 'assets', 'notify.mp3');
  if (existsSync(np)) {
    notifySoundBuf = readFileSync(np);
    notifySoundDataUrl = `data:audio/mpeg;base64,${notifySoundBuf.toString('base64')}`;
  }
} catch (_) {}

const CONFIG_PATH = join(homedir(), '.antigravity-ui.json');

const LEGACY_CONFIG_PATH = join(homedir(), '.antigravity-rtl.json');

const DEVTOOLS_PORT_PATH = join(homedir(), 'AppData', 'Roaming', 'Antigravity', 'DevToolsActivePort');

const ASAR_PATH = resolveDefaultAsarPath();

const FONT_PATH = join(HERE, 'Vazirmatn-Variable.woff2');



let fontBase64 = '';

const bundledFonts = {};

const fontCandidates = [

  { name: 'Vazirmatn', files: [join(HERE, 'Vazirmatn-Variable.woff2'), 'C:/Users/Omid io/.gemini/config/plugins/antigravity-ui/sidecars/studio/Vazirmatn-Variable.woff2', 'E:/programming/antigravity-ui/bin/Vazirmatn-Variable.woff2'] },

  { name: 'Rubik', files: [join(HERE, 'fonts', 'Rubik.woff2'), 'C:/Users/Omid io/.gemini/config/plugins/antigravity-ui/sidecars/studio/fonts/Rubik.woff2'] },

  { name: 'Noto Sans Arabic', files: [join(HERE, 'fonts', 'NotoSansArabic.woff2'), 'C:/Users/Omid io/.gemini/config/plugins/antigravity-ui/sidecars/studio/fonts/NotoSansArabic.woff2'] },

  { name: 'Markazi Text', files: [join(HERE, 'fonts', 'MarkaziText.woff2'), 'C:/Users/Omid io/.gemini/config/plugins/antigravity-ui/sidecars/studio/fonts/MarkaziText.woff2'] },

  { name: 'Inter', files: [join(HERE, 'fonts', 'Inter.woff2'), 'C:/Users/Omid io/.gemini/config/plugins/antigravity-ui/sidecars/studio/fonts/Inter.woff2'] },

  { name: 'Plus Jakarta Sans', files: [join(HERE, 'fonts', 'PlusJakartaSans.woff2'), 'C:/Users/Omid io/.gemini/config/plugins/antigravity-ui/sidecars/studio/fonts/PlusJakartaSans.woff2'] },

  { name: 'JetBrains Mono', files: [join(HERE, 'fonts', 'JetBrainsMono.woff2'), 'C:/Users/Omid io/.gemini/config/plugins/antigravity-ui/sidecars/studio/fonts/JetBrainsMono.woff2'] },

  { name: 'Fira Code', files: [join(HERE, 'fonts', 'FiraCode.woff2'), 'C:/Users/Omid io/.gemini/config/plugins/antigravity-ui/sidecars/studio/fonts/FiraCode.woff2'] }

];



for (const fc of fontCandidates) {

  for (const f of fc.files) {

    try {

      if (existsSync(f)) {

        bundledFonts[fc.name] = readFileSync(f).toString('base64');

        break;

      }

    } catch (_) {}

  }

}

if (bundledFonts['Vazirmatn']) fontBase64 = bundledFonts['Vazirmatn'];



function getDevToolsPort() {

  if (!existsSync(DEVTOOLS_PORT_PATH)) return null;

  try {

    const content = readFileSync(DEVTOOLS_PORT_PATH, 'utf8').trim().split('\n');

    return content[0]?.trim() || null;

  } catch (_) {

    return null;

  }

}



function getShadowCSS(type, borderCol, mode) {

  if (type === 'none') return mode === 'light' ? '0 1px 3px rgba(0, 0, 0, 0.05)' : '0 1px 4px rgba(0, 0, 0, 0.3)';

  if (mode === 'light') {

    switch (type) {

      case 'soft':

        return '0 12px 28px -4px rgba(37, 99, 235, 0.16), 0 4px 12px -2px rgba(15, 23, 42, 0.08), inset 0 1.5px 0 rgba(255, 255, 255, 0.9), inset 0 -1.5px 0 rgba(148, 175, 214, 0.25)';

      case '3d':

      case 'medium':

        return '0 6px 0 #94a3b8, 0 14px 28px -2px rgba(15, 23, 42, 0.2), inset 0 2px 0 #ffffff';

      case 'glow':

        return `0 0 0 1.5px ${borderCol}, 0 0 20px 2px ${borderCol}66, 0 2px 6px ${borderCol}40`;

      case 'clay':

        return '0 16px 32px -4px rgba(70, 95, 140, 0.2), 0 6px 14px -2px rgba(70, 95, 140, 0.1), inset 3.5px 3.5px 6px rgba(255, 255, 255, 0.95), inset -3.5px -3.5px 7px rgba(70, 95, 140, 0.12)';

      default:

        return 'none';

    }

  } else {

    switch (type) {

      case 'soft':

        return '0 -2px 8px rgba(0, 0, 0, 0.18), 0 12px 30px rgba(0, 0, 0, 0.42), 0 3px 8px rgba(0, 0, 0, 0.22), inset 0 1.5px 0 rgba(255, 255, 255, 0.18), inset 0 -1px 0 rgba(0, 0, 0, 0.5)';

      case '3d':

      case 'medium':

        return '0 6px 0 #020617, 0 18px 34px -2px rgba(0, 0, 0, 0.9), inset 0 1.5px 0 rgba(255, 255, 255, 0.18)';

      case 'glow':

        return `0 0 0 1.5px ${borderCol}, 0 0 25px 4px ${borderCol}88, 0 0 50px 10px ${borderCol}44`;

      case 'clay':

        return '0 20px 40px -6px rgba(0, 0, 0, 0.75), 0 8px 16px -2px rgba(0, 0, 0, 0.6), inset 2.5px 2.5px 5px rgba(255, 255, 255, 0.22), inset -3.5px -3.5px 8px rgba(0, 0, 0, 0.75)';

      default:

        return 'none';

    }

  }

}



function generateScriptParts(c) {

  const isRTL = c.isRTL !== false;

  const forceRTL = Boolean(c.forceRTL);

  const lh = c.lh || '1.6';

  const fs = c.fs || '16';

  const faFont = c.faFont ? c.faFont.trim() : '';

  const enFont = c.enFont ? c.enFont.trim() : '';

  const codeFont = c.codeFont ? c.codeFont.trim() : '';

  const globalTheme = normalizeGlobalTheme(c.globalTheme);

  const themeSections = normalizeThemeSections(c.themeSections);

  const isThemeActive = globalTheme !== 'default';

  /* Single Source of Truth: only Themes tab controls theme injection */
  const userMsgEnabled = isThemeActive && themeSections.bubble;

  const inputBoxEnabled = isThemeActive && themeSections.composer;



  const userMsgDark = {

    bg: '#1e2433',

    text: '#f1f5f9',

    border: '#384c6e',

    borderWidth: '1.5',

    borderRadius: '14',

    shadow: isThemeActive ? globalTheme : 'none',

    ...(c.userMsgDark || {})

  };



  const userMsgLight = {

    bg: '#f0f4ff',

    text: '#0f172a',

    border: '#cbd5e1',

    borderWidth: '1.5',

    borderRadius: '14',

    shadow: isThemeActive ? globalTheme : 'none',

    ...(c.userMsgLight || {})

  };



  const lightBubbleOverride = getThemeBubbleStyle(globalTheme, false);

  const darkBubbleOverride = getThemeBubbleStyle(globalTheme, true);



  const isLightClay = globalTheme === 'clay';

  const isDarkClay = globalTheme === 'clay';

  const isLightSoft = globalTheme === 'soft';

  const isDarkSoft = globalTheme === 'soft';

  const isLight3D = false;

  const isDark3D = false;

  const isLightGlow = false;

  const isDarkGlow = false;



  const lightPresetName = isThemeActive ? globalTheme : 'none';

  const darkPresetName = isThemeActive ? globalTheme : 'none';

  const lightComponentVars = (isThemeActive && themeSections.cards ? generatePresetComponentVars(lightPresetName, false) : '') + generateStableChatContentVars(false);

  const darkComponentVars = (isThemeActive && themeSections.cards ? generatePresetComponentVars(darkPresetName, true) : '') + generateStableChatContentVars(true);



  const lightBg = lightBubbleOverride ? lightBubbleOverride.bg :

                  (isLightClay ? 'linear-gradient(145deg, #f0f6ff 0%, #e2ecfa 100%)' :

                  (isLightSoft ? 'linear-gradient(135deg, #eaf1fb 0%, #dfeaf8 100%)' :

                  (isLight3D ? 'linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%)' :

                  (isLightGlow ? '#ffffff' : userMsgLight.bg))));



  const lightText = lightBubbleOverride ? lightBubbleOverride.text :

                    (isLightClay ? '#0f172a' : (isLightSoft ? '#243a59' : (isLight3D ? '#0f172a' : userMsgLight.text)));



  const lightBorder = lightBubbleOverride ? lightBubbleOverride.border :

                      (isLightClay ? 'rgba(255, 255, 255, 0.95)' :

                      (isLightSoft ? '#c2d5ed' :

                      (isLight3D ? '#94a3b8' :

                      (isLightGlow ? 'rgba(56, 189, 248, 0.8)' : userMsgLight.border))));



  const lightBorderWidth = lightBubbleOverride ? lightBubbleOverride.borderWidth : ((isLightClay || isLight3D || isLightGlow) ? '1.5' : (userMsgLight.borderWidth || '1'));

  const lightBorderRadius = lightBubbleOverride ? lightBubbleOverride.borderRadius : ((userMsgLight && userMsgLight.borderRadius) || '14');



  const darkBg = darkBubbleOverride ? darkBubbleOverride.bg :

                 (isDarkClay ? 'linear-gradient(145deg, #1e2638 0%, #141b29 100%)' :

                 (isDarkSoft ? 'linear-gradient(112deg, rgba(30, 41, 59, 0.95) 0%, rgba(23, 32, 48, 0.93) 50%, rgba(15, 23, 42, 0.92) 100%)' :

                 (isDark3D ? 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)' :

                 (isDarkGlow ? '#0b101b' : userMsgDark.bg))));



  const darkText = darkBubbleOverride ? darkBubbleOverride.text :

                   (isDarkClay ? '#f8fafc' : (isDarkSoft ? '#e2e8f0' : (isDark3D ? '#f8fafc' : userMsgDark.text)));



  const darkBorder = darkBubbleOverride ? darkBubbleOverride.border :

                     (isDarkClay ? 'rgba(147, 197, 253, 0.24)' :

                     (isDarkSoft ? 'rgba(255, 255, 255, 0.16)' :

                     (isDark3D ? '#334155' :

                     (isDarkGlow ? 'rgba(56, 189, 248, 0.8)' : userMsgDark.border))));



  const darkBorderWidth = darkBubbleOverride ? darkBubbleOverride.borderWidth : ((isDarkClay || isDark3D || isDarkGlow) ? '1.5' : (userMsgDark.borderWidth || '1'));

  const darkBorderRadius = darkBubbleOverride ? darkBubbleOverride.borderRadius : ((userMsgDark && userMsgDark.borderRadius) || '14');



  // Strict Unicode-range virtual font definitions

  // Ensures Persian font ONLY matches Persian/Arabic chars, English font handles Latin chars,

  // and Code font strictly handles monospace blocks.

  const ARABIC_UNICODE_RANGE = 'U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF';

  const LATIN_UNICODE_RANGE = 'U+0000-05FF, U+2000-206F, U+2070-209F, U+20A0-20CF, U+2100-214F, U+2200-22FF, U+FB00-FB4F';



  let extraFontRules = '';



  // 1. Virtual Persian Font: Strictly scoped to Arabic/Persian Unicode Range

  const targetFaName = faFont || 'Vazirmatn';
  const customFa = customFontStore.get(targetFaName);
  const faIsSystem = !bundledFonts[targetFaName] && !customFa && Boolean(faFont);
  const targetFaB64 = customFa ? customFa.b64 : (bundledFonts[targetFaName] || (!faIsSystem ? (bundledFonts['Vazirmatn'] || fontBase64) : ''));
  const targetFaMime = customFa ? customFa.mime : 'font/woff2';
  const targetFaFmt = customFa ? customFa.format : 'woff2';

  if (faIsSystem) {
    const safeFa = targetFaName.replace(/'/g, '');
    extraFontRules += `
      @font-face {
        font-family: 'AppPersianFont';
        src: local('${safeFa}'), local('${safeFa} Regular'), local('${safeFa}-Regular'), local('${safeFa} Medium'), local('${safeFa}-Medium');
        font-display: swap;
        unicode-range: ${ARABIC_UNICODE_RANGE};
      }
    `;
  } else if (targetFaB64) {

    extraFontRules += `

      @font-face {

        font-family: 'AppPersianFont';

        src: url('data:${targetFaMime};base64,${targetFaB64}') format('${targetFaFmt}');

        font-weight: 100 900;

        font-display: swap;

        unicode-range: ${ARABIC_UNICODE_RANGE};

      }

    `;

  }



  // 2. Virtual English Font: Dedicated to Latin characters

  const customEn = enFont ? customFontStore.get(enFont) : null;
  if (enFont && (customEn || bundledFonts[enFont])) {

    extraFontRules += `

      @font-face {

        font-family: 'AppEnglishFont';

        src: url('data:${customEn ? customEn.mime : 'font/woff2'};base64,${customEn ? customEn.b64 : bundledFonts[enFont]}') format('${customEn ? customEn.format : 'woff2'}');

        font-weight: 100 900;

        font-display: swap;

        unicode-range: ${LATIN_UNICODE_RANGE};

      }

    `;

  }



  // 3. Virtual Code Monospace Font

  const customCode = codeFont ? customFontStore.get(codeFont) : null;
  if (codeFont && (customCode || bundledFonts[codeFont])) {

    extraFontRules += `

      @font-face {

        font-family: 'AppCodeFont';

        src: url('data:${customCode ? customCode.mime : 'font/woff2'};base64,${customCode ? customCode.b64 : bundledFonts[codeFont]}') format('${customCode ? customCode.format : 'woff2'}');

        font-weight: 100 900;

        font-display: swap;

      }

    `;

  }

  // 4. Granular UI Scales (Group 4 — neutral defaults emit zero extra CSS)
  const sidebarFontSize = Math.min(24, Math.max(10, parseInt(c.sidebarFontSize, 10) || 13));
  const chatUiScale = Math.min(160, Math.max(80, parseInt(c.chatUiScale, 10) || 100)) / 100;
  const settingsUiScale = Math.min(160, Math.max(80, parseInt(c.settingsUiScale, 10) || 100)) / 100;
  const modelUiScale = Math.min(160, Math.max(80, parseInt(c.modelUiScale, 10) || 100)) / 100;

  if (sidebarFontSize !== 13) {
    extraFontRules += `
      [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"],
      [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] span,
      [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-history"],
      [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-history"] span,
      [role="navigation"][aria-label="Sidebar"] [data-testid="project-header"],
      [role="navigation"][aria-label="Sidebar"] [data-testid="project-header-name"],
      [role="navigation"][aria-label="Sidebar"] [data-testid="project-header-label"] {
        font-size: ${sidebarFontSize}px !important;
      }
    `;
  }
  if (chatUiScale !== 1) {
    const effectiveChatFs = Math.round(Math.min(28, Math.max(11, (parseFloat(fs) || 14) * chatUiScale)) * 10) / 10;
    const h1Fs = Math.round(effectiveChatFs * 1.45 * 10) / 10;
    const h2Fs = Math.round(effectiveChatFs * 1.28 * 10) / 10;
    const h3Fs = Math.round(effectiveChatFs * 1.14 * 10) / 10;
    const codeFs = Math.round(effectiveChatFs * 0.9 * 10) / 10;
    extraFontRules += `
      /* Keep zoom strictly on static home screen; avoid zoom on virtualized conversation-view */
      .agy-home {
        zoom: ${chatUiScale} !important;
      }
      [data-testid="conversation-view"] :is(p, li, td, th, blockquote):not([data-testid="agent-input-box"] *):not(.agy-turn-nav *),
      [data-testid="conversation-view"] [data-testid="planner-response-text"],
      [data-testid="conversation-view"] [data-testid="user-message-content"],
      [data-testid="conversation-view"] [data-testid="user-message-content"] * {
        font-size: ${effectiveChatFs}px !important;
      }
      [data-testid="conversation-view"] h1:not(.sr-only):not([data-testid="agent-input-box"] *) { font-size: ${h1Fs}px !important; }
      [data-testid="conversation-view"] h2:not([data-testid="agent-input-box"] *) { font-size: ${h2Fs}px !important; }
      [data-testid="conversation-view"] :is(h3, h4):not([data-testid="agent-input-box"] *) { font-size: ${h3Fs}px !important; }
      [data-testid="conversation-view"] :is(code, pre):not([data-testid="agent-input-box"] *) { font-size: ${codeFs}px !important; }
    `;
  }
  if (settingsUiScale !== 1) {
    extraFontRules += `
      [data-testid="settings-sidebar"],
      [data-testid="settings-main-scroller"] {
        zoom: ${settingsUiScale} !important;
      }
    `;
  }
  if (modelUiScale !== 1) {
    extraFontRules += `
      [data-testid="model-selector-panel"],
      [data-testid="model-quota-panel"],
      [data-testid="context-usage-panel"] {
        zoom: ${modelUiScale} !important;
      }
    `;
  }
  /* Scroll-safe chat container rules (prevents overlap between Persian chat turns & "انجام کار در ...") */
  extraFontRules += `
    [data-testid="conversation-view"] {
      min-height: 0 !important;
    }
    [data-testid="conversation-view"] [data-turn-content],
    [data-testid="conversation-view"] [data-markdown-virtualized],
    [data-testid="conversation-view"] div.bleed-contain,
    [data-testid="conversation-view"] div:has(> [data-testid="worked-for-collapsible"]) {
      flex-shrink: 0 !important;
    }
    [data-testid="conversation-view"] [data-markdown-virtualized] {
      overflow-anchor: none !important;
    }
    [data-testid="conversation-view"] [data-turn-content],
    [data-testid="conversation-view"] div:has(> [data-testid="worked-for-collapsible"]) {
      position: relative !important;
    }
    [data-testid="conversation-view"] [data-turn-content] {
      display: flex !important;
      flex-direction: column !important;
    }
    [data-testid="conversation-view"] [class*="overflow-y-auto"],
    [data-testid="conversation-view"] [class*="overflow-auto"] {
      overflow-anchor: auto !important;
      overscroll-behavior-y: contain !important;
      min-height: 0 !important;
    }
    [data-testid="user-input-step"],
    [data-testid="user-input-step"] [data-testid="user-message-actions"] {
      overflow: visible !important;
    }
    /* Keep composer drop highlight filling the full card in ALL themes */
    [data-testid="input-card-drag-highlight"] {
      position: absolute !important;
      inset: 0 !important;
      z-index: 5000 !important;
      pointer-events: none !important;
      border-radius: inherit !important;
    }
    html[data-ag-fa="1"] [data-testid="input-card-drag-highlight"],
    html[data-ag-layout="rtl"] [data-testid="input-card-drag-highlight"] {
      direction: rtl !important;
      text-align: right !important;
    }
    /* Mirror full-screen file-drag tint in RTL so it covers the Chat/Home pane instead of shifting over the right Sidebar */
    html[data-ag-layout="rtl"] [data-testid="conversation-view-drag-tint"] {
      left: var(--aux-pane-width, 0px) !important;
      right: var(--sidebar-width, 0px) !important;
    }
    /* Natural RTL rendering & punctuation for home-screen greeting */
    html[data-ag-fa="1"] [data-testid="home-greeting"] {
      direction: rtl !important;
      unicode-bidi: plaintext !important;
      text-align: center !important;
    }
    /* Mixed Persian/English action buttons with leading icon or spinner (e.g. "ادامه با Google") */
    html[data-ag-fa="1"] button[data-ag-fa-rtl="1"],
    html[data-ag-fa="1"] a[data-ag-fa-rtl="1"],
    html[data-ag-fa="1"] .entrance-auth-panel button {
      direction: rtl !important;
      unicode-bidi: plaintext !important;
    }
    /* Natural RTL alignment & BiDi isolation for "Before you get started" onboarding/terms modal */
    html[data-ag-fa="1"] [data-testid="post-onboarding-terms-body"] {
      direction: rtl !important;
      text-align: right !important;
      unicode-bidi: plaintext !important;
    }
    html[data-ag-fa="1"] [data-testid="post-onboarding-terms-body"] h2,
    html[data-ag-fa="1"] [data-testid="post-onboarding-terms-body"] p,
    html[data-ag-fa="1"] [data-testid="post-onboarding-terms-body"] li,
    html[data-ag-fa="1"] [data-testid="post-onboarding-terms-body"] label,
    html[data-ag-fa="1"] [data-testid="post-onboarding-terms-body"] span {
      direction: rtl !important;
      unicode-bidi: plaintext !important;
    }
    html[data-ag-fa="1"] [data-testid="post-onboarding-terms-body"] h2,
    html[data-ag-fa="1"] [data-testid="post-onboarding-terms-body"] h2 + p {
      text-align: center !important;
    }
    html[data-ag-fa="1"] [data-testid="post-onboarding-terms-body"] ul span,
    html[data-ag-fa="1"] [data-testid="post-onboarding-terms-body"] label span {
      text-align: right !important;
    }
  `;



  const appFontStack = enFont && (bundledFonts[enFont] || customEn)

    ? "'AppPersianFont', 'AppEnglishFont', ui-sans-serif, system-ui, sans-serif"

    : (enFont 

        ? `'AppPersianFont', '${enFont.replace(/'/g, '')}', ui-sans-serif, system-ui, sans-serif` 

        : "'AppPersianFont', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif");



  const appCodeStack = codeFont && (bundledFonts[codeFont] || customCode)

    ? "'AppCodeFont', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"

    : (codeFont

        ? `'${codeFont.replace(/'/g, '')}', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`

        : "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Courier New', monospace");



  const smartRtlCSS = isRTL ? `

    /* Smart RTL: Targeted Leaf-Level BiDi Only */

    p[dir="rtl"], li[dir="rtl"], h1[dir="rtl"], h2[dir="rtl"], h3[dir="rtl"], h4[dir="rtl"], h5[dir="rtl"], h6[dir="rtl"], blockquote[dir="rtl"],

    [data-testid="ask-question-header-text"][dir="rtl"],

    [data-testid="ask-question-option"][dir="rtl"],

    [data-testid="user-input-step"] [dir="rtl"],

    [data-testid="user-input-step"] [dir="rtl"] * {

      direction: rtl !important;

      text-align: right !important;

      unicode-bidi: isolate !important;

    }



    /* Explicit LTR for Non-Persian Text Blocks (Zero Leakage) */

    p[dir="ltr"], li[dir="ltr"], h1[dir="ltr"], h2[dir="ltr"], h3[dir="ltr"], h4[dir="ltr"], blockquote[dir="ltr"], blockquote[dir="ltr"] *,

    [data-testid="user-input-step"] [dir="ltr"],

    [data-testid="user-input-step"] [dir="ltr"] * {

      direction: ltr !important;

      text-align: left !important;

      unicode-bidi: isolate !important;

    }

  ` : '';



  const persianUiCommonCSS = c.uiLang === 'fa' ? `
      /* Shared Persian UI guards (active in BOTH FA-LTR and FA-RTL; zero effect on native English LTR) */
      html[data-ag-fa="1"] #ag-cleaner-pill,
      html[data-ag-fa="1"] #ag-cleaner-pill.ag-pill-floating {
        position: fixed !important;
        top: 12px !important;
        left: auto !important;
        right: var(--ag-cleaner-right, 260px) !important;
        margin-right: 0 !important;
        margin-left: 0 !important;
        z-index: 2147483645 !important;
        -webkit-app-region: no-drag !important;
        app-region: no-drag !important;
      }
      html[data-ag-fa="1"] [data-testid="model-selector-trigger"],
      html[data-ag-fa="1"] button:has([data-testid="model-selector-trigger-label"]) {
        direction: ltr !important;
      }
      html[data-ag-fa="1"] [data-testid="model-selector-trigger-label"] {
        direction: ltr !important;
        unicode-bidi: isolate !important;
        display: inline-flex !important;
        align-items: center !important;
        gap: 6px !important;
      }
      html[data-ag-fa="1"] [data-testid="model-selector-trigger-label"] > span {
        direction: ltr !important;
        unicode-bidi: isolate !important;
        display: inline-block !important;
      }
      html[data-ag-fa="1"] [data-ag-fa-ltr="1"] {
        direction: ltr !important;
        unicode-bidi: isolate !important;
      }
  ` : '';

  const mirroredLayoutCSS = c.uiLayout === 'rtl' ? `
      /* === MIRRORED FULL-RTL LAYOUT MODE (only when user picks "راست‌چین (آینه)") ===
         DEDICATED 40px TITLEBAR ARCHITECTURE:
         Reserves a clean 40px top titlebar band above [data-ag-app-shell="1"] so ALL window
         controls, Cleaner, [◨ sidebar] [←] [→] [🔍] [A ⌄] and [◧ browser] [⛶] live permanently
         in their own row above the 3 panes — ZERO overlap, ZERO transition fights, ZERO jitter
         during sidebar collapse/expand, resize, or streaming! */
      /* Keep main chat header in the single 46px top row (zero double-bar waste on narrow/vertical monitors!).
         Only the Sidebar gets 46px top clearance so New Conversation sits cleanly below top-right controls. */
      html[data-ag-layout="rtl"] .agy-inset-shell {
        padding-top: 0 !important;
        box-sizing: border-box !important;
      }
      html[data-ag-layout="rtl"] [data-testid="aux-pane-split"] div[class*="@container/titlebar"] {
        padding-left: var(--ag-left-tab-pl, 78px) !important;
        padding-right: var(--ag-title-pr, 124px) !important;
        box-sizing: border-box !important;
      }

      /* Top-left logo + [sidebar-toggle, back, forward, search] cluster moved cleanly right next to window controls / Cleaner */
      html[data-ag-layout="rtl"] .agy-inset-shell > div.absolute.left-0.top-0:has(button[data-testid="sidebar-toggle"]) {
        position: fixed !important;
        left: auto !important;
        right: var(--ag-tb-right-offset, 148px) !important;
        top: 0 !important;
        height: 46px !important;
        padding-left: 0 !important;
        padding-right: 0 !important;
        background: transparent !important;
        background-color: transparent !important;
        direction: ltr !important;
        z-index: 60 !important;
        display: flex !important;
        align-items: center !important;
        transition: none !important;
      }
      html[data-ag-layout="rtl"] .agy-inset-shell > div.absolute.left-0.top-0:has(button[data-testid="sidebar-toggle"]) > div {
        flex-direction: row-reverse !important;
        padding-left: 0 !important;
        padding-right: 4px !important;
        gap: 2px !important;
      }
      html[data-ag-layout="rtl"] .agy-inset-shell > div.absolute.left-0.top-0:has(button[data-testid="sidebar-toggle"]) > div > div {
        flex-direction: row-reverse !important;
      }
      html[data-ag-layout="rtl"] button[data-testid="sidebar-toggle"] svg,
      html[data-ag-layout="rtl"] button[data-testid="sidebar-toggle"] .material-symbols-outlined,
      html[data-ag-layout="rtl"] button[data-testid="toggle-aux-sidebar"] svg,
      html[data-ag-layout="rtl"] button[data-testid="toggle-aux-sidebar"] .material-symbols-outlined {
        transform: scaleX(-1) !important;
      }

      /* Top-right controls wrapper: elevate stacking context ABOVE chat-header (z-65) so [◧]/[⛶] stay visible,
         keep wrapper & aria-hidden 73px spacer completely non-blocking so [⋮]/[📄] remain clickable! */
      html[data-ag-layout="rtl"] .agy-inset-shell > div.absolute.right-0 {
        background: transparent !important;
        background-color: transparent !important;
        pointer-events: none !important;
        z-index: 90 !important;
      }
      html[data-ag-layout="rtl"] .agy-inset-shell > div.absolute.right-0 [data-testid="window-controls-reserve"] {
        background: transparent !important;
        background-color: transparent !important;
        pointer-events: none !important;
      }
      html[data-ag-layout="rtl"] .agy-inset-shell > div.absolute.right-0 > div:has(> button[data-testid="toggle-aux-sidebar"]) {
        position: fixed !important;
        top: 0 !important;
        left: 10px !important;
        right: auto !important;
        width: auto !important;
        height: 46px !important;
        background: transparent !important;
        background-color: transparent !important;
        pointer-events: none !important;
        display: flex !important;
        align-items: center !important;
        z-index: 90 !important;
        -webkit-app-region: no-drag !important;
      }
      html[data-ag-layout="rtl"] .agy-inset-shell > div.absolute.right-0 > div:has(> button[data-testid="toggle-aux-sidebar"]) > div[aria-hidden="true"] {
        display: none !important;
        width: 0 !important;
        pointer-events: none !important;
      }
      html[data-ag-layout="rtl"] button[data-testid="toggle-aux-sidebar"] svg,
      html[data-ag-layout="rtl"] button[data-testid="toggle-maximize-pane"] svg {
        display: block !important;
        visibility: visible !important;
        opacity: 1 !important;
      }
      html[data-ag-layout="rtl"] .agy-inset-shell > div.absolute.right-0 > div:has(> button[data-testid="toggle-aux-sidebar"]) > button {
        pointer-events: auto !important;
        -webkit-app-region: no-drag !important;
        app-region: no-drag !important;
      }

      /* Swap Chat & Browser/Overview/Side Panel in mirrored RTL mode so RIGHT -> LEFT order is:
         [Sidebar] | [Chat] | [Browser / Overview / Auxiliary Panel] */
      html[data-ag-layout="rtl"] [data-testid="aux-pane-split"] {
        flex-direction: row-reverse !important;
        direction: ltr !important;
      }

      /* Dedicated fixed top-bar action clusters (pinned cleanly inside the 40px band above app-shell) */
      html[data-ag-layout="rtl"] [data-ag-titlebar-left="1"],
      html[data-ag-layout="rtl"] .agy-inset-shell > div.absolute.left-0.top-0[data-ag-titlebar-left="1"] {
        position: fixed !important;
        top: 0 !important;
        height: 40px !important;
        left: auto !important;
        right: var(--ag-tb-right-offset, 148px) !important;
        direction: ltr !important;
        z-index: 60 !important;
        display: flex !important;
        align-items: center !important;
        transition: none !important;
      }
      html[data-ag-layout="rtl"] [data-ag-titlebar-left="1"] > div {
        flex-direction: row-reverse !important;
        gap: 2px !important;
        padding-left: 0 !important;
        padding-right: 0 !important;
      }
      html[data-ag-layout="rtl"] [data-ag-titlebar-left="1"] button[data-testid="sidebar-toggle"] svg,
      html[data-ag-layout="rtl"] [data-ag-titlebar-left="1"] button[data-testid="sidebar-toggle"] .material-symbols-outlined,
      html[data-ag-layout="rtl"] button[data-ag-tb-aux="1"] svg,
      html[data-ag-layout="rtl"] button[data-ag-tb-aux="1"] .material-symbols-outlined {
        transform: scaleX(-1) !important;
      }
      html[data-ag-layout="rtl"] button[data-ag-tb-aux="1"] {
        position: fixed !important;
        top: 0 !important;
        left: 8px !important;
        height: 46px !important;
        width: 30px !important;
        z-index: 68 !important;
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        pointer-events: auto !important;
        -webkit-app-region: no-drag !important;
        app-region: no-drag !important;
      }
      html[data-ag-layout="rtl"] button[data-ag-tb-max="1"] {
        position: fixed !important;
        top: 0 !important;
        left: 42px !important;
        height: 46px !important;
        width: 30px !important;
        z-index: 68 !important;
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        pointer-events: auto !important;
        -webkit-app-region: no-drag !important;
        app-region: no-drag !important;
      }

      /* Chat header sits cleanly BELOW the 40px titlebar band — fixed 12px padding, ZERO dynamic transition! */
      /* Keep top header isolated above scrollbars/sash & avoid sash bleeding across top bar icons */
      html[data-ag-layout="rtl"] [data-testid="sidebar-split"] > div:has([data-testid="sidebar-sash"]),
      html[data-ag-layout="rtl"] [data-testid="sidebar-sash"] {
        z-index: 10 !important;
      }
      html[data-ag-layout="rtl"] [data-testid="conversation-view"] {
        isolation: isolate !important;
      }
      html[data-ag-layout="rtl"] div:has(> [data-ag-chat-header="1"]),
      html[data-ag-layout="rtl"] [data-testid="side-panel-drag-spacer"] {
        -webkit-app-region: no-drag !important;
        app-region: no-drag !important;
      }
      html[data-ag-layout="rtl"] [data-testid="side-panel-drag-spacer"] {
        pointer-events: none !important;
      }
      html[data-ag-layout="rtl"] [data-ag-chat-header="1"] {
        position: relative !important;
        z-index: 65 !important;
        padding-left: var(--ag-left-tab-pl, 44px) !important;
        padding-right: var(--ag-title-pr, 156px) !important;
        box-sizing: border-box !important;
        flex-direction: row-reverse !important;
        direction: ltr !important;
        overflow: visible !important;
        min-width: 0 !important;
        gap: 6px !important;
        transition: none !important;
        background: transparent !important;
        background-color: transparent !important;
        -webkit-app-region: no-drag !important;
        app-region: no-drag !important;
      }
      html[data-ag-layout="rtl"][data-ag-sidebar-collapsed="1"] [data-ag-chat-header="1"],
      html[data-ag-layout="rtl"][data-ag-sidebar-collapsed="1"] [data-testid="aux-pane-split"] div[class*="@container/titlebar"] {
        padding-right: max(var(--ag-title-pr, 412px), var(--ag-tb-collapsed-pr, 412px)) !important;
      }
      [data-ag-chat-header="1"] [data-testid="pane-titlebar-toolbar"] {
        position: relative !important;
        z-index: 70 !important;
        pointer-events: auto !important;
        -webkit-app-region: no-drag !important;
        app-region: no-drag !important;
      }
      button[data-testid="toggle-overview-panel"],
      button[data-testid="toggle-overview-panel"] *,
      button[data-testid="titlebar-more-actions"],
      button[data-testid="titlebar-more-actions"] *,
      [data-ag-chat-header="1"] [data-testid="pane-titlebar-toolbar"] *,
      html[data-ag-layout="rtl"] [data-ag-chat-header="1"] button,
      html[data-ag-layout="rtl"] [data-ag-chat-header="1"] button *,
      html[data-ag-layout="rtl"] [data-ag-chat-header="1"] [role="button"],
      html[data-ag-layout="rtl"] [data-ag-chat-header="1"] [role="button"] * {
        -webkit-app-region: no-drag !important;
        app-region: no-drag !important;
      }
      button[data-testid="toggle-overview-panel"],
      button[data-testid="titlebar-more-actions"] {
        position: relative !important;
        z-index: 75 !important;
        pointer-events: auto !important;
      }
      /* Fix Overview panel ("نمای کلی") stuck at opacity:0/scale(0.95) after opening in RTL/themes,
         and ensure crisp fade-out on close across ALL themes & layouts */
      [data-testid="overview-panel-host-overlay"]:not([data-ending-style]),
      [data-testid="overview-panel-host-gutter"]:not([data-ending-style]),
      [data-testid="overview-panel-host-sibling"]:not([data-ending-style]) {
        opacity: 1 !important;
        transform: translateY(0) scale(1) !important;
        pointer-events: auto !important;
        visibility: visible !important;
        transition: opacity 160ms ease, transform 160ms ease !important;
      }
      /* Mirror Dve() 336px overview-panel reservation ONCE on conversation-view (LEFT side),
         and neutralize ALL nested 336px offsets so chat never double-shifts to 672px or clips under the right Sidebar! */
      html[data-ag-layout="rtl"] [data-testid="conversation-view"][style*="padding-right: 336px"],
      html[data-ag-layout="rtl"] [data-testid="conversation-view"][style*="padding-right:336px"],
      html[data-ag-layout="rtl"] [data-testid="conversation-view"][data-overview-gutter-reserve="true"],
      html[data-ag-layout="rtl"] [data-testid="overview-panel-host"]:has(:is([data-testid="overview-panel-host-sibling"], [data-testid="overview-panel-host-gutter"]):not([data-ending-style])) [data-testid="conversation-view"] {
        padding-right: 0 !important;
        padding-left: 336px !important;
        box-sizing: border-box !important;
        transition: padding-left 280ms var(--ease-expo-out, ease) !important;
      }
      html[data-ag-layout="rtl"] [data-testid="conversation-view"]:not([style*="padding-right: 336px"]):not([data-overview-gutter-reserve="true"]) {
        transition: padding-left 280ms var(--ease-expo-out, ease) !important;
      }
      html[data-ag-layout="rtl"] [data-testid="conversation-view"] [style*="margin-right"][style*="336px"] {
        margin-right: 0 !important;
        margin-left: 0 !important;
        transition: none !important;
      }
      html[data-ag-layout="rtl"] [data-testid="conversation-view"] [style*="padding-right"][style*="336px"] {
        padding-right: 1rem !important;
        padding-left: 1rem !important;
        box-sizing: border-box !important;
        transition: none !important;
      }
      html[data-ag-layout="rtl"] [data-testid="conversation-view"] [style*="right:"][style*="336px"],
      html[data-ag-layout="rtl"] [data-testid="conversation-view"] [style*="right: calc(336px"] {
        right: 1rem !important;
        left: 1rem !important;
        transition: none !important;
      }
      html[data-ag-layout="rtl"] [data-testid="conversation-view"] [style*="margin-left"][style*="168px"],
      html[data-ag-layout="rtl"] [data-testid="conversation-view"] [style*="margin-left"][style*="336px"] {
        margin-left: 0 !important;
        margin-right: 0 !important;
        transition: none !important;
      }
      html[data-ag-layout="rtl"] [data-testid="conversation-view"][data-overview-gutter-reserve="true"] .md-table-bleed .md-table-host[data-width-mode] {
        --md-table-end-reserve: 0px !important;
      }
      /* Move floating Overview panel ("نمای کلی") to the LEFT under its toggle button in mirrored RTL mode,
         with clean RTL row alignment (label right, badges/chevrons left) */
      html[data-ag-layout="rtl"] [data-testid="overview-panel-host-overlay"],
      html[data-ag-layout="rtl"] [data-testid="overview-panel-host-gutter"],
      html[data-ag-layout="rtl"] [data-testid="overview-panel-host-sibling"] {
        right: auto !important;
        left: 8px !important;
        margin-right: 0 !important;
        margin-left: 0 !important;
        transform-origin: top left !important;
        direction: rtl !important;
        text-align: right !important;
        overflow: hidden !important;
      }
      html[data-ag-layout="rtl"] :is([data-testid="overview-panel-host-overlay"], [data-testid="overview-panel-host-gutter"], [data-testid="overview-panel-host-sibling"]) .text-left,
      html[data-ag-layout="rtl"] :is([data-testid="overview-panel-host-overlay"], [data-testid="overview-panel-host-gutter"], [data-testid="overview-panel-host-sibling"]) button,
      html[data-ag-layout="rtl"] :is([data-testid="overview-panel-host-overlay"], [data-testid="overview-panel-host-gutter"], [data-testid="overview-panel-host-sibling"]) [role="button"] {
        text-align: right !important;
      }
      html[data-ag-layout="rtl"] :is([data-testid="overview-panel-host-overlay"], [data-testid="overview-panel-host-gutter"], [data-testid="overview-panel-host-sibling"]) .pr-1\\.5 {
        padding-right: 0.25rem !important;
        padding-left: 0.375rem !important;
      }
      html[data-ag-layout="rtl"] [data-testid="overview-panel-host-overlay"][data-cards-overlay="true"],
      html[data-ag-layout="rtl"] [data-testid="overview-panel-host-gutter"][data-cards-overlay="true"],
      html[data-ag-layout="rtl"] [data-testid="overview-panel-host-sibling"][data-cards-overlay="true"] {
        left: 0 !important;
        margin-top: -8px !important;
        margin-left: 0 !important;
      }
      html[data-ag-layout="rtl"] [data-testid="battle-overview-dropdown"] {
        direction: rtl !important;
        text-align: right !important;
      }
      html[data-ag-layout="rtl"] [data-testid="overview-panel-host-overlay"] .ml-auto,
      html[data-ag-layout="rtl"] [data-testid="overview-panel-host-gutter"] .ml-auto,
      html[data-ag-layout="rtl"] [data-testid="overview-panel-host-sibling"] .ml-auto,
      html[data-ag-layout="rtl"] [data-testid="battle-overview-dropdown"] .ml-auto {
        margin-left: 0 !important;
        margin-right: auto !important;
      }
      [data-testid="overview-panel-host-overlay"][data-ending-style],
      [data-testid="overview-panel-host-gutter"][data-ending-style],
      [data-testid="overview-panel-host-sibling"][data-ending-style] {
        opacity: 0 !important;
        transform: translateY(-6px) scale(0.96) !important;
        pointer-events: none !important;
        transition: opacity 140ms ease, transform 140ms ease !important;
      }
      html[data-ag-layout="rtl"] [data-ag-chat-header="1"] > * {
        min-width: 0 !important;
      }
      /* Neutralize ALL conflicting native LTR titlebar padding animations inside Chat & Browser headers */
      html[data-ag-layout="rtl"] [data-ag-chat-header="1"] .agy-layout-vars,
      html[data-ag-layout="rtl"] [data-ag-left-header="1"] .agy-layout-vars,
      html[data-ag-layout="rtl"] [data-ag-chat-header="1"] [data-testid="pane-titlebar-toolbar"] {
        padding-left: 0 !important;
        padding-right: 0 !important;
        transition: none !important;
      }
      /* Keep top-right window controls container transparent */
      html[data-ag-layout="rtl"] [data-ag-right-controls="1"] {
        background: transparent !important;
        background-color: transparent !important;
        box-shadow: none !important;
        border: none !important;
      }
      /* Keep external #ag-cleaner-pill locked ONLY when Persian UI or RTL layout is active
         (zero effect on native English LTR!) so Cleaner's 2500ms timer can NEVER jump it over [⋮] [📄] [◧] [⛶]! */
      html[data-ag-layout="rtl"] #ag-cleaner-pill,
      html[data-ag-layout="rtl"] #ag-cleaner-pill.ag-pill-floating,
      html[data-ag-fa="1"] #ag-cleaner-pill,
      html[data-ag-fa="1"] #ag-cleaner-pill.ag-pill-floating {
        position: fixed !important;
        top: 12px !important;
        left: auto !important;
        right: var(--ag-cleaner-right, 260px) !important;
        margin-right: 0 !important;
        margin-left: 0 !important;
        z-index: 2147483645 !important;
        -webkit-app-region: no-drag !important;
        app-region: no-drag !important;
      }

      /* Browser/Side Panel tab bar sits cleanly BELOW the 46px titlebar band (scoped to avoid colliding with top-left header!) */
      html[data-ag-layout="rtl"] div:has(> [data-testid="side-panel-tab-strip-scroller"]),
      html[data-ag-layout="rtl"] [data-testid="aux-pane-split"] [data-ag-left-header="1"] {
        padding-left: var(--ag-left-tab-pl, 78px) !important;
        padding-right: 8px !important;
        box-sizing: border-box !important;
        direction: ltr !important;
        justify-content: flex-start !important;
        align-items: center !important;
        overflow: hidden !important;
        min-width: 0 !important;
        transition: none !important;
      }
      html[data-ag-layout="rtl"] [data-testid="aux-pane-split"] [data-ag-left-header="1"] > div {
        direction: ltr !important;
        justify-content: flex-start !important;
        min-width: 0 !important;
      }
      html[data-ag-layout="rtl"] [data-testid="aux-pane-split"] [data-ag-left-header="1"] [role="tab"],
      html[data-ag-layout="rtl"] [data-testid="aux-pane-split"] [data-ag-left-header="1"] button {
        flex-shrink: 0 !important;
      }
      html[data-ag-layout="rtl"] [data-testid="aux-pane-split"] [data-ag-left-header="1"] [role="tablist"],
      html[data-ag-layout="rtl"] [data-testid="aux-pane-split"] [data-ag-left-header="1"] .overflow-x-auto {
        min-width: 0 !important;
        flex: 1 1 auto !important;
        overflow-x: auto !important;
        scrollbar-width: none !important;
      }
      html[data-ag-layout="rtl"] [data-ag-chat-header="1"] > div:first-child {
        flex: 1 1 0% !important;
        min-width: 0 !important;
        max-width: 100% !important;
        overflow: hidden !important;
        justify-content: flex-end !important;
        direction: ltr !important;
        text-align: right !important;
      }
      html[data-ag-layout="rtl"] [data-ag-chat-header="1"] > div:first-child * {
        min-width: 0 !important;
      }

      /* Explicit native LTR guard for FA-LTR mode so no stale direction leaks */
      html[data-ag-fa="1"][data-ag-layout="ltr"],
      html[data-ag-fa="1"][data-ag-layout="ltr"] body {
        direction: ltr;
        text-align: left;
      }

      /* Keep file paths, breadcrumbs & video player controls strictly LTR even in mirrored RTL mode */
      html[data-ag-layout="rtl"] [data-ag-keep-ltr="1"],
      html[data-ag-layout="rtl"] [data-ag-keep-ltr="1"] * {
        direction: ltr !important;
        unicode-bidi: isolate !important;
      }
      html[data-ag-layout="rtl"] [data-ag-keep-ltr="1"] {
        justify-content: flex-start !important;
        text-align: left !important;
        min-width: 0 !important;
        overflow: hidden !important;
      }
      html[data-ag-layout="rtl"] [data-ag-keep-ltr="1"] svg {
        transform: none !important;
      }

      /* Mirrored menus (Filter/Sort/Grouping AND composer "+" Add Context menu):
         keep icon + label grouped tightly on the RIGHT, pushing trailing toggles/badges/chevrons to the LEFT */
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] {
        direction: rtl !important;
        text-align: right !important;
        min-width: 240px !important;
        width: max-content !important;
        max-width: 350px !important;
      }
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] [role="menuitem"],
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] [role="menuitemcheckbox"],
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] [role="menuitemradio"] {
        direction: rtl !important;
        text-align: right !important;
        justify-content: flex-start !important;
        align-items: center !important;
        gap: 10px !important;
      }
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] [role="menuitem"] > span:not(:has(svg)):not([role="switch"]):not(.rounded-full),
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] [role="menuitemcheckbox"] > span:not(:has(svg)):not([role="switch"]):not(.rounded-full),
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] [role="menuitemradio"] > span:not(:has(svg)):not([role="switch"]):not(.rounded-full) {
        text-align: right !important;
      }
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] [role="menuitem"] > .flex-1,
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] [role="menuitemcheckbox"] > .flex-1,
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] [role="menuitemradio"] > .flex-1 {
        text-align: right !important;
      }
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] .ml-4 {
        margin-left: 0 !important;
        margin-right: 12px !important;
      }
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] .ml-auto,
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] [role="menuitem"] > [role="switch"],
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] [role="menuitem"] > span.rounded-full.h-4.w-7,
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] [role="menuitem"][aria-haspopup="menu"] > svg:last-child,
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] [role="menuitem"][aria-haspopup="menu"] > .material-symbols-outlined:last-child,
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] [role="menuitem"] > :last-child:nth-child(n+3):not(.flex-1) {
        margin-left: 0 !important;
        margin-right: auto !important;
      }
      /* Keep label tightly beside leading icon in 2-child or 3-child RTL menu rows */
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] [role="menuitem"] > svg:first-child + span,
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] [role="menuitem"] > span:first-child:has(svg) + span,
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] [role="menuitem"] > .material-symbols-outlined:first-child + span,
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] [role="menuitem"] > :nth-child(2):not([role="switch"]):not(.rounded-full) {
        margin-left: 0 !important;
        margin-right: 0 !important;
        text-align: right !important;
      }
      /* Prevent white switch knobs from ever popping out of the track in RTL mode */
      html[data-ag-layout="rtl"] [role="switch"],
      html[data-ag-layout="rtl"] button[aria-checked],
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] span[aria-hidden="true"].rounded-full.h-4.w-7,
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] span[aria-hidden="true"].rounded-full.h-4.w-7 {
        direction: ltr !important;
        justify-content: flex-start !important;
        align-items: center !important;
        text-align: left !important;
      }
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] span[aria-hidden="true"].rounded-full.h-4.w-7 > span,
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] span[aria-hidden="true"].rounded-full.h-4.w-7 > span,
      html[data-ag-layout="rtl"] [role="switch"] > span {
        direction: ltr !important;
      }
      /* Fix Tailwind v4 :where([dir="rtl"], [dir="rtl"] *) negative translate ejecting switch knobs outside track */
      html[data-ag-layout="rtl"] [role="switch"].h-6.w-11 > span,
      html[data-ag-layout="rtl"] button[aria-checked].h-6.w-11 > span {
        --tw-translate-x: 4px !important;
        translate: 4px 0 !important;
      }
      html[data-ag-layout="rtl"] [role="switch"].h-6.w-11[aria-checked="true"] > span,
      html[data-ag-layout="rtl"] button[aria-checked="true"].h-6.w-11 > span {
        --tw-translate-x: 24px !important;
        translate: 24px 0 !important;
      }
      html[data-ag-layout="rtl"] [role="switch"].h-4.w-7 > span,
      html[data-ag-layout="rtl"] button[aria-checked].h-4.w-7 > span {
        --tw-translate-x: 2px !important;
        translate: 2px 0 !important;
      }
      html[data-ag-layout="rtl"] [role="switch"].h-4.w-7[aria-checked="true"] > span,
      html[data-ag-layout="rtl"] button[aria-checked="true"].h-4.w-7 > span {
        --tw-translate-x: 14px !important;
        translate: 14px 0 !important;
      }
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] [data-ag-flip-chevron="1"],
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"] [data-ag-flip-chevron="1"],
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] svg.lucide-chevron-right,
      html[data-ag-layout="rtl"] [data-ag-menu-rtl="1"] [aria-haspopup="menu"] > svg:last-child {
        transform: scaleX(-1) !important;
      }

      /* Keep submenus that flip LEFT of Model Picker clickable with an invisible hover bridge across the 4px gap */
      html[data-ag-layout="rtl"] [data-ag-submenu-flip-left="1"],
      html[data-ag-layout="rtl"] [data-ag-submenu-flip-left="1"] > .agy-overlay {
        pointer-events: auto !important;
        transition-property: opacity !important;
      }
      html[data-ag-layout="rtl"] [data-ag-submenu-flip-left="1"]::after {
        content: "" !important;
        position: absolute !important;
        top: -4px !important;
        bottom: -4px !important;
        right: -8px !important;
        width: 10px !important;
        background: transparent !important;
        pointer-events: auto !important;
      }

      /* Full native RTL layout for Model Picker & Usage Quota panels (keeps model names LTR) */
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"] {
        direction: rtl !important;
        text-align: right !important;
      }
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"] [data-testid="model-selector-header"],
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"] [data-testid="model-selector-plan-locked-header"],
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"] [data-testid="model-selector-item"],
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"] [data-testid="model-selector-plan-locked-item"],
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"] [data-testid="model-selector-view-usage"] {
        direction: rtl !important;
        text-align: right !important;
      }
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"] [data-testid="model-selector-row-label"] {
        direction: rtl !important;
      }
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"] [data-testid="model-selector-row-label"] > span:first-child {
        direction: ltr !important;
        unicode-bidi: isolate !important;
        text-align: right !important;
      }
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"] .text-left {
        text-align: right !important;
      }
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"] .ml-auto {
        margin-left: 0 !important;
        margin-right: auto !important;
      }
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"] .ml-4 {
        margin-left: 0 !important;
        margin-right: 12px !important;
      }
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"] [data-testid="quota-progress-circle"] {
        direction: ltr !important;
      }
      /* Keep "Google AI Pro" plan title right-aligned above Persian subtitle inside mirrored Model Picker footer */
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"] [data-testid="model-selector-plan-footer"] {
        direction: rtl !important;
        text-align: right !important;
      }
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"] [data-testid="model-selector-plan-name"],
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"] [data-ag-fa-ltr="1"] {
        text-align: right !important;
      }
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"] [data-testid="model-selector-plan-subtitle"] {
        direction: rtl !important;
        unicode-bidi: plaintext !important;
        text-align: right !important;
      }

      /* Smart RIGHT-side submenu override (higher specificity + later in cascade):
         when Model Picker opens near the LEFT edge of the window, submenus open natively to the RIGHT,
         so › chevrons move to the RIGHT edge pointing RIGHT and Base UI handles hover/click natively! */
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"][data-ag-model-sub-side="right"] [data-ag-flip-chevron="1"] {
        transform: none !important;
      }
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"][data-ag-model-sub-side="right"] [data-testid="model-selector-item"],
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"][data-ag-model-sub-side="right"] [data-testid="model-selector-view-usage"],
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"][data-ag-model-sub-side="right"] [data-testid="model-selector-orchestrator"] {
        direction: ltr !important;
        text-align: left !important;
      }
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"][data-ag-model-sub-side="right"] [data-testid="model-selector-row-label"] {
        direction: ltr !important;
        text-align: left !important;
      }
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"][data-ag-model-sub-side="right"] [data-testid="model-selector-row-label"] > span,
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"][data-ag-model-sub-side="right"] [data-testid="model-selector-view-usage"] > span {
        unicode-bidi: plaintext !important;
        text-align: left !important;
      }
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"][data-ag-model-sub-side="right"] [data-testid="model-selector-item"] .ml-auto,
      html[data-ag-layout="rtl"] [data-ag-model-rtl="1"][data-ag-model-sub-side="right"] [data-testid="model-selector-view-usage"] .ml-auto {
        margin-left: auto !important;
        margin-right: 0 !important;
      }

      /* === NATIVE RTL FOR CHAT STEP PLAN, TOOL EXECUTION BARS, THINKING, WORKING STATUS & AI TURN FOOTER === */
      html[data-ag-layout="rtl"] [data-testid="step-plan"],
      html[data-ag-layout="rtl"] [data-testid="step-plan"] ol,
      html[data-ag-layout="rtl"] [data-testid="step-plan-item"] {
        direction: rtl !important;
        text-align: right !important;
      }
      html[data-ag-layout="rtl"] [data-testid="step-plan-item"] > span:nth-child(2) {
        direction: rtl !important;
        unicode-bidi: plaintext !important;
        text-align: right !important;
      }

      /* Tool step rows, single-command L0 cards ("... اجرا شد <"), and J0 collapsible triggers */
      html[data-ag-layout="rtl"] [data-step-rows],
      html[data-ag-layout="rtl"] [data-testid="tool-group-collapsible"],
      html[data-ag-layout="rtl"] [data-testid="worked-for-collapsible"],
      html[data-ag-layout="rtl"] [data-testid="thinking-collapsible-trigger"],
      html[data-ag-layout="rtl"] [data-testid="progress-updates-collapsible"],
      html[data-ag-layout="rtl"] [data-testid="subagent-group-collapsible"],
      html[data-ag-layout="rtl"] [data-testid="conversation-view"] div.group.flex.w-full.min-w-0.items-center.min-h-8.py-1.px-2.select-none {
        direction: rtl !important;
        text-align: right !important;
        justify-content: flex-start !important;
      }
      html[data-ag-layout="rtl"] [data-testid="conversation-view"] div.group.flex.w-full.min-w-0.items-center.min-h-8.py-1.px-2.select-none .ml-auto {
        margin-left: 0 !important;
        margin-right: auto !important;
      }
      html[data-ag-layout="rtl"] [data-testid="conversation-view"] div.group.flex.w-full.min-w-0.items-center.min-h-8.py-1.px-2.select-none .ml-1 {
        margin-left: 0 !important;
        margin-right: 0.25rem !important;
      }
      /* Flip collapsed chevron_right (>) to point LEFT (<), while preserving rotate-90 (v) when expanded! */
      html[data-ag-layout="rtl"] [data-testid="tool-group-collapsible"] .material-symbols-outlined:not(.rotate-90),
      html[data-ag-layout="rtl"] [data-testid="tool-group-collapsible"] svg:last-child:not(.rotate-90),
      html[data-ag-layout="rtl"] [data-testid="worked-for-collapsible"] .material-symbols-outlined:not(.rotate-90),
      html[data-ag-layout="rtl"] [data-testid="worked-for-collapsible"] svg:last-child:not(.rotate-90),
      html[data-ag-layout="rtl"] [data-testid="thinking-collapsible-trigger"] .material-symbols-outlined:not(.rotate-90),
      html[data-ag-layout="rtl"] [data-testid="thinking-collapsible-trigger"] svg:last-child:not(.rotate-90),
      html[data-ag-layout="rtl"] [data-testid="progress-updates-collapsible"] .material-symbols-outlined:not(.rotate-90),
      html[data-ag-layout="rtl"] [data-testid="subagent-group-collapsible"] .material-symbols-outlined:not(.rotate-90),
      html[data-ag-layout="rtl"] [data-testid="conversation-view"] div.group.flex.w-full.min-w-0.items-center.min-h-8.py-1.px-2.select-none .material-symbols-outlined:not(.rotate-90),
      html[data-ag-layout="rtl"] [data-testid="conversation-view"] div.group.flex.w-full.min-w-0.items-center.min-h-8.py-1.px-2.select-none > div.shrink-0 svg:not(.rotate-90) {
        transform: scaleX(-1) !important;
      }
      /* Indent expanded thinking & tool group content from the RIGHT instead of the left */
      html[data-ag-layout="rtl"] [data-testid="thinking-collapsible-content"] {
        direction: rtl !important;
        text-align: right !important;
        padding-left: 0 !important;
        padding-right: 0.5rem !important;
      }

      /* Bottom live working indicators ("در حال انجام کار" / typing dots / ephemeral status) aligned RIGHT */
      html[data-ag-layout="rtl"] [data-testid="agent-loading"],
      html[data-ag-layout="rtl"] [data-testid="ephemeral-tool-status"],
      html[data-ag-layout="rtl"] [data-testid="live-status-row"],
      html[data-ag-layout="rtl"] [data-testid="transcript-work-line"],
      html[data-ag-layout="rtl"] [data-testid="running-status"],
      html[data-ag-layout="rtl"] [data-ag-working-row="1"] {
        direction: rtl !important;
        text-align: right !important;
        justify-content: flex-start !important;
        width: 100% !important;
        align-self: stretch !important;
      }

      /* Clean zero-transform right-to-left shimmer sweep for Persian tool summaries & working labels:
         disables the native 400%-width translateX(±50%) mask/track pair so text NEVER clips, jumps, or disappears,
         and smoothly sweeps mask-position from +125% (RIGHT start of Persian text) to -25% (LEFT end). */
      @keyframes ag-shimmer-sweep-rtl {
        0% {
          -webkit-mask-position: 0% 0;
          mask-position: 0% 0;
        }
        68.1818%, 100% {
          -webkit-mask-position: 100% 0;
          mask-position: 100% 0;
        }
      }
      html[data-ag-layout="rtl"] .animate-shimmer-text {
        display: inline-block !important;
        max-width: 100% !important;
        direction: rtl !important;
        unicode-bidi: plaintext !important;
        text-align: right !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
        white-space: nowrap !important;
        -webkit-mask-image: linear-gradient(90deg, rgba(0, 0, 0, 0.50) 0%, rgba(0, 0, 0, 0.50) 38%, rgba(0, 0, 0, 1) 50%, rgba(0, 0, 0, 0.50) 62%, rgba(0, 0, 0, 0.50) 100%) !important;
        mask-image: linear-gradient(90deg, rgba(0, 0, 0, 0.50) 0%, rgba(0, 0, 0, 0.50) 38%, rgba(0, 0, 0, 1) 50%, rgba(0, 0, 0, 0.50) 62%, rgba(0, 0, 0, 0.50) 100%) !important;
        -webkit-mask-size: 250% 100% !important;
        mask-size: 250% 100% !important;
        -webkit-mask-repeat: no-repeat !important;
        mask-repeat: no-repeat !important;
        animation: ag-shimmer-sweep-rtl 1.925s linear infinite !important;
      }
      html[data-ag-layout="rtl"] .animate-shimmer-text > .shimmer-text-mask,
      html[data-ag-layout="rtl"] .animate-shimmer-text > .shimmer-text-mask > .shimmer-text-track,
      html[data-ag-layout="rtl"] .animate-shimmer-text > .shimmer-text-mask > .shimmer-text-track > .shimmer-text-content,
      html[data-ag-layout="rtl"] .animate-shimmer-text .shimmer-text-content {
        display: contents !important;
        animation: none !important;
        -webkit-mask-image: none !important;
        mask-image: none !important;
        transform: none !important;
        width: auto !important;
        max-width: none !important;
      }
      /* Anchor VFb animated text-transition slots (data-slot-out) on the RIGHT edge in RTL */
      html[data-ag-layout="rtl"] [data-slot] > [data-slot-out] {
        left: auto !important;
        right: 0 !important;
      }
      html[data-ag-layout="rtl"] [data-testid="tool-group-collapsible"],
      html[data-ag-layout="rtl"] [data-testid="worked-for-collapsible"] {
        gap: 6px !important;
        min-width: 0 !important;
        width: auto !important;
        flex: 0 1 auto !important;
        justify-content: flex-start !important;
        text-align: right !important;
        direction: rtl !important;
        margin-left: 0 !important;
        margin-right: 0 !important;
      }
      html[data-ag-layout="rtl"] [data-testid="conversation-view"] div:has(> [data-testid="worked-for-collapsible"]),
      html[data-ag-layout="rtl"] [data-testid="conversation-view"] div:has(> [data-testid="tool-group-collapsible"]),
      html[data-ag-layout="rtl"] [data-testid="conversation-view"] div:has(> [data-ag-duration-row="1"]) {
        direction: rtl !important;
        text-align: right !important;
        justify-content: flex-start !important;
        align-self: stretch !important;
        width: 100% !important;
        gap: 8px !important;
      }
      html[data-ag-layout="rtl"] [data-testid="conversation-view"] div.flex:has(> [data-testid="worked-for-collapsible"]) > *,
      html[data-ag-layout="rtl"] [data-testid="conversation-view"] div.flex:has(> [data-testid="tool-group-collapsible"]) > *,
      html[data-ag-layout="rtl"] [data-testid="conversation-view"] div.flex:has(> [data-ag-duration-row="1"]) > * {
        margin-left: 0 !important;
        margin-right: 0 !important;
      }
      /* Keep solo duration toggles ("۵ دقیقه و ۰ ثانیه ‹") pinned flush RIGHT without pushing sibling step counters */
      html[data-ag-layout="rtl"] [data-testid="conversation-view"] [data-ag-duration-solo="1"] {
        width: 100% !important;
        align-self: stretch !important;
        margin-left: 0 !important;
        margin-right: 0 !important;
        justify-content: flex-start !important;
      }
      html[data-ag-layout="rtl"] [data-testid="tool-group-collapsible"] > .truncate,
      html[data-ag-layout="rtl"] [data-testid="worked-for-collapsible"] > .truncate {
        direction: rtl !important;
        unicode-bidi: plaintext !important;
        text-align: right !important;
      }
      html[data-ag-layout="rtl"] [data-testid="tool-group-elapsed"] {
        direction: rtl !important;
        unicode-bidi: plaintext !important;
        padding-left: 0 !important;
        padding-right: 0.375rem !important;
      }

      /* Full native RTL layout for interactive ask-question card & keep Santa hat/snow behind it */
      html[data-ag-layout="rtl"] [data-ag-ask-card="1"] {
        direction: rtl !important;
        text-align: right !important;
        position: relative !important;
        z-index: 35 !important;
        isolation: isolate !important;
      }
      html[data-ag-layout="rtl"] [data-ag-ask-card="1"] [data-testid="ask-question-progress"] {
        direction: ltr !important;
        unicode-bidi: isolate !important;
      }
      html[data-ag-layout="rtl"] [data-ag-ask-card="1"] .ml-auto {
        margin-left: 0 !important;
        margin-right: auto !important;
      }
      html[data-ag-layout="rtl"] [data-ag-ask-card="1"] [data-testid="ask-question-option"],
      html[data-ag-layout="rtl"] [data-ag-ask-card="1"] [data-testid="ask-question-option-text"],
      html[data-ag-layout="rtl"] [data-ag-ask-card="1"] [data-testid="ask-question-writein"],
      html[data-ag-layout="rtl"] [data-ag-ask-card="1"] label[for*="__write_in__"],
      html[data-ag-layout="rtl"] [data-ag-ask-card="1"] label[for*="__write_in__"] span {
        direction: rtl !important;
        unicode-bidi: plaintext !important;
        text-align: right !important;
      }
      html[data-ag-layout="rtl"] [data-ag-ask-card="1"] div:has(> label[for*="__write_in__"]) {
        display: flex !important;
        flex-direction: column !important;
        align-items: stretch !important;
        gap: 8px !important;
        padding-top: 6px !important;
      }
      html[data-ag-layout="rtl"] [data-ag-ask-card="1"] label[for*="__write_in__"] {
        flex: 0 0 auto !important;
        width: 100% !important;
        min-width: 0 !important;
        align-items: center !important;
      }
      html[data-ag-layout="rtl"] [data-ag-ask-card="1"] div:has(> [data-testid="interaction-continue-button"]) {
        display: flex !important;
        align-items: center !important;
        justify-content: flex-end !important;
        gap: 6px !important;
        margin-left: 0 !important;
        margin-right: auto !important;
        flex-shrink: 0 !important;
      }
      html:has([data-ag-ask-card="1"]) #agy-chat-nav-bar,
      html:has([data-ag-ask-card="1"]) .agy-turn-nav {
        opacity: 0 !important;
        pointer-events: none !important;
      }
      [data-ag-ask-card="1"] [data-testid="interaction-continue-button"] {
        color: #ffffff !important;
        background: var(--primary, #0a84ff) !important;
        opacity: 1 !important;
      }
      [data-ag-ask-card="1"] [data-testid="interaction-continue-button"]:disabled {
        opacity: 0.72 !important;
        color: rgba(255, 255, 255, 0.92) !important;
        background: color-mix(in srgb, var(--primary, #0a84ff) 62%, #1f2937) !important;
      }
      [data-ag-ask-card="1"] [data-testid="interaction-continue-button"] > span {
        color: inherit !important;
        opacity: 0.85 !important;
      }
      [data-ag-ask-card="1"] [data-testid="interaction-skip-button"] {
        color: #cbd5e1 !important;
      }
      html[data-ag-color-scheme="light"] [data-ag-ask-card="1"] [data-testid="interaction-skip-button"] {
        color: #334155 !important;
      }
      html[data-ag-layout="rtl"] [data-ag-ask-card="1"] [data-testid="ask-question-writein"]::placeholder {
        text-align: right !important;
      }
      html[data-ag-layout="rtl"] [data-ag-ask-card="1"] [data-testid="ask-question-shortcut-badge"],
      html[data-ag-layout="rtl"] [data-ag-ask-card="1"] [data-testid="ask-question-writein-shortcut-badge"] {
        direction: ltr !important;
        unicode-bidi: isolate !important;
      }
      html[data-ag-layout="rtl"] body:has([data-ag-ask-card="1"]) [data-testid="holiday-hat-button"],
      html[data-ag-layout="rtl"] [id*="agentSidePanelInputBox"]:has([data-testid="ask-question-header-text"]) [data-testid="holiday-hat-button"],
      html[data-ag-layout="rtl"] [data-testid="agent-input-box"]:has([data-testid="ask-question-header-text"]) [data-testid="holiday-hat-button"] {
        opacity: 0.14 !important;
        pointer-events: none !important;
        z-index: 10 !important;
      }
      html[data-ag-layout="rtl"] body:has([data-ag-ask-card="1"]) [data-testid="holiday-snow-overlay"] {
        opacity: 0.10 !important;
        pointer-events: none !important;
        z-index: 2 !important;
      }
      html[data-ag-layout="rtl"] [data-testid="holiday-snow-overlay"] {
        z-index: 2 !important;
        pointer-events: none !important;
      }

      /* AI message bottom feedback & timestamp toolbar (Copy / Fork / Like / Dislike / "۲ دقیقه پیش") aligned RIGHT */
      html[data-ag-layout="rtl"] [data-testid$="system-message-toolbar"],
      html[data-ag-layout="rtl"] [data-testid$="system-message-toolbar"] > div {
        direction: rtl !important;
        justify-content: flex-start !important;
        text-align: right !important;
      }

      /* Align Persian step/checklist rows so check icons sit on the RIGHT and text flows RTL */
      html[data-ag-layout="rtl"] [data-ag-step-row="1"] {
        direction: rtl !important;
        display: flex !important;
        flex-direction: row !important;
        align-items: center !important;
        justify-content: flex-start !important;
        text-align: right !important;
        gap: 8px !important;
      }
      html[data-ag-layout="rtl"] [data-ag-step-row="1"] > * {
        text-align: right !important;
      }
      html[data-ag-layout="rtl"] [data-ag-step-row="1"] > span:not(:has(svg)),
      html[data-ag-layout="rtl"] [data-ag-step-row="1"] > div:not(:has(svg)),
      html[data-ag-layout="rtl"] [data-ag-step-row="1"] *:not(svg):not(code):not([data-ag-fa-ltr="1"]) {
        direction: rtl !important;
        unicode-bidi: isolate !important;
        text-align: right !important;
      }

      /* === COMPOSER TEXT EDITOR: Always keep RTL typing, caret & lines right-aligned in Persian RTL mode ===
         (while keeping the bottom action bar below strictly LTR) */
      html[data-ag-layout="rtl"] [id*="agentSidePanelInputBox"] [contenteditable="true"],
      html[data-ag-layout="rtl"] [data-testid="agent-input-box"] [contenteditable="true"],
      html[data-ag-layout="rtl"] [id*="agentSidePanelInputBox"] [data-lexical-editor="true"],
      html[data-ag-layout="rtl"] [data-testid="agent-input-box"] [data-lexical-editor="true"],
      html[data-ag-layout="rtl"] [id*="agentSidePanelInputBox"] textarea,
      html[data-ag-layout="rtl"] [data-testid="agent-input-box"] textarea,
      html[data-ag-layout="rtl"] [id*="agentSidePanelInputBox"] div.cursor-text,
      html[data-ag-layout="rtl"] [data-testid="agent-input-box"] div.cursor-text {
        direction: rtl !important;
        text-align: right !important;
        unicode-bidi: normal !important;
      }
      html[data-ag-layout="rtl"] [id*="agentSidePanelInputBox"] [contenteditable="true"] p,
      html[data-ag-layout="rtl"] [data-testid="agent-input-box"] [contenteditable="true"] p,
      html[data-ag-layout="rtl"] [id*="agentSidePanelInputBox"] [contenteditable="true"] li,
      html[data-ag-layout="rtl"] [data-testid="agent-input-box"] [contenteditable="true"] li,
      html[data-ag-layout="rtl"] [id*="agentSidePanelInputBox"] [data-lexical-editor="true"] p,
      html[data-ag-layout="rtl"] [data-testid="agent-input-box"] [data-lexical-editor="true"] p,
      html[data-ag-layout="rtl"] [id*="agentSidePanelInputBox"] [data-lexical-editor="true"] li,
      html[data-ag-layout="rtl"] [data-testid="agent-input-box"] [data-lexical-editor="true"] li {
        direction: rtl !important;
        text-align: right !important;
        unicode-bidi: normal !important;
      }
      html[data-ag-layout="rtl"] [id*="agentSidePanelInputBox"] [data-lexical-editor="true"]::placeholder,
      html[data-ag-layout="rtl"] [id*="agentSidePanelInputBox"] textarea::placeholder,
      html[data-ag-layout="rtl"] [data-testid="agent-input-box"] textarea::placeholder {
        direction: rtl !important;
        text-align: right !important;
      }
      /* Keep composer placeholder overlay right-aligned (never touches holiday overlays) */
      html[data-ag-layout="rtl"] [id*="agentSidePanelInputBox"] div:has(> [contenteditable="true"]) > div.pointer-events-none:not([data-testid*="holiday"]),
      html[data-ag-layout="rtl"] [data-testid="agent-input-box"] div:has(> [contenteditable="true"]) > div.pointer-events-none:not([data-testid*="holiday"]) {
        direction: rtl !important;
        text-align: right !important;
        left: 0 !important;
        right: 0 !important;
      }

      /* === COMPOSER BOTTOM ACTION BAR: Match native LTR layout order even in RTL mode ===
         Left: [+] [✨ Model Effort ⌄]  |  Right: [🎤] [🛡 Turbo ⌄] [◌] [■/→] [🎙] (exact LTR order) */
      html[data-ag-layout="rtl"] .agy-composer-footer,
      html[data-ag-layout="rtl"] [data-testid="input-box-bottom-toolbar"],
      html[data-ag-layout="rtl"] [data-ag-composer-bar="1"] {
        direction: ltr !important;
        flex-direction: row !important;
        justify-content: space-between !important;
      }
      html[data-ag-layout="rtl"] .agy-composer-footer > div:first-child,
      html[data-ag-layout="rtl"] [data-testid="input-box-bottom-toolbar"] > div:first-child,
      html[data-ag-layout="rtl"] [data-ag-composer-bar="1"] > div:first-child {
        direction: ltr !important;
        flex-direction: row !important;
        justify-content: flex-start !important;
        flex: 0 1 auto !important;
      }
      html[data-ag-layout="rtl"] .agy-composer-footer > div:last-child,
      html[data-ag-layout="rtl"] [data-testid="input-box-bottom-toolbar"] > div:last-child,
      html[data-ag-layout="rtl"] [data-testid="input-box-bottom-toolbar"] .ml-auto,
      html[data-ag-layout="rtl"] [data-ag-composer-bar="1"] > div:last-child,
      html[data-ag-layout="rtl"] [data-ag-composer-bar="1"] .ml-auto {
        direction: ltr !important;
        flex-direction: row !important;
        margin-left: auto !important;
        margin-right: 0 !important;
      }
      html[data-ag-layout="rtl"] [data-ag-composer-bar="1"] button[aria-label*="Send" i] svg,
      html[data-ag-layout="rtl"] [data-ag-composer-bar="1"] button[aria-label*="ارسال"] svg,
      html[data-ag-layout="rtl"] [data-testid="chat-composer-send"] svg,
      html[data-ag-layout="rtl"] [data-testid="input-box-bottom-toolbar"] button[aria-label*="Send" i] svg,
      html[data-ag-layout="rtl"] [data-testid="input-box-bottom-toolbar"] button[aria-label*="ارسال"] svg {
        transform: none !important;
      }
      /* Model selector trigger pill matches native LTR order with crisp spacing (never reverses/merges labels) */
      html[data-ag-layout="rtl"] [data-testid="model-selector-trigger"],
      html[data-ag-layout="rtl"] button:has([data-testid="model-selector-trigger-label"]),
      html[data-ag-fa="1"] [data-testid="model-selector-trigger"],
      html[data-ag-fa="1"] button:has([data-testid="model-selector-trigger-label"]) {
        direction: ltr !important;
      }
      html[data-ag-layout="rtl"] [data-testid="model-selector-trigger-label"],
      html[data-ag-fa="1"] [data-testid="model-selector-trigger-label"] {
        direction: ltr !important;
        unicode-bidi: isolate !important;
        display: inline-flex !important;
        align-items: center !important;
        gap: 6px !important;
      }
      html[data-ag-layout="rtl"] [data-testid="model-selector-trigger-label"] > span,
      html[data-ag-fa="1"] [data-testid="model-selector-trigger-label"] > span {
        direction: ltr !important;
        unicode-bidi: isolate !important;
        display: inline-block !important;
      }
      html[data-ag-layout="rtl"] [data-testid="changed-files-card-header"] {
        direction: rtl !important;
        text-align: right !important;
      }
      html[data-ag-layout="rtl"] [data-testid="changed-files-card-header"] .ml-auto {
        margin-left: 0 !important;
        margin-right: auto !important;
      }
      html[data-ag-layout="rtl"] [data-testid="changed-files-card-header"] svg.lucide-chevron-right,
      html[data-ag-layout="rtl"] [data-testid="changed-files-card-header"] svg[class*="chevron"] {
        transform: scaleX(-1) !important;
      }

      /* Mirror duration summary toggle row & flip its chevron left */
      html[data-ag-layout="rtl"] [data-ag-duration-row="1"] {
        direction: rtl !important;
        display: flex !important;
        flex-direction: row !important;
        align-items: center !important;
        justify-content: flex-start !important;
        text-align: right !important;
        gap: 6px !important;
      }
      html[data-ag-layout="rtl"] [data-ag-duration-row="1"] > svg,
      html[data-ag-layout="rtl"] [data-ag-duration-row="1"] > span > svg,
      html[data-ag-layout="rtl"] [data-ag-duration-row="1"] .material-symbols-outlined,
      html[data-ag-layout="rtl"] [data-ag-duration-row="1"] svg.lucide-chevron-right,
      html[data-ag-layout="rtl"] [data-ag-duration-row="1"] svg[class*="chevron"] {
        transform: scaleX(-1) !important;
      }

      /* Mirror holiday snow overlay & move Santa hat button to the RIGHT corner of the composer in RTL */
      html[data-ag-layout="rtl"] [id*="agentSidePanelInputBox"] [data-testid="holiday-snow-overlay"] {
        transform: scaleX(-1) !important;
        transform-origin: center center !important;
      }
      html[data-ag-layout="rtl"] [data-testid="holiday-hat-button"] {
        left: auto !important;
        right: 0 !important;
        z-index: 25 !important;
        transform: translate(34px, -42px) scaleX(-1) !important;
        transform-origin: 38% 88% !important;
      }
      html[data-ag-layout="rtl"] [data-testid="holiday-hat-button"][aria-expanded="true"] {
        transform: translate(10px, -36px) scaleX(-1) !important;
      }
      html[data-ag-layout="rtl"] [data-testid="holiday-frost-dismiss-button"] {
        right: auto !important;
        left: -12px !important;
      }

      /* Full native RTL alignment for Queued Messages card */
      html[data-ag-layout="rtl"] [data-testid="queued-messages-card"],
      html[data-ag-layout="rtl"] [data-ag-queue-rtl="1"] {
        direction: rtl !important;
        text-align: right !important;
      }
      html[data-ag-layout="rtl"] [data-testid="queued-messages-card"] [data-testid="queued-messages-status"] {
        text-align: right !important;
      }

      /* === FULL NATIVE RTL SETTINGS SCREEN & DIALOGS ===
         Sidebar on the RIGHT, Main scroller on the LEFT, Back button & breadcrumbs on the RIGHT,
         every card/label/description/select/nav item right-aligned; switches/sliders/kbd stay LTR. */
      html[data-ag-layout="rtl"] [data-ag-settings-split="1"] {
        flex-direction: row-reverse !important;
        direction: ltr !important;
      }
      html[data-ag-layout="rtl"] [data-testid="settings-sidebar"] {
        direction: rtl !important;
        text-align: right !important;
        border-right: none !important;
        border-left: 1px solid var(--border, rgba(255, 255, 255, 0.09)) !important;
      }
      html[data-ag-layout="rtl"] [data-testid="settings-sidebar"] button,
      html[data-ag-layout="rtl"] [data-testid="settings-sidebar"] [data-testid^="settings-nav-item-"] {
        direction: rtl !important;
        text-align: right !important;
        justify-content: flex-start !important;
      }
      html[data-ag-layout="rtl"] [data-testid="settings-main-scroller"] {
        direction: rtl !important;
        text-align: right !important;
      }
      html[data-ag-layout="rtl"] [data-ag-settings-topbar="1"] {
        direction: rtl !important;
        justify-content: flex-start !important;
        padding-right: 56px !important;
        padding-left: 20px !important;
      }
      html[data-ag-layout="rtl"] [data-testid="settings-fullscreen-breadcrumbs"] {
        direction: rtl !important;
      }
      html[data-ag-layout="rtl"] [data-testid="settings-fullscreen-breadcrumbs"] svg,
      html[data-ag-layout="rtl"] [data-testid="settings-fullscreen-breadcrumbs"] .material-symbols-outlined {
        transform: scaleX(-1) !important;
      }
      html[data-ag-layout="rtl"] [data-ag-settings-back="1"] {
        left: auto !important;
        right: 16px !important;
      }
      html[data-ag-layout="rtl"] [data-ag-settings-back="1"] svg,
      html[data-ag-layout="rtl"] [data-ag-settings-back="1"] .material-symbols-outlined {
        transform: scaleX(-1) !important;
      }
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"],
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] .text-left {
        direction: rtl !important;
        text-align: right !important;
      }
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] h1,
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] h2,
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] h3,
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] h4,
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] p,
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] label,
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] span.min-w-0 {
        text-align: right !important;
        unicode-bidi: plaintext !important;
      }
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] select {
        direction: rtl !important;
        text-align: right !important;
      }
      /* Keep action buttons (like "باز کردن تنظیمات سیستم") crisp & unclipped */
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] button {
        white-space: nowrap !important;
        flex-shrink: 0 !important;
      }
      /* Keep nav items full width and right-aligned */
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] button[data-testid^="settings-nav-item-"] {
        text-align: right !important;
        justify-content: flex-start !important;
      }
      /* Flip Settings search input icon to the right side */
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] [data-testid="settings-search-input"] {
        direction: rtl !important;
        text-align: right !important;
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
      /* Move Settings modal Close (×) button from top-right to top-left in mirrored RTL mode */
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] > button[aria-label*="Close" i],
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] > button[aria-label="بستن"],
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] button[data-testid="settings-close-button"],
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] button[aria-label="Close settings" i],
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] div:has(> [data-testid="settings-sidebar"]) > button,
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] [class*="absolute"][class*="top-"][class*="right-"]:has(svg),
      html[data-ag-layout="rtl"] [role="dialog"]:has([data-testid="settings-sidebar"]) > button[aria-label*="Close" i],
      html[data-ag-layout="rtl"] [role="dialog"]:has([data-testid="settings-sidebar"]) > button[aria-label="بستن"] {
        right: auto !important;
        left: 14px !important;
      }
      /* Keep switches, range sliders, kbd shortcuts, hex colors, code & numeric controls strictly LTR */
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] [role="switch"],
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] button[aria-checked],
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] input[type="range"],
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] input[type="number"],
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] input[type="color"],
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] kbd,
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] code,
      html[data-ag-layout="rtl"] [data-ag-settings-rtl="1"] pre {
        direction: ltr !important;
        text-align: left !important;
      }

      /* Harmonized mirrored Sidebar in RTL mode (aligned cleanly below the dedicated 40px titlebar band) */
      html[data-ag-layout="rtl"] [data-testid="sidebar-split"] [role="navigation"][aria-label="Sidebar"],
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] {
        direction: rtl !important;
        text-align: right !important;
        margin: 46px 10px 10px 8px !important;
        width: calc(100% - 18px) !important;
        max-width: calc(100% - 18px) !important;
        height: calc(100% - 56px) !important;
        box-sizing: border-box !important;
        overflow: hidden !important;
      }
      /* Only add a subtle divider line in docked (non-floating) default mode */
      ${!c.floatingSidebar ? `
      html[data-ag-layout="rtl"]:not([data-ag-global-theme]) [data-testid="sidebar-split"] [role="navigation"][aria-label="Sidebar"],
      html[data-ag-layout="rtl"][data-ag-global-theme="default"] [data-testid="sidebar-split"] [role="navigation"][aria-label="Sidebar"] {
        border-right: none !important;
        border-left: 1px solid var(--sidebar-border, rgba(255, 255, 255, 0.1)) !important;
      }
      ` : `
      html[data-ag-layout="rtl"]:not([data-ag-global-theme]) [data-testid="sidebar-split"] > div:has([data-testid="sidebar-sash"]),
      html[data-ag-layout="rtl"][data-ag-global-theme="default"] [data-testid="sidebar-split"] > div:has([data-testid="sidebar-sash"]),
      html[data-ag-layout="rtl"]:not([data-ag-global-theme]) [data-testid="sidebar-split"] > div:has([data-testid="sidebar-sash"])::before,
      html[data-ag-layout="rtl"][data-ag-global-theme="default"] [data-testid="sidebar-split"] > div:has([data-testid="sidebar-sash"])::before {
        background: transparent !important;
        border: none !important;
        box-shadow: none !important;
      }
      `}
      /* Prevent hard shadow clipping on the floating sidebar's left edge in mirrored mode */
      html[data-ag-layout="rtl"] [data-testid="sidebar-split"] > div:has(> [role="navigation"][aria-label="Sidebar"]),
      html[data-ag-layout="rtl"] [data-testid="sidebar-split"] > div:has([role="navigation"][aria-label="Sidebar"]) {
        overflow: visible !important;
      }
      /* Force top & bottom sidebar action buttons to align icon-right, label-right in RTL */
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] a[href="/"],
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="new-conversation-button"],
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="automations-button"],
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="plugins-button"],
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="sidebar-navigation-items"] a,
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="sidebar-navigation-items"] button,
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="settings-button"],
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] button[aria-label="Settings"],
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] button[aria-label="تنظیمات"],
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] > div:last-child button,
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] > div:last-child a {
        direction: rtl !important;
        display: flex !important;
        flex-direction: row !important;
        align-items: center !important;
        justify-content: flex-start !important;
        text-align: right !important;
        gap: 8px !important;
      }
      /* Keep virtualized Sidebar scroller strictly LTR-anchored with ZERO horizontal drift/clipping in RTL,
         while keeping every section header & conversation row RTL inside exact box bounds */
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-list-sidebar"],
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-sidebar-scroll-container="true"] {
        direction: ltr !important;
        overflow-x: hidden !important;
        overflow-y: auto !important;
        scrollbar-gutter: stable !important;
        width: 100% !important;
        max-width: 100% !important;
        box-sizing: border-box !important;
        padding-left: 0 !important;
        padding-right: 0 !important;
        margin-left: 0 !important;
        margin-right: 0 !important;
      }
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-list-sidebar"] > div {
        width: 100% !important;
        max-width: 100% !important;
        box-sizing: border-box !important;
        overflow-x: hidden !important;
      }
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-sidebar-section-drop-id],
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="section-header"],
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] div[style*="position: sticky"] {
        direction: rtl !important;
        text-align: right !important;
        left: 0 !important;
        right: 0 !important;
        width: 100% !important;
        max-width: 100% !important;
        box-sizing: border-box !important;
        margin-left: 0 !important;
        margin-right: 0 !important;
        overflow: hidden !important;
      }
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] div[class*="pl-5"]:has([data-testid="conversation-row-sidebar"]) {
        padding-left: 0 !important;
        padding-right: 4px !important;
      }
      /* Mirrored Sidebar hover preview cards (opened cleanly on the LEFT of the right Sidebar) */
      html[data-ag-layout="rtl"] [data-hover-card-popup][data-ag-sidebar-card-left="1"] {
        direction: rtl !important;
        text-align: right !important;
      }
      html[data-ag-layout="rtl"] [data-hover-card-popup][data-ag-sidebar-card-left="1"] * {
        unicode-bidi: plaintext;
      }
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] {
        direction: rtl !important;
        display: flex !important;
        flex-direction: row !important;
        align-items: center !important;
        justify-content: space-between !important;
        width: 100% !important;
        max-width: 100% !important;
        overflow: hidden !important;
        padding-right: 10px !important;
        padding-left: 8px !important;
        gap: 4px !important;
        box-sizing: border-box !important;
      }
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="section-header"] {
        padding-inline: 8px !important;
        box-sizing: border-box !important;
      }
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] [data-testid="sidebar-row-shortcut-badge"] {
        right: auto !important;
        left: 0 !important;
        padding-left: 0 !important;
        padding-right: 1.5rem !important;
      }
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] > a {
        flex: 1 1 0% !important;
        width: auto !important;
        min-width: 0 !important;
        display: flex !important;
        align-items: center !important;
        justify-content: flex-start !important;
        gap: 5px !important;
      }
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] span.truncate,
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] .truncate,
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] [data-ag-row-title="1"],
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="project-header"] span.truncate,
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] button[class*="group/headerbtn"] span.truncate {
        display: block !important;
        flex: 1 1 auto !important;
        min-width: 0 !important;
        text-align: right !important;
        unicode-bidi: plaintext !important;
        text-overflow: ellipsis !important;
        overflow: hidden !important;
        white-space: nowrap !important;
      }
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] [data-ag-row-title="1"][dir="rtl"] {
        direction: rtl !important;
        text-align: right !important;
      }
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] [data-ag-row-title="1"][dir="ltr"] {
        direction: ltr !important;
        text-align: right !important;
      }
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div.grow {
        flex: 1 1 0% !important;
        width: auto !important;
        min-width: 0 !important;
        max-width: none !important;
        overflow: hidden !important;
        padding-left: 2px !important;
        padding-right: 0 !important;
        display: flex !important;
        flex-direction: column !important;
        align-items: stretch !important;
        justify-content: center !important;
        gap: 1px !important;
        text-align: right !important;
      }
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div.grow > * {
        min-width: 0 !important;
        max-width: 100% !important;
        text-align: right !important;
      }
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div.grow > div {
        display: flex !important;
        flex-direction: row !important;
        align-items: center !important;
        justify-content: flex-start !important;
        gap: 4px !important;
        overflow: hidden !important;
        white-space: nowrap !important;
      }
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"]:hover div.grow {
        max-width: calc(100% - 70px) !important;
      }
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] > div.shrink-0,
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] > span.shrink-0 {
        flex: 0 0 auto !important;
        width: auto !important;
        margin-right: auto !important;
        margin-left: 0 !important;
      }
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-ag-row-time="1"] {
        direction: ltr !important;
        unicode-bidi: isolate !important;
        display: inline-block !important;
        width: auto !important;
        min-width: 22px !important;
        margin-right: 4px !important;
        margin-left: 2px !important;
        padding: 0 !important;
        flex: 0 0 auto !important;
        text-align: left !important;
        font-size: 11px !important;
        opacity: 0.65 !important;
        white-space: nowrap !important;
      }
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-ag-row-time-fa="1"] {
        direction: rtl !important;
        font-size: 10px !important;
        padding-left: 2px !important;
        padding-right: 2px !important;
        opacity: 0.78 !important;
      }
      /* Flip hover action boxes & gradients to the LEFT edge of sidebar rows in RTL */
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="project-header-actions"],
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div.absolute.right-1,
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div[class*="absolute"][class*="right-"],
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div.absolute.-right-1,
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div[class*="absolute"][class*="-right-"] {
        right: auto !important;
        left: 4px !important;
      }
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] .agy-row-actions,
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] .agy-row-actions,
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div.absolute.-right-1,
      html[data-ag-layout="rtl"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div[class*="absolute"][class*="-right-"] {
        right: auto !important;
        left: 4px !important;
        margin-left: 0 !important;
        margin-right: 0 !important;
        padding-left: 0 !important;
        padding-right: 18px !important;
        background: linear-gradient(270deg, transparent 0%, color-mix(in srgb, var(--primary) 7%, var(--sb-header-bg, #ffffff)) 28%, color-mix(in srgb, var(--primary) 7%, var(--sb-header-bg, #ffffff)) 100%) !important;
      }
      html[data-ag-layout="rtl"][data-ag-color-scheme="dark"] [role="navigation"][aria-label="Sidebar"] .agy-row-actions,
      html[data-ag-layout="rtl"][data-ag-color-scheme="dark"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] .agy-row-actions,
      html[data-ag-layout="rtl"][data-ag-color-scheme="dark"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div.absolute.-right-1,
      html[data-ag-layout="rtl"][data-ag-color-scheme="dark"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div[class*="absolute"][class*="-right-"],
      html[data-ag-layout="rtl"].theme-dark [role="navigation"][aria-label="Sidebar"] .agy-row-actions,
      html[data-ag-layout="rtl"].dark [role="navigation"][aria-label="Sidebar"] .agy-row-actions,
      html[data-ag-layout="rtl"] .theme-dark [role="navigation"][aria-label="Sidebar"] .agy-row-actions,
      html[data-ag-layout="rtl"] .dark [role="navigation"][aria-label="Sidebar"] .agy-row-actions,
      html[data-ag-layout="rtl"] .theme-dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] .agy-row-actions,
      html[data-ag-layout="rtl"] .dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] .agy-row-actions {
        background: linear-gradient(270deg, transparent 0%, color-mix(in srgb, var(--primary) 14%, var(--sb-header-bg, #18181b)) 28%, color-mix(in srgb, var(--primary) 14%, var(--sb-header-bg, #18181b)) 100%) !important;
      }
      /* Clean RTL bullet & ordered list indentation in chat */
      html[data-ag-layout="rtl"] ul:not([role="tablist"]):not([role="menu"]):not([class*="flex"]) {
        direction: rtl !important;
        padding-right: 1.6rem !important;
        padding-left: 0 !important;
        list-style-position: outside !important;
      }
      html[data-ag-layout="rtl"] ol:not([role="tablist"]):not([role="menu"]):not([class*="flex"]) {
        direction: rtl !important;
        padding-right: 1.85rem !important;
        padding-left: 0 !important;
        list-style-position: outside !important;
      }
      html[data-ag-layout="rtl"] #antigravity-ui-sidebar-btn {
        direction: rtl !important;
        justify-content: flex-start !important;
        text-align: right !important;
        width: 100% !important;
      }


      /* Group 6 verified 2.40+ selectors */
      html[data-ag-layout="rtl"] [data-testid="sidebar-split"],
      html[data-ag-layout="rtl"] [data-testid="aux-pane-split"] {
        flex-direction: row-reverse !important;
        direction: ltr !important;
      }
      html[data-ag-layout="rtl"] .agy-turn-nav {
        right: auto !important;
        left: 4px !important;
      }
` : '';

  const forceRtlCSS = forceRTL ? `

    .prose > *:not(pre):not(code):not(blockquote), 

    [data-testid="chat-message"] > *:not(pre):not(code):not(blockquote), 

    .markdown-body > *:not(pre):not(code):not(blockquote), 

    .leading-relaxed > *:not(pre):not(code):not(blockquote),

    [data-testid="planner-response-text"] > *:not(pre):not(code):not(blockquote),

    [data-testid="user-input-step"] .agy-user-bubble,

    [data-testid="user-input-step"] .agy-user-bubble-frame,

    [data-testid="user-input-step"] [data-testid="user-message-content"],

    [data-testid="user-input-step"] [data-quotable="true"],

    [data-testid="user-input-step"] .prose,

    [data-testid="user-input-step"] p,

    [data-testid="user-input-step"] span:not([class*="icon"]):not(svg *):not(.inline-pill):not(.inline-pill *):not(.context-scope-mention):not(.context-scope-mention *),

    [data-testid="ask-question-header-text"],

    [data-testid="ask-question-header-text"] *,

    [data-testid="ask-question-option"],

    [data-testid="ask-question-option"] *,

    [data-testid="ask-question-option-hover-card"],

    label[for*="__write_in__"],

    label[for*="__write_in__"] * {

      direction: rtl !important;

      text-align: right !important;

      unicode-bidi: isolate !important;

    }



    /* User Message Container: MUST remain LTR flexbox so justify-end keeps bubble on the right */

    [data-testid="user-input-step"],

    [data-testid="user-input-step"] > .flex,

    [data-testid="user-input-step"] .justify-end,

    [data-testid="user-input-step"] .items-end,

    [data-testid="user-input-step"] .group\\/user-input-step {

      direction: ltr !important;

    }

  ` : `

    /* Keep user message container on the right in standard mode as well */

    [data-testid="user-input-step"],

    [data-testid="user-input-step"] > .flex,

    [data-testid="user-input-step"] .justify-end,

    [data-testid="user-input-step"] .items-end {

      direction: ltr !important;

    }

  `;



  const darkShadow = darkBubbleOverride ? darkBubbleOverride.shadow : getShadowCSS(globalTheme, darkBorder, 'dark');

  const lightShadow = lightBubbleOverride ? lightBubbleOverride.shadow : getShadowCSS(globalTheme, lightBorder, 'light');



    let softGlassRules = '';



  if (isLightSoft) {

    softGlassRules += `

      body:not(.theme-dark):not(.dark) [data-testid="user-input-step"] [data-testid="lifted-context-menu-trigger"] > div,

      body:not(.theme-dark):not(.dark) [data-testid="user-input-step"] .bg-card:not(.user-input-buttons-container),

      body:not(.theme-dark):not(.dark) [data-testid="user-input-step"] > .w-full > div > .bg-card,

      .theme-light [data-testid="user-input-step"] [data-testid="lifted-context-menu-trigger"] > div,

      .theme-light [data-testid="user-input-step"] .bg-card:not(.user-input-buttons-container),

      .theme-light [data-testid="user-input-step"] > .w-full > div > .bg-card {

        isolation: isolate !important;

        backdrop-filter: blur(20px) saturate(155%) !important;

        -webkit-backdrop-filter: blur(20px) saturate(155%) !important;

        transform: translateZ(0) !important;

        overflow: hidden !important;

      }

      body:not(.theme-dark):not(.dark) [data-testid="user-input-step"] [data-testid="lifted-context-menu-trigger"] > div::before,

      body:not(.theme-dark):not(.dark) [data-testid="user-input-step"] .bg-card:not(.user-input-buttons-container)::before,

      body:not(.theme-dark):not(.dark) [data-testid="user-input-step"] > .w-full > div > .bg-card::before,

      .theme-light [data-testid="user-input-step"] [data-testid="lifted-context-menu-trigger"] > div::before,

      .theme-light [data-testid="user-input-step"] .bg-card:not(.user-input-buttons-container)::before,

      .theme-light [data-testid="user-input-step"] > .w-full > div > .bg-card::before {

        content: "" !important;

        position: absolute !important;

        z-index: 0 !important;

        pointer-events: none !important;

        top: 1px !important;

        left: 2% !important;

        right: 2% !important;

        height: 52% !important;

        border-radius: 12px 12px 48% 48% / 10px 10px 36% 36% !important;

        background: linear-gradient(180deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.12) 35%, transparent 100%) !important;

        filter: blur(0.25px) !important;

      }

      body:not(.theme-dark):not(.dark) [data-testid="user-input-step"] [data-testid="lifted-context-menu-trigger"] > div::after,

      body:not(.theme-dark):not(.dark) [data-testid="user-input-step"] .bg-card:not(.user-input-buttons-container)::after,

      body:not(.theme-dark):not(.dark) [data-testid="user-input-step"] > .w-full > div > .bg-card::after,

      .theme-light [data-testid="user-input-step"] [data-testid="lifted-context-menu-trigger"] > div::after,

      .theme-light [data-testid="user-input-step"] .bg-card:not(.user-input-buttons-container)::after,

      .theme-light [data-testid="user-input-step"] > .w-full > div > .bg-card::after {

        content: "" !important;

        position: absolute !important;

        inset: 0 !important;

        z-index: 0 !important;

        pointer-events: none !important;

        border-radius: inherit !important;

        background: radial-gradient(ellipse at 8% 0%, rgba(255,255,255,0.25), transparent 40%), radial-gradient(ellipse at 100% 100%, rgba(106,157,247,0.12), transparent 45%) !important;

        box-shadow: inset 0 0 0 1px rgba(255,255,255,0.24), inset 0 -7px 16px rgba(126,166,228,0.055) !important;

      }

      .theme-light [data-testid="user-input-step"] [data-quotable="true"],

      .theme-light [data-testid="user-input-step"] .whitespace-pre-wrap {

        text-shadow: 0 1px 0 rgba(255,255,255,0.9) !important;

      }

    `;

  } else {

    softGlassRules += `

      body:not(.theme-dark):not(.dark) [data-testid="user-input-step"] [data-testid="lifted-context-menu-trigger"] > div::before,

      body:not(.theme-dark):not(.dark) [data-testid="user-input-step"] .bg-card:not(.user-input-buttons-container)::before,

      body:not(.theme-dark):not(.dark) [data-testid="user-input-step"] > .w-full > div > .bg-card::before,

      body:not(.theme-dark):not(.dark) [data-testid="user-input-step"] [data-testid="lifted-context-menu-trigger"] > div::after,

      body:not(.theme-dark):not(.dark) [data-testid="user-input-step"] .bg-card:not(.user-input-buttons-container)::after,

      body:not(.theme-dark):not(.dark) [data-testid="user-input-step"] > .w-full > div > .bg-card::after,

      .theme-light [data-testid="user-input-step"] [data-testid="lifted-context-menu-trigger"] > div::before,

      .theme-light [data-testid="user-input-step"] .bg-card:not(.user-input-buttons-container)::before,

      .theme-light [data-testid="user-input-step"] > .w-full > div > .bg-card::before,

      .theme-light [data-testid="user-input-step"] [data-testid="lifted-context-menu-trigger"] > div::after,

      .theme-light [data-testid="user-input-step"] .bg-card:not(.user-input-buttons-container)::after,

      .theme-light [data-testid="user-input-step"] > .w-full > div > .bg-card::after {

        content: none !important;

        display: none !important;

      }

    `;

  }



  if (isDarkSoft) {

    softGlassRules += `

      body.theme-dark [data-testid="user-input-step"] [data-testid="lifted-context-menu-trigger"] > div,

      body.theme-dark [data-testid="user-input-step"] .bg-card:not(.user-input-buttons-container),

      body.theme-dark [data-testid="user-input-step"] > .w-full > div > .bg-card,

      body.dark [data-testid="user-input-step"] [data-testid="lifted-context-menu-trigger"] > div,

      body.dark [data-testid="user-input-step"] .bg-card:not(.user-input-buttons-container),

      body.dark [data-testid="user-input-step"] > .w-full > div > .bg-card {

        isolation: isolate !important;

        backdrop-filter: blur(20px) saturate(155%) !important;

        -webkit-backdrop-filter: blur(20px) saturate(155%) !important;

        transform: translateZ(0) !important;

        overflow: hidden !important;

      }

      body.theme-dark [data-testid="user-input-step"] [data-testid="lifted-context-menu-trigger"] > div::before,

      body.theme-dark [data-testid="user-input-step"] .bg-card:not(.user-input-buttons-container)::before,

      body.theme-dark [data-testid="user-input-step"] > .w-full > div > .bg-card::before,

      body.dark [data-testid="user-input-step"] [data-testid="lifted-context-menu-trigger"] > div::before,

      body.dark [data-testid="user-input-step"] .bg-card:not(.user-input-buttons-container)::before,

      body.dark [data-testid="user-input-step"] > .w-full > div > .bg-card::before {

        content: "" !important;

        position: absolute !important;

        z-index: 0 !important;

        pointer-events: none !important;

        top: 1px !important;

        left: 2% !important;

        right: 2% !important;

        height: 52% !important;

        border-radius: 12px 12px 48% 48% / 10px 10px 36% 36% !important;

        background: linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 40%, transparent 100%) !important;

        filter: blur(0.25px) !important;

      }

      body.theme-dark [data-testid="user-input-step"] [data-testid="lifted-context-menu-trigger"] > div::after,

      body.theme-dark [data-testid="user-input-step"] .bg-card:not(.user-input-buttons-container)::after,

      body.theme-dark [data-testid="user-input-step"] > .w-full > div > .bg-card::after,

      body.dark [data-testid="user-input-step"] [data-testid="lifted-context-menu-trigger"] > div::after,

      body.dark [data-testid="user-input-step"] .bg-card:not(.user-input-buttons-container)::after,

      body.dark [data-testid="user-input-step"] > .w-full > div > .bg-card::after {

        content: "" !important;

        position: absolute !important;

        inset: 0 !important;

        z-index: 0 !important;

        pointer-events: none !important;

        border-radius: inherit !important;

        background: radial-gradient(ellipse at 8% 0%, rgba(255,255,255,0.15), transparent 37%), radial-gradient(ellipse at 100% 100%, rgba(59,130,246,0.12), transparent 42%), linear-gradient(120deg, transparent 28%, rgba(255,255,255,0.08) 49%, transparent 68%) !important;

        box-shadow: inset 0 0 0 1px rgba(255,255,255,0.1), inset 0 -7px 16px rgba(0,0,0,0.3) !important;

      }

    `;

  } else {

    softGlassRules += `

      body.theme-dark [data-testid="user-input-step"] [data-testid="lifted-context-menu-trigger"] > div::before,

      body.theme-dark [data-testid="user-input-step"] .bg-card:not(.user-input-buttons-container)::before,

      body.theme-dark [data-testid="user-input-step"] > .w-full > div > .bg-card::before,

      body.theme-dark [data-testid="user-input-step"] [data-testid="lifted-context-menu-trigger"] > div::after,

      body.theme-dark [data-testid="user-input-step"] .bg-card:not(.user-input-buttons-container)::after,

      body.theme-dark [data-testid="user-input-step"] > .w-full > div > .bg-card::after,

      body.dark [data-testid="user-input-step"] [data-testid="lifted-context-menu-trigger"] > div::before,

      body.dark [data-testid="user-input-step"] .bg-card:not(.user-input-buttons-container)::before,

      body.dark [data-testid="user-input-step"] > .w-full > div > .bg-card::before,

      body.dark [data-testid="user-input-step"] [data-testid="lifted-context-menu-trigger"] > div::after,

      body.dark [data-testid="user-input-step"] .bg-card:not(.user-input-buttons-container)::after,

      body.dark [data-testid="user-input-step"] > .w-full > div > .bg-card::after {

        content: none !important;

        display: none !important;

      }

    `;

  }



  const userMsgCSS = userMsgEnabled ? `

    :root, body, body.light, body.theme-light {

      --user-msg-bg: ${lightBg};

      --user-msg-text: ${lightText};

      --user-msg-border-color: ${lightBorder};

      --user-msg-border-width: ${lightBorderWidth}px;

      --user-msg-border-radius: ${lightBorderRadius}px;

      --user-msg-shadow: ${lightShadow};

    }

    body.dark, body.theme-dark, body.dark-theme, body.vscode-dark, :root.dark, .dark {

      --user-msg-bg: ${darkBg};

      --user-msg-text: ${darkText};

      --user-msg-border-color: ${darkBorder};

      --user-msg-border-width: ${darkBorderWidth}px;

      --user-msg-border-radius: ${darkBorderRadius}px;

      --user-msg-shadow: ${darkShadow};

    }

    [data-testid="user-input-step"] {
      position: relative !important;
      z-index: 10 !important;
      padding-bottom: 6px !important;
      margin-bottom: 2px !important;
    }

    /* Outer frame transparent so only user-message-bubble renders the styled card */
    [data-testid="user-input-step"] .agy-user-bubble-frame,
    [data-testid="user-input-step"] .bg-card-border {
      background: transparent !important;
      padding: 0 !important;
      border: none !important;
      box-shadow: none !important;
      border-radius: var(--user-msg-border-radius, 14px) !important;
      overflow: visible !important;
    }

    ${softGlassRules}

    [data-testid="user-input-step"] [data-testid="user-message-bubble"],
    [data-testid="user-input-step"] .agy-user-bubble {
      background: var(--user-msg-bg) !important;
      border: var(--user-msg-border-width) solid var(--user-msg-border-color) !important;
      box-shadow: var(--user-msg-shadow) !important;
      color: var(--user-msg-text) !important;
      border-radius: var(--user-msg-border-radius, 14px) !important;
      position: relative !important;
      z-index: 2 !important;
      transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.22s ease, filter 0.2s ease !important;
    }

    [data-testid="user-input-step"] [data-testid="user-message-bubble"]:hover,
    [data-testid="user-input-step"] .agy-user-bubble:hover {
      transform: translateY(-2px) !important;
      filter: brightness(1.02);
    }

    [data-testid="user-input-step"] [data-testid="user-message-bubble"]:active,
    [data-testid="user-input-step"] .agy-user-bubble:active {
      transform: scale(0.985) !important;
    }

    [data-testid="user-input-step"] [data-testid="user-message-content"],
    [data-testid="user-input-step"] .whitespace-pre-wrap,
    [data-testid="user-input-step"] [data-quotable="true"],
    [data-testid="user-input-step"] p,
    [data-testid="user-input-step"] span:not(.text-muted-foreground) {
      color: var(--user-msg-text) !important;
    }

    /* Smart BiDi Alignment for User Message Text (Zero artificial right-padding gap) */
    [data-testid="user-input-step"] [data-testid="user-message-content"]:not([dir="rtl"]):not([dir="ltr"]),
    [data-testid="user-input-step"] [data-quotable="true"]:not([dir="rtl"]):not([dir="ltr"]),
    [data-testid="user-input-step"] .whitespace-pre-wrap:not([dir="rtl"]):not([dir="ltr"]) {
      unicode-bidi: plaintext !important;
      padding-right: 0 !important;
    }
    [data-testid="user-input-step"][dir="rtl"] [data-testid="user-message-content"],
    [data-testid="user-input-step"] [dir="rtl"][data-testid="user-message-content"],
    [data-testid="user-input-step"] [dir="rtl"] [data-quotable="true"],
    [data-testid="user-input-step"] [data-quotable="true"][dir="rtl"],
    [data-testid="user-input-step"] [dir="rtl"] .whitespace-pre-wrap,
    [data-testid="user-input-step"] .whitespace-pre-wrap[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      unicode-bidi: isolate !important;
      padding-right: 0 !important;
    }

    /* Harmonized Action Toolbar (positioned outside bubble in 2.38.0) */
    [data-testid="user-input-step"] [data-testid="user-message-actions"] button {
      color: var(--foreground) !important;
      opacity: 0.72 !important;
      transition: all 0.15s ease !important;
      border-radius: 9999px !important;
    }
    [data-testid="user-input-step"] [data-testid="user-message-actions"] button:hover {
      opacity: 1 !important;
      background-color: color-mix(in srgb, var(--primary) 10%, transparent) !important;
    }

  ` : '';



  const lightInputBg = isLightClay ? 'linear-gradient(145deg, #f0f6ff 0%, #e2ecfa 100%)' :

                       (isLightSoft ? 'rgba(255, 255, 255, 0.92)' :

                       (isLight3D ? 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)' :

                       (isLightGlow ? '#ffffff' : 'transparent')));



  const darkInputBg = isDarkClay ? 'linear-gradient(145deg, #1e2638 0%, #141b29 100%)' :

                      (isDarkSoft ? 'rgba(24, 32, 47, 0.88)' :

                      (isDark3D ? 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)' :

                      (isDarkGlow ? '#0b101b' : 'transparent')));



  const lightInputBorder = isLightClay ? 'rgba(255, 255, 255, 0.95)' :

                           (isLightSoft ? 'rgba(148, 163, 184, 0.28)' :

                           (isLight3D ? '#94a3b8' :

                           (isLightGlow ? 'rgba(56, 189, 248, 0.8)' : lightBorder)));



  const darkInputBorder = isDarkClay ? 'rgba(147, 197, 253, 0.24)' :

                          (isDarkSoft ? 'rgba(255, 255, 255, 0.14)' :

                          (isDark3D ? '#334155' :

                          (isDarkGlow ? 'rgba(56, 189, 248, 0.8)' : darkBorder)));



  const lightInputShadow = isLightClay ? lightShadow :

                           (isLightSoft ? '0 10px 28px rgba(67, 105, 169, 0.10), 0 2px 6px rgba(64, 101, 163, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.95)' :

                           (isLight3D ? '0 5px 0 #cbd5e1, 0 12px 24px rgba(15, 23, 42, 0.12), inset 0 1.5px 0 #ffffff' :

                           (isLightGlow ? '0 0 0 1.5px rgba(56, 189, 248, 0.6), 0 0 20px rgba(56, 189, 248, 0.2)' :

                           (userMsgLight.shadow === 'none' ? 'none' : lightShadow))));



  const darkInputShadow = isDarkClay ? darkShadow :

                          (isDarkSoft ? '0 10px 28px rgba(0, 0, 0, 0.35), 0 2px 6px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.12)' :

                          (isDark3D ? '0 5px 0 #020617, 0 14px 28px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.15)' :

                          (isDarkGlow ? '0 0 0 1.5px rgba(56, 189, 248, 0.6), 0 0 25px rgba(56, 189, 248, 0.3)' :

                          (userMsgDark.shadow === 'none' ? 'none' : darkShadow))));



  const inputBoxCSS = inputBoxEnabled ? `

    :root, body, body.light, body.theme-light {

      --input-box-bg: ${lightInputBg};

      --input-box-border-color: ${lightInputBorder};

      --input-box-border-width: ${isLightSoft ? '1' : lightBorderWidth}px;

      --input-box-shadow: ${lightInputShadow};

      --input-box-radius: 18px;

    }

    body.dark, body.theme-dark, body.dark-theme, body.vscode-dark, :root.dark, .dark {

      --input-box-bg: ${darkInputBg};

      --input-box-border-color: ${darkInputBorder};

      --input-box-border-width: ${isDarkSoft ? '1' : darkBorderWidth}px;

      --input-box-shadow: ${darkInputShadow};

      --input-box-radius: 18px;

    }

    /* Outer surface-composer frame transparent; single clean card on .surface-composer-card */
    [id="antigravity.agentSidePanelInputBox"].surface-composer,
    [data-testid="agent-input-box"].surface-composer,
    [id*="agentSidePanelInputBox"]:not([data-testid*="floating-composer"]).surface-composer {
      background: transparent !important;
      border: none !important;
      box-shadow: none !important;
      padding: 0 !important;
      overflow: visible !important;
    }

    [id="antigravity.agentSidePanelInputBox"] .surface-composer-card,
    [data-testid="agent-input-box"] .surface-composer-card,
    [id*="agentSidePanelInputBox"]:not([data-testid*="floating-composer"]) .surface-composer-card {
      border: var(--input-box-border-width) solid var(--input-box-border-color) !important;
      box-shadow: var(--input-box-shadow) !important;
      background: var(--input-box-bg) !important;
      border-radius: var(--input-box-radius, 18px) !important;
      transition: box-shadow 0.2s ease, border-color 0.2s ease !important;
    }

    [id*="agentSidePanelInputBox"] [data-testid="holiday-frost-dismiss-button"],
    [id*="agentSidePanelInputBox"] [data-testid*="quota"] {
      z-index: 20 !important;
    }

    [id*="agentSidePanelInputBox"] [role="listbox"],
    [id*="agentSidePanelInputBox"] div.bottom-full,
    [id*="agentSidePanelInputBox"] div[role="listbox"] {
      background-color: var(--card) !important;
      backdrop-filter: blur(20px) !important;
      -webkit-backdrop-filter: blur(20px) !important;
      opacity: 1 !important;
    }

  ` : '';



  const cssText = `

      ${extraFontRules}



      /* Compact Sidebar Resizer Support */

      div:has([role="navigation"][aria-label="Sidebar"]) {

        min-width: 0 !important;

      }





      /* Typography & Fonts - Strict BiDi Scoped Application */

      :root, :host, html, body,

      .prose, .prose p, .prose span:not(pre *):not(code *), .prose li,

      [data-testid="chat-message"], [data-testid="chat-message"] p,

      [data-testid="chat-message"] span:not(pre *):not(code *),

      .markdown-body, .markdown-body p,

      .markdown-body span:not(pre *):not(code *),

      .leading-relaxed, .leading-relaxed p,

      [data-testid="user-input-step"], [data-testid="user-input-step"] p,

      [data-testid="user-input-step"] span:not(pre *):not(code *),

      [contenteditable="true"], [data-lexical-text="true"],

      p, li, h1, h2, h3, h4, h5, h6 {

        font-family: ${appFontStack} !important;

        -webkit-font-smoothing: antialiased !important;

        -moz-osx-font-smoothing: grayscale !important;

        text-rendering: optimizeLegibility !important;

      }

      .prose, .prose p, .prose li, [data-testid="chat-message"], [data-testid="chat-message"] p,

      .markdown-body, .markdown-body p, .leading-relaxed, .leading-relaxed p,

      [data-testid="user-input-step"], [contenteditable="true"], [data-lexical-text="true"] {

        font-size: ${fs}px !important;

      }

      .leading-relaxed, .prose p, .prose li, [data-testid="chat-message"] p,

      [data-testid="user-input-step"], [contenteditable="true"] {

        line-height: ${lh} !important;

      }



      /* Plaintext Direction Isolation */

      p, h1, h2, h3, h4, h5, h6, ul, ol, .prose > *, [data-testid="chat-message"] > * {

        unicode-bidi: plaintext;

        text-align: start;

      }

      ${smartRtlCSS}

      ${forceRtlCSS}
      ${persianUiCommonCSS}
      ${mirroredLayoutCSS}

/* Multi-Choice Questions (ask_question) BiDi & RTL Support */

      [data-testid="ask-question-header-text"],

      [data-testid="ask-question-header-text"] p,

      [data-testid="ask-question-header-text"] span,

      [data-testid="ask-question-option"] > span,

      [data-testid="ask-question-option-hover-card"],

      [data-testid="ask-question-writein"],

      label[for*="__write_in__"] span {

        unicode-bidi: plaintext !important;

        text-align: start;

      }



      [data-testid="ask-question-option"][dir="rtl"],

      [data-testid="ask-question-option"]:dir(rtl),

      [dir="rtl"] [data-testid="ask-question-option"] {

        direction: rtl !important;

        text-align: right !important;

      }



      [data-testid="ask-question-option"][dir="rtl"] > span,

      [data-testid="ask-question-option"]:dir(rtl) > span,

      [dir="rtl"] [data-testid="ask-question-option"] > span {

        text-align: right !important;

        unicode-bidi: isolate !important;

      }



      [data-testid="ask-question-header-text"][dir="rtl"],

      [data-testid="ask-question-header-text"]:dir(rtl),

      [dir="rtl"] [data-testid="ask-question-header-text"] {

        direction: rtl !important;

        text-align: right !important;

      }



      label[for*="__write_in__"][dir="rtl"],

      label[for*="__write_in__"]:dir(rtl),

      [dir="rtl"] label[for*="__write_in__"] {

        direction: rtl !important;

        text-align: right !important;

      }



      /* RTL List Indent */

      ul:not(#_)[dir="rtl"], [dir="rtl"] ul:not(#_) {

        padding-left: 0 !important;

        padding-right: 1.6rem !important;

        list-style-position: outside !important;

      }

      ol:not(#_)[dir="rtl"], [dir="rtl"] ol:not(#_) {

        padding-left: 0 !important;

        padding-right: 1.85rem !important;

        list-style-position: outside !important;

      }



      /* Modern Translucent Blockquote & Quoted Reply Styling */
      blockquote::before,
      blockquote::after,
      .prose blockquote::before,
      .prose blockquote::after,
      .markdown-body blockquote::before,
      .markdown-body blockquote::after {
        display: none !important;
        content: none !important;
      }

      blockquote,
      .prose blockquote,
      [data-testid="chat-message"] blockquote,
      .markdown-body blockquote {
        background: color-mix(in srgb, var(--accent, #3b82f6) 13%, #ffffff) !important;
        margin: 14px 0 !important;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.03) !important;
        backdrop-filter: blur(6px) !important;
        -webkit-backdrop-filter: blur(6px) !important;
        color: inherit !important;
        transition: background-color 0.2s ease, border-color 0.2s ease !important;
      }

      /* RTL Blockquote (Persian): Accent Bar on RIGHT, Flat on the Right, Rounded on the Left */
      blockquote[dir="rtl"],
      blockquote[data-rtl="true"] {
        direction: rtl !important;
        text-align: right !important;
        border-left: 1px solid color-mix(in srgb, var(--accent, #3b82f6) 22%, transparent) !important;
        border-top: 1px solid color-mix(in srgb, var(--accent, #3b82f6) 22%, transparent) !important;
        border-bottom: 1px solid color-mix(in srgb, var(--accent, #3b82f6) 22%, transparent) !important;
        border-right: 4px solid var(--accent, #3b82f6) !important;
        border-radius: 10px 0 0 10px !important;
        padding: 11px 18px 11px 16px !important;
      }
      .theme-dark blockquote,
      .theme-dark .prose blockquote,
      .theme-dark [data-testid="chat-message"] blockquote,
      .dark blockquote {
        background: color-mix(in srgb, var(--accent, #3b82f6) 18%, #141c2c) !important;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25) !important;
      }
      .theme-dark blockquote[dir="rtl"],
      .theme-dark blockquote[data-rtl="true"],
      .dark blockquote[dir="rtl"],
      .dark blockquote[data-rtl="true"] {
        border-left: 1px solid rgba(96, 165, 250, 0.22) !important;
        border-top: 1px solid rgba(96, 165, 250, 0.22) !important;
        border-bottom: 1px solid rgba(96, 165, 250, 0.22) !important;
        border-right: 4px solid #60a5fa !important;
      }

      /* LTR Blockquote (English): Accent Bar on LEFT, Flat on the Left, Rounded on the Right */
      blockquote[dir="ltr"],
      blockquote:not([dir="rtl"]):not([data-rtl="true"]) {
        direction: ltr !important;
        text-align: left !important;
        border-right: 1px solid color-mix(in srgb, var(--accent, #3b82f6) 22%, transparent) !important;
        border-top: 1px solid color-mix(in srgb, var(--accent, #3b82f6) 22%, transparent) !important;
        border-bottom: 1px solid color-mix(in srgb, var(--accent, #3b82f6) 22%, transparent) !important;
        border-left: 4px solid var(--accent, #3b82f6) !important;
        border-radius: 0 10px 10px 0 !important;
        padding: 11px 16px 11px 18px !important;
      }
      .theme-dark blockquote[dir="ltr"],
      .theme-dark blockquote:not([dir="rtl"]):not([data-rtl="true"]),
      .dark blockquote[dir="ltr"],
      .dark blockquote:not([dir="rtl"]):not([data-rtl="true"]) {
        border-right: 1px solid rgba(96, 165, 250, 0.22) !important;
        border-top: 1px solid rgba(96, 165, 250, 0.22) !important;
        border-bottom: 1px solid rgba(96, 165, 250, 0.22) !important;
        border-left: 4px solid #60a5fa !important;
      }

      /* --- QUOTED REPLY / CONTEXT PILL (نقل قول درون پیامی و در اینپوت) --- */
      .inline-pill,
      [data-uri*="quote"],
      .context-scope-mention,
      [data-quotable-inline="true"] {
        display: inline-flex !important;
        align-items: center !important;
        gap: 6px !important;
        vertical-align: middle !important;
        border-radius: 8px !important;
        padding: 2px 8px !important;
        margin: 2px 2px 4px 2px !important;
        font-size: 12.5px !important;
        font-weight: 500 !important;
        line-height: 1.4 !important;
        cursor: pointer !important;
        transition: all 0.15s ease !important;
        white-space: nowrap !important;
        max-width: 100% !important;
        direction: rtl !important;
        unicode-bidi: isolate !important;
      }
      [data-ag-fa-ltr="1"] {
        direction: ltr !important;
        unicode-bidi: isolate !important;
      }

      /* Pill in Normal View */
      :root .inline-pill,
      body.light .inline-pill,
      [data-uri*="quote"] {
        background: color-mix(in srgb, var(--primary) 10%, #ffffff) !important;
        color: var(--primary) !important;
        border: 1px solid color-mix(in srgb, var(--primary) 22%, transparent) !important;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04) !important;
      }
      :root .inline-pill:hover,
      body.light .inline-pill:hover,
      [data-uri*="quote"]:hover {
        background: color-mix(in srgb, var(--primary) 18%, #ffffff) !important;
        border-color: color-mix(in srgb, var(--primary) 35%, transparent) !important;
      }

      .theme-dark .inline-pill,
      .dark .inline-pill,
      .theme-dark [data-uri*="quote"],
      .dark [data-uri*="quote"] {
        background: color-mix(in srgb, var(--primary) 22%, #1e2433) !important;
        color: #93c5fd !important;
        border: 1px solid color-mix(in srgb, var(--primary) 35%, transparent) !important;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25) !important;
      }
      .theme-dark .inline-pill:hover,
      .dark .inline-pill:hover,
      .theme-dark [data-uri*="quote"]:hover,
      .dark [data-uri*="quote"]:hover {
        background: color-mix(in srgb, var(--primary) 32%, #1e2433) !important;
        border-color: color-mix(in srgb, var(--primary) 50%, transparent) !important;
      }

      /* Inside User Message Bubble (Harmonious Contrast) */
      [data-testid="user-input-step"] .inline-pill,
      [data-testid="user-input-step"] [data-uri*="quote"],
      [data-testid="user-input-step"] .context-scope-mention {
        background: rgba(255, 255, 255, 0.45) !important;
        border: 1px solid rgba(255, 255, 255, 0.75) !important;
        color: inherit !important;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05) !important;
      }
      .theme-dark [data-testid="user-input-step"] .inline-pill,
      .dark [data-testid="user-input-step"] .inline-pill,
      .theme-dark [data-testid="user-input-step"] [data-uri*="quote"],
      .dark [data-testid="user-input-step"] [data-uri*="quote"] {
        background: rgba(255, 255, 255, 0.14) !important;
        border: 1px solid rgba(255, 255, 255, 0.25) !important;
        color: #f1f5f9 !important;
      }

      .inline-pill svg,
      [data-uri*="quote"] svg {
        width: 14px !important;
        height: 14px !important;
        flex-shrink: 0 !important;
        color: currentColor !important;
        margin-inline-end: 2px !important;
      }



      /* Monospace Code Isolation - Dedicated Font & Direction Guard */

      pre:not([data-agy-code-rtl="true"]),
      code:not([data-agy-code-rtl="true"]):not([data-agy-code-rtl="true"] *),
      pre:not([data-agy-code-rtl="true"]) *:not([data-agy-code-rtl="true"]):not([data-agy-code-rtl="true"] *),
      code:not([data-agy-code-rtl="true"]):not([data-agy-code-rtl="true"] *) *,

      .prose pre:not([data-agy-code-rtl="true"]),
      .prose code:not([data-agy-code-rtl="true"]):not([data-agy-code-rtl="true"] *),
      .prose pre:not([data-agy-code-rtl="true"]) *:not([data-agy-code-rtl="true"]):not([data-agy-code-rtl="true"] *),
      .prose code:not([data-agy-code-rtl="true"]):not([data-agy-code-rtl="true"] *) *,

      [data-testid="chat-message"] pre:not([data-agy-code-rtl="true"]),
      [data-testid="chat-message"] code:not([data-agy-code-rtl="true"]):not([data-agy-code-rtl="true"] *),
      [data-testid="chat-message"] pre:not([data-agy-code-rtl="true"]) *:not([data-agy-code-rtl="true"]):not([data-agy-code-rtl="true"] *),
      [data-testid="chat-message"] code:not([data-agy-code-rtl="true"]):not([data-agy-code-rtl="true"] *) *,

      .markdown-body pre:not([data-agy-code-rtl="true"]),
      .markdown-body code:not([data-agy-code-rtl="true"]):not([data-agy-code-rtl="true"] *),
      .markdown-body pre:not([data-agy-code-rtl="true"]) *:not([data-agy-code-rtl="true"]):not([data-agy-code-rtl="true"] *),
      .markdown-body code:not([data-agy-code-rtl="true"]):not([data-agy-code-rtl="true"] *) *,

      .code-line, .code-line *,
      .monaco-editor, .monaco-editor * {

        unicode-bidi: isolate !important;

        direction: ltr !important;

        text-align: left !important;

        font-family: ${appCodeStack}, 'AppPersianFont' !important;

      }

      ${(isRTL || forceRTL) ? `
      /* Keep Code Card Header Bar strictly LTR (Language badge on left, buttons on right) */
      pre[data-agy-code-rtl="true"] > div.rounded-xl > div:first-child,
      pre[data-agy-code-rtl="true"] > div.rounded-xl > div:first-child * {

        direction: ltr !important;

        text-align: left !important;

        unicode-bidi: isolate !important;

      }

      /* Smart RTL for Persian/Arabic Code & Text Boxes (Block container + Code) */
      pre[data-agy-code-rtl="true"] > div.rounded-xl > div:not(:first-child),
      pre[data-agy-code-rtl="true"] > code,
      pre[data-agy-code-rtl="true"]:not(:has(> div.rounded-xl)),
      [data-testid="chat-message"] pre[data-agy-code-rtl="true"] > div.rounded-xl > div:not(:first-child),
      [data-testid="chat-message"] pre[data-agy-code-rtl="true"] > code,
      .prose pre[data-agy-code-rtl="true"] > div.rounded-xl > div:not(:first-child),
      .prose pre[data-agy-code-rtl="true"] > code,
      .markdown-body pre[data-agy-code-rtl="true"] > div.rounded-xl > div:not(:first-child),
      .markdown-body pre[data-agy-code-rtl="true"] > code,
      [data-agy-code-rtl="true"] {

        direction: rtl !important;

        text-align: right !important;

        unicode-bidi: isolate !important;

        font-family: ${appCodeStack}, ${appFontStack} !important;

      }

      pre[data-agy-code-rtl="true"] > div.rounded-xl > div:not(:first-child) *,
      pre[data-agy-code-rtl="true"] > code *,
      pre[data-agy-code-rtl="true"]:not(:has(> div.rounded-xl)) *,
      [data-testid="chat-message"] pre[data-agy-code-rtl="true"] > div.rounded-xl > div:not(:first-child) *,
      [data-testid="chat-message"] pre[data-agy-code-rtl="true"] > code *,
      .prose pre[data-agy-code-rtl="true"] > div.rounded-xl > div:not(:first-child) *,
      .prose pre[data-agy-code-rtl="true"] > code *,
      .markdown-body pre[data-agy-code-rtl="true"] > div.rounded-xl > div:not(:first-child) *,
      .markdown-body pre[data-agy-code-rtl="true"] > code *,
      [data-agy-code-rtl="true"] * {

        direction: inherit !important;

        text-align: inherit !important;

        unicode-bidi: normal !important;

        font-family: inherit !important;

      }
      ` : ''}



      /* Compact Sidebar Density (Pure visual spacing inside sidebar; zero width/SplitPane interference) */
      ${c.compactDensity ? `
        [role="navigation"][aria-label="Sidebar"] [data-testid="sidebar-navigation-items"] {
          gap: 1px !important;
        }
        [role="navigation"][aria-label="Sidebar"] [data-testid="new-conversation-button"],
        [role="navigation"][aria-label="Sidebar"] [data-testid="automations-button"],
        [role="navigation"][aria-label="Sidebar"] [data-testid="plugins-button"] {
          min-height: 24px !important;
          height: 24px !important;
          padding-top: 2px !important;
          padding-bottom: 2px !important;
          font-size: 11.5px !important;
        }
        [role="navigation"][aria-label="Sidebar"] [data-testid="project-header"] {
          padding-top: 1px !important;
          padding-bottom: 1px !important;
          min-height: 24px !important;
          font-size: 11.5px !important;
        }
        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] {
          min-height: 23px !important;
          height: 24px !important;
          padding-top: 1px !important;
          padding-bottom: 1px !important;
          font-size: 11.5px !important;
        }
        #antigravity-ui-sidebar-btn[data-agy-footer-mode="vertical"] {
          min-height: 24px !important;
          height: 24px !important;
          padding-top: 2px !important;
          padding-bottom: 2px !important;
          font-size: 11.5px !important;
        }
      ` : ''}

      /* Narrow Sidebar (< 240px) — Pure max-width cap; never blocks Ctrl+B width: 0px collapse */
      ${c.narrowSidebar ? `
        :root {
          --narrow-sidebar-width: ${(parseInt(c.narrowSidebarWidth, 10) >= 160 && parseInt(c.narrowSidebarWidth, 10) <= 235) ? parseInt(c.narrowSidebarWidth, 10) : 185}px;
        }
        [data-testid="sidebar-split"] > div:first-child:has([role="navigation"][aria-label="Sidebar"]) {
          max-width: var(--narrow-sidebar-width, 185px) !important;
          min-width: 0 !important;
        }
        [data-testid="sidebar-split"] > div:first-child:has([role="navigation"][aria-label="Sidebar"]) > div {
          min-width: 0 !important;
          max-width: 100% !important;
        }
        [role="navigation"][aria-label="Sidebar"] {
          min-width: 0 !important;
          max-width: 100% !important;
        }
        [role="navigation"][aria-label="Sidebar"] [data-testid="new-conversation-button"] {
          padding-left: 8px !important;
          padding-right: 8px !important;
          gap: 6px !important;
          font-size: 12px !important;
        }
        div.absolute.left-0.top-0:has(button[data-testid="sidebar-search-button"]) > div,
        div.absolute.left-0.top-0:has(button[data-testid="sidebar-search-button"]) .flex.items-center {
          gap: 2px !important;
        }
      ` : ''}



      ${userMsgCSS}

      ${inputBoxCSS}



      /* ========================================================

         PRESET-ADAPTIVE CHAT COMPONENTS & SYSTEM ARCHITECTURE

         ======================================================== */

      :root, body, body.light, body.theme-light {

        ${lightComponentVars}

      }

      body.dark, body.theme-dark, body.dark-theme, body.vscode-dark, :root.dark, .dark {

        ${darkComponentVars}

      }



      /* --- 1. CODE BLOCKS --- */

      pre > div.rounded-xl.bg-muted.border,

      pre > div[node].rounded-xl {

        background: var(--code-card-bg) !important;

        border: 1px solid var(--code-card-border) !important;

        border-radius: var(--code-card-radius, 14px) !important;

        box-shadow: var(--code-card-shadow) !important;

        overflow: hidden !important;

        transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1) !important;

        margin: 12px 0 !important;

      }

      pre > div.rounded-xl.bg-muted.border:hover,

      pre > div[node].rounded-xl:hover {

        border-color: var(--code-card-border-hover) !important;

      }

      pre > div.rounded-xl > div:first-child {

        min-height: 36px !important;

        background: var(--code-header-bg) !important;

        border-bottom: 1px solid var(--code-header-border) !important;

        padding: 6px 14px !important;

        border-top-left-radius: calc(var(--code-card-radius, 14px) - 2px) !important;

        border-top-right-radius: calc(var(--code-card-radius, 14px) - 2px) !important;

      }

      pre > div.rounded-xl > div:first-child > div.font-sans {

        font-size: 11px !important;

        font-weight: 600 !important;

        text-transform: uppercase !important;

        letter-spacing: 0.06em !important;

        color: var(--code-lang-color) !important;

        background: var(--code-lang-bg) !important;

        border: 1px solid var(--code-lang-border) !important;

        padding: 2px 10px !important;

        border-radius: 999px !important;

        display: inline-flex !important;

        align-items: center !important;

      }

      pre > div.rounded-xl > div:first-child button {

        padding: 4px 6px !important;

        border-radius: 6px !important;

        color: var(--code-btn-color) !important;

        opacity: 0.8 !important;

        transition: all 0.15s ease !important;

      }

      pre > div.rounded-xl > div:first-child button:hover {

        opacity: 1 !important;

        color: var(--code-btn-hover-color) !important;

        background: var(--code-btn-hover-bg) !important;

        transform: translateY(-1px) !important;

      }

      pre > div.rounded-xl > div.p-3 {

        padding: 14px 16px !important;

        font-size: 12.5px !important;

        line-height: 1.65 !important;

      }



      /* --- 2. INLINE CODE PILLS --- */
      :not(pre):not(a):not(button) > code,
      p > code:not(a *):not(button *),
      li > code:not(a *):not(button *) {
        background: rgba(0, 0, 0, 0.05) !important;
        border: 1px solid rgba(0, 0, 0, 0.07) !important;
        color: var(--code-lang-color, inherit) !important;
        padding: 2px 6px !important;
        border-radius: 6px !important;
        font-size: 0.88em !important;
        font-family: ${appCodeStack} !important;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.02) !important;
      }
      .theme-dark :not(pre):not(a):not(button) > code,
      .theme-dark p > code:not(a *):not(button *),
      .theme-dark li > code:not(a *):not(button *) {
        background: rgba(255, 255, 255, 0.08) !important;
        border-color: rgba(255, 255, 255, 0.12) !important;
        color: #f1f5f9 !important;
      }

      /* Disallow double background inside links, buttons, file pills, mentions */
      a code,
      a :not(pre) > code,
      button code,
      button :not(pre) > code,
      .inline-pill code,
      [data-uri] code,
      .context-scope-mention code,
      [data-testid*="link"] code,
      [data-testid*="file"] code,
      .prose a code,
      [class*="pill"] code {
        background: transparent !important;
        background-color: transparent !important;
        border: none !important;
        box-shadow: none !important;
        padding: 0 !important;
      }
      .theme-dark a code,
      .theme-dark a :not(pre) > code,
      .theme-dark button code,
      .theme-dark button :not(pre) > code,
      .theme-dark .inline-pill code,
      .theme-dark [data-uri] code,
      .theme-dark .context-scope-mention code,
      .theme-dark [data-testid*="link"] code,
      .theme-dark [data-testid*="file"] code,
      .theme-dark .prose a code,
      .theme-dark [class*="pill"] code {
        background: transparent !important;
        background-color: transparent !important;
        border: none !important;
        box-shadow: none !important;
        padding: 0 !important;
      }



      /* --- 3. REVIEW & FILES CHANGED BAR --- */

      .files-changed-header {

        background: var(--review-card-bg) !important;

        border: 1px solid var(--review-card-border) !important;

        border-radius: var(--review-card-radius, 14px) !important;

        padding: 8px 14px !important;

        box-shadow: var(--review-card-shadow) !important;

        backdrop-filter: var(--backdrop-blur, none) !important;

        -webkit-backdrop-filter: var(--backdrop-blur, none) !important;

        transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1) !important;

        margin: 8px 0 !important;

      }

      .files-changed-header:hover {

        border-color: var(--review-card-border-hover) !important;

      }

      .files-changed-header .text-green-500 {

        background: rgba(34, 197, 94, 0.12) !important;

        color: #16a34a !important;

        padding: 1.5px 8px !important;

        border-radius: 9999px !important;

        font-weight: 600 !important;

        font-size: 11.5px !important;

        border: 1px solid rgba(34, 197, 94, 0.22) !important;

        margin-right: 2px !important;

      }

      .files-changed-header .text-red-500 {

        background: rgba(239, 68, 68, 0.12) !important;

        color: #dc2626 !important;

        padding: 1.5px 8px !important;

        border-radius: 9999px !important;

        font-weight: 600 !important;

        font-size: 11.5px !important;

        border: 1px solid rgba(239, 68, 68, 0.22) !important;

      }

      .review-button {

        display: inline-flex !important;

        align-items: center !important;

        gap: 6px !important;

        background: var(--review-btn-bg) !important;

        color: var(--review-btn-color) !important;

        border: 1px solid var(--review-btn-border) !important;

        border-radius: 9999px !important;

        padding: 4px 12px 4px 10px !important;

        font-size: 12px !important;

        font-weight: 600 !important;

        letter-spacing: -0.01em !important;

        box-shadow: var(--review-btn-shadow) !important;

        transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1) !important;

        cursor: pointer !important;

      }

      .review-button:hover {

        background: var(--review-btn-hover-bg) !important;

        color: var(--review-btn-hover-color) !important;

        border-color: var(--review-btn-hover-border) !important;

        transform: translateY(-1px) !important;

      }

      .review-button:active {

        transform: translateY(0.5px) !important;

      }

      .review-button svg {

        opacity: 0.85 !important;

        transition: transform 0.18s ease, color 0.18s ease !important;

      }

      .review-button:hover svg {

        opacity: 1 !important;

        color: var(--review-btn-hover-color) !important;

        transform: scale(1.08) !important;

      }

      .files-changed-header + div > div.border-card-border {

        border-radius: 0 0 var(--review-card-radius, 14px) var(--review-card-radius, 14px) !important;

        background: var(--diff-list-bg) !important;

        border-color: var(--review-card-border) !important;

        box-shadow: var(--review-card-shadow) !important;

      }



      /* --- 4. MARKDOWN TABLES --- */

      .md-table-host,
      div[class*="md-table-host"] {
        position: relative !important;
        left: auto !important;
        right: auto !important;
        inset-inline-start: auto !important;
        inset-inline-end: auto !important;
        transform: none !important;
        margin-left: 0 !important;
        margin-right: 0 !important;
        align-self: stretch !important;
        width: 100% !important;
        max-width: 100% !important;
        min-width: 0 !important;
        box-sizing: border-box !important;
      }

      div.md-table-scroll,
      div:has(> table):not(.md-table-scroll *),
      div[data-md-table]:not(.md-table-scroll *) {
        border-radius: var(--table-radius, 12px) !important;
        border: 1px solid var(--table-border) !important;
        box-shadow: var(--table-shadow) !important;
        max-width: 100% !important;
        width: 100% !important;
        box-sizing: border-box !important;
        overflow-x: auto !important;
        overflow-y: hidden !important;
        margin: 14px 0 !important;
        background: var(--table-bg) !important;
      }

      .md-table-scroll > div.md-table-frame,
      .md-table-scroll > div:has(> table),
      .md-table-scroll > div[data-md-table] {
        border: none !important;
        border-radius: 0 !important;
        box-shadow: none !important;
        margin: 0 !important;
        background: transparent !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
        width: 100% !important;
        max-width: 100% !important;
        box-sizing: border-box !important;
      }

      table, table.min-w-full {

        width: 100% !important;

        max-width: 100% !important;

        border-collapse: separate !important;

        border-spacing: 0 !important;

        font-size: 13px !important;

        text-align: right !important;

      }

      table thead th, div[data-md-table] thead th {

        background: var(--table-th-bg) !important;

        color: var(--table-th-color) !important;

        font-weight: 600 !important;

        font-size: 12px !important;

        letter-spacing: 0.02em !important;

        padding: 11px 14px !important;

        border-bottom: 1px solid var(--table-th-border) !important;

        border-left: 1px solid var(--table-th-border) !important;

        white-space: normal !important;

      }

      table thead th:last-child, div[data-md-table] thead th:last-child {

        border-left: none !important;

      }

      table tbody tr, div[data-md-table] tbody tr {

        transition: background-color 0.15s ease !important;

      }

      table tbody tr:nth-child(even), div[data-md-table] tbody tr:nth-child(even) {

        background: var(--table-tr-even-bg) !important;

      }

      table tbody tr:hover, div[data-md-table] tbody tr:hover {

        background: var(--table-tr-hover-bg) !important;

      }

      table tbody td, div[data-md-table] tbody td {

        padding: 10px 14px !important;

        color: var(--table-td-color) !important;

        border-bottom: 1px solid var(--table-td-border) !important;

        border-left: 1px solid var(--table-td-border) !important;

        line-height: 1.5 !important;

      }

      table tbody tr:last-child td, div[data-md-table] tbody tr:last-child td {

        border-bottom: none !important;

      }

      table tbody td:last-child, div[data-md-table] tbody td:last-child {

        border-left: none !important;

      }

      /* Prevent long file/media chips (e.g. .mp4 links/buttons) from overflowing into adjacent columns */
      .md-table-scroll td,
      .md-table-scroll th,
      div[data-md-table] td,
      div[data-md-table] th,
      [data-testid="conversation-view"] table td,
      [data-testid="conversation-view"] table th {
        overflow: hidden !important;
        box-sizing: border-box !important;
        overflow-wrap: break-word !important;
      }

      .md-table-scroll td :is(a, button, [role="button"], .inline-flex, [data-ag-fa-ltr="1"], code),
      div[data-md-table] td :is(a, button, [role="button"], .inline-flex, [data-ag-fa-ltr="1"], code),
      [data-testid="conversation-view"] table td :is(a, button, [role="button"], .inline-flex, [data-ag-fa-ltr="1"], code) {
        max-width: 100% !important;
        min-width: 0 !important;
        box-sizing: border-box !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
        vertical-align: middle !important;
      }

      .md-table-scroll td :is(a, button, [role="button"], .inline-flex) :is(span, div),
      div[data-md-table] td :is(a, button, [role="button"], .inline-flex) :is(span, div),
      [data-testid="conversation-view"] table td :is(a, button, [role="button"], .inline-flex) :is(span, div) {
        min-width: 0 !important;
        max-width: 100% !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
      }

      .md-table-scroll td :is(a, button, [role="button"], .inline-flex) svg,
      div[data-md-table] td :is(a, button, [role="button"], .inline-flex) svg,
      [data-testid="conversation-view"] table td :is(a, button, [role="button"], .inline-flex) svg {
        flex-shrink: 0 !important;
      }

      .md-table-scroll td code,
      div[data-md-table] td code,
      [data-testid="conversation-view"] table td code {
        unicode-bidi: isolate !important;
        overflow-wrap: anywhere !important;
        white-space: break-spaces !important;
      }



      /* --- 5. ARTIFACT CARDS --- */

      .artifact-card {

        background: var(--artifact-card-bg) !important;

        border: 1px solid var(--artifact-card-border) !important;

        border-radius: var(--artifact-card-radius, 14px) !important;

        padding: 10px 14px !important;

        box-shadow: var(--artifact-card-shadow) !important;

        backdrop-filter: var(--backdrop-blur, none) !important;

        -webkit-backdrop-filter: var(--backdrop-blur, none) !important;

        transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1) !important;

        margin: 6px 0 !important;

        width: 100% !important;

        box-sizing: border-box !important;

      }

      .artifact-card:hover {

        border-color: var(--artifact-card-border-hover) !important;

        transform: translateY(-0.5px) !important;

      }

      .artifact-card > button {

        background: rgba(0, 0, 0, 0.04) !important;

        border: 1px solid rgba(0, 0, 0, 0.06) !important;

        border-radius: 8px !important;

        padding: 3px 8px !important;

        font-weight: 600 !important;

        font-size: 12.5px !important;

        color: var(--artifact-title-color) !important;

        transition: all 0.15s ease !important;

      }

      .theme-dark .artifact-card > button {

        background: rgba(255, 255, 255, 0.06) !important;

        border-color: rgba(255, 255, 255, 0.1) !important;

      }

      .artifact-card .line-clamp-3,

      .artifact-card > span:last-child {

        width: 100% !important;

        unicode-bidi: plaintext !important;

        text-align: start !important;

        line-height: 1.6 !important;

        font-size: 12.5px !important;

        color: var(--artifact-summary-color) !important;

      }

      .artifact-card .line-clamp-3:dir(rtl),

      .artifact-card[dir="rtl"] .line-clamp-3,

      [dir="rtl"] .artifact-card .line-clamp-3 {

        direction: rtl !important;

        text-align: right !important;

        unicode-bidi: isolate !important;

      }



      /* --- 6. TOP WINDOW TITLEBAR (2.38+ Shell-Canvas Harmonized) --- */

      div.shrink-0:has(> [data-testid="title-menu-bar"]),

      [data-testid="title-menu-bar"] {

        position: relative !important;

        z-index: 100 !important;

        background: var(--shell-canvas, var(--titlebar-bg)) !important;

        border-bottom: none !important;

        box-shadow: none !important;

        transition: background-color 0.2s ease !important;

      }

      [data-testid="title-menu-bar"] button:not([aria-label*="Minimize" i]):not([aria-label*="Maximize" i]):not([aria-label*="Close" i]):not([aria-label*="Restore" i]):not([data-testid*="window-control"]) {

        border-radius: 6px !important;

        font-size: 12px !important;

        padding: 3px 8px !important;

        transition: all 0.15s ease !important;

      }

      [data-testid="title-menu-bar"] button:not([aria-label*="Minimize" i]):not([aria-label*="Maximize" i]):not([aria-label*="Close" i]):not([aria-label*="Restore" i]):not([data-testid*="window-control"]):hover {

        background: rgba(0, 0, 0, 0.05) !important;

        color: #0f172a !important;

      }

      .theme-dark [data-testid="title-menu-bar"] button:not([aria-label*="Minimize" i]):not([aria-label*="Maximize" i]):not([aria-label*="Close" i]):not([aria-label*="Restore" i]):not([data-testid*="window-control"]):hover {

        background: rgba(255, 255, 255, 0.08) !important;

        color: #f8fafc !important;

      }

      [data-radix-popper-content-wrapper],

      [role="menu"],

      div[data-state="open"]:has([role="menuitem"]),

      div[data-testid="menu-bar-item-dropdown"],

      div:has(> [role="menu"]) {

        z-index: 99999 !important;

      }



      /* --- 7. QUEUED MESSAGES CARD --- */

      [data-testid="queued-messages-card"] span.line-clamp-2,

      [data-testid="queued-messages-card"] .line-clamp-2 {

        unicode-bidi: plaintext !important;

        text-align: start !important;

        width: 100% !important;

      }

      [data-testid="queued-messages-card"] div.flex-1:has(> .line-clamp-2) {

        width: 100% !important;

      }

      [data-testid="queued-messages-card"] span.line-clamp-2:dir(rtl),

      [dir="rtl"] [data-testid="queued-messages-card"] span.line-clamp-2 {

        direction: rtl !important;

        text-align: right !important;

        unicode-bidi: isolate !important;

      }



      /* --- 8. TOOL EXECUTION BAR (Ran ...) --- */

      div.group.flex.w-full.min-w-0.items-center.min-h-8.py-1.px-2.select-none.cursor-pointer.rounded-lg {

        background: rgba(0, 0, 0, 0.02) !important;

        border: 1px solid rgba(0, 0, 0, 0.04) !important;

        border-radius: 8px !important;

        margin: 3px 0 !important;

        padding: 3px 10px !important;

        transition: all 0.15s ease !important;

      }

      div.group.flex.w-full.min-w-0.items-center.min-h-8.py-1.px-2.select-none.cursor-pointer.rounded-lg:hover {

        background: rgba(0, 0, 0, 0.05) !important;

        border-color: rgba(0, 0, 0, 0.08) !important;

      }

      



      /* --- 9. FLOATING ISLAND SIDEBAR & INNER COMPONENTS ARCHITECTURE (Unified with Themes Tab) --- */

      ${isThemeActive && themeSections.sidebar ? `

        /* Sidebar Navigation & Chat Titles: Left-Aligned LTR Mandate */

        [role="navigation"][aria-label="Sidebar"],

        [role="navigation"][aria-label="Sidebar"] *,

        nav.bg-sidebar,

        nav.bg-sidebar * {

          direction: ltr !important;

          text-align: left !important;

        }

        [role="navigation"][aria-label="Sidebar"] .truncate,

        nav.bg-sidebar .truncate {

          direction: ltr !important;

          text-align: left !important;

          unicode-bidi: normal !important;

        }



        /* Isolated Sidebar Pane (never override overflow/z-index on [data-testid="sidebar-split"] itself) */
        [data-testid="sidebar-split"] > div:first-child:has([role="navigation"][aria-label="Sidebar"]) {
          border-right: none !important;
          border: none !important;
        }

      /* Invisible Resizer Sash & Vertical Border Line flush with Floating Island edge */
        [data-testid="sidebar-split"] > div:nth-child(2),
        div.flex-shrink-0:has([data-testid="sidebar-sash"]),
        div[class*="bg-border"]:has([data-testid="sidebar-sash"]),
        div.bg-border:has([data-testid="sidebar-sash"]),
        [data-testid="sidebar-sash"],
        [data-testid="sidebar-sash"] * {
          background-color: transparent !important;
          background: transparent !important;
          border-color: transparent !important;
          border: none !important;
          box-shadow: none !important;
        }
        [data-testid="sidebar-sash"]::before,
        [data-testid="sidebar-sash"]::after,
        div.flex-shrink-0:has([data-testid="sidebar-sash"])::before,
        div.flex-shrink-0:has([data-testid="sidebar-sash"])::after {
          background-color: transparent !important;
          background: transparent !important;
        }

        [role="navigation"][aria-label="Sidebar"] {

          margin: 46px 8px 10px 10px !important;

          width: calc(100% - 18px) !important;

          height: calc(100% - 56px) !important;

          border-radius: var(--sb-radius, 16px) !important;

          background: var(--sb-bg) !important;

          border: 1px solid var(--sb-border) !important;

          box-shadow: var(--sb-shadow) !important;

          backdrop-filter: var(--sb-backdrop-blur, none) !important;

          -webkit-backdrop-filter: var(--sb-backdrop-blur, none) !important;

          overflow: hidden !important;

          box-sizing: border-box !important;

          transition: box-shadow 0.25s ease, border-color 0.25s ease, background 0.25s ease !important;

        }

        /* Collapse the 40px top spacer inside Sidebar since floating card now starts below top icons */
        [role="navigation"][aria-label="Sidebar"] > div:first-child {
          height: 10px !important;
          min-height: 10px !important;
        }

        [role="navigation"][aria-label="Sidebar"] .bg-sidebar {

          background-color: transparent !important;

        }

        /* Sticky Section Headers (Projects, Pinned Conversations, Conversations) - Solid Background Shield */

        [role="navigation"][aria-label="Sidebar"] div[data-sidebar-section-drop-id="main-section-header"],

        [role="navigation"][aria-label="Sidebar"] div[data-sidebar-section-drop-id="pinned"],

        [role="navigation"][aria-label="Sidebar"] div[data-sidebar-section-drop-id="standalone"],

        [role="navigation"][aria-label="Sidebar"] div[data-sidebar-section-drop-id*="section-header"],

        [role="navigation"][aria-label="Sidebar"] div:has(> [data-testid="section-header"]),

        [role="navigation"][aria-label="Sidebar"] [data-testid="section-header"],

        [role="navigation"][aria-label="Sidebar"] div[class*="group/section-header"],

        [role="navigation"][aria-label="Sidebar"] div[style*="position: sticky"] {

          background: var(--sb-header-bg, var(--sb-bg)) !important;

          background-color: var(--sb-header-bg, var(--sb-bg)) !important;

          backdrop-filter: var(--sb-backdrop-blur, blur(16px)) !important;

          -webkit-backdrop-filter: var(--sb-backdrop-blur, blur(16px)) !important;

          z-index: 25 !important;

        }

        /* Dynamic Accent Harmonization (Follows var(--primary) from Antigravity Settings) */

        [role="navigation"][aria-label="Sidebar"] a[href="/"],

        [role="navigation"][aria-label="Sidebar"] [aria-label="Create New Project"] {

          background: var(--primary) !important;

          color: var(--primary-foreground, #ffffff) !important;

          border: 1px solid color-mix(in srgb, var(--primary) 85%, #000000) !important;

          border-radius: 10px !important;

          font-weight: 500 !important;

          box-shadow: 0 1px 3px color-mix(in srgb, var(--primary) 20%, transparent) !important;

          transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1) !important;

        }

        [role="navigation"][aria-label="Sidebar"] a[href="/"]:hover,

        [role="navigation"][aria-label="Sidebar"] [aria-label="Create New Project"]:hover {

          filter: brightness(1.08) !important;

          transform: translateY(-1px) !important;

          box-shadow: 0 3px 8px color-mix(in srgb, var(--primary) 28%, transparent) !important;

        }

        [role="navigation"][aria-label="Sidebar"] a[href="/"] svg,

        [role="navigation"][aria-label="Sidebar"] [aria-label="Create New Project"] svg {

          color: var(--primary-foreground, #ffffff) !important;

        }



        /* Sidebar Project Separator & Hierarchy */

        [role="navigation"][aria-label="Sidebar"] div[data-sidebar-section-drop-id]:has([data-testid="project-header"]) {

          margin-top: 4px !important;

          padding-top: 2px !important;

          border-top: none !important;

        }

        [role="navigation"][aria-label="Sidebar"] div[data-sidebar-section-drop-id="main-section-header"] + div[data-sidebar-section-drop-id]:has([data-testid="project-header"]) {

          margin-top: 2px !important;

          padding-top: 2px !important;

          border-top: none !important;

        }



        /* Project Header Titles (Dynamic Accent Color, Medium Weight, Transparent Background) */
        [role="navigation"][aria-label="Sidebar"] [data-testid="project-header"],
        [role="navigation"][aria-label="Sidebar"] button[class*="group/headerbtn"] {
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
          color: var(--primary) !important;
          font-weight: 500 !important;
          font-size: 13px !important;
          border-radius: 8px !important;
          padding-right: 6px !important;
          padding-left: 6px !important;
          position: relative !important;
          transition: background-color 0.15s ease, color 0.15s ease !important;
        }
        [role="navigation"][aria-label="Sidebar"] button[class*="group/headerbtn"] > div.flex-1 {
          min-width: 0 !important;
          overflow: hidden !important;
        }
        [role="navigation"][aria-label="Sidebar"] div[class*="group/header"]:hover [data-testid="project-header"],
        [role="navigation"][aria-label="Sidebar"] div[class*="group/header"]:hover button[class*="group/headerbtn"],
        [role="navigation"][aria-label="Sidebar"] [data-testid="project-header"]:hover,
        [role="navigation"][aria-label="Sidebar"] button[class*="group/headerbtn"]:hover {
          background: color-mix(in srgb, var(--primary) 4.5%, transparent) !important;
          padding-right: 6px !important;
        }
        .theme-dark [role="navigation"][aria-label="Sidebar"] div[class*="group/header"]:hover [data-testid="project-header"],
        .theme-dark [role="navigation"][aria-label="Sidebar"] div[class*="group/header"]:hover button[class*="group/headerbtn"],
        .dark [role="navigation"][aria-label="Sidebar"] div[class*="group/header"]:hover [data-testid="project-header"],
        .dark [role="navigation"][aria-label="Sidebar"] div[class*="group/header"]:hover button[class*="group/headerbtn"] {
          background: color-mix(in srgb, var(--primary) 9%, transparent) !important;
          padding-right: 6px !important;
        }



        /* Project Folder Icon (Dynamic Accent Color, Scaled 122%) */

        [role="navigation"][aria-label="Sidebar"] [data-testid="project-header"] svg,

        [role="navigation"][aria-label="Sidebar"] button[class*="group/headerbtn"] svg {

          color: var(--primary) !important;

          opacity: 0.9 !important;

          transform: scale(1.22) !important;

          transition: transform 0.15s ease, color 0.15s ease, opacity 0.15s ease !important;

        }



        /* Hover State on Sidebar Conversation Items & Buttons (Ultra-Subtle 4.5%) */

        [role="navigation"][aria-label="Sidebar"] div[data-sidebar-section-drop-id] [role="button"]:hover,

        [role="navigation"][aria-label="Sidebar"] div[data-sidebar-section-drop-id] a:hover:not([aria-current="page"]):not([href="/"]) {

          background: color-mix(in srgb, var(--primary) 4.5%, transparent) !important;

        }



        /* Active / Current Conversation Row Only (never match .bg-sidebar-secondary globally) */
        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"][data-selected="true"],
        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"].bg-sidebar-secondary,
        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"][aria-current="page"] {
          background: var(--sb-item-active-bg, color-mix(in srgb, var(--primary) 7%, transparent)) !important;
          color: var(--sb-item-active-color, var(--foreground)) !important;
          border: 1px solid var(--sb-item-active-border, color-mix(in srgb, var(--primary) 16%, transparent)) !important;
          border-radius: 10px !important;
          font-weight: 500 !important;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04) !important;
          transition: all 0.15s ease !important;
        }

        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"][data-selected="true"] span,
        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"].bg-sidebar-secondary span,
        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"][aria-current="page"] span {
          color: var(--sb-item-active-color, var(--foreground)) !important;
          font-weight: 550 !important;
        }

        /* Solid Harmonious Folder Action Box (2.38.0 [data-testid="project-header-actions"]) */
        [role="navigation"][aria-label="Sidebar"] [data-testid="project-header-actions"] {
          top: 50% !important;
          bottom: auto !important;
          transform: translateY(-50%) !important;
          right: 4px !important;
          height: 24px !important;
          padding: 0 4px !important;
          background: #e2edfd !important;
          border-radius: 6px !important;
          border: none !important;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08) !important;
          display: flex !important;
          align-items: center !important;
          gap: 2px !important;
          z-index: 10 !important;
        }

        .theme-dark [role="navigation"][aria-label="Sidebar"] [data-testid="project-header-actions"],
        .dark [role="navigation"][aria-label="Sidebar"] [data-testid="project-header-actions"] {
          background: #1e3a5f !important;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3) !important;
        }

        [role="navigation"][aria-label="Sidebar"] div[style*="--row-bg"] {

          border-radius: 10px !important;

          transition: background 0.15s ease !important;

        }

        

      /* Eradicate all pseudo-element masks and boxes on chat actions (Matches clean project folders) */

      .agy-row-actions::before,

      [data-testid="conversation-row-sidebar"] .agy-row-actions::before,

      [role="navigation"][aria-label="Sidebar"] .agy-row-actions::before,

      [data-testid="conversation-row-history"] .agy-row-actions::before {

        display: none !important;

        content: none !important;

        background: none !important;

      }

      .agy-row-actions,

      [data-testid="conversation-row-sidebar"] .agy-row-actions,

      [role="navigation"][aria-label="Sidebar"] .agy-row-actions {

        background: transparent !important;

      }

  

      

      /* Maintain project header hover even when hovering over the three-dots options button or + button */
      [role="navigation"][aria-label="Sidebar"] div[class*="group/header"]:hover [data-testid="project-header"],
      [role="navigation"][aria-label="Sidebar"] div[class*="group/header"]:hover button[class*="group/headerbtn"],
      [role="navigation"][aria-label="Sidebar"] [data-testid="project-header"]:hover,
      [role="navigation"][aria-label="Sidebar"] button[class*="group/headerbtn"]:hover {
        background-color: color-mix(in srgb, var(--primary) 4.5%, transparent) !important;
        padding-right: 6px !important;
      }
      .theme-dark [role="navigation"][aria-label="Sidebar"] div[class*="group/header"]:hover [data-testid="project-header"],
      .theme-dark [role="navigation"][aria-label="Sidebar"] div[class*="group/header"]:hover button[class*="group/headerbtn"],
      .theme-dark [role="navigation"][aria-label="Sidebar"] [data-testid="project-header"]:hover,
      .theme-dark [role="navigation"][aria-label="Sidebar"] button[class*="group/headerbtn"]:hover,
      .dark [role="navigation"][aria-label="Sidebar"] div[class*="group/header"]:hover [data-testid="project-header"],
      .dark [role="navigation"][aria-label="Sidebar"] div[class*="group/header"]:hover button[class*="group/headerbtn"],
      .dark [role="navigation"][aria-label="Sidebar"] [data-testid="project-header"]:hover,
      .dark [role="navigation"][aria-label="Sidebar"] button[class*="group/headerbtn"]:hover {
        background-color: color-mix(in srgb, var(--primary) 9%, transparent) !important;
        padding-right: 6px !important;
      }

      /* Project Options & Add Button Hover: Crisp White in Light Mode, Glass in Dark Mode */
      [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] button:not([data-testid="project-header"]):hover,
      [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] a:hover,
      [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div.absolute button:hover,
      [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div.absolute a:hover,
      [role="navigation"][aria-label="Sidebar"] button[aria-label*="Project options" i]:hover,
      [role="navigation"][aria-label="Sidebar"] a[aria-label*="New Conversation in Project" i]:hover,
      [role="navigation"][aria-label="Sidebar"] button[data-testid="project-options"]:hover {
        background: #ffffff !important;
        background-color: #ffffff !important;
        color: var(--foreground) !important;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15) !important;
        border-radius: 4px !important;
      }
      .theme-dark [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] button:not([data-testid="project-header"]):hover,
      .theme-dark [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] a:hover,
      .dark [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] button:not([data-testid="project-header"]):hover,
      .dark [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] a:hover,
      .theme-dark [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div.absolute button:hover,
      .dark [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div.absolute button:hover,
      .theme-dark [role="navigation"][aria-label="Sidebar"] button[aria-label*="Project options" i]:hover,
      .dark [role="navigation"][aria-label="Sidebar"] button[aria-label*="Project options" i]:hover,
      .theme-dark [role="navigation"][aria-label="Sidebar"] button[data-testid="project-options"]:hover,
      .dark [role="navigation"][aria-label="Sidebar"] button[data-testid="project-options"]:hover {
        background: rgba(255, 255, 255, 0.18) !important;
        background-color: rgba(255, 255, 255, 0.18) !important;
        color: #ffffff !important;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3) !important;
        border-radius: 4px !important;
      }

      /* Chat Row Hover: Blueish Accent Tint matching active chat without border */
      [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"]:hover:not([data-selected="true"]):not(.bg-sidebar-secondary),
      [role="navigation"][aria-label="Sidebar"] .agy-sidebar-row:hover:not([data-selected="true"]):not(.bg-sidebar-secondary) {
        background: color-mix(in srgb, var(--primary) 7%, transparent) !important;
        background-color: color-mix(in srgb, var(--primary) 7%, transparent) !important;
        --row-bg: color-mix(in srgb, var(--primary) 7%, transparent) !important;
        border: 1px solid transparent !important;
        box-shadow: none !important;
      }
      .theme-dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"]:hover:not([data-selected="true"]):not(.bg-sidebar-secondary),
      .theme-dark [role="navigation"][aria-label="Sidebar"] .agy-sidebar-row:hover:not([data-selected="true"]):not(.bg-sidebar-secondary),
      .dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"]:hover:not([data-selected="true"]):not(.bg-sidebar-secondary),
      .dark [role="navigation"][aria-label="Sidebar"] .agy-sidebar-row:hover:not([data-selected="true"]):not(.bg-sidebar-secondary) {
        background: color-mix(in srgb, var(--primary) 14%, transparent) !important;
        background-color: color-mix(in srgb, var(--primary) 14%, transparent) !important;
        --row-bg: color-mix(in srgb, var(--primary) 14%, transparent) !important;
        border: 1px solid transparent !important;
        box-shadow: none !important;
      }

      /* Chat Actions Container: Pure seamless gradient matching the accent tint hover */
      [role="navigation"][aria-label="Sidebar"] .agy-row-actions,
      [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] .agy-row-actions,
      [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div.absolute.-right-1,
      [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div[class*="absolute"][class*="-right-"] {
        background: linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--primary) 7%, transparent) 25%, color-mix(in srgb, var(--primary) 7%, transparent) 100%) !important;
      }
      html[data-ag-color-scheme="dark"] [role="navigation"][aria-label="Sidebar"] .agy-row-actions,
      html[data-ag-color-scheme="dark"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] .agy-row-actions,
      html[data-ag-color-scheme="dark"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div.absolute.-right-1,
      html[data-ag-color-scheme="dark"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div[class*="absolute"][class*="-right-"],
      .theme-dark [role="navigation"][aria-label="Sidebar"] .agy-row-actions,
      .theme-dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] .agy-row-actions,
      .theme-dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div.absolute.-right-1,
      .theme-dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div[class*="absolute"][class*="-right-"],
      .dark [role="navigation"][aria-label="Sidebar"] .agy-row-actions,
      .dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] .agy-row-actions,
      .dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div.absolute.-right-1,
      .dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div[class*="absolute"][class*="-right-"] {
        background: linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--primary) 14%, var(--sb-header-bg, #18181b)) 25%, color-mix(in srgb, var(--primary) 14%, var(--sb-header-bg, #18181b)) 100%) !important;
      }

      /* Chat Action Buttons (Pin, Archive, Kebab): Crisp White Hover in Light Mode, Glass in Dark Mode */
      [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] button:hover,
      [role="navigation"][aria-label="Sidebar"] .agy-row-actions button:hover,
      [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] .agy-row-actions button:hover,
      [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div.absolute.-right-1 button:hover,
      [role="navigation"][aria-label="Sidebar"] button[data-testid="conversation-archive-button"]:hover,
      [role="navigation"][aria-label="Sidebar"] button[data-testid="conversation-pin-button"]:hover,
      [role="navigation"][aria-label="Sidebar"] button[data-testid="conversation-kebab"]:hover,
      [role="navigation"][aria-label="Sidebar"] button[aria-label*="Archive conversation" i]:hover,
      [role="navigation"][aria-label="Sidebar"] button[aria-label*="Pin conversation" i]:hover,
      [role="navigation"][aria-label="Sidebar"] button[aria-label*="Unpin conversation" i]:hover,
      [role="navigation"][aria-label="Sidebar"] button[aria-label*="More options" i]:hover {
        background: #ffffff !important;
        background-color: #ffffff !important;
        color: var(--foreground) !important;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15) !important;
        border-radius: 6px !important;
      }
      html[data-ag-color-scheme="dark"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] button:hover,
      html[data-ag-color-scheme="dark"] [role="navigation"][aria-label="Sidebar"] .agy-row-actions button:hover,
      html[data-ag-color-scheme="dark"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] .agy-row-actions button:hover,
      html[data-ag-color-scheme="dark"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div.absolute.-right-1 button:hover,
      html[data-ag-color-scheme="dark"] [role="navigation"][aria-label="Sidebar"] button[data-testid="conversation-archive-button"]:hover,
      html[data-ag-color-scheme="dark"] [role="navigation"][aria-label="Sidebar"] button[data-testid="conversation-pin-button"]:hover,
      html[data-ag-color-scheme="dark"] [role="navigation"][aria-label="Sidebar"] button[data-testid="conversation-kebab"]:hover,
      html[data-ag-color-scheme="dark"] [role="navigation"][aria-label="Sidebar"] button[aria-label*="Archive conversation" i]:hover,
      html[data-ag-color-scheme="dark"] [role="navigation"][aria-label="Sidebar"] button[aria-label*="Pin conversation" i]:hover,
      html[data-ag-color-scheme="dark"] [role="navigation"][aria-label="Sidebar"] button[aria-label*="Unpin conversation" i]:hover,
      html[data-ag-color-scheme="dark"] [role="navigation"][aria-label="Sidebar"] button[aria-label*="More options" i]:hover,
      .theme-dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] button:hover,
      .theme-dark [role="navigation"][aria-label="Sidebar"] .agy-row-actions button:hover,
      .theme-dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] .agy-row-actions button:hover,
      .theme-dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div.absolute.-right-1 button:hover,
      .dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] button:hover,
      .dark [role="navigation"][aria-label="Sidebar"] .agy-row-actions button:hover,
      .dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] .agy-row-actions button:hover,
      .dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div.absolute.-right-1 button:hover,
      .theme-dark [role="navigation"][aria-label="Sidebar"] button[data-testid="conversation-archive-button"]:hover,
      .dark [role="navigation"][aria-label="Sidebar"] button[data-testid="conversation-archive-button"]:hover,
      .theme-dark [role="navigation"][aria-label="Sidebar"] button[data-testid="conversation-pin-button"]:hover,
      .dark [role="navigation"][aria-label="Sidebar"] button[data-testid="conversation-pin-button"]:hover,
      .theme-dark [role="navigation"][aria-label="Sidebar"] button[data-testid="conversation-kebab"]:hover,
      .dark [role="navigation"][aria-label="Sidebar"] button[data-testid="conversation-kebab"]:hover,
      .theme-dark [role="navigation"][aria-label="Sidebar"] button[aria-label*="Archive conversation" i]:hover,
      .dark [role="navigation"][aria-label="Sidebar"] button[aria-label*="Archive conversation" i]:hover,
      .theme-dark [role="navigation"][aria-label="Sidebar"] button[aria-label*="Pin conversation" i]:hover,
      .dark [role="navigation"][aria-label="Sidebar"] button[aria-label*="Pin conversation" i]:hover,
      .theme-dark [role="navigation"][aria-label="Sidebar"] button[aria-label*="Unpin conversation" i]:hover,
      .dark [role="navigation"][aria-label="Sidebar"] button[aria-label*="Unpin conversation" i]:hover,
      .theme-dark [role="navigation"][aria-label="Sidebar"] button[aria-label*="More options" i]:hover,
      .dark [role="navigation"][aria-label="Sidebar"] button[aria-label*="More options" i]:hover {
        background: rgba(255, 255, 255, 0.18) !important;
        background-color: rgba(255, 255, 255, 0.18) !important;
        color: #ffffff !important;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3) !important;
        border-radius: 6px !important;
      }
      html[data-ag-color-scheme="dark"] [role="navigation"][aria-label="Sidebar"] .agy-row-actions button:hover svg,
      html[data-ag-color-scheme="dark"] [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] .agy-row-actions button:hover svg,
      html[data-ag-color-scheme="dark"] [role="navigation"][aria-label="Sidebar"] button[data-testid="conversation-archive-button"]:hover svg,
      html[data-ag-color-scheme="dark"] [role="navigation"][aria-label="Sidebar"] button[data-testid="conversation-pin-button"]:hover svg,
      html[data-ag-color-scheme="dark"] [role="navigation"][aria-label="Sidebar"] button[data-testid="conversation-kebab"]:hover svg {
        color: #ffffff !important;
      }

      .theme-dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] button:hover,

      .theme-dark [role="navigation"][aria-label="Sidebar"] .agy-row-actions button:hover,

      .theme-dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] .agy-row-actions button:hover,

      .theme-dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div.absolute.-right-1 button:hover,

      .dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] button:hover,

      .dark [role="navigation"][aria-label="Sidebar"] .agy-row-actions button:hover,

      .dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] .agy-row-actions button:hover,

      .dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div.absolute.-right-1 button:hover,

      .theme-dark [role="navigation"][aria-label="Sidebar"] button[data-testid="conversation-archive-button"]:hover,

      .dark [role="navigation"][aria-label="Sidebar"] button[data-testid="conversation-archive-button"]:hover,

      .theme-dark [role="navigation"][aria-label="Sidebar"] button[data-testid="conversation-pin-button"]:hover,

      .dark [role="navigation"][aria-label="Sidebar"] button[data-testid="conversation-pin-button"]:hover,

      .theme-dark [role="navigation"][aria-label="Sidebar"] button[data-testid="conversation-kebab"]:hover,

      .dark [role="navigation"][aria-label="Sidebar"] button[data-testid="conversation-kebab"]:hover {

        background: rgba(255, 255, 255, 0.18) !important;

        background-color: rgba(255, 255, 255, 0.18) !important;

        color: #ffffff !important;

        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3) !important;

        border-radius: 6px !important;

      }



      /* Chat Rows Styling, Left-Aligned LTR, Hover & Compact Clickable Area */

        [role="navigation"][aria-label="Sidebar"] div[class*="pl-5"]:has([data-testid="conversation-row-sidebar"]) {

          padding-left: 4px !important;

        }

        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] {

          border-radius: 8px !important;

          padding-left: 8px !important;

          padding-right: 6px !important;

          transition: background-color 0.15s ease, box-shadow 0.15s ease !important;

        }

        /* Strict Left-Aligned LTR Mandate for Both Persian and English Titles */

        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] span.truncate,

        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] .truncate,

        [role="navigation"][aria-label="Sidebar"] [data-testid="project-header"] span.truncate,

        [role="navigation"][aria-label="Sidebar"] [data-testid="project-header"] .truncate,

        [role="navigation"][aria-label="Sidebar"] button[class*="group/headerbtn"] span.truncate,

        [role="navigation"][aria-label="Sidebar"] button[class*="group/headerbtn"] .truncate,

        [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] span.truncate {

          direction: ltr !important;

          text-align: left !important;

          unicode-bidi: normal !important;

        }

        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div.grow,

        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] a,

        [role="navigation"][aria-label="Sidebar"] [data-testid="project-header"] div,

        [role="navigation"][aria-label="Sidebar"] button[class*="group/headerbtn"] div {

          direction: ltr !important;

          text-align: left !important;

          justify-content: flex-start !important;

        }

        /* Chat Title Space: Full width (minus 26px timestamp) when idle */

        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div.grow {

          max-width: calc(100% - 26px) !important;

          min-width: 0 !important;

        }

        /* Only compress on hover to make room for action buttons */

        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"]:hover div.grow {

          max-width: calc(100% - 78px) !important;

        }

        /* Action Buttons inside both Chat and Folder Action Boxes */

        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] button,

        [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] button:not([data-testid="project-header"]),

        [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div.absolute button,

        [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div.absolute a {

          width: 22px !important;

          height: 22px !important;

          padding: 2px !important;

          border-radius: 4px !important;

          background: transparent !important;

          border: none !important;

          display: inline-flex !important;

          align-items: center !important;

          justify-content: center !important;

          color: inherit !important;

          transition: background-color 0.15s ease, color 0.15s ease !important;

        }

        #antigravity-ui-sidebar-btn {
          border-radius: 8px !important;
          background: var(--sb-footer-bg, rgba(255, 255, 255, 0.85)) !important;
          border: none !important;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.03) !important;
          backdrop-filter: blur(8px) !important;
          -webkit-backdrop-filter: blur(8px) !important;
          transition: all 0.15s ease !important;
        }
        html[data-ag-color-scheme="dark"] #antigravity-ui-sidebar-btn,
        html.dark #antigravity-ui-sidebar-btn,
        body.theme-dark #antigravity-ui-sidebar-btn,
        body.dark #antigravity-ui-sidebar-btn {
          background: #141416 !important;
          background-color: #141416 !important;
          color: #f4f4f5 !important;
          border: 1px solid rgba(255, 255, 255, 0.10) !important;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35) !important;
        }
        html[data-ag-color-scheme="dark"] #antigravity-ui-sidebar-btn:hover,
        html.dark #antigravity-ui-sidebar-btn:hover,
        body.theme-dark #antigravity-ui-sidebar-btn:hover,
        body.dark #antigravity-ui-sidebar-btn:hover {
          background: #1f1f23 !important;
          background-color: #1f1f23 !important;
          border-color: rgba(255, 255, 255, 0.18) !important;
        }

        #antigravity-ui-sidebar-btn[data-agy-footer-mode="horizontal"] {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 5px !important;
          width: max-content !important;
          min-width: max-content !important;
          flex: 0 0 auto !important;
          flex-shrink: 0 !important;
          overflow: visible !important;
          height: 28px !important;
          padding: 0 8px !important;
          white-space: nowrap !important;
        }

        #antigravity-ui-sidebar-btn:hover {
          transform: translateY(-0.5px) !important;
          border: none !important;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06) !important;
        }

      ` : `

        /* --- CLEAN RESET TO DEFAULT DOCKED SIDEBAR WHEN FLOATING IS DISABLED --- */

        [role="navigation"][aria-label="Sidebar"] {

          margin: 0 !important;

          height: 100% !important;

          border-radius: 0 !important;

          border: none !important;

          border-right: 1px solid var(--sidebar-border, rgba(0, 0, 0, 0.12)) !important;

          box-shadow: none !important;

          backdrop-filter: none !important;

          -webkit-backdrop-filter: none !important;

          background: var(--sidebar, #ffffff) !important;

        }

        .theme-dark [role="navigation"][aria-label="Sidebar"],

        .dark [role="navigation"][aria-label="Sidebar"] {

          background: var(--sidebar, #18181b) !important;

          border-right: 1px solid var(--sidebar-border, rgba(255, 255, 255, 0.1)) !important;

        }

        div[data-split-sash="true"]:has([data-testid="sidebar-sash"]),

        div.bg-border:has([data-testid="sidebar-sash"]),

        div[class*="bg-border"]:has([data-testid="sidebar-sash"]),

        [data-testid="sidebar-sash"],

        [data-testid="sidebar-sash"] * {

          background: transparent !important;

          background-color: transparent !important;

          border: none !important;

          box-shadow: none !important;

        }

        [role="navigation"][aria-label="Sidebar"] [data-testid="project-header"],

        [role="navigation"][aria-label="Sidebar"] button[class*="group/headerbtn"] {

          padding-right: 6px !important;

          background: transparent !important;

        }

        [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div.absolute.right-1,
        [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div[class*="absolute"][class*="right-"] {
          background: #e2edfd !important;
          border-radius: 6px !important;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08) !important;
        }
        .theme-dark [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div.absolute.right-1,
        .dark [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div.absolute.right-1 {
          background: #1e3a5f !important;
          border-radius: 6px !important;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3) !important;
        }

        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div.absolute.-right-1,

        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div[class*="absolute"][class*="-right-"] {

          background: transparent !important;

          border-radius: 0 !important;

        }

        .theme-dark div[data-split-sash="true"]:has([data-testid="sidebar-sash"]),

        .dark div[data-split-sash="true"]:has([data-testid="sidebar-sash"]),

        .theme-dark div.bg-border:has([data-testid="sidebar-sash"]),

        .theme-dark div[class*="bg-border"]:has([data-testid="sidebar-sash"]),

        .dark div.bg-border:has([data-testid="sidebar-sash"]),

        .dark div[class*="bg-border"]:has([data-testid="sidebar-sash"]),

        .theme-dark [data-testid="sidebar-sash"],

        .dark [data-testid="sidebar-sash"] {

          background: transparent !important;

          background-color: transparent !important;

          border: none !important;

          box-shadow: none !important;

        }

        [role="navigation"][aria-label="Sidebar"] a[href="/"],

        [role="navigation"][aria-label="Sidebar"] [aria-label="Create New Project"] {

          background: transparent !important;

          border: none !important;

          box-shadow: none !important;

          color: inherit !important;

        }

        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] {

          padding-left: 8px !important;

          border-radius: 6px !important;

          box-shadow: none !important;

        }

        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div.grow {

          max-width: none !important;

          direction: ltr !important;

          text-align: left !important;

          justify-content: flex-start !important;

        }

        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] span.truncate,

        [role="navigation"][aria-label="Sidebar"] [data-testid="project-header"] span.truncate {

          direction: ltr !important;

          text-align: left !important;

          unicode-bidi: normal !important;

        }

        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] .shrink-0.pointer-events-auto {

          position: static !important;

          transform: none !important;

          max-width: none !important;

        }

        [role="navigation"][aria-label="Sidebar"] .bg-sidebar-secondary {

          border: none !important;

          box-shadow: none !important;

          border-radius: 6px !important;

        }

        #antigravity-ui-sidebar-btn {
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
        }

        #antigravity-ui-sidebar-btn[data-agy-footer-mode="horizontal"] {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 5px !important;
          width: max-content !important;
          min-width: max-content !important;
          flex: 0 0 auto !important;
          flex-shrink: 0 !important;
          overflow: visible !important;
          height: 28px !important;
          padding: 0 8px !important;
          white-space: nowrap !important;
          border-radius: 8px !important;
        }

      `}

.theme-dark div.group.flex.w-full.min-w-0.items-center.min-h-8.py-1.px-2.select-none.cursor-pointer.rounded-lg {

        background: rgba(255, 255, 255, 0.03) !important;

        border-color: rgba(255, 255, 255, 0.06) !important;

      }

      .theme-dark div.group.flex.w-full.min-w-0.items-center.min-h-8.py-1.px-2.select-none.cursor-pointer.rounded-lg:hover {

        background: rgba(255, 255, 255, 0.06) !important;

        border-color: rgba(255, 255, 255, 0.12) !important;

      }



      /* Input Box Smart BiDi Caret & Typing Support (Safe for Lexical & English/Persian Mix) */

      ${(isRTL || forceRTL) ? `

        div.cursor-text[contenteditable="true"],

        [data-lexical-editor="true"],

        [id*="agentSidePanelInputBox"] textarea,

        [id*="agentSidePanelInputBox"] [contenteditable="true"],

        [id*="agentSidePanelInputBox"] div.cursor-text {

          unicode-bidi: plaintext !important;

          text-align: start !important;

        }

      ` : ''}

      ${getGlobalThemesCss(globalTheme, themeSections)}
${getChatToolsCss()}

    `;

  const runtimeJs = `
    if (window.__ANTIGRAVITY_SIDEBAR_MUTATION_OBSERVER__) { try { window.__ANTIGRAVITY_SIDEBAR_MUTATION_OBSERVER__.disconnect(); } catch (_) {} }

    /* Precision Leaf-Level Auto-Detect Persian & English BiDi Isolation (Smart RTL) */

    function scanSmartRTL() {

      const cfg = window.__ANTIGRAVITY_CONFIG__ || {};

      const isSmartRTL = cfg.isRTL !== false;

      const isForceRTL = !!cfg.forceRTL;

      const hasPersian = (txt) => /[\u0600-\u06FF]/.test(txt || '');

      const isCodeContentRTL = (txt) => {

        if (!txt || !hasPersian(txt)) return false;

        // Keep real programming/shell code blocks (e.g. PowerShell, JS, Bash, JSON, CSS) strictly LTR
        const looksLikeCode = /(?:^|\s)(?:function|const|let|var|return|import|export|class|param|foreach|if|else|try|catch|def|select|where|from)\b|(?:\$[A-Za-z_]\w*|=>|::|&&|\|\||;\s*$|[{}[\]])/m.test(txt);
        const persianMatches = txt.match(/[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/g);

        const latinMatches = txt.match(/[A-Za-z]/g);

        const pCount = persianMatches ? persianMatches.length : 0;

        const lCount = latinMatches ? latinMatches.length : 0;

        if (pCount === 0) return false;

        if (lCount === 0) return true;

        if (looksLikeCode) return false;

        const firstStrong = txt.match(/[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFFA-Za-z]/);

        const startsWithPersian = firstStrong ? /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/.test(firstStrong[0]) : false;

        const ratio = pCount / (pCount + lCount);

        return startsWithPersian ? ratio >= 0.55 : ratio >= 0.65;

      };



      // 1. If BOTH Smart RTL and Force RTL are disabled: CLEAN UP ALL dir="rtl" attributes!

      if (!isSmartRTL && !isForceRTL) {

        document.querySelectorAll('[dir="rtl"]').forEach(el => {

          if (!el.matches('pre, code, pre *')) el.removeAttribute('dir');

        });

        document.querySelectorAll('[data-agy-code-rtl]').forEach(el => {

          el.removeAttribute('data-agy-code-rtl');

          if (el.getAttribute('dir') === 'rtl') el.removeAttribute('dir');

        });

        return;

      }



      // 2. Remove accidental dir="rtl" on parent containers to prevent inheritance leakage!

      document.querySelectorAll('.leading-relaxed, [data-testid="planner-response-text"], .prose, .markdown-body').forEach(c => {

        if (c.getAttribute('dir') === 'rtl') c.removeAttribute('dir');

      });



      // 3. Questions RTL

      document.querySelectorAll('[data-testid="ask-question-header-text"]').forEach(hdr => {

        if (isForceRTL || hasPersian(hdr.textContent)) {

          if (hdr.getAttribute('dir') !== 'rtl') hdr.setAttribute('dir', 'rtl');

        } else {

          if (hdr.getAttribute('dir') === 'rtl') hdr.removeAttribute('dir');

        }

      });

      document.querySelectorAll('[data-testid="ask-question-option"]').forEach(opt => {

        if (isForceRTL || hasPersian(opt.textContent)) {

          if (opt.getAttribute('dir') !== 'rtl') opt.setAttribute('dir', 'rtl');

        } else {

          if (opt.getAttribute('dir') === 'rtl') opt.removeAttribute('dir');

        }

      });

      document.querySelectorAll('label[for*="__write_in__"]').forEach(lbl => {

        if (isForceRTL || hasPersian(lbl.textContent)) {

          if (lbl.getAttribute('dir') !== 'rtl') lbl.setAttribute('dir', 'rtl');

        } else {

          if (lbl.getAttribute('dir') === 'rtl') lbl.removeAttribute('dir');

        }

      });



      // 4. Queued Messages Card RTL Support

      document.querySelectorAll('[data-testid="queued-messages-card"] span.line-clamp-2, [data-testid="queued-messages-card"] .line-clamp-2').forEach(el => {

        if (isForceRTL || hasPersian(el.textContent)) {

          if (el.getAttribute('dir') !== 'rtl') el.setAttribute('dir', 'rtl');

        } else {

          if (el.getAttribute('dir') === 'rtl') el.removeAttribute('dir');

        }

      });



      // 5. Chat Messages & Assistant Responses: ONLY scan actual leaf text elements!

      // Scan blockquotes specifically (always respect actual content language)
      document.querySelectorAll('blockquote, .markdown-body blockquote, [data-testid="chat-message"] blockquote').forEach(bq => {
        if (hasPersian(bq.textContent)) {
          if (bq.getAttribute('dir') !== 'rtl') bq.setAttribute('dir', 'rtl');
        } else {
          if (bq.getAttribute('dir') !== 'ltr') bq.setAttribute('dir', 'ltr');
        }
      });

      // Scan quote reply pills specifically
      document.querySelectorAll('.inline-pill, [data-uri*="quote"], .context-scope-mention').forEach(pill => {
        if (isForceRTL || hasPersian(pill.textContent)) {
          if (pill.getAttribute('dir') !== 'rtl') pill.setAttribute('dir', 'rtl');
        } else {
          if (pill.getAttribute('dir') !== 'ltr') pill.setAttribute('dir', 'ltr');
        }
      });

      const leafElements = document.querySelectorAll('.leading-relaxed p, .leading-relaxed li, .leading-relaxed h1, .leading-relaxed h2, .leading-relaxed h3, .leading-relaxed h4, .leading-relaxed blockquote, [data-testid="planner-response-text"] p, [data-testid="planner-response-text"] li, [data-testid="chat-message"] .prose p, [data-testid="chat-message"] .prose li, .markdown-body p, .markdown-body li');

      leafElements.forEach(block => {

        if (block.matches('pre, code, pre *, style, hr, svg, script') || block.closest('.monaco-editor')) return;

        if (!isForceRTL && block.closest('[data-testid="markdown-tab"][dir], [data-rtl-toggle-active="true"]')) return;

        const effectiveRTL = block.closest('blockquote') ? hasPersian(block.textContent) : (isForceRTL || hasPersian(block.textContent));
        if (effectiveRTL) {

          if (block.getAttribute('dir') !== 'rtl') block.setAttribute('dir', 'rtl');

        } else {

          // Explicitly LTR for English to prevent any RTL inheritance from parents!

          if (block.getAttribute('dir') !== 'ltr') block.setAttribute('dir', 'ltr');

        }

      });



      // 5b. Code & Text Boxes Smart RTL (Preserves header bar & Monaco editor)

      document.querySelectorAll('pre').forEach(pre => {

        if (pre.closest('.monaco-editor')) return;

        const body = pre.querySelector(':scope > div.rounded-xl > div.p-3') || pre.querySelector(':scope > div.rounded-xl > div:nth-child(2)') || pre.querySelector('code') || pre;

        const text = (body.textContent || '').trim();

        const shouldRTL = isCodeContentRTL(text);

        const innerCode = body.tagName === 'CODE' ? body : body.querySelector('code');

        if (shouldRTL) {

          if (pre.getAttribute('data-agy-code-rtl') !== 'true') pre.setAttribute('data-agy-code-rtl', 'true');

          if (body !== pre && body.getAttribute('data-agy-code-rtl') !== 'true') body.setAttribute('data-agy-code-rtl', 'true');

          if (body.getAttribute('dir') !== 'rtl') body.setAttribute('dir', 'rtl');

          if (innerCode && innerCode.getAttribute('dir') !== 'rtl') innerCode.setAttribute('dir', 'rtl');
          if (innerCode && innerCode.getAttribute('data-agy-code-rtl') !== 'true') innerCode.setAttribute('data-agy-code-rtl', 'true');

        } else {

          if (pre.hasAttribute('data-agy-code-rtl')) pre.removeAttribute('data-agy-code-rtl');

          if (body !== pre && body.hasAttribute('data-agy-code-rtl')) body.removeAttribute('data-agy-code-rtl');

          if (body.getAttribute('dir') === 'rtl') body.removeAttribute('dir');

          if (innerCode && innerCode.getAttribute('dir') === 'rtl') innerCode.removeAttribute('dir');
          if (innerCode && innerCode.hasAttribute('data-agy-code-rtl')) innerCode.removeAttribute('data-agy-code-rtl');

        }

      });

      document.querySelectorAll('code').forEach(code => {

        if (code.closest('pre') || code.closest('.monaco-editor')) return;

        const text = (code.textContent || '').trim();

        if (isCodeContentRTL(text)) {

          if (code.getAttribute('data-agy-code-rtl') !== 'true') code.setAttribute('data-agy-code-rtl', 'true');

          if (code.getAttribute('dir') !== 'rtl') code.setAttribute('dir', 'rtl');

        } else {

          if (code.hasAttribute('data-agy-code-rtl')) code.removeAttribute('data-agy-code-rtl');

          if (code.getAttribute('dir') === 'rtl') code.removeAttribute('dir');

        }

      });



      // 6. User Message Bubbles

      document.querySelectorAll('[data-testid="user-input-step"]').forEach(step => {

        const quotable = step.querySelector('[data-quotable="true"]') || step.querySelector('[data-testid="user-message-content"]') || step.querySelector('.agy-user-bubble');

        if (quotable) {

          if (isForceRTL || hasPersian(quotable.textContent)) {

            if (quotable.getAttribute('dir') !== 'rtl') quotable.setAttribute('dir', 'rtl');

          } else {

            if (quotable.getAttribute('dir') !== 'ltr') quotable.setAttribute('dir', 'ltr');

          }

        }

      });



      // 7. Chat Input Box (Smart RTL across official 2.40+ and legacy selectors)
      const inputBoxes = document.querySelectorAll(
        '[data-testid="agent-input-box"] textarea, [data-testid="agent-input-box"] [contenteditable="true"], ' +
        '[id*="agentSidePanelInputBox"] textarea, [id*="agentSidePanelInputBox"] [contenteditable="true"]'
      );
      inputBoxes.forEach((inputBox) => {
        const val = inputBox.value || inputBox.textContent || '';
        if (isForceRTL || hasPersian(val)) {
          if (inputBox.getAttribute('dir') !== 'rtl') inputBox.setAttribute('dir', 'rtl');
          if (inputBox.style.direction !== 'rtl') inputBox.style.direction = 'rtl';
          if (inputBox.style.textAlign !== 'right') inputBox.style.textAlign = 'right';
        } else {
          if (inputBox.getAttribute('dir') === 'rtl') inputBox.removeAttribute('dir');
          if (inputBox.style.direction === 'rtl') inputBox.style.removeProperty('direction');
          if (inputBox.style.textAlign === 'right') inputBox.style.removeProperty('text-align');
        }
      });

    }

    if (!window.__ANTIGRAVITY_RTL_INPUT_BOUND__) {
      window.__ANTIGRAVITY_RTL_INPUT_BOUND__ = true;
      document.addEventListener('input', (e) => {
        const t = e.target;
        if (!t || typeof t.closest !== 'function') return;
        if (t.closest('[data-testid="agent-input-box"], [id*="agentSidePanelInputBox"]')) {
          scanSmartRTL();
        }
      }, true);
    }



    window.__ANTIGRAVITY_SCAN_RTL__ = scanSmartRTL;

    scanSmartRTL();

    if (!window.__ANTIGRAVITY_QUESTIONS_OBSERVER__) {

      window.__ANTIGRAVITY_RTL_RAF__ = 0;

      window.__ANTIGRAVITY_QUESTIONS_OBSERVER__ = new MutationObserver(() => {

        if (window.__ANTIGRAVITY_RTL_RAF__) return;

        window.__ANTIGRAVITY_RTL_RAF__ = requestAnimationFrame(() => {

          window.__ANTIGRAVITY_RTL_RAF__ = 0;

          window.__ANTIGRAVITY_SCAN_RTL__ = scanSmartRTL;

    scanSmartRTL();

        });

      });

      window.__ANTIGRAVITY_QUESTIONS_OBSERVER__.observe(document.body, { childList: true, subtree: true });

    }



    /* Shift+2 Fix (Only intercepts non-US layouts where Shift+2 does not produce '@') */

    if (!window.__ANTIGRAVITY_AT_FIX__) {

      window.__ANTIGRAVITY_AT_FIX__ = true;

      window.addEventListener('keydown', (e) => {

        if (e.code === 'Digit2' && e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey && e.key !== '@') {

          const active = document.activeElement;

          if (active && (active.isContentEditable || active.tagName === 'INPUT' || active.tagName === 'TEXTAREA')) {

            e.preventDefault();

            e.stopPropagation();

            document.execCommand('insertText', false, '@');

          }

        }

      }, true);

    }



    /* Harmonize Electron Window Controls Overlay with Titlebar */

    function syncTitleBarOverlay() {

      try {

        const hasCustomBtns = Boolean(
          (window.electronNative && window.electronNative.hasCustomWindowControls) ||
          document.querySelector('[data-testid*="window-control"], button[aria-label="Minimize"][aria-label*="window" i]')
        );

        if (!hasCustomBtns && window.electronNative && window.electronNative.setTitleBarOverlay) {

          const isDark = document.body.classList.contains('theme-dark') || document.body.classList.contains('dark');

          const overlayColor = getComputedStyle(document.body).getPropertyValue('--titlebar-bg').trim() || (isDark ? '#12141a' : '#ffffff');

          const symbolColor = isDark ? '#94a3b8' : '#334155';

          window.electronNative.setTitleBarOverlay({

            color: overlayColor,

            symbolColor: symbolColor,

            height: 35

          });

        }

      } catch (_) {}

    }



    syncTitleBarOverlay();



    if (!window.__ANTIGRAVITY_TITLEBAR_OVERLAY_SYNC__) {

      window.__ANTIGRAVITY_TITLEBAR_OVERLAY_SYNC__ = true;

      const themeObs = new MutationObserver(() => syncTitleBarOverlay());

      themeObs.observe(document.body, { attributes: true, attributeFilter: ['class'] });

      themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    }

    /* Keep data-ag-layout synced on <html> unconditionally (works with Persian UI ON or OFF) */
    try {
      const __agLay = ${JSON.stringify(c.uiLayout === 'rtl' ? 'rtl' : 'ltr')};
      if (document.documentElement.getAttribute('data-ag-layout') !== __agLay) {
        document.documentElement.setAttribute('data-ag-layout', __agLay);
      }
    } catch (_) {}
    ${getGlobalThemeRuntimeJs(globalTheme, themeSections)}
    ${getChatToolsRuntimeJs(notifySoundDataUrl)}

  `;

  return { css: cssText, runtimeJs };

}

function generateCss(c) {
  return generateScriptParts(c).css;
}

function generatePersianUiBundle(c) {
  try {
    // Strict opt-in (B1/B4): only inject translator & dictionary when uiLang === 'fa'.
    // In English mode emit only a lightweight teardown if a previous instance exists.
    const enabled = Boolean(c && c.uiLang === 'fa');
    const layout = (c && c.uiLayout === 'rtl') ? 'rtl' : 'ltr';
    if (!enabled && layout !== 'rtl') {
      return `
;(function(){
  try {
    if (window.__ANTIGRAVITY_FA_TRANSLATOR_INSTANCE__) {
      window.__ANTIGRAVITY_FA_TRANSLATOR_INSTANCE__.setState(false, 'ltr');
    }
    var pill = document.getElementById('ag-cleaner-pill');
    if (pill) {
      pill.classList.remove('ag-pill-floating');
      ['position','top','left','right','margin-right','margin-left','z-index'].forEach(function(k){
        pill.style.removeProperty(k);
      });
    }
    if (document.documentElement) {
      document.documentElement.style.removeProperty('--ag-cleaner-right');
    }
  } catch (_) {}
})();
`;
    }
    const dictPath = join(HERE, 'fa-dict.json');
    const enginePath = join(HERE, 'fa-translator.js');
    if (!existsSync(enginePath)) return '';
    if (enabled && !existsSync(dictPath)) return '';
    const dictRaw = enabled ? readFileSync(dictPath, 'utf8') : '{}';
    const engineRaw = readFileSync(enginePath, 'utf8');
    const sig = `${enabled ? 'fa' : 'en'}:${dictRaw.length}:${engineRaw.length}:${enabled ? (JSON.parse(dictRaw).meta?.version || '1') : 'none'}`;
    // Group 5 keeps shell layout decoupled from translation (B10: LTR only; RTL mirroring is Group 6).
    // uiLayout is resolved above, decoupled from uiLang (translation only).
    return `
;(function(){
  try {
    var __sig = ${JSON.stringify(sig)};
    var __enabled = ${JSON.stringify(enabled)};
    var __layout = ${JSON.stringify(layout)};
    if (window.__ANTIGRAVITY_FA_TRANSLATOR_INSTANCE__ && window.__ANTIGRAVITY_FA_SIG__ === __sig) {
      window.__ANTIGRAVITY_FA_TRANSLATOR_INSTANCE__.setState(__enabled, __layout);
      return;
    }
    if (window.__ANTIGRAVITY_FA_TRANSLATOR_INSTANCE__) {
      try { window.__ANTIGRAVITY_FA_TRANSLATOR_INSTANCE__.destroy(); } catch (_) {}
      delete window.__ANTIGRAVITY_FA_TRANSLATOR_INSTANCE__;
    }
    window.__ANTIGRAVITY_FA_DICT__ = ${dictRaw};
    ${engineRaw}
    if (window.__ANTIGRAVITY_FA_TRANSLATOR__ && document.body) {
      var inst = window.__ANTIGRAVITY_FA_TRANSLATOR__.createDOMTranslator(window.__ANTIGRAVITY_FA_DICT__, { enabled: __enabled, layout: __layout });
      window.__ANTIGRAVITY_FA_TRANSLATOR_INSTANCE__ = inst;
      window.__ANTIGRAVITY_FA_SIG__ = __sig;
      window.__ANTIGRAVITY_FA_SYNC__ = function(cfg) {
        if (window.__ANTIGRAVITY_FA_TRANSLATOR_INSTANCE__) {
          var isFa = Boolean(cfg && cfg.uiLang === 'fa');
          var lay = (cfg && cfg.uiLayout === 'rtl') ? 'rtl' : 'ltr';
          window.__ANTIGRAVITY_FA_TRANSLATOR_INSTANCE__.setState(isFa, lay);
        }
      };
      inst.start();
    }
  } catch (e) {
    console.warn('[antigravity-ui] fa-translator error:', e);
  }
})();
`;
  } catch (_) {
    return '';
  }
}

function generateRuntimeJs(c) {
  const { runtimeJs } = generateScriptParts(c);
  const faBundle = generatePersianUiBundle(c);
  return `
(() => {
  window.__AGY_BOOTLOADER_ACTIVE__ = true;
  try {
    const legacyGFonts = document.getElementById('antigravity-gfonts-link');
    if (legacyGFonts) legacyGFonts.remove();
    ${runtimeJs}
    ${faBundle}
  } catch (err) {
    return err.message;
  }
})()
  `;
}

function generateScript(c) {
  const { css, runtimeJs } = generateScriptParts(c);
  const faBundle = generatePersianUiBundle(c);
  return `
(() => {
  try {
    const legacyGFonts = document.getElementById('antigravity-gfonts-link');
    if (legacyGFonts) legacyGFonts.remove();

    let uiStyle = document.getElementById('antigravity-ui-style');
    if (!uiStyle) {
      uiStyle = document.createElement('style');
      uiStyle.id = 'antigravity-ui-style';
      document.head.appendChild(uiStyle);
    }

    uiStyle.textContent = ${JSON.stringify(css)};
    ${runtimeJs}
    ${faBundle}
  } catch (err) {
    return err.message;
  }
})()
  `;
}



// ---------------------------------------------------------------------------

// Direct Instant Injector Engine (No persistent socket stall, 100% Reliable)

// ---------------------------------------------------------------------------

// Autonomous GitHub Update Engine State & Helpers

// ---------------------------------------------------------------------------

function getStudioVersion() {

  try {

    const pkgPath = join(HERE, 'package.json');

    if (existsSync(pkgPath)) {

      const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));

      if (pkg && pkg.version) return pkg.version;

    }

  } catch (_) {}

  return '3.6.24';

}



function compareVersions(v1, v2) {

  const p1 = (v1 || '').replace(/^v/, '').split('.').map(Number);

  const p2 = (v2 || '').replace(/^v/, '').split('.').map(Number);

  for (let i = 0; i < 3; i++) {

    const num1 = p1[i] || 0;

    const num2 = p2[i] || 0;

    if (num1 > num2) return 1;

    if (num1 < num2) return -1;

  }

  return 0;

}



let CURRENT_VERSION = getStudioVersion();

const GITHUB_RAW_BASE = 'https://raw.githubusercontent.com/omid-io/antigravity-ui/main';



let updateState = {

  currentVersion: CURRENT_VERSION,

  latestVersion: CURRENT_VERSION,

  hasUpdate: false,

  checkedAt: 0,

  checking: false,

  error: null

};



let currentActiveConfig = loadConfig();

let lastHealResult = { status: 'unknown', healed: false, restartRequired: false };

const sseClients = new Set();

let lastTelemetry = null;

function notifyBootloaderApply(cssOnly = false) {
  const evtName = cssOnly ? 'apply-css' : 'apply';
  for (const res of Array.from(sseClients)) {
    try {
      res.write(`event: ${evtName}\ndata: ${JSON.stringify({ ts: Date.now() })}\n\n`);
    } catch {
      sseClients.delete(res);
    }
  }
}

function runSelfHealingCheck() {
  try {
    lastHealResult = installBootloaderToAsar({
      asarPath: ASAR_PATH,
      pluginVersion: CURRENT_VERSION,
    });
    if (lastHealResult.healed) {
      console.log(`[antigravity-ui] Bootloader self-healed (${lastHealResult.status}) for Antigravity v${lastHealResult.appVersion || 'unknown'}`);
    }
  } catch (err) {
    lastHealResult = { status: 'error', healed: false, restartRequired: false, error: err?.message || String(err) };
    console.warn('[antigravity-ui] Self-healing check skipped:', err?.message || err);
  }
  return lastHealResult;
}

function buildRuntimeBundle() {
  const myPort = process.env.ANTIGRAVITY_SIDECAR_WEB_PORT || 0;
  const myToken = process.env.ANTIGRAVITY_SIDECAR_UI_TOKEN || '';
  const css = generateCss(currentActiveConfig);
  const runtimeJs = generateRuntimeJs(currentActiveConfig);
  const popupScript = generatePopupBundle(
    currentActiveConfig,
    fontBase64,
    myPort,
    myToken,
    updateState.currentVersion,
    bundledFonts
  );
  return {
    version: updateState.currentVersion,
    css,
    js: `${runtimeJs}\n;\ntry {\n${popupScript}\n} catch (e) { console.error('[antigravity-ui] popup error:', e); }`,
  };
}

function getAntigravityExecutablePath() {
  if (process.platform === 'win32') {
    const p1 = join(homedir(), 'AppData', 'Local', 'Programs', 'Antigravity', 'Antigravity.exe');
    if (existsSync(p1)) return p1;
    const p2 = join(homedir(), 'AppData', 'Local', 'Programs', 'antigravity', 'Antigravity.exe');
    if (existsSync(p2)) return p2;
  } else if (process.platform === 'darwin') {
    return '/Applications/Antigravity.app/Contents/MacOS/Antigravity';
  } else {
    return '/opt/Antigravity/antigravity';
  }
  return process.execPath;
}

function triggerAppRelaunch() {
  const exePath = getAntigravityExecutablePath();
  const workDir = dirname(exePath);
  if (process.platform === 'win32') {
    // Portable equivalent of restart-antigravity.ps1 (no hardcoded desktop paths)
    // Launched out-of-tree via WMI Win32_Process.Create so killing Antigravity never kills the helper.
    // Intelligently honors Antigravity.exe's own "Run as administrator" compatibility flag.
    const lockFile = join(process.env.APPDATA || join(homedir(), 'AppData', 'Roaming'), 'Antigravity', 'lockfile');
    const logFile = join(tmpdir(), 'antigravity-ui-relaunch.log');
    const escapePsSingle = (s) => String(s).replace(/'/g, "''");
    const psScriptPath = join(tmpdir(), `antigravity-ui-relaunch-${process.pid}.ps1`);
    const psScript = [
      "$ErrorActionPreference = 'Continue'",
      `$exePath  = '${escapePsSingle(exePath)}'`,
      `$workDir  = '${escapePsSingle(workDir)}'`,
      `$lockFile = '${escapePsSingle(lockFile)}'`,
      `$logFile  = '${escapePsSingle(logFile)}'`,
      '',
      'function Write-Log {',
      '  param([string]$Msg)',
      '  try {',
      "    $ts = (Get-Date).ToString('yyyy-MM-dd HH:mm:ss.fff')",
      '    Add-Content -LiteralPath $logFile -Value "[$ts] $Msg" -Encoding UTF8 -ErrorAction SilentlyContinue',
      '  } catch {}',
      '}',
      '',
      "\"=== Restart AGY helper started (PID=$PID) ===\" | Add-Content -LiteralPath $logFile -Encoding UTF8 -ErrorAction SilentlyContinue",
      'Write-Log ("exePath=" + $exePath)',
      '',
      'function Test-IsAdmin {',
      '  $id = [Security.Principal.WindowsIdentity]::GetCurrent()',
      '  $pr = [Security.Principal.WindowsPrincipal]$id',
      '  return $pr.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)',
      '}',
      '',
      'function Test-ExeRunAsAdmin {',
      '  param([string]$TargetPath)',
      '  $keys = @(',
      "    'HKCU:\\Software\\Microsoft\\Windows NT\\CurrentVersion\\AppCompatFlags\\Layers',",
      "    'HKLM:\\Software\\Microsoft\\Windows NT\\CurrentVersion\\AppCompatFlags\\Layers'",
      '  )',
      '  foreach ($key in $keys) {',
      '    try {',
      '      if (-not (Test-Path -LiteralPath $key)) { continue }',
      '      $props = Get-ItemProperty -LiteralPath $key -ErrorAction SilentlyContinue',
      '      if (-not $props) { continue }',
      '      foreach ($p in $props.PSObject.Properties) {',
      '        if ($p.Name -and [string]::Equals($p.Name, $TargetPath, [StringComparison]::OrdinalIgnoreCase)) {',
      "          if ([string]$p.Value -match '(?i)\\bRUNASADMIN\\b') { return $true }",
      '        }',
      '      }',
      '    } catch {}',
      '  }',
      '  return $false',
      '}',
      '',
      'function Get-TargetProcesses {',
      '  $list = @()',
      "  $ag = Get-Process -Name 'Antigravity' -ErrorAction SilentlyContinue",
      '  if ($ag) { $list += $ag }',
      '  try {',
      "    $ls = Get-CimInstance Win32_Process -Filter \"Name='language_server.exe'\" -ErrorAction SilentlyContinue |",
      '          Where-Object { $_.ExecutablePath -and $_.ExecutablePath.StartsWith($workDir, [StringComparison]::OrdinalIgnoreCase) }',
      '    if ($ls) {',
      '      foreach ($item in $ls) {',
      '        $p = Get-Process -Id $item.ProcessId -ErrorAction SilentlyContinue',
      '        if ($p) { $list += $p }',
      '      }',
      '    }',
      '  } catch {}',
      '  return $list',
      '}',
      '',
      '# Step 1: Close main windows gracefully',
      '$initial = @(Get-TargetProcesses)',
      'Write-Log ("Initial target processes: " + $initial.Count)',
      'foreach ($p in $initial) {',
      "  if ($p.ProcessName -eq 'Antigravity' -and $p.MainWindowHandle -ne [IntPtr]::Zero) {",
      '    try { [void]$p.CloseMainWindow(); Write-Log ("CloseMainWindow PID=" + $p.Id) } catch { Write-Log ("CloseMainWindow err: " + $_.Exception.Message) }',
      '  }',
      '}',
      '$grace = (Get-Date).AddSeconds(2.5)',
      'while ((Get-Date) -lt $grace) {',
      '  if (@(Get-TargetProcesses).Count -eq 0) { break }',
      '  Start-Sleep -Milliseconds 200',
      '}',
      '',
      '# Step 2: Force-stop remaining Antigravity.exe and matching language_server.exe processes',
      '$rem = @(Get-TargetProcesses)',
      'if ($rem.Count -gt 0) {',
      '  Write-Log ("Force-stopping " + $rem.Count + " process(es)")',
      '  foreach ($p in $rem) {',
      '    if ($p.Id -eq $PID) { continue }',
      '    try { Stop-Process -Id $p.Id -Force -ErrorAction SilentlyContinue } catch {}',
      '  }',
      '}',
      '$wait = (Get-Date).AddSeconds(6)',
      'while ((Get-Date) -lt $wait) {',
      '  if (@(Get-TargetProcesses).Count -eq 0) { break }',
      '  Start-Sleep -Milliseconds 250',
      '}',
      '',
      '# Step 3: Wait briefly for Electron lockfile release (never delete)',
      '$lockDeadline = (Get-Date).AddSeconds(4)',
      'while ((Get-Date) -lt $lockDeadline -and (Test-Path -LiteralPath $lockFile)) {',
      '  try {',
      '    $fs = [System.IO.File]::Open($lockFile, [System.IO.FileMode]::Open, [System.IO.FileAccess]::ReadWrite, [System.IO.FileShare]::None)',
      '    $fs.Close()',
      '    Write-Log "Lockfile released"',
      '    break',
      '  } catch {',
      '    Start-Sleep -Milliseconds 200',
      '  }',
      '}',
      'Start-Sleep -Milliseconds 800',
      '',
      '# Step 4: Smart relaunch honoring Antigravity.exe Run as administrator setting',
      '$wantAdmin = Test-ExeRunAsAdmin -TargetPath $exePath',
      '$isAdmin = Test-IsAdmin',
      'Write-Log ("wantAdmin=" + $wantAdmin + " isAdmin=" + $isAdmin)',
      'try {',
      '  if ($wantAdmin) {',
      '    if ($isAdmin) {',
      '      Start-Process -FilePath $exePath -WorkingDirectory $workDir',
      '    } else {',
      "      Start-Process -FilePath $exePath -WorkingDirectory $workDir -Verb 'RunAs'",
      '    }',
      '  } else {',
      '    if ($isAdmin) {',
      '      # De-escalate cleanly via Explorer desktop shell token so we do not blindly inherit Admin',
      "      Start-Process -FilePath 'explorer.exe' -ArgumentList ('\"' + $exePath + '\"')",
      '    } else {',
      '      Start-Process -FilePath $exePath -WorkingDirectory $workDir',
      '    }',
      '  }',
      '  Write-Log "Relaunch issued successfully"',
      '} catch {',
      '  Write-Log ("Relaunch ERROR: " + $_.Exception.Message)',
      '}',
      '',
      '# Self-cleanup temp helper script',
      'try { Remove-Item -LiteralPath $PSCommandPath -Force -ErrorAction SilentlyContinue } catch {}',
    ].join('\r\n');
    writeFileSync(psScriptPath, psScript, 'utf8');

    // Launch completely out-of-tree via WMI Win32_Process.Create (fallback to direct detached spawn)
    // IMPORTANT: Do NOT set `detached: true` on the short-lived WMI bootstrap launcher on Windows,
    // because DETACHED_PROCESS + stdio:'ignore' silently breaks Win32_Process.Create launching PowerShell.
    const psExe = join(process.env.SystemRoot || 'C:\\Windows', 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe');
    const psCmdLine = `"${psExe}" -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "${psScriptPath}"`;
    const wmiBootstrap = `$r = ([wmiclass]'Win32_Process').Create('${escapePsSingle(psCmdLine)}'); Write-Output ("RET=" + $r.ReturnValue + ";PID=" + $r.ProcessId)`;
    const appendJsLog = (msg) => {
      try {
        writeFileSync(logFile, `[${new Date().toISOString()}] [js] ${msg}\r\n`, { flag: 'a', encoding: 'utf8' });
      } catch (_) {}
    };
    appendJsLog(`triggerAppRelaunch called (pid=${process.pid}) psScript=${psScriptPath}`);
    let launchMethod = 'wmi';
    let launchOk = false;
    let wmiOutput = '';
    let wmiError = '';
    try {
      const r = spawnSync(psExe, ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden', '-Command', wmiBootstrap], {
        encoding: 'utf8',
        windowsHide: true,
        timeout: 8000,
        stdio: ['ignore', 'pipe', 'pipe'],
      });
      wmiOutput = (r.stdout || '').trim();
      wmiError = (r.stderr || (r.error ? r.error.message : '') || '').trim();
      appendJsLog(`wmi status=${r.status} out="${wmiOutput}" err="${wmiError}"`);
      if (r.status === 0 && /RET=0\b/.test(wmiOutput)) {
        launchOk = true;
      }
    } catch (e) {
      wmiError = e?.message || String(e);
      appendJsLog(`wmi exception: ${wmiError}`);
    }
    if (!launchOk) {
      launchMethod = 'spawn-fallback';
      try {
        const fallback = spawn(psExe, ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden', '-File', psScriptPath], {
          detached: true,
          stdio: 'ignore',
          windowsHide: true,
        });
        fallback.on('error', (err) => appendJsLog(`fallback spawn error: ${err?.message || err}`));
        fallback.unref();
        launchOk = true;
        appendJsLog('fallback detached spawn issued');
      } catch (e) {
        appendJsLog(`fallback exception: ${e?.message || e}`);
      }
    }
    return { relaunching: launchOk, platform: 'win32', method: launchMethod, wmiOutput, wmiError, logFile };
  }
  const procName = process.platform === 'darwin' ? 'Antigravity' : 'antigravity';
  const helper = [
    "const { execSync, spawn } = require('child_process');",
    `const exe = ${JSON.stringify(exePath)};`,
    `const cwd = ${JSON.stringify(workDir)};`,
    `const proc = ${JSON.stringify(procName)};`,
    'setTimeout(() => {',
    '  try { execSync(`pkill -TERM -x "${proc}"`, { stdio: "ignore" }); } catch {}',
    '  setTimeout(() => {',
    '    try { execSync(`pkill -KILL -x "${proc}"`, { stdio: "ignore" }); } catch {}',
    '    setTimeout(() => {',
    '      try { spawn(exe, [], { cwd, detached: true, stdio: "ignore" }).unref(); } catch {}',
    '      try { process.exit(0); } catch {}',
    '    }, 800);',
    '  }, 2000);',
    '}, 200);',
  ].join(' ');
  const child = spawn(process.execPath, ['-e', helper], {
    detached: true,
    stdio: 'ignore',
    env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' },
  });
  child.unref();
  return { relaunching: true, platform: process.platform };
}



function injectToLiveWindows(config, force = false) {

  currentActiveConfig = config;

  const port = getDevToolsPort();

  if (!port) {

    return;

  }



  const script = generateScript(config);

  const myPort = process.env.ANTIGRAVITY_SIDECAR_WEB_PORT || 0;

  const myToken = process.env.ANTIGRAVITY_SIDECAR_UI_TOKEN || '';

  const popupScript = generatePopupBundle(config, fontBase64, myPort, myToken, updateState.currentVersion, bundledFonts);



  http.get(`http://127.0.0.1:${port}/json/list`, (res) => {

    let raw = '';

    res.on('data', chunk => raw += chunk);

    res.on('end', () => {

      try {

        const targets = JSON.parse(raw);

        const pages = targets.filter(t => t.type === 'page');



        for (const page of pages) {

          if (!page.webSocketDebuggerUrl) continue;

          try {

            const ws = new WebSocket(page.webSocketDebuggerUrl);

            if (typeof ws.on === 'function') {

              ws.on('error', () => {});

            }

            ws.onerror = () => {};

            ws.onopen = () => {

              // 1. Check health of live page before doing any DOM manipulation

              ws.send(JSON.stringify({

                id: 100,

                method: 'Runtime.evaluate',

                params: {

                  expression: '({ hasStyle: Boolean(document.getElementById("antigravity-ui-style")), hasBtn: Boolean(document.getElementById("antigravity-ui-sidebar-btn")), hasPopup: Boolean(document.getElementById("antigravity-ui-popup")), popupVersion: window.__ANTIGRAVITY_POPUP_VERSION__ || 0, config: window.__ANTIGRAVITY_CONFIG__ || null })',

                  returnByValue: true

                }

              }));

            };

            ws.onmessage = (event) => {

              try {

                const msg = JSON.parse(event.data);

                if (msg.id === 100) {

                  const val = msg.result?.result?.value || {};

                  // Sync config changes to disk

                  if (val.config && JSON.stringify(val.config) !== JSON.stringify(currentActiveConfig)) {

                    currentActiveConfig = val.config;

                    try {

                      const jsonPretty = JSON.stringify(val.config, null, 2);

                      writeFileSync(CONFIG_PATH, jsonPretty, 'utf8');

                      try { writeFileSync(LEGACY_CONFIG_PATH, jsonPretty, 'utf8'); } catch (_) {}

                    } catch (_) {}

                  }



                  // ONLY touch DOM/evaluate if missing required UI elements, missing media fix, or explicitly forced

                  if (force || !val.hasStyle || !val.hasBtn || !val.hasPopup) {

                    ws.send(JSON.stringify({

                      id: 101,

                      method: 'Runtime.evaluate',

                      params: { expression: script, returnByValue: true }

                    }));

                    ws.send(JSON.stringify({

                      id: 102,

                      method: 'Page.addScriptToEvaluateOnNewDocument',

                      params: { source: script }

                    }));

                    ws.send(JSON.stringify({

                      id: 103,

                      method: 'Runtime.evaluate',

                      params: { expression: popupScript, returnByValue: true }

                    }));

                    ws.send(JSON.stringify({

                      id: 104,

                      method: 'Page.addScriptToEvaluateOnNewDocument',

                      params: { source: popupScript }

                    }));

                  } else {

                    setTimeout(() => { try { ws.close(); } catch (_) {} }, 50);

                  }

                }

                if (msg.id === 103) {

                  setTimeout(() => { try { ws.close(); } catch (_) {} }, 100);

                }

              } catch (_) {}

            };

          } catch (_) {}

        }

      } catch (_) {}

    });

  }).on('error', () => {});

}



function teardownLiveWindows(reload = true) {

  const port = getDevToolsPort();

  if (!port) return;



  http.get(`http://127.0.0.1:${port}/json/list`, (res) => {

    let raw = '';

    res.on('data', chunk => raw += chunk);

    res.on('end', () => {

      try {

        const targets = JSON.parse(raw);

        const pages = targets.filter(t => t.type === 'page');



        for (const page of pages) {

          if (!page.webSocketDebuggerUrl) continue;

          try {

            const ws = new WebSocket(page.webSocketDebuggerUrl);

            ws.onerror = () => {};

            ws.onopen = () => {

              const teardownScript = `(() => {

                const ids = ['antigravity-ui-style', 'antigravity-ui-sidebar-btn', 'antigravity-ui-sidebar-btn-wrap', 'antigravity-ui-popup', 'antigravity-update-modal'];

                for (const id of ids) {

                  const el = document.getElementById(id);

                  if (el) el.remove();

                }

                if (window.__antigravityUiObserver) {

                  try { window.__antigravityUiObserver.disconnect(); } catch (_) {}

                  delete window.__antigravityUiObserver;

                }

                delete window.__ANTIGRAVITY_CONFIG__;

                delete window.__ANTIGRAVITY_POPUP_VERSION__;

                delete window.__ANTIGRAVITY_UI_PAYLOAD_LOADED__;

                ${reload ? 'location.reload();' : ''}

              })()`;

              ws.send(JSON.stringify({

                id: 999,

                method: 'Runtime.evaluate',

                params: { expression: teardownScript }

              }));

              setTimeout(() => {

                try { ws.close(); } catch (_) {}

              }, 400);

            };

          } catch (_) {}

        }

      } catch (_) {}

    });

  }).on('error', () => {});

}



let healthCheckInterval = null;



if (isDirectRun) {

  runSelfHealingCheck();

  // Continuous background health check (every 3s, self-teardown if plugin folder was removed)
  healthCheckInterval = setInterval(() => {
    if (!existsSync(HERE) || !existsSync(join(HERE, 'main.mjs'))) {
      if (healthCheckInterval) clearInterval(healthCheckInterval);
      try { process.exit(0); } catch (_) {}
    }
  }, 3000);

}



// ---------------------------------------------------------------------------

let app;

try {

  app = new SidecarApp();

} catch (_) {

  app = {

    page: () => {},

    api: () => {},

    run: () => {}

  };

}



const readLocal = (filename) => readFileSync(join(HERE, filename), 'utf8');

app.api('/font.woff2', () => new Response(readFileSync(join(HERE, 'Vazirmatn-Variable.woff2')), { contentType: 'font/woff2' }), 'GET');

app.api('/logo.svg', () => new Response(readFileSync(join(HERE, 'logo.svg')), { contentType: 'image/svg+xml' }), 'GET');

app.api('/icon.png', () => new Response(readFileSync(join(HERE, 'icon.png')), { contentType: 'image/png' }), 'GET');
app.api('/favicon.ico', () => new Response(readFileSync(join(HERE, 'icon.png')), { contentType: 'image/png' }), 'GET');



// ---------------------------------------------------------------------------

// Autonomous GitHub Update Engine

// ---------------------------------------------------------------------------

async function checkGitHubUpdate() {

  if (updateState.checking) return updateState;

  updateState.checking = true;

  updateState.error = null;

  try {

    let data = null;

    try {

      const res = await fetch(`${GITHUB_RAW_BASE}/package.json?t=${Date.now()}`, {

        signal: AbortSignal.timeout(5000)

      });

      if (res.ok) data = await res.json();

    } catch (_) {}



    if (!data) {

      try {

        const cdnRes = await fetch(`https://cdn.jsdelivr.net/gh/omid-io/antigravity-ui@main/package.json?t=${Date.now()}`, {

          signal: AbortSignal.timeout(5000)

        });

        if (cdnRes.ok) data = await cdnRes.json();

      } catch (_) {}

    }



    if (data && data.version) {

      updateState.latestVersion = data.version;

      updateState.hasUpdate = compareVersions(data.version, updateState.currentVersion) > 0;

      updateState.checkedAt = Date.now();

    }

  } catch (err) {

    updateState.error = err.message;

  } finally {

    updateState.checking = false;

  }

  return updateState;

}



// Check once on sidecar boot in background (zero blocking)

if (isDirectRun) {
  setTimeout(() => {

    checkGitHubUpdate().catch(() => {});

  }, 3000);
}



async function downloadAndApplyUpdate() {

  try {

    const filesToUpdate = [

      { name: 'package.json', rel: 'plugin/sidecars/studio/package.json', dest: join(HERE, 'package.json') },

      { name: 'asar-healer.mjs', rel: 'plugin/sidecars/studio/asar-healer.mjs', dest: join(HERE, 'asar-healer.mjs') },

      { name: 'agy-boot.js', rel: 'plugin/sidecars/studio/agy-boot.js', dest: join(HERE, 'agy-boot.js') },

      { name: 'popup-engine.js', rel: 'plugin/sidecars/studio/popup-engine.js', dest: join(HERE, 'popup-engine.js') },

      { name: 'global-themes.mjs', rel: 'plugin/sidecars/studio/global-themes.mjs', dest: join(HERE, 'global-themes.mjs') },

      { name: 'fonts-manager.mjs', rel: 'plugin/sidecars/studio/fonts-manager.mjs', dest: join(HERE, 'fonts-manager.mjs') },

      { name: 'chat-tools.mjs', rel: 'plugin/sidecars/studio/chat-tools.mjs', dest: join(HERE, 'chat-tools.mjs') },

      { name: 'fa-dict.json', rel: 'plugin/sidecars/studio/fa-dict.json', dest: join(HERE, 'fa-dict.json') },

      { name: 'fa-translator.js', rel: 'plugin/sidecars/studio/fa-translator.js', dest: join(HERE, 'fa-translator.js') },

      { name: 'assets/notify.mp3', rel: 'plugin/sidecars/studio/assets/notify.mp3', dest: join(HERE, 'assets', 'notify.mp3'), binary: true },

      { name: 'main.mjs', rel: 'plugin/sidecars/studio/main.mjs', dest: join(HERE, 'main.mjs') },

      { name: 'index.html', rel: 'plugin/sidecars/studio/index.html', dest: join(HERE, 'index.html') },

      { name: 'app.js', rel: 'plugin/sidecars/studio/app.js', dest: join(HERE, 'app.js') },

      { name: 'styles.css', rel: 'plugin/sidecars/studio/styles.css', dest: join(HERE, 'styles.css') }

    ];



    const downloadedContents = {};



    for (const f of filesToUpdate) {

      let content = null;

      try {

        const resp = await fetch(`${GITHUB_RAW_BASE}/${f.rel}?t=${Date.now()}`, { signal: AbortSignal.timeout(8000) });

        if (resp.ok) {

          if (f.binary) {
            const buf = Buffer.from(await resp.arrayBuffer());
            if (buf.length > 5) content = buf;
          } else {
            const text = await resp.text();
            if (text && text.length > 5) content = text;
          }

        }

      } catch (_) {}



      if (!content) {

        try {

          const resp = await fetch(`https://cdn.jsdelivr.net/gh/omid-io/antigravity-ui@main/${f.rel}?t=${Date.now()}`, { signal: AbortSignal.timeout(8000) });

          if (resp.ok) {

            if (f.binary) {
              const buf = Buffer.from(await resp.arrayBuffer());
              if (buf.length > 5) content = buf;
            } else {
              const text = await resp.text();
              if (text && text.length > 5) content = text;
            }

          }

        } catch (_) {}

      }



      if (!content) {

        return { success: false, error: `Failed to download ${f.name} from mirrors` };

      }

      downloadedContents[f.name] = { dest: f.dest, content, binary: Boolean(f.binary) };

    }



    for (const name of Object.keys(downloadedContents)) {

      const item = downloadedContents[name];

      mkdirSync(dirname(item.dest), { recursive: true });
      if (item.binary) writeFileSync(item.dest, item.content);
      else writeFileSync(item.dest, item.content, 'utf8');

    }



    CURRENT_VERSION = updateState.latestVersion;

    updateState.currentVersion = updateState.latestVersion;

    updateState.hasUpdate = false;

    runSelfHealingCheck();
    notifyBootloaderApply();

    // Force re-inject new engine to open Electron windows in 0ms!

    injectToLiveWindows(currentActiveConfig, true);



    // Gracefully restart sidecar so supervisor (restart_policy: always) loads fresh code into memory

    setTimeout(() => {

      try {

        process.exit(0);

      } catch (_) {}

    }, 1200);



    return { success: true, version: updateState.latestVersion };

  } catch (err) {

    return { success: false, error: err.message };

  }

}



app.api('/api/status', () => {

  const boot = inspectBootloaderState(ASAR_PATH);

  return {

    version: updateState.currentVersion,

    nodeVersion: process.version,

    cdpPort: getDevToolsPort(),

    asarPatched: existsSync(ASAR_PATH + '.meta.json'),

    bootloader: { ...boot, ...lastHealResult },

    configExists: existsSync(CONFIG_PATH),

    updateState

  };

}, 'GET');

app.api('/api/bootloader-status', () => {

  const boot = inspectBootloaderState(ASAR_PATH);

  return { ...boot, ...lastHealResult };

}, 'GET');

app.api('/api/relaunch', () => {

  return triggerAppRelaunch();

}, 'POST');



app.api('/api/check-update', async () => {

  return await checkGitHubUpdate();

}, 'GET');



app.api('/api/perform-update', async () => {

  return await downloadAndApplyUpdate();

}, 'POST');



// Dedicated Local HTTP Server with Auto-Port Fallback for 1-Click Zero-Downtime Live Updates

function startLocalUpdateServer(port = 58888) {

  try {

    const localHttp = http.createServer(async (req, res) => {

      res.setHeader('Access-Control-Allow-Origin', '*');

      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');

      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

      res.setHeader('Access-Control-Allow-Private-Network', 'true');



      if (req.method === 'OPTIONS') {

        res.writeHead(204);

        res.end();

        return;

      }



      const url = new URL(req.url, `http://127.0.0.1:${port}`);

      if (url.pathname === '/api/events' && req.method === 'GET') {

        res.writeHead(200, {

          'Content-Type': 'text/event-stream',

          'Cache-Control': 'no-cache',

          'Connection': 'keep-alive',

        });

        res.write(': connected\n\n');

        sseClients.add(res);

        const ping = setInterval(() => {

          try { res.write(': ping\n\n'); } catch {}

        }, 25000);

        req.on('close', () => {

          clearInterval(ping);

          sseClients.delete(res);

        });

        return;

      }

      if (url.pathname === '/api/runtime-css' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({
          version: updateState.currentVersion,
          css: generateCss(currentActiveConfig),
          config: currentActiveConfig,
        }));
        return;
      }

      if (url.pathname === '/api/runtime-bundle' && req.method === 'GET') {

        res.writeHead(200, { 'Content-Type': 'application/json' });

        res.end(JSON.stringify(buildRuntimeBundle()));

        return;

      }

      if (url.pathname === '/api/debug-telemetry' && req.method === 'POST') {
        let body = '';
        req.on('data', (chunk) => { body += chunk; });
        req.on('end', () => {
          try {
            lastTelemetry = JSON.parse(body || '{}');
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ ok: true }));
          } catch (err) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ ok: false, error: err.message }));
          }
        });
        return;
      }

      if (url.pathname === '/api/debug-telemetry' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ...(lastTelemetry || { empty: true }), sseClients: sseClients.size }));
        return;
      }

      if (url.pathname === '/api/debug-capture' && req.method === 'POST') {
        const chunks = [];
        req.on('data', (c) => chunks.push(c));
        req.on('end', () => {
          try {
            const nameParam = (url.searchParams.get('name') || 'hub_capture.png').replace(/[^a-zA-Z0-9._-]/g, '_');
            const outDir = join(tmpdir(), 'antigravity-ui-captures');
            mkdirSync(outDir, { recursive: true });
            const outPath = join(outDir, nameParam.endsWith('.png') ? nameParam : `${nameParam}.png`);
            writeFileSync(outPath, Buffer.concat(chunks));
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ ok: true, path: outPath }));
          } catch (err) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ ok: false, error: err.message }));
          }
        });
        return;
      }

      if (url.pathname === '/api/trigger-capture' && req.method === 'POST') {
        for (const sseRes of Array.from(sseClients)) {
          try { sseRes.write(`event: capture\ndata: ${JSON.stringify({ ts: Date.now() })}\n\n`); } catch { sseClients.delete(sseRes); }
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, clients: sseClients.size }));
        return;
      }

      if (url.pathname === '/api/bootloader-status' && req.method === 'GET') {

        const boot = inspectBootloaderState(ASAR_PATH);

        res.writeHead(200, { 'Content-Type': 'application/json' });

        res.end(JSON.stringify({ ...boot, ...lastHealResult }));

        return;

      }

      if (url.pathname === '/api/relaunch' && req.method === 'POST') {

        res.writeHead(200, { 'Content-Type': 'application/json' });

        res.end(JSON.stringify(triggerAppRelaunch()));

        return;

      }

      if (url.pathname === '/api/config' && req.method === 'GET') {

        res.writeHead(200, { 'Content-Type': 'application/json' });

        res.end(JSON.stringify(loadConfig()));

        return;

      }

      if (url.pathname === '/api/config' && req.method === 'POST') {

        let body = '';

        req.on('data', (chunk) => { body += chunk; });

        req.on('end', () => {

          try {

            const data = JSON.parse(body || '{}');

            const jsonStr = JSON.stringify(data, null, 2);

            writeFileSync(CONFIG_PATH, jsonStr, 'utf8');

            try { writeFileSync(LEGACY_CONFIG_PATH, jsonStr, 'utf8'); } catch (_) {}

            const prevGt = currentActiveConfig?.globalTheme;
            const prevSec = JSON.stringify(currentActiveConfig?.themeSections || {});
            const prevLang = currentActiveConfig?.uiLang === 'fa' ? 'fa' : 'en';
            const nextLang = data?.uiLang === 'fa' ? 'fa' : 'en';
            const prevLayout = currentActiveConfig?.uiLayout === 'rtl' ? 'rtl' : 'ltr';
            const nextLayout = data?.uiLayout === 'rtl' ? 'rtl' : 'ltr';
            const themeChanged = prevGt !== data?.globalTheme || prevSec !== JSON.stringify(data?.themeSections || {});
            const langChanged = prevLang !== nextLang;
            const layoutChanged = prevLayout !== nextLayout;
            const needsJsReload = themeChanged || langChanged || layoutChanged;

            currentActiveConfig = data;

            notifyBootloaderApply(!needsJsReload);

            injectToLiveWindows(data, needsJsReload);

            res.writeHead(200, { 'Content-Type': 'application/json' });

            res.end(JSON.stringify({ success: true, config: data }));

          } catch (err) {

            res.writeHead(400, { 'Content-Type': 'application/json' });

            res.end(JSON.stringify({ success: false, error: err.message }));

          }

        });

        return;

      }

      if (url.pathname === '/api/fonts' && req.method === 'GET') {
        const force = url.searchParams.get('refresh') === '1';
        const curated = getCuratedInstalledFonts(force);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({
          ok: true,
          bundled: Object.keys(bundledFonts),
          custom: customFontStore.list(),
          fontiranText: curated.fontiranText,
          famousFa: curated.famousFa,
          famousEn: curated.famousEn,
          famousCode: curated.famousCode,
        }));
        return;
      }

      if (url.pathname === '/api/fonts/data' && req.method === 'GET') {
        const name = url.searchParams.get('name') || '';
        const cf = customFontStore.get(name);
        let entry = null;
        if (cf) entry = { b64: cf.b64, format: cf.format, mime: cf.mime };
        else if (bundledFonts[name]) entry = { b64: bundledFonts[name], format: 'woff2', mime: 'font/woff2' };
        if (!entry) {
          res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ ok: false, error: 'Font not found.' }));
          return;
        }
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ ok: true, name, ...entry }));
        return;
      }

      if (url.pathname === '/api/fonts/add' && req.method === 'POST') {
        let body = '';
        let aborted = false;
        req.on('data', (chunk) => {
          body += chunk;
          if (body.length > 30 * 1024 * 1024) { aborted = true; req.destroy(); }
        });
        req.on('end', () => {
          if (aborted) return;
          try {
            const data = JSON.parse(body || '{}');
            const result = customFontStore.add(data, bundledFonts);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(result));
          } catch (err) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ ok: false, error: err.message }));
          }
        });
        return;
      }

      if (url.pathname === '/api/fonts/remove' && req.method === 'POST') {
        let body = '';
        req.on('data', (chunk) => { body += chunk; });
        req.on('end', () => {
          try {
            const data = JSON.parse(body || '{}');
            const result = customFontStore.remove(data.name);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(result));
          } catch (err) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ ok: false, error: err.message }));
          }
        });
        return;
      }

      if (url.pathname === '/api/assets/notify.mp3' && req.method === 'GET') {
        if (!notifySoundBuf) {
          res.writeHead(404, { 'Content-Type': 'text/plain' });
          res.end('notify.mp3 not found');
          return;
        }
        res.writeHead(200, { 'Content-Type': 'audio/mpeg', 'Cache-Control': 'public, max-age=3600' });
        res.end(notifySoundBuf);
        return;
      }

      if (url.pathname === '/api/check-update') {

        const freshDiskVer = getStudioVersion();

        CURRENT_VERSION = freshDiskVer;

        updateState.currentVersion = freshDiskVer;

        const st = await checkGitHubUpdate();

        res.writeHead(200, { 'Content-Type': 'application/json' });

        res.end(JSON.stringify({

          updateAvailable: st.hasUpdate,

          currentVersion: updateState.currentVersion,

          remoteVersion: st.latestVersion

        }));

        return;

      }



      if ((url.pathname === '/api/restore' || url.pathname === '/api/teardown' || url.pathname === '/api/uninstall') && (req.method === 'POST' || req.method === 'GET')) {

        try {

          if (healthCheckInterval) {

            clearInterval(healthCheckInterval);

            healthCheckInterval = null;

          }

          teardownLiveWindows(true);

          res.writeHead(200, { 'Content-Type': 'application/json' });

          res.end(JSON.stringify({ success: true, restored: true }));



          // Gracefully terminate sidecar process

          setTimeout(() => {

            try { process.exit(0); } catch (_) {}

          }, 600);

        } catch (err) {

          res.writeHead(500, { 'Content-Type': 'application/json' });

          res.end(JSON.stringify({ success: false, error: err.message }));

        }

        return;

      }



      if ((url.pathname === '/api/reload' || url.pathname === '/api/restart') && (req.method === 'POST' || req.method === 'GET')) {

        try {

          const freshDiskVer = getStudioVersion();

          CURRENT_VERSION = freshDiskVer;

          updateState.currentVersion = freshDiskVer;

          if (updateState.latestVersion) {

            updateState.hasUpdate = compareVersions(updateState.latestVersion, freshDiskVer) > 0;

          }



          // Hot-reload global-themes.mjs and popup-engine.js from disk (no app restart needed)
          const reloadedModules = await hotReloadModules();

          // Force re-inject new engine to live Electron windows immediately

          notifyBootloaderApply();

          try {

            injectToLiveWindows(currentActiveConfig, true);

          } catch (_) {}



          res.writeHead(200, { 'Content-Type': 'application/json' });

          res.end(JSON.stringify({ success: true, version: freshDiskVer, reloaded: true, modules: reloadedModules }));



          // Gracefully restart sidecar process so supervisor loads clean memory state

          setTimeout(() => {

            try { process.exit(0); } catch (_) {}

          }, 800);

        } catch (err) {

          res.writeHead(500, { 'Content-Type': 'application/json' });

          res.end(JSON.stringify({ success: false, error: err.message }));

        }

        return;

      }



      if (url.pathname === '/api/perform-update' && req.method === 'POST') {

        try {

          const result = await downloadAndApplyUpdate();

          res.writeHead(result.success ? 200 : 500, { 'Content-Type': 'application/json' });

          res.end(JSON.stringify(result));

        } catch (err) {

          res.writeHead(500, { 'Content-Type': 'application/json' });

          res.end(JSON.stringify({ success: false, error: err.message }));

        }

        return;

      }



      res.writeHead(404);

      res.end('Not Found');

    });



    localHttp.listen(port, '127.0.0.1', () => {

      console.log(`[antigravity-ui] Dedicated update server listening on 127.0.0.1:${port}`);

    });

    localHttp.on('error', (err) => {

      if (err.code === 'EADDRINUSE' && port === 58888) {

        startLocalUpdateServer(58889);

      } else {

        console.warn(`[antigravity-ui] Update server port ${port} error:`, err.message);

      }

    });

  } catch (_) {}

}



if (isDirectRun) {
  startLocalUpdateServer(58888);
}



app.api('/api/config', () => {

  return loadConfig();

}, 'GET');



app.api('/api/config', (data) => {

  try {

    const jsonStr = JSON.stringify(data, null, 2);

    writeFileSync(CONFIG_PATH, jsonStr, 'utf8');

    try { writeFileSync(LEGACY_CONFIG_PATH, jsonStr, 'utf8'); } catch (_) {}

    

    // Live update all open pages immediately!

    currentActiveConfig = data;

    notifyBootloaderApply();

    injectToLiveWindows(data);

    return { success: true, config: data };

  } catch (err) {

    return { success: false, error: err.message };

  }

});



function loadConfig() {

  const targetPath = existsSync(CONFIG_PATH) ? CONFIG_PATH : (existsSync(LEGACY_CONFIG_PATH) ? LEGACY_CONFIG_PATH : null);

  if (!targetPath) {

    return {

      isRTL: true,

      forceRTL: false,

      uiLang: 'en',

      uiPersian: false,

      uiLayout: 'ltr',

      lh: '1.6',

      fs: '16',

      faFont: '',

      enFont: '',

      codeFont: '',

      panelFont: '',

      fixAtSign: true,

      compactDensity: false,
      narrowSidebar: false,
      narrowSidebarWidth: 185,

      floatingSidebar: true,

      respSound: false,
      turnNav: false,

      globalTheme: 'soft',

      themeSections: { ...DEFAULT_THEME_SECTIONS },

      userMsgEnabled: true,

      inputBoxEnabled: false,

      userMsgDark: { bg: '#1e2433', text: '#f1f5f9', border: '#384c6e', borderWidth: '1.5', shadow: 'soft' },

      userMsgLight: { bg: '#f0f4ff', text: '#0f172a', border: '#cbd5e1', borderWidth: '1.5', shadow: 'soft' },

    };

  }

  try {

    return JSON.parse(readFileSync(targetPath, 'utf8'));

  } catch (_) {

    return {};

  }

}



if (isDirectRun) {

  try { app.run(); } catch (_) {}

}



export { generateCss, generateRuntimeJs, generateScript, injectToLiveWindows };

