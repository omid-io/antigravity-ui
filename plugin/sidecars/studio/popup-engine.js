function generatePresetComponentVars(preset, isDark) {



  const p = (preset || 'none').toLowerCase();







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







export function generatePopupBundle(config, fontBase64, sidecarPort, sidecarToken, currentVersion = '3.6.13', bundledFonts = {}) {



  const cfgJson = JSON.stringify(config);



  return `



(() => {



  const POPUP_ENGINE_VERSION = "${currentVersion}-2400ui47-scheme-persist";



  const popupEl = document.getElementById('antigravity-ui-popup');



  if (window.__ANTIGRAVITY_UI_POPUP_LOADED__ === POPUP_ENGINE_VERSION && popupEl) {



    if (typeof window.__ANTIGRAVITY_SYNC_CONFIG__ === 'function') {



      try { window.__ANTIGRAVITY_SYNC_CONFIG__(${cfgJson}); } catch (_) {}



    }



    return;



  }



  window.__ANTIGRAVITY_UI_POPUP_LOADED__ = POPUP_ENGINE_VERSION;



  window.__ANTIGRAVITY_POPUP_VERSION__ = POPUP_ENGINE_VERSION;



  const prevContainer = document.getElementById('antigravity-ui-widget-container');



  if (prevContainer) prevContainer.remove();



  const prevPopup = document.getElementById('antigravity-ui-popup');



  if (prevPopup) prevPopup.remove();



  const prevBtn = document.getElementById('antigravity-ui-sidebar-btn');



  if (prevBtn) prevBtn.remove();







  const SIDECAR_PORT = ${sidecarPort || 0};



  const SIDECAR_TOKEN = "${sidecarToken || ''}";



  const FONT_BASE64 = "${fontBase64 || ''}";



  const BUNDLED_FONTS = ${JSON.stringify(bundledFonts)};



  let currentConfig = ${cfgJson};



  try {



    const cached = localStorage.getItem('__antigravity_ui_config__');



    if (cached) {



      const parsed = JSON.parse(cached);



      if (parsed && typeof parsed === 'object') {



        currentConfig = Object.assign({}, currentConfig, parsed);



      }



    }



  } catch (_) {}







  // Preset CSS variables generator (In-Browser Execution)



  function generatePresetComponentVars(preset, isDark) {



  const p = (preset || 'none').toLowerCase();







  if (p === 'clay') {



    if (!isDark) {



      return \`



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



      \`;



    } else {



      return \`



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



      \`;



    }



  }







  if (p === '3d') {



    if (!isDark) {



      return \`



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



      \`;



    } else {



      return \`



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



      \`;



    }



  }







  if (p === 'glow') {



    if (!isDark) {



      return \`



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



      \`;



    } else {



      return \`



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



      \`;



    }



  }







  if (p === 'soft') {



    if (!isDark) {



      return \`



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



      \`;



    } else {



      return \`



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



      \`;



    }



  }







  // Default 'none' (Sleek Linear Minimal)



  if (!isDark) {



    return \`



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



    \`;



  } else {



    return \`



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



    \`;



  }



}







  const POPUP_FA_DICT = {
    'General': 'عمومی',
    'Themes': 'تم‌ها',
    'Workspace': 'محیط کار',
    'Text & RTL': 'متن و جهت',
    'Chat': 'چت',
    'Sidebar': 'سایدبار',
    'DIRECTION & RTL': 'جهت و راست‌به‌چپ',
    'DIRECTION & LAYOUT': 'جهت و چیدمان',
    'Direction & Layout': 'جهت و چیدمان',
    'Direction & RTL': 'جهت و راست‌به‌چپ',
    'Smart RTL': 'راست‌چین هوشمند',
    'Force RTL': 'راست‌چین اجباری',
    'Persian UI': 'رابط فارسی',
    'Mirrored RTL': 'چیدمان آینه‌ای',
    'Top OS menu updates after Restart AGY.': 'منوی بالای برنامه پس از راه‌اندازی مجدد تغییر می‌کند.',
    'FONTS': 'فونت‌ها',
    'Fonts': 'فونت‌ها',
    'TYPOGRAPHY': 'تایپوگرافی',
    'TYPOGRAPHY SCALES': 'تایپوگرافی و فونت',
    'Typography Scales': 'تایپوگرافی و فونت',
    'Typography': 'تایپوگرافی',
    'Persian Font': 'فونت فارسی',
    'English Font': 'فونت انگلیسی',
    'Code Font': 'فونت کد',
    'Panel Font': 'فونت پنل',
    '+ Upload Font': 'افزودن فونت',
    'Remove': 'حذف',
    'UI SCALES (%)': 'مقیاس رابط کاربری',
    'Settings': 'تنظیمات',
    'Model': 'مدل',
    'Chat %': 'چت (%)',
    'Settings %': 'تنظیمات (%)',
    'Model %': 'مدل (%)',
    'THEMES': 'تم‌ها',
    'Default': 'پیش‌فرض',
    'Glassmorphism': 'گلس‌مورفیسم',
    'Apple Style': 'اپل',
    'Liquid Glass': 'شیشه مایع',
    'Soft': 'نرم',
    'Clay': 'خاک رسی',
    'THEME SECTIONS': 'بخش‌های تم',
    'Shell & Menus': 'پوسته و منوها',
    'Floating Sidebar': 'سایدبار شناور',
    'Composer': 'کادر پیام',
    'User Bubble': 'حباب کاربر',
    'Cards & Settings': 'کارت‌ها و تنظیمات',
    'User Bubble Theme': 'تم حباب کاربر',
    'Custom User Bubble Style': 'استایل سفارشی حباب کاربر',
    'Dark': 'تاریک',
    'Light': 'روشن',
    'Dark Mode': 'حالت تاریک',
    'Light Mode': 'حالت روشن',
    'Dark Theme': 'تم تاریک',
    'Light Theme': 'تم روشن',
    'Background Color': 'رنگ پس‌زمینه',
    'Harmonize Chat Input Border': 'هماهنگی کادر پیام',
    'Sync input box border and glow with user bubble style': 'هماهنگ‌سازی رنگ کادر و درخشش ورودی با حباب کاربر',
    'Chat Typography': 'تایپوگرافی چت',
    'CHAT TYPOGRAPHY': 'تایپوگرافی چت',
    'Font Size (px)': 'اندازه فونت',
    'Font Size': 'اندازه فونت',
    'Line Height': 'ارتفاع خط',
    'Chat Tools': 'ابزارهای چت',
    'Chat Tools & Sound': 'ابزارهای چت و صدا',
    'CHAT TOOLS & SOUND': 'ابزارهای چت و صدا',
    'Response End Sound': 'صدای پایان پاسخ',
    'Sound': 'صدا',
    'Play notification chime when AI finishes': 'پخش صدای اعلان هنگام پایان پاسخ هوش مصنوعی',
    'Turn Navigator': 'ناوبری پیام‌ها',
    'Turn Navigator (↑/↓)': 'ناوبری پیام‌ها',
    'Easy prev/next buttons beside timeline dots': 'دکمه‌های قبلی/بعدی کنار دایره‌های تایم‌لاین',
    'Test': 'تست',
    'SIDEBAR FONT': 'فونت سایدبار',
    'Sidebar Font': 'فونت سایدبار',
    'Sidebar Font Size': 'اندازه فونت سایدبار',
    'Max Width': 'حداکثر عرض',
    'SIDEBAR LAYOUT': 'چیدمان سایدبار',
    'Sidebar Ergonomics': 'چیدمان سایدبار',
    'SIDEBAR ERGONOMICS': 'چیدمان سایدبار',
    'Compact Sidebar Density': 'چیدمان فشرده سایدبار',
    'Narrow Sidebar (< 240px)': 'سایدبار باریک',
    'Sidebar Max Width': 'حداکثر عرض سایدبار',
    'Sidebar Width': 'عرض سایدبار',
    'Compact Density': 'چیدمان فشرده',
    'Narrow Sidebar': 'سایدبار باریک',
    'Fix @ Mentions': 'اصلاح نمایش @',
    'Restart AGY': 'ریستارت برنامه',
    'Star on GitHub': 'ستاره در گیت‌هاب',
    'Check for updates': 'بررسی آپدیت',
    'Text Color': 'رنگ متن',
    'Background': 'پس‌زمینه',
    'Border Color': 'رنگ کادر',
    'Border Width': 'ضخامت کادر',
    'Border Radius': 'گردی گوشه',
    'Shadow': 'سایه',
    'None': 'بدون',
    'Glow': 'درخشش',
    'Presets': 'پریست‌ها',
    'Input Box Style': 'استایل کادر ورودی',
    'Custom Input Box': 'کادر ورودی سفارشی',
    'Reset': 'بازنشانی',
    'Close': 'بستن',
    'Apply': 'اعمال',
    'Cancel': 'لغو',
    'Restart Antigravity?': 'راه‌اندازی مجدد برنامه؟',
    'All open windows and active sessions will close and reopen automatically.': 'همه پنجره‌های باز و نشست‌های فعال بسته می‌شوند و به‌طور خودکار دوباره باز خواهند شد.',
    'Restart': 'ریستارت',
    "Don't ask again": 'دیگر نپرس',
    'Restart Now': 'ریستارت الان'
  };
  const popupOrigTextMap = new WeakMap();
  function applyPopupLanguage(lang) {
    const mode = lang === 'fa' ? 'fa' : 'en';
    const root = document.getElementById('antigravity-ui-popup');
    if (root) {
      root.setAttribute('data-popup-lang', mode);
      root.setAttribute('dir', mode === 'fa' ? 'rtl' : 'ltr');
      root.style.direction = mode === 'fa' ? 'rtl' : 'ltr';
      root.style.textAlign = mode === 'fa' ? 'right' : 'left';
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      let node;
      while ((node = walker.nextNode())) {
        const pe = node.parentElement;
        if (!pe || pe.tagName === 'SCRIPT' || pe.tagName === 'STYLE' || pe.tagName === 'SELECT' || pe.tagName === 'OPTION') continue;
        const raw = node.nodeValue || '';
        const trimmed = raw.trim();
        if (!trimmed) continue;
        if (!popupOrigTextMap.has(node)) {
          popupOrigTextMap.set(node, raw);
        }
        const orig = popupOrigTextMap.get(node);
        const origTrim = orig.trim();
        if (mode === 'fa') {
          if (POPUP_FA_DICT[origTrim]) {
            node.nodeValue = orig.replace(origTrim, POPUP_FA_DICT[origTrim]);
          }
        } else {
          if (node.nodeValue !== orig) {
            node.nodeValue = orig;
          }
        }
      }
    }
    const sbLabel = document.getElementById('antigravity-ui-sidebar-btn-label');
    if (sbLabel) {
      sbLabel.textContent = mode === 'fa' ? 'استودیو رابط کاربری' : 'UI Studio';
    }
    const sbBtn = document.getElementById('antigravity-ui-sidebar-btn');
    if (sbBtn) {
      sbBtn.setAttribute('aria-label', mode === 'fa' ? 'استودیو رابط کاربری' : 'UI Studio');
      sbBtn.setAttribute('title', mode === 'fa' ? 'استودیو رابط کاربری' : 'UI Studio');
    }
  }

  // 0. Lightweight config state sync (CSS/JS injected by agy-boot.js bootloader)
  function applyConfigDirectly(c) {
    if (!c) return;
    window.__ANTIGRAVITY_CONFIG__ = c;
    try { localStorage.setItem('__antigravity_ui_config__', JSON.stringify(c)); } catch (_) {}
    try {
      const htmlEl = document.documentElement;
      const gt = c.globalTheme || 'soft';
      if (gt && gt !== 'default') {
        htmlEl.setAttribute('data-ag-global-theme', gt);
      } else {
        htmlEl.removeAttribute('data-ag-global-theme');
      }
      const sec = c.themeSections || {};
      if (sec) {
        const activeSec = ['shell', 'sidebar', 'composer', 'bubble', 'cards'].filter(k => sec[k] !== false);
        htmlEl.setAttribute('data-ag-theme-sections', activeSec.join(','));
      }
    } catch (_) {}
    try {
      if (typeof window.__AGY_SYNC_CHAT_TOOLS__ === 'function') window.__AGY_SYNC_CHAT_TOOLS__();
    } catch (_) {}
    try {
      if (typeof window.__ANTIGRAVITY_FA_SYNC__ === 'function') window.__ANTIGRAVITY_FA_SYNC__(c);
    } catch (_) {}
    try {
      if (typeof applyPopupLanguage === 'function') applyPopupLanguage(c.uiLang === 'fa' ? 'fa' : 'en');
    } catch (_) {}
    try {
      if (c.uiLayout === 'rtl') {
        document.documentElement.setAttribute('data-ag-layout', 'rtl');
      } else {
        document.documentElement.removeAttribute('data-ag-layout');
      }
    } catch (_) {}
    try {
      const styleId = 'agy-ui-scales-style';
      let se = document.getElementById(styleId);
      const sbFs = Math.min(24, Math.max(10, parseInt(c.sidebarFontSize, 10) || 13));
      const chatSc = Math.min(160, Math.max(80, parseInt(c.chatUiScale, 10) || 100)) / 100;
      const setSc = Math.min(160, Math.max(80, parseInt(c.settingsUiScale, 10) || 100)) / 100;
      const modSc = Math.min(160, Math.max(80, parseInt(c.modelUiScale, 10) || 100)) / 100;
      const baseFs = parseFloat(c.fs) || 14;
      let out = '';
      if (sbFs !== 13) {
        out += '[role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"],[role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] span,[role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-history"],[role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-history"] span,[role="navigation"][aria-label="Sidebar"] [data-testid="project-header"],[role="navigation"][aria-label="Sidebar"] [data-testid="project-header-name"],[role="navigation"][aria-label="Sidebar"] [data-testid="project-header-label"]{font-size:' + sbFs + 'px !important;}';
      }
      if (chatSc !== 1) {
        const effFs = Math.round(Math.min(28, Math.max(11, baseFs * chatSc)) * 10) / 10;
        const h1Fs = Math.round(effFs * 1.45 * 10) / 10;
        const h2Fs = Math.round(effFs * 1.28 * 10) / 10;
        const h3Fs = Math.round(effFs * 1.14 * 10) / 10;
        const codeFs = Math.round(effFs * 0.9 * 10) / 10;
        const cv = '[data-testid="conversation-view"] ';
        const excl = ':not([data-testid="agent-input-box"] *):not(.agy-turn-nav *)';
        out += '.agy-home{zoom:' + chatSc + ' !important;}' +
          cv + ':is(p,li,td,th,blockquote)' + excl + ',' +
          cv + '[data-testid="planner-response-text"],' +
          cv + '[data-testid="user-message-content"],' +
          cv + '[data-testid="user-message-content"] *{font-size:' + effFs + 'px !important;}' +
          cv + 'h1:not(.sr-only):not([data-testid="agent-input-box"] *){font-size:' + h1Fs + 'px !important;}' +
          cv + 'h2:not([data-testid="agent-input-box"] *){font-size:' + h2Fs + 'px !important;}' +
          cv + ':is(h3,h4)' + excl + '{font-size:' + h3Fs + 'px !important;}' +
          cv + ':is(code,pre)' + excl + '{font-size:' + codeFs + 'px !important;}';
      }
      if (setSc !== 1) {
        out += '[data-testid="settings-sidebar"],[data-testid="settings-main-scroller"]{zoom:' + setSc + ' !important;}';
      }
      if (modSc !== 1) {
        out += '[data-testid="model-selector-panel"],[data-testid="model-quota-panel"],[data-testid="context-usage-panel"]{zoom:' + modSc + ' !important;}';
      }
      if (out) {
        if (!se) {
          se = document.createElement('style');
          se.id = styleId;
          (document.head || document.documentElement).appendChild(se);
        }
        se.textContent = out;
      } else if (se) {
        se.remove();
      }
    } catch (_) {}
  }

  // Initial apply right now!



  applyConfigDirectly(currentConfig);







  // 1. Permanent Widget & Popup Styles (Vibe UI Spec & Anti AI-Slop Crisp Typography)



  let s = document.getElementById('antigravity-popup-styles');



  if (!s) {



    s = document.createElement('style');



    s.id = 'antigravity-popup-styles';



    document.head.appendChild(s);



  }



  s.textContent = \`



      @font-face {



        font-family: 'Vazirmatn';



        src: url('data:font/woff2;base64,' + FONT_BASE64 + ')') format('woff2');



        font-weight: 100 900;



        font-display: swap;



        unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF;



      }







      /* Light Mode Tokens (Default Soft Glass) */



      :root, body, body.light, body.theme-light, body.vscode-light, .rtl-widget-panel.rtl-is-light, .rtl-widget-panel.rtl-popup-soft.rtl-is-light {



        --rtl-bg: rgba(255, 255, 255, 0.97);



        --rtl-surface: #e8eef6;



        --rtl-surface-hover: #dbe4ef;



        --rtl-card-bg: #f4f7fb;



        --rtl-card-border: #cbd5e1;



        --rtl-card-border-hover: rgba(37, 99, 235, 0.55);



        --rtl-text: #0f172a;



        --rtl-text-secondary: #1e293b;



        --rtl-text-muted: #475569;



        --rtl-border: #cbd5e1;



        --rtl-border-subtle: #d6e0ec;



        --rtl-input-bg: #ffffff;



        --rtl-input-border: #cbd5e1;



        --rtl-slider-track: #e2e8f0;



        --rtl-badge-bg: #f1f5f9;



        --rtl-badge-border: #e2e8f0;



        --rtl-accent: #2563eb;



        --rtl-accent-hover: #1d4ed8;



        --rtl-accent-gradient: linear-gradient(135deg, #2563eb 0%, #3b82f6 100%);



        --rtl-toggle-off: #cbd5e1;



        --rtl-shadow-panel: 0 16px 36px -6px rgba(15, 23, 42, 0.14), 0 0 0 1px rgba(15, 23, 42, 0.06);



        --rtl-shadow-card: 0 4px 14px -2px rgba(67, 105, 169, 0.06), 0 1px 2px rgba(0, 0, 0, 0.02);



        --rtl-shadow-inset: none;



        --rtl-shadow-pill: 0 2px 8px rgba(37, 99, 235, 0.25);



        --rtl-ring: rgba(37, 99, 235, 0.25);



      }







      /* Dark Mode Tokens (Default Soft Dark Glass) */



      body.dark, body.theme-dark, body.dark-theme, body.vscode-dark, :root.dark, .dark, .rtl-widget-panel.rtl-is-dark, .rtl-widget-panel.rtl-popup-soft.rtl-is-dark {



        --rtl-bg: rgba(18, 24, 38, 0.94);



        --rtl-surface: #121824;



        --rtl-surface-hover: #1a2232;



        --rtl-card-bg: rgba(24, 32, 48, 0.7);



        --rtl-card-border: rgba(255, 255, 255, 0.08);



        --rtl-card-border-hover: rgba(147, 197, 253, 0.25);



        --rtl-text: #f8fafc;



        --rtl-text-secondary: #cbd5e1;



        --rtl-text-muted: #94a3b8;



        --rtl-border: rgba(255, 255, 255, 0.09);



        --rtl-border-subtle: rgba(255, 255, 255, 0.05);



        --rtl-input-bg: #0e121a;



        --rtl-input-border: rgba(255, 255, 255, 0.12);



        --rtl-slider-track: #1e2638;



        --rtl-badge-bg: #121824;



        --rtl-badge-border: rgba(255, 255, 255, 0.08);



        --rtl-accent: #3b82f6;



        --rtl-accent-hover: #2563eb;



        --rtl-accent-gradient: linear-gradient(135deg, #2563eb 0%, #60a5fa 100%);



        --rtl-toggle-off: #334155;



        --rtl-shadow-panel: 0 20px 42px -8px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.08);



        --rtl-shadow-card: 0 6px 18px -2px rgba(0, 0, 0, 0.38);



        --rtl-shadow-inset: none;



        --rtl-shadow-pill: 0 4px 12px rgba(37, 99, 235, 0.35);



        --rtl-ring: rgba(59, 130, 246, 0.35);



      }







      /* Light Mode Tokens (Claymorphism 3D Soft Light) */



      .rtl-widget-panel.rtl-popup-clay.rtl-is-light {



        --rtl-bg: #edf2f8;



        --rtl-surface: #e2e8f2;



        --rtl-surface-hover: #d7e0ec;



        --rtl-card-bg: #f4f7fb;



        --rtl-card-border: rgba(255, 255, 255, 0.85);



        --rtl-card-border-hover: rgba(255, 255, 255, 1);



        --rtl-text: #0f172a;



        --rtl-text-secondary: #334155;



        --rtl-text-muted: #475569;



        --rtl-border: rgba(255, 255, 255, 0.9);



        --rtl-border-subtle: rgba(255, 255, 255, 0.65);



        --rtl-input-bg: #e5ebf3;



        --rtl-input-border: rgba(255, 255, 255, 0.7);



        --rtl-slider-track: #cbd5e1;



        --rtl-badge-bg: #e2e8f0;



        --rtl-badge-border: rgba(255, 255, 255, 0.8);



        --rtl-accent: #4f46e5;



        --rtl-accent-hover: #4338ca;



        --rtl-accent-gradient: linear-gradient(135deg, #4f46e5 0%, #6366f1 100%);



        --rtl-toggle-off: #94a3b8;



        --rtl-shadow-panel: 0 20px 45px -8px rgba(70, 85, 110, 0.22), 0 8px 16px -4px rgba(70, 85, 110, 0.1), inset 2.5px 2.5px 5px rgba(255, 255, 255, 0.95), inset -2.5px -2.5px 5px rgba(160, 175, 200, 0.3);



        --rtl-shadow-card: 0 6px 16px -3px rgba(70, 85, 110, 0.1), inset 2.5px 2.5px 4px rgba(255, 255, 255, 0.95), inset -2.5px -2.5px 5px rgba(160, 175, 200, 0.28);



        --rtl-shadow-inset: inset 2px 2px 4px rgba(70, 85, 110, 0.14), inset -1.5px -1.5px 3px rgba(255, 255, 255, 0.85);



        --rtl-shadow-pill: 0 4px 10px rgba(79, 70, 229, 0.35), inset 1.5px 1.5px 3px rgba(255, 255, 255, 0.5), inset -1.5px -1.5px 3px rgba(0, 0, 0, 0.2);



        --rtl-ring: rgba(79, 70, 229, 0.25);



      }







      /* Dark Mode Tokens (Claymorphism 3D Soft Dark) */



      .rtl-widget-panel.rtl-popup-clay.rtl-is-dark {



        --rtl-bg: #141822;



        --rtl-surface: #10141d;



        --rtl-surface-hover: #19202c;



        --rtl-card-bg: #1b2230;



        --rtl-card-border: rgba(255, 255, 255, 0.08);



        --rtl-card-border-hover: rgba(255, 255, 255, 0.16);



        --rtl-text: #f8fafc;



        --rtl-text-secondary: #cbd5e1;



        --rtl-text-muted: #94a3b8;



        --rtl-border: rgba(255, 255, 255, 0.09);



        --rtl-border-subtle: rgba(255, 255, 255, 0.06);



        --rtl-input-bg: #0e121a;



        --rtl-input-border: rgba(255, 255, 255, 0.1);



        --rtl-slider-track: #252e3d;



        --rtl-badge-bg: #10141d;



        --rtl-badge-border: rgba(255, 255, 255, 0.1);



        --rtl-accent: #6366f1;



        --rtl-accent-hover: #818cf8;



        --rtl-accent-gradient: linear-gradient(135deg, #6366f1 0%, #818cf8 100%);



        --rtl-toggle-off: #475569;



        --rtl-shadow-panel: 0 25px 55px -10px rgba(0, 0, 0, 0.75), 0 10px 22px -5px rgba(0, 0, 0, 0.5), inset 2px 2px 4px rgba(255, 255, 255, 0.12), inset -3px -3px 6px rgba(0, 0, 0, 0.65);



        --rtl-shadow-card: 0 8px 20px -4px rgba(0, 0, 0, 0.5), inset 2px 2px 4px rgba(255, 255, 255, 0.08), inset -2.5px -2.5px 6px rgba(0, 0, 0, 0.55);



        --rtl-shadow-inset: inset 2.5px 2.5px 5px rgba(0, 0, 0, 0.6), inset -1.5px -1.5px 3px rgba(255, 255, 255, 0.05);



        --rtl-shadow-pill: 0 4px 12px rgba(99, 102, 241, 0.4), inset 1.5px 1.5px 3px rgba(255, 255, 255, 0.4), inset -1.5px -1.5px 3px rgba(0, 0, 0, 0.35);



        --rtl-ring: rgba(99, 102, 241, 0.35);



      }







      .rtl-widget-container {



        direction: ltr !important;



        position: fixed !important;



        z-index: 999999 !important;



        top: 0; left: 0;



        width: 100%; height: 100%;



        pointer-events: none !important;



        overflow: visible !important;



      }







      /* Pixel-Crisp HUD Panel (Raycast / Linear Minimal) */



      .rtl-widget-panel {



        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif !important;



        font-weight: 400 !important;



        font-synthesis: none !important;



        direction: ltr !important;



        text-align: left !important;



        -webkit-font-smoothing: antialiased !important;



        -moz-osx-font-smoothing: grayscale !important;



        text-rendering: optimizeLegibility !important;



        position: fixed !important;



        bottom: 56px !important;



        left: 16px;



        right: auto;



        width: 338px !important;



        height: 575px !important;



        max-height: calc(100vh - 75px) !important;



        background-color: var(--rtl-bg) !important;



        color: var(--rtl-text) !important;



        border: 1px solid var(--rtl-border) !important;



        box-shadow: var(--rtl-shadow-panel) !important;



        border-radius: 20px !important;



        backdrop-filter: blur(18px) !important;



        -webkit-backdrop-filter: blur(18px) !important;



        opacity: 0 !important;



        visibility: hidden !important;



        pointer-events: none !important;



        transition: opacity 0.18s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.18s, transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.24s ease, border-color 0.24s ease, box-shadow 0.24s ease !important;



        transform: translateY(10px) scale(0.99);



        transform-origin: bottom left;



        display: flex !important;



        flex-direction: column !important;



        overflow: hidden !important;



        box-sizing: border-box !important;



      }







      .rtl-widget-panel.rtl-panel-open {



        transform: translateY(0) scale(1) !important;



        opacity: 1 !important;



        visibility: visible !important;



        pointer-events: auto !important;



      }







      .rtl-tab-view {



        display: none;



        flex-direction: column;



        gap: 10px;



        animation: fadeInTab 0.16s cubic-bezier(0.16, 1, 0.3, 1);



      }







      .rtl-tab-view.active {



        display: flex !important;



      }







      @keyframes fadeInTab {



        from { opacity: 0; transform: translateY(4px); }



        to { opacity: 1; transform: translateY(0); }



      }







      /* Custom Crisp Scrollbar & Fixed-Frame Body */



      .rtl-panel-body {



        flex: 1 1 0 !important;



        overflow-y: auto !important;



        overflow-x: hidden !important;



        padding: 11px 12px;



        display: flex;



        flex-direction: column;



        gap: 10px;



      }



      .rtl-panel-body::-webkit-scrollbar { width: 5px; }



      .rtl-panel-body::-webkit-scrollbar-track { background: transparent; }



      .rtl-panel-body::-webkit-scrollbar-thumb { background: rgba(140, 150, 170, 0.38); border-radius: 9999px; }



      .rtl-panel-body::-webkit-scrollbar-thumb:hover { background: rgba(140, 150, 170, 0.6); }



      .rtl-panel-body::-webkit-scrollbar-button { display: none; width: 0; height: 0; }







      /* Tabs Nav (Clay Inset Tray) */



      .p-header-actions {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }
      .p-restart {
        height: 24px;
        padding: 0 10px;
        border-radius: 9999px;
        border: 1px solid var(--rtl-border);
        background: var(--rtl-card-bg);
        color: var(--rtl-text);
        cursor: pointer;
        font-size: 11px;
        font-weight: 500;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        transition: all 0.16s cubic-bezier(0.16, 1, 0.3, 1);
      }
      .p-restart:hover {
        border-color: var(--rtl-accent);
        color: var(--rtl-accent);
        transform: translateY(-1px);
      }
      .p-restart svg { transition: transform 0.35s ease; opacity: 0.85; }
      .p-restart:hover svg { transform: rotate(90deg); opacity: 1; }
      .p-restart.relaunching { opacity: 0.7; pointer-events: none; }
      /* Restart Confirmation Overlay */
      .p-confirm-overlay {
        position: absolute;
        inset: 0;
        z-index: 50;
        display: none;
        align-items: center;
        justify-content: center;
        padding: 18px;
        background: rgba(15, 23, 42, 0.36);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        border-radius: inherit;
        direction: ltr !important;
      }
      .p-confirm-overlay.open { display: flex; }
      .p-confirm-card {
        width: 100%;
        max-width: 274px;
        padding: 16px;
        border-radius: 16px;
        background: var(--rtl-bg);
        border: 1px solid var(--rtl-border);
        box-shadow: 0 18px 40px rgba(15, 23, 42, 0.28);
        color: var(--rtl-text);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .p-confirm-head {
        display: flex;
        align-items: center;
        gap: 9px;
      }
      .p-confirm-icon {
        width: 30px;
        height: 30px;
        border-radius: 10px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: rgba(59, 130, 246, 0.14);
        color: var(--rtl-accent);
        flex-shrink: 0;
      }
      .p-confirm-title {
        font-size: 13px;
        font-weight: 700;
        line-height: 1.3;
        color: var(--rtl-text);
      }
      .p-confirm-desc {
        font-size: 11.5px;
        line-height: 1.45;
        color: var(--rtl-text-muted);
        margin: 0;
      }
      .p-confirm-check {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        font-size: 11px;
        color: var(--rtl-text-muted);
        cursor: pointer;
        user-select: none;
        padding: 2px 0;
      }
      .p-confirm-check input[type="checkbox"] {
        width: 14px;
        height: 14px;
        margin: 0;
        accent-color: var(--rtl-accent);
        cursor: pointer;
      }
      .p-confirm-actions {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 8px;
        margin-top: 2px;
      }
      .p-confirm-btn {
        height: 28px;
        padding: 0 13px;
        border-radius: 9999px;
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
        border: 1px solid var(--rtl-border);
        background: var(--rtl-card-bg);
        color: var(--rtl-text);
        transition: all 0.15s ease;
      }
      .p-confirm-btn:hover { border-color: var(--rtl-accent); color: var(--rtl-accent); }
      .p-confirm-btn.primary {
        background: var(--rtl-accent);
        border-color: var(--rtl-accent);
        color: #ffffff;
      }
      .p-confirm-btn.primary:hover { filter: brightness(1.06); color: #ffffff; }
      /* Font Actions Row (Group 2) */
      .p-font-actions {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-top: 2px;
      }
      .p-font-btn {
        flex: 1;
        height: 28px;
        padding: 0 10px;
        border-radius: 9px;
        border: 1px solid var(--rtl-border);
        background: var(--rtl-card-bg);
        color: var(--rtl-text);
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        transition: all 0.15s ease;
      }
      .p-font-btn:hover:not(:disabled) {
        border-color: var(--rtl-accent);
        color: var(--rtl-accent);
      }
      .p-font-btn.danger:hover:not(:disabled) {
        border-color: #ef4444;
        color: #ef4444;
      }
      .p-font-btn:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
      .p-font-status {
        font-size: 10.5px;
        color: var(--rtl-text-muted);
        min-height: 14px;
        line-height: 1.3;
        display: none;
      }
      .p-font-status.show { display: block; }
      .p-font-status.err { color: #ef4444; }
      .p-font-status.ok { color: #10b981; }
      #antigravity-ui-popup[data-popup-lang="fa"] .rtl-number-input,
      #antigravity-ui-popup[data-popup-lang="fa"] input[type="text"] {
        direction: ltr;
        text-align: center;
      }
      #antigravity-ui-popup[data-popup-lang="fa"],
      #antigravity-ui-popup[data-popup-lang="fa"] *,
      #antigravity-update-modal[dir="rtl"],
      #antigravity-update-modal[dir="rtl"] * {
        font-family: 'Vazirmatn', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif !important;
      }
      #antigravity-ui-popup[data-popup-lang="fa"] code,
      #antigravity-update-modal[dir="rtl"] code {
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;
      }
      #antigravity-ui-popup[data-popup-lang="fa"] .p-confirm-card,
      #antigravity-ui-popup[data-popup-lang="fa"] .p-confirm-head,
      #antigravity-ui-popup[data-popup-lang="fa"] .p-confirm-check,
      #antigravity-ui-popup[data-popup-lang="fa"] .p-confirm-actions {
        direction: rtl !important;
      }
      #antigravity-ui-popup[data-popup-lang="fa"] .p-confirm-card,
      #antigravity-ui-popup[data-popup-lang="fa"] .p-confirm-title,
      #antigravity-ui-popup[data-popup-lang="fa"] .p-confirm-desc {
        text-align: right !important;
      }
      #antigravity-ui-popup[data-popup-lang="fa"] .p-confirm-check {
        display: flex !important;
        width: 100% !important;
      }
      /* Compact Themes header row with inline Light / System / Dark switcher */
      .p-themes-hdr {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin: 0 0 6px;
        padding: 0 2px;
      }
      .p-themes-hdr .p-tr-sec-title {
        margin: 0 !important;
        padding: 0 !important;
      }
      .p-scheme-pill {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        padding: 2px;
        border-radius: 8px;
        border: 1px solid var(--rtl-border-subtle);
        background: color-mix(in srgb, var(--rtl-bg) 78%, rgba(255,255,255,0.06) 22%);
      }
      .p-scheme-btn {
        width: 24px;
        height: 18px;
        border: none;
        border-radius: 6px;
        background: transparent;
        color: var(--rtl-text-muted);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        padding: 0;
        transition: background 0.14s ease, color 0.14s ease, box-shadow 0.14s ease;
      }
      .p-scheme-btn:hover {
        color: var(--rtl-text);
        background: rgba(148, 163, 184, 0.16);
      }
      .p-scheme-btn.active {
        background: var(--rtl-accent);
        color: #ffffff;
        box-shadow: 0 1px 4px rgba(15, 23, 42, 0.25);
      }
      .p-scheme-btn svg {
        width: 11px;
        height: 11px;
        pointer-events: none;
      }
      /* Unified Themes 2x3 Minimal Preview Cards (Light & Dark adaptive) */
      .p-theme-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 7px;
      }
      .p-gt-card {
        position: relative;
        height: 46px;
        border-radius: 12px;
        padding: 7px 10px;
        cursor: pointer;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: space-between;
        border: 1px solid var(--rtl-border);
        transition: transform 0.16s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.18s ease, border-color 0.18s ease;
        user-select: none;
      }
      .p-gt-card:hover { transform: translateY(-1.5px); }
      .p-gt-card.active {
        outline: 2px solid var(--rtl-accent);
        outline-offset: -1px;
      }
      .p-gt-card[data-gt="default"].active {
        border-style: solid;
        border-color: var(--rtl-accent);
        outline: none;
        box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.22);
      }
      .p-gt-card::before, .p-gt-card::after {
        content: '';
        position: absolute;
        pointer-events: none;
      }
      .p-gt-name {
        position: relative;
        z-index: 2;
        width: 100%;
        font-size: 11.5px;
        font-weight: 700;
        letter-spacing: -0.01em;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 4px;
      }
      .p-gt-check {
        width: 16px;
        height: 16px;
        border-radius: 999px;
        display: none;
        align-items: center;
        justify-content: center;
        background: var(--rtl-accent);
        color: #fff;
        font-size: 10px;
        font-weight: 800;
        line-height: 1;
      }
      .p-gt-card.active .p-gt-check { display: inline-flex; }
      .p-gt-card[data-gt="default"] {
        background: #1a1d24;
        border: 1px dashed rgba(255, 255, 255, 0.22);
        color: #cbd5e1;
      }
      body.light .p-gt-card[data-gt="default"], body.theme-light .p-gt-card[data-gt="default"], html[data-ag-color-scheme="light"] .p-gt-card[data-gt="default"] {
        background: #f8fafc;
        border: 1px dashed #cbd5e1;
        color: #475569;
      }
      .p-gt-card[data-gt="glassmorphism"] {
        background: radial-gradient(circle at 82% 18%, rgba(129, 140, 248, 0.42), transparent 58%), radial-gradient(circle at 12% 92%, rgba(56, 189, 248, 0.26), transparent 52%), rgba(22, 30, 54, 0.72);
        border: 1px solid rgba(255, 255, 255, 0.22);
        backdrop-filter: blur(14px);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 6px 16px rgba(0, 0, 0, 0.28);
        color: #f8fafc;
      }
      body.light .p-gt-card[data-gt="glassmorphism"], body.theme-light .p-gt-card[data-gt="glassmorphism"], html[data-ag-color-scheme="light"] .p-gt-card[data-gt="glassmorphism"] {
        background: radial-gradient(circle at 84% 18%, rgba(129, 140, 248, 0.28), transparent 58%), radial-gradient(circle at 12% 90%, rgba(56, 189, 248, 0.24), transparent 54%), rgba(255, 255, 255, 0.80);
        border: 1px solid rgba(99, 102, 241, 0.22);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.96), 0 6px 16px rgba(99, 102, 241, 0.12);
        color: #1e293b;
      }
      .p-gt-card[data-gt="apple"] {
        background: linear-gradient(180deg, #2c2c30 0%, #1c1c1f 100%);
        border: 1px solid rgba(255, 255, 255, 0.14);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.30), inset 0 1px 0 rgba(255, 255, 255, 0.12);
        color: #f5f5f7;
        padding-top: 18px;
      }
      body.light .p-gt-card[data-gt="apple"], body.theme-light .p-gt-card[data-gt="apple"], html[data-ag-color-scheme="light"] .p-gt-card[data-gt="apple"] {
        background: linear-gradient(180deg, #ffffff 0%, #ececf1 100%);
        border: 1px solid rgba(0, 0, 0, 0.11);
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.07), inset 0 1px 0 rgba(255, 255, 255, 1);
        color: #1d1d1f;
      }
      .p-gt-card[data-gt="apple"]::before {
        left: 10px; top: 9px; width: 6.5px; height: 6.5px; border-radius: 999px;
        background: #ff5f57; box-shadow: 10px 0 0 #febc2e, 20px 0 0 #28c840;
      }
      .p-gt-card[data-gt="apple"]::after {
        right: 9px; top: 10px; width: 28px; height: 4px; border-radius: 999px;
        background: rgba(10, 132, 255, 0.78);
      }
      .p-gt-card[data-gt="liquid-glass"] {
        background: linear-gradient(145deg, rgba(125, 211, 252, 0.28) 0%, rgba(16, 26, 48, 0.78) 48%, rgba(56, 189, 248, 0.28) 100%);
        border: 1px solid rgba(186, 230, 253, 0.42);
        border-radius: 16px;
        box-shadow: 0 8px 20px rgba(2, 132, 199, 0.22), inset 0 1.5px 0 rgba(255, 255, 255, 0.55), inset 0 -1px 0 rgba(56, 189, 248, 0.26);
        color: #f8fafc;
      }
      body.light .p-gt-card[data-gt="liquid-glass"], body.theme-light .p-gt-card[data-gt="liquid-glass"], html[data-ag-color-scheme="light"] .p-gt-card[data-gt="liquid-glass"] {
        background: linear-gradient(145deg, rgba(255, 255, 255, 0.98) 0%, rgba(219, 240, 255, 0.92) 52%, rgba(236, 246, 255, 0.96) 100%);
        border: 1px solid rgba(56, 189, 248, 0.40);
        border-radius: 16px;
        box-shadow: 0 8px 18px rgba(14, 165, 233, 0.14), inset 0 1.5px 0 rgba(255, 255, 255, 1), inset 0 -1px 0 rgba(125, 211, 252, 0.38);
        color: #0c4a6e;
      }
      .p-gt-card[data-gt="liquid-glass"]::before {
        left: -18%; top: -55%; width: 72%; height: 170%; transform: rotate(22deg);
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.26), transparent);
      }
      .p-gt-card[data-gt="soft"] {
        background: linear-gradient(145deg, #223047 0%, #192233 100%);
        border: 1px solid rgba(147, 197, 253, 0.18);
        border-radius: 14px;
        box-shadow: 0 8px 18px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        color: #dbeafe;
      }
      body.light .p-gt-card[data-gt="soft"], body.theme-light .p-gt-card[data-gt="soft"], html[data-ag-color-scheme="light"] .p-gt-card[data-gt="soft"] {
        background: linear-gradient(145deg, #f3f7fe 0%, #e1ecfc 100%);
        border: 1px solid #c9dbf5;
        border-radius: 14px;
        box-shadow: 0 6px 14px rgba(67, 105, 169, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.96);
        color: #1e3a5f;
      }
      .p-gt-card[data-gt="clay"] {
        background: linear-gradient(155deg, #2c3a57 0%, #1d273c 100%);
        border: 1.5px solid rgba(147, 197, 253, 0.24);
        border-radius: 16px;
        box-shadow: 6px 8px 16px rgba(0, 0, 0, 0.42), inset -3px -3px 7px rgba(0, 0, 0, 0.34), inset 3px 3px 7px rgba(255, 255, 255, 0.12);
        color: #f1f5f9;
      }
      body.light .p-gt-card[data-gt="clay"], body.theme-light .p-gt-card[data-gt="clay"], html[data-ag-color-scheme="light"] .p-gt-card[data-gt="clay"] {
        background: linear-gradient(155deg, #f5f8ff 0%, #dde6f7 100%);
        border: 1.5px solid rgba(255, 255, 255, 0.96);
        border-radius: 16px;
        box-shadow: 5px 7px 14px rgba(148, 163, 184, 0.36), inset -3px -3px 7px rgba(186, 202, 228, 0.56), inset 3px 3px 7px rgba(255, 255, 255, 0.98);
        color: #1e293b;
      }
      /* Compact 2-column Theme Sections grid */
      .p-ts-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 6px;
      }
      .p-ts-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        padding: 5px 8px;
        border-radius: 9px;
        background: rgba(148, 163, 184, 0.14);
        border: 1px solid var(--rtl-border);
        font-size: 10.5px;
        font-weight: 600;
        color: var(--rtl-text);
        min-height: 28px;
      }
      .p-ts-item.p-ts-wide {
        grid-column: 1 / -1;
      }
      .p-ts-item .rtl-switch {
        transform: scale(0.84);
        transform-origin: center;
        margin: -2px -4px -2px 0;
        flex-shrink: 0;
      }
      .rtl-main-nav {



        display: flex;



        gap: 4px;



        padding: 3.5px;



        background-color: var(--rtl-surface);



        border: 1px solid var(--rtl-border-subtle);



        border-radius: 12px;



        box-shadow: var(--rtl-shadow-inset) !important;



      }



      .rtl-main-nav-btn {



        flex: 1 1 0;



        padding: 5px 4px;



        border: none;



        background: transparent;



        color: var(--rtl-text-secondary);



        font-size: 11px;



        font-weight: 500 !important;



        border-radius: 8px;



        cursor: pointer;



        transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);



        text-align: center;



        white-space: nowrap;



        display: inline-flex;



        align-items: center;



        justify-content: center;



        gap: 5px;



      }



      .rtl-main-nav-btn:hover {



        color: var(--rtl-text);



        transform: translateY(-1px);



      }



      .rtl-main-nav-btn.active {



        background: var(--rtl-accent-gradient) !important;



        color: #ffffff !important;



        font-weight: 600 !important;



        box-shadow: var(--rtl-shadow-pill) !important;



      }



      .rtl-main-nav-btn svg {



        flex-shrink: 0;



      }







      /* Section Subheaders */



      .rtl-section-header {



        font-size: 9.5px;



        font-weight: 700;



        text-transform: uppercase;



        letter-spacing: 0.6px;



        color: var(--rtl-text-muted);



        display: flex;



        align-items: center;



        gap: 5px;



        margin-bottom: 2px;



      }







      /* Cards & Controls (Tactile Claymorphism Elevation) */



      .rtl-card {



        background-color: var(--rtl-card-bg);



        border: 1px solid var(--rtl-card-border);



        border-radius: 15px !important;



        padding: 11px 12px;



        display: flex;



        flex-direction: column;



        gap: 9px;



        box-shadow: var(--rtl-shadow-card) !important;



        transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s ease, border-color 0.2s ease !important;



      }



      .rtl-card:hover {



        border-color: var(--rtl-card-border-hover);



        transform: translateY(-1px);



      }



      .rtl-control-row {



        display: flex;



        align-items: center;



        justify-content: space-between;



        gap: 8px;



        font-size: 11.5px;



        font-weight: 450 !important;



        color: var(--rtl-text);



        min-height: 26px;



      }



      .rtl-control-row > span {



        white-space: nowrap;



        overflow: hidden;



        text-overflow: ellipsis;



        flex: 1 1 auto;



        font-weight: 450 !important;



        direction: ltr !important;



        text-align: left !important;



        letter-spacing: -0.1px;



      }







      /* Tactile Clay Switch */



      .rtl-switch {



        position: relative;



        display: inline-block;



        width: 36px;



        height: 20px;



        flex-shrink: 0;



      }



      .rtl-switch input { opacity: 0; width: 0; height: 0; margin: 0; }



      .rtl-slider {



        position: absolute;



        cursor: pointer;



        top: 0; left: 0; right: 0; bottom: 0;



        background-color: var(--rtl-toggle-off);



        transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);



        border-radius: 9999px;



        box-shadow: var(--rtl-shadow-inset) !important;



      }



      .rtl-slider:before {



        position: absolute;



        content: "";



        height: 16px;



        width: 16px;



        left: 2px;



        bottom: 2px;



        background-color: #ffffff;



        box-shadow: 0 3px 6px rgba(0, 0, 0, 0.2), inset 1.5px 1.5px 2px rgba(255, 255, 255, 0.95), inset -1.5px -1.5px 2px rgba(0, 0, 0, 0.12) !important;



        transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);



        border-radius: 50%;



      }



      .rtl-switch input:checked + .rtl-slider {



        background: var(--rtl-accent-gradient) !important;



        box-shadow: inset 1.5px 1.5px 3px rgba(0, 0, 0, 0.25), inset -1.5px -1.5px 2px rgba(255, 255, 255, 0.35), 0 2px 8px rgba(99, 102, 241, 0.3) !important;



      }



      .rtl-switch input:checked + .rtl-slider:before {



        transform: translateX(16px);



      }







      /* Tactile Inputs */



      .rtl-text-input {



        background-color: var(--rtl-input-bg);



        border: 1px solid var(--rtl-input-border);



        border-radius: 8px;



        padding: 4px 8px;



        font-size: 11px;



        color: var(--rtl-text);



        width: 112px;



        text-align: left;



        direction: ltr;



        outline: none;



        box-shadow: var(--rtl-shadow-inset) !important;



        transition: border-color 0.15s ease, box-shadow 0.15s ease;



      }



      .rtl-text-input:focus {



        border-color: var(--rtl-accent);



        box-shadow: var(--rtl-shadow-inset), 0 0 0 2px var(--rtl-ring) !important;



      }



      .rtl-range-slider {



        -webkit-appearance: none;



        appearance: none;



        width: 72px;



        height: 7px;



        background: var(--rtl-slider-track);



        border-radius: 9999px;



        outline: none;



        cursor: pointer;



        transition: background 0.15s ease, opacity 0.15s ease;



        box-shadow: var(--rtl-shadow-inset) !important;



      }



      .rtl-range-slider::-webkit-slider-thumb {



        -webkit-appearance: none;



        appearance: none;



        width: 15px;



        height: 15px;



        border-radius: 50%;



        background: var(--rtl-accent-gradient) !important;



        border: 2px solid var(--rtl-bg);



        box-shadow: var(--rtl-shadow-pill) !important;



        cursor: pointer;



        transition: transform 0.14s ease, box-shadow 0.14s ease;



      }



      .rtl-range-slider::-webkit-slider-thumb:hover {



        transform: scale(1.18);



      }



      .rtl-badge-val {



        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;



        font-size: 10.5px;



        font-weight: 600;



        min-width: 36px;



        text-align: center;



        background-color: var(--rtl-badge-bg);



        border: 1px solid var(--rtl-badge-border);



        padding: 2.5px 6px;



        border-radius: 8px;



        color: var(--rtl-text);



        box-shadow: var(--rtl-shadow-inset) !important;



      }



      .rtl-color-input {



        -webkit-appearance: none;



        appearance: none;



        width: 22px;



        height: 22px;



        border: 1px solid var(--rtl-border);



        border-radius: 8px;



        padding: 0;



        cursor: pointer;



        background: transparent;



        box-shadow: var(--rtl-shadow-card) !important;



        transition: transform 0.15s ease;



      }



      .rtl-color-input:hover {



        transform: scale(1.1);



      }



      .rtl-hex-input {



        width: 66px;



        height: 22px;



        padding: 0 5px;



        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;



        font-size: 10.5px;



        text-transform: uppercase;



        text-align: center;



        color: var(--rtl-text);



        background-color: var(--rtl-input-bg);



        border: 1px solid var(--rtl-input-border);



        border-radius: 8px;



        outline: none;



        box-shadow: var(--rtl-shadow-inset) !important;



        transition: border-color 0.15s ease, box-shadow 0.15s ease;



      }



      .rtl-hex-input:focus {



        border-color: var(--rtl-accent);



        box-shadow: var(--rtl-shadow-inset), 0 0 0 2px var(--rtl-ring) !important;



      }







      /* Permanent Immunity against browser extensions (e.g. rtlfix) injecting dir="rtl" */



      .rtl-widget-panel,



      .rtl-widget-panel *,



      .rtl-widget-panel [dir="rtl"],



      .rtl-widget-panel .rtlfix-active-rtl-block,



      .rtl-card,



      .rtl-control-row,



      .rtl-select-wrap,



      .rtl-select-wrap[dir="rtl"],



      .rtl-select-wrap.rtlfix-active-rtl-block,



      .rtl-dual-toggle-row,



      .rtl-dual-stepper-row {



        direction: ltr !important;



        text-align: left !important;



      }







      /* Compact 2-in-1 Dual Toggle Row */



      .rtl-dual-toggle-row {



        display: grid !important;



        grid-template-columns: 1fr 1fr !important;



        gap: 8px !important;



        background-color: var(--rtl-surface) !important;



        border: 1px solid var(--rtl-border-subtle) !important;



        border-radius: 9px !important;



        padding: 6px 10px !important;



        box-shadow: var(--rtl-shadow-inset) !important;



        direction: ltr !important;



      }



      .rtl-toggle-sub-item {



        display: flex !important;



        align-items: center !important;



        justify-content: space-between !important;



        gap: 6px !important;



        direction: ltr !important;



      }



      .rtl-toggle-sub-label {



        font-size: 11px !important;



        font-weight: 500 !important;



        color: var(--rtl-text-secondary) !important;



        direction: ltr !important;



      }







      /* Curated Font Select Dropdowns */



      .rtl-select-wrap {



        display: flex !important;



        flex-direction: row !important;



        align-items: center !important;



        justify-content: space-between !important;



        gap: 10px !important;



        font-size: 11.5px !important;



        direction: ltr !important;



        text-align: left !important;



        width: 100% !important;



      }



      .rtl-select-label {



        font-size: 11px !important;



        font-weight: 500 !important;



        color: var(--rtl-text-secondary) !important;



        direction: ltr !important;



        text-align: left !important;



        order: 1 !important;



      }



      .rtl-select {



        -webkit-appearance: none !important;



        appearance: none !important;



        background-color: var(--rtl-input-bg) !important;



        background-image: url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L5 5L9 1' stroke='%2364748b' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") !important;



        background-repeat: no-repeat !important;



        background-position: right 8px center !important;



        border: 1px solid var(--rtl-input-border) !important;



        border-radius: 8px !important;



        padding: 4px 24px 4px 8px !important;



        font-size: 11.5px !important;



        font-weight: 500 !important;



        color: var(--rtl-text) !important;



        width: 175px !important;



        direction: ltr !important;



        text-align: left !important;



        order: 2 !important;



        outline: none !important;



        box-shadow: var(--rtl-shadow-inset) !important;



        transition: border-color 0.15s ease, box-shadow 0.15s ease !important;



        cursor: pointer !important;



      }



      .rtl-widget-panel.rtl-is-dark .rtl-select,



      .rtl-widget-panel.dark .rtl-select {



        background-image: url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L5 5L9 1' stroke='%2394a3b8' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") !important;



      }



      .rtl-select:focus {



        border-color: var(--rtl-accent) !important;



        box-shadow: var(--rtl-shadow-inset), 0 0 0 2px var(--rtl-ring) !important;



      }







      /* Compact Number Inputs with Clean Line Height and No Double-Inset */



      .rtl-dual-stepper-row {



        display: grid !important;



        grid-template-columns: 1fr 1fr !important;



        gap: 12px !important;



        width: 100% !important;



        direction: ltr !important;



        padding-top: 8px !important;



        margin-top: 2px !important;



        border-top: 1px solid var(--rtl-border-subtle) !important;



      }



      .rtl-stepper-item {



        display: flex !important;



        align-items: center !important;



        justify-content: space-between !important;



        direction: ltr !important;



      }



      .rtl-stepper-label {



        font-size: 11px !important;



        font-weight: 500 !important;



        color: var(--rtl-text-secondary) !important;



        direction: ltr !important;



        white-space: nowrap !important;



      }



      .rtl-number-input {



        width: 58px !important;



        height: 27px !important;



        padding: 0 4px !important;



        border-radius: 8px !important;



        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;



        font-size: 11.5px !important;



        font-weight: 600 !important;



        text-align: center !important;



        outline: none !important;



        border: 1px solid var(--rtl-input-border) !important;



        background-color: var(--rtl-input-bg) !important;



        color: var(--rtl-accent) !important;



        direction: ltr !important;



        box-shadow: var(--rtl-shadow-inset) !important;



        transition: all 0.15s ease !important;



      }



      .rtl-number-input:focus {



        border-color: var(--rtl-accent) !important;



        box-shadow: var(--rtl-shadow-inset), 0 0 0 2px var(--rtl-ring) !important;



      }



      .rtl-number-input::-webkit-inner-spin-button,



      .rtl-number-input::-webkit-outer-spin-button {



        opacity: 0.85 !important;



        cursor: pointer !important;



        height: 22px !important;



      }







      /* Clay Segmented shadow buttons - Centered & Refined */



      .rtl-shadow-group {



        display: flex;



        align-items: center;



        justify-content: center;



        gap: 3px;



        background-color: var(--rtl-surface);



        border: 1px solid var(--rtl-border-subtle);



        border-radius: 10px;



        padding: 2.5px;



        width: 100%;



        box-shadow: var(--rtl-shadow-inset) !important;



        margin-bottom: 2px;



      }



      .rtl-shadow-btn {



        flex: 1 1 0;



        padding: 5px 2px;



        border: none;



        background: transparent;



        color: var(--rtl-text-secondary);



        font-size: 10.5px;



        font-weight: 500;



        border-radius: 7px;



        cursor: pointer;



        text-align: center;



        display: inline-flex;



        align-items: center;



        justify-content: center;



        transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);



      }



      .rtl-shadow-btn:hover {



        color: var(--rtl-text);



        transform: translateY(-0.5px);



      }



      .rtl-shadow-btn.active {



        background: var(--rtl-accent-gradient);



        color: #ffffff;



        font-weight: 600;



        box-shadow: var(--rtl-shadow-pill) !important;



      }







      /* Context-Aware Dynamic Wrapper Animation (Zero Residual Gap / Smooth Card Sizing) */



      .rtl-collapsible-wrapper {



        display: grid;



        grid-template-rows: 1fr;



        transition: grid-template-rows 0.24s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.18s ease, margin-top 0.24s ease;



        opacity: 1;



        margin-top: 0;



      }



      .rtl-collapsible-wrapper.rtl-wrapper-hidden {



        grid-template-rows: 0fr;



        opacity: 0;



        margin-top: -7px;



        pointer-events: none;



      }



      .rtl-collapsible-inner {



        overflow: hidden;



        display: flex;



        flex-direction: column;



        gap: 7px;



        min-height: 0;



      }







      /* Mode switcher */



      .rtl-mode-switcher {



        display: flex;



        background-color: var(--rtl-surface);



        border: 1px solid var(--rtl-border-subtle);



        border-radius: 10px;



        padding: 2.5px;



        gap: 3px;



        margin-bottom: 2px;



        box-shadow: var(--rtl-shadow-inset) !important;



      }



      .rtl-mode-btn {



        flex: 1 1 0;



        padding: 5px 6px;



        border: none;



        background: transparent;



        color: var(--rtl-text-secondary);



        font-size: 11px;



        font-weight: 500;



        border-radius: 7px;



        cursor: pointer;



        text-align: center;



        display: inline-flex;



        align-items: center;



        justify-content: center;



        gap: 5px;



        transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);



      }



      .rtl-mode-btn:hover {



        color: var(--rtl-text);



      }



      .rtl-mode-btn.active {



        background: var(--rtl-card-bg);



        color: var(--rtl-text) !important;



        font-weight: 600;



        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12), 0 0 0 1px var(--rtl-border);



      }







      /* Footer (Enhanced GitHub Star Invite & Clean Badge) */



      .rtl-panel-footer {



        display: flex;



        align-items: center;



        justify-content: space-between;



        padding: 9px 12px;



        border-top: 1px solid var(--rtl-border-subtle);



        background-color: var(--rtl-surface);



        direction: ltr !important;



      }



      .rtl-footer-link {



        display: inline-flex;



        align-items: center;



        text-decoration: none;



        color: var(--rtl-text);



      }



      .rtl-star-badge {



        display: inline-flex;



        align-items: center;



        gap: 6px;



        padding: 4px 10px;



        border-radius: 9999px;



        background: var(--rtl-card-bg);



        border: 1px solid var(--rtl-border);



        font-size: 11px;



        font-weight: 500;



        color: var(--rtl-text);



        transition: all 0.16s cubic-bezier(0.16, 1, 0.3, 1);



        box-shadow: var(--rtl-shadow-card) !important;



      }



      .rtl-star-badge:hover {



        background: var(--rtl-surface-hover);



        border-color: #f59e0b;



        color: #f59e0b;



        transform: translateY(-1px);



        box-shadow: 0 4px 12px rgba(245, 158, 11, 0.25);



      }



      .rtl-star-icon {



        filter: drop-shadow(0 1px 2px rgba(245, 158, 11, 0.4));



        transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);



      }



      .rtl-star-badge:hover .rtl-star-icon {



        transform: scale(1.2) rotate(15deg);



      }



      .rtl-gh-icon {



        opacity: 0.75;



        transition: opacity 0.15s ease;



      }



      .rtl-star-badge:hover .rtl-gh-icon {



        opacity: 1;



      }



      .rtl-version-capsule {



        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;



        font-size: 11px;



        font-weight: 500;



        color: var(--rtl-text-muted);



        background: var(--rtl-card-bg);



        padding: 3px 10px;



        border-radius: 9999px;



        border: 1px solid var(--rtl-border-subtle);



        direction: ltr !important;



        cursor: pointer;



        display: inline-flex;



        align-items: center;



        gap: 6px;



        box-shadow: var(--rtl-shadow-card) !important;



        transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);



        user-select: none;



      }



      .rtl-version-capsule:hover {



        background: var(--rtl-surface);



        border-color: var(--rtl-border);



        color: var(--rtl-text);



        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);



        transform: translateY(-0.5px);



      }



      .rtl-version-capsule:active {



        transform: translateY(0);



      }



      .rtl-version-capsule .rtl-capsule-icon {



        opacity: 0.65;



        transition: transform 0.4s ease, opacity 0.2s ease;



      }



      .rtl-version-capsule:hover .rtl-capsule-icon {



        opacity: 1;



        transform: rotate(90deg);



      }



      .rtl-version-capsule.rtl-update-available {



        background: rgba(239, 68, 68, 0.08) !important;



        border-color: #ef4444 !important;



        color: #ef4444 !important;



        font-weight: 600 !important;



        animation: rtlUpdateRedPulse 2s infinite cubic-bezier(0.4, 0, 0.6, 1);



        box-shadow: 0 2px 8px rgba(239, 68, 68, 0.25), inset 1px 1px 2px rgba(255, 255, 255, 0.6) !important;



      }



      .rtl-version-capsule.rtl-update-available:hover {



        background: rgba(239, 68, 68, 0.16) !important;



        border-color: #dc2626 !important;



        color: #dc2626 !important;



        transform: translateY(-1px);



        box-shadow: 0 4px 14px rgba(239, 68, 68, 0.4), inset 1px 1px 2px rgba(255, 255, 255, 0.8) !important;



      }



      .rtl-version-capsule.rtl-update-available .rtl-capsule-icon {



        opacity: 1 !important;



        color: #ef4444 !important;



        transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);



      }



      .rtl-version-capsule.rtl-update-available:hover .rtl-capsule-icon {



        transform: translateY(1.5px);



      }



      @keyframes rtlSpin {



        100% { transform: rotate(360deg); }



      }



      @keyframes rtlUpdateRedPulse {



        0% {



          box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.45);



          border-color: rgba(239, 68, 68, 0.7);



        }



        50% {



          box-shadow: 0 0 0 4px rgba(239, 68, 68, 0);



          border-color: rgba(239, 68, 68, 1);



        }



        100% {



          box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.45);



          border-color: rgba(239, 68, 68, 0.7);



        }



      }



    
      /* In-App Update Modal Styles */



      .rtl-modal-overlay {



        position: fixed !important;



        inset: 0 !important;



        background: rgba(0, 0, 0, 0.6) !important;



        backdrop-filter: blur(8px) !important;



        -webkit-backdrop-filter: blur(8px) !important;



        z-index: 100000 !important;



        display: flex !important;



        align-items: center !important;



        justify-content: center !important;



        padding: 16px !important;



        animation: rtlModalFadeIn 0.15s ease-out !important;



      }



      .rtl-modal-card {



        background: #182234 !important;



        border: 1px solid rgba(255, 255, 255, 0.12) !important;



        border-radius: 16px !important;



        width: 100% !important;



        max-width: 430px !important;



        box-shadow: 0 20px 50px -10px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.05) !important;



        padding: 22px !important;



        color: #f1f5f9 !important;



        font-family: inherit !important;



        direction: rtl !important;



        text-align: right !important;



        animation: rtlModalZoomIn 0.18s cubic-bezier(0.16, 1, 0.3, 1) !important;



        box-sizing: border-box !important;



      }



      .theme-light .rtl-modal-card {



        background: #ffffff !important;



        border-color: rgba(0, 0, 0, 0.12) !important;



        box-shadow: 0 20px 45px -10px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(0, 0, 0, 0.05) !important;



        color: #0f172a !important;



      }



      @keyframes rtlModalFadeIn {



        from { opacity: 0; }



        to { opacity: 1; }



      }



      @keyframes rtlModalZoomIn {



        from { opacity: 0; transform: scale(0.94); }



        to { opacity: 1; transform: scale(1); }



      }



      .rtl-modal-header {



        display: flex !important;



        align-items: center !important;



        justify-content: space-between !important;



        margin-bottom: 14px !important;



      }



      .rtl-modal-title {



        font-size: 15px !important;



        font-weight: 700 !important;



        display: flex !important;



        align-items: center !important;



        gap: 8px !important;



      }



      .rtl-modal-close {



        background: transparent !important;



        border: none !important;



        color: #94a3b8 !important;



        font-size: 16px !important;



        cursor: pointer !important;



        padding: 4px 8px !important;



        border-radius: 6px !important;



        transition: all 0.15s ease !important;



      }



      .rtl-modal-close:hover {



        background: rgba(255, 255, 255, 0.1) !important;



        color: #ffffff !important;



      }



      .theme-light .rtl-modal-close:hover {



        background: rgba(0, 0, 0, 0.06) !important;



        color: #0f172a !important;



      }



      .rtl-modal-badge {



        display: inline-flex !important;



        align-items: center !important;



        gap: 8px !important;



        padding: 4px 12px !important;



        border-radius: 20px !important;



        font-size: 12px !important;



        font-weight: 600 !important;



        background: rgba(37, 99, 235, 0.18) !important;



        border: 1px solid rgba(59, 130, 246, 0.4) !important;



        color: #60a5fa !important;



        margin-bottom: 12px !important;



        direction: ltr !important;



      }



      .rtl-modal-desc {



        font-size: 13px !important;



        line-height: 1.6 !important;



        color: #cbd5e1 !important;



        margin-bottom: 14px !important;



      }



      .theme-light .rtl-modal-desc {



        color: #475569 !important;



      }



      .rtl-modal-codebox {



        background: rgba(0, 0, 0, 0.35) !important;



        border: 1px solid rgba(255, 255, 255, 0.1) !important;



        border-radius: 10px !important;



        padding: 10px 14px !important;



        display: flex !important;



        align-items: center !important;



        justify-content: space-between !important;



        cursor: pointer !important;



        direction: ltr !important;



        transition: border-color 0.15s ease, background 0.15s ease !important;



        margin-bottom: 16px !important;



      }



      .theme-light .rtl-modal-codebox {



        background: #f8fafc !important;



        border-color: #cbd5e1 !important;



      }



      .rtl-modal-codebox:hover {



        border-color: rgba(59, 130, 246, 0.7) !important;



        background: rgba(0, 0, 0, 0.5) !important;



      }



      .theme-light .rtl-modal-codebox:hover {



        background: #f1f5f9 !important;



        border-color: #3b82f6 !important;



      }



      .rtl-modal-code {



        font-family: monospace !important;



        font-size: 13px !important;



        color: #38bdf8 !important;



        font-weight: 600 !important;



        user-select: all !important;



      }



      .theme-light .rtl-modal-code {



        color: #0284c7 !important;



      }



      .rtl-modal-copy-btn {



        font-size: 11px !important;



        font-family: inherit !important;



        direction: rtl !important;



        padding: 4px 10px !important;



        border-radius: 6px !important;



        background: rgba(255, 255, 255, 0.08) !important;



        border: 1px solid rgba(255, 255, 255, 0.12) !important;



        color: #cbd5e1 !important;



        transition: all 0.15s ease !important;



      }



      .theme-light .rtl-modal-copy-btn {



        background: #ffffff !important;



        border-color: #cbd5e1 !important;



        color: #334155 !important;



      }



      .rtl-modal-codebox:hover .rtl-modal-copy-btn {



        background: #2563eb !important;



        border-color: #3b82f6 !important;



        color: #ffffff !important;



      }



      .rtl-modal-actions {



        display: flex !important;



        align-items: center !important;



        justify-content: space-between !important;



        gap: 10px !important;



        margin-top: 14px !important;



      }



      .rtl-modal-btn-reload {



        display: inline-flex !important;



        align-items: center !important;



        gap: 6px !important;



        background: #2563eb !important;



        color: #ffffff !important;



        border: none !important;



        font-size: 11.5px !important;



        font-weight: 500 !important;



        padding: 6px 12px !important;



        border-radius: 8px !important;



        cursor: pointer !important;



        transition: all 0.2s ease !important;



      }



      .rtl-modal-btn-reload:hover {



        background: #1d4ed8 !important;



        box-shadow: 0 2px 8px rgba(37, 99, 235, 0.35) !important;



      }



      .rtl-modal-btn-link {



        font-size: 12px !important;



        color: #94a3b8 !important;



        text-decoration: none !important;



        cursor: pointer !important;



        padding: 6px 10px !important;



        border-radius: 8px !important;



        background: transparent !important;



        border: none !important;



        transition: color 0.15s ease !important;



      }



      .rtl-modal-btn-link:hover {



        color: #38bdf8 !important;



        text-decoration: underline !important;



      }




\`;







  // 2. Mount Container & Popup DOM



  const existingContainer = document.getElementById('antigravity-ui-widget-container');



  if (existingContainer) existingContainer.remove();







  const container = document.createElement('div');



  container.id = 'antigravity-ui-widget-container';



  container.className = 'rtl-widget-container';



  container.innerHTML = \`



    <div id="antigravity-ui-popup" class="rtl-widget-panel">



      <!-- Pinned Top Header -->



      <div style="display: flex; flex-direction: column; gap: 8px; padding: 11px 12px 9px; border-bottom: 1px solid var(--rtl-border-subtle); direction: ltr !important;">



        <div style="display: flex; align-items: center; justify-content: space-between;">



          <div style="display: flex; align-items: center; gap: 8px; font-weight: 600; font-size: 13px; color: var(--rtl-text);">



            <span style="font-size: 16px; line-height: 1;">🌌</span>



            <span style="font-size: 12.5px; font-weight: 600; letter-spacing: -0.2px;">Antigravity UI Studio</span>



          </div>



          <div class="p-header-actions">
            <button id="p-btn-check-update" type="button" class="rtl-version-capsule" title="v${currentVersion} - Click to check for updates">
              <span id="p-version-text">v${currentVersion}</span>
              <span id="p-capsule-icon-wrap" style="display: inline-flex; align-items: center; justify-content: center;">
                <svg class="rtl-capsule-icon" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
                </svg>
              </span>
            </button>
            <button id="p-btn-close" type="button" style="background: none; border: none; cursor: pointer; color: var(--rtl-text-muted); width: 24px; height: 24px; border-radius: 6px; display: inline-flex; align-items: center; justify-content: center; transition: all 0.15s ease;" title="Close">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>



        </div>







        <!-- 3 Tabs Switcher -->
        <div class="rtl-main-nav">
          <button type="button" class="rtl-main-nav-btn active" data-tab="ptab-global-themes">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg>
            <span>Themes</span>
          </button>
          <button type="button" class="rtl-main-nav-btn" data-tab="ptab-theme">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/></svg>
            <span>Workspace</span>
          </button>
          <button type="button" class="rtl-main-nav-btn" data-tab="ptab-typo">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg>
            <span>Text &amp; RTL</span>
          </button>
        </div>



      </div>







      <!-- Scrollable Body -->



      <div class="rtl-panel-body">



        <!-- TAB 1: RTL & Typography -->



        <div id="ptab-typo" class="rtl-tab-view">
          <style>
            .p-tr-sec-title {
              font-size: 10px; font-weight: 700; letter-spacing: 0.06em;
              text-transform: uppercase; color: var(--rtl-text-muted);
              margin: 2px 0 6px; padding: 0 2px;
            }
            .p-tr-grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 5px; }
            .p-tr-grid3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }
            .p-tr-tile {
              display: flex; align-items: center; justify-content: space-between; gap: 5px;
              padding: 5px 7px; border-radius: 12px;
              border: 1px solid var(--rtl-border-subtle);
              background: color-mix(in srgb, var(--rtl-bg) 78%, rgba(255,255,255,0.06) 22%);
              min-width: 0;
            }
            .rtl-is-light .p-tr-tile { background: #ffffff; box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04); }
            .p-tr-tile-left { display: flex; align-items: center; gap: 5px; min-width: 0; }
            .p-tr-ico {
              width: 20px; height: 20px; border-radius: 6px; flex-shrink: 0;
              display: inline-flex; align-items: center; justify-content: center;
              font-size: 10px; font-weight: 700;
              background: rgba(255,255,255,0.07); color: var(--rtl-text-muted);
            }
            .rtl-is-light .p-tr-ico { background: #f1f5f9; color: #475569; }
            .p-tr-ico.accent { background: rgba(99,102,241,0.18); color: #818cf8; }
            .rtl-is-light .p-tr-ico.accent { background: #eef2ff; color: #4f46e5; }
            .p-tr-lbl { font-size: 10.5px; font-weight: 600; color: var(--rtl-text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            .p-tr-grid2 .p-tr-tile { padding: 4px 6px; }
            .p-tr-grid2 .p-tr-lbl { font-size: 10px; }
            .p-tr-grid2 .rtl-switch { width: 32px; height: 18px; flex-shrink: 0; }
            .p-tr-grid2 .rtl-slider::before { width: 12px; height: 12px; left: 3px; bottom: 3px; }
            .p-tr-grid2 .rtl-switch input:checked + .rtl-slider::before { transform: translateX(14px); }
            .p-tr-font-tile {
              display: flex; align-items: center; gap: 7px;
              padding: 6px 8px; border-radius: 12px;
              border: 1px solid var(--rtl-border-subtle);
              background: color-mix(in srgb, var(--rtl-bg) 78%, rgba(255,255,255,0.06) 22%);
              min-width: 0;
            }
            .rtl-is-light .p-tr-font-tile { background: #ffffff; box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04); }
            .p-tr-font-meta { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
            .p-tr-font-sub { font-size: 9.5px; color: var(--rtl-text-muted); white-space: nowrap; }
            #antigravity-ui-popup .p-tr-font-tile select.rtl-select {
              width: 100% !important; min-width: 0 !important;
              border: none !important; background: transparent !important;
              background-image: none !important;
              background-repeat: no-repeat !important;
              -webkit-appearance: auto !important;
              appearance: auto !important;
              padding: 0 !important; height: 18px !important;
              font-size: 11px !important; font-weight: 600 !important;
              color: var(--rtl-text) !important; box-shadow: none !important;
              cursor: pointer; outline: none;
              color-scheme: dark !important;
            }
            #antigravity-ui-popup.rtl-is-light select.rtl-select,
            html[data-ag-color-scheme="light"] #antigravity-ui-popup select.rtl-select {
              color-scheme: light !important;
            }
            #antigravity-ui-popup select.rtl-select option,
            .rtl-widget-panel.rtl-is-dark select.rtl-select option,
            .rtl-widget-panel.dark select.rtl-select option,
            html[data-ag-color-scheme="dark"] #antigravity-ui-popup select.rtl-select option {
              background-color: #1e2433 !important;
              color: #f1f5f9 !important;
            }
            #antigravity-ui-popup select.rtl-select optgroup,
            .rtl-widget-panel.rtl-is-dark select.rtl-select optgroup,
            .rtl-widget-panel.dark select.rtl-select optgroup,
            html[data-ag-color-scheme="dark"] #antigravity-ui-popup select.rtl-select optgroup {
              background-color: #131824 !important;
              color: #94a3b8 !important;
              font-weight: 600 !important;
            }
            #antigravity-ui-popup.rtl-is-light select.rtl-select option,
            .rtl-widget-panel.rtl-is-light select.rtl-select option,
            html[data-ag-color-scheme="light"] #antigravity-ui-popup select.rtl-select option {
              background-color: #ffffff !important;
              color: #0f172a !important;
            }
            #antigravity-ui-popup.rtl-is-light select.rtl-select optgroup,
            .rtl-widget-panel.rtl-is-light select.rtl-select optgroup,
            html[data-ag-color-scheme="light"] #antigravity-ui-popup select.rtl-select optgroup {
              background-color: #f1f5f9 !important;
              color: #475569 !important;
            }
            .p-tr-scale-card {
              border: 1px solid var(--rtl-border-subtle);
              border-radius: 12px; padding: 7px 6px;
              background: color-mix(in srgb, var(--rtl-bg) 78%, rgba(255,255,255,0.06) 22%);
              display: flex; flex-direction: column; align-items: center; gap: 5px;
              min-width: 0;
            }
            .rtl-is-light .p-tr-scale-card { background: #ffffff; box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04); }
            .p-tr-scale-card .p-typo-stepper { width: 100%; padding: 2px; gap: 2px; }
            .p-tr-scale-card .p-typo-step-btn { width: 20px; height: 20px; font-size: 12px; }
            .p-tr-scale-card .p-typo-val { font-size: 10.5px; }
            .p-tr-upload-row { display: flex; gap: 7px; margin-top: 8px; align-items: center; }
            .p-tr-upload-row #p-btn-add-font {
              flex: 1; height: 32px; border-radius: 10px;
              background: rgba(99,102,241,0.16); color: #818cf8;
              border: 1px solid rgba(99,102,241,0.3); font-weight: 600;
            }
            .rtl-is-light .p-tr-upload-row #p-btn-add-font {
              background: #eef2ff; color: #4f46e5; border-color: #c7d2fe;
            }
            .p-tr-upload-row #p-btn-remove-font {
              flex: 0 0 auto; min-width: 72px; height: 32px; border-radius: 10px;
            }
          </style>

          <!-- DIRECTION & LAYOUT (2x2 pill tile grid) -->
          <div style="margin-bottom: 10px;">
            <div class="p-tr-sec-title">DIRECTION &amp; LAYOUT</div>
            <div class="p-tr-grid2">
              <div class="p-tr-tile">
                <div class="p-tr-tile-left">
                  <span class="p-tr-ico accent">✦</span>
                  <span class="p-tr-lbl">Smart RTL</span>
                </div>
                <label class="rtl-switch">
                  <input type="checkbox" id="p-isRTL">
                  <span class="rtl-slider"></span>
                </label>
              </div>
              <div class="p-tr-tile">
                <div class="p-tr-tile-left">
                  <span class="p-tr-ico">¶</span>
                  <span class="p-tr-lbl">Force RTL</span>
                </div>
                <label class="rtl-switch">
                  <input type="checkbox" id="p-forceRTL">
                  <span class="rtl-slider"></span>
                </label>
              </div>
              <div class="p-tr-tile">
                <div class="p-tr-tile-left">
                  <span class="p-tr-ico">فا</span>
                  <span class="p-tr-lbl">Persian UI</span>
                </div>
                <label class="rtl-switch">
                  <input type="checkbox" id="p-uiPersian">
                  <span class="rtl-slider"></span>
                </label>
              </div>
              <div class="p-tr-tile">
                <div class="p-tr-tile-left">
                  <span class="p-tr-ico accent">◫</span>
                  <span class="p-tr-lbl">Mirrored RTL</span>
                </div>
                <label class="rtl-switch">
                  <input type="checkbox" id="p-uiLayoutRtl">
                  <span class="rtl-slider"></span>
                </label>
              </div>
            </div>
            <div id="p-ui-lang-note" style="font-size:10px; color:var(--rtl-text-muted); margin-top:5px; padding:0 2px; display:none; unicode-bidi: plaintext;">Top OS menu updates after Restart AGY.</div>
          </div>

          <!-- TYPOGRAPHY & FONTS (2x2 icon-badge font tiles) -->
          <div style="margin-bottom: 10px;">
            <div class="p-tr-sec-title">TYPOGRAPHY SCALES</div>
            <div class="p-tr-grid2">
              <div class="p-tr-font-tile">
                <span class="p-tr-ico">آا</span>
                <div class="p-tr-font-meta">
                  <span class="p-tr-font-sub">Persian Font</span>
                  <select class="rtl-select" id="p-faFont">
                    <option value="Vazirmatn" selected style="font-family: 'Vazirmatn', sans-serif;">Vazirmatn</option>
                    <option value="Noto Sans Arabic" style="font-family: 'Noto Sans Arabic', sans-serif;">Noto Sans Arabic</option>
                    <option value="Rubik" style="font-family: 'Rubik', sans-serif;">Rubik</option>
                    <option value="Markazi Text" style="font-family: 'Markazi Text', serif;">Markazi Text</option>
                  </select>
                </div>
              </div>
              <div class="p-tr-font-tile">
                <span class="p-tr-ico" dir="ltr">Aa</span>
                <div class="p-tr-font-meta">
                  <span class="p-tr-font-sub">English Font</span>
                  <select class="rtl-select" id="p-enFont">
                    <option value="" selected>System UI (Default)</option>
                    <option value="Inter" style="font-family: 'Inter', sans-serif;">Inter</option>
                    <option value="Plus Jakarta Sans" style="font-family: 'Plus Jakarta Sans', sans-serif;">Plus Jakarta Sans</option>
                    <option value="Roboto" style="font-family: 'Roboto', sans-serif;">Roboto</option>
                  </select>
                </div>
              </div>
              <div class="p-tr-font-tile">
                <span class="p-tr-ico" dir="ltr">&lt;/&gt;</span>
                <div class="p-tr-font-meta">
                  <span class="p-tr-font-sub">Code Font</span>
                  <select class="rtl-select" id="p-codeFont">
                    <option value="JetBrains Mono" selected style="font-family: 'JetBrains Mono', monospace;">JetBrains Mono</option>
                    <option value="Fira Code" style="font-family: 'Fira Code', monospace;">Fira Code</option>
                    <option value="">Default Monospace</option>
                  </select>
                </div>
              </div>
              <div class="p-tr-font-tile">
                <span class="p-tr-ico" dir="ltr">UI</span>
                <div class="p-tr-font-meta">
                  <span class="p-tr-font-sub">Panel Font</span>
                  <select class="rtl-select" id="p-panelFont">
                    <option value="">Default Panel Font</option>
                  </select>
                </div>
              </div>
            </div>
            <div class="p-tr-upload-row">
              <input type="file" id="p-font-file-input" accept=".ttf,.otf,.woff,.woff2" style="display:none;" />
              <button type="button" id="p-btn-add-font" class="p-font-btn">+ Upload Font</button>
              <button type="button" id="p-btn-remove-font" class="p-font-btn danger" disabled>Remove</button>
            </div>
            <div id="p-font-status" class="p-font-status"></div>
          </div>

          <!-- UI SCALES (%) (3-column pill stepper cards) -->
          <div>
            <div class="p-tr-sec-title">UI SCALES (%)</div>
            <div class="p-tr-grid3">
              <div class="p-tr-scale-card">
                <span class="p-tr-lbl" style="font-size: 10.5px;">Chat</span>
                <div class="p-typo-stepper" dir="ltr">
                  <button type="button" class="p-typo-step-btn" data-step-target="p-chatUiScale" data-step-delta="-5" aria-label="Decrease chat scale">−</button>
                  <span class="p-typo-val" id="p-chatUiScale-val">100%</span>
                  <button type="button" class="p-typo-step-btn" data-step-target="p-chatUiScale" data-step-delta="5" aria-label="Increase chat scale">+</button>
                </div>
                <input type="number" id="p-chatUiScale" min="80" max="130" step="5" value="100" style="display:none;">
              </div>
              <div class="p-tr-scale-card">
                <span class="p-tr-lbl" style="font-size: 10.5px;">Settings</span>
                <div class="p-typo-stepper" dir="ltr">
                  <button type="button" class="p-typo-step-btn" data-step-target="p-settingsUiScale" data-step-delta="-5" aria-label="Decrease settings scale">−</button>
                  <span class="p-typo-val" id="p-settingsUiScale-val">100%</span>
                  <button type="button" class="p-typo-step-btn" data-step-target="p-settingsUiScale" data-step-delta="5" aria-label="Increase settings scale">+</button>
                </div>
                <input type="number" id="p-settingsUiScale" min="80" max="130" step="5" value="100" style="display:none;">
              </div>
              <div class="p-tr-scale-card">
                <span class="p-tr-lbl" style="font-size: 10.5px;">Model</span>
                <div class="p-typo-stepper" dir="ltr">
                  <button type="button" class="p-typo-step-btn" data-step-target="p-modelUiScale" data-step-delta="-5" aria-label="Decrease model scale">−</button>
                  <span class="p-typo-val" id="p-modelUiScale-val">100%</span>
                  <button type="button" class="p-typo-step-btn" data-step-target="p-modelUiScale" data-step-delta="5" aria-label="Increase model scale">+</button>
                </div>
                <input type="number" id="p-modelUiScale" min="80" max="130" step="5" value="100" style="display:none;">
              </div>
            </div>
          </div>
        </div>







        <!-- TAB 1: Unified Themes -->
        <div id="ptab-global-themes" class="rtl-tab-view active">
          <div style="margin-bottom: 10px;">
            <div class="p-themes-hdr">
              <div class="p-tr-sec-title">THEMES</div>
              <div class="p-scheme-pill" id="p-scheme-pill" role="group" aria-label="Color Scheme">
                <button type="button" class="p-scheme-btn" data-scheme="light" title="Light" aria-label="Light mode">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
                </button>
                <button type="button" class="p-scheme-btn" data-scheme="system" title="System" aria-label="System theme">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4"/></svg>
                </button>
                <button type="button" class="p-scheme-btn" data-scheme="dark" title="Dark" aria-label="Dark mode">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
                </button>
              </div>
            </div>
            <div class="p-theme-grid" id="p-global-theme-grid">
              <div class="p-gt-card" data-gt="default"><div class="p-gt-name"><span>Default</span><span class="p-gt-check">✓</span></div></div>
              <div class="p-gt-card" data-gt="glassmorphism"><div class="p-gt-name"><span>Glassmorphism</span><span class="p-gt-check">✓</span></div></div>
              <div class="p-gt-card" data-gt="apple"><div class="p-gt-name"><span>Apple Style</span><span class="p-gt-check">✓</span></div></div>
              <div class="p-gt-card" data-gt="liquid-glass"><div class="p-gt-name"><span>Liquid Glass</span><span class="p-gt-check">✓</span></div></div>
              <div class="p-gt-card" data-gt="soft"><div class="p-gt-name"><span>Soft</span><span class="p-gt-check">✓</span></div></div>
              <div class="p-gt-card" data-gt="clay"><div class="p-gt-name"><span>Clay</span><span class="p-gt-check">✓</span></div></div>
            </div>
          </div>

          <div>
            <div class="p-tr-sec-title">THEME SECTIONS</div>
            <div class="p-tr-grid2">
              <div class="p-tr-tile">
                <div class="p-tr-tile-left">
                  <span class="p-tr-ico accent">◩</span>
                  <span class="p-tr-lbl">Shell &amp; Menus</span>
                </div>
                <label class="rtl-switch"><input type="checkbox" id="p-ts-shell" checked><span class="rtl-slider"></span></label>
              </div>
              <div class="p-tr-tile">
                <div class="p-tr-tile-left">
                  <span class="p-tr-ico">◫</span>
                  <span class="p-tr-lbl">Floating Sidebar</span>
                </div>
                <label class="rtl-switch"><input type="checkbox" id="p-ts-sidebar" checked><span class="rtl-slider"></span></label>
              </div>
              <div class="p-tr-tile">
                <div class="p-tr-tile-left">
                  <span class="p-tr-ico">✎</span>
                  <span class="p-tr-lbl">Composer</span>
                </div>
                <label class="rtl-switch"><input type="checkbox" id="p-ts-composer" checked><span class="rtl-slider"></span></label>
              </div>
              <div class="p-tr-tile">
                <div class="p-tr-tile-left">
                  <span class="p-tr-ico">💬</span>
                  <span class="p-tr-lbl">User Bubble</span>
                </div>
                <label class="rtl-switch"><input type="checkbox" id="p-ts-bubble" checked><span class="rtl-slider"></span></label>
              </div>
              <div class="p-tr-tile" style="grid-column: 1 / -1;">
                <div class="p-tr-tile-left">
                  <span class="p-tr-ico accent">⚙</span>
                  <span class="p-tr-lbl">Cards &amp; Settings</span>
                </div>
                <label class="rtl-switch"><input type="checkbox" id="p-ts-cards" checked><span class="rtl-slider"></span></label>
              </div>
            </div>
          </div>
        </div>

        <!-- TAB 2: Workspace (merged Chat + Sidebar) -->
        <div id="ptab-theme" class="rtl-tab-view">
          <div style="margin-bottom: 7px;">
            <style>
              .p-typo-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; margin-top: 0; }
              .p-typo-card {
                border: 1px solid var(--rtl-border-subtle);
                border-radius: 11px;
                padding: 6px 8px;
                background: color-mix(in srgb, var(--rtl-bg) 78%, rgba(255,255,255,0.06) 22%);
                display: flex; flex-direction: column; gap: 5px;
              }
              .rtl-is-light .p-typo-card { background: #ffffff; box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04); }
              .p-typo-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
              .p-typo-lbl { font-size: 11px; font-weight: 600; color: var(--rtl-text); white-space: nowrap; }
              .p-typo-badge {
                display: inline-flex; align-items: center; justify-content: center;
                min-width: 24px; height: 18px; padding: 0 6px;
                border-radius: 999px;
                font-size: 10px; font-weight: 700; letter-spacing: 0.01em;
                background: rgba(99, 102, 241, 0.16); color: #818cf8;
                text-transform: none;
              }
              .rtl-is-light .p-typo-badge { background: #eef2ff; color: #4f46e5; }
              .p-typo-stepper {
                display: flex; align-items: center; justify-content: space-between; gap: 4px;
                padding: 2px; border-radius: 9px;
                border: 1px solid var(--rtl-border-subtle);
                background: rgba(15, 23, 42, 0.45);
              }
              .rtl-is-light .p-typo-stepper { background: #f1f5f9; }
              .p-typo-step-btn {
                width: 24px; height: 22px; padding: 0; border-radius: 7px;
                border: 1px solid var(--rtl-border-subtle);
                background: rgba(255, 255, 255, 0.08);
                color: var(--rtl-text);
                font-size: 13px; font-weight: 700; line-height: 1;
                display: inline-flex; align-items: center; justify-content: center;
                cursor: pointer; flex-shrink: 0;
                transition: transform 0.1s ease, background 0.15s ease;
              }
              .rtl-is-light .p-typo-step-btn {
                background: #ffffff; color: #0f172a;
                box-shadow: 0 1px 2px rgba(15, 23, 42, 0.06);
              }
              .p-typo-step-btn:hover { background: rgba(99, 102, 241, 0.16); border-color: rgba(99, 102, 241, 0.35); }
              .p-typo-step-btn:active { transform: scale(0.92); }
              .p-typo-val {
                flex: 1 1 auto !important; text-align: center !important;
                display: block !important;
                font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
                font-size: 11.5px; font-weight: 600; color: var(--rtl-text);
                user-select: none;
              }
              .p-ws-box {
                border: 1px solid var(--rtl-border-subtle);
                border-radius: 11px; padding: 7px 9px;
                background: color-mix(in srgb, var(--rtl-bg) 78%, rgba(255,255,255,0.06) 22%);
              }
              .rtl-is-light .p-ws-box { background: #ffffff; box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04); }
            </style>
            <div class="p-tr-sec-title">CHAT TYPOGRAPHY</div>
            <div class="p-typo-grid">
              <div class="p-typo-card">
                <div class="p-typo-head">
                  <span class="p-typo-lbl">Font Size</span>
                  <span class="p-typo-badge" dir="ltr">Aa</span>
                </div>
                <div class="p-typo-stepper" dir="ltr">
                  <button type="button" class="p-typo-step-btn" data-step-target="p-fs" data-step-delta="-1" aria-label="Decrease font size">−</button>
                  <span class="p-typo-val" id="p-fs-val">16px</span>
                  <button type="button" class="p-typo-step-btn" data-step-target="p-fs" data-step-delta="1" aria-label="Increase font size">+</button>
                </div>
                <input type="number" id="p-fs" min="11" max="24" step="1" value="16" style="display:none;">
              </div>
              <div class="p-typo-card">
                <div class="p-typo-head">
                  <span class="p-typo-lbl">Line Height</span>
                  <span class="p-typo-badge" dir="ltr">↕</span>
                </div>
                <div class="p-typo-stepper" dir="ltr">
                  <button type="button" class="p-typo-step-btn" data-step-target="p-lh" data-step-delta="-0.1" aria-label="Decrease line height">−</button>
                  <span class="p-typo-val" id="p-lh-val">1.6</span>
                  <button type="button" class="p-typo-step-btn" data-step-target="p-lh" data-step-delta="0.1" aria-label="Increase line height">+</button>
                </div>
                <input type="number" id="p-lh" min="1.1" max="2.5" step="0.1" value="1.6" style="display:none;">
              </div>
            </div>
          </div>

          <div style="margin-bottom: 7px;">
            <div class="p-tr-sec-title">CHAT TOOLS &amp; SOUND</div>
            <div style="display: flex; flex-direction: column; gap: 5px;">
              <div class="p-tr-tile">
                <div class="p-tr-tile-left">
                  <span class="p-tr-ico accent">↕</span>
                  <span class="p-tr-lbl">Turn Navigator</span>
                </div>
                <label class="rtl-switch">
                  <input type="checkbox" id="p-turnNav">
                  <span class="rtl-slider"></span>
                </label>
              </div>
              <div class="p-tr-tile">
                <div class="p-tr-tile-left">
                  <span class="p-tr-ico">♪</span>
                  <span class="p-tr-lbl">Response End Sound</span>
                  <button type="button" id="p-btn-test-sound" class="p-font-btn" style="flex:0 0 auto; height:18px; padding:0 7px; font-size:9.5px; border-radius:6px;">Test</button>
                </div>
                <label class="rtl-switch">
                  <input type="checkbox" id="p-respSound">
                  <span class="rtl-slider"></span>
                </label>
              </div>
            </div>
          </div>

          <div class="rtl-card" style="display: none;">
            <div class="rtl-section-header">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
              <span>User Bubble Theme</span>
            </div>
            <div style="display: none;">
              <input type="checkbox" id="p-userMsgEnabled">
              <input type="checkbox" id="p-inputBoxEnabled">
            </div>







            <div class="rtl-mode-switcher" style="display: none;">



              <button type="button" id="p-btn-dark" class="rtl-mode-btn active">



                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>



                <span>Dark Theme</span>



              </button>



              <button type="button" id="p-btn-light" class="rtl-mode-btn">



                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>



                <span>Light Theme</span>



              </button>



            </div>







            <!-- Dark controls -->



            <div id="p-group-dark" style="display: flex; flex-direction: column; gap: 7px;">



              <div class="rtl-shadow-group" id="p-dark-shadow-group" style="display: none;">



                <button type="button" class="rtl-shadow-btn" data-val="none">None</button>



                <button type="button" class="rtl-shadow-btn active" data-val="soft">Soft</button>



                <button type="button" class="rtl-shadow-btn" data-val="3d">3D</button>



                <button type="button" class="rtl-shadow-btn" data-val="clay">Clay</button>



                <button type="button" class="rtl-shadow-btn" data-val="glow">Glow</button>



              </div>







              <div id="p-dark-text-row" class="rtl-control-row">



                <span>Text Color</span>



                <div style="display: flex; align-items: center; gap: 5px;">



                  <input type="color" id="p-dark-text" class="rtl-color-input">



                  <input type="text" id="p-dark-text-hex" class="rtl-hex-input" maxlength="7">



                </div>



              </div>



              <div id="p-dark-colors-wrapper" class="rtl-collapsible-wrapper">



                <div class="rtl-collapsible-inner">



                  <div id="p-dark-bg-row" class="rtl-control-row">



                    <span>Background Color</span>



                    <div style="display: flex; align-items: center; gap: 5px;">



                      <input type="color" id="p-dark-bg" class="rtl-color-input">



                      <input type="text" id="p-dark-bg-hex" class="rtl-hex-input" maxlength="7">



                    </div>



                  </div>



                  <div id="p-dark-border-row" class="rtl-control-row">



                    <span>Border Color</span>



                    <div style="display: flex; align-items: center; gap: 5px;">



                      <input type="color" id="p-dark-border" class="rtl-color-input">



                      <input type="text" id="p-dark-border-hex" class="rtl-hex-input" maxlength="7">



                    </div>



                  </div>



                </div>



              </div>



              <div class="rtl-dual-stepper-row">



                <div class="rtl-stepper-item">



                  <span class="rtl-stepper-label">Border Width</span>



                  <input type="number" id="p-dark-bw" class="rtl-number-input" min="0" max="8" step="0.5" value="1.5">



                </div>



                <div class="rtl-stepper-item">



                  <span class="rtl-stepper-label">Border Radius</span>



                  <input type="number" id="p-dark-br" class="rtl-number-input" min="0" max="36" step="1" value="14">



                </div>



              </div>



            </div>







            <!-- Light controls -->



            <div id="p-group-light" style="display: none; flex-direction: column; gap: 7px;">



              <div class="rtl-shadow-group" id="p-light-shadow-group" style="display: none;">



                <button type="button" class="rtl-shadow-btn" data-val="none">None</button>



                <button type="button" class="rtl-shadow-btn active" data-val="soft">Soft</button>



                <button type="button" class="rtl-shadow-btn" data-val="3d">3D</button>



                <button type="button" class="rtl-shadow-btn" data-val="clay">Clay</button>



                <button type="button" class="rtl-shadow-btn" data-val="glow">Glow</button>



              </div>







              <div id="p-light-text-row" class="rtl-control-row">



                <span>Text Color</span>



                <div style="display: flex; align-items: center; gap: 5px;">



                  <input type="color" id="p-light-text" class="rtl-color-input">



                  <input type="text" id="p-light-text-hex" class="rtl-hex-input" maxlength="7">



                </div>



              </div>



              <div id="p-light-colors-wrapper" class="rtl-collapsible-wrapper">



                <div class="rtl-collapsible-inner">



                  <div id="p-light-bg-row" class="rtl-control-row">



                    <span>Background Color</span>



                    <div style="display: flex; align-items: center; gap: 5px;">



                      <input type="color" id="p-light-bg" class="rtl-color-input">



                      <input type="text" id="p-light-bg-hex" class="rtl-hex-input" maxlength="7">



                    </div>



                  </div>



                  <div id="p-light-border-row" class="rtl-control-row">



                    <span>Border Color</span>



                    <div style="display: flex; align-items: center; gap: 5px;">



                      <input type="color" id="p-light-border" class="rtl-color-input">



                      <input type="text" id="p-light-border-hex" class="rtl-hex-input" maxlength="7">



                    </div>



                  </div>



                </div>



              </div>



              <div class="rtl-dual-stepper-row">



                <div class="rtl-stepper-item">



                  <span class="rtl-stepper-label">Border Width</span>



                  <input type="number" id="p-light-bw" class="rtl-number-input" min="0" max="8" step="0.5" value="1.5">



                </div>



                <div class="rtl-stepper-item">



                  <span class="rtl-stepper-label">Border Radius</span>



                  <input type="number" id="p-light-br" class="rtl-number-input" min="0" max="36" step="1" value="14">



                </div>



              </div>



            </div>



          </div>







          <!-- Unified Sidebar Card inside Workspace tab (no preview illustration) -->
          <div>
            <div style="display:flex; align-items:center; justify-content:space-between; margin: 2px 0 6px; padding: 0 2px;">
              <span class="p-tr-sec-title" style="margin:0; padding:0;">SIDEBAR ERGONOMICS</span>
              <span class="p-typo-badge" id="p-sb-status-badge" dir="ltr">185px</span>
            </div>
            <div class="p-ws-box">
              <div class="rtl-control-row" style="padding: 2px 0 6px; border-bottom: 1px solid var(--rtl-border-subtle);">
                <span style="font-size: 11.5px; font-weight: 600; color: var(--rtl-text);">Sidebar Font Size</span>
                <div class="p-typo-stepper" dir="ltr" style="width: 112px; flex-shrink: 0;">
                  <button type="button" class="p-typo-step-btn" data-step-target="p-sidebarFontSize" data-step-delta="-1" aria-label="Decrease sidebar font size">−</button>
                  <span class="p-typo-val" id="p-sidebarFontSize-val">13px</span>
                  <button type="button" class="p-typo-step-btn" data-step-target="p-sidebarFontSize" data-step-delta="1" aria-label="Increase sidebar font size">+</button>
                </div>
                <input type="number" id="p-sidebarFontSize" min="11" max="17" step="1" value="13" style="display:none;">
              </div>
              <div class="p-tr-grid2" style="margin-top: 6px; padding-bottom: 6px; border-bottom: 1px solid var(--rtl-border-subtle); gap: 5px;">
                <div class="p-tr-tile" style="padding: 4px 6px; gap: 4px;">
                  <span class="p-tr-lbl" style="font-size: 10.5px;">Compact Density</span>
                  <label class="rtl-switch">
                    <input type="checkbox" id="p-compactDensity">
                    <span class="rtl-slider"></span>
                  </label>
                </div>
                <div class="p-tr-tile" style="padding: 4px 6px; gap: 4px;">
                  <span class="p-tr-lbl" style="font-size: 10.5px;">Narrow Sidebar</span>
                  <label class="rtl-switch">
                    <input type="checkbox" id="p-narrowSidebar">
                    <span class="rtl-slider"></span>
                  </label>
                </div>
              </div>
              <div style="margin-top: 6px;">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 3px;">
                  <span style="font-size: 11.5px; font-weight: 600; color: var(--rtl-text);">Max Width</span>
                  <span class="p-typo-badge" id="p-val-narrowSidebarWidth" dir="ltr">185px</span>
                </div>
                <input type="range" id="p-narrowSidebarWidth" min="160" max="235" step="5" value="185" dir="ltr" style="width: 100%; margin: 1px 0; cursor: pointer;">
                <div style="display: flex; justify-content: space-between; font-size: 10px; color: var(--rtl-text-muted); margin-top: 1px;" dir="ltr">
                  <span>160px</span>
                  <span>235px</span>
                </div>
              </div>
            </div>
          </div>
        </div>



      </div>







      <!-- Pinned Footer (Enhanced GitHub Star Invite & Clean Badge) -->



      <div class="rtl-panel-footer">



        <a href="https://github.com/omid-io/antigravity-ui" target="_blank" class="rtl-footer-link" title="Star Antigravity UI on GitHub">



          <span class="rtl-star-badge">



            <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" class="rtl-gh-icon"><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"/></svg>



            <span>Star on GitHub</span>



            <svg width="12" height="12" viewBox="0 0 24 24" fill="#f59e0b" class="rtl-star-icon"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>



          </span>



        </a>



        <button id="p-btn-restart-agy" type="button" class="p-restart" title="Restart Antigravity">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>
          <span id="p-restart-text">Restart AGY</span>
        </button>



      </div>

      <!-- Restart Confirmation Overlay -->
      <div id="p-restart-confirm" class="p-confirm-overlay" role="dialog" aria-modal="true" aria-labelledby="p-restart-confirm-title">
        <div class="p-confirm-card">
          <div class="p-confirm-head">
            <span class="p-confirm-icon">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>
            </span>
            <div id="p-restart-confirm-title" class="p-confirm-title">Restart Antigravity?</div>
          </div>
          <p class="p-confirm-desc">All open windows and active sessions will close and reopen automatically.</p>
          <label class="p-confirm-check">
            <input id="p-restart-dont-ask" type="checkbox" />
            <span>Don't ask again</span>
          </label>
          <div class="p-confirm-actions">
            <button id="p-restart-cancel" type="button" class="p-confirm-btn">Cancel</button>
            <button id="p-restart-ok" type="button" class="p-confirm-btn primary">Restart</button>
          </div>
        </div>
      </div>

    </div>



  \`;



  document.body.appendChild(container);







  const popup = document.getElementById('antigravity-ui-popup');



  let isPopupOpen = false;







  function positionPopupNextToSidebar() {
    if (!popup) return;
    const gap = 12;
    const popW = popup.offsetWidth || 338;
    const maxOffset = Math.max(12, window.innerWidth - popW - 12);
    const sb = document.querySelector('[role="navigation"][aria-label="Sidebar"]') || document.querySelector('[data-testid="sidebar-split"] > div:first-child');
    if (sb) {
      const r = sb.getBoundingClientRect();
      if (r.width >= 40) {
        if (r.left < window.innerWidth / 2) {
          const leftPos = Math.min(Math.round(r.right + gap), maxOffset);
          popup.style.setProperty('left', leftPos + 'px', 'important');
          popup.style.setProperty('right', 'auto', 'important');
        } else {
          const rightPos = Math.min(Math.round((window.innerWidth - r.left) + gap), maxOffset);
          popup.style.setProperty('right', rightPos + 'px', 'important');
          popup.style.setProperty('left', 'auto', 'important');
        }
        return;
      }
    }
    popup.style.setProperty('left', '16px', 'important');
    popup.style.setProperty('right', 'auto', 'important');
  }

  window.addEventListener('resize', () => {
    if (isPopupOpen) positionPopupNextToSidebar();
  });

  function togglePopup(open) {
    isPopupOpen = open !== undefined ? open : !isPopupOpen;



    if (isPopupOpen) positionPopupNextToSidebar();
    popup.classList.toggle('rtl-panel-open', isPopupOpen);



    if (isPopupOpen && typeof window.__ANTIGRAVITY_SYNC_THEME_MODE__ === 'function') {



      try { window.__ANTIGRAVITY_SYNC_THEME_MODE__(); } catch (_) {}



    }



  }







  document.getElementById('p-btn-close').addEventListener('click', (e) => {



    e.stopPropagation();



    togglePopup(false);



  });







  // Delegated Root Click Handler (React-proof, immune to node replacement)



  if (window.__AGY_POPUP_CLICK_HANDLER__) {
    document.removeEventListener('click', window.__AGY_POPUP_CLICK_HANDLER__, { capture: true });
  }
  window.__AGY_POPUP_CLICK_HANDLER__ = (e) => {
    const sBtn = e.target.closest('#antigravity-ui-sidebar-btn');
    if (sBtn) {
      e.preventDefault();
      e.stopPropagation();
      togglePopup();
      return;
    }
    if (isPopupOpen && !window.__AGY_BRIDGE_SWITCHING__ && !popup.contains(e.target) && !e.target.closest('#antigravity-update-modal')) {
      togglePopup(false);
    }
  };
  document.addEventListener('click', window.__AGY_POPUP_CLICK_HANDLER__, { capture: true });

  if (window.__AGY_POPUP_KEY_HANDLER__) {
    document.removeEventListener('keydown', window.__AGY_POPUP_KEY_HANDLER__);
  }
  window.__AGY_POPUP_KEY_HANDLER__ = (e) => {
    if (e.key === 'Escape' && isPopupOpen && !window.__AGY_BRIDGE_SWITCHING__) togglePopup(false);
  };
  document.addEventListener('keydown', window.__AGY_POPUP_KEY_HANDLER__);







  // Attach Sidebar Button



  function attachSidebarBtn() {



    const oldBtn = document.getElementById('cdp-sidebar-btn');



    if (oldBtn) oldBtn.remove();



    const existingBtns = document.querySelectorAll('#antigravity-ui-sidebar-btn');



    if (existingBtns.length > 1) {



      for (let i = 1; i < existingBtns.length; i++) existingBtns[i].remove();



    }



    if (existingBtns.length === 1) return;







    const sidebar = document.querySelector('[role="navigation"][aria-label="Sidebar"]')
      || document.querySelector('nav[aria-label*="Sidebar" i]')
      || document.querySelector('[data-testid="sidebar"]');



    if (!sidebar) return;



    let settingsBtn = sidebar.querySelector('button[data-testid="settings-button"]');

    if (!settingsBtn) {
      sidebar.querySelectorAll('button').forEach(b => {
        const txt = (b.textContent || '').trim();
        const aria = (b.getAttribute('aria-label') || '').trim();
        const tid = (b.getAttribute('data-testid') || '').trim();
        if (txt.includes('Settings') || /settings/i.test(aria) || /settings/i.test(tid)) {
          settingsBtn = b;
        }
      });
    }

    if (!settingsBtn || !settingsBtn.parentElement) return;

    const footerParent = settingsBtn.parentElement;
    const footerStyle = window.getComputedStyle ? window.getComputedStyle(footerParent) : null;
    const isHorizontalFooter = Boolean(
      footerStyle &&
      footerStyle.display.includes('flex') &&
      footerStyle.flexDirection === 'row'
    );

    const btn = document.createElement('button');
    btn.id = 'antigravity-ui-sidebar-btn';
    btn.className = settingsBtn.className;
    btn.setAttribute('type', 'button');
    btn.setAttribute('aria-label', 'UI Studio');
    btn.setAttribute('title', 'UI Studio');
    btn.dataset.agyFooterMode = 'vertical';

    const _initFa = Boolean(currentConfig && currentConfig.uiLang === 'fa');
    btn.innerHTML = \`
      <div class="flex items-center justify-center shrink-0 w-4 h-4 text-muted-foreground">
        <span style="font-size: 14px; line-height: 1;">🌌</span>
      </div>
      <span id="antigravity-ui-sidebar-btn-label" class="truncate text-xs font-medium">\${_initFa ? 'استودیو رابط کاربری' : 'UI Studio'}</span>
    \`;

    if (isHorizontalFooter && footerParent.parentElement) {
      footerParent.parentElement.insertBefore(btn, footerParent);
    } else {
      footerParent.insertBefore(btn, settingsBtn);
    }

  }

  if (window.__ANTIGRAVITY_BTN_INTERVAL__) { clearInterval(window.__ANTIGRAVITY_BTN_INTERVAL__); window.__ANTIGRAVITY_BTN_INTERVAL__ = null; }
  if (window.__ANTIGRAVITY_BTN_OBSERVER__) { try { window.__ANTIGRAVITY_BTN_OBSERVER__.disconnect(); } catch (_) {} }
  attachSidebarBtn();
  let btnRaf = 0;
  window.__ANTIGRAVITY_BTN_OBSERVER__ = new MutationObserver(() => {
    if (document.getElementById('antigravity-ui-sidebar-btn') || btnRaf) return;
    btnRaf = requestAnimationFrame(() => { btnRaf = 0; attachSidebarBtn(); });
  });
  window.__ANTIGRAVITY_BTN_OBSERVER__.observe(document.body, { childList: true, subtree: true });







  // Bind Form Controls



  const $ = (id) => document.getElementById(id);



  function populateUI(cfg) {



    if (!$('p-isRTL')) return;



    $('p-isRTL').checked = cfg.isRTL !== false;



    $('p-forceRTL').checked = Boolean(cfg.forceRTL);



    if ($('p-faFont')) $('p-faFont').value = cfg.faFont || 'Vazirmatn';



    if ($('p-enFont')) $('p-enFont').value = cfg.enFont || '';



    if ($('p-codeFont')) $('p-codeFont').value = cfg.codeFont || 'JetBrains Mono';

    if ($('p-panelFont')) $('p-panelFont').value = cfg.panelFont || '';



    if ($('p-lh')) { $('p-lh').value = cfg.lh || '1.6'; if ($('p-lh-val')) $('p-lh-val').textContent = String(Number(cfg.lh || 1.6).toFixed(1)); }
    if ($('p-fs')) { $('p-fs').value = cfg.fs || '16'; if ($('p-fs-val')) $('p-fs-val').textContent = Math.round(Number(cfg.fs || 16)) + 'px'; }







    const activeGt = cfg.globalTheme || 'soft';
    document.querySelectorAll('.p-gt-card').forEach(card => {
      card.classList.toggle('active', card.dataset.gt === activeGt);
    });
    const ts = cfg.themeSections || {};
    ['shell', 'sidebar', 'composer', 'bubble', 'cards'].forEach(k => {
      const el = $('p-ts-' + k);
      if (el) el.checked = ts[k] !== false;
    });

    if ($('p-userMsgEnabled')) $('p-userMsgEnabled').checked = cfg.userMsgEnabled !== false;



    if ($('p-inputBoxEnabled')) $('p-inputBoxEnabled').checked = Boolean(cfg.inputBoxEnabled);
    if ($('p-turnNav')) $('p-turnNav').checked = Boolean(cfg.turnNav);
    if ($('p-respSound')) $('p-respSound').checked = Boolean(cfg.respSound);



    if ($('p-compactDensity')) $('p-compactDensity').checked = Boolean(cfg.compactDensity);
    if ($('p-narrowSidebar')) $('p-narrowSidebar').checked = Boolean(cfg.narrowSidebar);
    if ($('p-narrowSidebarWidth')) $('p-narrowSidebarWidth').value = cfg.narrowSidebarWidth || 185;
    if ($('p-sidebarFontSize')) { $('p-sidebarFontSize').value = cfg.sidebarFontSize || 13; if ($('p-sidebarFontSize-val')) $('p-sidebarFontSize-val').textContent = Math.round(Number(cfg.sidebarFontSize || 13)) + 'px'; }
    if ($('p-sb-status-badge')) { $('p-sb-status-badge').textContent = (cfg.narrowSidebarWidth || 185) + 'px' + (cfg.compactDensity ? ' · Compact' : ''); }
    if ($('p-chatUiScale')) { $('p-chatUiScale').value = cfg.chatUiScale || 100; if ($('p-chatUiScale-val')) $('p-chatUiScale-val').textContent = Math.round(Number(cfg.chatUiScale || 100)) + '%'; }
    if ($('p-settingsUiScale')) { $('p-settingsUiScale').value = cfg.settingsUiScale || 100; if ($('p-settingsUiScale-val')) $('p-settingsUiScale-val').textContent = Math.round(Number(cfg.settingsUiScale || 100)) + '%'; }
    if ($('p-modelUiScale')) { $('p-modelUiScale').value = cfg.modelUiScale || 100; if ($('p-modelUiScale-val')) $('p-modelUiScale-val').textContent = Math.round(Number(cfg.modelUiScale || 100)) + '%'; }
    const _isFaUi = cfg.uiLang === 'fa';
    if ($('p-uiPersian')) $('p-uiPersian').checked = _isFaUi;
    if ($('p-uiLayoutRtl')) $('p-uiLayoutRtl').checked = cfg.uiLayout === 'rtl';
    if ($('p-ui-lang-note')) $('p-ui-lang-note').style.display = _isFaUi ? 'block' : 'none';
    applyPopupLanguage(_isFaUi ? 'fa' : 'en');
    if ($('p-val-narrowSidebarWidth')) $('p-val-narrowSidebarWidth').textContent = (cfg.narrowSidebarWidth || 185) + 'px';



    if ($('p-floatingSidebar')) $('p-floatingSidebar').checked = cfg.floatingSidebar !== false;







    const dark = cfg.userMsgDark || {};



    $('p-dark-bg').value = dark.bg || '#1e2433';



    $('p-dark-bg-hex').value = dark.bg || '#1e2433';



    $('p-dark-text').value = dark.text || '#f1f5f9';



    $('p-dark-text-hex').value = dark.text || '#f1f5f9';



    $('p-dark-border').value = dark.border || '#384c6e';



    $('p-dark-border-hex').value = dark.border || '#384c6e';



    $('p-dark-bw').value = dark.borderWidth || '1.5';



    if ($('p-dark-br')) $('p-dark-br').value = dark.borderRadius || '14';



    if ($('p-val-dark-bw')) $('p-val-dark-bw').textContent = (dark.borderWidth || '1.5') + 'px';







    const light = cfg.userMsgLight || {};



    $('p-light-bg').value = light.bg || '#e8eef6';



    $('p-light-bg-hex').value = light.bg || '#e8eef6';



    $('p-light-text').value = light.text || '#0f172a';



    $('p-light-text-hex').value = light.text || '#0f172a';



    $('p-light-border').value = light.border || '#c5d2e2';



    $('p-light-border-hex').value = light.border || '#c5d2e2';



    $('p-light-bw').value = light.borderWidth || '1.5';



    if ($('p-light-br')) $('p-light-br').value = light.borderRadius || '14';



    if ($('p-val-light-bw')) $('p-val-light-bw').textContent = (light.borderWidth || '1.5') + 'px';







    const darkShadowVal = dark.shadow || 'soft';



    const darkShadowBtn = document.querySelector('#p-dark-shadow-group .rtl-shadow-btn[data-val="' + darkShadowVal + '"]');



    if (darkShadowBtn) {



      document.querySelectorAll('#p-dark-shadow-group .rtl-shadow-btn').forEach(b => b.classList.remove('active'));



      darkShadowBtn.classList.add('active');



    }



    const lightShadowVal = light.shadow || 'soft';



    const lightShadowBtn = document.querySelector('#p-light-shadow-group .rtl-shadow-btn[data-val="' + lightShadowVal + '"]');



    if (lightShadowBtn) {



      document.querySelectorAll('#p-light-shadow-group .rtl-shadow-btn').forEach(b => b.classList.remove('active'));



      lightShadowBtn.classList.add('active');



    }



    updatePresetVisibility();



    updatePopupTheme();



  }







  function updatePresetVisibility() {



    const darkShadow = document.querySelector('#p-dark-shadow-group .rtl-shadow-btn.active')?.dataset.val || 'soft';



    const lightShadow = document.querySelector('#p-light-shadow-group .rtl-shadow-btn.active')?.dataset.val || 'soft';







    const isDarkAuto = (darkShadow === 'soft' || darkShadow === 'clay');



    const isLightAuto = (lightShadow === 'soft' || lightShadow === 'clay');







    const darkWrapper = $('p-dark-colors-wrapper');



    if (darkWrapper) darkWrapper.classList.toggle('rtl-wrapper-hidden', isDarkAuto);







    const lightWrapper = $('p-light-colors-wrapper');



    if (lightWrapper) lightWrapper.classList.toggle('rtl-wrapper-hidden', isLightAuto);



  }







  function updatePopupTheme() {



    const panel = $('antigravity-ui-popup');



    if (!panel) return;



    const isLight = panel.classList.contains('rtl-is-light');



    const shadowVal = isLight



      ? (document.querySelector('#p-light-shadow-group .rtl-shadow-btn.active')?.dataset.val || 'soft')



      : (document.querySelector('#p-dark-shadow-group .rtl-shadow-btn.active')?.dataset.val || 'soft');







    if (shadowVal === 'clay') {



      panel.classList.remove('rtl-popup-soft');



      panel.classList.add('rtl-popup-clay');



    } else {



      panel.classList.remove('rtl-popup-clay');



      panel.classList.add('rtl-popup-soft');



    }



  }







  populateUI(currentConfig);







  function syncConfigFromUI(debounceMs = 20) {
    window.__AGY_LAST_USER_INPUT_AT__ = Date.now();
    const waitMs = typeof debounceMs === 'number' ? debounceMs : 20;
    if (!$('p-isRTL')) return;



    const darkShadow = document.querySelector('#p-dark-shadow-group .rtl-shadow-btn.active')?.dataset.val || 'soft';



    const lightShadow = document.querySelector('#p-light-shadow-group .rtl-shadow-btn.active')?.dataset.val || 'soft';



    const updated = {



      ...currentConfig,



      isRTL: $('p-isRTL').checked,



      forceRTL: $('p-forceRTL').checked,



      faFont: $('p-faFont') ? $('p-faFont').value.trim() : (currentConfig.faFont || 'Vazirmatn'),



      enFont: $('p-enFont') ? $('p-enFont').value.trim() : (currentConfig.enFont || ''),



      codeFont: $('p-codeFont') ? $('p-codeFont').value.trim() : (currentConfig.codeFont || 'JetBrains Mono'),

      panelFont: $('p-panelFont') ? $('p-panelFont').value.trim() : (currentConfig.panelFont || ''),



      lh: $('p-lh') ? $('p-lh').value : (currentConfig.lh || '1.6'),



      fs: $('p-fs') ? $('p-fs').value : (currentConfig.fs || '16'),



      fixAtSign: true,



      globalTheme: (document.querySelector('.p-gt-card.active') && document.querySelector('.p-gt-card.active').dataset.gt) || currentConfig.globalTheme || 'soft',
      themeSections: {
        shell: $('p-ts-shell') ? $('p-ts-shell').checked : true,
        sidebar: $('p-ts-sidebar') ? $('p-ts-sidebar').checked : true,
        composer: $('p-ts-composer') ? $('p-ts-composer').checked : true,
        bubble: $('p-ts-bubble') ? $('p-ts-bubble').checked : true,
        cards: $('p-ts-cards') ? $('p-ts-cards').checked : true,
      },

      userMsgEnabled: $('p-userMsgEnabled') ? $('p-userMsgEnabled').checked : true,



      inputBoxEnabled: $('p-inputBoxEnabled') ? $('p-inputBoxEnabled').checked : false,
      turnNav: $('p-turnNav') ? $('p-turnNav').checked : Boolean(currentConfig.turnNav),
      respSound: $('p-respSound') ? $('p-respSound').checked : Boolean(currentConfig.respSound),



      compactDensity: $('p-compactDensity') ? $('p-compactDensity').checked : false,
      narrowSidebar: $('p-narrowSidebar') ? $('p-narrowSidebar').checked : false,
      narrowSidebarWidth: $('p-narrowSidebarWidth') ? parseInt($('p-narrowSidebarWidth').value, 10) : 185,
      sidebarFontSize: $('p-sidebarFontSize') ? parseInt($('p-sidebarFontSize').value, 10) : (currentConfig.sidebarFontSize || 13),
      chatUiScale: $('p-chatUiScale') ? parseInt($('p-chatUiScale').value, 10) : (currentConfig.chatUiScale || 100),
      settingsUiScale: $('p-settingsUiScale') ? parseInt($('p-settingsUiScale').value, 10) : (currentConfig.settingsUiScale || 100),
      modelUiScale: $('p-modelUiScale') ? parseInt($('p-modelUiScale').value, 10) : (currentConfig.modelUiScale || 100),
      uiLang: ($('p-uiPersian') && $('p-uiPersian').checked) ? 'fa' : 'en',
      uiPersian: Boolean($('p-uiPersian') && $('p-uiPersian').checked),
      uiLayout: ($('p-uiLayoutRtl') && $('p-uiLayoutRtl').checked) ? 'rtl' : 'ltr',



      floatingSidebar: $('p-floatingSidebar') ? $('p-floatingSidebar').checked : true,



      userMsgDark: {



        bg: $('p-dark-bg').value,



        text: $('p-dark-text').value,



        border: $('p-dark-border').value,



        borderWidth: $('p-dark-bw').value,



        borderRadius: $('p-dark-br') ? $('p-dark-br').value : (dark.borderRadius || '14'),



        shadow: darkShadow,



        preset: darkShadow



      },



      userMsgLight: {



        bg: $('p-light-bg').value,



        text: $('p-light-text').value,



        border: $('p-light-border').value,



        borderWidth: $('p-light-bw').value,



        borderRadius: $('p-light-br') ? $('p-light-br').value : (light.borderRadius || '14'),



        shadow: lightShadow,



        preset: lightShadow



      }



    };



    currentConfig = updated;



    applyConfigDirectly(updated);

    clearTimeout(window.__AGY_POPUP_SAVE_TIMER__);
    window.__AGY_POPUP_SAVE_TIMER__ = setTimeout(async () => {
      const ports = [58888, 58889];
      for (const p of ports) {
        try {
          const r = await fetch('http://127.0.0.1:' + p + '/api/config', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updated),
            signal: AbortSignal.timeout(1500)
          });
          if (r.ok) break;
        } catch (_) {}
      }
    }, waitMs);



  }







  document.querySelectorAll('.p-gt-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.p-gt-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      syncConfigFromUI(10);
    });
  });

  /* Inline Light / System / Dark switcher bridged to Antigravity's official Settings > Appearance control */
  (function initNativeSchemeSwitcher() {
    const pill = $('p-scheme-pill');
    if (!pill) return;
    const btns = Array.from(pill.querySelectorAll('.p-scheme-btn'));
    let switching = false;

    const PREF_KEY = 'agy_ui_scheme_pref';
    const readPref = () => {
      try {
        const v = localStorage.getItem(PREF_KEY);
        return (v === 'light' || v === 'dark' || v === 'system') ? v : null;
      } catch (_) { return null; }
    };
    const savePref = (mode) => {
      try { localStorage.setItem(PREF_KEY, mode); } catch (_) {}
    };

    const readActiveScheme = () => {
      const htmlEl = document.documentElement;
      const bodyEl = document.body;
      const attr = htmlEl.getAttribute('data-ag-color-scheme');
      if (attr === 'light' || attr === 'dark') return attr;
      if (bodyEl && (bodyEl.classList.contains('light') || bodyEl.classList.contains('theme-light'))) return 'light';
      if (bodyEl && (bodyEl.classList.contains('dark') || bodyEl.classList.contains('theme-dark'))) return 'dark';
      return 'dark';
    };

    const getDisplayScheme = () => {
      const pref = readPref();
      if (pref === 'system') return 'system';
      return readActiveScheme();
    };

    const updateSchemeUI = (active) => {
      btns.forEach(b => b.classList.toggle('active', b.getAttribute('data-scheme') === active));
    };

    updateSchemeUI(getDisplayScheme());

    const SCHEME_LABELS = {
      light: ['light', 'روشن'],
      dark: ['dark', 'تاریک', 'تیره'],
      system: ['system', 'auto', 'system default', 'follow system', 'match system', 'use system', 'سیستم', 'مطابق سیستم', 'خودکار', 'پیش‌فرض سیستم'],
    };

    const norm = (s) => String(s || '').replace(/[\u200B-\u200F\uFEFF]/g, '').trim().toLowerCase();

    const waitFor = (fn, maxMs = 1200, stepMs = 12) => new Promise((resolve) => {
      const t0 = Date.now();
      const tick = () => {
        const res = fn();
        if (res) return resolve(res);
        if (Date.now() - t0 >= maxMs) return resolve(null);
        setTimeout(tick, stepMs);
      };
      tick();
    });

    const findSettingsDialog = () => document.querySelector('[role="dialog"]:has([data-testid="settings-sidebar"])')
      || document.querySelector('[role="dialog"]:has([data-testid="settings-main-scroller"])');

    const findSettingsTrigger = () => {
      const direct = document.querySelector('button[aria-label*="Settings" i], button[data-testid="settings-button"], [role="navigation"][aria-label="Sidebar"] button[aria-label*="تنظیمات"]');
      if (direct) return direct;
      const rows = document.querySelectorAll('[role="navigation"][aria-label="Sidebar"] button, [role="navigation"][aria-label="Sidebar"] a');
      for (const el of rows) {
        const t = norm(el.textContent);
        if (t === 'settings' || t === 'تنظیمات') return el;
      }
      return null;
    };

    const findAppearanceTab = (dlg) => {
      if (!dlg) return null;
      const candidates = dlg.querySelectorAll('[data-testid="settings-sidebar"] button, [data-testid="settings-sidebar"] [role="tab"], [data-testid="settings-sidebar"] a, [role="tab"], button');
      for (const el of candidates) {
        const t = norm(el.textContent);
        if (t === 'appearance' || t === 'ظاهر') return el;
      }
      return null;
    };

    const findSchemeControl = (dlg, mode) => {
      if (!dlg) return null;
      const wanted = SCHEME_LABELS[mode] || [mode];
      const scroller = dlg.querySelector('[data-testid="settings-main-scroller"]') || dlg;
      const controls = Array.from(scroller.querySelectorAll('button, [role="radio"], [role="tab"], [role="option"]'));
      const matchesMode = (el, key) => {
        const list = SCHEME_LABELS[key] || [key];
        const t = norm(el.textContent);
        const aria = norm(el.getAttribute('aria-label'));
        const title = norm(el.getAttribute('title'));
        return list.includes(t) || list.includes(aria) || list.includes(title);
      };
      // Pass 1: find the control inside a group that ALSO contains Light & Dark (never match Typeface="System"!)
      for (const el of controls) {
        if (!matchesMode(el, mode)) continue;
        let grp = el.parentElement;
        for (let depth = 0; grp && grp !== scroller && depth < 3; depth++, grp = grp.parentElement) {
          const sibs = Array.from(grp.querySelectorAll('button, [role="radio"], [role="tab"], [role="option"]'));
          const hasLight = sibs.some(s => matchesMode(s, 'light'));
          const hasDark = sibs.some(s => matchesMode(s, 'dark'));
          if (hasLight && hasDark) return el;
        }
      }
      // Pass 2: fallback exact match
      for (const el of controls) {
        if (matchesMode(el, mode)) return el;
      }
      return null;
    };

    async function applyNativeScheme(mode) {
      if (switching) return;
      switching = true;
      window.__AGY_BRIDGE_SWITCHING__ = true;
      savePref(mode);
      updateSchemeUI(mode);
      let openedByUs = false;
      let tempHideStyle = null;
      try {
        let dlg = findSettingsDialog();
        if (!dlg) {
          const trigger = findSettingsTrigger();
          if (!trigger) {
            return;
          }
          // Keep Settings dialog invisible while our bridge invokes the official control
          tempHideStyle = document.createElement('style');
          tempHideStyle.id = 'ag-tmp-hide-settings-bridge';
          tempHideStyle.textContent = '[role="dialog"]:has([data-testid="settings-sidebar"]), [role="dialog"]:has([data-testid="settings-main-scroller"]) { opacity: 0 !important; pointer-events: none !important; transition: none !important; } [data-base-ui-backdrop], [data-radix-dialog-overlay] { opacity: 0 !important; pointer-events: none !important; }';
          (document.head || document.documentElement).appendChild(tempHideStyle);
          openedByUs = true;
          trigger.click();
          dlg = await waitFor(findSettingsDialog, 1000, 12);
        }
        if (dlg) {
          const appTab = await waitFor(() => findAppearanceTab(dlg), 500, 12);
          if (appTab) {
            appTab.click();
            await new Promise(r => setTimeout(r, 20));
          }
          const targetBtn = await waitFor(() => findSchemeControl(dlg, mode), 700, 12);
          if (targetBtn) {
            targetBtn.click();
            await new Promise(r => setTimeout(r, 25));
          }
          if (openedByUs) {
            const closeBtn = dlg.querySelector('button[aria-label*="Close" i], button[aria-label*="بستن"], [data-testid="settings-close-button"]');
            if (closeBtn) closeBtn.click();
            else document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
            await new Promise(r => setTimeout(r, 20));
          }
        }
      } catch (_) {
      } finally {
        if (tempHideStyle && tempHideStyle.parentNode) tempHideStyle.parentNode.removeChild(tempHideStyle);
        setTimeout(() => { window.__AGY_BRIDGE_SWITCHING__ = false; }, 120);
        switching = false;
        setTimeout(() => updateSchemeUI(getDisplayScheme()), 120);
      }
    }

    btns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const mode = btn.getAttribute('data-scheme');
        if (mode) applyNativeScheme(mode);
      });
    });

    if (typeof MutationObserver !== 'undefined' && !window.__AGY_SCHEME_PILL_OBS__) {
      window.__AGY_SCHEME_PILL_OBS__ = new MutationObserver(() => {
        if (!switching) updateSchemeUI(getDisplayScheme());
      });
      window.__AGY_SCHEME_PILL_OBS__.observe(document.documentElement, { attributes: true, attributeFilter: ['data-ag-color-scheme', 'class', 'data-theme'] });
      if (document.body) window.__AGY_SCHEME_PILL_OBS__.observe(document.body, { attributes: true, attributeFilter: ['class', 'data-theme'] });
    }
  })();

  ['p-ts-shell', 'p-ts-sidebar', 'p-ts-composer', 'p-ts-bubble', 'p-ts-cards'].forEach(id => {
    const el = $(id);
    if (el) el.addEventListener('change', () => syncConfigFromUI(10));
  });

  const restartBtn = $('p-btn-restart-agy');
  const restartConfirm = $('p-restart-confirm');
  const restartDontAsk = $('p-restart-dont-ask');
  const restartCancel = $('p-restart-cancel');
  const restartOk = $('p-restart-ok');

  async function doRestartAgy() {
    if (!restartBtn) return;
    restartBtn.classList.add('relaunching');
    const lbl = $('p-restart-text');
    if (lbl) lbl.textContent = 'Restarting...';
    for (const port of [58888, 58889]) {
      try {
        const r = await fetch('http://127.0.0.1:' + port + '/api/relaunch', { method: 'POST', signal: AbortSignal.timeout(4000) });
        if (r.ok) return;
      } catch (_) {}
    }
    setTimeout(() => {
      restartBtn.classList.remove('relaunching');
      if (lbl) lbl.textContent = 'Restart AGY';
    }, 2500);
  }

  function closeRestartConfirm() {
    if (restartConfirm) restartConfirm.classList.remove('open');
    if (restartDontAsk) restartDontAsk.checked = false;
  }

  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      if (currentConfig && currentConfig.confirmRestart === false) {
        doRestartAgy();
        return;
      }
      if (restartConfirm) {
        if (restartDontAsk) restartDontAsk.checked = false;
        restartConfirm.classList.add('open');
      } else {
        doRestartAgy();
      }
    });
  }
  if (restartCancel) restartCancel.addEventListener('click', closeRestartConfirm);
  if (restartConfirm) {
    restartConfirm.addEventListener('click', (e) => {
      if (e.target === restartConfirm) closeRestartConfirm();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && restartConfirm.classList.contains('open')) {
        closeRestartConfirm();
      }
    });
  }
  if (restartOk) {
    restartOk.addEventListener('click', async () => {
      const skipNext = Boolean(restartDontAsk && restartDontAsk.checked);
      closeRestartConfirm();
      if (skipNext) {
        currentConfig = { ...currentConfig, confirmRestart: false };
        for (const port of [58888, 58889]) {
          try {
            const r = await fetch('http://127.0.0.1:' + port + '/api/config', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(currentConfig),
              signal: AbortSignal.timeout(2500)
            });
            if (r.ok) break;
          } catch (_) {}
        }
      }
      doRestartAgy();
    });
  }

  // Group 2: Shared Sidecar Fetch Helper (B3) + Curated/Custom Font Manager
  async function fetchSidecar(path, opts = {}) {
    const timeoutMs = opts.timeoutMs || 4500;
    const fetchOpts = { ...opts };
    delete fetchOpts.timeoutMs;
    if (!fetchOpts.signal && typeof AbortSignal !== 'undefined' && AbortSignal.timeout) {
      fetchOpts.signal = AbortSignal.timeout(timeoutMs);
    }
    let lastErr = null;
    for (const port of [58888, 58889]) {
      try {
        const res = await fetch('http://127.0.0.1:' + port + path, fetchOpts);
        if (res.ok || res.status === 400 || res.status === 404) return res;
      } catch (e) {
        lastErr = e;
      }
    }
    throw lastErr || new Error('Sidecar unreachable');
  }

  const FONT_IDS = ['p-faFont', 'p-enFont', 'p-codeFont', 'p-panelFont'];
  let cachedFontsData = { bundled: [], custom: [], fontiranText: [], famousFa: [], famousEn: [], famousCode: [] };

  const setFontStatus = (msg, type) => {
    const el = $('p-font-status');
    if (!el) return;
    if (!msg) { el.textContent = ''; el.className = 'p-font-status'; return; }
    el.textContent = msg;
    el.className = 'p-font-status show' + (type ? ' ' + type : '');
  };

  const findSelectedCustomFont = () => {
    const customNames = new Set((cachedFontsData.custom || []).map((f) => f.name));
    for (const sid of FONT_IDS) {
      const sel = $(sid);
      if (sel && sel.value && customNames.has(sel.value)) return sel.value;
    }
    return null;
  };

  const updateRemoveFontBtn = () => {
    const rmBtn = $('p-btn-remove-font');
    if (rmBtn) rmBtn.disabled = !findSelectedCustomFont();
  };

  const applyPanelFontLive = async () => {
    const sel = $('p-panelFont');
    const name = sel ? sel.value : ((currentConfig && currentConfig.panelFont) || '');
    let st = document.getElementById('antigravity-panel-font-style');
    if (!name) { if (st) st.remove(); return; }
    let face = '';
    let family = JSON.stringify(name);
    try {
      const r = await fetchSidecar('/api/fonts/data?name=' + encodeURIComponent(name), { timeoutMs: 2500 });
      if (r.ok) {
        const fd = await r.json();
        if (fd && fd.ok && fd.b64) {
          face = "@font-face { font-family: 'AGYPanelFont'; src: url('data:" + fd.mime + ";base64," + fd.b64 + "') format('" + fd.format + "'); font-weight: 100 900; font-style: normal; font-display: swap; }";
          family = "'AGYPanelFont'";
        }
      }
    } catch (_) {}
    if (!st) { st = document.createElement('style'); st.id = 'antigravity-panel-font-style'; document.head.appendChild(st); }
    st.textContent = face + " .rtl-widget-panel, #antigravity-ui-popup { font-family: " + family + ", 'AppPersianFont', 'Vazirmatn', sans-serif !important; }";
  };

  const fillFontDropdowns = () => {
    const wantMap = {
      'p-faFont': (currentConfig && currentConfig.faFont) || $('p-faFont')?.value || 'Vazirmatn',
      'p-enFont': (currentConfig && currentConfig.enFont !== undefined) ? currentConfig.enFont : ($('p-enFont')?.value || ''),
      'p-codeFont': (currentConfig && currentConfig.codeFont !== undefined) ? currentConfig.codeFont : ($('p-codeFont')?.value || 'JetBrains Mono'),
      'p-panelFont': (currentConfig && currentConfig.panelFont !== undefined) ? currentConfig.panelFont : ($('p-panelFont')?.value || ''),
    };
    FONT_IDS.forEach((sid) => {
      const sel = $(sid);
      if (!sel) return;
      sel.querySelectorAll('optgroup[data-agy-fonts], option[data-agy-temp-opt]').forEach((g) => g.remove());
      const existingVals = new Set(Array.from(sel.options).map((o) => o.value));
      const addGroup = (label, items, isStar) => {
        const list = (items || []).filter((it) => {
          const val = typeof it === 'string' ? it : it.value;
          return val && !existingVals.has(val);
        });
        if (!list.length) return;
        const g = document.createElement('optgroup');
        g.label = label;
        g.setAttribute('data-agy-fonts', '1');
        list.forEach((it) => {
          const val = typeof it === 'string' ? it : it.value;
          const lbl = typeof it === 'string' ? (isStar ? it + ' ★' : it) : (it.en || it.value);
          existingVals.add(val);
          const opt = document.createElement('option');
          opt.value = val;
          opt.textContent = lbl;
          g.appendChild(opt);
        });
        sel.appendChild(g);
      };
      addGroup('Custom Fonts ★', (cachedFontsData.custom || []).map((f) => f.name), true);
      if (sid === 'p-faFont' || sid === 'p-panelFont') {
        addGroup('Fontiran Text (Installed)', cachedFontsData.fontiranText);
        addGroup('Famous Persian (Installed)', cachedFontsData.famousFa);
      }
      if (sid === 'p-enFont' || sid === 'p-panelFont') {
        addGroup('Famous English (Installed)', cachedFontsData.famousEn);
      }
      if (sid === 'p-codeFont') {
        addGroup('Code Fonts (Installed)', cachedFontsData.famousCode);
      }
      const want = wantMap[sid];
      if (want && !existingVals.has(want)) {
        const opt = document.createElement('option');
        opt.value = want;
        opt.textContent = want;
        opt.setAttribute('data-agy-temp-opt', '1');
        sel.appendChild(opt);
      }
      if (want !== undefined) sel.value = want;
    });
    updateRemoveFontBtn();
  };

  const loadFontsCatalog = async () => {
    try {
      const r = await fetchSidecar('/api/fonts', { timeoutMs: 4500 });
      if (!r.ok) return;
      const d = await r.json();
      if (d && d.ok) {
        cachedFontsData = d;
        fillFontDropdowns();
        applyPanelFontLive();
      }
    } catch (_) {}
  };

  const addFontBtn = $('p-btn-add-font');
  const fontFileInput = $('p-font-file-input');
  const removeFontBtn = $('p-btn-remove-font');
  if (addFontBtn && fontFileInput) {
    addFontBtn.addEventListener('click', () => fontFileInput.click());
    fontFileInput.addEventListener('change', async () => {
      const file = fontFileInput.files && fontFileInput.files[0];
      fontFileInput.value = '';
      if (!file) return;
      const m = /\.([a-z0-9]+)$/i.exec(file.name);
      const ext = m ? m[1].toLowerCase() : '';
      if (!['ttf', 'otf', 'woff', 'woff2'].includes(ext)) {
        setFontStatus('Unsupported format. Use ttf, otf, woff or woff2.', 'err');
        return;
      }
      setFontStatus('Uploading ' + file.name + '...');
      try {
        const buf = await file.arrayBuffer();
        const bytes = new Uint8Array(buf);
        let bin = '';
        for (let i = 0; i < bytes.length; i += 0x8000) {
          bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
        }
        const dataB64 = btoa(bin);
        const r = await fetchSidecar('/api/fonts/add', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ext, fileName: file.name, dataB64 }),
          timeoutMs: 12000,
        });
        const d = await r.json();
        if (!d || !d.ok) throw new Error((d && d.error) || 'Upload failed.');
        setFontStatus('Added: ' + d.name, 'ok');
        await loadFontsCatalog();
        setTimeout(() => setFontStatus(''), 3000);
      } catch (err) {
        setFontStatus(err.message || 'Upload failed.', 'err');
      }
    });
  }
  if (removeFontBtn) {
    removeFontBtn.addEventListener('click', async () => {
      const name = findSelectedCustomFont();
      if (!name) return;
      try {
        const r = await fetchSidecar('/api/fonts/remove', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name }),
          timeoutMs: 4500,
        });
        const d = await r.json();
        if (!d || !d.ok) throw new Error((d && d.error) || 'Remove failed.');
        FONT_IDS.forEach((sid) => {
          const sel = $(sid);
          if (sel && sel.value === name) sel.value = sid === 'p-faFont' ? 'Vazirmatn' : (sid === 'p-codeFont' ? 'JetBrains Mono' : '');
        });
        setFontStatus('Removed: ' + name, 'ok');
        await loadFontsCatalog();
        syncConfigFromUI(10);
        setTimeout(() => setFontStatus(''), 3000);
      } catch (err) {
        setFontStatus(err.message || 'Remove failed.', 'err');
      }
    });
  }

  FONT_IDS.forEach((sid) => {
    const sel = $(sid);
    if (sel) sel.addEventListener('change', () => {
      updateRemoveFontBtn();
      if (sid === 'p-panelFont') applyPanelFontLive();
      syncConfigFromUI(10);
    });
  });
  loadFontsCatalog();

  // Live Listeners with null safety



  ['p-turnNav', 'p-respSound'].forEach(id => {
    const el = $(id);
    if (el) el.addEventListener('change', () => {
      syncConfigFromUI(10);
      setTimeout(() => { if (window.__AGY_SYNC_CHAT_TOOLS__) window.__AGY_SYNC_CHAT_TOOLS__(); }, 60);
    });
  });
  const testSoundBtn = $('p-btn-test-sound');
  if (testSoundBtn) {
    testSoundBtn.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation();
      if (window.__AGY_PLAY_RESP_SOUND__) { window.__AGY_PLAY_RESP_SOUND__(true); return; }
      fetchSidecar('/api/assets/notify.mp3', { timeoutMs: 3000 })
        .then(r => r.blob())
        .then(b => { const u = URL.createObjectURL(b); const a = new Audio(u); a.volume = 0.85; a.onended = () => URL.revokeObjectURL(u); a.play().catch(() => {}); })
        .catch(() => {});
    });
  }

  ['p-isRTL', 'p-forceRTL', 'p-userMsgEnabled', 'p-inputBoxEnabled', 'p-compactDensity', 'p-narrowSidebar'].forEach(id => {



    const el = $(id);



    if (el) el.addEventListener('change', () => syncConfigFromUI(20));



  });



  ['p-fs', 'p-lh'].forEach(id => {
    const el = $(id);
    if (el) {
      el.addEventListener('input', () => syncConfigFromUI(120));
    }
  });
  document.querySelectorAll('.p-typo-step-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-step-target');
      const delta = parseFloat(btn.getAttribute('data-step-delta') || '0');
      const inp = $(targetId);
      if (!inp || !delta) return;
      const min = parseFloat(inp.getAttribute('min') || '0');
      const max = parseFloat(inp.getAttribute('max') || '100');
      const cur = parseFloat(inp.value || '0');
      const next = Math.max(min, Math.min(max, Math.round((cur + delta) * 10) / 10));
      inp.value = targetId === 'p-lh' ? next.toFixed(1) : String(Math.round(next));
      const valEl = $(targetId + '-val');
      if (valEl) {
        if (targetId === 'p-lh') valEl.textContent = next.toFixed(1);
        else if (targetId.endsWith('UiScale')) valEl.textContent = Math.round(next) + '%';
        else valEl.textContent = Math.round(next) + 'px';
      }
      inp.dispatchEvent(new Event('input', { bubbles: true }));
    });
  });







  // Dynamic Antigravity Theme Detection & Auto Sync



  function detectAntigravityTheme() {



    const isLight = document.body.classList.contains('theme-light') || 



                    document.body.classList.contains('light') || 



                    document.documentElement.classList.contains('light') || 



                    document.body.classList.contains('vscode-light');



    return isLight ? 'light' : 'dark';



  }







  function setMode(mode) {



    const bDark = $('p-btn-dark');



    const bLight = $('p-btn-light');



    const grpDark = $('p-group-dark');



    const grpLight = $('p-group-light');



    const panel = $('antigravity-ui-popup');







    if (panel) {



      panel.classList.toggle('rtl-is-light', mode === 'light');



      panel.classList.toggle('rtl-is-dark', mode === 'dark');



      updatePopupTheme();



    }







    if (mode === 'light') {



      bLight?.classList.add('active');



      bDark?.classList.remove('active');



      if (grpDark) grpDark.style.display = 'none';



      if (grpLight) grpLight.style.display = 'flex';



    } else {



      bDark?.classList.add('active');



      bLight?.classList.remove('active');



      if (grpDark) grpDark.style.display = 'flex';



      if (grpLight) grpLight.style.display = 'none';



    }



  }







  window.__ANTIGRAVITY_SYNC_THEME_MODE__ = () => {



    setMode(detectAntigravityTheme());



  };







  const btnDark = $('p-btn-dark');



  const btnLight = $('p-btn-light');



  if (btnDark && btnLight) {



    btnDark.addEventListener('click', () => setMode('dark'));



    btnLight.addEventListener('click', () => setMode('light'));



  }







  // Initial automatic mode sync to current Antigravity theme



  setMode(detectAntigravityTheme());







  // Dynamic observer for live Antigravity theme switches



  try {



    if (window.__ANTIGRAVITY_THEME_OBSERVER__) {



      window.__ANTIGRAVITY_THEME_OBSERVER__.disconnect();



      window.__ANTIGRAVITY_THEME_OBSERVER__ = null;



    }



    window.__ANTIGRAVITY_THEME_OBSERVER__ = new MutationObserver(() => {



      setMode(detectAntigravityTheme());



    });



    window.__ANTIGRAVITY_THEME_OBSERVER__.observe(document.body, { attributes: true, attributeFilter: ['class', 'data-theme'] });



  } catch (_) {}







  // 3 Tabs Switcher



  document.querySelectorAll('.rtl-main-nav-btn').forEach(b => {



    b.addEventListener('click', () => {



      document.querySelectorAll('.rtl-main-nav-btn').forEach(btn => btn.classList.remove('active'));



      document.querySelectorAll('.rtl-tab-view').forEach(t => t.classList.remove('active'));



      b.classList.add('active');



      const targetId = b.dataset.tab;



      if ($(targetId)) $(targetId).classList.add('active');



    });



  });







  // Colors



  function bindC(colorId, hexId) {



    const col = $(colorId);



    const hex = $(hexId);



    if (!col || !hex) return;



    col.addEventListener('input', (e) => {



      hex.value = e.target.value;



      syncConfigFromUI();



    });



    hex.addEventListener('input', (e) => {



      if (/^#[0-9A-Fa-f]{6}$/.test(e.target.value)) {



        col.value = e.target.value;



        syncConfigFromUI();



      }



    });



  }



  bindC('p-dark-bg', 'p-dark-bg-hex');



  bindC('p-dark-text', 'p-dark-text-hex');



  bindC('p-dark-border', 'p-dark-border-hex');



  bindC('p-light-bg', 'p-light-bg-hex');



  bindC('p-light-text', 'p-light-text-hex');



  bindC('p-light-border', 'p-light-border-hex');











  $('p-dark-br')?.addEventListener('input', () => syncConfigFromUI(120));
  $('p-narrowSidebarWidth')?.addEventListener('input', (e) => { if ($('p-val-narrowSidebarWidth')) $('p-val-narrowSidebarWidth').textContent = e.target.value + 'px'; syncConfigFromUI(120); });
  ['p-sidebarFontSize', 'p-chatUiScale', 'p-settingsUiScale', 'p-modelUiScale'].forEach(id => {
    const el = $(id);
    if (!el) return;
    const applyLiveScale = () => {
      const nextCfg = {
        ...currentConfig,
        sidebarFontSize: $('p-sidebarFontSize') ? parseInt($('p-sidebarFontSize').value, 10) : (currentConfig.sidebarFontSize || 13),
        chatUiScale: $('p-chatUiScale') ? parseInt($('p-chatUiScale').value, 10) : (currentConfig.chatUiScale || 100),
        settingsUiScale: $('p-settingsUiScale') ? parseInt($('p-settingsUiScale').value, 10) : (currentConfig.settingsUiScale || 100),
        modelUiScale: $('p-modelUiScale') ? parseInt($('p-modelUiScale').value, 10) : (currentConfig.modelUiScale || 100),
      };
      currentConfig = nextCfg;
      try { applyConfigDirectly(nextCfg); } catch (_) {}
    };
    el.addEventListener('input', () => {
      applyLiveScale();
      syncConfigFromUI(120);
    });
    el.addEventListener('change', () => {
      applyLiveScale();
      syncConfigFromUI(0);
    });
  });
  $('p-uiPersian')?.addEventListener('change', (e) => {
    const isFa = Boolean(e.target.checked);
    if ($('p-ui-lang-note')) $('p-ui-lang-note').style.display = isFa ? 'block' : 'none';
    const nextCfg = {
      ...currentConfig,
      uiLang: isFa ? 'fa' : 'en',
      uiPersian: isFa,
    };
    currentConfig = nextCfg;
    try { applyPopupLanguage(nextCfg.uiLang); } catch (_) {}
    try { applyConfigDirectly(nextCfg); } catch (_) {}
    syncConfigFromUI(0);
  });
  $('p-uiLayoutRtl')?.addEventListener('change', (e) => {
    const isRtl = Boolean(e.target.checked);
    const nextCfg = {
      ...currentConfig,
      uiLayout: isRtl ? 'rtl' : 'ltr',
    };
    currentConfig = nextCfg;
    try { applyConfigDirectly(nextCfg); } catch (_) {}
    syncConfigFromUI(0);
  });
  $('p-light-br')?.addEventListener('input', () => syncConfigFromUI(120));

  const darkBwEl = $('p-dark-bw');
  if (darkBwEl) {
    darkBwEl.addEventListener('input', (e) => {
      if ($('p-val-dark-bw')) $('p-val-dark-bw').textContent = e.target.value + 'px';
      syncConfigFromUI(120);
    });
  }

  const lightBwEl = $('p-light-bw');
  if (lightBwEl) {
    lightBwEl.addEventListener('input', (e) => {
      if ($('p-val-light-bw')) $('p-val-light-bw').textContent = e.target.value + 'px';
      syncConfigFromUI(120);
    });
  }







  document.querySelectorAll('.rtl-shadow-btn').forEach(btn => {



    btn.addEventListener('click', () => {



      btn.parentElement.querySelectorAll('.rtl-shadow-btn').forEach(b => b.classList.remove('active'));



      btn.classList.add('active');



      updatePresetVisibility();



      updatePopupTheme();



      syncConfigFromUI();



    });



  });







  







  // Version & GitHub 1-Click Update System



  const capsuleBtn = $('p-btn-check-update');



  const versionText = $('p-version-text');



  let isCheckingUpdate = false;



  let isPerformingUpdate = false;



  let availableUpdateInfo = null;







  async function checkUpdateStatus(quiet = false) {



    if (isCheckingUpdate || isPerformingUpdate) return;



    isCheckingUpdate = true;



    if (capsuleBtn) capsuleBtn.classList.add('rtl-checking');



    let clientCurrentVer = "${currentVersion}" || window.__ANTIGRAVITY_APP_VERSION__;



    window.__ANTIGRAVITY_APP_VERSION__ = clientCurrentVer;



    const currentVer = clientCurrentVer;



    let updateFound = false;



    let remoteVer = null;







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







    try {



      // 1. Try dedicated local server on 58888, 58889, or sidecar port



      const portsToCheck = [58888, 58889, SIDECAR_PORT].filter(p => p > 0);



      for (const p of portsToCheck) {



        try {



          const res = await fetch('http://127.0.0.1:' + p + '/api/check-update', {



            signal: AbortSignal.timeout(3000)



          });



          if (res.ok) {



            const data = await res.json();



            if (data && data.updateAvailable && data.remoteVersion && compareVersions(data.remoteVersion, data.currentVersion || currentVer) > 0) {



              updateFound = true;



              remoteVer = data.remoteVersion;



              break;



            }



          }



        } catch (_) {}



      }







      // 2. Direct fast GitHub fallback (anti-rate-limit raw check)



      if (!updateFound) {



        try {



          const ghRes = await fetch('https://raw.githubusercontent.com/omid-io/antigravity-ui/main/package.json?t=' + Date.now(), {



            signal: AbortSignal.timeout(4000)



          });



          if (ghRes.ok) {



            const pkg = await ghRes.json();



            if (pkg && pkg.version && compareVersions(pkg.version, currentVer) > 0) {



              updateFound = true;



              remoteVer = pkg.version;



            }



          }



        } catch (_) {}



      }







      const iconWrap = $('p-capsule-icon-wrap');



      const refreshSvgHtml = '<svg class="rtl-capsule-icon" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>';



      const updateArrowSvgHtml = '<svg class="rtl-capsule-icon rtl-update-arrow-icon" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2"/></svg>';







      if (updateFound && remoteVer) {



        availableUpdateInfo = { updateAvailable: true, remoteVersion: remoteVer, currentVersion: currentVer };



        if (capsuleBtn) {



          capsuleBtn.classList.add('rtl-update-available');



          capsuleBtn.title = 'New version v' + remoteVer + ' is available! Click to update automatically.';



        }



        if (versionText) versionText.textContent = 'Update v' + remoteVer;



        if (iconWrap) iconWrap.innerHTML = updateArrowSvgHtml;



      } else {



        availableUpdateInfo = null;



        if (capsuleBtn) {



          capsuleBtn.classList.remove('rtl-update-available');



          capsuleBtn.title = 'v' + currentVer + ' - Click to check for updates';



        }



        if (iconWrap) iconWrap.innerHTML = refreshSvgHtml;



        if (versionText) {



          versionText.textContent = quiet ? ('v' + currentVer) : 'Up to date ✔';



          if (!quiet) {



            setTimeout(() => {



              if (!availableUpdateInfo && versionText) versionText.textContent = 'v' + currentVer;



            }, 2500);



          }



        }



      }



    } catch (e) {



      if (!quiet && versionText) {



        versionText.textContent = (window.__ANTIGRAVITY_CONFIG__?.uiLang === 'fa') ? 'به‌روز است ✔' : 'Up to date ✔';



        setTimeout(() => {



          if (versionText) versionText.textContent = 'v' + currentVer;



        }, 2000);



      }



    } finally {



      if (capsuleBtn) capsuleBtn.classList.remove('rtl-checking');



      isCheckingUpdate = false;



    }



  }







  function showUpdateModal(remoteVer, currentVer) {



    const existing = document.getElementById('antigravity-update-modal');



    if (existing) existing.remove();







    const overlay = document.createElement('div');
    const isFaModal = Boolean(window.__ANTIGRAVITY_CONFIG__?.uiLang === 'fa');

    overlay.id = 'antigravity-update-modal';
    overlay.className = 'rtl-modal-overlay';
    if (isFaModal) {
      overlay.setAttribute('dir', 'rtl');
      overlay.style.direction = 'rtl';
      overlay.style.textAlign = 'right';
    }

    overlay.innerHTML = \`
      <div class="rtl-modal-card">
        <div class="rtl-modal-header">
          <div class="rtl-modal-title">
            <span>\${isFaModal ? '🚀 به‌روزرسانی Antigravity UI' : '🚀 Antigravity UI Update'}</span>
          </div>
          <button type="button" class="rtl-modal-close" id="p-modal-close-btn" title="\${isFaModal ? 'بستن' : 'Close'}">✕</button>
        </div>
        <div class="rtl-modal-badge" dir="ltr">
          <span>v\${currentVer}</span>
          <span>→</span>
          <span style="color:#38bdf8;font-weight:700;">v\${remoteVer}</span>
        </div>
        <div class="rtl-modal-desc">
          \${isFaModal ? 'نسخه جدیدی منتشر شده است! برای ارتقا، دستور زیر را در ترمینال اجرا کنید (در کلیپ‌بورد کپی شد):' : 'A new version is available! Run the command below in your terminal to upgrade (copied to clipboard):'}
        </div>
        <div class="rtl-modal-codebox" id="p-modal-codebox" dir="ltr" title="\${isFaModal ? 'برای کپی کلیک کنید' : 'Click to copy'}">
          <code class="rtl-modal-code">npx antigravity-ui</code>
          <span class="rtl-modal-copy-btn" id="p-modal-copy-status">\${isFaModal ? '📋 کپی دستور' : '📋 Copy Command'}</span>
        </div>
        <div class="rtl-modal-actions">
          <button type="button" class="rtl-modal-btn-reload" id="p-modal-reload-btn" title="\${isFaModal ? 'بررسی فایل‌ها و اعمال به‌روزرسانی' : 'Verify disk files and apply update'}">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>
            <span id="p-modal-reload-text">\${isFaModal ? '🔄 بررسی و راه‌اندازی مجدد افزونه' : '🔄 Verify & Restart Extension'}</span>
          </button>
          <button type="button" class="rtl-modal-btn-link" id="p-modal-github-btn">
            \${isFaModal ? 'مشاهده تغییرات نسخه در گیت‌هاب ↗' : 'View Release Notes on GitHub ↗'}
          </button>
        </div>
      </div>
    \`;







    document.body.appendChild(overlay);







    // Auto-copy to clipboard



    try {



      if (navigator.clipboard && navigator.clipboard.writeText) {



        navigator.clipboard.writeText('npx antigravity-ui');



        const st = overlay.querySelector('#p-modal-copy-status');



        if (st) st.textContent = isFaModal ? '✔ کپی شد!' : '✔ Copied!';



      }



    } catch (_) {}







    const closeBtn = overlay.querySelector('#p-modal-close-btn');



    if (closeBtn) {



      closeBtn.addEventListener('click', () => overlay.remove());



    }







    overlay.addEventListener('click', (e) => {



      if (e.target === overlay) overlay.remove();



    });







    const codeBox = overlay.querySelector('#p-modal-codebox');



    if (codeBox) {



      codeBox.addEventListener('click', () => {



        try {



          if (navigator.clipboard && navigator.clipboard.writeText) {



            navigator.clipboard.writeText('npx antigravity-ui');



          }



        } catch (_) {}



        const st = overlay.querySelector('#p-modal-copy-status');



        if (st) {



          st.textContent = isFaModal ? '✔ کپی شد!' : '✔ Copied!';



          setTimeout(() => { if (st) st.textContent = isFaModal ? '📋 کپی دستور' : '📋 Copy Command'; }, 2000);



        }



      });



    }







    const reloadBtn = overlay.querySelector('#p-modal-reload-btn');



    const reloadText = overlay.querySelector('#p-modal-reload-text');



    if (reloadBtn) {



      reloadBtn.addEventListener('click', async () => {



        if (reloadText) reloadText.textContent = 'Verifying & restarting...';



        reloadBtn.style.opacity = '0.7';



        reloadBtn.style.pointerEvents = 'none';







        const ports = [58888, 58889, SIDECAR_PORT].filter(p => p > 0);



        let reloadSuccess = false;



        let activeVersion = null;







        for (const p of ports) {



          try {



            const res = await fetch('http://127.0.0.1:' + p + '/api/reload', {



              method: 'POST',



              signal: AbortSignal.timeout(2500)



            });



            if (res.ok) {



              const data = await res.json();



              if (data && data.success) {



                reloadSuccess = true;



                activeVersion = data.version;



                break;



              }



            }



          } catch (_) {}



        }







        if (reloadSuccess) {



          if (reloadText) reloadText.textContent = '✔ Successfully updated to latest version!';



          reloadBtn.style.background = '#10b981';



          reloadBtn.style.opacity = '1';



          availableUpdateInfo = null;



          if (capsuleBtn) {



            capsuleBtn.classList.remove('rtl-update-available');



            capsuleBtn.title = 'v' + (activeVersion || remoteVer) + ' - Up to date';



          }



          if (versionText) versionText.textContent = (window.__ANTIGRAVITY_CONFIG__?.uiLang === 'fa') ? 'به‌روز است ✔' : 'Up to date ✔';



          const iconWrap = $('p-capsule-icon-wrap');



          if (iconWrap) iconWrap.innerHTML = '<svg class="rtl-capsule-icon" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>';



          setTimeout(() => {



            overlay.remove();



            if (versionText) versionText.textContent = 'v' + (activeVersion || remoteVer);



          }, 1200);



        } else {



          let isUpdatedOnDisk = false;



          for (const p of ports) {



            try {



              const chk = await fetch('http://127.0.0.1:' + p + '/api/check-update', { signal: AbortSignal.timeout(1500) });



              if (chk.ok) {



                const data = await chk.json();



                if (data && (!data.updateAvailable || compareVersions(data.currentVersion, remoteVer) >= 0)) {



                  isUpdatedOnDisk = true;



                  activeVersion = data.currentVersion;



                  break;



                }



              }



            } catch (_) {}



          }







          if (isUpdatedOnDisk) {



            if (reloadText) reloadText.textContent = isFaModal ? '✔ فایل‌های افزونه به‌روز هستند!' : '✔ Extension files are up to date!';



            reloadBtn.style.background = '#10b981';



            reloadBtn.style.opacity = '1';



            availableUpdateInfo = null;



            if (capsuleBtn) capsuleBtn.classList.remove('rtl-update-available');



            if (versionText) versionText.textContent = 'v' + (activeVersion || remoteVer);



            setTimeout(() => overlay.remove(), 1000);



          } else {



            if (reloadText) reloadText.textContent = '⚠ Run upgrade command in terminal first!';



            reloadBtn.style.background = '#ef4444';



            reloadBtn.style.opacity = '1';



            setTimeout(() => {



              if (reloadText) reloadText.textContent = '🔄 Verify & Restart Extension';



              reloadBtn.style.background = '#2563eb';



              reloadBtn.style.pointerEvents = 'auto';



            }, 2500);



          }



        }



      });



    }







    const ghBtn = overlay.querySelector('#p-modal-github-btn');



    if (ghBtn) {



      ghBtn.addEventListener('click', () => {



        const url = 'https://github.com/omid-io/antigravity-ui/releases/latest';



        try {



          if (window.electronNative && typeof window.electronNative.openExternal === 'function') {



            window.electronNative.openExternal(url);



          } else {



            window.open(url, '_blank');



          }



        } catch (_) {



          window.open(url, '_blank');



        }



      });



    }







    const escHandler = (e) => {



      if (e.key === 'Escape') {



        overlay.remove();



        document.removeEventListener('keydown', escHandler);



      }



    };



    document.addEventListener('keydown', escHandler);



  }







  function triggerUpdateFlow() {



    const remoteVer = availableUpdateInfo?.remoteVersion || '3.6.6';



    const curV = window.__ANTIGRAVITY_APP_VERSION__ || "${currentVersion}";







    // Auto-copy command to clipboard immediately



    try {



      if (navigator.clipboard && navigator.clipboard.writeText) {



        navigator.clipboard.writeText('npx antigravity-ui');



      }



    } catch (_) {}







    if (versionText) {



      const orig = versionText.textContent;



      versionText.textContent = 'Copied: npx antigravity-ui';



      setTimeout(() => {



        if (versionText) versionText.textContent = orig;



      }, 2500);



    }







    // Open the interactive update modal



    showUpdateModal(remoteVer, curV);



  }







  if (capsuleBtn) {



    capsuleBtn.addEventListener('click', async (e) => {



      e.stopPropagation();



      if (availableUpdateInfo) {



        // Pre-check: Did the user already update files on disk via npx?



        const ports = [58888, 58889, SIDECAR_PORT].filter(p => p > 0);



        let diskUpdated = false;



        let freshVer = null;



        for (const p of ports) {



          try {



            const res = await fetch('http://127.0.0.1:' + p + '/api/check-update', { signal: AbortSignal.timeout(1200) });



            if (res.ok) {



              const data = await res.json();



              if (data && (!data.updateAvailable || compareVersions(data.currentVersion, availableUpdateInfo.remoteVersion) >= 0)) {



                diskUpdated = true;



                freshVer = data.currentVersion;



                break;



              }



            }



          } catch (_) {}



        }







        if (diskUpdated) {



          // Files on disk are already upgraded! Clear red status immediately without opening modal



          availableUpdateInfo = null;



          capsuleBtn.classList.remove('rtl-update-available');



          if (versionText) versionText.textContent = (window.__ANTIGRAVITY_CONFIG__?.uiLang === 'fa') ? 'به‌روز است ✔' : 'Up to date ✔';



          const iconWrap = $('p-capsule-icon-wrap');



          if (iconWrap) iconWrap.innerHTML = '<svg class="rtl-capsule-icon" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>';



          setTimeout(() => {



            if (versionText) versionText.textContent = 'v' + (freshVer || clientCurrentVer);



          }, 2000);



          return;



        }







        triggerUpdateFlow();



      } else {



        checkUpdateStatus(false);



      }



    });



  }







  // Auto-check on popup initialization (startup check)



  setTimeout(() => {



    checkUpdateStatus(true);



  }, 1000);







  window.__ANTIGRAVITY_SHOW_UPDATE_MODAL__ = showUpdateModal;



  window.__ANTIGRAVITY_SYNC_CONFIG__ = (cfg) => {
    currentConfig = cfg;
    if (Date.now() - (window.__AGY_LAST_USER_INPUT_AT__ || 0) > 1500) {
      populateUI(cfg);
    }
    applyConfigDirectly(cfg);
  };



})();



`;



}



