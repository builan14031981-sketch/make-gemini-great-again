#!/usr/bin/env node
/**
 * 外观方案包构建器
 *   node tools/build_schemes.js         校验 + 生成 + 注入 live_patch.js
 *   node tools/build_schemes.js --check  只校验
 *
 * 源：appearance/schemes/*.json（契约见 appearance/README.md）
 * 产出：live_patch.js 里 MGGA-SCHEMES-BEGIN/END 之间的数组
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SCHEME_DIR = path.join(ROOT, 'appearance', 'schemes');
const PATCH = path.join(ROOT, 'live_patch.js');
const BEGIN = '// >>> MGGA-SCHEMES-BEGIN';
const END = '// >>> MGGA-SCHEMES-END';

const COLOR_RE = /^(#[0-9a-fA-F]{3}|#[0-9a-fA-F]{6}|rgba?\(\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+\s*(,\s*[\d.]+\s*)?\))$/;

function parseColor(c) {
  c = String(c).trim();
  if (c[0] === '#') {
    let h = c.slice(1);
    if (h.length === 3) h = h.split('').map((x) => x + x).join('');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  const m = c.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const p = m[1].split(',').map((s) => parseFloat(s));
  return [p[0], p[1], p[2]];
}

function lum(rgb) {
  const f = rgb.map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2];
}

function contrast(a, b) {
  const ca = parseColor(a);
  const cb = parseColor(b);
  // 非法色值（方案作者写了 hsl()/颜色名）返回 NaN 而不是抛异常，
  // 让校验层输出「对比度无法计算」而不是整个构建崩掉。
  if (!ca || !cb) return NaN;
  const la = lum(ca);
  const lb = lum(cb);
  const hi = Math.max(la, lb);
  const lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}

function validate(o, file) {
  const errs = [];
  const req = ['id', 'name', 'group', 'desc', 'mode', 'palette', 'wall', 'swatch'];
  req.forEach((k) => { if (o[k] === undefined) errs.push(`缺字段 ${k}`); });
  if (errs.length) return errs;

  if (!/^[a-z][a-z0-9-]{2,23}$/.test(o.id)) errs.push(`id 不合法：${o.id}`);
  if (!/^[abc]$/.test(o.group)) errs.push(`group 必须是 a/b/c：${o.group}`);
  if (!/^(light|dark|both)$/.test(o.mode)) errs.push(`mode 不合法：${o.mode}`);
  if ([...o.name].length > 8) errs.push(`name 超过 8 字：${o.name}`);
  if ([...o.desc].length > 24) errs.push(`desc 超过 24 字：${o.desc}`);

  const p = o.palette || {};
  ['accent', 'bg', 'card', 'sidebar', 'text', 'faint', 'border'].forEach((k) => {
    if (!p[k]) { errs.push(`palette.${k} 缺失`); return; }
    if (k !== 'border' && !COLOR_RE.test(String(p[k]).trim())) errs.push(`palette.${k} 颜色格式不对：${p[k]}`);
  });
  if (Array.isArray(p.border) || (p.border && !/^rgba?\(/.test(String(p.border).trim()))) {
    if (!COLOR_RE.test(String(p.border).trim())) errs.push(`palette.border 必须是 rgba()/rgb()/#hex：${p.border}`);
  }

  // 对比度门禁：NaN 说明色值算不出来（hsl()/颜色名等），必须报错而不是静默放行
  // —— 旧实现里 `NaN < 4.5` 恒为 false，等于给非法色值开了后门。
  const gate = (label, fg, min) => {
    if (!fg) return;
    const c = contrast(fg, p.bg);
    if (!isFinite(c)) errs.push(`${label} 对比度无法计算（颜色解析失败）：${fg}`);
    else if (c < min) errs.push(`${label} 对比不足：${c.toFixed(2)} < ${min}`);
  };
  if (p.bg) { gate('text/bg', p.text, 4.5); gate('faint/bg', p.faint, 3); gate('accent/bg', p.accent, 3); }

  const w = o.wall || {};
  if (!w.css) errs.push('wall.css 缺失');
  else {
    if (/url\(|https?:\/\/|@import/i.test(w.css)) errs.push('wall.css 不允许 url()/外链/@import');
    if (w.css.length > 900) errs.push(`wall.css 过长（${w.css.length} > 900）`);
  }
  if (typeof w.veil !== 'number' || w.veil < 0 || w.veil > 0.95) errs.push(`wall.veil 必须是 0–0.95：${w.veil}`);

  if (!Array.isArray(o.swatch) || o.swatch.length !== 3) errs.push('swatch 必须是 3 个色值');
  else o.swatch.forEach((s, i) => { if (!COLOR_RE.test(String(s).trim())) errs.push(`swatch[${i}] 颜色格式不对：${s}`); });

  void file;
  return errs;
}

function main() {
  const checkOnly = process.argv.includes('--check');
  if (!fs.existsSync(SCHEME_DIR)) {
    console.error('没有 appearance/schemes 目录');
    process.exit(1);
  }
  const allowEmpty = process.argv.includes('--allow-empty');
  const files = fs.readdirSync(SCHEME_DIR).filter((f) => f.endsWith('.json')).sort();
  if (!files.length && !allowEmpty) {
    console.error('appearance/schemes 下没有 JSON（要生成空表请加 --allow-empty）');
    process.exit(1);
  }

  const out = [];
  const seen = new Set();
  let bad = 0;
  const report = [];

  for (const f of files) {
    let o;
    try {
      o = JSON.parse(fs.readFileSync(path.join(SCHEME_DIR, f), 'utf8'));
    } catch (e) {
      console.log(`✗ ${f}  JSON 解析失败：${e.message}`);
      bad++;
      continue;
    }
    const errs = validate(o, f);
    if (seen.has(o.id)) errs.push(`id 重复：${o.id}`);
    seen.add(o.id);
    if (errs.length) {
      console.log(`✗ ${f}  ${o.name || ''}`);
      errs.forEach((e) => console.log(`    - ${e}`));
      bad++;
      continue;
    }
    out.push(o);
    const cText = contrast(o.palette.text, o.palette.bg).toFixed(2);
    const cFaint = contrast(o.palette.faint, o.palette.bg).toFixed(2);
    const cAcc = contrast(o.palette.accent, o.palette.bg).toFixed(2);
    report.push(`✓ ${f.padEnd(26)} ${String(o.name).padEnd(9)} 正文${cText}:1 次级${cFaint}:1 强调${cAcc}:1`);
  }

  report.forEach((l) => console.log(l));
  console.log(`\n共 ${files.length} 个文件，通过 ${out.length}，失败 ${bad}`);

  if (bad) process.exit(1);
  if (checkOnly) return;

  const byGroup = { a: [], b: [], c: [] };
  out.forEach((o) => byGroup[o.group].push(o));
  const ordered = [...byGroup.a, ...byGroup.b, ...byGroup.c];

  const body = ordered.map((o) => '        ' + JSON.stringify(o)).join(',\n');
  const block = [
    BEGIN + ' —— 自动生成，勿手改；源文件 appearance/schemes/*.json，构建 node tools/build_schemes.js',
    '    var SCHEMES = [',
    body,
    '    ];',
    END
  ].join('\n');

  const src = fs.readFileSync(PATCH, 'utf8');
  const b = src.indexOf(BEGIN);
  const e = src.indexOf(END);
  if (b < 0 || e < 0) {
    console.error(`live_patch.js 里找不到 ${BEGIN} / ${END} 标记，先加标记再构建`);
    process.exit(1);
  }
  // 复审建议 5：注入前必须确认标记顺序正确 + 切片不会吃掉大段内容。
  // 旧实现里若 END 出现在 BEGIN 之前，src.slice(b) 会直接截断整个文件，而它是直接 writeFileSync 覆盖。
  if (e < b) {
    console.error('END 标记在 BEGIN 之前，拒绝写入（会截断 live_patch.js）');
    process.exit(1);
  }
  const next = src.slice(0, b) + block + src.slice(e + END.length);
  // 体积哨兵：正常只替换一个数组块，长度差应在 ±40KB 内；偏离说明切片出错
  if (Math.abs(next.length - src.length) > 40000 || next.length < src.length - 40000) {
    console.error(`注入后体积异常（${src.length} → ${next.length}），拒绝写入`);
    process.exit(1);
  }
  if (next === src) { console.log('方案表无变化，跳过写入'); return; }
  // 原子写：先写临时文件再 rename，避免中途失败留下半个 live_patch.js；同时留一份 .bak
  const tmp = PATCH + '.tmp';
  fs.writeFileSync(tmp, next, 'utf8');
  fs.copyFileSync(PATCH, PATCH + '.bak');
  fs.renameSync(tmp, PATCH);
  console.log(`已注入 ${ordered.length} 个方案到 live_patch.js（旧版备份在 live_patch.js.bak）`);
}

main();
