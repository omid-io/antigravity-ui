/**
 * Zero-dependency ASAR reader, writer, and self-healing bootloader manager.
 * Designed to run safely inside both regular Node.js and Antigravity's
 * ELECTRON_RUN_AS_NODE sidecar runtime without external node_modules.
 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const INTEGRITY_BLOCK_SIZE = 4 * 1024 * 1024; // 4 MiB, matches @electron/asar
const BOOTLOADER_ENTRY = 'agy-boot.js';
const ORIGINAL_ENTRY = 'dist/main.js';
const BOOTLOADER_MARKER = '/* ANTIGRAVITY UI BOOTLOADER';

function withNoAsar(fn) {
  const prev = process.noAsar;
  process.noAsar = true;
  try {
    return fn();
  } finally {
    process.noAsar = prev;
  }
}

function align4(n) {
  return n + ((4 - (n % 4)) % 4);
}

function createHeaderBuffers(headerObj) {
  const jsonStr = JSON.stringify(headerObj);
  const strBuf = Buffer.from(jsonStr, 'utf8');
  const headerPayloadSize = 4 + align4(strBuf.length);
  const headerBuf = Buffer.alloc(4 + headerPayloadSize, 0);
  headerBuf.writeUInt32LE(headerPayloadSize, 0);
  headerBuf.writeInt32LE(strBuf.length, 4);
  strBuf.copy(headerBuf, 8);

  const sizeBuf = Buffer.alloc(8, 0);
  sizeBuf.writeUInt32LE(4, 0);
  sizeBuf.writeUInt32LE(headerBuf.length, 4);

  return { sizeBuf, headerBuf };
}

function computeFileIntegrity(buf) {
  const hash = crypto.createHash('sha256').update(buf).digest('hex');
  const blocks = [];
  if (buf.length === 0) {
    blocks.push(hash);
  } else {
    for (let offset = 0; offset < buf.length; offset += INTEGRITY_BLOCK_SIZE) {
      const slice = buf.subarray(offset, Math.min(offset + INTEGRITY_BLOCK_SIZE, buf.length));
      blocks.push(crypto.createHash('sha256').update(slice).digest('hex'));
    }
  }
  return {
    algorithm: 'SHA256',
    hash,
    blockSize: INTEGRITY_BLOCK_SIZE,
    blocks,
  };
}

export function sha256File(filePath) {
  return withNoAsar(() => {
    const buf = fs.readFileSync(filePath);
    return crypto.createHash('sha256').update(buf).digest('hex');
  });
}

export function resolveDefaultAsarPath(platform = os.platform()) {
  if (platform === 'win32') {
    const candidates = [
      path.join(process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local'), 'Programs', 'Antigravity', 'resources', 'app.asar'),
      path.join(process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local'), 'Programs', 'antigravity', 'resources', 'app.asar'),
    ];
    return candidates.find((p) => withNoAsar(() => fs.existsSync(p))) || candidates[0];
  }
  if (platform === 'darwin') {
    return '/Applications/Antigravity.app/Contents/Resources/app.asar';
  }
  const linuxCandidates = [
    '/opt/Antigravity/resources/app.asar',
    '/usr/lib/antigravity/resources/app.asar',
  ];
  return linuxCandidates.find((p) => withNoAsar(() => fs.existsSync(p))) || linuxCandidates[0];
}

export function readAsarArchiveHeader(asarPath) {
  return withNoAsar(() => {
    const fd = fs.openSync(asarPath, 'r');
    try {
      const sizeBuf = Buffer.alloc(8);
      if (fs.readSync(fd, sizeBuf, 0, 8, 0) !== 8) {
        throw new Error('Unable to read ASAR header size');
      }
      const headerSize = sizeBuf.readUInt32LE(4);
      const headerBuf = Buffer.alloc(headerSize);
      if (fs.readSync(fd, headerBuf, 0, headerSize, 8) !== headerSize) {
        throw new Error('Unable to read ASAR header payload');
      }
      const strLen = headerBuf.readInt32LE(4);
      const headerString = headerBuf.subarray(8, 8 + strLen).toString('utf8');
      return {
        header: JSON.parse(headerString),
        headerSize,
        dataOffset: 8 + headerSize,
      };
    } finally {
      fs.closeSync(fd);
    }
  });
}

function findEntry(header, relPath) {
  const parts = relPath.replace(/\\/g, '/').replace(/^\/+/, '').split('/').filter(Boolean);
  let node = header;
  for (let i = 0; i < parts.length; i++) {
    if (!node || !node.files || !Object.prototype.hasOwnProperty.call(node.files, parts[i])) {
      return null;
    }
    node = node.files[parts[i]];
  }
  return node;
}

export function readAsarEntryBuffer(asarPath, relPath) {
  return withNoAsar(() => {
    const { header, dataOffset } = readAsarArchiveHeader(asarPath);
    const entry = findEntry(header, relPath);
    if (!entry || entry.files) return null;
    if (entry.size <= 0) return Buffer.alloc(0);
    if (entry.unpacked) {
      const unpackedPath = path.join(`${asarPath}.unpacked`, ...relPath.replace(/\\/g, '/').split('/'));
      return fs.readFileSync(unpackedPath);
    }
    const fd = fs.openSync(asarPath, 'r');
    try {
      const out = Buffer.alloc(entry.size);
      const offset = dataOffset + Number.parseInt(entry.offset, 10);
      fs.readSync(fd, out, 0, entry.size, offset);
      return out;
    } finally {
      fs.closeSync(fd);
    }
  });
}

function cloneHeader(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function collectPackedLeaves(node, prefix, list) {
  if (!node || !node.files) return;
  for (const [name, child] of Object.entries(node.files)) {
    const rel = prefix ? `${prefix}/${name}` : name;
    if (child.files) {
      collectPackedLeaves(child, rel, list);
    } else if (!child.link && !child.unpacked) {
      list.push({ rel, entry: child });
    }
  }
}

export function rebuildAsarWithEntries(sourceAsarPath, destAsarPath, replacements = {}, removals = []) {
  return withNoAsar(() => {
    const { header, dataOffset } = readAsarArchiveHeader(sourceAsarPath);
    const newHeader = cloneHeader(header);

    for (const rem of removals) {
      const parts = rem.replace(/\\/g, '/').replace(/^\/+/, '').split('/').filter(Boolean);
      if (parts.length === 1 && newHeader.files) {
        delete newHeader.files[parts[0]];
      }
    }

    for (const [relPath, buf] of Object.entries(replacements)) {
      const parts = relPath.replace(/\\/g, '/').replace(/^\/+/, '').split('/').filter(Boolean);
      let cursor = newHeader;
      for (let i = 0; i < parts.length - 1; i++) {
        cursor.files = cursor.files || {};
        cursor.files[parts[i]] = cursor.files[parts[i]] || { files: {} };
        cursor = cursor.files[parts[i]];
      }
      cursor.files = cursor.files || {};
      const leafName = parts[parts.length - 1];
      cursor.files[leafName] = {
        size: buf.length,
        offset: '0',
        integrity: computeFileIntegrity(buf),
      };
    }

    const leaves = [];
    collectPackedLeaves(newHeader, '', leaves);

    const fdIn = fs.openSync(sourceAsarPath, 'r');
    const chunks = [];
    let currentOffset = 0;
    try {
      for (const leaf of leaves) {
        let buf;
        if (Object.prototype.hasOwnProperty.call(replacements, leaf.rel)) {
          buf = replacements[leaf.rel];
        } else {
          const size = leaf.entry.size || 0;
          buf = Buffer.alloc(size);
          if (size > 0) {
            const srcPos = dataOffset + Number.parseInt(leaf.entry.offset, 10);
            fs.readSync(fdIn, buf, 0, size, srcPos);
          }
        }
        leaf.entry.offset = String(currentOffset);
        leaf.entry.size = buf.length;
        if (leaf.entry.integrity) {
          leaf.entry.integrity = computeFileIntegrity(buf);
        }
        chunks.push(buf);
        currentOffset += buf.length;
      }
    } finally {
      fs.closeSync(fdIn);
    }

    const { sizeBuf, headerBuf } = createHeaderBuffers(newHeader);
    const tempOut = `${destAsarPath}.tmp-${process.pid}-${Date.now()}`;
    const fdOut = fs.openSync(tempOut, 'w');
    try {
      fs.writeSync(fdOut, sizeBuf);
      fs.writeSync(fdOut, headerBuf);
      for (const c of chunks) {
        if (c.length > 0) fs.writeSync(fdOut, c);
      }
    } finally {
      fs.closeSync(fdOut);
    }

    fs.renameSync(tempOut, destAsarPath);
    return { asarSize: 8 + headerBuf.length + currentOffset };
  });
}

export function getDefaultBootloaderCode(bootPath = path.join(__dirname, BOOTLOADER_ENTRY)) {
  return fs.readFileSync(bootPath, 'utf8');
}

export function inspectBootloaderState(asarPath = resolveDefaultAsarPath(), expectedBootCode = null) {
  return withNoAsar(() => {
    if (!asarPath || !fs.existsSync(asarPath)) {
      return { exists: false, asarPath, active: false, upToDate: false, mainEntry: null, appVersion: null };
    }
    const pkgBuf = readAsarEntryBuffer(asarPath, 'package.json');
    const pkg = pkgBuf ? JSON.parse(pkgBuf.toString('utf8')) : {};
    const bootBuf = readAsarEntryBuffer(asarPath, BOOTLOADER_ENTRY);
    const bootStr = bootBuf ? bootBuf.toString('utf8') : '';
    const hasMarker = bootStr.includes(BOOTLOADER_MARKER);
    const active = pkg.main === BOOTLOADER_ENTRY && hasMarker;

    let upToDate = active;
    if (active && expectedBootCode) {
      const actualHash = crypto.createHash('sha256').update(bootStr, 'utf8').digest('hex');
      const expectedHash = crypto.createHash('sha256').update(expectedBootCode, 'utf8').digest('hex');
      upToDate = actualHash === expectedHash;
    }

    return {
      exists: true,
      asarPath,
      active,
      upToDate,
      mainEntry: pkg.main || null,
      appVersion: pkg.version || null,
      hasBackup: fs.existsSync(`${asarPath}.bak`),
      hasStaged: fs.existsSync(`${asarPath}.staged`),
    };
  });
}

function spawnDetachedExitSwapper(asarPath, stagedPath, targetPid) {
  try {
    const script = [
      "const fs = require('fs');",
      `const asarPath = ${JSON.stringify(asarPath)};`,
      `const stagedPath = ${JSON.stringify(stagedPath)};`,
      `const targetPid = ${Number(targetPid) || 0};`,
      'process.noAsar = true;',
      'function alive(pid) { if (!pid) return false; try { process.kill(pid, 0); return true; } catch { return false; } }',
      'let attempts = 0;',
      'const timer = setInterval(() => {',
      '  attempts++;',
      '  if (!alive(targetPid) || attempts > 3600) {',
      '    clearInterval(timer);',
      '    setTimeout(() => {',
      '      try { if (fs.existsSync(stagedPath)) { fs.copyFileSync(stagedPath, asarPath); fs.unlinkSync(stagedPath); } } catch {}',
      '      process.exit(0);',
      '    }, 450);',
      '  }',
      '}, 500);',
    ].join(' ');

    const child = spawn(process.execPath, ['-e', script], {
      detached: true,
      stdio: 'ignore',
      env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' },
    });
    child.unref();
    return true;
  } catch {
    return false;
  }
}

export function installBootloaderToAsar({
  asarPath = resolveDefaultAsarPath(),
  bootCode = getDefaultBootloaderCode(),
  pluginVersion = 'unknown',
  enableDevTools = false,
  parentPid = process.ppid,
} = {}) {
  return withNoAsar(() => {
    if (!asarPath || !fs.existsSync(asarPath)) {
      return { status: 'missing_asar', healed: false, restartRequired: false, asarPath };
    }

    const state = inspectBootloaderState(asarPath, bootCode);
    if (state.upToDate && !enableDevTools) {
      return {
        status: 'active',
        healed: false,
        restartRequired: false,
        appVersion: state.appVersion,
        asarPath,
      };
    }

    const backupPath = `${asarPath}.bak`;
    const metaPath = `${asarPath}.meta.json`;
    const isFreshOfficial = state.mainEntry === ORIGINAL_ENTRY && !state.active;

    if (isFreshOfficial || !fs.existsSync(backupPath)) {
      fs.copyFileSync(asarPath, backupPath);
      const asarSha256 = sha256File(backupPath);
      const metadata = {
        pluginVersion,
        appVersion: state.appVersion,
        mode: 'bootloader-v1',
        backedUpAt: new Date().toISOString(),
        asarSize: fs.statSync(backupPath).size,
        asarSha256,
      };
      fs.writeFileSync(metaPath, JSON.stringify(metadata, null, 2), 'utf8');
    }

    const pkgBuf = readAsarEntryBuffer(asarPath, 'package.json');
    if (!pkgBuf) {
      throw new Error('package.json not found inside app.asar');
    }
    const pkg = JSON.parse(pkgBuf.toString('utf8'));
    pkg.main = BOOTLOADER_ENTRY;

    const replacements = {
      'package.json': Buffer.from(JSON.stringify(pkg, null, 2) + '\n', 'utf8'),
      [BOOTLOADER_ENTRY]: Buffer.from(bootCode, 'utf8'),
    };

    if (enableDevTools) {
      const dbgBuf = readAsarEntryBuffer(asarPath, 'dist/debugConsole.js');
      if (dbgBuf) {
        const dbgCode = dbgBuf.toString('utf8').replace(
          /function isDebugConsoleEnabled\(\)\s*\{[\s\S]*?\}/,
          'function isDebugConsoleEnabled() { return true; }'
        );
        replacements['dist/debugConsole.js'] = Buffer.from(dbgCode, 'utf8');
      }
    }

    const stagedPath = `${asarPath}.staged`;
    rebuildAsarWithEntries(asarPath, stagedPath, replacements);

    try {
      fs.copyFileSync(stagedPath, asarPath);
      try { fs.unlinkSync(stagedPath); } catch {}
      return {
        status: 'healed_pending_restart',
        healed: true,
        restartRequired: true,
        appVersion: state.appVersion,
        asarPath,
      };
    } catch {
      spawnDetachedExitSwapper(asarPath, stagedPath, parentPid);
      return {
        status: 'staged_pending_exit',
        healed: true,
        restartRequired: true,
        appVersion: state.appVersion,
        asarPath,
      };
    }
  });
}

export function restoreOriginalAsar(asarPath = resolveDefaultAsarPath()) {
  return withNoAsar(() => {
    if (!asarPath || !fs.existsSync(asarPath)) {
      return { restored: false, reason: 'asar_missing' };
    }
    const backupPath = `${asarPath}.bak`;
    const metaPath = `${asarPath}.meta.json`;
    const stagedPath = `${asarPath}.staged`;
    if (fs.existsSync(stagedPath)) {
      try { fs.unlinkSync(stagedPath); } catch {}
    }

    if (fs.existsSync(backupPath)) {
      fs.copyFileSync(backupPath, asarPath);
      try { fs.unlinkSync(backupPath); } catch {}
      if (fs.existsSync(metaPath)) {
        try { fs.unlinkSync(metaPath); } catch {}
      }
      return { restored: true, method: 'backup' };
    }

    const state = inspectBootloaderState(asarPath);
    if (!state.active) {
      return { restored: false, reason: 'already_clean' };
    }

    const pkgBuf = readAsarEntryBuffer(asarPath, 'package.json');
    const pkg = pkgBuf ? JSON.parse(pkgBuf.toString('utf8')) : {};
    pkg.main = ORIGINAL_ENTRY;
    rebuildAsarWithEntries(
      asarPath,
      asarPath,
      { 'package.json': Buffer.from(JSON.stringify(pkg, null, 2) + '\n', 'utf8') },
      [BOOTLOADER_ENTRY]
    );
    return { restored: true, method: 'unwrapped' };
  });
}
