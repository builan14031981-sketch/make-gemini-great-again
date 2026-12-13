const fs = require('fs');
const path = require('path');
const vm = require('vm');
const os = require('os');
const { execSync, execFileSync } = require('child_process');
const asar = require('@electron/asar');

// 允许用环境变量指向临时 resources 目录做演练，默认是真实安装目录
const RES_DIR = process.env.MGGA_RES_DIR || path.join(process.env.LOCALAPPDATA, 'Programs', 'antigravity', 'resources');
const TARGET_ASAR = path.join(RES_DIR, 'app.asar');
const LIVE_PATCH_PATH = path.join(__dirname, '..', 'live_patch.js');
const ENGINE_PATH = path.join(__dirname, '..', 'i18n_engine.js');
const MARKER = '// =================== [MGGA 汉化引擎]';
const MAX_HEALTHY_MB = 10; // 超过这个体积说明 unpacked 被错误塞进包里

function withNoAsar(fn) {
  const prev = process.noAsar;
  process.noAsar = true;
  try { return fn(); } finally { process.noAsar = prev; }
}

function readJson(asarPath, inner) {
  try { asar.uncache(asarPath); } catch {}
  return JSON.parse(asar.extractFile(asarPath, inner).toString('utf8'));
}

function readText(asarPath, inner) {
  try { asar.uncache(asarPath); } catch {}
  return asar.extractFile(asarPath, inner).toString('utf8');
}

function dirSizeMB(dir) {
  try {
    let sum = 0;
    const walk = (d) => {
      for (const ent of fs.readdirSync(d, { withFileTypes: true })) {
        const full = path.join(d, ent.name);
        if (ent.isDirectory()) walk(full);
        else sum += fs.statSync(full).size;
      }
    };
    walk(dir);
    return sum / 1048576;
  } catch {
    return 0;
  }
}

// 官方版判定不能只看有没有 MGGA：还要排除「重复注册官方 IPC」「unpacked 被塞进包」的坏包，
// 否则会把坏包当基线备份，重建出来还是坏的。
function isOfficial(asarPath) {
  try {
    // asar 库会按路径缓存头信息；文件被重建后必须清缓存，否则按旧偏移读到错位内容
    try { asar.uncache(asarPath); } catch {}
    readJson(asarPath, 'package.json');
    const pre = readText(asarPath, 'dist/preload.js');
    const ipc = readText(asarPath, 'dist/ipcHandlers.js');
    if (pre.includes('[MGGA')) return false;
    if ((ipc.match(/ipcMain\.handle\('window:toggle-devtools'/g) || []).length > 1) return false;
    const sizeMB = fs.statSync(asarPath).size / 1048576;
    const unpackedMB = dirSizeMB(`${asarPath}.unpacked`);
    if (unpackedMB > 5 && sizeMB > unpackedMB) return false;
    return true;
  } catch {
    return false;
  }
}

function safeVersion(v) {
  return String(v || 'unknown').replace(/[^0-9A-Za-z._-]/g, '_');
}

function backupPathFor(version) {
  return path.join(RES_DIR, `app.asar.official-${safeVersion(version)}.bak`);
}

// 客户端主进程之外，Antigravity.exe 还被用作两类子进程：
//   --type=...   Electron 渲染/GPU/网络等子进程
//   --import=... SDK sidecar（node 模式，独立父进程，常驻）
// 旧实现用 imagename 匹配会把这些 sidecar 也当成「客户端正在运行」，
// 导致补丁拒绝重建（client-running），或 taskkill /IM 误杀其他会话的 sidecar。
const PS_LIST_MAIN = "Get-CimInstance Win32_Process -Filter \"Name='Antigravity.exe'\" | Where-Object { $_.CommandLine -notmatch '--type=|--import=' } | Select-Object -ExpandProperty ProcessId";

function listMainAppPids() {
  try {
    const out = execFileSync('powershell', ['-NoProfile', '-NonInteractive', '-Command', PS_LIST_MAIN], {
      encoding: 'utf8',
      timeout: 8000,
      windowsHide: true,
    });
    return out.split(/\s+/).map(Number).filter((n) => Number.isFinite(n) && n > 0);
  } catch {
    return [];
  }
}

function clientRunning() {
  return listMainAppPids().length > 0;
}

function inspect() {
  const state = {
    dir: RES_DIR,
    installedVersion: null,
    sizeMB: 0,
    official: false,
    patched: false,
    healthy: false,
    backup: null,
    backupValid: false,
    running: clientRunning(),
    issues: [],
  };
  if (!fs.existsSync(TARGET_ASAR)) {
    state.issues.push(`找不到 app.asar：${TARGET_ASAR}`);
    return state;
  }
  state.sizeMB = +(fs.statSync(TARGET_ASAR).size / 1048576).toFixed(2);
  // 同一进程里 asar 文件可能已被重建；先清掉按路径缓存的头信息
  try { asar.uncache(TARGET_ASAR); } catch {}
  try {
    state.installedVersion = readJson(TARGET_ASAR, 'package.json').version;
  } catch (e) {
    state.issues.push(`读不出 package.json：${e.message}`);
    return state;
  }
  try {
    const ipc = readText(TARGET_ASAR, 'dist/ipcHandlers.js');
    const pre = readText(TARGET_ASAR, 'dist/preload.js');
    const toggle = (ipc.match(/ipcMain\.handle\('window:toggle-devtools'/g) || []).length;
    const hasEngine = pre.includes(MARKER);
    const unpackedMB = dirSizeMB(`${TARGET_ASAR}.unpacked`);
    state.official = !pre.includes('[MGGA') && toggle <= 1 && !(unpackedMB > 5 && state.sizeMB > unpackedMB);
    state.patched = ipc.includes('mgga:get-live-patch') || pre.includes('[MGGA');
    if (state.patched && !hasEngine) state.issues.push('preload 缺少完整汉化引擎（旧版/残缺补丁）');
    if (toggle > 1) state.issues.push(`window:toggle-devtools 重复注册 ${toggle} 次（启动必崩）`);
    state._hasEngine = hasEngine;
    state._toggle = toggle;
  } catch (e) {
    state.issues.push(`读取包内文件失败：${e.message}`);
  }

  const bak = backupPathFor(state.installedVersion);
  if (fs.existsSync(bak)) {
    state.backup = bak;
    state.backupValid = isOfficial(bak);
    if (!state.backupValid) state.issues.push(`官方备份 ${path.basename(bak)} 已被污染`);
  }
  // 体积阈值按官方包动态放宽，避免未来版本正常变大被误判
  const officialMB = state.backupValid ? +(fs.statSync(bak).size / 1048576).toFixed(2) : 0;
  const maxMB = Math.max(MAX_HEALTHY_MB, officialMB * 1.6);
  if (state.sizeMB > maxMB) state.issues.push(`app.asar ${state.sizeMB}MB，unpacked 文件疑似被打进包内`);
  state.healthy = state.patched && state._hasEngine && state._toggle <= 1 && state.sizeMB <= maxMB;
  return state;
}

function ensureOfficialSource(log) {
  if (!fs.existsSync(TARGET_ASAR)) throw new Error(`找不到 app.asar：${TARGET_ASAR}`);
  const version = safeVersion(readJson(TARGET_ASAR, 'package.json').version);
  const backup = backupPathFor(version);

  if (fs.existsSync(backup)) {
    if (!isOfficial(backup)) {
      throw new Error(`官方备份 ${path.basename(backup)} 已被污染，不能当基线。请重新安装客户端或手动恢复。`);
    }
    log(`使用官方备份 v${version}`);
    return { version, source: backup };
  }
  if (!isOfficial(TARGET_ASAR)) {
    throw new Error(`当前 app.asar 已是补丁版，且缺少 v${version} 官方备份。请先恢复官方版。`);
  }
  withNoAsar(() => fs.copyFileSync(TARGET_ASAR, backup));
  log(`已备份官方 v${version} → ${path.basename(backup)}`);
  return { version, source: backup };
}

// 官方把 node_modules/chrome-devtools-mcp 等标为 unpacked；重打包必须保留，
// 否则文件被塞进 asar，子进程/原生模块按路径加载会失败。
function unpackPattern() {
  const root = `${TARGET_ASAR}.unpacked`;
  if (!fs.existsSync(root)) return null;
  const roots = new Set();
  const walk = (dir) => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) { walk(full); continue; }
      const rel = path.relative(root, full).split(path.sep);
      if (rel.length > 2 && rel[0] === 'node_modules') roots.add(`**/${rel[1]}/**`);
      else if (rel.length > 1) roots.add(`**/${rel[0]}/**`);
      else if (rel.length === 1) roots.add(rel[0]);
    }
  };
  walk(root);
  if (!roots.size) return null;
  const list = [...roots];
  return list.length === 1 ? list[0] : `{${list.join(',')}}`;
}

function injectIpc(workDir, log) {
  const file = path.join(workDir, 'dist', 'ipcHandlers.js');
  let code = fs.readFileSync(file, 'utf8');
  if (code.includes('mgga:get-live-patch')) return false;

  const regPos = code.indexOf('function registerIpcHandlers(');
  if (regPos < 0) throw new Error('ipcHandlers.js 结构变化：找不到 registerIpcHandlers');

  // 不能用 indexOf('{', regPos) 找函数体：2.32.1 起签名变成
  // registerIpcHandlers(storageManager, deps = {})，那样会命中默认值里的 '{'，
  // 把注入代码塞进参数列表，报 Unexpected token '.'。
  // 正确做法：从参数列表左括号开始做括号配平，配平之后再找第一个 '{'。
  const parenStart = code.indexOf('(', regPos);
  if (parenStart < 0) throw new Error('ipcHandlers.js 结构变化：找不到参数列表');
  let depth = 0;
  let parenEnd = -1;
  for (let i = parenStart; i < code.length; i++) {
    const ch = code[i];
    if (ch === '(') depth++;
    else if (ch === ')') {
      depth--;
      if (depth === 0) { parenEnd = i; break; }
    }
  }
  if (parenEnd < 0) throw new Error('ipcHandlers.js 结构变化：参数列表未闭合');
  const openBrace = code.indexOf('{', parenEnd);
  if (openBrace < 0) throw new Error('ipcHandlers.js 结构变化：找不到函数体左括号');
  const pendingPath = path.join(path.dirname(LIVE_PATCH_PATH), '.pending_repack');

  // 只注册自有通道。window:toggle-devtools 官方已注册，重复注册会让主进程启动即抛错。
  const injection = `
    // [MGGA 动态热重载外挂通道 + 外观持久化 + 安全更新准备]
    (() => {
        const _fs = require('fs');
        const _path = require('path');
        const _livePath = ${JSON.stringify(LIVE_PATCH_PATH)};
        const _pendingPath = ${JSON.stringify(pendingPath)};
        let _tmpSeq = 0;

        const getAppearanceDir = () => {
            const dir = _path.join(electron_1.app.getPath('userData'), 'mgga-appearance');
            if (!_fs.existsSync(dir)) {
                _fs.mkdirSync(dir, { recursive: true });
            }
            return dir;
        };

        const atomicWrite = (targetPath, content) => {
            const tmpPath = targetPath + '.' + process.pid + '.' + Date.now() + '.' + (++_tmpSeq) + '.tmp';
            try {
                _fs.writeFileSync(tmpPath, content, 'utf-8');
                _fs.renameSync(tmpPath, targetPath);
            } catch (err) {
                try { if (_fs.existsSync(tmpPath)) _fs.unlinkSync(tmpPath); } catch (_) {}
                throw err;
            }
        };

        const safeWallpaperId = (rawId) => {
            if (rawId === undefined) return 'current';
            if (typeof rawId !== 'string' || !/^[a-zA-Z0-9_-]{1,64}$/.test(rawId)) return null;
            return rawId;
        };

        electron_1.ipcMain.on('mgga:get-live-patch-sync', (event) => {
            try {
                event.returnValue = _fs.readFileSync(_livePath, 'utf-8');
            } catch (e) {
                event.returnValue = null;
            }
        });

        electron_1.ipcMain.handle('mgga:get-live-patch', async () => {
            try {
                return _fs.readFileSync(_livePath, 'utf-8');
            } catch (e) {
                return null;
            }
        });

        electron_1.ipcMain.on('mgga:appearance-load-sync', (event) => {
            try {
                const filePath = _path.join(getAppearanceDir(), 'state.json');
                event.returnValue = _fs.existsSync(filePath) ? _fs.readFileSync(filePath, 'utf-8') : null;
            } catch (e) {
                event.returnValue = null;
            }
        });

        electron_1.ipcMain.handle('mgga:appearance-save', async (_e, jsonStr) => {
            try {
                if (typeof jsonStr !== 'string') {
                    return { ok: false, error: 'jsonStr must be a string' };
                }
                const filePath = _path.join(getAppearanceDir(), 'state.json');
                atomicWrite(filePath, jsonStr);
                return { ok: true };
            } catch (e) {
                return { ok: false, error: e && e.message ? e.message : String(e) };
            }
        });

        electron_1.ipcMain.handle('mgga:appearance-wallpaper', async (_e, payload) => {
            try {
                const req = payload && typeof payload === 'object' ? payload : {};
                const op = req.op;
                const safeId = safeWallpaperId(req.id);
                if (!safeId) {
                    return op === 'get' ? null : { ok: false, error: 'invalid wallpaper id' };
                }
                const filePath = _path.join(getAppearanceDir(), 'wallpaper-' + safeId + '.dat');
                if (op === 'get') {
                    return _fs.existsSync(filePath) ? _fs.readFileSync(filePath, 'utf-8') : null;
                }
                if (op === 'set') {
                    if (typeof req.dataUrl !== 'string') {
                        return { ok: false, error: 'dataUrl must be a string' };
                    }
                    atomicWrite(filePath, req.dataUrl);
                    return { ok: true };
                }
                if (op === 'del') {
                    if (_fs.existsSync(filePath)) {
                        _fs.unlinkSync(filePath);
                    }
                    return { ok: true };
                }
                return { ok: false, error: 'unknown op' };
            } catch (e) {
                return payload && payload.op === 'get'
                    ? null
                    : { ok: false, error: e && e.message ? e.message : String(e) };
            }
        });

        electron_1.ipcMain.handle('mgga:prepare-quit-for-update', async () => {
            const stamp = String(Date.now());
            let quitConfirmCleared = false;
            try {
                atomicWrite(_pendingPath, stamp + '\\n');
            } catch (e) {
                return { ok: false, error: e && e.message ? e.message : String(e) };
            }
            try {
                const _utils = typeof utils_1 !== 'undefined' && utils_1
                    ? utils_1
                    : (() => { try { return require('./utils'); } catch (_) { return null; } })();
                if (_utils) {
                    if (typeof _utils.setShowQuitConfirmation === 'function') {
                        _utils.setShowQuitConfirmation(false);
                        quitConfirmCleared = true;
                    } else if ('showQuitConfirmation' in _utils) {
                        _utils.showQuitConfirmation = false;
                        quitConfirmCleared = true;
                    }
                }
            } catch (_) {}
            return { ok: true, timestamp: stamp, quitConfirmCleared };
        });
    })();
`;
  code = code.slice(0, openBrace + 1) + injection + code.slice(openBrace + 1);
  fs.writeFileSync(file, code, 'utf8');
  log('已注入 dist/ipcHandlers.js');
  return true;
}

function injectPreload(workDir, log) {
  const file = path.join(workDir, 'dist', 'preload.js');
  let code = fs.readFileSync(file, 'utf8');
  const idx = code.indexOf(MARKER);
  if (idx >= 0) code = code.slice(0, idx);

  const dict = fs.readFileSync(LIVE_PATCH_PATH, 'utf8');
  const engine = fs.readFileSync(ENGINE_PATH, 'utf8');

  const injection = `
${MARKER} ===================
// ---- [MGGA] 跨端口磁盘持久化与更新桥接 ----
(function () {
    try {
        const { ipcRenderer } = require('electron');
        const bridge = {
            loadAppearanceSync: () => ipcRenderer.sendSync('mgga:appearance-load-sync'),
            saveAppearance: (jsonStr) => ipcRenderer.invoke('mgga:appearance-save', jsonStr),
            wallpaperOp: (payload) => ipcRenderer.invoke('mgga:appearance-wallpaper', payload),
            prepareQuitForUpdate: () => ipcRenderer.invoke('mgga:prepare-quit-for-update'),
        };
        window.__MGGA_FS_BRIDGE = bridge;

        if (typeof document !== 'undefined' && document && typeof document.addEventListener === 'function') {
            const dispatchReply = (reqId, ok, result, error) => {
                if (reqId === undefined || reqId === null) return;
                try {
                    const detail = JSON.stringify({ reqId, ok, result, error });
                    const ev = typeof CustomEvent === 'function'
                        ? new CustomEvent('mgga:bridge-reply', { detail })
                        : null;
                    if (ev && typeof document.dispatchEvent === 'function') {
                        document.dispatchEvent(ev);
                    }
                } catch (_) {}
            };

            document.addEventListener('mgga:bridge-call', (event) => {
                let req = null;
                try {
                    const raw = event && event.detail;
                    req = typeof raw === 'string' ? JSON.parse(raw) : (raw && typeof raw === 'object' ? raw : null);
                } catch (_) {
                    return;
                }
                if (!req || typeof req.cmd !== 'string') return;
                const { reqId, cmd, payload } = req;

                try {
                    if (cmd === 'loadAppearanceSync') {
                        dispatchReply(reqId, true, bridge.loadAppearanceSync());
                    } else if (cmd === 'saveAppearance') {
                        Promise.resolve(bridge.saveAppearance(payload))
                            .then((res) => dispatchReply(reqId, true, res))
                            .catch((err) => dispatchReply(reqId, false, undefined, err && err.message ? err.message : String(err)));
                    } else if (cmd === 'wallpaperOp') {
                        Promise.resolve(bridge.wallpaperOp(payload))
                            .then((res) => dispatchReply(reqId, true, res))
                            .catch((err) => dispatchReply(reqId, false, undefined, err && err.message ? err.message : String(err)));
                    } else if (cmd === 'prepareQuitForUpdate') {
                        Promise.resolve(bridge.prepareQuitForUpdate())
                            .then((res) => dispatchReply(reqId, true, res))
                            .catch((err) => dispatchReply(reqId, false, undefined, err && err.message ? err.message : String(err)));
                    } else {
                        dispatchReply(reqId, false, undefined, 'unknown cmd: ' + cmd);
                    }
                } catch (err) {
                    dispatchReply(reqId, false, undefined, err && err.message ? err.message : String(err));
                }
            });
        }
    } catch (e) {
        console.error('[MGGA] fs bridge init error:', e.message);
    }
})();
// ---- [MGGA] 同步直载磁盘最新 live_patch.js（缺失/空时回退打包快照） ----
(function () {
    try {
        const { ipcRenderer } = require('electron');
        let diskCode = null;
        try {
            diskCode = ipcRenderer.sendSync('mgga:get-live-patch-sync');
        } catch (syncErr) {
            console.warn('[MGGA] sync live patch load error:', syncErr && syncErr.message ? syncErr.message : syncErr);
        }
        if (typeof diskCode === 'string' && diskCode.trim().length > 0) {
            window.__MGGA_BOOTSTRAPPED_FROM_DISK = true;
            new Function('window', 'document', diskCode)(window, document);
        } else {
            window.__MGGA_BOOTSTRAPPED_FROM_DISK = false;
            new Function('window', 'document', ${JSON.stringify(dict)})(window, document);
        }
    } catch (e) {
        console.error('[MGGA] dict inject error:', e.message);
    }
})();
${engine}

// ---- [MGGA] 原生右键菜单翻译 ----
(function () {
    try {
        const { ipcRenderer } = require('electron');
        if (ipcRenderer.__mggaMenuPatched) return;
        ipcRenderer.__mggaMenuPatched = true;
        const origInvoke = ipcRenderer.invoke.bind(ipcRenderer);
        const mapItems = (items) => {
            if (!Array.isArray(items)) return items;
            return items.map((item) => {
                if (!item || typeof item !== 'object') return item;
                const copy = { ...item };
                if (typeof copy.label === 'string' && typeof window.__MGGA_T === 'function') {
                    const t = window.__MGGA_T(copy.label);
                    if (t && t !== copy.label) copy.label = t;
                }
                if (Array.isArray(copy.items)) copy.items = mapItems(copy.items);
                if (Array.isArray(copy.submenu)) copy.submenu = mapItems(copy.submenu);
                return copy;
            });
        };
        ipcRenderer.invoke = function (channel, ...args) {
            if (channel === 'window:show-context-menu' && args.length) {
                try { args[0] = mapItems(args[0]); } catch (e) {}
            }
            return origInvoke(channel, ...args);
        };
    } catch (e) {
        console.error('[MGGA] context menu hook error:', e.message);
    }
})();
// =================== [MGGA END] ===================
`;
  fs.writeFileSync(file, code + injection, 'utf8');
  log('已注入 dist/preload.js（汉化引擎 + 右键菜单）');
}

function validateBuild(workDir) {
  const ipc = fs.readFileSync(path.join(workDir, 'dist', 'ipcHandlers.js'), 'utf8');
  const preload = fs.readFileSync(path.join(workDir, 'dist', 'preload.js'), 'utf8');

  new vm.Script(ipc, { filename: 'ipcHandlers.js' });
  new vm.Script(preload, { filename: 'preload.js' });

  const count = (ipc.match(/ipcMain\.handle\('window:toggle-devtools'/g) || []).length;
  if (count > 1) {
    throw new Error(`window:toggle-devtools 被注册了 ${count} 次（最多 1 次），启动必崩白屏。`);
  }
  const requiredIpc = [
    'mgga:get-live-patch-sync',
    'mgga:get-live-patch',
    'mgga:appearance-load-sync',
    'mgga:appearance-save',
    'mgga:appearance-wallpaper',
    'mgga:prepare-quit-for-update',
  ];
  for (const ch of requiredIpc) {
    if (!ipc.includes(ch)) {
      throw new Error(`ipcHandlers.js 缺少通道 ${ch}`);
    }
  }
  if (!preload.includes(MARKER)) {
    throw new Error('汉化引擎未写入 preload.js');
  }
  if (!preload.includes('__MGGA_FS_BRIDGE') || !preload.includes('mgga:get-live-patch-sync')) {
    throw new Error('preload.js 缺少同步热载或外观持久化桥接');
  }
}

/**
 * 唯一的 asar 打包入口。
 * @returns {Promise<{ok:boolean, action:string, reason?:string, sizeMB?:number}>}
 *   action: healthy | rebuilt | dry-run | failed
 */
async function patchAsar(options = {}) {
  const isSilent = options.silent || process.argv.includes('--silent');
  const log = (...args) => { if (!isSilent) console.log('[MGGA Patch]', ...args); };
  const force = options.force || process.argv.includes('--force');
  const dryRun = options.dryRun || process.argv.includes('--dry-run');

  if (!fs.existsSync(LIVE_PATCH_PATH) || !fs.existsSync(ENGINE_PATH)) {
    log('缺少 live_patch.js / i18n_engine.js');
    return { ok: false, action: 'failed', reason: 'assets-missing' };
  }

  if (!force && !dryRun) {
    const st = inspect();
    if (st.healthy) {
      log('当前 app.asar 补丁健康，无需处理');
      return { ok: true, action: 'healthy', sizeMB: st.sizeMB };
    }
    if (st.patched) log('检测到损坏/过期的旧补丁，将从官方备份重建');
  }

  if (!options.skipRunningCheck && !process.env.MGGA_RES_DIR && clientRunning()) {
    log('客户端正在运行，先退出再打补丁（避免写文件失败/坏包）');
    return { ok: false, action: 'failed', reason: 'client-running' };
  }

  const { version, source } = ensureOfficialSource(log);

  const work = fs.mkdtempSync(path.join(os.tmpdir(), 'mgga-asar-'));
  const out = path.join(os.tmpdir(), `mgga-app-${Date.now()}.bin`);
  let archive = null;
  let deployed = false;

  try {
    archive = path.join(os.tmpdir(), `mgga-official-${Date.now()}.bin`);
    withNoAsar(() => fs.copyFileSync(source, archive));

    const unpackedSrc = `${TARGET_ASAR}.unpacked`;
    const unpackedDst = `${archive}.unpacked`;
    if (fs.existsSync(unpackedSrc)) {
      try {
        fs.symlinkSync(unpackedSrc, unpackedDst, 'junction');
      } catch {
        try { fs.cpSync(unpackedSrc, unpackedDst, { recursive: true }); } catch {}
      }
    }

    log(`解包官方 v${version}…`);
    asar.extractAll(archive, work);
    injectIpc(work, log);
    injectPreload(work, log);
    validateBuild(work);

    const unpack = unpackPattern();
    if (unpack) log(`保留 unpacked 标记：${unpack}`);
    log('封包…');
    await asar.createPackageWithOptions(work, out, unpack ? { unpack } : {});
    const sizeMB = +(fs.statSync(out).size / 1048576).toFixed(2);

    if (dryRun) {
      log(`演练完成：${sizeMB}MB（未部署）`);
      return { ok: true, action: 'dry-run', sizeMB };
    }

    log(`部署到客户端（${sizeMB}MB）…`);
    withNoAsar(() => fs.copyFileSync(out, TARGET_ASAR));
    deployed = true;
    log('部署完成');
    return { ok: true, action: 'rebuilt', sizeMB };
  } catch (e) {
    log('失败：', e.message);
    if (deployed) {
      try {
        withNoAsar(() => fs.copyFileSync(source, TARGET_ASAR));
        log('已回滚官方 asar');
      } catch (e2) {
        log(`回滚失败：${e2.message}（请手动用 ${path.basename(source)} 覆盖 app.asar）`);
      }
    }
    return { ok: false, action: 'failed', reason: e.message };
  } finally {
    try { fs.rmSync(work, { recursive: true, force: true }); } catch {}
    try { fs.rmSync(out, { force: true }); } catch {}
    try { fs.rmSync(`${out}.unpacked`, { recursive: true, force: true }); } catch {}
    // 临时解包目录旁的 junction 只删链接本身，绝不递归
    if (archive && fs.existsSync(`${archive}.unpacked`)) {
      try { fs.unlinkSync(`${archive}.unpacked`); }
      catch { try { fs.rmdirSync(`${archive}.unpacked`); } catch {} }
    }
    try { if (archive) fs.rmSync(archive, { force: true }); } catch {}
  }
}

/** 用当前版本的官方备份还原 */
function restoreOfficial(log = console.log) {
  if (!fs.existsSync(TARGET_ASAR)) throw new Error(`找不到 app.asar：${TARGET_ASAR}`);
  const version = safeVersion(readJson(TARGET_ASAR, 'package.json').version);
  const backup = backupPathFor(version);
  if (!fs.existsSync(backup)) throw new Error(`缺少 v${version} 的官方备份`);
  if (!isOfficial(backup)) throw new Error(`官方备份 ${path.basename(backup)} 已被污染`);
  withNoAsar(() => fs.copyFileSync(backup, TARGET_ASAR));
  log(`已还原官方 v${version}`);
  return backup;
}

if (require.main === module) {
  patchAsar()
    .then((r) => process.exit(r.ok ? 0 : 1))
    .catch((err) => { console.error('[MGGA Patch ERROR]:', err); process.exit(1); });
}

module.exports = { patchAsar, restoreOfficial, inspect, clientRunning, listMainAppPids, injectIpc, injectPreload, validateBuild, RES_DIR, TARGET_ASAR };
