/**
 * 更新后一键重打补丁 —— 明天开机后跑这一个
 *
 *   node tools/relaunch_after_update.js            先体检 → 需要时关闭客户端重建 → 重新启动
 *   node tools/relaunch_after_update.js --yes      不倒数等待，直接干
 *   node tools/relaunch_after_update.js --no-start 打完不启动客户端
 *   node tools/relaunch_after_update.js --check    只体检，什么都不动
 *
 * 为什么需要它：Antigravity 每次官方升级都会覆盖 resources/app.asar，
 * 补丁是打包时写进 asar 的快照，所以升级后必然丢失，必须重打。
 *
 * 安全边界：
 *   1. 只操作 resources/app.asar，不碰程序其它文件
 *   2. 重打前必须客户端已退出（否则写文件会失败/出坏包）
 *   3. 从「当前版本」的官方备份重建，跨版本自动新建 2.31.x 备份
 *   4. 打包失败自动回滚官方 asar（patch_asar.js 内置）
 *   5. 全程只读体检 + 单文件替换，不删任何用户数据
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn, spawnSync, execSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const core = require('./patch_asar');

const argv = process.argv.slice(2);
const YES = argv.includes('--yes');
const NO_START = argv.includes('--no-start');
const CHECK_ONLY = argv.includes('--check');

const EXE = path.join(path.dirname(core.RES_DIR), 'Antigravity.exe');
const LNK = path.join(os.homedir(), 'Desktop', 'Antigravity.lnk');

const line = (s) => console.log(s || '');

function killClient() {
  // 只按主进程 PID 结束（含子进程树）。/IM Antigravity.exe 会误杀 SDK sidecar（--import=…）。
  const pids = core.listMainAppPids();
  if (!pids.length) return 'graceful';
  // 必须优雅退出优先：/F 强杀会打断 Chromium 的 leveldb 落盘，
  // 后果是 localStorage 整块丢失 —— 登录态、外观配置、方案选择全没。
  // 先发 WM_CLOSE（taskkill 不带 /F），等它自己退；等不到才强杀。
  for (const pid of pids) {
    try { execSync(`taskkill /PID ${pid} /T`, { stdio: 'ignore' }); } catch {}
  }
  if (waitGone(8000)) return 'graceful';
  for (const pid of core.listMainAppPids()) {
    try { execSync(`taskkill /PID ${pid} /F /T`, { stdio: 'ignore' }); } catch {}
  }
  if (waitGone(8000)) return 'forced';
  return 'failed';
}

function waitGone(timeoutMs = 15000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeoutMs) {
    if (!core.clientRunning()) return true;
    const wait = Date.now();
    while (Date.now() - wait < 500) { /* 忙等 0.5s，避免起额外进程 */ }
  }
  return !core.clientRunning();
}

// 客户端启动时要连 Google 校验登录态（tokeninfo / loadCodeAssist），
// 不带代理会 context deadline exceeded，然后卡在 loading spinner 上——不是白屏，是等认证超时。
// 所以启动前必须自己探一个活着的本地代理，不依赖宿主或用户环境变量。
function pickProxy() {
  const ports = ['10808', '10809', '7890', '7891', '7897', '1080', '8080'];
  try {
    const out = execSync('netstat -ano -p TCP', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    const lines = out.split(/\r?\n/);
    for (const p of ports) {
      const needle = '127.0.0.1:' + p;
      // 用字符串匹配而不是正则：netstat 一列对齐靠多个空格，正则里 \\s 在多层转义下容易写错。
      if (lines.some((l) => l.includes(needle) && l.includes('LISTENING'))) {
        return 'http://127.0.0.1:' + p;
      }
    }
  } catch {}
  return null;
}

function startClient() {
  if (!fs.existsSync(EXE)) {
    line(`[!] 找不到客户端：${EXE}`);
    return false;
  }
  // 从 WorkBuddy / 各类终端会话继承来的这两个变量会让 Electron 应用启动即静默退出
  // （EXIT=0、不写日志、进程立刻消失），必须清掉再拉起。
  const env = { ...process.env };
  delete env.ELECTRON_RUN_AS_NODE;
  delete env.NODE_OPTIONS;
  const proxy = pickProxy();
  if (proxy) {
    env.HTTP_PROXY = proxy;
    env.HTTPS_PROXY = proxy;
    env.NO_PROXY = 'localhost,127.0.0.1,::1';
    line(`[*] 已带上代理 ${proxy}`);
  } else {
    line('[!] 没探到本地代理端口。若客户端卡在转圈，先开代理再重启。');
  }
  spawn(EXE, [], { detached: true, stdio: 'ignore', windowsHide: false, env }).unref();
  line(`[*] 已启动客户端`);
  return true;
}

function report(st) {
  line('');
  line('  安装目录      : ' + st.dir);
  line('  当前版本      : ' + (st.installedVersion || '未知'));
  line('  asar 体积     : ' + st.sizeMB + ' MB');
  line('  官方原版      : ' + (st.official ? '是' : '否'));
  line('  已打补丁      : ' + (st.patched ? '是' : '否'));
  line('  补丁健康      : ' + (st.healthy ? '是' : '否'));
  line('  当前版本备份  : ' + (st.backup ? path.basename(st.backup) + (st.backupValid ? '（有效）' : '（已污染！）') : '无'));
  line('  客户端运行中  : ' + (st.running ? '是' : '否'));
  if (st.issues && st.issues.length) {
    line('  问题：');
    st.issues.forEach((i) => line('    - ' + i));
  }
  line('');
}

line('');
line('============================================================');
line('  MGGA - Antigravity 更新后重打补丁');
line('============================================================');

let st = core.inspect();
line('');
line('[1/4] 当前状态');
report(st);

if (CHECK_ONLY) {
  line('（--check 模式，到此为止，未改动任何文件）');
  process.exit(st.healthy ? 0 : 2);
}

if (st.healthy && st.patched) {
  line('[√] 补丁已就绪，不需要重打。');
  if (!st.running) {
    line('    客户端当前没在运行。');
    if (!NO_START && YES) startClient();
    else if (!NO_START) {
      line('    需要我帮你启动吗？直接再跑一次并加 --yes 即可。');
    }
  }
  process.exit(0);
}

if (!st.running && st.healthy) {
  line('[√] 无需处理。');
  process.exit(0);
}

line('[2/4] 准备关闭客户端');
if (st.running) {
  line('      客户端正在运行，3 秒后强制关闭（未保存的对话请注意）');
  if (!YES) {
    for (let i = 3; i >= 1; i--) {
      line('      ' + i + '...');
      const t = Date.now();
      while (Date.now() - t < 900) { /* 忙等，避免起子进程 */ }
    }
  }
  const how = killClient();
  line(
    how === 'graceful'
      ? '      已优雅退出'
      : how === 'forced'
      ? '      [!] 已强制关闭（若之前有未保存配置可能丢失）'
      : '      [!] 关不掉，继续尝试打包（可能失败）'
  );
  st = core.inspect();
} else {
  line('      客户端未运行，无需关闭');
}

line('');
line('[3/4] 重新打包补丁');
line('');
const r = spawnSync(process.execPath, [path.join(ROOT, 'patch.js'), '--force', '--no-launch'], {
  cwd: ROOT,
  stdio: 'inherit',
});
line('');
if (r.status !== 0) {
  line('[×] 打包失败。上面的日志请直接发给我。');
  line('    补救：官方 asar 备份还在 resources 目录，可以手动还原。');
  process.exit(1);
}

line('[4/4] 校验结果');
const after = core.inspect();
report(after);

if (!after.healthy) {
  line('[×] 打包完成但体检不健康，先别用，把上面的问题发给我。');
  process.exit(1);
}

line('[√] 补丁就绪：v' + after.installedVersion + '，' + after.sizeMB + 'MB');

if (NO_START) {
  line('    （--no-start，不启动客户端）');
  process.exit(0);
}

line('');
line('正在启动客户端…');
const t = Date.now();
while (Date.now() - t < 1200) { /* 忙等，让文件句柄释放 */ }
startClient();
line('');
line('============================================================');
line('  完成。界面起来后如果不是中文，等 2 秒再看。');
line('============================================================');
