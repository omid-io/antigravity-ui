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



  const POPUP_ENGINE_VERSION = "${currentVersion}";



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







  // 0. Direct in-memory styling engine (0ms latency, zero network dependency)



  function applyConfigDirectly(c) {



    if (!c) return;



    window.__ANTIGRAVITY_CONFIG__ = c;



    try { localStorage.setItem('__antigravity_ui_config__', JSON.stringify(c)); } catch (_) {}







    const isRTL = c.isRTL !== false;



    const forceRTL = Boolean(c.forceRTL);



    const lh = c.lh || '1.6';



    const fs = c.fs || '16';



    const faFont = c.faFont ? c.faFont.trim() : '';



    const enFont = c.enFont ? c.enFont.trim() : '';



    const codeFont = c.codeFont ? c.codeFont.trim() : '';



    const userMsgEnabled = c.userMsgEnabled !== false;



    const inputBoxEnabled = Boolean(c.inputBoxEnabled);







    const userMsgDark = {



      bg: '#1e2433',



      text: '#f1f5f9',



      border: '#384c6e',



      borderWidth: '1.5',



      shadow: 'soft',



      ...(c.userMsgDark || {})



    };







    const userMsgLight = {



      bg: '#f0f4ff',



      text: '#0f172a',



      border: '#cbd5e1',



      borderWidth: '1.5',



      shadow: 'soft',



      ...(c.userMsgLight || {})



    };







    // Strict Unicode-range virtual font definitions



    // Ensures Persian font ONLY matches Persian/Arabic chars, English font handles Latin chars,



    // and Code font strictly handles monospace blocks.



    const ARABIC_UNICODE_RANGE = 'U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF';



    const LATIN_UNICODE_RANGE = 'U+0000-05FF, U+2000-206F, U+2070-209F, U+20A0-20CF, U+2100-214F, U+2200-22FF, U+FB00-FB4F';







    let extraFontRules = '';







    // 1. Virtual Persian Font: Strictly scoped to Arabic/Persian Unicode Range



    const targetFaName = faFont || 'Vazirmatn';



    const targetFaB64 = BUNDLED_FONTS[targetFaName] || BUNDLED_FONTS['Vazirmatn'] || FONT_BASE64;



    if (targetFaB64) {



      extraFontRules += \`



        @font-face {



          font-family: 'AppPersianFont';



          src: url('data:font/woff2;base64,\${targetFaB64}') format('woff2');



          font-weight: 100 900;



          font-display: swap;



          unicode-range: \${ARABIC_UNICODE_RANGE};



        }



      \`;



    }







    // 2. Virtual English Font: Dedicated to Latin characters



    if (enFont && BUNDLED_FONTS[enFont]) {



      extraFontRules += \`



        @font-face {



          font-family: 'AppEnglishFont';



          src: url('data:font/woff2;base64,\${BUNDLED_FONTS[enFont]}') format('woff2');



          font-weight: 100 900;



          font-display: swap;



          unicode-range: \${LATIN_UNICODE_RANGE};



        }



      \`;



    }







    // 3. Virtual Code Monospace Font



    if (codeFont && BUNDLED_FONTS[codeFont]) {



      extraFontRules += \`



        @font-face {



          font-family: 'AppCodeFont';



          src: url('data:font/woff2;base64,\${BUNDLED_FONTS[codeFont]}') format('woff2');



          font-weight: 100 900;



          font-display: swap;



        }



      \`;



    }







    const appFontStack = enFont && BUNDLED_FONTS[enFont] 



      ? "'AppPersianFont', 'AppEnglishFont', ui-sans-serif, system-ui, sans-serif"



      : (enFont 



          ? \`'AppPersianFont', '\${enFont}', ui-sans-serif, system-ui, sans-serif\` 



          : "'AppPersianFont', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif");







    const appCodeStack = codeFont && BUNDLED_FONTS[codeFont]



      ? "'AppCodeFont', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"



      : (codeFont



          ? \`'\${codeFont}', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace\`



          : "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Courier New', monospace");







    const forceRtlCSS = forceRTL ? \`



      .prose > *:not(pre):not(code), 



      [data-testid="chat-message"] > *:not(pre):not(code), 



      .markdown-body > *:not(pre):not(code), 



      .leading-relaxed > *:not(pre):not(code),



      [data-testid="planner-response-text"] > *:not(pre):not(code),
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



      label[htmlFor*="__write_in__"],



      label[htmlFor*="__write_in__"] * {



        direction: rtl !important;



        text-align: right !important;



        unicode-bidi: isolate !important;



      }



    \` : '';







    function getShadow(type, borderCol, mode) {



      if (type === 'none') return mode === 'light' ? '0 1px 3px rgba(0, 0, 0, 0.05)' : '0 1px 4px rgba(0, 0, 0, 0.3)';



      if (mode === 'light') {



        switch (type) {



          case 'soft':



            return '0 12px 28px -4px rgba(37, 99, 235, 0.16), 0 4px 12px -2px rgba(15, 23, 42, 0.08), inset 0 1.5px 0 rgba(255, 255, 255, 0.9), inset 0 -1.5px 0 rgba(148, 175, 214, 0.25)';



          case '3d':



          case 'medium':



            return '0 6px 0 #94a3b8, 0 14px 28px -2px rgba(15, 23, 42, 0.2), inset 0 2px 0 #ffffff';



          case 'glow':



            return '0 0 0 1.5px ' + borderCol + ', 0 0 20px 2px ' + borderCol + '66, 0 2px 6px ' + borderCol + '40';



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



            return '0 0 0 1.5px ' + borderCol + ', 0 0 25px 4px ' + borderCol + '88, 0 0 50px 10px ' + borderCol + '44';



          case 'clay':



            return '0 20px 40px -6px rgba(0, 0, 0, 0.75), 0 8px 16px -2px rgba(0, 0, 0, 0.6), inset 2.5px 2.5px 5px rgba(255, 255, 255, 0.22), inset -3.5px -3.5px 8px rgba(0, 0, 0, 0.75)';



          default:



            return 'none';



        }



      }



    }







    const isLightClay = userMsgLight.shadow === 'clay';



    const isDarkClay = userMsgDark.shadow === 'clay';



    const isLightSoft = userMsgLight.shadow === 'soft';



    const isDarkSoft = userMsgDark.shadow === 'soft';



    const isLight3D = userMsgLight.shadow === '3d';



    const isDark3D = userMsgDark.shadow === '3d';



    const isLightGlow = userMsgLight.shadow === 'glow';



    const isDarkGlow = userMsgDark.shadow === 'glow';







    const lightPresetName = (userMsgLight.preset || userMsgLight.shadow || 'none').toLowerCase();



    const darkPresetName = (userMsgDark.preset || userMsgDark.shadow || 'none').toLowerCase();



    const lightComponentVars = generatePresetComponentVars(lightPresetName, false);



    const darkComponentVars = generatePresetComponentVars(darkPresetName, true);







    const lightBg = isLightClay ? 'linear-gradient(145deg, #f0f6ff 0%, #e2ecfa 100%)' :



                    (isLightSoft ? 'linear-gradient(135deg, #eaf1fb 0%, #dfeaf8 100%)' :



                    (isLight3D ? 'linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%)' :



                    (isLightGlow ? '#ffffff' : userMsgLight.bg)));







    const lightText = isLightClay ? '#0f172a' : (isLightSoft ? '#243a59' : (isLight3D ? '#0f172a' : userMsgLight.text));







    const lightBorder = isLightClay ? 'rgba(255, 255, 255, 0.95)' :



                        (isLightSoft ? '#c2d5ed' :



                        (isLight3D ? '#94a3b8' :



                        (isLightGlow ? 'rgba(56, 189, 248, 0.8)' : userMsgLight.border)));







    const lightBorderWidth = (isLightClay || isLight3D || isLightGlow) ? '1.5' : (userMsgLight.borderWidth || '1');



    const lightBorderRadius = (userMsgLight && userMsgLight.borderRadius) || '14';







    const darkBg = isDarkClay ? 'linear-gradient(145deg, #1e2638 0%, #141b29 100%)' :



                 (isDarkSoft ? 'linear-gradient(112deg, rgba(30, 41, 59, 0.95) 0%, rgba(23, 32, 48, 0.93) 50%, rgba(15, 23, 42, 0.92) 100%)' :



                 (isDark3D ? 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)' :



                 (isDarkGlow ? '#0b101b' : userMsgDark.bg)));







    const darkText = isDarkClay ? '#f8fafc' : (isDarkSoft ? '#e2e8f0' : (isDark3D ? '#f8fafc' : userMsgDark.text));







    const darkBorder = isDarkClay ? 'rgba(147, 197, 253, 0.24)' :



                     (isDarkSoft ? 'rgba(255, 255, 255, 0.16)' :



                     (isDark3D ? '#334155' :



                     (isDarkGlow ? 'rgba(56, 189, 248, 0.8)' : userMsgDark.border)));







    const darkBorderWidth = (isDarkClay || isDark3D || isDarkGlow) ? '1.5' : (userMsgDark.borderWidth || '1');



    const darkBorderRadius = (userMsgDark && userMsgDark.borderRadius) || '14';







    const darkShadow = getShadow(userMsgDark.shadow, userMsgDark.border, 'dark');



    const lightShadow = getShadow(userMsgLight.shadow, userMsgLight.border, 'light');







    const userMsgCSS = userMsgEnabled ? \`



      :root, body, body.light, body.theme-light {



        --user-msg-bg: \${lightBg};



        --user-msg-text: \${lightText};



        --user-msg-border-color: \${lightBorder};



        --user-msg-border-width: \${lightBorderWidth}px;



        --user-msg-shadow: \${lightShadow};



      }



      body.dark, body.theme-dark, body.dark-theme, body.vscode-dark, :root.dark, .dark {



        --user-msg-bg: \${darkBg};



        --user-msg-text: \${darkText};



        --user-msg-border-color: \${darkBorder};



        --user-msg-border-width: \${darkBorderWidth}px;



        --user-msg-shadow: \${darkShadow};



      }



      [data-testid="user-input-step"] {



        position: relative !important;



        z-index: 10 !important;



        padding-bottom: 8px !important;



        margin-bottom: 4px !important;



      }



      div.sticky:has([data-testid="user-input-step"]) {



        overflow: visible !important;



      }



      [data-testid="user-input-step"] [data-testid="lifted-context-menu-trigger"],



      [data-testid="user-input-step"] .bg-card-border {



        background: transparent !important;



        padding: 0 !important;



        border: none !important;



        box-shadow: none !important;



        border-radius: var(--user-msg-border-radius, 14px) !important;



        overflow: visible !important;



        transition: all 0.2s ease !important;



      }















      [data-testid="user-input-step"] [data-testid="lifted-context-menu-trigger"] > div,



      [data-testid="user-input-step"] .bg-card:not(.user-input-buttons-container),



      [data-testid="user-input-step"] > .w-full > div > .bg-card {



        background: var(--user-msg-bg) !important;



        border: var(--user-msg-border-width) solid var(--user-msg-border-color) !important;



        box-shadow: var(--user-msg-shadow) !important;



        color: var(--user-msg-text) !important;



        border-radius: var(--user-msg-border-radius, 14px) !important;



        position: relative !important;



        z-index: 2 !important;



        transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.22s ease, filter 0.2s ease !important;



      }



      [data-testid="user-input-step"] [data-testid="lifted-context-menu-trigger"]:hover > div,



      [data-testid="user-input-step"] .bg-card:not(.user-input-buttons-container):hover,



      [data-testid="user-input-step"] > .w-full > div > .bg-card:hover {



        transform: translateY(-2.5px) !important;



        filter: brightness(1.025);



      }



      [data-testid="user-input-step"] [data-testid="lifted-context-menu-trigger"]:active > div,



      [data-testid="user-input-step"] .bg-card:not(.user-input-buttons-container):active,



      [data-testid="user-input-step"] > .w-full > div > .bg-card:active {



        transform: scale(0.985) !important;



      }



      [data-testid="user-input-step"] [data-testid="lifted-context-menu-trigger"] .whitespace-pre-wrap,



      [data-testid="user-input-step"] .whitespace-pre-wrap,



      [data-testid="user-input-step"] [data-quotable="true"],



      [data-testid="user-input-step"] p,



      [data-testid="user-input-step"] span:not(.text-muted-foreground) {



        color: var(--user-msg-text) !important;



      }







      /* Harmonized Action Toolbar */



      [data-testid="user-input-step"] .user-input-buttons-container {



        background: var(--user-msg-bg) !important;



        border: 1px solid var(--user-msg-border-color) !important;



        box-shadow: 0 0 16px 6px rgba(0, 0, 0, 0.25) !important;



      }



      [data-testid="user-input-step"] .user-input-buttons-container button {



        color: var(--user-msg-text) !important;



        opacity: 0.75 !important;



        transition: all 0.15s ease !important;



        border-radius: 9999px !important;



      }



      [data-testid="user-input-step"] .user-input-buttons-container button:hover {



        opacity: 1 !important;



        background-color: rgba(255, 255, 255, 0.15) !important;



      }



    \` : '';







    const inputBoxCSS = inputBoxEnabled ? \`



      :root, body, body.light, body.theme-light {



        --input-box-bg: \${isLightClay ? 'linear-gradient(145deg, #f0f6ff 0%, #e2ecfa 100%)' : 'transparent'};



        --input-box-border-color: \${lightBorder};



        --input-box-border-width: \${lightBorderWidth}px;



        --input-box-shadow: \${lightShadow};



      }



      body.dark, body.theme-dark, body.dark-theme, body.vscode-dark, :root.dark, .dark {



        --input-box-bg: \${isDarkClay ? 'linear-gradient(145deg, #1e2638 0%, #141b29 100%)' : 'transparent'};



        --input-box-border-color: \${darkBorder};



        --input-box-border-width: \${darkBorderWidth}px;



        --input-box-shadow: \${darkShadow};



      }



      [id="antigravity.agentSidePanelInputBox"], [id*="agentSidePanelInputBox"] {



        border: var(--input-box-border-width) solid var(--input-box-border-color) !important;



        box-shadow: var(--input-box-shadow) !important;



        background: var(--input-box-bg) !important;



        transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1) !important;



      }



      \${(isLightClay || isDarkClay) ? \`



      [id="antigravity.agentSidePanelInputBox"] > div.bg-card:not([role="listbox"]):not(.bottom-full),



      [id="antigravity.agentSidePanelInputBox"] .surface-composer-card,



      [id*="agentSidePanelInputBox"] > div.bg-card:not([role="listbox"]):not(.bottom-full),



      [id*="agentSidePanelInputBox"] .surface-composer-card {



        background: transparent !important;



      }



      [id="antigravity.agentSidePanelInputBox"]:hover, 



      [id*="agentSidePanelInputBox"]:hover {



        filter: brightness(1.02);



        transform: translateY(-1.5px);



      }



      \` : ''}



      [id*="agentSidePanelInputBox"] [role="listbox"],



      [id*="agentSidePanelInputBox"] div.bottom-full,



      [id*="agentSidePanelInputBox"] div[role="listbox"] {



        background-color: var(--card) !important;



        backdrop-filter: blur(20px) !important;



        -webkit-backdrop-filter: blur(20px) !important;



        opacity: 1 !important;



      }



    \` : '';







    const legacyGFonts = document.getElementById('antigravity-gfonts-link');



    if (legacyGFonts) legacyGFonts.remove();







    let uiStyle = document.getElementById('antigravity-ui-style');



    if (!uiStyle) {



      uiStyle = document.createElement('style');



      uiStyle.id = 'antigravity-ui-style';



      document.head.appendChild(uiStyle);



    }







    uiStyle.textContent = \`



      \${extraFontRules}







      /* Antigravity Logo & Sidebar Top Actions Harmonious Spacing */



      div.flex.items-center:has(> button[data-testid="app-icon-new-conversation-button"]) {



        padding-left: 4px !important;



        gap: 8px !important;



      }



      button[data-testid="app-icon-new-conversation-button"] {



        padding: 0 2px !important;



        margin-right: 4px !important;



        flex-shrink: 0 !important;



      }







      /* Compact Sidebar Resizer Support */



      div:has(> div > [role="navigation"][aria-label="Sidebar"]),



      div:has(> [role="navigation"][aria-label="Sidebar"]) {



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



        font-family: \${appFontStack} !important;



        -webkit-font-smoothing: antialiased !important;



        -moz-osx-font-smoothing: grayscale !important;



        text-rendering: optimizeLegibility !important;



      }



      .prose, .prose p, .prose li, [data-testid="chat-message"], [data-testid="chat-message"] p,



      .markdown-body, .markdown-body p, .leading-relaxed, .leading-relaxed p,



      [data-testid="user-input-step"], [contenteditable="true"], [data-lexical-text="true"] {



        font-size: \${fs}px !important;



      }



      .leading-relaxed, .prose p, .prose li, [data-testid="chat-message"] p,



      [data-testid="user-input-step"], [contenteditable="true"] {



        line-height: \${lh} !important;



      }







      /* Plaintext Direction Isolation */



      p, h1, h2, h3, h4, h5, h6, ul, ol, .prose > *, [data-testid="chat-message"] > * {



        unicode-bidi: plaintext;



        text-align: start;



      }



      \${forceRtlCSS}



/* Multi-Choice Questions (ask_question) BiDi & RTL Support */



      [data-testid="ask-question-header-text"],



      [data-testid="ask-question-header-text"] p,



      [data-testid="ask-question-header-text"] span,



      [data-testid="ask-question-option"] > span,



      [data-testid="ask-question-option-hover-card"],



      [data-testid="ask-question-writein"],



      label[htmlFor*="__write_in__"] span {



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







      label[htmlFor*="__write_in__"][dir="rtl"],



      label[htmlFor*="__write_in__"]:dir(rtl),



      [dir="rtl"] label[htmlFor*="__write_in__"] {



        direction: rtl !important;



        text-align: right !important;



      }







      /* RTL List Indent */



      ul:not(#_)[dir="rtl"], ol:not(#_)[dir="rtl"], [dir="rtl"] ul:not(#_), [dir="rtl"] ol:not(#_) {



        padding-left: 0 !important;



        padding-right: 1.25rem !important;



      }







      /* Monospace Code Isolation - Dedicated Font & Direction Guard */



      pre, code, pre *, code *,



      .prose pre, .prose code, .prose pre *, .prose code *,



      [data-testid="chat-message"] pre, [data-testid="chat-message"] code,



      [data-testid="chat-message"] pre *, [data-testid="chat-message"] code *,



      .markdown-body pre, .markdown-body code,



      .markdown-body pre *, .markdown-body code *,



      .monaco-editor, .monaco-editor * {



        unicode-bidi: isolate !important;



        direction: ltr !important;



        text-align: left !important;



        font-family: \${appCodeStack} !important;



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







      /* Pure CSS Compact Sidebar Architecture (Down to 160px when switch is active) */

      \${c.compactSidebar !== false ? \`

        :root {

          --compact-sidebar-width: \${(parseInt(c.sidebarWidth, 10) >= 160 && parseInt(c.sidebarWidth, 10) <= 450) ? parseInt(c.sidebarWidth, 10) : 160}px;

        }

        body:has([aria-label*="Sidebar"][aria-expanded="true"]) [style*="--sidebar-width"] {

          --sidebar-width: var(--compact-sidebar-width, 160px) !important;

        }

        body:has([aria-label*="Sidebar"][aria-expanded="true"]) div.flex:has([role="navigation"][aria-label="Sidebar"]) {

          width: var(--compact-sidebar-width, 160px) !important;

          min-width: 160px !important;

          max-width: 450px !important;

        }

        div.flex:has([role="navigation"][aria-label="Sidebar"]) > div {

          width: 100% !important;

          min-width: 0 !important;

          max-width: none !important;

          left: 0 !important;

          right: auto !important;

        }

        div.flex:has([role="navigation"][aria-label="Sidebar"]) .contents {

          width: 100% !important;

        }

      \` : \`

        :root, body, .agy-shell {

          --compact-sidebar-width: \${(parseInt(c.sidebarWidth, 10) >= 160 && parseInt(c.sidebarWidth, 10) <= 450) ? parseInt(c.sidebarWidth, 10) : 256}px;

        }

      \`}



      /* Responsive Fluid Top Toolbar & Icons - Tied to Sidebar Architecture (Only when expanded) */

      body:has([role="navigation"][aria-label="Sidebar"]) div.absolute.left-0.top-0:has(button[aria-label*="Sidebar"][aria-expanded="true"]),

      body:has([role="navigation"][aria-label="Sidebar"]) div.absolute.left-0.top-0:has(button[data-testid="sidebar-toggle"][aria-expanded="true"]) {

        top: \${c.floatingSidebar !== false ? '10px' : '0px'} !important;

        left: \${c.floatingSidebar !== false ? '10px' : '0px'} !important;

        padding-left: 6px !important;

        padding-top: 4px !important;

        padding-right: 6px !important;

        box-sizing: border-box !important;

        z-index: 35 !important;

        transition: width 500ms var(--ease-expo-out), max-width 500ms var(--ease-expo-out) !important;

      }



        /* Toolbar direct container */



        div.absolute.left-0.top-0:has(button[aria-label*="Sidebar"][aria-expanded="true"]) > div,



        div.absolute.left-0.top-0:has(button[data-testid="sidebar-toggle"][aria-expanded="true"]) > div {



          display: flex !important;



          align-items: center !important;



          width: 100% !important;



          padding: 0 !important;



          gap: 6px !important;



        }







        /* Antigravity Logo - Standard native size, zero shrinking */



        button[data-testid="app-icon-new-conversation-button"] {



          padding: 0 !important;



          margin: 0 !important;



          width: 24px !important;



          height: 28px !important;



          flex-shrink: 0 !important;



          display: flex !important;



          align-items: center !important;



          justify-content: center !important;



        }



        button[data-testid="app-icon-new-conversation-button"] svg {



          width: 24px !important;



          height: 24px !important;



          fill: currentColor !important;



        }



        .theme-dark button[data-testid="app-icon-new-conversation-button"] svg,



        .dark button[data-testid="app-icon-new-conversation-button"] svg {



          fill: #f8fafc !important;



        }







        /* Action Buttons Container (Toggle, Back/Forward, Search) */



        div.absolute.left-0.top-0:has(button[aria-label*="Sidebar"][aria-expanded="true"]) > div > div.flex.items-center,



        div.absolute.left-0.top-0:has(button[data-testid="sidebar-toggle"][aria-expanded="true"]) > div > div.flex.items-center {



          display: flex !important;



          align-items: center !important;



          flex: 1 !important;



          min-width: 0 !important;



          gap: clamp(1px, calc((var(--sidebar-width, 256px) - 160px) / 12), 6px) !important;



          justify-content: flex-start !important;



        }







        /* Back / Forward inner pair */



        div.absolute.left-0.top-0:has(button[aria-label*="Sidebar"][aria-expanded="true"]) div.flex.items-center.gap-1,



        div.absolute.left-0.top-0:has(button[data-testid="sidebar-toggle"][aria-expanded="true"]) div.flex.items-center.gap-1 {



          display: flex !important;



          align-items: center !important;



          gap: clamp(1px, calc((var(--sidebar-width, 256px) - 160px) / 20), 4px) !important;



        }







        /* Search icon */



        div.absolute.left-0.top-0:has(button[aria-label*="Sidebar"][aria-expanded="true"]) button[data-testid="sidebar-search-button"],



        div.absolute.left-0.top-0:has(button[data-testid="sidebar-toggle"][aria-expanded="true"]) button[data-testid="sidebar-search-button"] {



          flex-shrink: 0 !important;



          margin-left: auto !important;



        }







        /* Action Buttons - Standard native size, zero shrinking */



        div.absolute.left-0.top-0:has(button[aria-label*="Sidebar"][aria-expanded="true"]) button:not([data-testid="app-icon-new-conversation-button"]),



        div.absolute.left-0.top-0:has(button[data-testid="sidebar-toggle"][aria-expanded="true"]) button:not([data-testid="app-icon-new-conversation-button"]) {



          width: 26px !important;



          height: 26px !important;



          flex-shrink: 0 !important;



          padding: 0 !important;



        }



        div.absolute.left-0.top-0:has(button[aria-label*="Sidebar"][aria-expanded="true"]) button:not([data-testid="app-icon-new-conversation-button"]) svg,



        div.absolute.left-0.top-0:has(button[data-testid="sidebar-toggle"][aria-expanded="true"]) button:not([data-testid="app-icon-new-conversation-button"]) svg {



          width: 18px !important;



          height: 18px !important;



        }







      \${userMsgCSS}



      \${inputBoxCSS}







      /* ========================================================



         PRESET-ADAPTIVE CHAT COMPONENTS & SYSTEM ARCHITECTURE



         ======================================================== */



      :root, body, body.light, body.theme-light {



        \${lightComponentVars}



      }



      body.dark, body.theme-dark, body.dark-theme, body.vscode-dark, :root.dark, .dark {



        \${darkComponentVars}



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



        backdrop-filter: var(--backdrop-blur, none) !important;



        -webkit-backdrop-filter: var(--backdrop-blur, none) !important;



      }



      pre > div.rounded-xl.bg-muted.border:hover,



      pre > div[node].rounded-xl:hover {



        border-color: var(--code-card-border-hover) !important;



      }



      pre > div.rounded-xl > div:first-child {



        min-height: 34px !important;



        background: var(--code-header-bg) !important;



        border-bottom: 1px solid var(--code-header-border) !important;



        padding: 4px 12px !important;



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



        padding: 2px 8px !important;



        border-radius: 6px !important;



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
        font-family: \${appCodeStack} !important;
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



      div.md-table-scroll,



      div:has(> table),



      div[data-md-table] {



        border-radius: var(--table-radius, 12px) !important;



        border: 1px solid var(--table-border) !important;



        box-shadow: var(--table-shadow) !important;



        overflow: hidden !important;



        margin: 14px 0 !important;



        background: var(--table-bg) !important;



        backdrop-filter: var(--backdrop-blur, none) !important;



        -webkit-backdrop-filter: var(--backdrop-blur, none) !important;



      }



      table, table.min-w-full {



        width: 100% !important;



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



        padding: 10px 14px !important;



        border-bottom: 1px solid var(--table-th-border) !important;



        border-left: 1px solid rgba(226, 232, 240, 0.4) !important;



        white-space: nowrap !important;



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



        border-left: 1px solid rgba(226, 232, 240, 0.3) !important;



        line-height: 1.5 !important;



      }



      table tbody tr:last-child td, div[data-md-table] tbody tr:last-child td {



        border-bottom: none !important;



      }



      table tbody td:last-child, div[data-md-table] tbody td:last-child {



        border-left: none !important;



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







      /* Menu Dropdown Elevation (Prevents icons from overlaying open menus) */



      [data-radix-popper-content-wrapper],



      [role="menu"],



      div[data-state="open"]:has([role="menuitem"]),



      div[data-testid="menu-bar-item-dropdown"],



      div:has(> [role="menu"]) {



        z-index: 99999 !important;



      }







      /* Chat Input Hover Stability (Zero Jump / Wobble) */



      [id="antigravity.agentSidePanelInputBox"]:hover, 



      [id*="agentSidePanelInputBox"]:hover {



        transform: none !important;



        filter: none !important;



      }







      /* --- 6. TOP WINDOW TITLEBAR --- */



      div.shrink-0:has(> [data-testid="title-menu-bar"]),



      [data-testid="title-menu-bar"] {



        position: relative !important;



        z-index: 40 !important;



        background: var(--titlebar-bg) !important;



        border-bottom: 1px solid var(--titlebar-border) !important;



        box-shadow: var(--titlebar-shadow) !important;



        transition: background-color 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease !important;



      }



      [data-testid="title-menu-bar"] button {



        border-radius: 6px !important;



        font-size: 12px !important;



        padding: 3px 8px !important;



        transition: all 0.15s ease !important;



      }



      [data-testid="title-menu-bar"] button:hover {



        background: rgba(0, 0, 0, 0.05) !important;



        color: #0f172a !important;



      }



      .theme-dark [data-testid="title-menu-bar"] button:hover {



        background: rgba(255, 255, 255, 0.08) !important;



        color: #f8fafc !important;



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



      







      /* --- 9. FLOATING ISLAND SIDEBAR & INNER COMPONENTS ARCHITECTURE --- */



      \${c.floatingSidebar !== false ? \`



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







        body:has([aria-label*="Sidebar"][aria-expanded="true"]) div.flex:has([role="navigation"][aria-label="Sidebar"]),



        body:has([aria-label*="Sidebar"][aria-expanded="true"]) div.flex:has([role="navigation"][aria-label="Sidebar"]) > div {



          overflow: visible !important;



        }



        div.flex:has([role="navigation"][aria-label="Sidebar"]) {



          position: relative !important;



          z-index: 30 !important;



          border-right: none !important;



          border: none !important;



        }



        div.flex:has([role="navigation"][aria-label="Sidebar"]) > div {



          position: relative !important;



        }



        /* Invisible Resizer Sash & Vertical Border Line flush with Floating Island edge */



        div.flex-shrink-0:has([data-testid="sidebar-sash"]),



        div[class*="bg-border"]:has([data-testid="sidebar-sash"]),



        div.bg-border:has([data-testid="sidebar-sash"]),



        div.relative.flex:has([role="navigation"][aria-label="Sidebar"]) > div.bg-border,



        [data-testid="sidebar-sash"],



        [data-testid="sidebar-sash"] * {



          background-color: transparent !important;



          background: transparent !important;



          border-color: transparent !important;



          border: none !important;



          box-shadow: none !important;



        }



        [role="navigation"][aria-label="Sidebar"] {



          margin: 10px 0 10px 10px !important;



          height: calc(100% - 20px) !important;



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







        /* Active / Current Conversation Item: Natural Default Foreground Text with Medium 550 Weight */



        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"][data-selected="true"],



        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"].bg-sidebar-secondary,



        [role="navigation"][aria-label="Sidebar"] .bg-sidebar-secondary,



        [role="navigation"][aria-label="Sidebar"] a[aria-current="page"],



        [role="navigation"][aria-label="Sidebar"] [data-active="true"],



        [role="navigation"][aria-label="Sidebar"] div[data-selected="true"] {



          background: color-mix(in srgb, var(--primary) 7%, transparent) !important;



          border: 1px solid color-mix(in srgb, var(--primary) 16%, transparent) !important;



          border-radius: 8px !important;



          box-shadow: 0 1px 2px color-mix(in srgb, var(--primary) 8%, transparent) !important;



        }



        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"][data-selected="true"] span,



        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"].bg-sidebar-secondary span,



        [role="navigation"][aria-label="Sidebar"] .bg-sidebar-secondary span,



        [role="navigation"][aria-label="Sidebar"] a[aria-current="page"] span,



        [role="navigation"][aria-label="Sidebar"] [data-active="true"] span {



          color: var(--foreground) !important;



          font-weight: 550 !important;



        }



        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"].bg-sidebar-secondary div.absolute.-right-1,



        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"].bg-sidebar-secondary div[class*="absolute"][class*="-right-"] {



          background: color-mix(in srgb, var(--primary) 12%, #ffffff) !important;



        }



        .theme-dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"].bg-sidebar-secondary div.absolute.-right-1,



        .dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"].bg-sidebar-secondary div.absolute.-right-1 {



          background: color-mix(in srgb, var(--primary) 15%, #1e293b) !important;



        }



        /* Solid Harmonious Folder Action Box (Guaranteed visible pill background on hover) */
        [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div.absolute.right-1,
        [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div[class*="absolute"][class*="right-"],
        [role="navigation"][aria-label="Sidebar"] div:has(> button[aria-label*="Project options"]),
        [role="navigation"][aria-label="Sidebar"] div:has(> a[aria-label*="New Conversation in Project"]) {
          position: absolute !important;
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
          backdrop-filter: none !important;
          -webkit-backdrop-filter: none !important;
          display: flex !important;
          align-items: center !important;
          gap: 2px !important;
          z-index: 10 !important;
        }

        .theme-dark [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div.absolute.right-1,
        .theme-dark [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div[class*="absolute"][class*="right-"],
        .theme-dark [role="navigation"][aria-label="Sidebar"] div:has(> button[aria-label*="Project options"]),
        .theme-dark [role="navigation"][aria-label="Sidebar"] div:has(> a[aria-label*="New Conversation in Project"]),
        .dark [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div.absolute.right-1,
        .dark [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div[class*="absolute"][class*="right-"],
        .dark [role="navigation"][aria-label="Sidebar"] div:has(> button[aria-label*="Project options"]),
        .dark [role="navigation"][aria-label="Sidebar"] div:has(> a[aria-label*="New Conversation in Project"]) {
          background: #1e3a5f !important;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3) !important;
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
      .theme-dark [role="navigation"][aria-label="Sidebar"] .agy-row-actions,
      .theme-dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] .agy-row-actions,
      .theme-dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div.absolute.-right-1,
      .theme-dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div[class*="absolute"][class*="-right-"],
      .dark [role="navigation"][aria-label="Sidebar"] .agy-row-actions,
      .dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] .agy-row-actions,
      .dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div.absolute.-right-1,
      .dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div[class*="absolute"][class*="-right-"] {
        background: linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--primary) 14%, #18181b) 25%, color-mix(in srgb, var(--primary) 14%, #18181b) 100%) !important;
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

      /* Chat Rows Styling, Left-Aligned LTR, Hover & Compact Clickable Area */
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



        /* Solid Harmonious Chat Action Box (Flush with right edge, covering timestamp cleanly) */



        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div.absolute.-right-1,



        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div[class*="absolute"][class*="-right-"] {



          position: absolute !important;



          top: 50% !important;



          bottom: auto !important;



          transform: translateY(-50%) !important;



          right: 0 !important;



          height: 26px !important;



          padding: 0 4px !important;



          background: #eaf1fb !important;



          border-radius: 6px 0 0 6px !important;



          border: none !important;



          box-shadow: none !important;



          backdrop-filter: none !important;



          -webkit-backdrop-filter: none !important;



          display: flex !important;



          align-items: center !important;



          gap: 1px !important;



          z-index: 10 !important;



        }



        .theme-dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div.absolute.-right-1,



        .theme-dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div[class*="absolute"][class*="-right-"],



        .dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] div.absolute.-right-1 {



          background: #1c273a !important;



        }



        /* Active Chat Row Action Box */



        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"].bg-sidebar-secondary div.absolute.-right-1,



        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"].bg-sidebar-secondary div[class*="absolute"][class*="-right-"] {



          background: var(--sb-item-active-bg, #e0ecfd) !important;



        }



        .theme-dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"].bg-sidebar-secondary div.absolute.-right-1,



        .dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"].bg-sidebar-secondary div.absolute.-right-1 {



          background: var(--sb-item-active-bg, #1e293b) !important;



        }



        /* Action Buttons inside both Chat and Folder Action Boxes */



        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] button,



        [role="navigation"][aria-label="Sidebar"] div.group\/header > div.absolute.right-1 button,



        [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div.absolute.right-1 button,



        [role="navigation"][aria-label="Sidebar"] div.group\/header > div.absolute.right-1 a,



        [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div.absolute.right-1 a {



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



        [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] button:hover,



        [role="navigation"][aria-label="Sidebar"] div.group\/header > div.absolute.right-1 button:hover,



        [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div.absolute.right-1 button:hover,



        [role="navigation"][aria-label="Sidebar"] div.group\/header > div.absolute.right-1 a:hover,



        [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div.absolute.right-1 a:hover {



          background: rgba(59, 130, 246, 0.14) !important;



          color: #2563eb !important;



        }



        .theme-dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] button:hover,



        .dark [role="navigation"][aria-label="Sidebar"] [data-testid="conversation-row-sidebar"] button:hover,



        .theme-dark [role="navigation"][aria-label="Sidebar"] div.group\/header > div.absolute.right-1 button:hover,



        .dark [role="navigation"][aria-label="Sidebar"] div.group\/header > div.absolute.right-1 button:hover,



        .theme-dark [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div.absolute.right-1 button:hover,



        .dark [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div.absolute.right-1 button:hover,



        .theme-dark [role="navigation"][aria-label="Sidebar"] div.group\/header > div.absolute.right-1 a:hover,



        .dark [role="navigation"][aria-label="Sidebar"] div.group\/header > div.absolute.right-1 a:hover,



        .theme-dark [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div.absolute.right-1 a:hover,



        .dark [role="navigation"][aria-label="Sidebar"] div[class*="group/header"] > div.absolute.right-1 a:hover {



          background: rgba(59, 130, 246, 0.25) !important;



          color: #60a5fa !important;



        }



        #antigravity-ui-sidebar-btn {



          border-radius: 10px !important;



          background: var(--sb-footer-bg, rgba(255, 255, 255, 0.65)) !important;



          border: none !important;



          -webkit-backdrop-filter: blur(8px) !important;



          transition: all 0.15s ease !important;



        }



        #antigravity-ui-sidebar-btn:hover {



          transform: translateY(-0.5px) !important;



          border: none !important;



        }



      \` : \`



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



        div.bg-border:has([data-testid="sidebar-sash"]),



        div[class*="bg-border"]:has([data-testid="sidebar-sash"]),



        [data-testid="sidebar-sash"] {



          background: rgba(0, 0, 0, 0.12) !important;



          border: none !important;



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



        .theme-dark div.bg-border:has([data-testid="sidebar-sash"]),



        .theme-dark div[class*="bg-border"]:has([data-testid="sidebar-sash"]),



        .dark div.bg-border:has([data-testid="sidebar-sash"]),



        .dark div[class*="bg-border"]:has([data-testid="sidebar-sash"]),



        .theme-dark [data-testid="sidebar-sash"],



        .dark [data-testid="sidebar-sash"] {



          background: rgba(255, 255, 255, 0.1) !important;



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



      \`}



.theme-dark div.group.flex.w-full.min-w-0.items-center.min-h-8.py-1.px-2.select-none.cursor-pointer.rounded-lg {



        background: rgba(255, 255, 255, 0.03) !important;



        border-color: rgba(255, 255, 255, 0.06) !important;



      }



      .theme-dark div.group.flex.w-full.min-w-0.items-center.min-h-8.py-1.px-2.select-none.cursor-pointer.rounded-lg:hover {



        background: rgba(255, 255, 255, 0.06) !important;



        border-color: rgba(255, 255, 255, 0.12) !important;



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



      /* Input Box Right-Aligned RTL Caret & Default Typing Start */



      \${(c.isRTL !== false || c.forceRTL) ? \`



        div.cursor-text[contenteditable="true"],



        [data-lexical-editor="true"],



        [id*="agentSidePanelInputBox"] textarea,



        [id*="agentSidePanelInputBox"] [contenteditable="true"],



        [id*="agentSidePanelInputBox"] div.cursor-text {



          direction: rtl !important;



          text-align: right !important;



          unicode-bidi: plaintext !important;



        }



      \` : ''}



    \`;







    /* Pure CSS Compact Sidebar Synchronization */



    syncSidebarWidth(c);







    /* Instant BiDi Scan for Multiple-Choice Questions */



    scanQuestionsRTL();







    /* Initialize Resizer Drag Support */



    initCompactResizer();







    /* Harmonize Electron Window Controls Overlay with Titlebar */



    function syncTitleBarOverlay() {



      try {



        if (window.electronNative && window.electronNative.setTitleBarOverlay) {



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



  }







  function triggerReactSidebarResize(targetWidth) {



    try {



      const resizer = document.querySelector('.cursor-col-resize');



      if (!resizer) return;



      const fiberKey = Object.keys(resizer).find(k => k.startsWith('__reactFiber'));



      let f = fiberKey ? resizer[fiberKey] : null;



      while (f) {



        if (f.memoizedProps?.minSidebarSize !== undefined) {



          const fn = f.memoizedProps.onSidebarResize;



          if (typeof fn === 'function') {



            fn(targetWidth);



            return;



          }



        }



        f = f.return;



      }



    } catch (_) {}



  }







  function syncSidebarWidth(c) {



    const cfg = c || currentConfig || window.__ANTIGRAVITY_CONFIG__ || {};



    const sb = document.querySelector('[role="navigation"][aria-label="Sidebar"]');



    const gp = sb ? (sb.closest('div.flex') || sb.parentElement?.parentElement) : null;



    const p = sb?.parentElement;



    const root = document.querySelector('[style*="--sidebar-width"]') || document.body;



    const tb = document.querySelector('div.absolute.left-0.top-0:has(button[data-testid="sidebar-search-button"])') || document.querySelector('div.absolute.left-0.top-0:has(button[data-testid="sidebar-toggle"])');







    if (cfg.compactSidebar === false) {



      localStorage.removeItem('sidebarWidth');



      document.documentElement.style.removeProperty('--compact-sidebar-width');



      document.documentElement.style.setProperty('--sidebar-width', '256px');



      if (gp) {



        gp.style.removeProperty('min-width');



        gp.style.removeProperty('max-width');



        gp.style.setProperty('width', 'clamp(256px, 256px, min(456px, 100%))');



        Array.from(gp.children).forEach(ch => {

          ch.style.removeProperty('min-width');

          ch.style.removeProperty('max-width');

          ch.style.removeProperty('left');

          ch.style.removeProperty('right');

        });



      }



      if (p) {



        p.style.setProperty('width', 'clamp(256px, 256px, min(456px, 100cqw))');



      }



      if (root) root.style.setProperty('--sidebar-width', '256px');



      if (tb) {



        tb.style.setProperty('width', 'calc(256px - 20px)', 'important');



        tb.style.setProperty('max-width', 'calc(256px - 20px)', 'important');



      }



      triggerReactSidebarResize(256);



    } else {



      const storedW = parseInt(localStorage.getItem('sidebarWidth'), 10);



      const targetW = (storedW && storedW >= 160 && storedW <= 450) ? storedW : 160;



      document.documentElement.style.setProperty('--compact-sidebar-width', targetW + 'px');



      document.documentElement.style.setProperty('--sidebar-width', targetW + 'px');



      if (gp) {



        gp.style.setProperty('width', targetW + 'px', 'important');



        gp.style.setProperty('min-width', '160px', 'important');



        gp.style.setProperty('max-width', '450px', 'important');



      }



      if (p) {



        p.style.setProperty('width', '100%', 'important');



      }



      if (tb) {



        tb.style.setProperty('width', 'calc(' + targetW + 'px - 20px)', 'important');



        tb.style.setProperty('max-width', 'calc(' + targetW + 'px - 20px)', 'important');



      }



    }



  }







  function syncSidebarWidthNow() {



    const toggleBtn = document.querySelector('button[data-testid="sidebar-toggle"]') || document.querySelector('button[aria-label*="Sidebar"]');



    const isExpanded = toggleBtn ? toggleBtn.getAttribute('aria-expanded') === 'true' : !!document.querySelector('[role="navigation"][aria-label="Sidebar"]');



    const tb = document.querySelector('div.absolute.left-0.top-0:has(button[data-testid="sidebar-search-button"])') || document.querySelector('div.absolute.left-0.top-0:has(button[data-testid="sidebar-toggle"])');







    if (!isExpanded) {



      if (tb) {



        tb.style.removeProperty('width');



        tb.style.removeProperty('max-width');



      }



      return;



    }







    const cfg = currentConfig || window.__ANTIGRAVITY_CONFIG__ || {};



    const sidebarNav = document.querySelector('[role="navigation"][aria-label="Sidebar"]');



    const p = sidebarNav?.parentElement;



    const gp = p?.parentElement;







    if (cfg.compactSidebar === false) {



      let w = gp ? gp.offsetWidth : 256;



      if (w < 256) {



        w = 256;



        if (gp) {



          gp.style.removeProperty('min-width');



          gp.style.removeProperty('max-width');



          gp.style.setProperty('width', 'clamp(256px, 256px, min(456px, 100%))');



        }



        if (p) {



          p.style.setProperty('width', 'clamp(256px, 256px, min(456px, 100cqw))');



        }



      }



      document.documentElement.style.setProperty('--sidebar-width', w + 'px');



      if (tb) {



        tb.style.setProperty('width', 'calc(' + w + 'px - 20px)', 'important');



        tb.style.setProperty('max-width', 'calc(' + w + 'px - 20px)', 'important');



      }



    } else {



      const storedW = parseInt(localStorage.getItem('sidebarWidth'), 10);



      const w = (storedW && storedW >= 160 && storedW <= 450) ? storedW : 160;



      document.documentElement.style.setProperty('--sidebar-width', w + 'px');



      document.documentElement.style.setProperty('--compact-sidebar-width', w + 'px');



      if (gp) {



        gp.style.setProperty('width', w + 'px', 'important');



        gp.style.setProperty('min-width', '160px', 'important');



        gp.style.setProperty('max-width', '450px', 'important');



      }



      if (p) {



        p.style.setProperty('width', '100%', 'important');



      }



      if (tb) {



        tb.style.setProperty('width', 'calc(' + w + 'px - 20px)', 'important');



        tb.style.setProperty('max-width', 'calc(' + w + 'px - 20px)', 'important');



      }



    }



    initCompactResizer();



  }







  function initCompactResizer() {



    const sash = document.querySelector('[data-testid="sidebar-sash"]') || document.querySelector('.cursor-col-resize');
    if (!sash) return;
    if (sash.__compact_resizer_cleanup__) {
      try { sash.__compact_resizer_cleanup__(); } catch (_) {}
    }







    let isDragging = false;



    let startX = 0;



    let startW = 0;



    let targetGp = null;



    let targetP = null;







    const onMove = (e) => {



      if (!isDragging) return;



      e.preventDefault();



      const dx = e.clientX - startX;



      let newW = startW + dx;



      if (newW < 160) newW = 160;



      if (newW > 450) newW = 450;



      document.documentElement.style.setProperty('--compact-sidebar-width', newW + 'px');



      document.documentElement.style.setProperty('--sidebar-width', newW + 'px');



      localStorage.setItem('sidebarWidth', String(newW));



      if (targetGp) {



        targetGp.style.setProperty('width', newW + 'px', 'important');



        targetGp.style.setProperty('min-width', '160px', 'important');



        targetGp.style.setProperty('max-width', '450px', 'important');



        Array.from(targetGp.children).forEach(ch => {



          ch.style.setProperty('width', '100%', 'important');



          ch.style.setProperty('left', '0', 'important');



          ch.style.setProperty('right', 'auto', 'important');



        });



      }



      if (targetP) {



        targetP.style.setProperty('width', '100%', 'important');



      }



      const tb = document.querySelector('div.absolute.left-0.top-0:has(button[data-testid="sidebar-search-button"])') || document.querySelector('div.absolute.left-0.top-0:has(button[data-testid="sidebar-toggle"])');



      if (tb) {



        tb.style.setProperty('width', 'calc(' + newW + 'px - 20px)', 'important');



        tb.style.setProperty('max-width', 'calc(' + newW + 'px - 20px)', 'important');



      }



    };







    const onEnd = () => {



      if (!isDragging) return;



      isDragging = false;



      document.body.style.removeProperty('user-select');



      document.body.style.removeProperty('cursor');



      if (targetGp) targetGp.style.removeProperty('transition');



      const tb = document.querySelector('div.absolute.left-0.top-0:has(button[data-testid="sidebar-search-button"])') || document.querySelector('div.absolute.left-0.top-0:has(button[data-testid="sidebar-toggle"])');



      if (tb) tb.style.removeProperty('transition');



      window.removeEventListener('pointermove', onMove, true);



      window.removeEventListener('pointerup', onEnd, true);



      window.removeEventListener('mousemove', onMove, true);



      window.removeEventListener('mouseup', onEnd, true);



      if (typeof window.__ANTIGRAVITY_SYNC_SIDEBAR_WIDTH__ === 'function') {



        const curW = parseInt(document.documentElement.style.getPropertyValue('--compact-sidebar-width'), 10);



        window.__ANTIGRAVITY_SYNC_SIDEBAR_WIDTH__(curW);



      }



    };







    const onStart = (e) => {



      const cfg = currentConfig || window.__ANTIGRAVITY_CONFIG__ || {};



      if (cfg.compactSidebar === false) return;



      if (e.button !== 0) return;



      e.preventDefault();



      e.stopPropagation();



      e.stopImmediatePropagation();



      isDragging = true;



      startX = e.clientX;



      const sb = document.querySelector('[role="navigation"][aria-label="Sidebar"]');



      targetGp = sb ? (sb.closest('div.flex') || sb.parentElement?.parentElement) : null;



      targetP = sb?.parentElement;



      if (targetGp) targetGp.style.setProperty('transition', 'none', 'important');



      const tb = document.querySelector('div.absolute.left-0.top-0:has(button[data-testid="sidebar-search-button"])') || document.querySelector('div.absolute.left-0.top-0:has(button[data-testid="sidebar-toggle"])');



      if (tb) tb.style.setProperty('transition', 'none', 'important');



      const curW = parseInt(document.documentElement.style.getPropertyValue('--compact-sidebar-width'), 10);



      startW = curW || (targetGp ? targetGp.offsetWidth : 160);



      document.body.style.setProperty('user-select', 'none', 'important');



      document.body.style.setProperty('cursor', 'col-resize', 'important');



      window.addEventListener('pointermove', onMove, true);



      window.addEventListener('pointerup', onEnd, true);



      window.addEventListener('mousemove', onMove, true);



      window.addEventListener('mouseup', onEnd, true);



    };







    sash.addEventListener('pointerdown', onStart, { capture: true });



    sash.addEventListener('mousedown', onStart);



  }







  syncSidebarWidthNow();







  if (window.__ANTIGRAVITY_SIDEBAR_MUTATION_OBSERVER__) {
    try { window.__ANTIGRAVITY_SIDEBAR_MUTATION_OBSERVER__.disconnect(); } catch (_) {}
  }
  window.__ANTIGRAVITY_SIDEBAR_MUTATION_OBSERVER__ = new MutationObserver(() => syncSidebarWidthNow());
  window.__ANTIGRAVITY_SIDEBAR_MUTATION_OBSERVER__.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-expanded', 'style', 'class'] });







  function scanQuestionsRTL() {



    const hasPersian = (txt) => /[\\u0600-\\u06FF]/.test(txt || '');







    document.querySelectorAll('[data-testid="ask-question-header-text"]').forEach(hdr => {



      if (hasPersian(hdr.textContent)) {



        if (hdr.getAttribute('dir') !== 'rtl') hdr.setAttribute('dir', 'rtl');



      }



    });







    document.querySelectorAll('[data-testid="ask-question-option"]').forEach(opt => {



      if (hasPersian(opt.textContent)) {



        if (opt.getAttribute('dir') !== 'rtl') opt.setAttribute('dir', 'rtl');



      }



    });







    document.querySelectorAll('label[htmlFor*="__write_in__"]').forEach(lbl => {



      if (hasPersian(lbl.textContent)) {



        if (lbl.getAttribute('dir') !== 'rtl') lbl.setAttribute('dir', 'rtl');



      }



    });







    // Queued Messages Card RTL Support



    document.querySelectorAll('[data-testid="queued-messages-card"] span.line-clamp-2, [data-testid="queued-messages-card"] .line-clamp-2').forEach(el => {



      if (hasPersian(el.textContent)) {



        if (el.getAttribute('dir') !== 'rtl') el.setAttribute('dir', 'rtl');



      }



    });







    // Artifact Cards RTL Support



    document.querySelectorAll('.artifact-card .line-clamp-3, .artifact-card > span:last-child').forEach(el => {



      if (hasPersian(el.textContent)) {



        if (el.getAttribute('dir') !== 'rtl') el.setAttribute('dir', 'rtl');



      }



    });







  }







  // Set up continuous DOM observer for dynamic question dialogs



  if (!window.__ANTIGRAVITY_QUESTIONS_OBSERVER__) {



    window.__ANTIGRAVITY_QUESTIONS_OBSERVER__ = new MutationObserver(() => {



      scanQuestionsRTL();



    });



    window.__ANTIGRAVITY_QUESTIONS_OBSERVER__.observe(document.body, { childList: true, subtree: true });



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



        --rtl-bg: rgba(255, 255, 255, 0.94);



        --rtl-surface: #f1f5f9;



        --rtl-surface-hover: #e2e8f0;



        --rtl-card-bg: #f8fafc;



        --rtl-card-border: #e2e8f0;



        --rtl-card-border-hover: rgba(147, 197, 253, 0.6);



        --rtl-text: #0f172a;



        --rtl-text-secondary: #334155;



        --rtl-text-muted: #64748b;



        --rtl-border: #e2e8f0;



        --rtl-border-subtle: #f1f5f9;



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



        left: 16px !important;



        right: auto !important;



        width: 338px !important;



        height: 558px !important;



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



        scrollbar-width: thin !important;



        scrollbar-color: rgba(140, 150, 170, 0.35) transparent !important;



        flex: 1 1 0 !important;



        overflow-y: auto !important;



        padding: 11px 12px;



        display: flex;



        flex-direction: column;



        gap: 10px;



      }



      .rtl-panel-body::-webkit-scrollbar { width: 4px; }



      .rtl-panel-body::-webkit-scrollbar-thumb { background: rgba(140, 150, 170, 0.35); border-radius: 9999px; }







      /* Tabs Nav (Clay Inset Tray) */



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



          <button id="p-btn-close" type="button" style="background: none; border: none; cursor: pointer; color: var(--rtl-text-muted); width: 24px; height: 24px; border-radius: 6px; display: inline-flex; align-items: center; justify-content: center; transition: all 0.15s ease;" title="Close">



            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">



              <line x1="18" y1="6" x2="6" y2="18"></line>



              <line x1="6" y1="6" x2="18" y2="18"></line>



            </svg>



          </button>



        </div>







        <!-- 3 Tabs Switcher -->



        <div class="rtl-main-nav">



          <button type="button" class="rtl-main-nav-btn active" data-tab="ptab-typo">



            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg>



            <span>Typography</span>



          </button>



          <button type="button" class="rtl-main-nav-btn" data-tab="ptab-theme">



            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg>



            <span>Chat</span>



          </button>



          <button type="button" class="rtl-main-nav-btn" data-tab="ptab-sidebar">



            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/></svg>



            <span>Sidebar</span>



          </button>



        </div>



      </div>







      <!-- Scrollable Body -->



      <div class="rtl-panel-body">



        <!-- TAB 1: RTL & Typography -->



        <div id="ptab-typo" class="rtl-tab-view active">



          <!-- RTL Direction Group: 2 in 1 line -->



          <div class="rtl-card">



            <div class="rtl-section-header">



              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>



              <span>Direction & Layout</span>



            </div>



            <div class="rtl-dual-toggle-row">



              <div class="rtl-toggle-sub-item">



                <span class="rtl-toggle-sub-label">Smart RTL</span>



                <label class="rtl-switch">



                  <input type="checkbox" id="p-isRTL">



                  <span class="rtl-slider"></span>



                </label>



              </div>



              <div class="rtl-toggle-sub-item" style="border-left: 1px solid var(--rtl-border-subtle); padding-left: 8px;">



                <span class="rtl-toggle-sub-label">Force RTL</span>



                <label class="rtl-switch">



                  <input type="checkbox" id="p-forceRTL">



                  <span class="rtl-slider"></span>



                </label>



              </div>



            </div>



          </div>







          <!-- Typography Group: Curated Google Fonts Dropdowns + Number Inputs -->



          <div class="rtl-card">



            <div class="rtl-section-header">



              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="12" y1="4" x2="12" y2="20"></line></svg>



              <span>Typography Scales</span>



            </div>







            <!-- Persian Font Dropdown -->



            <div class="rtl-select-wrap">



              <span class="rtl-select-label">Persian Font</span>



              <select class="rtl-select" id="p-faFont">



                <option value="Vazirmatn" selected style="font-family: 'Vazirmatn', sans-serif;">Vazirmatn</option>



                <option value="Noto Sans Arabic" style="font-family: 'Noto Sans Arabic', sans-serif;">Noto Sans Arabic</option>



                <option value="Rubik" style="font-family: 'Rubik', sans-serif;">Rubik</option>



                <option value="Markazi Text" style="font-family: 'Markazi Text', serif;">Markazi Text</option>



              </select>



            </div>







            <!-- English Font Dropdown -->



            <div class="rtl-select-wrap">



              <span class="rtl-select-label">English Font</span>



              <select class="rtl-select" id="p-enFont">



                <option value="" selected>System UI (Default)</option>



                <option value="Inter" style="font-family: 'Inter', sans-serif;">Inter</option>



                <option value="Plus Jakarta Sans" style="font-family: 'Plus Jakarta Sans', sans-serif;">Plus Jakarta Sans</option>



                <option value="Roboto" style="font-family: 'Roboto', sans-serif;">Roboto</option>



              </select>



            </div>







            <!-- Code Monospace Font Dropdown -->



            <div class="rtl-select-wrap">



              <span class="rtl-select-label">Code Font</span>



              <select class="rtl-select" id="p-codeFont">



                <option value="JetBrains Mono" selected style="font-family: 'JetBrains Mono', monospace;">JetBrains Mono</option>



                <option value="Fira Code" style="font-family: 'Fira Code', monospace;">Fira Code</option>



                <option value="">Default Monospace</option>



              </select>



            </div>







            <!-- Font Size & Line Height Side by Side Number Inputs -->



            <div class="rtl-dual-stepper-row">



              <div class="rtl-stepper-item">



                <span class="rtl-stepper-label">Font Size</span>



                <input type="number" id="p-fs" class="rtl-number-input" min="11" max="24" step="1" value="16">



              </div>



              <div class="rtl-stepper-item">



                <span class="rtl-stepper-label">Line Height</span>



                <input type="number" id="p-lh" class="rtl-number-input" min="1.1" max="2.5" step="0.1" value="1.6">



              </div>



            </div>



          </div>



        </div>







        <!-- TAB 2: Themes & Bubbles -->



        <div id="ptab-theme" class="rtl-tab-view">



          <div class="rtl-card">



            <div class="rtl-section-header">



              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>



              <span>User Bubble Theme</span>



            </div>



            <div class="rtl-control-row">



              <span>Custom User Bubble Style</span>



              <label class="rtl-switch">



                <input type="checkbox" id="p-userMsgEnabled">



                <span class="rtl-slider"></span>



              </label>



            </div>







            <div class="rtl-mode-switcher">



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



              <div class="rtl-shadow-group" id="p-dark-shadow-group">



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



              <div class="rtl-shadow-group" id="p-light-shadow-group">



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







          <div class="rtl-card">



            <div class="rtl-control-row">



              <div>



                <span>Harmonize Chat Input Border</span>



                <p style="margin: 2px 0 0 0; font-size: 10px; color: var(--rtl-text-muted);">Sync input box border and glow with user bubble style</p>



              </div>



              <label class="rtl-switch">



                <input type="checkbox" id="p-inputBoxEnabled">



                <span class="rtl-slider"></span>



              </label>



            </div>



          </div>



        </div>







        <!-- TAB 3: Sidebar -->



        <div id="ptab-sidebar" class="rtl-tab-view">



          <div class="rtl-card">



            <div class="rtl-section-header">



              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/></svg>



              <span>Sidebar Architecture</span>



            </div>



            <div class="rtl-control-row">



              <span>Floating Island Sidebar</span>



              <label class="rtl-switch">



                <input type="checkbox" id="p-floatingSidebar" checked>



                <span class="rtl-slider"></span>



              </label>



            </div>



            <p style="margin: 2px 0 6px 0; font-size: 10.5px; color: var(--rtl-text-muted); line-height: 1.4;">



              Elegantly detaches the sidebar into a modern rounded floating card with ambient drop shadows.



            </p>



          </div>



          <div class="rtl-card">



            <div class="rtl-section-header">



              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/></svg>



              <span>Sidebar Ergonomics</span>



            </div>



            <div class="rtl-control-row">



              <span>Compact Sidebar (Resize down to 160px)</span>



              <label class="rtl-switch">



                <input type="checkbox" id="p-compactSidebar">



                <span class="rtl-slider"></span>



              </label>



            </div>



            <p style="margin: 2px 0 6px 0; font-size: 10.5px; color: var(--rtl-text-muted); line-height: 1.4;">



              Enables ultra-compact sidebar mode. Drag the sidebar divider to freely shrink the left pane down to 160px.



            </p>



            <div style="display: flex; justify-content: flex-end;">



              <button type="button" id="p-btn-reset-sidebar" style="background: var(--rtl-surface); border: 1px solid var(--rtl-border-subtle); color: var(--rtl-text); font-size: 11px; font-weight: 500; padding: 4px 10px; border-radius: 6px; cursor: pointer; transition: all 0.15s ease;">Reset Width to 256px</button>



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



        <button id="p-btn-check-update" type="button" class="rtl-version-capsule" title="v${currentVersion} - Click to check for updates">



          <span id="p-version-text">v${currentVersion}</span>



          <span id="p-capsule-icon-wrap" style="display: inline-flex; align-items: center; justify-content: center;">



            <svg class="rtl-capsule-icon" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">



              <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>



            </svg>



          </span>



        </button>



      </div>



    </div>



  \`;



  document.body.appendChild(container);







  const popup = document.getElementById('antigravity-ui-popup');



  let isPopupOpen = false;







  function togglePopup(open) {



    isPopupOpen = open !== undefined ? open : !isPopupOpen;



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



  document.addEventListener('click', (e) => {



    const sBtn = e.target.closest('#antigravity-ui-sidebar-btn');



    if (sBtn) {



      e.preventDefault();



      e.stopPropagation();



      togglePopup();



      return;



    }



    if (isPopupOpen) {



      if (!popup.contains(e.target)) {



        togglePopup(false);



      }



    }



  }, { capture: true });







  document.addEventListener('keydown', (e) => {



    if (e.key === 'Escape' && isPopupOpen) togglePopup(false);



  });







  // Attach Sidebar Button



  function attachSidebarBtn() {



    const oldBtn = document.getElementById('cdp-sidebar-btn');



    if (oldBtn) oldBtn.remove();



    const existingBtns = document.querySelectorAll('#antigravity-ui-sidebar-btn');



    if (existingBtns.length > 1) {



      for (let i = 1; i < existingBtns.length; i++) existingBtns[i].remove();



    }



    if (existingBtns.length === 1) return;







    const sidebar = document.querySelector('[role="navigation"][aria-label="Sidebar"]');



    if (!sidebar) return;



    let settingsBtn = null;



    sidebar.querySelectorAll('button').forEach(b => {



      if (b.textContent.includes('Settings')) settingsBtn = b;



    });



    if (!settingsBtn) return;







    const btn = document.createElement('button');



    btn.id = 'antigravity-ui-sidebar-btn';



    btn.className = settingsBtn.className;



    btn.setAttribute('type', 'button');



    btn.innerHTML = \`



      <div class="flex items-center justify-center shrink-0 w-4 h-4 text-muted-foreground">



        <span style="font-size: 14px; line-height: 1;">🌌</span>



      </div>



      <span class="truncate text-xs font-medium">Antigravity UI</span>



    \`;



    settingsBtn.parentElement.insertBefore(btn, settingsBtn);



  }



  if (window.__ANTIGRAVITY_BTN_INTERVAL__) {



    clearInterval(window.__ANTIGRAVITY_BTN_INTERVAL__);



    window.__ANTIGRAVITY_BTN_INTERVAL__ = null;



  }



  attachSidebarBtn();



  window.__ANTIGRAVITY_BTN_INTERVAL__ = setInterval(attachSidebarBtn, 2000);







  // Bind Form Controls



  const $ = (id) => document.getElementById(id);



  function populateUI(cfg) {



    if (!$('p-isRTL')) return;



    $('p-isRTL').checked = cfg.isRTL !== false;



    $('p-forceRTL').checked = Boolean(cfg.forceRTL);



    if ($('p-faFont')) $('p-faFont').value = cfg.faFont || 'Vazirmatn';



    if ($('p-enFont')) $('p-enFont').value = cfg.enFont || '';



    if ($('p-codeFont')) $('p-codeFont').value = cfg.codeFont || 'JetBrains Mono';



    if ($('p-lh')) $('p-lh').value = cfg.lh || '1.6';



    if ($('p-fs')) $('p-fs').value = cfg.fs || '16';







    $('p-userMsgEnabled').checked = cfg.userMsgEnabled !== false;



    $('p-inputBoxEnabled').checked = Boolean(cfg.inputBoxEnabled);



    $('p-compactSidebar').checked = cfg.compactSidebar !== false;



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







  function syncConfigFromUI() {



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



      lh: $('p-lh') ? $('p-lh').value : (currentConfig.lh || '1.6'),



      fs: $('p-fs') ? $('p-fs').value : (currentConfig.fs || '16'),



      fixAtSign: true,



      userMsgEnabled: $('p-userMsgEnabled').checked,



      inputBoxEnabled: $('p-inputBoxEnabled').checked,



      compactSidebar: $('p-compactSidebar').checked,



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



  }







  // Live Listeners with null safety



  ['p-isRTL', 'p-forceRTL', 'p-userMsgEnabled', 'p-inputBoxEnabled', 'p-floatingSidebar', 'p-compactSidebar', 'p-faFont', 'p-enFont', 'p-codeFont'].forEach(id => {



    const el = $(id);



    if (el) el.addEventListener('change', syncConfigFromUI);



  });



  ['p-fs', 'p-lh'].forEach(id => {



    const el = $(id);



    if (el) {



      el.addEventListener('input', syncConfigFromUI);



      el.addEventListener('change', syncConfigFromUI);



    }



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











  $('p-dark-bw')?.addEventListener('input', () => syncConfigFromUI());



  $('p-dark-br')?.addEventListener('input', () => syncConfigFromUI());



  $('p-light-bw')?.addEventListener('input', () => syncConfigFromUI());



  $('p-light-br')?.addEventListener('input', () => syncConfigFromUI());







  const darkBwEl = $('p-dark-bw');



  if (darkBwEl) {



    darkBwEl.addEventListener('input', (e) => {



      if ($('p-val-dark-bw')) $('p-val-dark-bw').textContent = e.target.value + 'px';



      syncConfigFromUI();



    });



  }



  const lightBwEl = $('p-light-bw');



  if (lightBwEl) {



    lightBwEl.addEventListener('input', (e) => {



      if ($('p-val-light-bw')) $('p-val-light-bw').textContent = e.target.value + 'px';



      syncConfigFromUI();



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







  const resetSbBtn = $('p-btn-reset-sidebar');



  if (resetSbBtn) {



    resetSbBtn.addEventListener('click', () => {



      localStorage.removeItem('sidebarWidth');



      document.documentElement.style.removeProperty('--compact-sidebar-width');



      document.documentElement.style.setProperty('--sidebar-width', '256px');



      const root = document.querySelector('[style*="--sidebar-width"]') || document.body;



      const grandParent = document.querySelector('[role="navigation"][aria-label="Sidebar"]')?.parentElement?.parentElement;



      const parent = document.querySelector('[role="navigation"][aria-label="Sidebar"]')?.parentElement;



      const tb = document.querySelector('div.absolute.left-0.top-0:has(button[data-testid="sidebar-search-button"])') || document.querySelector('div.absolute.left-0.top-0:has(button[data-testid="sidebar-toggle"])');



      if (grandParent) {



        grandParent.style.removeProperty('min-width');



        grandParent.style.removeProperty('max-width');



        grandParent.style.setProperty('width', 'clamp(256px, 256px, min(456px, 100%))');



      }



      if (parent) parent.style.setProperty('width', 'clamp(256px, 256px, min(456px, 100cqw))');



      if (root) root.style.setProperty('--sidebar-width', '256px');



      if (tb) {



        tb.style.setProperty('width', 'calc(256px - 20px)', 'important');



        tb.style.setProperty('max-width', 'calc(256px - 20px)', 'important');



      }



      triggerReactSidebarResize(256);



      if ($('p-compactSidebar')) $('p-compactSidebar').checked = false;



      syncConfigFromUI();



    });



  }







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



        versionText.textContent = 'Up to date ✔';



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



    overlay.id = 'antigravity-update-modal';



    overlay.className = 'rtl-modal-overlay';







    overlay.innerHTML = \`



      <div class="rtl-modal-card">



        <div class="rtl-modal-header">



          <div class="rtl-modal-title">



            <span>🚀 Antigravity UI Update</span>



          </div>



          <button type="button" class="rtl-modal-close" id="p-modal-close-btn" title="Close">✕</button>



        </div>



        <div class="rtl-modal-badge">



          <span>v\${currentVer}</span>



          <span>→</span>



          <span style="color:#38bdf8;font-weight:700;">v\${remoteVer}</span>



        </div>



        <div class="rtl-modal-desc">



          A new version is available! Run the command below in your terminal to upgrade (copied to clipboard):



        </div>



        <div class="rtl-modal-codebox" id="p-modal-codebox" title="Click to copy">



          <code class="rtl-modal-code">npx antigravity-ui</code>



          <span class="rtl-modal-copy-btn" id="p-modal-copy-status">📋 Copy Command</span>



        </div>



        <div class="rtl-modal-actions">



          <button type="button" class="rtl-modal-btn-reload" id="p-modal-reload-btn" title="Verify disk files and apply update">



            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>



            <span id="p-modal-reload-text">🔄 Verify & Restart Extension</span>



          </button>



          <button type="button" class="rtl-modal-btn-link" id="p-modal-github-btn">



            View Release Notes on GitHub ↗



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



        if (st) st.textContent = '✔ Copied!';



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



          st.textContent = '✔ Copied!';



          setTimeout(() => { if (st) st.textContent = '📋 Copy Command'; }, 2000);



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



          if (versionText) versionText.textContent = 'Up to date ✔';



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



            if (reloadText) reloadText.textContent = '✔ Extension files are up to date!';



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



          if (versionText) versionText.textContent = 'Up to date ✔';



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



    populateUI(cfg);



    applyConfigDirectly(cfg);



  };



})();



`;



}



