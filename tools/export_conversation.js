#!/usr/bin/env node
/**
 * export_conversation.js — Antigravity 会话库只读导出器（SQLite → Markdown）
 *
 * 工票 I-P013 交付。数据源：%USERPROFILE%\.gemini\antigravity\conversations\<uuid>.db
 * （伴生 -wal / -shm）。库内消息为 protobuf 二进制（steps 表），本工具内置
 * 通用 wire-format 解析器按字段路径提取，不依赖任何 schema 编译产物。
 *
 * 只读纪律（工票红线）：
 *   1. 先把 .db + -wal + -shm 三件套拷贝到临时目录，再读副本（首选姿势，零风险）；
 *   2. 副本以 URI `file:...?mode=ro` 打开，写操作被 SQLite 拒绝（已实测）；
 *   3. 活跃库（-wal mtime 在 5 分钟内）默认跳过，除非 --include-active。
 *
 * 用法：
 *   node tools/export_conversation.js <uuid|all> [--out <dir>] [--limit N] [--include-active]
 *
 *   uuid          会话库文件名（可带或不带 .db；也接受完整路径）
 *   all           导出 conversations/ 下全部非活跃库
 *   --out <dir>   输出目录（默认 exports/）
 *   --limit N     只导前 N 个（all 模式）或只导前 N 条消息（单库模式两者皆生效）
 *   --include-active  连活跃库也导（拷副本读，仍不写原库）
 *
 * 退出码：0 全部成功；1 用法错误；2 目标不存在；3 部分失败（all 模式）。
 */

"use strict";

const { DatabaseSync } = require("node:sqlite");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const CONV_DIR = path.join(process.env.USERPROFILE || os.homedir(), ".gemini", "antigravity", "conversations");
const ACTIVE_WAL_MS = 5 * 60 * 1000; // -wal mtime 距今 5 分钟内视为活跃

// ---------------------------------------------------------------- protobuf wire format

function readVarint(buf, i) {
  let v = 0n, s = 0n;
  for (;;) {
    if (i >= buf.length) throw new Error("varint overrun");
    const b = buf[i++];
    v |= BigInt(b & 0x7f) << s;
    if ((b & 0x80) === 0) return { v, i };
    s += 7n;
    if (s > 63n) throw new Error("varint too long");
  }
}

/** 解析一段 protobuf 消息为字段数组 [{n, wt, v}]；解析失败抛错。 */
function parseFields(buf) {
  const out = [];
  let i = 0;
  while (i < buf.length) {
    const tag = readVarint(buf, i); i = tag.i;
    const n = Number(tag.v >> 3n), wt = Number(tag.v & 7n);
    if (wt === 0) { const r = readVarint(buf, i); i = r.i; out.push({ n, wt, v: r.v }); }
    else if (wt === 1) { out.push({ n, wt, v: buf.subarray(i, i + 8) }); i += 8; }
    else if (wt === 5) { out.push({ n, wt, v: buf.subarray(i, i + 4) }); i += 4; }
    else if (wt === 2) { const ln = readVarint(buf, i); i = ln.i; const L = Number(ln.v); if (i + L > buf.length) throw new Error("len overrun"); out.push({ n, wt, v: buf.subarray(i, i + L) }); i += L; }
    else throw new Error(`wiretype ${wt}`);
  }
  return out;
}

const TEXT_DECODER = new TextDecoder("utf8", { fatal: false });

/** 把 bytes 尽量当 UTF-8 文本看；打印比例不足则返回 null。
 *  注意：node:sqlite 返回的 blob 是 Uint8Array（不是 Buffer），其 toString() 是
 *  逗号数字串而非 UTF-8 解码，必须走 TextDecoder。 */
function asText(v, ratio = 0.85) {
  if (!v || v.length === 0) return null;
  const s = TEXT_DECODER.decode(v);
  if (s.includes("\uFFFD")) return null;
  let printable = 0;
  for (const ch of s) {
    const c = ch.codePointAt(0);
    if (c === 9 || c === 10 || c === 13 || (c >= 32 && c !== 65533)) printable++;
  }
  if (s.length === 0 || printable / [...s].length < ratio) return null;
  return s;
}

/** 逐层下钻字段路径，如 "19.2" / "20.7.3"。返回所有命中值。 */
function drill(buf, segs) {
  let cur = [buf];
  for (const seg of segs) {
    const next = [];
    for (const b of cur) {
      try {
        for (const f of parseFields(b)) if (f.n === seg && f.wt === 2) next.push(f.v);
      } catch { /* 二进制噪音，跳过 */ }
    }
    cur = next;
  }
  return cur;
}

function firstText(buf, segs) {
  for (const v of drill(buf, segs)) { const t = asText(v); if (t) return t; }
  return null;
}

// ---------------------------------------------------------------- steps 提取
//
// 实勘定谳（两库交叉验证，2026-11-08，I-P013 报告）：
//   steps.step_type: 14=用户消息, 15=助手回合, 132=工具执行记录, 17=中断, 101=通知, 23=摘要, 90=内部
//   14: payload f19.f2=用户文本；缺失时回退 f19.f3（外层文本）或 f19.f3.f1（嵌套）
//   15: payload f20.f1=助手文本（f8 为其复本）；f20.f7=工具调用 {f1:callId, f2:工具名, f3:参数JSON}
//   132: payload f140.f1 为 KeyField 二进制键值对，形如 \n\x0cAbsolutePath\x12<path>
//   metadata f1 = {f1:秒, f2:纳秒} 时间戳

function extractTimestamp(metaBuf) {
  if (!metaBuf) return null;
  for (const f of safeParse(metaBuf)) {
    if (f.n === 1 && f.wt === 2) {
      let sec = null, nano = 0;
      for (const g of safeParse(f.v)) {
        if (g.n === 1 && g.wt === 0) sec = Number(g.v);
        if (g.n === 2 && g.wt === 0) nano = Number(g.v);
      }
      if (sec && sec > 1_000_000_000) {
        const d = new Date(sec * 1000 + Math.floor(nano / 1e6));
        if (!isNaN(d.getTime())) return d;
      }
    }
  }
  return null;
}

function safeParse(buf) { try { return parseFields(buf); } catch { return []; } }

function fmtTs(d) { return d ? d.toISOString().replace("T", " ").replace("Z", " UTC") : "时间未知"; }

/** type=132 形态A（老库）：键值区 f140.f1：\n<keyLen><key>\x12<valLen><val> */
function kvPairsA(buf) {
  const pairs = {};
  for (const outer of safeParse(buf)) {
    if (outer.n !== 140) continue;
    for (const inner of safeParse(outer.v)) {
      if (inner.n !== 1 || inner.wt !== 2) continue;
      const fs = safeParse(inner.v);
      if (fs.length >= 2 && fs[0].n === 1 && fs[1].n === 2) {
        const k = asText(fs[0].v), val = asText(fs[1].v);
        if (k && val && !(k in pairs)) pairs[k] = val;
      }
    }
  }
  return pairs;
}

/** type=132 形态B（新库）：f140.f2.f3 = {f5:动词, f6:类别, f7:子类, f9:{f2:[{f1:资源}...]}, f10:{f3:{f1:命令,f2:cwd,f3:exit,f4:输出}}} */
function detailB(buf) {
  const d = {};
  for (const outer of safeParse(buf)) {
    if (outer.n !== 140) continue;
    for (const g of safeParse(outer.v)) {
      if (g.n !== 2) continue;
      for (const h of safeParse(g.v)) {
        if (h.n !== 3) continue;
        for (const k of safeParse(h.v)) {
          if (k.n === 5 && !d.verb) d.verb = asText(k.v);
          else if (k.n === 6 && !d.category) d.category = asText(k.v);
          else if (k.n === 9 && !d.resources) {
            const res = [];
            for (const m of safeParse(k.v)) {
              if (m.n === 2) for (const q of safeParse(m.v)) {
                if (q.n === 1) { const t = asText(q.v); if (t) res.push(t); }
              }
            }
            if (res.length) d.resources = res;
          } else if (k.n === 10 && !d.terminal) {
            for (const m of safeParse(k.v)) {
              if (m.n === 3) {
                const term = {};
                for (const q of safeParse(m.v)) {
                  if (q.n === 1) term.cmd = asText(q.v);
                  else if (q.n === 2) term.cwd = asText(q.v);
                  else if (q.n === 3 && q.wt === 0) term.exit = Number(q.v);
                  else if (q.n === 4) term.output = asText(q.v);
                }
                if (term.cmd) d.terminal = term;
              }
            }
          }
        }
      }
    }
  }
  return d;
}

function fmtToolCall(tc) {
  const lines = [];
  lines.push(`> **工具调用** \`${tc.name}\`（call \`${tc.callId}\`）`);
  if (tc.args) {
    const flat = tc.args.replace(/\r?\n/g, " ");
    lines.push(`> 参数：${flat.length > 300 ? flat.slice(0, 300) + "…" : flat}`);
  }
  return lines.join("\n");
}

/** 单条 step → Markdown 块（null 表示无可导出内容） */
function stepToMarkdown(step) {
  const { step_type: st, step_payload: p, metadata: meta } = step;
  const ts = extractTimestamp(meta);

  if (st === 14) { // 用户
    let text = firstText(p, [19, 2]);
    if (!text) text = firstText(p, [19, 3]);
    if (!text) {
      for (const v of drill(p, [19, 3])) { const t = asText(drill(v, [1])[0]); if (t) { text = t; break; } }
    }
    if (!text) return null;
    return `### 🧑 用户 · ${fmtTs(ts)}\n\n${text}\n`;
  }

  if (st === 15) { // 助手回合
    const parts = [];
    for (const f of safeParse(p)) {
      if (f.n !== 20 || f.wt !== 2) continue;
      let text = null, call = null;
      for (const g of safeParse(f.v)) {
        if (g.n === 1 && g.wt === 2 && !text) text = asText(g.v);
        if (g.n === 7 && g.wt === 2) {
          const callId = firstText(g.v, [1]) || "unknown";
          const name = firstText(g.v, [2]) || "unknown_tool";
          const args = firstText(g.v, [3]);
          call = { callId, name, args };
        }
      }
      if (text) parts.push(text);
      if (call) parts.push(fmtToolCall(call));
    }
    if (!parts.length) return null;
    const head = `### 🤖 助手 · ${fmtTs(ts)}\n\n`;
    return head + parts.join("\n\n") + "\n";
  }

  if (st === 132) { // 工具执行记录（形态A=老库键值对 / 形态B=新库结构化明细）
    const kv = kvPairsA(p);
    const summary = kv.toolSummary || kv.toolAction;
    if (summary || kv.CommandLine || kv.AbsolutePath) {
      const bits = [];
      if (summary) bits.push(summary);
      if (kv.CommandLine) bits.push("`" + kv.CommandLine + "`");
      if (kv.AbsolutePath) bits.push("`" + kv.AbsolutePath + "`");
      return `> ⚙️ 工具执行：${bits.join(" · ")}`;
    }
    const d = detailB(p);
    const bits = [];
    if (d.verb || d.category) bits.push([d.verb, d.category].filter(Boolean).join("/"));
    if (d.terminal) {
      if (d.terminal.cmd) bits.push("`" + d.terminal.cmd + "`" + (d.terminal.cwd ? ` @ \`${d.terminal.cwd}\`` : ""));
      if (d.terminal.output) {
        const flat = d.terminal.output.replace(/\r?\n/g, " ").trim();
        bits.push("输出: " + (flat.length > 200 ? flat.slice(0, 200) + "…" : flat));
      }
    } else if (d.resources && d.resources.length) {
      const res = d.resources.map(r => {
        const bare = r.replace(/^file:\/\/\//, "");
        try { return decodeURIComponent(bare); } catch { return bare; }
      }).join(", ");
      bits.push(res.length > 200 ? res.slice(0, 200) + "…" : res);
    }
    if (!bits.length) return null;
    return `> ⚙️ 工具执行：${bits.join(" · ")}`;
  }

  if (st === 23) { // 会话摘要（f30 为 <summary> 文本）
    const text = firstText(p, [30]);
    if (!text) return null;
    const body = text.replace(/^<summary>/, "").replace(/<\/summary>$/, "").trim();
    return `### 📋 会话摘要（系统生成） · ${fmtTs(ts)}\n\n${body}\n`;
  }

  if (st === 17) { // 中断/续传提示
    const text = firstText(p, [24, 3, 2]) || firstText(p, [24]);
    return `> ⏸️ 系统提示（流中断续传）：${text ? text.slice(0, 200) : "（无文本）"}`;
  }

  return null; // 101/90/其他：内部事件，v1 不导出
}

// ---------------------------------------------------------------- 只读打开（拷副本）

/** 把 .db+-wal+-shm 拷到临时目录，返回副本 db 路径；失败抛错。 */
function copyTrio(srcDb) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "mgga-export-"));
  const base = path.basename(srcDb);
  for (const ext of ["", "-wal", "-shm"]) {
    const f = srcDb + ext;
    if (fs.existsSync(f)) fs.copyFileSync(f, path.join(tmpDir, base + ext));
  }
  return { tmpDir, copyPath: path.join(tmpDir, base) };
}

function openReadOnly(copyPath) {
  const uri = "file:" + copyPath.split(path.sep).join("/") + "?mode=ro";
  return new DatabaseSync(uri, {}); // 只读打开：写操作会被 SQLite 拒绝（已实测）
}

/** 单库导出。返回 {ok, mdPath?, steps?, error?}。 */
function exportOne(uuid, outDir, opts) {
  const srcDb = path.join(CONV_DIR, uuid.endsWith(".db") ? uuid : uuid + ".db");
  if (!fs.existsSync(srcDb)) {
    // 也接受用户直接给路径
    if (fs.existsSync(uuid) && uuid.endsWith(".db")) return exportOnePath(uuid, outDir, opts, path.basename(uuid, ".db"));
    return { ok: false, error: `库不存在: ${srcDb}` };
  }
  return exportOnePath(srcDb, outDir, opts, uuid.replace(/\.db$/, ""));
}

function exportOnePath(srcDb, outDir, opts, name) {
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  // 活跃库检查（对原库只 stat，不打开）
  const walPath = srcDb + "-wal";
  let active = false;
  if (fs.existsSync(walPath)) {
    const age = Date.now() - fs.statSync(walPath).mtimeMs;
    if (age < ACTIVE_WAL_MS) active = true;
  } else {
    const age = Date.now() - fs.statSync(srcDb).mtimeMs;
    if (age < ACTIVE_WAL_MS) active = true;
  }
  if (active && !opts.includeActive) return { ok: false, error: "活跃库（5 分钟内有写入）已跳过", skippedActive: true };

  const { tmpDir, copyPath } = copyTrio(srcDb);
  let db = null;
  try {
    db = openReadOnly(copyPath);
    const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().map(r => r.name);
    if (!tables.includes("steps")) return { ok: false, error: "不是会话库（无 steps 表）" };

    const metaRow = db.prepare("SELECT trajectory_id, cascade_id, trajectory_type FROM trajectory_meta LIMIT 1").get() || {};
    const limitSql = opts.limit ? " LIMIT ?" : "";
    const rows = db.prepare(`SELECT idx, step_type, status, step_payload, metadata FROM steps ORDER BY idx${limitSql}`).all(...(opts.limit ? [opts.limit] : []));

    const blocks = [];
    let firstTs = null, lastTs = null;
    let counts = { user: 0, assistant: 0, toolExec: 0, other: 0 };
    for (const row of rows) {
      const ts = extractTimestamp(row.metadata);
      if (ts) { if (!firstTs) firstTs = ts; lastTs = ts; }
      const md = stepToMarkdown(row);
      if (!md) continue;
      if (row.step_type === 14) counts.user++;
      else if (row.step_type === 15) counts.assistant++;
      else if (row.step_type === 132) counts.toolExec++;
      else counts.other++;
      blocks.push(md);
    }

    const header = [
      `# 会话导出：${name}`,
      "",
      `- 来源库：\`${srcDb}\``,
      `- trajectory_id：${metaRow.trajectory_id || "未知"} · type=${metaRow.trajectory_type ?? "未知"}`,
      `- 时间范围：${firstTs ? fmtTs(firstTs) + " ~ " + fmtTs(lastTs) : "无时间戳"}`,
      `- 消息统计：用户 ${counts.user} · 助手 ${counts.assistant} · 工具执行 ${counts.toolExec} · 其他 ${counts.other}`,
      `- 导出时间：${new Date().toISOString()}`,
      "",
      "---",
      "",
    ].join("\n");

    const mdPath = path.join(outDir, sanitize(name) + ".md");
    fs.writeFileSync(mdPath, header + blocks.join("\n"), "utf8");
    return { ok: true, mdPath, steps: rows.length, counts };
  } catch (e) {
    return { ok: false, error: `读取/导出失败: ${e.message}` };
  } finally {
    if (db) { try { db.close(); } catch { /* ignore */ } }
    fs.rmSync(tmpDir, { recursive: true, force: true }); // 清理副本
  }
}

function sanitize(name) { return name.replace(/[\\/:*?"<>|]/g, "_"); }

// ---------------------------------------------------------------- main

function parseArgs(argv) {
  const opts = { out: "exports", limit: 0, includeActive: false, target: null };
  const rest = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--out") { opts.out = argv[++i] ?? die("缺 --out 参数值", 1); if (opts.out === undefined) die("缺 --out 参数值", 1); }
    else if (a === "--limit") { const n = Number(argv[++i]); if (!Number.isInteger(n) || n <= 0) die("--limit 需正整数", 1); opts.limit = n; }
    else if (a === "--include-active") opts.includeActive = true;
    else if (a === "-h" || a === "--help") usage(0);
    else rest.push(a);
  }
  if (rest.length !== 1) usage(1);
  opts.target = rest[0];
  return opts;
}

function die(msg, code) { console.error(`[export_conversation] 错误：${msg}`); process.exit(code); }

function usage(code) {
  console.log(`用法: node tools/export_conversation.js <uuid|all> [--out <dir>] [--limit N] [--include-active]
  uuid            会话库 UUID（可带 .db）或完整 .db 路径
  all             导出 conversations/ 下全部库（活跃库默认跳过）
  --out <dir>     输出目录（默认 exports/）
  --limit N       all: 前 N 个库；单库: 前 N 条 step
  --include-active 活跃库也导出（仍只读副本，不写原库）`);
  process.exit(code);
}

function main() {
  const opts = parseArgs(process.argv.slice(2));

  if (opts.target !== "all") {
    const r = exportOne(opts.target, opts.out, opts);
    if (!r.ok) { console.error(`[export_conversation] 失败：${r.error}`); process.exit(r.skippedActive ? 2 : 2); }
    console.log(`✓ 导出完成: ${r.mdPath}`);
    console.log(`  steps=${r.steps} 用户=${r.counts.user} 助手=${r.counts.assistant} 工具执行=${r.counts.toolExec} 其他=${r.counts.other}`);
    process.exit(0);
  }

  // all 模式
  if (!fs.existsSync(CONV_DIR)) die(`会话目录不存在: ${CONV_DIR}`, 2);
  let dbs = fs.readdirSync(CONV_DIR).filter(f => f.endsWith(".db")).sort();
  const preSkip = [];
  dbs = dbs.filter(f => {
    const src = path.join(CONV_DIR, f);
    const wal = src + "-wal";
    let recent = null;
    try { recent = fs.existsSync(wal) ? fs.statSync(wal).mtimeMs : fs.statSync(src).mtimeMs; } catch { recent = null; }
    if (recent && Date.now() - recent < ACTIVE_WAL_MS && !opts.includeActive) { preSkip.push(f); return false; }
    return true;
  });
  if (opts.limit) dbs = dbs.slice(0, opts.limit);

  console.log(`[all] 候选库 ${dbs.length} 个（活跃跳过 ${preSkip.length} 个）`);
  const failures = [];
  let done = 0;
  for (const f of dbs) {
    const r = exportOnePath(path.join(CONV_DIR, f), opts.out, opts, f.replace(/\.db$/, ""));
    done++;
    const tag = r.ok ? "✓" : "✗";
    const extra = r.ok ? ` ${r.steps} steps` : ` ${r.error}`;
    console.log(`${tag} [${done}/${dbs.length}] ${f}${extra}`);
    if (!r.ok) failures.push({ file: f, error: r.error });
  }
  console.log(`\n[all] 完成：成功 ${dbs.length - failures.length} / ${dbs.length}，失败 ${failures.length}`);
  if (preSkip.length) console.log(`[all] 活跃库跳过清单：\n  ${preSkip.join("\n  ")}`);
  if (failures.length) {
    console.log(`[all] 失败清单：\n${failures.map(x => `  ✗ ${x.file}: ${x.error}`).join("\n")}`);
    process.exit(3);
  }
  process.exit(0);
}

main();
