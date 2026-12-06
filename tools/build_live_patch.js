#!/usr/bin/env node
/**
 * live_patch.js 模块化构建器
 *   node tools/build_live_patch.js         按清单顺序拼接 src/modules/*.js，vm.Script 校验后原子写盘 live_patch.js
 *   node tools/build_live_patch.js --check 只在内存中拼接并与磁盘 live_patch.js 做字节/SHA-256 等价校验
 */
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const MODULES_DIR = path.join(ROOT, 'src', 'modules');
const MANIFEST_PATH = path.join(MODULES_DIR, 'manifest.json');
const PATCH_PATH = path.join(ROOT, 'live_patch.js');

const DEFAULT_MODULES = [
  '01_i18n_and_dict.js',
  '02_split_and_updater.js',
  '03_batch_hub.js',
  '04_i18n_hooks_and_skins.js',
  '05_appearance_studio.js',
  '06_i18n_rescan.js',
];

function sha256(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex').toUpperCase();
}

function loadModuleList() {
  if (!fs.existsSync(MANIFEST_PATH)) return DEFAULT_MODULES;
  const raw = fs.readFileSync(MANIFEST_PATH, 'utf8');
  const parsed = JSON.parse(raw);
  if (!parsed || !Array.isArray(parsed.modules) || parsed.modules.length === 0) {
    throw new Error('src/modules/manifest.json 缺少有效的 modules 数组');
  }
  return parsed.modules;
}

function findDiffModules(chunks, builtBuf, diskBuf) {
  const diffs = [];
  if (builtBuf.length === diskBuf.length) {
    let offset = 0;
    for (const item of chunks) {
      const diskSlice = diskBuf.subarray(offset, offset + item.buf.length);
      if (!item.buf.equals(diskSlice)) {
        diffs.push(`${item.name} (偏移 ${offset}, SHA-256 ${sha256(item.buf).slice(0, 12)} != ${sha256(diskSlice).slice(0, 12)})`);
      }
      offset += item.buf.length;
    }
    return diffs;
  }

  const minLen = Math.min(builtBuf.length, diskBuf.length);
  let firstDiff = minLen;
  for (let i = 0; i < minLen; i++) {
    if (builtBuf[i] !== diskBuf[i]) {
      firstDiff = i;
      break;
    }
  }

  let offset = 0;
  for (const item of chunks) {
    const end = offset + item.buf.length;
    if (firstDiff < end) {
      diffs.push(`${item.name} (首个字节差异位于全局偏移 ${firstDiff}，模块内偏移 ${firstDiff - offset})`);
      break;
    }
    offset = end;
  }
  if (!diffs.length && chunks.length) {
    diffs.push(`${chunks[chunks.length - 1].name} (尾部长度差异)`);
  }
  return diffs;
}

function main() {
  const checkOnly = process.argv.includes('--check');
  const moduleNames = loadModuleList();

  const chunks = [];
  for (const name of moduleNames) {
    const filePath = path.join(MODULES_DIR, name);
    if (!fs.existsSync(filePath)) {
      console.error(`✗ 缺少模块文件: ${filePath}`);
      process.exit(1);
    }
    const buf = fs.readFileSync(filePath);
    chunks.push({ name, buf });
  }

  const builtBuf = Buffer.concat(chunks.map((c) => c.buf));
  const builtHash = sha256(builtBuf);
  const builtLines = builtBuf.toString('utf8').split(/\r?\n/).length - (builtBuf[builtBuf.length - 1] === 10 ? 1 : 0);

  try {
    new vm.Script(builtBuf.toString('utf8'), { filename: 'live_patch.js' });
  } catch (err) {
    console.error(`✗ 语法校验失败 (vm.Script): ${err.message}`);
    process.exit(1);
  }

  if (checkOnly) {
    if (!fs.existsSync(PATCH_PATH)) {
      console.error(`✗ 找不到目标文件: ${PATCH_PATH}`);
      process.exit(1);
    }
    const diskBuf = fs.readFileSync(PATCH_PATH);
    const diskHash = sha256(diskBuf);
    if (!builtBuf.equals(diskBuf)) {
      console.error('✗ live_patch.js 与 src/modules/ 拼接结果不一致！');
      console.error(`  拼接: ${builtBuf.length} bytes | SHA-256: ${builtHash}`);
      console.error(`  磁盘: ${diskBuf.length} bytes | SHA-256: ${diskHash}`);
      const diffs = findDiffModules(chunks, builtBuf, diskBuf);
      diffs.forEach((d) => console.error(`  差异模块: ${d}`));
      process.exit(1);
    }
    console.log(`✓ 模块化校验通过 (${chunks.length} 个模块, ${builtLines} 行, ${builtBuf.length} bytes)`);
    console.log(`  SHA-256: ${builtHash}`);
    process.exit(0);
  }

  const tmpPath = PATCH_PATH + '.tmp';
  fs.writeFileSync(tmpPath, builtBuf);
  fs.renameSync(tmpPath, PATCH_PATH);
  console.log(`✓ 已构建 live_patch.js (${chunks.length} 个模块, ${builtLines} 行, ${builtBuf.length} bytes)`);
  console.log(`  SHA-256: ${builtHash}`);
  process.exit(0);
}

main();
