/**
 * MGGA 唯一稳定的补丁入口
 *
 *   node patch.js              检查 → 需要时重建 → 启动客户端
 *   node patch.js --check      只体检，不改任何文件
 *   node patch.js --force      忽略健康状态，强制重建
 *   node patch.js --dry-run    只打包到临时目录，不部署
 *   node patch.js --restore    用官方备份还原（去掉汉化）
 *   node patch.js --no-launch  做完不启动客户端
 *
 * 规则：
 *   1. 永远从「当前版本的官方备份」解包，不在补丁包上二次加工
 *   2. 只注册 mgga 自有 IPC，绝不碰官方已注册的 channel
 *   3. 重打包保留 unpacked 标记
 *   4. 封包前语法/重复注册校验，部署失败自动回滚
 *   5. 所有动作写 logs/patch-YYYY-MM-DD.log
 */
const fs = require('fs');
const path = require('path');
const http = require('http');
const https = require('https');
const { spawn, execFileSync } = require('child_process');
const core = require('./tools/patch_asar');

const RES_DIR = core.RES_DIR;
const EXE = path.join(path.dirname(RES_DIR), 'Antigravity.exe');
const USER_DATA = path.join(process.env.APPDATA || '', 'Antigravity');
const MAIN_LOG = path.join(USER_DATA, 'logs', 'main.log');
const NO_PROXY = 'localhost,127.0.0.1,::1';

// Chromium 保留端口：窗口用这些端口会直接 ERR_UNSAFE_PORT 白屏
const BLOCKED_PORTS = new Set([
  2049, 3659, 4045, 5060, 5061, 6000, 6566,
  6665, 6666, 6667, 6668, 6669, 6697, 10080,
]);
function isBlockedPort(port) {
  return port < 1024 ? port !== 80 && port !== 443 : BLOCKED_PORTS.has(port);
}

const args = new Set(process.argv.slice(2));
const CHECK = args.has('--check');
const FORCE = args.has('--force');
const DRY = args.has('--dry-run');
const RESTORE = args.has('--restore');
const NO_LAUNCH = args.has('--no-launch');
const SILENT = args.has('--silent');

const logDir = path.join(__dirname, 'logs');
const stamp = (() => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
})();
const logFile = path.join(logDir, `patch-${stamp}.log`);
fs.mkdirSync(logDir, { recursive: true });

function log(msg) {
  const line = `[${new Date().toLocaleString('zh-CN', { hour12: false })}] ${msg}`;
  try { fs.appendFileSync(logFile, line + '\n'); } catch {}
  if (!SILENT) console.log(msg);
}

function sleepSync(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function readSystemProxy() {
  const key = 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings';
  try {
    const en = execFileSync('reg', ['query', key, '/v', 'ProxyEnable'], { encoding: 'utf8' });
    if (!/0x1/.test(en)) return null;
    const srv = execFileSync('reg', ['query', key, '/v', 'ProxyServer'], { encoding: 'utf8' });
    const m = srv.match(/ProxyServer\s+REG_SZ\s+(.+)/);
    let v = m && m[1].trim();
    if (!v) return null;
    if (v.includes('=')) {
      const parts = Object.fromEntries(v.split(';').map((s) => s.split('=')));
      v = parts.https || parts.http || null;
    }
    if (!v) return null;
    return /^https?:\/\//.test(v) ? v : `http://${v}`;
  } catch {
    return null;
  }
}

function stopClient() {
  if (process.env.MGGA_RES_DIR) return true; // 演练目录不碰真实客户端
  if (!core.clientRunning()) return true;
  log('关闭正在运行的反重力…');
  // 只按主进程 PID 结束（含其子进程树）。绝不能用 taskkill /IM Antigravity.exe：
  // 同名进程还包括 SDK sidecar（--import=…），误杀会打断其他窗口/会话的 agent。
  const kill = (force) => {
    for (const pid of core.listMainAppPids()) {
      try {
        execFileSync('taskkill', ['/PID', String(pid), ...(force ? ['/F'] : []), '/T'], { stdio: 'ignore' });
      } catch {}
    }
  };
  // 优雅退出优先：/F 强杀会打断 Chromium leveldb 落盘，
  // 后果是 localStorage 整块丢失——登录态、外观配置、方案选择全没（表现为反复要求重新登录）。
  kill(false);
  for (let i = 0; i < 20; i++) {
    if (!core.clientRunning()) return true;
    sleepSync(400);
  }
  log('优雅退出超时，改为强制结束');
  kill(true);
  for (let i = 0; i < 20; i++) {
    if (!core.clientRunning()) return true;
    sleepSync(400);
  }
  return !core.clientRunning();
}

function launchClient() {
  if (!fs.existsSync(EXE)) {
    log(`找不到客户端：${EXE}，跳过启动`);
    return false;
  }
  const env = { ...process.env };
  // 继承自终端/IDE 的这两个变量会让打包 Electron 以纯 node 模式退出
  delete env.ELECTRON_RUN_AS_NODE;
  delete env.NODE_OPTIONS;
  env.NO_PROXY = NO_PROXY;
  env.no_proxy = NO_PROXY;
  const proxy = readSystemProxy();
  if (proxy) {
    env.HTTP_PROXY = proxy; env.HTTPS_PROXY = proxy;
    env.http_proxy = proxy; env.https_proxy = proxy;
    log(`带代理启动：${proxy}`);
  } else {
    log('未检测到系统代理，客户端可能连不上 Google');
  }
  // 2.34.0 官方已不带调试端口启动，导致汉化维护工具（漏翻审计/面板注入/双世界同步）
  // 全部连不上。这里主动开一个「随机端口」调试通道：=0 由系统分配并写入 DevToolsActivePort，
  // 只监听 127.0.0.1，不对外暴露。
  const child = spawn(EXE, ['--remote-debugging-port=0'], { detached: true, stdio: 'ignore', env, windowsHide: false });
  child.on('error', (e) => log(`启动失败：${e.message}`));
  child.unref();
  return true;
}

function readDevToolsPort() {
  try {
    const txt = fs.readFileSync(path.join(USER_DATA, 'DevToolsActivePort'), 'utf8');
    const n = Number(txt.split(/\r?\n/)[0].trim());
    return Number.isFinite(n) ? n : 0;
  } catch {
    return 0;
  }
}

// ---- 就绪判据（2.34.0 起必需） ----
// 2.34.0 官方客户端不再带 --remote-debugging-port 启动，DevToolsActivePort 根本不会生成。
// 旧判定把「就绪」绑死在 CDP 上，于是主进程/LS/UI 全部正常也永远等不到信号，
// 90 秒后自己把好包回滚（2026-11-22 实测：15:48 三次启动日志全部正常却判失败）。
// 官方每次启动都会往 main.log 写 "Local: http(s)://127.0.0.1:<port>/"，这是跨版本稳定契约。
function logSize() {
  try { return fs.statSync(MAIN_LOG).size; } catch { return 0; }
}

function parseUiPortFromLog(fromOffset) {
  try {
    const size = fs.statSync(MAIN_LOG).size;
    if (!size || size <= fromOffset) return null;
    const len = Math.min(size - fromOffset, 262144);
    const buf = Buffer.alloc(len);
    const fd = fs.openSync(MAIN_LOG, 'r');
    try { fs.readSync(fd, buf, 0, len, size - len); } finally { fs.closeSync(fd); }
    const hits = [...buf.toString('utf8').matchAll(/Local:\s+(https?):\/\/127\.0\.0\.1:(\d+)\//g)];
    if (!hits.length) return null;
    const last = hits[hits.length - 1];
    const port = Number(last[2]);
    const protocol = `${last[1]}:`;
    return Number.isFinite(port) && port > 0 ? { port, protocol } : null;
  } catch {
    return null;
  }
}

// 2.40.0+ UI 走 http，2.34-2.38 走 https 自签名证书；能拿到任何响应即视为前端服务已起
function probeUiOnce(port, protocol) {
  return new Promise((resolve) => {
    const isHttps = protocol === 'https:';
    const client = isHttps ? https : http;
    const opts = {
      host: '127.0.0.1', port, path: '/', method: 'GET',
      timeout: 2500,
      ...(isHttps ? { rejectUnauthorized: false } : {}),
    };
    const req = client.request(opts, (res) => {
      res.resume();
      resolve(true);
    });
    req.on('error', () => resolve(false));
    req.on('timeout', () => { req.destroy(); resolve(false); });
    req.end();
  });
}

async function probeUi(port, protocol) {
  if (protocol === 'http:' || protocol === 'https:') {
    return probeUiOnce(port, protocol);
  }
  return (await probeUiOnce(port, 'http:')) || (await probeUiOnce(port, 'https:'));
}

function httpGetJson(url, timeout = 2000) {
  return new Promise((resolve, reject) => {
    const req = http.get(url, { timeout }, (res) => {
      let data = '';
      res.setEncoding('utf8');
      res.on('data', (c) => { data += c; });
      res.on('end', () => {
        try { resolve(JSON.parse(data)); } catch (e) { reject(e); }
      });
    });
    req.on('timeout', () => req.destroy(new Error('timeout')));
    req.on('error', reject);
  });
}

// 就绪判定（双通道）：
//   通道 1 CDP：DevToolsActivePort 存在且 /json/list 有 page（2.33 及更早）
//   通道 2 main.log：解析 "Local: http(s)://127.0.0.1:<port>/"，再 HTTP(S) 探测（2.34.0+ 主路径）
async function waitFrontendPort(timeoutMs, logOffset = 0) {
  const deadline = Date.now() + timeoutMs;
  let probedPort = 0;
  let lastProbeAt = 0;

  while (Date.now() < deadline) {
    const cdpPort = readDevToolsPort();
    if (cdpPort > 0) {
      try {
        const list = await httpGetJson(`http://127.0.0.1:${cdpPort}/json/list`, 2000);
        const page = (Array.isArray(list) ? list : []).find((t) => t.type === 'page');
        const m = page && String(page.url || '').match(/^(https?):\/\/127\.0\.0\.1:(\d+)\//);
        if (m && Number(m[2]) > 0) {
          const port = Number(m[2]);
          if (isBlockedPort(port)) {
            log(`前端端口 ${port} 在 Chromium 保留列表内，加载会被拒（ERR_UNSAFE_PORT），判定启动失败`);
            return 0;
          }
          return port;
        }
      } catch {}
    }

    const logTarget = parseUiPortFromLog(logOffset);
    if (logTarget && logTarget.port > 0) {
      const { port: logPort, protocol: logProtocol } = logTarget;
      if (isBlockedPort(logPort)) {
        log(`前端端口 ${logPort} 在 Chromium 保留列表内，加载会被拒（ERR_UNSAFE_PORT），判定启动失败`);
        return 0;
      }
      // 端口刚变或距上次探测超过 1.5 秒才探，避免把 30 秒窗口耗在串行探测上
      const now = Date.now();
      if (logPort !== probedPort || now - lastProbeAt > 1500) {
        probedPort = logPort;
        lastProbeAt = now;
        if (await probeUi(logPort, logProtocol)) return logPort;
      }
    }

    await new Promise((r) => setTimeout(r, 400));
  }
  return 0;
}

// 启动并等待前端；端口被 Chromium 拒掉时自动重来（官方端口每次启动随机，重试即可避开）
async function launchAndWait(timeoutMs = 30000, tries = 3) {
  for (let i = 1; i <= tries; i++) {
    const logOffset = logSize();
    launchClient();
    const port = await waitFrontendPort(timeoutMs, logOffset);
    if (port) return port;
    if (i < tries) {
      log(`前端未就绪，重启重试（${i}/${tries}）…`);
      stopClient();
    }
  }
  return 0;
}

function printStatus(st) {
  log(`安装目录：${RES_DIR}`);
  log(`版本：${st.installedVersion || '未知'} ｜ 体积：${st.sizeMB}MB`);
  log(`状态：${st.official ? '官方原版' : st.healthy ? '补丁健康' : '补丁异常'}`);
  log(`官方备份：${st.backup ? `${path.basename(st.backup)}（${st.backupValid ? '有效' : '已污染'}）` : '缺失'}`);
  log(`客户端：${st.running ? '正在运行' : '未运行'}`);
  if (st.issues.length) {
    for (const it of st.issues) log(`问题：${it}`);
  }
}

async function main() {
  log('========== MGGA patch ==========');
  const st = core.inspect();

  if (CHECK) {
    printStatus(st);
    if (st.healthy) { log('结论：一切正常'); return 0; }
    if (st.patched) { log('结论：补丁损坏，需要重建'); return 3; }
    if (st.issues.length) { log('结论：当前包异常，需要用官方备份重建或重装客户端'); return 3; }
    log('结论：需要打补丁'); return 2;
  }

  if (RESTORE) {
    if (!st.backup || !st.backupValid) {
      log('没有可用的官方备份，未做任何改动');
      return 3;
    }
    if (!stopClient()) { log('无法关闭客户端，中止'); return 3; }
    try {
      core.restoreOfficial(log);
    } catch (e) {
      log(`还原失败：${e.message}`);
      return 3;
    }
    if (!NO_LAUNCH) {
      const port = await launchAndWait(30000);
      log(port ? `官方版已启动，前端端口 ${port}` : '官方版已启动，但前端端口未就绪');
    }
    return 0;
  }

  if (!st.patched && !st.backup && !st.official) {
    printStatus(st);
    log('无法自愈：既不是官方版，也没有官方备份。请重新安装客户端。');
    return 3;
  }

  if (DRY) {
    const r = await core.patchAsar({ dryRun: true, skipRunningCheck: true, silent: SILENT });
    log(r.ok ? `演练成功：${r.sizeMB}MB` : `演练失败：${r.reason}`);
    return r.ok ? 0 : 1;
  }

  if (st.healthy && !FORCE) {
    printStatus(st);
    log('补丁健康，无需重建');
    if (!NO_LAUNCH && !st.running) {
      const port = await launchAndWait(30000);
      log(port ? `客户端已启动，前端端口 ${port}` : '客户端已启动，但前端端口未就绪');
    }
    return 0;
  }

  printStatus(st);
  if (!stopClient()) { log('无法关闭客户端，中止'); return 3; }

  const r = await core.patchAsar({ force: FORCE, skipRunningCheck: true, silent: SILENT });
  if (!r.ok) {
    log(`重建失败：${r.reason}`);
    if (st.backupValid && !NO_LAUNCH) {
      log('尝试回滚官方版并启动…');
      try {
        core.restoreOfficial(log);
        const off = logSize();
        launchClient();
        await waitFrontendPort(30000, off);
      } catch (e) {
        log(`回滚失败：${e.message}`);
      }
    }
    return 1;
  }
  log(`重建完成：${r.sizeMB}MB`);

  if (NO_LAUNCH) return 0;
  const port = await launchAndWait(30000);
  if (!port) {
    log('启动后前端端口未就绪，回滚官方版…');
    try {
      stopClient();
      core.restoreOfficial(log);
      const off = logSize();
      launchClient();
      await waitFrontendPort(20000, off);
      log('已回滚官方版并重启');
    } catch (e) {
      log(`回滚失败：${e.message}`);
    }
    return 1;
  }
  log(`客户端已启动，前端端口 ${port}`);
  return 0;
}

main().then((code) => process.exit(code)).catch((e) => {
  log(`未捕获异常：${e.stack || e.message}`);
  process.exit(1);
});
