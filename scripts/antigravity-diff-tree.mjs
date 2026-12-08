#!/usr/bin/env node
/**
 * Antigravity Update Change Tree & Blast-Radius Scanner
 * Compares the currently installed Antigravity Desktop binary and app.asar
 * against the stored baseline in .specify/memory/update-tree.json and emits
 * a structured diff tree + markdown report (.specify/memory/update-tree.md).
 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import * as asar from '@electron/asar';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DEFAULT_BASELINE_JSON = path.join(ROOT_DIR, '.specify', 'memory', 'update-tree.json');
const DEFAULT_REPORT_MD = path.join(ROOT_DIR, '.specify', 'memory', 'update-tree.md');

const ELECTRON_FUSE_SENTINEL = 'dL7pKGdnNz796PbbjQWNKmHXBZaB9tsX';
const ELECTRON_FUSE_NAMES = [
  'RunAsNode',
  'EnableCookieEncryption',
  'EnableNodeOptionsEnvironmentVariable',
  'EnableNodeCliInspectArguments',
  'EnableEmbeddedAsarIntegrityValidation',
  'OnlyLoadAppFromAsar',
  'LoadBrowserProcessSpecificV8Snapshot',
  'GrantFileProtocolExtraPrivileges',
  'WasmTrapHandlers',
];

export const UI_BLAST_RADIUS_MAP = [
  {
    id: 'bootloader-entrypoint',
    area: 'Bootloader & Window Injection',
    watchedModules: ['dist/main.js', 'dist/utils.js', 'dist/constants.js', 'dist/debugConsole.js', 'dist/mcpAppViews.js'],
    hostAnchors: [
      'package.json:main',
      'app.on("web-contents-created")',
      'WINDOW_ORIGIN (https://127.0.0.1)',
      'WebContentsView (hubWcv, catcherWcv, curtainView)',
      'agy-mcp-app:// webview guests',
    ],
    pluginFiles: [
      'plugin/sidecars/studio/agy-boot.js',
      'plugin/sidecars/studio/asar-healer.mjs',
      'lib/patcher.js',
    ],
  },
  {
    id: 'titlebar-window-controls',
    area: 'Titlebar & Custom Window Controls',
    watchedModules: ['dist/customWindowControls.js', 'dist/ipcHandlers.js', 'dist/utils.js'],
    hostAnchors: [
      'CUSTOM_WINDOW_CONTROLS_FLAG (enable-custom-window-controls)',
      'window:set-title-bar-overlay',
      'Page-drawn min/max/close buttons',
    ],
    pluginFiles: [
      'plugin/sidecars/studio/main.mjs',
    ],
  },
  {
    id: 'sidebar-popup',
    area: 'Left Sidebar Button & Floating Popup',
    watchedModules: ['dist/utils.js', 'dist/preload.js'],
    hostAnchors: [
      '[role="navigation"][aria-label="Sidebar"]',
      'Settings button fallback selectors',
      '#antigravity-ui-sidebar-btn',
      '#antigravity-ui-popup',
    ],
    pluginFiles: [
      'plugin/sidecars/studio/popup-engine.js',
    ],
  },
  {
    id: 'composer-input-box',
    area: 'Message Box, Floating Composer Pill & Indicators',
    watchedModules: ['dist/utils.js', 'dist/constants.js'],
    hostAnchors: [
      '[id="antigravity.agentSidePanelInputBox"]',
      'Floating composer pill in maximized panels (2.36+)',
      'Context/quota indicator & seasonal snow / Hide snow (2.38+)',
    ],
    pluginFiles: [
      'plugin/sidecars/studio/main.mjs',
    ],
  },
  {
    id: 'chat-bubbles-bidi',
    area: 'User Message Bubbles, Streaming & BiDi RTL',
    watchedModules: ['dist/utils.js', 'dist/languageServer.js'],
    hostAnchors: [
      '[data-testid="user-input-step"]',
      'Right-aligned user message bubbles (2.30+)',
      'Streamed word-span consolidation (2.38+)',
      'Per-tab Markdown RTL toggle (2.35+)',
    ],
    pluginFiles: [
      'plugin/sidecars/studio/main.mjs',
    ],
  },
  {
    id: 'native-aux-pane',
    area: 'Native Plugin & Sidecar Aux Pane',
    watchedModules: ['dist/customScheme.js', 'dist/main.js'],
    hostAnchors: [
      'plugin://<authority>',
      'has_web_ui: true / SIDECAR_UI_ENTRYPOINT_AUX_PANE',
      'sidecar_sdk theme-change & workspace-change',
    ],
    pluginFiles: [
      'plugin/plugin.json',
      'plugin/sidecars/studio/sidecar.json',
      'plugin/sidecars/studio/index.html',
      'plugin/sidecars/studio/app.js',
    ],
  },
];

export function resolveAntigravityInstallPaths(platform = os.platform()) {
  if (platform === 'win32') {
    const base = path.join(process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local'), 'Programs', 'Antigravity');
    return {
      baseDir: base,
      exePath: path.join(base, 'Antigravity.exe'),
      asarPath: path.join(base, 'resources', 'app.asar'),
    };
  }
  if (platform === 'darwin') {
    const base = '/Applications/Antigravity.app/Contents';
    return {
      baseDir: base,
      exePath: path.join(base, 'MacOS', 'Antigravity'),
      asarPath: path.join(base, 'Resources', 'app.asar'),
    };
  }
  const base = '/opt/Antigravity';
  return {
    baseDir: base,
    exePath: path.join(base, 'antigravity'),
    asarPath: path.join(base, 'resources', 'app.asar'),
  };
}

export function readElectronFuses(exePath) {
  if (!exePath || !fs.existsSync(exePath)) return null;
  const buf = fs.readFileSync(exePath);
  const pos = buf.indexOf(ELECTRON_FUSE_SENTINEL);
  if (pos === -1) return null;

  const version = buf[pos + ELECTRON_FUSE_SENTINEL.length];
  const count = buf[pos + ELECTRON_FUSE_SENTINEL.length + 1];
  const flags = {};
  for (let i = 0; i < count; i++) {
    const val = String.fromCharCode(buf[pos + ELECTRON_FUSE_SENTINEL.length + 2 + i]);
    flags[ELECTRON_FUSE_NAMES[i] || `Fuse_${i}`] = val === '1';
  }
  return { version, count, flags };
}

function sha256Short(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex').slice(0, 12);
}

function extractSafe(asarPath, relPath) {
  try {
    return asar.extractFile(asarPath, relPath.split('/').join(path.sep)).toString('utf8');
  } catch {
    return '';
  }
}

export function collectAntigravitySnapshot(pathsOverride = null) {
  const paths = pathsOverride || resolveAntigravityInstallPaths();
  if (!fs.existsSync(paths.asarPath)) {
    throw new Error(`Antigravity app.asar not found at: ${paths.asarPath}`);
  }

  const prevNoAsar = process.noAsar;
  process.noAsar = true;
  try {
    const asarBuf = fs.readFileSync(paths.asarPath);
    const asarSha256 = crypto.createHash('sha256').update(asarBuf).digest('hex');
    const pkgRaw = extractSafe(paths.asarPath, 'package.json');
    const pkg = pkgRaw ? JSON.parse(pkgRaw) : {};

    const allFiles = asar.listPackage(paths.asarPath)
      .filter((f) => f.startsWith(`${path.sep}dist${path.sep}`) || f.startsWith('/dist/'))
      .map((f) => f.slice(1).replace(/\\/g, '/'))
      .filter((f) => f.endsWith('.js') && !f.includes('__mocks__'))
      .sort();

    const distModules = {};
    for (const rel of allFiles) {
      try {
        distModules[rel] = sha256Short(asar.extractFile(paths.asarPath, rel.split('/').join(path.sep)));
      } catch {
        // Ignore directory or unreadable entries
      }
    }

    const constantsCode = extractSafe(paths.asarPath, 'dist/constants.js');
    const mainCode = extractSafe(paths.asarPath, 'dist/main.js');
    const utilsCode = extractSafe(paths.asarPath, 'dist/utils.js');
    const ipcCode = extractSafe(paths.asarPath, 'dist/ipcHandlers.js');
    const preloadCode = extractSafe(paths.asarPath, 'dist/preload.js');

    const windowOriginMatch = constantsCode.match(/WINDOW_ORIGIN\s*=\s*['"]([^'"]+)['"]/);
    const constantFlags = [...constantsCode.matchAll(/exports\.(\w+_FLAG)\s*=\s*['"]([^'"]+)['"]/g)]
      .reduce((acc, m) => {
        acc[m[1]] = m[2];
        return acc;
      }, {});

    const ipcChannels = [...new Set(
      [...ipcCode.matchAll(/ipcMain\.(?:handle|on)\(\s*['"]([^'"]+)['"]/g)].map((m) => m[1])
    )].sort();

    const preloadApis = [...new Set(
      [...preloadCode.matchAll(/exposeInMainWorld\(\s*['"]([^'"]+)['"]/g)].map((m) => m[1])
    )].sort();

    const fuses = readElectronFuses(paths.exePath);

    return {
      schemaVersion: 1,
      capturedAt: new Date().toISOString(),
      app: {
        version: pkg.version || 'unknown',
        productName: pkg.productName || 'Antigravity',
        mainEntry: pkg.main || 'dist/main.js',
        bootloaderActive: pkg.main === 'agy-boot.js',
        asarSize: asarBuf.length,
        asarSha256,
      },
      fuses,
      runtime: {
        windowOrigin: windowOriginMatch ? windowOriginMatch[1] : 'unknown',
        cdpDisabledByDefault: mainCode.includes('removeStaleActivePortFile') && mainCode.includes("hasSwitch('remote-debugging-port')"),
        usesWebContentsView: utilsCode.includes('WebContentsView'),
        usesInvokeWindowLoadUrl: utilsCode.includes('invokeWindowLoadUrl'),
        usesCustomWindowControls: Boolean(distModules['dist/customWindowControls.js']),
        usesMcpAppViews: Boolean(distModules['dist/mcpAppViews.js']),
        usesDebugConsoleModule: Boolean(distModules['dist/debugConsole.js']),
        constantFlags,
      },
      ipcChannels,
      preloadApis,
      distModules,
      uiBlastRadiusMap: UI_BLAST_RADIUS_MAP,
    };
  } finally {
    process.noAsar = prevNoAsar;
  }
}

function diffArrays(prevArr = [], nextArr = []) {
  const prevSet = new Set(prevArr);
  const nextSet = new Set(nextArr);
  return {
    added: nextArr.filter((x) => !prevSet.has(x)),
    removed: prevArr.filter((x) => !nextSet.has(x)),
  };
}

function diffFlatObject(prevObj = {}, nextObj = {}) {
  const keys = new Set([...Object.keys(prevObj || {}), ...Object.keys(nextObj || {})]);
  const added = [];
  const removed = [];
  const modified = [];
  for (const key of [...keys].sort()) {
    const inPrev = Object.prototype.hasOwnProperty.call(prevObj || {}, key);
    const inNext = Object.prototype.hasOwnProperty.call(nextObj || {}, key);
    if (!inPrev && inNext) added.push({ key, value: nextObj[key] });
    else if (inPrev && !inNext) removed.push({ key, value: prevObj[key] });
    else if (prevObj[key] !== nextObj[key]) {
      modified.push({ key, from: prevObj[key], to: nextObj[key] });
    }
  }
  return { added, removed, modified };
}

export function diffSnapshots(prev, next) {
  if (!prev) {
    return {
      isBaseline: true,
      fromVersion: null,
      toVersion: next.app.version,
      appChanges: [],
      fuseChanges: [],
      runtimeChanges: [],
      flagChanges: { added: [], removed: [], modified: [] },
      ipcChanges: { added: [], removed: [] },
      preloadChanges: { added: [], removed: [] },
      moduleChanges: { added: [], removed: [], modified: [] },
      impactedAreas: [],
    };
  }

  const appChanges = [];
  if (prev.app?.version !== next.app?.version) {
    appChanges.push({ field: 'version', from: prev.app?.version, to: next.app?.version });
  }
  if (prev.app?.mainEntry !== next.app?.mainEntry) {
    appChanges.push({ field: 'mainEntry', from: prev.app?.mainEntry, to: next.app?.mainEntry });
  }

  const fuseDiff = diffFlatObject(prev.fuses?.flags || {}, next.fuses?.flags || {});
  const fuseChanges = [
    ...fuseDiff.added.map((x) => ({ fuse: x.key, from: undefined, to: x.value })),
    ...fuseDiff.modified.map((x) => ({ fuse: x.key, from: x.from, to: x.to })),
    ...fuseDiff.removed.map((x) => ({ fuse: x.key, from: x.value, to: undefined })),
  ];

  const runtimeScalarKeys = [
    'windowOrigin',
    'cdpDisabledByDefault',
    'usesWebContentsView',
    'usesInvokeWindowLoadUrl',
    'usesCustomWindowControls',
    'usesMcpAppViews',
    'usesDebugConsoleModule',
  ];
  const runtimeChanges = [];
  for (const k of runtimeScalarKeys) {
    if (prev.runtime?.[k] !== next.runtime?.[k]) {
      runtimeChanges.push({ field: k, from: prev.runtime?.[k], to: next.runtime?.[k] });
    }
  }

  const flagChanges = diffFlatObject(prev.runtime?.constantFlags || {}, next.runtime?.constantFlags || {});
  const ipcChanges = diffArrays(prev.ipcChannels || [], next.ipcChannels || []);
  const preloadChanges = diffArrays(prev.preloadApis || [], next.preloadApis || []);
  const moduleChanges = diffFlatObject(prev.distModules || {}, next.distModules || {});

  const changedModuleSet = new Set([
    ...moduleChanges.added.map((m) => m.key),
    ...moduleChanges.removed.map((m) => m.key),
    ...moduleChanges.modified.map((m) => m.key),
  ]);

  const impactedAreas = (next.uiBlastRadiusMap || UI_BLAST_RADIUS_MAP)
    .map((entry) => {
      const triggers = entry.watchedModules.filter((m) => changedModuleSet.has(m));
      return triggers.length > 0 ? { ...entry, triggeredBy: triggers } : null;
    })
    .filter(Boolean);

  return {
    isBaseline: false,
    fromVersion: prev.app?.version || 'unknown',
    toVersion: next.app?.version || 'unknown',
    appChanges,
    fuseChanges,
    runtimeChanges,
    flagChanges,
    ipcChanges,
    preloadChanges,
    moduleChanges,
    impactedAreas,
  };
}

export function formatDiffTreeMarkdown(snapshot, diff) {
  const lines = [];
  lines.push('# Antigravity Update Change Tree & Blast Radius');
  lines.push('');
  lines.push(`> **Active Baseline Version:** \`${snapshot.app.version}\`  `);
  lines.push(`> **Captured At:** \`${snapshot.capturedAt}\`  `);
  lines.push(`> **ASAR SHA-256:** \`${snapshot.app.asarSha256.slice(0, 16)}...\` (${snapshot.app.asarSize} bytes)  `);
  lines.push('');

  lines.push('## 1. Current Architecture Tree');
  lines.push('');
  lines.push('```text');
  lines.push(`Antigravity v${snapshot.app.version}`);
  lines.push(`├── Entrypoint: ${snapshot.app.mainEntry} (bootloaderActive=${snapshot.app.bootloaderActive})`);
  lines.push(`├── Fuses: AsarIntegrity=${snapshot.fuses?.flags?.EnableEmbeddedAsarIntegrityValidation ?? 'unknown'}, OnlyLoadAsar=${snapshot.fuses?.flags?.OnlyLoadAppFromAsar ?? 'unknown'}, RunAsNode=${snapshot.fuses?.flags?.RunAsNode ?? 'unknown'}`);
  lines.push(`├── Origin & CDP: ${snapshot.runtime.windowOrigin} | cdpDisabledByDefault=${snapshot.runtime.cdpDisabledByDefault}`);
  lines.push(`├── Views: WebContentsView=${snapshot.runtime.usesWebContentsView} | CustomWindowControls=${snapshot.runtime.usesCustomWindowControls} | McpAppViews=${snapshot.runtime.usesMcpAppViews}`);
  lines.push(`├── Dist Modules: ${Object.keys(snapshot.distModules).length} files`);
  lines.push(`└── Bridges: ${snapshot.ipcChannels.length} IPC channels | ${snapshot.preloadApis.length} Preload APIs`);
  lines.push('```');
  lines.push('');

  lines.push('## 2. Latest Update Diff Tree');
  lines.push('');
  if (diff.isBaseline) {
    lines.push(`Initial baseline captured for Antigravity \`${snapshot.app.version}\`. Re-run \`npm run diff:antigravity\` after any Antigravity update to compute the change tree.`);
  } else {
    lines.push(`Comparison: \`${diff.fromVersion}\` -> \`${diff.toVersion}\``);
    lines.push('');
    lines.push(`- **App & Fuse Changes:** ${diff.appChanges.length + diff.fuseChanges.length}`);
    for (const c of diff.appChanges) lines.push(`  - App \`${c.field}\`: \`${c.from}\` -> \`${c.to}\``);
    for (const f of diff.fuseChanges) lines.push(`  - Fuse \`${f.fuse}\`: \`${f.from}\` -> \`${f.to}\``);
    lines.push(`- **Runtime Flags & Switches:** ${diff.runtimeChanges.length + diff.flagChanges.added.length + diff.flagChanges.modified.length + diff.flagChanges.removed.length}`);
    for (const r of diff.runtimeChanges) lines.push(`  - Runtime \`${r.field}\`: \`${r.from}\` -> \`${r.to}\``);
    for (const a of diff.flagChanges.added) lines.push(`  - Flag Added \`${a.key}\` = \`${a.value}\``);
    for (const m of diff.flagChanges.modified) lines.push(`  - Flag Modified \`${m.key}\`: \`${m.from}\` -> \`${m.to}\``);
    for (const rem of diff.flagChanges.removed) lines.push(`  - Flag Removed \`${rem.key}\``);
    lines.push(`- **Dist Modules:** +${diff.moduleChanges.added.length} added, ~${diff.moduleChanges.modified.length} modified, -${diff.moduleChanges.removed.length} removed`);
    for (const m of diff.moduleChanges.added) lines.push(`  - [+] \`${m.key}\``);
    for (const m of diff.moduleChanges.modified) lines.push(`  - [~] \`${m.key}\` (${m.from} -> ${m.to})`);
    for (const m of diff.moduleChanges.removed) lines.push(`  - [-] \`${m.key}\``);
    lines.push(`- **IPC & Preload:** IPC (+${diff.ipcChanges.added.length}/-${diff.ipcChanges.removed.length}), Preload (+${diff.preloadChanges.added.length}/-${diff.preloadChanges.removed.length})`);
    if (diff.impactedAreas.length > 0) {
      lines.push('');
      lines.push('### Impacted `antigravity-ui` Areas');
      for (const area of diff.impactedAreas) {
        lines.push(`- **${area.area}** (triggered by: ${area.triggeredBy.map((t) => `\`${t}\``).join(', ')})`);
        lines.push(`  - Files to review: ${area.pluginFiles.map((f) => `\`${f}\``).join(', ')}`);
      }
    }
  }
  lines.push('');

  lines.push('## 3. UI & Selector Blast-Radius Map');
  lines.push('');
  for (const node of snapshot.uiBlastRadiusMap) {
    lines.push(`### ${node.area} (\`${node.id}\`)`);
    lines.push(`- **Watched Host Modules:** ${node.watchedModules.map((m) => `\`${m}\``).join(', ')}`);
    lines.push(`- **Host Anchors / Selectors:** ${node.hostAnchors.map((a) => `\`${a}\``).join(', ')}`);
    lines.push(`- **Owning Plugin Files:** ${node.pluginFiles.map((f) => `\`${f}\``).join(', ')}`);
    lines.push('');
  }

  return lines.join('\n');
}

function main() {
  const args = process.argv.slice(2);
  const checkOnly = args.includes('--check');
  const jsonOut = args.includes('--json');

  const prev = fs.existsSync(DEFAULT_BASELINE_JSON)
    ? JSON.parse(fs.readFileSync(DEFAULT_BASELINE_JSON, 'utf8'))
    : null;

  const snapshot = collectAntigravitySnapshot();
  const diff = diffSnapshots(prev, snapshot);
  const report = formatDiffTreeMarkdown(snapshot, diff);

  if (!checkOnly) {
    fs.mkdirSync(path.dirname(DEFAULT_BASELINE_JSON), { recursive: true });
    fs.writeFileSync(DEFAULT_BASELINE_JSON, JSON.stringify(snapshot, null, 2), 'utf8');
    fs.writeFileSync(DEFAULT_REPORT_MD, report, 'utf8');
  }

  if (jsonOut) {
    console.log(JSON.stringify({ snapshot: { app: snapshot.app, fuses: snapshot.fuses, runtime: snapshot.runtime }, diff }, null, 2));
    return;
  }

  console.log(`\n🌳 Antigravity Update Change Tree (v${snapshot.app.version})`);
  console.log(`   Fuses: AsarIntegrity=${snapshot.fuses?.flags?.EnableEmbeddedAsarIntegrityValidation}, OnlyLoadAsar=${snapshot.fuses?.flags?.OnlyLoadAppFromAsar}`);
  console.log(`   Dist modules: ${Object.keys(snapshot.distModules).length} | IPC: ${snapshot.ipcChannels.length} | Preload: ${snapshot.preloadApis.length}`);
  if (diff.isBaseline) {
    console.log(`   ✔ Baseline saved to .specify/memory/update-tree.json & update-tree.md\n`);
  } else {
    console.log(`   Diff (${diff.fromVersion} -> ${diff.toVersion}): +${diff.moduleChanges.added.length} / ~${diff.moduleChanges.modified.length} / -${diff.moduleChanges.removed.length} modules`);
    if (diff.impactedAreas.length > 0) {
      console.log('   ⚠ Impacted areas:');
      for (const a of diff.impactedAreas) {
        console.log(`     - ${a.area} (${a.triggeredBy.join(', ')})`);
      }
    } else {
      console.log('   ✔ No watched host modules changed since baseline.');
    }
    if (!checkOnly) {
      console.log('   ✔ Updated .specify/memory/update-tree.json & update-tree.md\n');
    }
  }
}

const isCli = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isCli) {
  main();
}
