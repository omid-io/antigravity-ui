/* ANTIGRAVITY UI BOOTLOADER v1 */
'use strict';

(() => {
  try {
    const { app, Menu } = require('electron');
    const http = require('node:http');
    const fs = require('node:fs');
    const os = require('node:os');
    const path = require('node:path');

    const SIDECAR_PORTS = [58888, 58889];
    const HUB_URL_RE = /^https?:\/\/127\.0\.0\.1:\d+\//i;
    const CONFIG_PATH = path.join(os.homedir(), '.antigravity-ui.json');
    const LOCAL_DICT_PATH = path.join(__dirname, 'fa-dict.json');
    const INSTALLED_DICT_PATH = path.join(os.homedir(), '.gemini', 'config', 'plugins', 'antigravity-ui', 'sidecars', 'studio', 'fa-dict.json');

    const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    function toPersianDigits(input) {
      return String(input).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]);
    }

    // Strict opt-in (B1 fix): default to English (false) when config is missing, unreadable, or unset.
    function isPersianUiEnabled() {
      try {
        if (!fs.existsSync(CONFIG_PATH)) return false;
        const cfg = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
        return cfg && cfg.uiLang === 'fa';
      } catch {
        return false;
      }
    }

    let cachedDict = null;
    function loadFaDict() {
      if (cachedDict) return cachedDict;
      try {
        const dictPath = fs.existsSync(LOCAL_DICT_PATH) ? LOCAL_DICT_PATH : INSTALLED_DICT_PATH;
        if (!fs.existsSync(dictPath)) return null;
        const parsed = JSON.parse(fs.readFileSync(dictPath, 'utf8'));
        const exact = parsed.exact || {};
        const patterns = (parsed.patterns || [])
          .map((p) => {
            try { return { regex: new RegExp(p.regex, p.flags || ''), replace: p.replace }; } catch { return null; }
          })
          .filter(Boolean);
        cachedDict = { exact, patterns };
        return cachedDict;
      } catch {
        return null;
      }
    }

    function translateMenuLabel(label) {
      if (typeof label !== 'string' || !label.trim()) return label;
      if (/[\u0600-\u06FF]/.test(label)) return label;
      const dict = loadFaDict();
      if (!dict) return label;
      const cleaned = label.replace(/&/g, '').trim();
      if (dict.exact[cleaned]) return dict.exact[cleaned];
      for (const p of dict.patterns) {
        if (p.regex.test(cleaned)) {
          return toPersianDigits(cleaned.replace(p.regex, p.replace));
        }
      }
      return label;
    }

    function translateTemplate(template) {
      if (!Array.isArray(template)) return template;
      return template.map((item) => {
        if (!item || typeof item !== 'object') return item;
        const next = Object.assign({}, item);
        if (typeof next.label === 'string') {
          next.label = translateMenuLabel(next.label);
        }
        if (Array.isArray(next.submenu)) {
          next.submenu = translateTemplate(next.submenu);
        }
        return next;
      });
    }

    function translateLiveMenu(menu) {
      if (!menu || !Array.isArray(menu.items)) return;
      for (const item of menu.items) {
        if (!item) continue;
        if (typeof item.label === 'string' && item.label.trim()) {
          const next = translateMenuLabel(item.label);
          if (next !== item.label) {
            try { item.label = next; } catch {}
          }
        }
        if (item.submenu) {
          translateLiveMenu(item.submenu);
        }
      }
    }

    if (Menu && !Menu.__agUiMenuHooked) {
      Menu.__agUiMenuHooked = true;
      const origBuildFromTemplate = Menu.buildFromTemplate.bind(Menu);
      const origSetAppMenu = Menu.setApplicationMenu.bind(Menu);

      // Translate context/tray menus created via buildFromTemplate while leaving
      // top-level application menu lookups (File/Edit/View) intact until setApplicationMenu.
      Menu.buildFromTemplate = function patchedBuildFromTemplate(template) {
        try {
          if (isPersianUiEnabled() && Array.isArray(template)) {
            const isTopAppMenu = template.some(
              (it) => it && (it.role === 'fileMenu' || it.role === 'editMenu' || it.role === 'viewMenu' || it.label === 'File' || it.label === 'Edit')
            );
            if (!isTopAppMenu) {
              return origBuildFromTemplate(translateTemplate(template));
            }
          }
        } catch {}
        return origBuildFromTemplate(template);
      };

      Menu.setApplicationMenu = function patchedSetApplicationMenu(menu) {
        try {
          if (isPersianUiEnabled() && menu) {
            translateLiveMenu(menu);
          }
        } catch {}
        return origSetAppMenu(menu);
      };

      if (app && typeof app.whenReady === 'function') {
        app.whenReady().then(() => {
          setTimeout(() => {
            try {
              if (!isPersianUiEnabled()) return;
              const currentMenu = Menu.getApplicationMenu();
              if (currentMenu) {
                translateLiveMenu(currentMenu);
                origSetAppMenu(currentMenu);
              }
            } catch {}
          }, 1200);
        });
      }
    }

    const trackedContents = new Set();
    const applyQueues = new Map();
    const lastApplied = new Map();

    let cachedBundle = null;
    let activePort = null;
    let sseConnecting = false;
    let retryTimer = null;
    let applySeq = 0;

    const HUB_DOM_CHECK_EXPR = `Boolean(document.querySelector('.agy-inset-shell, [data-testid="sidebar-split"], [data-testid="title-menu-bar"], [data-testid="conversation-view"], [data-testid="aux-pane-split"]'))`;

    function buildCssApplyScript(css, config) {
      const cssJson = JSON.stringify(css || '');
      const cfgJson = config ? JSON.stringify(config) : 'null';
      return `(()=>{try{if(!${HUB_DOM_CHECK_EXPR})return;let s=document.getElementById('antigravity-ui-style');if(!s){s=document.createElement('style');s.id='antigravity-ui-style';(document.head||document.documentElement).appendChild(s);}if(s.textContent!==${cssJson})s.textContent=${cssJson};const cfg=${cfgJson};if(cfg){window.__ANTIGRAVITY_CONFIG__=cfg;if(typeof window.__ANTIGRAVITY_SCAN_RTL__==='function')window.__ANTIGRAVITY_SCAN_RTL__();if(typeof window.__ANTIGRAVITY_SYNC_CONFIG__==='function')window.__ANTIGRAVITY_SYNC_CONFIG__(cfg);}}catch(_){}})();`;
    }

    function isTargetHubContents(contents) {
      try {
        if (!contents || contents.isDestroyed()) return false;
        if (typeof contents.getType === 'function' && contents.getType() === 'webview') {
          return false;
        }
        const url = typeof contents.getURL === 'function' ? contents.getURL() : '';
        return HUB_URL_RE.test(url);
      } catch {
        return false;
      }
    }

    function httpGetJson(port, reqPath, timeoutMs = 1500) {
      return new Promise((resolve, reject) => {
        const req = http.get(
          { hostname: '127.0.0.1', port, path: reqPath, timeout: timeoutMs },
          (res) => {
            if (res.statusCode !== 200) {
              res.resume();
              reject(new Error(`HTTP ${res.statusCode}`));
              return;
            }
            let raw = '';
            res.setEncoding('utf8');
            res.on('data', (chunk) => { raw += chunk; });
            res.on('end', () => {
              try {
                resolve(JSON.parse(raw));
              } catch (err) {
                reject(err);
              }
            });
          }
        );
        req.on('error', reject);
        req.on('timeout', () => {
          req.destroy(new Error('Request timeout'));
        });
      });
    }

    async function fetchRuntimeBundle(forceRefresh = false) {
      if (cachedBundle && !forceRefresh) return cachedBundle;
      const ports = activePort
        ? [activePort, ...SIDECAR_PORTS.filter((p) => p !== activePort)]
        : SIDECAR_PORTS;
      for (const port of ports) {
        try {
          const bundle = await httpGetJson(port, '/api/runtime-bundle', 2000);
          if (bundle && typeof bundle.css === 'string' && typeof bundle.js === 'string') {
            activePort = port;
            cachedBundle = bundle;
            return bundle;
          }
        } catch {
          // Try next candidate port
        }
      }
      return null;
    }

    function enqueueApply(contents, bundle, force = false) {
      if (!isTargetHubContents(contents)) return Promise.resolve();
      const id = contents.id;
      const url = typeof contents.getURL === 'function' ? contents.getURL() : '';
      const prevMeta = lastApplied.get(id);
      if (!force && prevMeta && prevMeta.url === url && prevMeta.version === bundle.version && (Date.now() - prevMeta.at) < 1500) {
        return Promise.resolve();
      }
      lastApplied.set(id, { url, version: bundle.version, at: Date.now() });
      const prev = applyQueues.get(id) || Promise.resolve();
      const next = prev
        .catch(() => {})
        .then(async () => {
          if (!isTargetHubContents(contents)) return;
          let isRealHub = false;
          try {
            isRealHub = Boolean(await contents.executeJavaScript(HUB_DOM_CHECK_EXPR, true));
          } catch {
            return;
          }
          if (!isRealHub) return;

          try {
            await contents.executeJavaScript(buildCssApplyScript(bundle.css, null), true);
          } catch {
            // Ignore transient navigation races
          }

          if (bundle.js && isTargetHubContents(contents)) {
            try {
              await contents.executeJavaScript(bundle.js, true);
            } catch {
              // Ignore transient navigation races
            }
          }
        });
      applyQueues.set(id, next);
      return next;
    }

    async function fetchCssUpdate() {
      const ports = activePort
        ? [activePort, ...SIDECAR_PORTS.filter((p) => p !== activePort)]
        : SIDECAR_PORTS;
      for (const port of ports) {
        try {
          const data = await httpGetJson(port, '/api/runtime-css', 2000);
          if (data && typeof data.css === 'string') {
            activePort = port;
            if (cachedBundle) cachedBundle = { ...cachedBundle, css: data.css };
            return data;
          }
        } catch {}
      }
      return null;
    }

    async function applyCssAllTracked() {
      const seq = ++applySeq;
      const data = await fetchCssUpdate();
      if (!data || seq !== applySeq) return;
      for (const contents of Array.from(trackedContents)) {
        if (!isTargetHubContents(contents)) continue;
        const id = contents.id;
        const prev = applyQueues.get(id) || Promise.resolve();
        const next = prev
          .catch(() => {})
          .then(async () => {
            if (seq !== applySeq || !isTargetHubContents(contents)) return;
            try {
              await contents.executeJavaScript(buildCssApplyScript(data.css, data.config || null), true);
            } catch {}
          });
        applyQueues.set(id, next);
      }
    }

    async function applyAllTracked(forceRefresh = false) {
      const seq = ++applySeq;
      const bundle = await fetchRuntimeBundle(forceRefresh);
      if (!bundle) {
        scheduleRetry();
        return;
      }
      if (seq !== applySeq) return;
      for (const contents of Array.from(trackedContents)) {
        if (isTargetHubContents(contents)) {
          void enqueueApply(contents, bundle, forceRefresh);
        }
      }
    }

    function scheduleRetry(delayMs = 600) {
      if (retryTimer) return;
      retryTimer = setTimeout(async () => {
        retryTimer = null;
        const bundle = await fetchRuntimeBundle(true);
        if (bundle) {
          ensureSseSubscription();
          await applyAllTracked(false);
        } else {
          scheduleRetry(Math.min(delayMs * 1.5, 4000));
        }
      }, delayMs);
    }

    async function captureTrackedPages() {
      if (!activePort) return;
      let idx = 0;
      for (const contents of Array.from(trackedContents)) {
        if (!isTargetHubContents(contents) || typeof contents.capturePage !== 'function') continue;
        try {
          const img = await contents.capturePage();
          const png = img.toPNG();
          const req = http.request({
            hostname: '127.0.0.1',
            port: activePort,
            path: `/api/debug-capture?name=hub_${idx++}.png`,
            method: 'POST',
            headers: { 'Content-Type': 'image/png', 'Content-Length': png.length },
          });
          req.on('error', () => {});
          req.write(png);
          req.end();
        } catch {}
      }
    }

    function ensureSseSubscription() {
      if (sseConnecting || !activePort) return;
      sseConnecting = true;
      const req = http.get(
        { hostname: '127.0.0.1', port: activePort, path: '/api/events' },
        (res) => {
          if (res.statusCode !== 200) {
            res.resume();
            sseConnecting = false;
            setTimeout(ensureSseSubscription, 2000);
            return;
          }
          let buffer = '';
          res.setEncoding('utf8');
          res.on('data', (chunk) => {
            buffer += chunk;
            const frames = buffer.split('\n\n');
            buffer = frames.pop() || '';
            for (const frame of frames) {
              if (frame.includes('event: apply-css')) {
                void applyCssAllTracked();
              } else if (frame.includes('event: apply')) {
                void applyAllTracked(true);
              } else if (frame.includes('event: capture')) {
                void captureTrackedPages();
              }
            }
          });
          res.on('end', () => {
            sseConnecting = false;
            setTimeout(() => void applyAllTracked(true).then(ensureSseSubscription), 1500);
          });
          res.on('error', () => {
            sseConnecting = false;
            setTimeout(() => void applyAllTracked(true).then(ensureSseSubscription), 1500);
          });
        }
      );
      req.on('error', () => {
        sseConnecting = false;
        setTimeout(() => void applyAllTracked(true).then(ensureSseSubscription), 2000);
      });
    }

    app.on('web-contents-created', (_event, contents) => {
      trackedContents.add(contents);
      contents.once('destroyed', () => {
        trackedContents.delete(contents);
        applyQueues.delete(contents.id);
        lastApplied.delete(contents.id);
      });

      contents.on('did-start-navigation', (_ev, _url, isInPlace, isMainFrame) => {
        if (isMainFrame && !isInPlace) {
          lastApplied.delete(contents.id);
        }
      });

      const handleLoad = async () => {
        if (!isTargetHubContents(contents)) return;
        const bundle = await fetchRuntimeBundle(false);
        if (!bundle) {
          scheduleRetry(350);
          return;
        }
        ensureSseSubscription();
        await enqueueApply(contents, bundle);
      };

      contents.on('dom-ready', () => void handleLoad());
      contents.on('did-finish-load', () => void handleLoad());
    });
  } catch {
    // Never block Antigravity startup
  }
})();

require('./dist/main.js');
