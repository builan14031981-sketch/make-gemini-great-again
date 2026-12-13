#!/usr/bin/env node
/**
 * 外观工作室独立复审 · 离线复现台
 *   node tools/verify/appearance_review_repro.js
 *
 * 只读：不连客户端、不写 live_patch.js、不改 schemes（临时目录用完即删）。
 * 做法：把 live_patch.js 末尾「第三十七轮」IIFE 原样抽出，放进 stub DOM 执行，
 *       观察它对外联变量 / 遮罩 / class mutation / 面板控件 / 事件的真实写入结果。
 *
 * 复审改造（2026-11-11）：旧台子「假绿」——addEventListener 空实现、
 *   querySelectorAll 恒空、store 预置 enabled:true、<style> 从不解析，
 *   导致用户主诉 P0「禁用态控件仍可操作」整类缺陷从未被测到。
 *   现把 stub 改成能真实反映 DOM 行为，并补 T9–T15 针对性用例。
 */
const fs = require('fs');
const os = require('os');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..');
const src = fs.readFileSync(path.join(ROOT, 'live_patch.js'), 'utf8');
const mark = src.indexOf('* 第三十七轮');
const start = src.indexOf('(function () {', mark);
const endMark = src.indexOf('* MGGA 补丁 · 第四十轮', start);
if (mark < 0 || start < 0) throw new Error('找不到第三十七轮模块');
const code = endMark > start ? src.slice(start, src.lastIndexOf('/* ====', endMark)) : src.slice(start);   // 仅抽取第三十七轮，避免带入第四十轮 setInterval 阻塞退出

// ---- stub DOM ----------------------------------------------------------
const HOST_ACCENT = '#2563eb';
// 宿主底色必须随主题 class 变化，否则 T3「切主题后遮罩跟不跟」根本测不出来（旧版是常量）。
const PALETTE = {
  dark: { bg: 'rgb(30, 32, 38)', card: 'rgb(38, 40, 46)', side: 'rgb(24, 26, 32)', sub: 'rgb(44, 46, 52)' },
  light: { bg: 'rgb(250, 251, 252)', card: 'rgb(255, 255, 255)', side: 'rgb(244, 246, 249)', sub: 'rgb(240, 242, 245)' }
};
const hasClass = (cn, n) => (' ' + cn + ' ').indexOf(' ' + n + ' ') > -1;
const clsOf = (e) => (typeof e.className === 'string' ? e.className : '');
const kebab = (p) => p.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());

// <style> 的 textContent 存这里，cssRules() 暴露给用例（堵上「CSS 从未被检查」盲区）
const cssTexts = [];

// ① Style：display / background / backgroundImage ... 全部 camelCase 属性统一走 _p，
//    与 setProperty/getPropertyValue/getPropertyPriority 不再割裂。
const STYLE_PROPS = [
  'display', 'background', 'backgroundColor', 'backgroundImage', 'backgroundSize',
  'backgroundRepeat', 'backgroundPosition', 'filter', 'transform', 'willChange',
  'opacity', 'color', 'width', 'height', 'fontSize'
];
function Style() {
  const s = {
    _p: Object.create(null),
    _owner: null,                       // 反查所属节点，供 style mutation 派发
    setProperty(k, v, prio) {
      const val = String(v);
      // 真实 DOM：setProperty(name, '') 等于移除该声明。否则 purgeAll 装回空底色时
      // 会在 _p 留下「background-color=」空值条目，把 T7 残留输出污染成假象。
      if (val === '') { this.removeProperty(k); return; }
      this._p[k] = { v: val, prio: prio || '' };
      fireMutation(this._owner, 'style');
    },
    removeProperty(k) { const o = this._p[k]; delete this._p[k]; fireMutation(this._owner, 'style'); return o ? o.v : ''; },
    getPropertyValue(k) { return this._p[k] ? this._p[k].v : ''; },
    getPropertyPriority(k) { return this._p[k] ? this._p[k].prio : ''; }
  };
  for (const p of STYLE_PROPS) {
    const k = kebab(p);
    Object.defineProperty(s, p, {
      configurable: true,
      get() { return this._p[k] ? this._p[k].v : ''; },
      set(v) { this._p[k] = { v: String(v), prio: '' }; fireMutation(this._owner, 'style'); }
    });
  }
  return s;
}

// ⑦ MutationObserver：observe 记录 attributeFilter + target，派发时按 filter 过滤
let classMutations = 0;
const moCallbacks = [];               // 元素为 (node, attr) => void 的包装函数
function fireMutation(node, attr) {
  moCallbacks.slice().forEach((fn) => fn(node, attr));
}
// 真实 MutationObserver 回调在微任务里投递。classList.remove 也走微任务：
// 否则 resetToNative() 的 purgeAll()→remove() 会同步触发 watchTheme→apply()，
// 在 state.enabled 被改回 false 之前把 mgga-appearance-on 又加回去（T7 假阳性）。
function fireMutationDeferred(node, attr) {
  queueMicrotask(() => fireMutation(node, attr));
}
function MutationObserver(fn) { this.cb = fn; this._wrapped = null; }
MutationObserver.prototype.observe = function (target, opts) {
  const filter = (opts && opts.attributeFilter) || null;
  const cb = this.cb;
  this._wrapped = function (node, attr) {
    if (target && node !== target) return;                     // 未声明 subtree：只认被观察节点自身
    if (filter && filter.indexOf(attr) === -1) return;         // 只观察 class 时，style 变化不触发
    cb();
  };
  moCallbacks.push(this._wrapped);
};
MutationObserver.prototype.disconnect = function () {
  if (!this._wrapped) return;
  const i = moCallbacks.indexOf(this._wrapped);
  if (i >= 0) moCallbacks.splice(i, 1);
  this._wrapped = null;
};

// ② 选择器：支持 tag / .class / #id / [attr=val] / 后代组合 / `body *`
function getAttr(e, k) {
  if (Object.prototype.hasOwnProperty.call(e.attrs, k)) return e.attrs[k];
  if (k === 'id') return e.id || null;
  if (k in e) {
    const v = e[k];
    if (v === undefined || v === null || typeof v === 'function' || typeof v === 'object') return null;
    return String(v);
  }
  return null;
}
function matchOne(e, seg) {
  seg = seg.trim();
  if (!seg || seg === '*') return true;
  let s = seg;
  let tag = null;
  const tm = s.match(/^([A-Za-z][A-Za-z0-9]*|\*)/);
  if (tm) { tag = tm[1] === '*' ? null : tm[1].toUpperCase(); s = s.slice(tm[0].length); }
  if (tag && e.tagName !== tag) return false;
  const tokenRe = /([.#])([A-Za-z0-9_-]+)|\[([A-Za-z0-9_-]+)(?:=["']?([^"'\]]*)["']?)?\]/g;
  let m;
  while ((m = tokenRe.exec(s))) {
    if (m[1] === '.') { if (!hasClass(clsOf(e), m[2])) return false; }
    else if (m[1] === '#') { if (e.id !== m[2]) return false; }
    else {
      const av = getAttr(e, m[3]);
      if (av === null) return false;
      if (m[4] !== undefined && av !== m[4]) return false;
    }
  }
  return true;
}
function matches(e, sel) {
  const parts = String(sel).trim().split(/\s+/);
  let i = parts.length - 1;
  if (!matchOne(e, parts[i])) return false;
  i--;
  let n = e.parentNode;
  while (i >= 0) {
    let found = false;
    while (n) {
      if (matchOne(n, parts[i])) { found = true; n = n.parentNode; break; }
      n = n.parentNode;
    }
    if (!found) return false;
    i--;
  }
  return true;
}
function find(root, sel) {
  for (const c of root.children) {
    if (matches(c, sel)) return c;
    const r = find(c, sel);
    if (r) return r;
  }
  return null;
}
function findAll(root, sel, out) {
  out = out || [];
  for (const c of root.children) {
    if (matches(c, sel)) out.push(c);
    findAll(c, sel, out);
  }
  return out;
}

// ③ makeEl：classList 补 add；add/remove/toggle 改 class 时都触发 MutationObserver
function makeEl(tag) {
  const node = {
    tagName: String(tag).toUpperCase(), id: '', className: '', textContent: '',
    children: [], attrs: {}, style: Style(), isConnected: true, parentNode: null,
    _elListeners: Object.create(null), _focused: false, _blurCount: 0,
    focus() { this._focused = true; },
    blur() { this._focused = false; this._blurCount++; },
    addEventListener(type, fn) {
      (this._elListeners[type] || (this._elListeners[type] = [])).push(fn);
    },
    removeEventListener(type, fn) {
      const a = this._elListeners[type];
      if (!a) return;
      const i = a.indexOf(fn);
      if (i >= 0) a.splice(i, 1);
    },
    dispatchEvent(ev) {
      const t = ev && ev.type;
      const list = (this._elListeners[t] || []).slice();
      for (const fn of list) fn(ev);
      if (t === 'change' && typeof this.onchange === 'function') this.onchange(ev);
      if (t === 'input' && typeof this.oninput === 'function') this.oninput(ev);
    },
    get parentElement() { return this.parentNode; },
    setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'id') this.id = String(v); },
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null; },
    removeAttribute(k) { delete this.attrs[k]; if (k === 'id') this.id = ''; },
    appendChild(c) { this.children.push(c); c.parentNode = this; return c; },
    remove() {
      if (this.parentNode) {
        const i = this.parentNode.children.indexOf(this);
        if (i >= 0) this.parentNode.children.splice(i, 1);
      }
      this.isConnected = false;
    },
    querySelector(sel) { return find(this, sel); },
    querySelectorAll(sel) { return findAll(this, sel); },
    getBoundingClientRect() { return { top: 0, left: 0, width: 0, height: 0 }; },
    click() { if (typeof this.onclick === 'function') this.onclick({ type: 'click', target: this, preventDefault() {}, stopPropagation() {} }); }
  };
  const kebabData = (p) => 'data-' + String(p).replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());
  node.dataset = new Proxy({}, {
    get(_t, k) { return node.getAttribute(kebabData(k)) || undefined; },
    set(_t, k, v) { node.setAttribute(kebabData(k), String(v)); return true; },
    deleteProperty(_t, k) { node.removeAttribute(kebabData(k)); return true; }
  });
  node.style._owner = node;
  // ⑪ canvas / style：给 importImage 的画布链与 CSS 文本登记用
  if (node.tagName === 'CANVAS') {
    node.getContext = function () { return { drawImage() {} }; };
    node.toDataURL = function () { return 'data:image/jpeg;base64,STUBJPEG'; };
  }
  if (node.tagName === 'STYLE') {
    let _txt = '';
    Object.defineProperty(node, 'textContent', {
      configurable: true,
      get() { return _txt; },
      set(v) { _txt = String(v); cssTexts.push(_txt); }
    });
  }
  node.classList = {
    contains(name) { return hasClass(node.className, name); },
    add(name) {
      if (hasClass(node.className, name)) return;
      node.className = (node.className + ' ' + name).trim();
      classMutations++; fireMutation(node, 'class');
    },
    toggle(name, force) {
      const has = hasClass(node.className, name);
      const want = force === undefined ? !has : !!force;
      if (want === has) return want;            // DOM 规范：同态 toggle 不改属性 → 不产生 mutation
      node.className = want
        ? (node.className + ' ' + name).trim()
        : node.className.split(/\s+/).filter((x) => x && x !== name).join(' ');
      classMutations++; fireMutation(node, 'class');
      return want;
    },
    remove(name) {
      if (!hasClass(node.className, name)) return;
      node.className = node.className.split(/\s+/).filter((x) => x && x !== name).join(' ');
      classMutations++; fireMutationDeferred(node, 'class');
    }
  };
  return node;
}

const html = makeEl('html');
const head = makeEl('head');
const body = makeEl('body');
body.className = 'theme-dark';

function byId(id) {
  for (const root of [html, head, body]) {
    const r = find(root, '#' + id);
    if (r) return r;
  }
  return null;
}

// ④ 事件系统：按事件类型存回调数组（含 capture 标记），暴露 dispatch(type, event)
const eventTargets = [];
function makeEventTarget(obj) {
  obj._listeners = Object.create(null);
  obj.addEventListener = function (type, fn, opts) {
    const capture = opts === true || !!(opts && opts.capture);
    (this._listeners[type] || (this._listeners[type] = [])).push({ fn: fn, capture: capture });
    if (type === 'keydown') this.__mggaKeydownBound = true;   // 供 T8b 诊断
  };
  obj.removeEventListener = function (type, fn) {
    const a = this._listeners[type] || [];
    const i = a.findIndex((x) => x.fn === fn);
    if (i >= 0) a.splice(i, 1);
  };
  obj.dispatch = function (type, ev) { return dispatchTo(this, type, ev); };
  eventTargets.push(obj);
  return obj;
}
function dispatchTo(target, type, ev) {
  const list = (target._listeners[type] || []).slice();
  let called = 0;
  for (const pass of [true, false]) {              // 捕获阶段优先
    for (const l of list) {
      if (l.capture !== pass) continue;
      l.fn(ev); called++;
    }
  }
  return called;
}
function CustomEventStub(type, init) {
  this.type = type;
  this.detail = init && init.detail !== undefined ? init.detail : null;
}
function dispatch(type, ev) {
  ev = ev || {};
  if (typeof ev.preventDefault !== 'function') ev.preventDefault = function () { this.defaultPrevented = true; };
  if (typeof ev.stopPropagation !== 'function') ev.stopPropagation = function () { this._stopped = true; };
  ev.type = ev.type || type;
  let n = 0;
  for (const t of eventTargets) {
    if (ev._stopped) break;
    n += dispatchTo(t, type, ev);
  }
  return n;
}

const W = { innerWidth: 1440, innerHeight: 900 };
makeEventTarget(W);

const document = {
  body: body, documentElement: html, head: head,
  createElement: makeEl,
  createTextNode(t) { const n = makeEl('#text'); n.textContent = String(t); return n; },
  getElementById: byId,
  dispatchEvent(ev) { return dispatchTo(this, ev && ev.type, ev); },
  querySelector(sel) {
    for (const root of [html, head, body]) { const r = find(root, sel); if (r) return r; }
    return null;
  },
  querySelectorAll(sel) {
    const out = [];
    for (const root of [html, head, body]) findAll(root, sel, out);
    return out;
  }
};
makeEventTarget(document);

// ⑤ hostVar：覆盖 SURFACE_VARS 全部 17 个 + 级联用变量；getComputedStyle 模拟 !important 级联
let rootFallbackOverride = null;
function getComputedStyle(el) {
  const theme = () => ((hasClass(body.className, 'theme-dark') || hasClass(body.className, 'theme-coloured')) ? 'dark' : 'light');
  const hostVar = (k) => {
    const p = PALETTE[theme()];
    // body 上有 .mgga-appearance-on 时，宿主真实规则会把 --window-bg 让成 transparent；
    // html 上没有这个 class，所以从 documentElement 读才拿得到「真底色」（这正是 readThemeBase 的修法）。
    if (el === body && hasClass(clsOf(body), 'mgga-appearance-on') && (k === '--window-bg' || k === '--mgga-bg-window')) return 'transparent';
    // 别名链（live_patch.js:12159/12176，浅/暗双槽同为 --mgga-chat-bg: var(--mgga-bg-chat)）：
    // 真实浏览器 getComputedStyle 会把 var() 解析成 --mgga-bg-chat 的当前计算值。
    // 内联声明（含 setVarWide 写的 !important）优先，无内联才回落宿主 --mgga-bg-chat 原值。
    // 这样主循环 i=11 写 --mgga-bg-chat、i=12 再读 --mgga-chat-bg 时，stub 会复现
    // 「读到刚写入的 color-mix 串 → 写出双层嵌套」的自污染（旧 stub 把 --mgga-chat-bg 当
    // 独立固定变量返回 p.card，别名链根本不生效，T18 因此假绿）。
    if (k === '--mgga-chat-bg') {
      if (el.style._p['--mgga-bg-chat']) return el.style.getPropertyValue('--mgga-bg-chat');
      return hostVar('--mgga-bg-chat');
    }
    return ({
      // —— SURFACE_VARS 全部 20 个 ——
      '--background': p.bg, '--card': p.card, '--popover': p.card,
      '--sidebar-bg': p.side, '--sidebar': p.side, '--secondary': p.sub, '--muted': p.sub,
      '--content': p.bg, '--shell': p.bg, '--glass': 'rgba(255,255,255,0.05)',
      '--mgga-bg-window': p.bg, '--mgga-bg-chat': p.card,
      '--mgga-bg-sidebar': p.side, '--mgga-bg-editor': p.card,
      '--mgga-surface-sheet': p.card, '--mgga-surface-bubble': p.card,
      '--mgga-surface-popover': p.card, '--mgga-surface-input': p.sub, '--mgga-surface-header': p.side,
      // —— 级联 / 方案 / 强调色 ——
      '--window-bg': p.bg, '--mgga-accent': HOST_ACCENT, '--mgga-accent-base': HOST_ACCENT,
      '--foreground': p.card, '--muted-foreground': p.sub, '--border': 'rgba(127,127,127,0.2)',
      // —— 文字色（改动 2 钉回用：宿主原值，不带 color-mix / transparent）——
      '--mgga-text-primary': p.card, '--mgga-text-secondary': p.sub, '--mgga-text-faint': p.sub
    })[k] || '';
  };
  return {
    getPropertyValue(k) {
      // 内联声明（含 setProperty(k,v,'important')）优先于宿主变量；
      // 带 !important 的内联声明绝不被 hostVar 覆盖（getPropertyPriority 可断言）。
      if (el.style._p[k]) return el.style.getPropertyValue(k);
      if (rootFallbackOverride && rootFallbackOverride[k]) return rootFallbackOverride[k];
      return hostVar(k);
    },
    getPropertyPriority(k) { return el.style.getPropertyPriority(k); },
    get backgroundColor() {
      const inline = el.style.backgroundColor;   // 走 _p['background-color']
      if (inline) return inline;
      return PALETTE[theme()].bg;
    }
  };
}

// ⑥ store 初始 enabled:false（关闭态才是用户踩到的场景）；T1–T5 显式启用分组
const INITIAL_STATE = {
  v: 2, enabled: false,
  wp: { kind: 'preset', id: 'aurora', blur: 0, dim: null, scale: 1 },
  glass: { on: true, alpha: 0.78, sidebarDelta: -0.06 },
  accent: { hue: null }, scheme: { id: 'violet' }, ui: { fab: true }
};
const store = new Map([['mgga.appearance.v1', JSON.stringify(INITIAL_STATE)]]);
const localStorage = {
  getItem(k) { return store.has(k) ? store.get(k) : null; },
  setItem(k, v) { store.set(k, String(v)); },
  removeItem(k) { store.delete(k); }
};

// ⑧ IDB：可驱动 stub（open → transaction/objectStore.put/get），IDB.fail 让 open 走 onerror
const IDB = { fail: false, data: new Map() };
function makeDb() {
  return {
    objectStoreNames: { contains: (n) => n === 'img' },
    createObjectStore() {},
    transaction() {
      const tx = {
        oncomplete: null, onerror: null, error: null,
        objectStore() {
          return {
            put(v, k) { IDB.data.set(k, v); },
            get(k) {
              const rq = { result: IDB.data.has(k) ? IDB.data.get(k) : null, onsuccess: null, onerror: null };
              queueMicrotask(() => { if (rq.onsuccess) rq.onsuccess(); });
              return rq;
            }
          };
        }
      };
      queueMicrotask(() => { if (tx.oncomplete) tx.oncomplete(); });
      return tx;
    }
  };
}
const indexedDB = {
  open() {
    const req = { result: null, error: null, onupgradeneeded: null, onsuccess: null, onerror: null };
    queueMicrotask(() => {
      if (IDB.fail) { req.error = new Error('IDB disabled (stub)'); if (req.onerror) req.onerror(); return; }
      req.result = makeDb();
      if (req.onupgradeneeded) req.onupgradeneeded();
      if (req.onsuccess) req.onsuccess();
    });
    return req;
  }
};

// ⑪ FileReader / Image / Blob / URL：驱动 importImage 成功 / 失败分支
const FR = { fail: false };
const IMG = { fail: false };
function FileReader() { this.result = null; this.onload = null; this.onerror = null; }
FileReader.prototype.readAsDataURL = function () {
  queueMicrotask(() => {
    if (FR.fail) { if (this.onerror) this.onerror(); return; }
    this.result = 'data:image/png;base64,STUBDATAURL';
    if (this.onload) this.onload();
  });
};
FileReader.prototype.readAsText = function () {
  queueMicrotask(() => { this.result = '{}'; if (this.onload) this.onload(); });
};
function Image() {
  this.naturalWidth = 0; this.naturalHeight = 0;
  this.onload = null; this.onerror = null;
  let src = '';
  Object.defineProperty(this, 'src', {
    configurable: true,
    get() { return src; },
    set(v) {
      src = String(v);
      if (IMG.fail) { if (this.onerror) this.onerror(); return; }
      this.naturalWidth = 1600; this.naturalHeight = 900;
      if (this.onload) this.onload();
    }
  });
}
function Blob(parts, opts) { this.parts = parts; this.type = (opts && opts.type) || ''; }
const URL = { createObjectURL() { return 'blob:mgga-stub'; }, revokeObjectURL() {} };

// ⑨ rAF：队列 + flush()，让 applySoft() 的合并可被断言
const rafQueue = [];
let rafId = 0;
function requestAnimationFrame(fn) { rafQueue.push(fn); return ++rafId; }
function flush() {
  let rounds = 0;
  while (rafQueue.length && rounds++ < 50) {
    const batch = rafQueue.splice(0);
    for (const fn of batch) fn();
  }
  return rounds;
}
const pendingRaf = () => rafQueue.length;

// ⑩ console：warn / error 记录下来供断言
const logs = { log: [], warn: [], error: [] };
const consoleStub = {
  log(...a) { logs.log.push(a.join(' ')); },
  warn(...a) { logs.warn.push(a.join(' ')); },
  error(...a) { logs.error.push(a.join(' ')); }
};

const sandbox = {
  window: W, document, getComputedStyle, localStorage,
  indexedDB, requestAnimationFrame, cancelAnimationFrame: () => {}, MutationObserver,
  CustomEvent: CustomEventStub,
  console: consoleStub,
  FileReader, Image, Blob, URL,
  setTimeout, clearTimeout
};
function loadModule() {
  return new Function(...Object.keys(sandbox), code)(...Object.values(sandbox));
}
loadModule();
let A = W.__MGGA_APPEARANCE;
if (!A) throw new Error('模块未挂载 __MGGA_APPEARANCE');

// 重新载入模块：重置 stub DOM / 配置 / 观察者 / 事件 / rAF / 日志，得到干净隔离的环境。
// 复用同一份 code 与 sandbox 对象，只重置其内部状态；A 用 let 重新指向新 IIFE 实例。
function resetNode(el) {
  el.children.length = 0;
  el.attrs = {};
  el.id = '';
  el.className = '';
  el.textContent = '';
  el.parentNode = null;
  el.isConnected = true;
  for (const k of Object.keys(el.style._p)) delete el.style._p[k];
}
function reload(initial, theme) {
  try { document.dispatchEvent(new CustomEventStub('mgga:appearance-dispose', { detail: { next: 'reload', id: 'repro-reload' } })); } catch (e) { void e; }
  resetNode(html); resetNode(head); resetNode(body);
  body.className = theme || 'theme-dark';
  cssTexts.length = 0;
  store.clear();
  store.set('mgga.appearance.v1', JSON.stringify(initial || INITIAL_STATE));
  moCallbacks.length = 0;
  classMutations = 0;
  document._listeners = Object.create(null);
  W._listeners = Object.create(null);
  moCallbacks.length = 0;
  document._listeners = Object.create(null);
  W._listeners = Object.create(null);
  delete W.__MGGA_APPEARANCE;
  delete W.__MGGA_FS_BRIDGE;
  delete W.__mggaKeydownBound;
  if (html.dataset && html.dataset.mggaCleanHostVars) delete html.dataset.mggaCleanHostVars;
  rafQueue.length = 0;
  logs.log.length = 0; logs.warn.length = 0; logs.error.length = 0;
  IDB.fail = false; IDB.data.clear();
  FR.fail = false; IMG.fail = false;
  loadModule();
  A = W.__MGGA_APPEARANCE;
  if (!A) throw new Error('reload 后模块未挂载 __MGGA_APPEARANCE');
  return A;
}

// 助手：CSS 文本 / 控件触发 / 断言
const cssRules = () => cssTexts.join('\n');
function fire(node, evName) {
  if (!node || node.disabled === true) return false;   // 真实 DOM：disabled 控件不派发这些事件
  const fn = node['on' + evName];
  if (typeof fn !== 'function') return false;
  fn.call(node, { type: evName, target: node, preventDefault() {}, stopPropagation() {} });
  return true;
}
let PASS = 0, FAIL = 0;
const FAILS = [];
const GUARDS = [];        // 「恒真守卫」：产品修复后恒真的回归保护，非缺陷探针；汇总单独注明
function check(label, cond, detail) {
  if (cond) { PASS++; console.log('  [PASS] ' + label); }
  else { FAIL++; FAILS.push(label); console.log('  [FAIL] ' + label + (detail ? '  -> ' + detail : '')); }
}
function guard(label, cond, detail) { GUARDS.push(label); return check(label, cond, detail); }
function eq(label, got, want) { check(label, got === want, 'got=' + JSON.stringify(got) + ' want=' + JSON.stringify(want)); }
function deepEq(label, a, b) { check(label, JSON.stringify(a) === JSON.stringify(b), 'before=' + JSON.stringify(a) + ' after=' + JSON.stringify(b)); }

const veil = () => {
  const layer = document.getElementById('mgga-wallpaper-layer');
  return layer && layer.querySelector('.mgga-wp-veil');
};
const line = (t) => console.log('\n--- ' + t + ' ---');

line('T0 模块加载');
console.log('version =', A.version, '| state.enabled =', A.state().enabled);

// ===== 启用态分组：store 初始为 enabled:false，T1–T5 需显式启用才能跑原逻辑 =====
line('启用态分组 · 显式启用（T1–T5 前置）');
A.set({ enabled: true, scheme: { id: 'violet' }, wp: { kind: 'preset', id: 'aurora', dim: null } });

line('T1 工单 3.3 · 关「表面半透明」是否连坐清掉方案色');
console.log('开启态 --background =', body.style.getPropertyValue('--background'));
A.set({ glass: { on: false } });
console.log('关玻璃后 --background =', body.style.getPropertyValue('--background'),
  '（violet 方案色应为 #0b0812）');

line('T2 工单 3.3 · accent.hue 分支写的 --mgga-accent 有没有登记进清理表');
A.set({ scheme: { id: null }, accent: { hue: 30 }, glass: { on: true }, enabled: true });
const a1 = body.style.getPropertyValue('--mgga-accent');
A.set({ glass: { alpha: 0.5 } });
const a2 = body.style.getPropertyValue('--mgga-accent');
A.set({ enabled: false });
const a3 = body.style.getPropertyValue('--mgga-accent');
console.log('第 1 次 apply :', a1);
console.log('第 2 次 apply :', a2, '| 嵌套累加 =', /hsl\(from hsl\(/.test(a2));
console.log('关闭外观之后 :', a3 || '(空)', '| priority =',
  body.style.getPropertyPriority('--mgga-accent') || '(空)');

line('T3 readThemeBase · 切主题后遮罩会不会退回硬编码（复审必修②）');
const MIX_RE = /color-mix\(in srgb, (rgb\([^)]*\)|#[0-9a-fA-F]{3,6}) (\d+)%/;
const mixBase = (s) => { const m = String(s || '').match(MIX_RE); return m ? m[1] : '(解析失败)'; };
A.set({ enabled: true, glass: { on: true }, scheme: { id: null }, accent: { hue: null }, wp: { kind: 'preset', id: 'aurora', dim: null } });
const v1 = veil() && veil().style.background;
body.className = 'theme-light';               // 宿主切到浅色主题
fireMutation(body, 'class');                 // 走带 attributeFilter 的 MO 派发
const v2 = veil() && veil().style.background;
const HARDCODED = ['rgb(11,11,13)', 'rgb(255,255,255)'];
console.log('深色主题 veil =', v1, '| 底色 =', mixBase(v1));
console.log('浅色主题 veil =', v2, '| 底色 =', mixBase(v2));
const followedTheme = mixBase(v1) !== mixBase(v2) && !HARDCODED.includes(mixBase(v2));
console.log('结论 =', followedTheme ? '✓ 跟着主题走' : '✗ 退化到硬编码兜底');

line('T4 工单 3.6 · 同态 classList.toggle 会不会自激');
const m0 = classMutations;
A.set({ glass: { alpha: 0.6 } });
A.set({ glass: { alpha: 0.7 } });
A.set({ glass: { alpha: 0.8 } });
console.log('3 次 apply 的 class mutation 增量 =', classMutations - m0, '（0 = 无自激）');

line('T5 深色方案 + 亮壁纸 + 低不透明度：正文实际对比度（踩保命下限）');
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const rgbOf = (c) => (c[0] === '#' ? hex(c) : c.match(/\d+/g).slice(0, 3).map(Number));
const lum = (rgb) => {
  const f = rgb.map((v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); });
  return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2];
};
const ratio = (a, b) => { const x = lum(a), y = lum(b); return ((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)).toFixed(2); };
A.set({ enabled: true, glass: { on: true }, scheme: { id: 'violet' }, accent: { hue: null }, wp: { kind: 'preset', id: 'aurora', dim: null } });
const brightWall = hex('#fbfcfe');
let worst = Infinity, worstAt = '';
// 遍历所有方案 × 滑块极值，找全局最差（正文色也要按方案自己的 --foreground 取，不能拿 violet 的去测浅色方案）
for (const sc of A.schemes()) {
  A.set({ scheme: { id: sc.id } });
  const textRgb = rgbOf(body.style.getPropertyValue('--foreground') || '#000000');
  for (const a of [0.98, 0.6, 0.15, 0]) {
    A.set({ glass: { alpha: a } });
    const decl = body.style.getPropertyValue('--card') || body.style.getPropertyValue('--background');
    const m = String(decl).match(MIX_RE);
    const baseRgb = m ? rgbOf(m[1]) : hex('#ffffff');
    const eff = m ? Number(m[2]) / 100 : NaN;
    // 必须把遮罩也算进去：表面是盖在「被遮罩压过的壁纸」上面，不是直接盖在壁纸上。
    // 漏掉这一层就会得出「怎么调都 1.1:1」的假结论（P-033 的教训）。
    const vs = String((veil() && veil().style.background) || '');
    const vm = vs.match(/color-mix\(in srgb, (.+?) (\d+)%,/);
    const veilRgb = vm ? rgbOf(vm[1]) : hex('#000000');
    const veilPct = vm ? Number(vm[2]) / 100 : 0;
    const veiledWall = brightWall.map((c, i) => Math.round(veilPct * veilRgb[i] + (1 - veilPct) * c));
    const surface = baseRgb.map((c, i) => Math.round(eff * c + (1 - eff) * veiledWall[i]));
    const cr = Number(ratio(textRgb, surface));
    if (cr < worst) { worst = cr; worstAt = sc.id + ' @alpha=' + a + ' → 表面 rgb(' + surface.join(',') + ') 实际 alpha=' + Math.round(eff * 100) + '% 正文 rgb(' + textRgb.join(',') + ')'; }
  }
}
console.log('全局最差：' + worstAt);
console.log('正文最差对比度 ' + worst.toFixed(2) + ':1 →', worst >= 4.5 ? '✓ 达 AA' : '✗ 低于 4.5');

line('T7 恢复原生：reset 之后 html/body 上还能不能找到我们写过的变量（用户反馈「恢复不了原生」）');
A.set({ enabled: true, glass: { on: true }, scheme: { id: 'violet' }, wp: { kind: 'preset', id: 'aurora', dim: null } });
A.set({ glass: { alpha: 0.5 } });
// 值为空的条目（如 setProperty('background-color','') 的装回空值）不是「残留变量」：
// 真实 DOM 里传空值即移除声明，stub 也同步该语义，这里再做一层过滤兜底。
const inlineEntries = (el) => Object.keys(el.style._p).map((k) => ({ k: k, v: el.style._p[k].v }));
const snap = (el) => inlineEntries(el).filter((e) => String(e.v).trim() !== '').map((e) => e.k + '=' + e.v);
const beforeN = inlineEntries(body).length + inlineEntries(html).length;
const layerBefore = !!document.getElementById('mgga-wallpaper-layer');
A.reset();
const left = [...snap(body), ...snap(html)];
const allInline = [...inlineEntries(body), ...inlineEntries(html)];
const managedResidue = allInline.filter((e) => e.k.indexOf('--') === 0 && String(e.v).trim() !== '');
const bgPrevResidue = allInline.filter((e) => e.k === '--mgga-bg-prev');
console.log('reset 前内联变量数 =', beforeN, '| 壁纸层存在 =', layerBefore);
console.log('reset 后残留 =', left.length ? left.join('  ') : '(无)');
console.log('壁纸层已拆 =', !document.getElementById('mgga-wallpaper-layer'),
  '| class 已去 =', !hasClass(body.className, 'mgga-appearance-on'),
  '| data 属性已摘 =', body.getAttribute('data-mgga-scheme') === null);
check('T7 无 MGGA 管理的 --* 自定义变量残留', managedResidue.length === 0,
  managedResidue.length ? managedResidue.map((e) => e.k + '=' + e.v).join('  ') : '(无)');
check('T7 无 --mgga-bg-prev 装回标记内联残留', bgPrevResidue.length === 0,
  bgPrevResidue.length ? bgPrevResidue.map((e) => e.k + '=' + e.v).join('  ') : '(无)');

line('T8 面板开关：open → 点 ✕ → 再 open（用户反馈「这个菜单没有收起功能」）');
const panelEl = () => document.getElementById('mgga-appearance-panel');
A.open();
const p1 = panelEl();
const closeBtn = p1 && p1.querySelector('.mgga-ap-close');
console.log('open 后：panel 存在 =', !!p1, '| display =', p1 && (p1.style.display || '(未设置)'),
  '| ✕ 按钮找到 =', !!closeBtn, closeBtn && ('文本=' + JSON.stringify(closeBtn.textContent)));
if (closeBtn && typeof closeBtn.onclick === 'function') {
  closeBtn.onclick();
  console.log('点 ✕ 后：display =', panelEl() && (panelEl().style.display || '(未设置)'));
} else {
  console.log('点 ✕ 后：无法执行 —— 按钮不存在或没有 onclick');
}
const fabBefore = !!document.getElementById('mgga-appearance-fab');
A.open();
console.log('再 open 后：display =', panelEl() && (panelEl().style.display || '(未设置)'),
  '| 浮动入口存在 =', fabBefore);

line('T8b 收起：点标题条折叠 → 再点展开');
const p2 = panelEl();
const hdmain = p2 && p2.querySelector('.mgga-ap-hdmain');
const chevTxt = () => {
  const c = panelEl() && panelEl().querySelector('.mgga-ap-chev');
  return c ? c.textContent : '(找不到)';
};
if (hdmain && typeof hdmain.onclick === 'function') {
  hdmain.onclick();
  const stored = JSON.parse(store.get('mgga.appearance.v1') || '{}');
  console.log('折叠后：class 含 mgga-ap-collapsed =', hasClass(panelEl().className, 'mgga-ap-collapsed'),
    '| chev =', JSON.stringify(chevTxt()),
    '| state.ui.collapsed =', A.state().ui.collapsed,
    '| 已落盘 =', !!(stored.ui && stored.ui.collapsed === true));
  hdmain.onclick();
  console.log('再点一次：class 含 mgga-ap-collapsed =', hasClass(panelEl().className, 'mgga-ap-collapsed'),
    '| chev =', JSON.stringify(chevTxt()),
    '| state.ui.collapsed =', A.state().ui.collapsed);
} else {
  console.log('无法执行 —— 找不到 .mgga-ap-hdmain 或它没有 onclick');
}
console.log('✕ 可见落点 = title:', JSON.stringify(p2 && p2.querySelector('.mgga-ap-close').title),
  '| aria-label:', JSON.stringify(p2 && p2.querySelector('.mgga-ap-close').getAttribute('aria-label')));
console.log('面板 DOM 事件绑定 = keydown:', W.__mggaKeydownBound === true ? '有' : '(未暴露，无法从外部判定)');

line('T6 build_schemes.js 对非法颜色是否优雅报错（只校验，不写文件）');
const bsrc = fs.readFileSync(path.join(ROOT, 'tools', 'build_schemes.js'), 'utf8').replace(/^#![^\n]*\n/, '\n');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mgga-scheme-'));
try {
  fs.writeFileSync(path.join(tmp, 'bad.json'), JSON.stringify({
    id: 'badone', name: '坏样例', group: 'a', desc: '非法颜色', mode: 'light',
    palette: {
      accent: '#2f6feb', bg: '#f6f7f9', card: '#ffffff', sidebar: '#eef1f5',
      text: 'not-a-color', faint: '#6b7280', border: 'rgba(17,24,39,0.09)'
    },
    wall: { css: 'linear-gradient(#fff,#eee)', veil: 0.3 }, swatch: ['#fff', '#eee', '#2f6feb']
  }));
  const patched = bsrc.replace(/const SCHEME_DIR = .*;/, 'const SCHEME_DIR = ' + JSON.stringify(tmp) + ';');
  const fakeProcess = { argv: ['node', 'build_schemes.js', '--check'], exit() {} };
  let out = '';
  const fakeConsole = { log(...a) { out += a.join(' ') + '\n'; }, error(...a) { out += a.join(' ') + '\n'; } };
  try {
    new Function('require', 'process', 'console', '__dirname', patched)(require, fakeProcess, fakeConsole, ROOT);
    console.log('未抛异常，输出：\n' + out.trim());
  } catch (e) {
    console.log('抛出未捕获异常：', e && e.message);
    console.log('崩溃前输出：', out.trim() || '(空)');
  }
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}

// =====================================================================
// 禁用态分组 T9–T15：每个用例用 reload() 重新载入模块，得到干净隔离的环境
// =====================================================================
(async function runNewCases() {
  const LS = 'mgga.appearance.v1';
  const HOST_BG = 'rgb(18, 22, 30)';
  const tick = () => new Promise((r) => setImmediate(r));
  const seedHostBg = () => {
    html.style.setProperty('background-color', HOST_BG);
    body.style.setProperty('background-color', HOST_BG);
    html.style.setProperty('background', HOST_BG);
    body.style.setProperty('background', HOST_BG);
  };
  const hostBgIntact = () =>
    body.style.getPropertyValue('background-color') === HOST_BG &&
    html.style.getPropertyValue('background-color') === HOST_BG &&
    body.style.getPropertyValue('background') === HOST_BG &&
    html.style.getPropertyValue('background') === HOST_BG;
  const controls = (p) => ({
    chips: p.querySelectorAll('.mgga-ap-chip'),
    sws: p.querySelectorAll('.mgga-ap-sw'),
    ranges: p.querySelectorAll('input[type=range]'),
    boxes: p.querySelectorAll('.mgga-ap-toggle input[type=checkbox]')
  });
  // 按 label 文本精确定位 checkbox，避免误选到「显示浮动入口」逃生口。
  // createTextNode 生成的文本节点 tagName 为 '#TEXT'，textContent 即文案。
  const checkboxByLabel = (p, text) => {
    const labels = p.querySelectorAll('.mgga-ap-toggle');
    for (const lab of labels) {
      const hit = lab.children.some((ch) => ch.tagName === '#TEXT' && String(ch.textContent).trim() === text);
      if (hit) return lab.querySelector('input[type=checkbox]');
    }
    return null;
  };

  // ---- T9 · 主开关关闭时不再吞点击：点击即自动开启 state.enabled=true 并应用 ----
  line('T9 关闭态点击控件自动顺手开启 enabled=true 并应用（不吞点击 + reset 完整恢复宿主背景）');
  const t9 = [
    { name: '壁纸 sw', ev: 'click', pick: (p, c) => c.sws.find((x) => x.getAttribute('data-id') && x.getAttribute('data-id') !== 'aurora') || c.sws[0],
      verify: () => A.state().wp.kind === 'none' || A.state().wp.id !== 'aurora' },
    { name: '滑杆 range', ev: 'input', pick: (p, c) => { const r = c.ranges.find((x) => x.getAttribute('data-key') === 'alpha') || c.ranges[0]; if (r) r.value = '55'; return r; },
      verify: () => Number(A.state().glass.alpha) === 0.45 },
    { name: '表面半透明 checkbox', ev: 'change', pick: (p, c) => {
        const g = checkboxByLabel(p, '表面半透明') || p.querySelector('input[data-key="glassOn"]');
        if (g) g.checked = !g.checked;
        return g;
      },
      verify: () => A.state().glass.on === false }
  ];
  for (const t of t9) {
    reload(INITIAL_STATE);
    seedHostBg();                       // 在 boot 之后重新预置宿主内联背景
    A.open();
    const p = panelEl();
    eq('T9/' + t.name + ' · 初始面板 data-enabled==="0"', p.getAttribute('data-enabled'), '0');
    const c = controls(p);
    const lsBefore = localStorage.getItem(LS);
    const picked = t.pick(p, c);
    const arr = Array.isArray(picked) ? picked : [picked];
    check('T9/' + t.name + ' · 控件定位成功', arr.length > 0 && arr.every((n) => !!n));
    arr.forEach((n) => fire(n, t.ev));
    flush();                            // 让 applySoft() 的 rAF 合并后的 apply() 真正跑完
    eq('T9/' + t.name + ' · 自动开启 state.enabled===true', A.state().enabled, true);
    eq('T9/' + t.name + ' · 面板 data-enabled 同步为 "1"', p.getAttribute('data-enabled'), '1');
    check('T9/' + t.name + ' · 点击配置已生效', t.verify());
    check('T9/' + t.name + ' · localStorage 已同步落盘', localStorage.getItem(LS) !== lsBefore);
    A.reset();
    guard('T9/' + t.name + ' · reset 后宿主内联背景完整装回【回归保护/恒真守卫】', hostBgIntact());
  }
  check('stub 自检 · querySelectorAll("body *") 返回真实节点', document.querySelectorAll('body *').length > 0);
  check('stub 自检 · rAF 已队列化（flush 后无遗留）', pendingRaf() === 0);

  // ---- T9b · 逃生口契约（正向断言，不是把红改绿）----
  // 规格 A.1：启用开关 / 恢复原生外观 / 导出配置 / 「显示浮动入口」是禁用态保留可用的逃生口。
  // 它只管 UI 偏好，禁用态切换应当生效：ui.fab 变 false、写回 LS、buildFab() 移除 FAB 节点。
  line('T9b 逃生口契约（禁用态「显示浮动入口」仍可改）');
  reload(INITIAL_STATE);
  A.open();
  const p9b = panelEl();
  const fabBox9b = checkboxByLabel(p9b, '显示浮动入口') || p9b.querySelectorAll('.mgga-ap-toggle input[type=checkbox]')[2];
  check('T9b 定位到「显示浮动入口」开关', !!fabBox9b);
  check('T9b 起始 FAB 节点存在', !!document.getElementById('mgga-appearance-fab'));
  if (fabBox9b) { fabBox9b.checked = false; fire(fabBox9b, 'change'); }
  const st9b = A.state();
  eq('T9b 禁用态切 FAB：ui.fab 变 false（逃生口生效）', st9b.ui && st9b.ui.fab, false);
  let lsFab9b = null;
  try { const o = JSON.parse(localStorage.getItem(LS) || '{}'); lsFab9b = o.ui && o.ui.fab; } catch (e) { void e; }
  eq('T9b ui.fab=false 已写入 localStorage', lsFab9b, false);
  check('T9b FAB 节点被 buildFab() 移除', !document.getElementById('mgga-appearance-fab'));

  // ---- T10 · 启用态正常 ----
  line('T10 启用态正常（启用开关键 / 状态行 / data-enabled / 点方案 chip）');
  reload(INITIAL_STATE);
  A.open();
  const p10 = panelEl();
  const boxes10 = p10.querySelectorAll('.mgga-ap-toggle input[type=checkbox]');
  const enableBox = boxes10[0];
  enableBox.checked = true;
  fire(enableBox, 'change');
  eq('T10 A.state().enabled===true', A.state().enabled, true);
  eq('T10 面板 data-enabled==="1"', p10.getAttribute('data-enabled'), '1');
  check('T10 状态行文本更新（不再是「当前：原生外观」）',
    /当前：/.test(p10.__status.textContent) && !/原生外观/.test(p10.__status.textContent),
    'status=' + JSON.stringify(p10.__status.textContent));
  eq('T10 A-14 面板已移除配色方案 .mgga-ap-schemes', p10.querySelectorAll('.mgga-ap-schemes').length, 0);
  eq('T10 A-14 scheme.id 保持 null（仅跟随系统浅/深色）', A.state().scheme && A.state().scheme.id, null);

  // ---- T11 · 开关 ↔ 面板同步 ----
  line('T11 开关 ↔ 面板同步（面板是构建那一刻的快照缺陷）');
  reload(INITIAL_STATE);
  A.open();                             // 以禁用态构建面板（旧快照）
  A.close();                            // 面板关着
  A.set({ enabled: true, scheme: { id: 'violet' },
    wp: { kind: 'preset', id: 'mesh', blur: 12, dim: null, scale: 1.4 },
    glass: { on: false, alpha: 0.3, sidebarDelta: -0.06 } });
  A.open();                             // 修复后应 syncPanel；不再重建
  const p11 = panelEl();
  const st11 = A.state();
  const boxes11 = p11.querySelectorAll('input[type=checkbox]');
  eq('T11 5 个 checkbox 数量', boxes11.length, 5);
  const boxByKey = {};
  boxes11.forEach((b) => { boxByKey[b.getAttribute('data-key')] = b; });
  eq('T11 启用 checkbox 与 state 一致', boxByKey.enabled && boxByKey.enabled.checked, !!st11.enabled);
  eq('T11 玻璃 checkbox 与 state 一致', boxByKey.glassOn && boxByKey.glassOn.checked, !!st11.glass.on);
  eq('T11 输入框轻磨砂 checkbox 与 state 一致', boxByKey.controlBlur && boxByKey.controlBlur.checked, st11.glass.controlBlur !== false);
  eq('T11 可读性保护 checkbox 与 state 一致', boxByKey.readabilityGuard && boxByKey.readabilityGuard.checked, st11.glass.readabilityGuard !== false);
  eq('T11 FAB checkbox 与 state 一致', boxByKey.fab && boxByKey.fab.checked, !!(st11.ui && st11.ui.fab));
  const ranges11 = p11.querySelectorAll('input[type=range]');
  eq('T11 15 个滑杆数量（基础 5 + 字体清晰度 1 + 滤镜强度 1 + 高级 8）', ranges11.length, 15);
  const byKey = {};
  ranges11.forEach((r) => { byKey[r.getAttribute('data-key')] = r; });
  eq('T11 blur 滑杆与 state 一致', byKey.blur && byKey.blur.value, String(st11.wp.blur));
  eq('T11 texOpacity 滑杆与 state 一致', byKey.texOpacity && byKey.texOpacity.value, String((st11.texture && st11.texture.opacity) || 0.35));
  eq('T11 scale 滑杆与 state 一致', byKey.scale && byKey.scale.value, String(st11.wp.scale));
  eq('T11 alpha 滑杆与 state 一致（100-不透明度%）', byKey.alpha && byKey.alpha.value, String(Math.round((1 - st11.glass.alpha) * 100)));
  check('T11 dim 滑杆为有效数值', !!byKey.dim && isFinite(Number(byKey.dim.value)));
  eq('T11 hue 滑杆与 state 一致', byKey.hue && byKey.hue.value, String((st11.accent && st11.accent.hue) || 0));
  eq('T11 bubbleRadius 滑杆与 state 一致', byKey.bubbleRadius && byKey.bubbleRadius.value, String((st11.detail && st11.detail.bubbleRadius) || 14));
  const status11 = p11.__status.textContent;
  check('T11 __status 文本与 state 一致（启用态文案）',
    /当前：/.test(status11) && !/原生外观/.test(status11),
    'status=' + JSON.stringify(status11));

  // ---- T12 · 恢复原生后重启一致 ----
  line('T12 恢复原生后重启一致（reset 应写回 wp.kind="none" 而非 removeItem）');
  reload(INITIAL_STATE);
  A.open();
  A.set({ enabled: true, scheme: { id: 'violet' }, wp: { kind: 'preset', id: 'aurora' } });
  A.reset();
  const saved12 = localStorage.getItem(LS);
  check('T12 reset 未清空 localStorage（写回而非 removeItem）', saved12 !== null, 'got=' + saved12);
  let bootKind12 = null;
  try { const o = JSON.parse(saved12 || '{}'); bootKind12 = o.wp && o.wp.kind; } catch (e) { void e; }
  eq('T12 重启后 wp.kind==="none"（不是 defaults 的 aurora）', bootKind12, 'none');

  // ---- T13 · Esc / 点外不误关 ----
  line('T13 Esc / 点工作区不误关 / 点 FAB 不误关 / 点面板内不关');
  reload(INITIAL_STATE);
  A.open();
  const p13 = panelEl();
  const shown = () => p13.style.display !== 'none';
  dispatch('keydown', { key: 'Escape' });
  check('T13 Esc 关面板', !shown(), 'display=' + p13.style.display);
  A.open();
  dispatch('mousedown', { target: body });
  check('T13 点工作区任意位置不强制关闭面板（方便边调边对照）', shown(), 'display=' + p13.style.display);
  A.open();
  const fab = document.getElementById('mgga-appearance-fab');
  const fabChild = makeEl('span');
  if (fab) fab.appendChild(fabChild);
  dispatch('mousedown', { target: fabChild });
  check('T13 点 FAB 子树不误关', shown(), 'display=' + p13.style.display);
  A.open();
  const inner13 = p13.querySelector('.mgga-ap-title') || p13;
  dispatch('mousedown', { target: inner13 });
  check('T13 点面板内不关', shown(), 'display=' + p13.style.display);

  // ---- T14 · IDB 失败分支落盘 ----
  line('T14 IDB 失败分支落盘（漏 save() 缺陷）');
  reload(INITIAL_STATE);
  IDB.fail = true;                      // open() 走 onerror → idbSet reject → importImage 的 catch 分支
  A.open();
  const p14 = panelEl();
  p14.__file.files = [{ name: 'stub.png' }];
  fire(p14.__file, 'change');           // → importImage(f)
  await tick(); await tick();           // 等 FileReader / Image / IDB / Promise 链跑完
  let kind14 = null;
  try { const o = JSON.parse(localStorage.getItem(LS) || '{}'); kind14 = o.wp && o.wp.kind; } catch (e) { void e; }
  eq('T14 IDB 失败后 localStorage.wp.kind==="image"（catch 分支需 save()）', kind14, 'image');
  check('T14 无 console.error / 未捕获异常', logs.error.length === 0, 'errors=' + logs.error.length);
  IDB.fail = false;

  // ---- T15 · 折叠态状态行可见 ----
  line('T15 折叠态状态行可见（折叠规则排除 .mgga-ap-status）');
  reload(INITIAL_STATE);
  A.open();
  if (typeof A.setCollapsed === 'function') A.setCollapsed(true);
  else A.set({ ui: { collapsed: true } });
  const css15 = cssRules();
  check('T15 cssRules() 含折叠 display:none 规则', /\.mgga-ap-collapsed[^{]*\{[^}]*display:\s*none/i.test(css15));
  check('T15 折叠规则排除 .mgga-ap-status（状态行不会被 display:none 藏掉）',
    /\.mgga-ap-collapsed[^{]*:not\([^)]*\.mgga-ap-status/.test(css15),
    '折叠片段=' + JSON.stringify((css15.match(/[^\n]*mgga-ap-collapsed[^\n]*/g) || []).slice(0, 3).join(' | ')));

  // ---- T16 · 宿主背景装回语义（专测 83bc912 的 purgeAll 改动；独立用例，不并进 T9）----
  line('T16 宿主背景装回语义（--mgga-bg-prev 值+优先级 / 两条关闭入口 / 非法 JSON）');
  const BG_H = 'rgb(17, 34, 51)';
  const BG_B = 'rgb(68, 85, 102)';
  const BG_SH_H = 'linear-gradient(#010203, #040506)';
  const BG_SH_B = 'linear-gradient(#070809, #0a0b0c)';
  // html / body 两层各预置不同颜色且带 important 优先级；另预置 background 简写（断言它没被删）。
  const seedBgT16 = () => {
    html.style.setProperty('background-color', BG_H, 'important');
    body.style.setProperty('background-color', BG_B, 'important');
    html.style.setProperty('background', BG_SH_H);
    body.style.setProperty('background', BG_SH_B);
  };
  // 启用外观 → applyGlass() 写 --mgga-bg-prev 并把两层 background-color 改成 transparent !important
  const enableT16 = () => A.set({ enabled: true, wp: { kind: 'preset', id: 'aurora', dim: null } });
  const recOf = (el) => { try { return JSON.parse(el.style.getPropertyValue('--mgga-bg-prev') || 'null'); } catch (e) { return null; } };
  const midT16 = (tag) => {
    const rh = recOf(html), rb = recOf(body);
    check(tag + ' · html 层写下 --mgga-bg-prev', !!rh && typeof rh === 'object');
    check(tag + ' · body 层写下 --mgga-bg-prev', !!rb && typeof rb === 'object');
    eq(tag + ' · html 标记 v 与预置一致', rh && rh.v, BG_H);
    eq(tag + ' · html 标记 p 为 important', rh && rh.p, 'important');
    eq(tag + ' · body 标记 v 与预置一致', rb && rb.v, BG_B);
    eq(tag + ' · body 标记 p 为 important', rb && rb.p, 'important');
    eq(tag + ' · html background-color 已 transparent', html.style.getPropertyValue('background-color'), 'transparent');
    eq(tag + ' · body background-color 已 transparent', body.style.getPropertyValue('background-color'), 'transparent');
  };
  const finalT16 = (tag) => {
    eq(tag + ' · html background-color 值装回', html.style.getPropertyValue('background-color'), BG_H);
    eq(tag + ' · html 优先级装回 important', html.style.getPropertyPriority('background-color'), 'important');
    eq(tag + ' · body background-color 值装回', body.style.getPropertyValue('background-color'), BG_B);
    eq(tag + ' · body 优先级装回 important', body.style.getPropertyPriority('background-color'), 'important');
    eq(tag + ' · html background 简写未被删', html.style.getPropertyValue('background'), BG_SH_H);
    eq(tag + ' · body background 简写未被删', body.style.getPropertyValue('background'), BG_SH_B);
    eq(tag + ' · html --mgga-bg-prev 无残留', html.style.getPropertyValue('--mgga-bg-prev'), '');
    eq(tag + ' · body --mgga-bg-prev 无残留', body.style.getPropertyValue('--mgga-bg-prev'), '');
  };
  const enableCheckboxT16 = () => {
    A.open();                                   // 构建面板，启用开关此时 checked=true
    return panelEl().querySelectorAll('.mgga-ap-toggle input[type=checkbox]')[0];
  };

  // 子例 A：启用开关 onchange → apply() 关闭分支 → purgeAll()（第一条入口）
  reload(INITIAL_STATE); seedBgT16(); enableT16();
  midT16('T16/关闭开关入口 中间态');
  const chkT16 = enableCheckboxT16();
  check('T16/关闭开关入口 · 定位到启用开关', !!chkT16);
  if (chkT16) { chkT16.checked = false; fire(chkT16, 'change'); }
  finalT16('T16/关闭开关入口 终态');

  // 子例 B：A.reset() → resetToNative() → purgeAll()（第二条入口，独立环境重新走完整链路）
  reload(INITIAL_STATE); seedBgT16(); enableT16();
  midT16('T16/reset 入口 中间态');
  A.reset();
  finalT16('T16/reset 入口 终态');

  // 子例 C：异常路径——某 host 的标记写成非法 JSON，catch 吞异常但 finally 仍须删干净标记
  reload(INITIAL_STATE); seedBgT16(); enableT16();
  midT16('T16/异常 JSON 入口 中间态');
  body.style.setProperty('--mgga-bg-prev', '{NOT_VALID_JSON');
  eq('T16/异常 JSON 入口 · body 标记已置为非法 JSON', body.style.getPropertyValue('--mgga-bg-prev'), '{NOT_VALID_JSON');
  let threwT16 = null;
  try { A.reset(); } catch (e) { threwT16 = e; }
  check('T16/异常 JSON 入口 · A.reset() 未抛未捕获异常', threwT16 === null, threwT16 && threwT16.message);
  eq('T16/异常 JSON 入口 · html 标记被 finally 删干净', html.style.getPropertyValue('--mgga-bg-prev'), '');
  eq('T16/异常 JSON 入口 · body 非法标记被 finally 删干净', body.style.getPropertyValue('--mgga-bg-prev'), '');
  eq('T16/异常 JSON 入口 · html 层（合法标记）仍正常装回原值', html.style.getPropertyValue('background-color'), BG_H);

  // =====================================================================
  // T17–T19 · 「一点启用就炸缸」对比度结构修复回归（不回退 670f933 的壁纸可见性）
  // 配置与用户主诉一致：启用 + 毛玻璃 + 不套方案 + 预设壁纸 aurora。
  // 三层结构：文字色钉回宿主原值 / 正文表面实底 / 窗口表面仍透壁纸。
  // =====================================================================
  const CONTRAST_STATE = {
    enabled: true,
    glass: { on: true, alpha: 0.62, sidebarDelta: -0.06 },
    scheme: { id: null },
    accent: { hue: null },
    wp: { kind: 'preset', id: 'aurora', dim: null, blur: 0, scale: 1 }
  };
  // 关闭态 boot 只走 purgeAll，不写文字变量；此刻 getComputedStyle 读到的就是 hostVar 宿主原值。
  const HOST_TEXT_SNAP = () => {
    const csb = getComputedStyle(body);
    const out = {};
    for (const k of ['--foreground', '--muted-foreground', '--mgga-text-primary', '--mgga-text-secondary', '--mgga-text-faint']) {
      out[k] = csb.getPropertyValue(k);
    }
    return out;
  };
  const setupContrast = () => {
    reload(INITIAL_STATE);
    const snap = HOST_TEXT_SNAP();
    A.set(CONTRAST_STATE);           // 同步 apply()：完整复现「一点启用」链路
    flush();
    return snap;
  };
  // 从 color-mix(in srgb, <原色> N%, transparent) 里取百分比 N；非 color-mix 返回 NaN。
  const mixPct = (k) => {
    const m = String(body.style.getPropertyValue(k)).match(/(\d+)%\s*,\s*transparent/i);
    return m ? Number(m[1]) : NaN;
  };

  const snap17 = setupContrast();   // 一次 apply，T17–T19 共享同一份结果
  // 与 live_patch.js applyGlass() 的 TEXT_BEARING 一一对应（12 个承载正文的表面）。
  // 深色 / 浅色两套断言都遍历它，确保全覆盖不遗漏（主诉相关的输入框 --mgga-bg-editor、
  // 以及别名来源 --mgga-bg-chat 都在内）。
  const CARD_SURFACES = [
    '--card', '--popover', '--secondary', '--muted', '--glass',
    '--mgga-surface-sheet', '--mgga-surface-bubble', '--mgga-surface-popover', '--mgga-surface-input'
  ];
  const CHAT_SURFACES = [
    '--background', '--mgga-bg-chat', '--mgga-chat-bg',
    '--content', '--shell', '--mgga-bg-editor'
  ];
  line('T17 文字色钉回宿主原值（不套方案时 applyScheme no-op，封死「文字褪色」）');
  for (const tv of ['--foreground', '--muted-foreground', '--mgga-text-primary', '--mgga-text-secondary', '--mgga-text-faint']) {
    const v = body.style.getPropertyValue(tv);
    check('T17 ' + tv + ' 不含 color-mix / transparent',
      !!v && !/color-mix/i.test(v) && !/transparent/i.test(v),
      'got=' + JSON.stringify(v));
    eq('T17 ' + tv + ' 等于宿主原值', v, snap17[tv]);
  }

  line('T18 默认所见即所得跟随 alpha=62%，开启 readabilityGuard 时浮层保持高衬底(≥78%)');
  for (const k of CARD_SURFACES) {
    const v = String(body.style.getPropertyValue(k));
    const mixCount = (v.match(/color-mix/gi) || []).length;
    const pct = mixPct(k);
    check('T18(所见即所得) ' + k + ' 单层 color-mix 且无 var() 且等于 alpha=62%',
      mixCount === 1 && !/var\(/i.test(v) && pct === 62,
      'got=' + pct + '% color-mix×' + mixCount + ' value=' + JSON.stringify(v));
  }
  for (const k of CHAT_SURFACES) {
    const v = String(body.style.getPropertyValue(k));
    const mixCount = (v.match(/color-mix/gi) || []).length;
    const pct = mixPct(k);
    check('T18 ' + k + ' 单层 color-mix 且跟随 alpha=62%',
      mixCount === 1 && !/var\(/i.test(v) && pct === 62,
      'got=' + pct + '% color-mix×' + mixCount + ' value=' + JSON.stringify(v));
  }
  A.set({ glass: { readabilityGuard: true } });
  for (const k of CARD_SURFACES) {
    const v = String(body.style.getPropertyValue(k));
    const mixCount = (v.match(/color-mix/gi) || []).length;
    const pct = mixPct(k);
    check('T18(保护开) ' + k + ' 单层 color-mix 且无 var() 且实底 ≥ 78%',
      mixCount === 1 && !/var\(/i.test(v) && pct >= 78,
      'got=' + pct + '% color-mix×' + mixCount + ' value=' + JSON.stringify(v));
  }

  line('T19 窗口/侧栏表面仍透壁纸（alpha ≤ 65%）');
  for (const k of ['--background', '--sidebar-bg']) {
    const pct = mixPct(k);
    check('T19 ' + k + ' 低 alpha ≤ 65%（壁纸仍可见）', pct <= 65,
      'got=' + pct + '% value=' + JSON.stringify(body.style.getPropertyValue(k)));
  }

  line('T18-light 浅色主题默认所见即所得(62%) + 开启保护时浮层(≥80%)');
  reload(INITIAL_STATE, 'theme-light');
  A.set(CONTRAST_STATE);
  flush();
  for (const k of CHAT_SURFACES) {
    const v = String(body.style.getPropertyValue(k));
    const mixCount = (v.match(/color-mix/gi) || []).length;
    const pct = mixPct(k);
    check('T18-light ' + k + ' 单层 color-mix 且跟随 alpha=62%',
      mixCount === 1 && !/var\(/i.test(v) && pct === 62,
      'got=' + pct + '% color-mix×' + mixCount + ' value=' + JSON.stringify(v));
  }
  A.set({ glass: { readabilityGuard: true } });
  for (const k of CARD_SURFACES) {
    const v = String(body.style.getPropertyValue(k));
    const mixCount = (v.match(/color-mix/gi) || []).length;
    const pct = mixPct(k);
    check('T18-light(保护开) ' + k + ' 单层 color-mix 且无 var() 且实底 ≥ 80%',
      mixCount === 1 && !/var\(/i.test(v) && pct >= 80,
      'got=' + pct + '% color-mix×' + mixCount + ' value=' + JSON.stringify(v));
  }

  // =====================================================================
  // S-4 真门禁补全（T20–T26）：覆盖 P0/P1/P2 全部 14 项缺陷回归
  // =====================================================================

  // ---- T20 · [P0-2] .group/pane 内部嵌套透明 + 单层 0.30 可调 + opaqueSurfaces 累积遮挡 ----
  line('T20 [P0-2] .group/pane 四层嵌套实底破除 + 单层 0.30 可调 + opaqueSurfaces 累积遮挡检出');
  reload(INITIAL_STATE, 'theme-dark');
  A.set({ enabled: true, glass: { on: true, alpha: 0.30 }, scheme: { id: 'deepsea' }, wp: { kind: 'preset', id: 'aurora' } });
  eq('T20 默认所见即所得 alpha=0.30 时 --mgga-bg-chat 精确等于 30%（不再强锁 58%）', mixPct('--mgga-bg-chat'), 30);
  A.set({ glass: { readabilityGuard: true } });
  const chatPct30 = mixPct('--mgga-bg-chat');
  check('T20 开启保护且 alpha=0.30 时 --mgga-bg-chat 落于安全可读单层下限 52%..58%',
    chatPct30 >= 52 && chatPct30 <= 58, 'got=' + chatPct30 + '%');
  A.set({ glass: { alpha: 0.78 } });
  eq('T20 alpha=0.78 时 --mgga-bg-chat 精确跟随为 78%', mixPct('--mgga-bg-chat'), 78);
  const appCss20 = cssRules();
  check('T20 外观 CSS 含 .group/pane 内部嵌套透明化规则',
    /body\.mgga-appearance-on \.group\\\/pane \.h-full\.w-full\.overflow-hidden[\s\S]*background:\s*transparent\s*!important/.test(appCss20) &&
    /body\.mgga-appearance-on \.group\\\/pane \.overflow-y-auto[\s\S]*background:\s*transparent\s*!important/.test(appCss20));
  // opaqueSurfaces 累积遮挡 >85% & inner-pane-leak 实测
  const paneRoot = makeEl('div');
  paneRoot.className = 'group/pane';
  paneRoot.getBoundingClientRect = () => ({ top: 0, left: 0, width: 1000, height: 800 });
  paneRoot.style.backgroundColor = 'rgba(13, 21, 34, 0.58)';
  const paneChild = makeEl('div');
  paneChild.className = 'h-full w-full overflow-hidden';
  paneChild.getBoundingClientRect = () => ({ top: 0, left: 0, width: 1000, height: 800 });
  paneChild.style.backgroundColor = 'rgba(13, 21, 34, 0.70)';
  paneRoot.appendChild(paneChild);
  body.appendChild(paneRoot);
  const occHits = A.opaqueSurfaces();
  check('T20 opaqueSurfaces() 检出累积遮挡 > 85% / 内部 .group/pane 非透明子层',
    occHits.some((x) => x.reason === 'inner-pane-leak' || x.cumOcclusion > 0.85),
    'hits=' + JSON.stringify(occHits));

  // ---- T21 · [A-14] 仅跟随系统/宿主浅深色模式（不套方案覆盖） ----
  line('T21 [A-14] 暗宿主 & 浅宿主：忽略旧 scheme.id，严格跟随宿主 theme-dark / theme-light');
  // 21a: 暗宿主即使传入旧 scheme.id 也不覆盖为浅色
  reload(INITIAL_STATE, 'theme-dark');
  A.set({ enabled: true, glass: { on: true, alpha: 0.78 }, scheme: { id: 'xuanzhi' } });
  eq('T21a 暗宿主忽略旧浅方案，data-mgga-dark==="1"', html.getAttribute('data-mgga-dark'), '1');
  eq('T21a scheme.id 已归一化为 null', A.state().scheme && A.state().scheme.id, null);
  // 21b: 浅宿主即使传入旧 scheme.id 也不覆盖为深色
  reload(INITIAL_STATE, 'theme-light');
  A.set({ enabled: true, glass: { on: true, alpha: 0.78 }, scheme: { id: 'deepsea' } });
  eq('T21b 浅宿主忽略旧深方案，data-mgga-dark==="0"', html.getAttribute('data-mgga-dark'), '0');
  eq('T21b scheme.id 已归一化为 null', A.state().scheme && A.state().scheme.id, null);
  // 21c: 静态源码核查第 19/24/25/37 轮跨模 CSS 规则
  check('T21c 第24轮 :root 已补齐 --mgga-surface-popover 浅色基准值',
    /--mgga-surface-popover:\s*#ffffff/.test(src));
  check('T21c 第19轮硬编码暗色浮层规则已加 :not(.mgga-appearance-on) 门控',
    /body\.theme-dark:not\(\.mgga-appearance-on\) \[role="menu"\]/.test(src) &&
    /body\.theme-dark:not\(\.mgga-appearance-on\) \.text-muted-foreground/.test(src));
  check('T21c 第25轮 onyx 已加 :root:not([data-mgga-dark="0"]) 隔离浅方案',
    /:root:not\(\[data-mgga-dark="0"\]\) body\.theme-dark/.test(src));
  const appCss21 = cssRules();
  check('T21c 光标规则按 data-mgga-dark="1" / "0" 分流（黑芯白边 & 白芯黑边）',
    /:root\[data-mgga-dark="1"\] body\.mgga-appearance-on \[contenteditable="true"\][\s\S]*caret-color:\s*#ffffff\s*!important/.test(appCss21) &&
    /:root\[data-mgga-dark="0"\] body\.mgga-appearance-on \[contenteditable="true"\][\s\S]*caret-color:\s*#000000\s*!important/.test(appCss21));
  check('T21c 跨模代码块保护（暗宿主浅方案 #18181c，浅宿主深方案 #f6f8fa）',
    /:root\[data-mgga-dark="0"\] body\.theme-dark\.mgga-appearance-on pre[\s\S]*background-color:\s*#18181c\s*!important/.test(appCss21) &&
    /:root\[data-mgga-dark="1"\] body\.mgga-appearance-on:not\(\.theme-dark\):not\(\.theme-coloured\) pre[\s\S]*background-color:\s*#f6f8fa\s*!important/.test(appCss21));

  // ---- T22 · [P0-1 & P0-5] 双世界单例接管 + 纯净宿主快照 ----
  line('T22 [P0-1 & P0-5] 双世界连续注入：单面板 / 单层 color-mix / 恢复原生洁净');
  reload({
    v: 3, enabled: true,
    wp: { kind: 'preset', id: 'aurora', blur: 0, dim: null, scale: 1 },
    glass: { on: true, alpha: 0.62, sidebarDelta: -0.06 },
    accent: { hue: null }, scheme: { id: null }, ui: { fab: true, collapsed: false }
  }, 'theme-dark');
  // 模拟 Main World 第二份独立 window 对象 W2 共享同一份 document
  const W2 = { innerWidth: 1440, innerHeight: 900 };
  makeEventTarget(W2);
  const sandbox2 = Object.assign({}, sandbox, { window: W2 });
  new Function(...Object.keys(sandbox2), code)(...Object.values(sandbox2));
  const A2 = W2.__MGGA_APPEARANCE;
  check('T22 W2 挂载成功且旧世界 W.__MGGA_APPEARANCE 已被拆旧卸载', !!A2 && !W.__MGGA_APPEARANCE);
  check('T22 双世界注入后 --background 仍为单层 color-mix（无双层嵌套）',
    (String(body.style.getPropertyValue('--background')).match(/color-mix/gi) || []).length === 1,
    'got=' + body.style.getPropertyValue('--background'));
  A2.open();
  eq('T22 A2.open() 后 DOM 中面板数 === 1', document.querySelectorAll('#mgga-appearance-panel').length, 1);
  eq('T22 面板打开态 display === block', document.getElementById('mgga-appearance-panel').style.display, 'block');
  dispatch('keydown', { key: 'Escape' });
  eq('T22 按 Esc 面板关闭', document.getElementById('mgga-appearance-panel').style.display, 'none');
  A2.reset();
  check('T22 A2.reset() 后 --background 不含 color-mix（100% 恢复原生）',
    !/color-mix/i.test(body.style.getPropertyValue('--background')),
    'got=' + body.style.getPropertyValue('--background'));
  // 测试无 dataset 时 snapHostVars 拒收预存 color-mix 污染值
  reload(INITIAL_STATE, 'theme-dark');
  html.style.setProperty('--background', 'color-mix(in srgb, #101010 62%, transparent)');
  if (html.dataset) delete html.dataset.mggaCleanHostVars;
  A.set({ enabled: true, scheme: { id: null }, glass: { on: true } });
  A.reset();
  check('T22 预污染 color-mix 被 snapHostVars 拒收，reset 后不回填 color-mix',
    !/color-mix/i.test(html.style.getPropertyValue('--background')));

  // ---- T23 · [P1-2] 旧 scheme + preset 重载后保持 wp.kind === 'preset' 且 scheme 归一化为 null ----
  line('T23 [P1-2] 旧 scheme + preset 重载后保持 wp.kind === "preset" 且 scheme.id===null');
  reload({
    v: 3, enabled: true,
    wp: { kind: 'preset', id: 'noir', fit: 'cover', blur: 0, dim: null, scale: 1 },
    glass: { on: true, alpha: 0.62, sidebarDelta: -0.06 },
    accent: { hue: null }, scheme: { id: 'deepsea' }, ui: { fab: true, collapsed: false }
  }, 'theme-dark');
  eq('T23 重载后旧 scheme.id 已归一化为 null', A.state().scheme.id, null);
  eq('T23 重载后 wp.kind 仍为 preset（未被覆盖成 scheme）', A.state().wp.kind, 'preset');
  eq('T23 重载后 wp.id 仍为 noir', A.state().wp.id, 'noir');

  // ---- T24 · [P1-3 & P1-5] glass.on=false 宿主重置 class 自动恢复 + accent.hue + a 链接收窄 ----
  line('T24 [P1-3 & P1-5] 关玻璃态宿主改 class 自动恢复 + accent.hue 生效 + a 链接不误伤侧栏');
  reload(INITIAL_STATE, 'theme-dark');
  A.set({ enabled: true, glass: { on: false }, scheme: { id: 'deepsea' }, accent: { hue: 45 } });
  check('T24 glass.on=false 时 accent.hue 依然生效并同步写入 --primary',
    /hsl\(from/.test(body.style.getPropertyValue('--mgga-accent')) &&
    /hsl\(from/.test(body.style.getPropertyValue('--primary')));
  body.className = 'theme-light';
  fireMutation(body, 'class');
  check('T24 glass.on=false 时宿主重置 body.className 后自动恢复 mgga-appearance-on',
    hasClass(body.className, 'mgga-appearance-on'), 'className=' + body.className);
  const appCss24 = cssRules();
  check('T24 链接着色收窄至 .prose/[data-message-content]/[class*="markdown"] a，不全局染 <a>',
    !/body\.mgga-appearance-on a:not\(/.test(appCss24) &&
    /body\.mgga-appearance-on \.prose a:not\(/.test(appCss24));

  // ---- T25 · [P1-1, P1-4, P2-1, P2-2] 面板同步 / 无图 / 清除 / 自动 / 铺放 / 28-30 去重 / z-index ----
  line('T25 [P1-1, P1-4, P2-1, P2-2] 控件同步 + 纯色无图 + 清除图片 + 自动复位 + 去重 + 层级');
  reload(INITIAL_STATE, 'theme-dark');
  A.set({ enabled: true, scheme: { id: 'deepsea' }, wp: { kind: 'scheme', dim: 0.45 } });
  A.open();
  const p25 = panelEl();
  const noirSw = p25.querySelectorAll('.mgga-ap-sw').find((x) => x.getAttribute('data-id') === 'noir');
  check('T25 找到 noir 预设卡片', !!noirSw);
  if (noirSw) fire(noirSw, 'click');
  check('T25 点预设壁纸后状态行同步刷新（不再残留方案壁纸错误状态或同步更新）',
    A.state().wp.kind === 'preset' && A.state().wp.id === 'noir');
  const noneSw = p25.querySelectorAll('.mgga-ap-sw').find((x) => x.getAttribute('data-id') === 'none');
  check('T25 面板存在「纯色无图」选项', !!noneSw);
  if (noneSw) fire(noneSw, 'click');
  eq('T25 点「纯色无图」后 wp.kind === "none"', A.state().wp.kind, 'none');
  const wpLayerImg = document.querySelector('#mgga-wallpaper-layer .mgga-wp-img');
  check('T25 wp.kind==="none" 时壁纸层有不透明底色防止黑白闪',
    !!(wpLayerImg && wpLayerImg.style.backgroundColor && wpLayerImg.style.backgroundColor !== 'transparent'),
    'bg=' + (wpLayerImg && wpLayerImg.style.backgroundColor));
  const dimAutoBtn = p25.querySelector('[data-key="dim-auto"]');
  check('T25 存在遮罩「自动」复位按钮', !!dimAutoBtn);
  if (dimAutoBtn) fire(dimAutoBtn, 'click');
  eq('T25 点「自动」后 wp.dim 复位为 null', A.state().wp.dim, null);
  const bClear25 = p25.querySelectorAll('.mgga-ap-btn').find((b) => b.textContent === '清除图片');
  if (bClear25) fire(bClear25, 'click');
  check('T25 点「清除图片」后 wp.kind 不为 scheme', A.state().wp.kind !== 'scheme');
  const hueDefBtn = p25.querySelector('[data-key="hue-default"]');
  check('T25 存在强调色「默认」复位按钮', !!hueDefBtn);
  const fitBtns = p25.querySelectorAll('.mgga-ap-seg-btn');
  check('T25 存在铺放方式切换按钮 (cover/contain/tile)', fitBtns.length >= 2);
  if (fitBtns[1]) fire(fitBtns[1], 'click');
  eq('T25 点「适应」后 wp.fit === "contain"', A.state().wp.fit, 'contain');
  const nightfallMatches = src.match(/MGGA 补丁 · 第二十八轮/g) || [];
  eq('T25 [P1-1 / A-18] 第二十八~三十轮旧静态预设死代码已彻底清空（0 份）', nightfallMatches.length, 0);
  check('T25 [P2-2] 面板与 FAB z-index 高于 model-selector-trigger (999999)',
    /z-index:\s*2147483640\s*!important/.test(appCss24) &&
    /z-index:\s*2147483630\s*!important/.test(appCss24));

  // ---- T26 · [P0-3 & P2-4] 跨端口磁盘桥接持久化 + localStorage 自动迁移 ----
  line('T26 [P0-3 & P2-4] __MGGA_FS_BRIDGE 跨端口磁盘持久化与 localStorage 自动迁移');
  const diskStore = new Map();
  const makeMockBridge = () => ({
    loadAppearanceSync: () => (diskStore.has('state') ? diskStore.get('state') : null),
    saveAppearance: (json) => { diskStore.set('state', String(json)); return Promise.resolve({ ok: true }); },
    wallpaperOp: (req) => {
      if (req.op === 'get') return Promise.resolve(diskStore.get('wp:' + req.id) || null);
      if (req.op === 'set') { diskStore.set('wp:' + req.id, req.dataUrl); return Promise.resolve({ ok: true }); }
      if (req.op === 'del') { diskStore.delete('wp:' + req.id); return Promise.resolve({ ok: true }); }
      return Promise.resolve({ ok: false });
    }
  });
  // 26a: 磁盘为空但 localStorage 有旧数据时自动迁移到磁盘
  resetNode(html); resetNode(head); resetNode(body);
  body.className = 'theme-dark';
  cssTexts.length = 0;
  store.clear();
  store.set(LS, JSON.stringify({
    v: 3, enabled: true,
    wp: { kind: 'preset', id: 'noir', blur: 0, dim: null, scale: 1 },
    glass: { on: true, alpha: 0.62, sidebarDelta: -0.06 },
    accent: { hue: null }, scheme: { id: 'violet' }, ui: { fab: true, collapsed: false }
  }));
  moCallbacks.length = 0;
  document._listeners = Object.create(null);
  W._listeners = Object.create(null);
  delete W.__MGGA_APPEARANCE;
  W.__MGGA_FS_BRIDGE = makeMockBridge();
  loadModule();
  A = W.__MGGA_APPEARANCE;
  await tick();
  check('T26a 磁盘为空而 localStorage 有旧数据时自动迁移写入磁盘',
    diskStore.has('state') && JSON.parse(diskStore.get('state')).wp.id === 'noir',
    'disk=' + diskStore.get('state'));
  // 26b: 模拟 DYNAMIC_PORT=0 重启更换端口（localStorage 清空），仅凭磁盘 state.json 完整恢复
  A.set({ wp: { kind: 'preset', id: 'noir' }, enabled: true });
  await tick();
  resetNode(html); resetNode(head); resetNode(body);
  body.className = 'theme-dark';
  cssTexts.length = 0;
  store.clear(); // 新 Origin，localStorage 为空
  moCallbacks.length = 0;
  document._listeners = Object.create(null);
  W._listeners = Object.create(null);
  delete W.__MGGA_APPEARANCE;
  W.__MGGA_FS_BRIDGE = makeMockBridge();
  loadModule();
  A = W.__MGGA_APPEARANCE;
  eq('T26b Origin 变更 localStorage 为空时从磁盘恢复 enabled===true', A.state().enabled, true);
  eq('T26b Origin 变更 localStorage 为空时从磁盘恢复 wp.id==="noir"', A.state().wp.id, 'noir');

  // ---- T27 · [F-1] 浅色原生不变黑 + resetToNative 摘除 data-mgga-dark + 面板 4 项硬伤回归 ----
  line('T27 [F-1] 浅色原生宿主变量保护 / reset 摘除 data-mgga-dark / 面板布局与提示词');
  resetNode(html); resetNode(head); resetNode(body);
  body.className = 'theme-standalone theme-light';
  cssTexts.length = 0;
  store.clear();
  store.set(LS, JSON.stringify(INITIAL_STATE));
  html.style.setProperty('--card', '#fefefe');
  html.style.setProperty('--sidebar', '#f3f3f4');
  html.style.setProperty('--shell', '#ffffff');
  html.style.setProperty('--glass', '#fefefe');
  moCallbacks.length = 0;
  document._listeners = Object.create(null);
  W._listeners = Object.create(null);
  delete W.__MGGA_APPEARANCE;
  delete W.__MGGA_FS_BRIDGE;
  delete W.__MGGA_NATIVE_RESET;
  if (html.dataset && html.dataset.mggaCleanHostVars) delete html.dataset.mggaCleanHostVars;
  loadModule();
  A = W.__MGGA_APPEARANCE;
  eq('T27a 浅色冷启动(enabled=false) 未误删宿主 --card', html.style.getPropertyValue('--card'), '#fefefe');
  eq('T27a 浅色冷启动(enabled=false) 未误删宿主 --sidebar', html.style.getPropertyValue('--sidebar'), '#f3f3f4');
  eq('T27a 浅色冷启动(enabled=false) 未误删宿主 --shell', html.style.getPropertyValue('--shell'), '#ffffff');
  eq('T27a 浅色冷启动(enabled=false) 未误删宿主 --glass', html.style.getPropertyValue('--glass'), '#fefefe');
  A.set({ enabled: true, scheme: { id: 'deepsea' }, wp: { kind: 'preset', id: 'aurora' } });
  A.reset();
  eq('T27b resetToNative 后 data-mgga-dark 已摘除(非 "0")', html.getAttribute('data-mgga-dark'), null);
  eq('T27b resetToNative 后宿主 --card 原值恢复', html.style.getPropertyValue('--card'), '#fefefe');
  eq('T27b resetToNative 后宿主 --sidebar 原值恢复', html.style.getPropertyValue('--sidebar'), '#f3f3f4');
  eq('T27b resetToNative 后宿主 --shell 原值恢复', html.style.getPropertyValue('--shell'), '#ffffff');
  eq('T27b resetToNative 后宿主 --glass 原值恢复', html.style.getPropertyValue('--glass'), '#fefefe');
  A.open();
  const p27 = panelEl();
  if (p27.__body) p27.__body.scrollTop = 180;
  A.close();
  A.open();
  eq('T27c 重新打开面板主体 scrollTop 自动回顶为 0', p27.__body ? p27.__body.scrollTop : -1, 0);
  const topResetBtn = p27.querySelector('.mgga-ap-reset-top');
  check('T27c 顶部固定条含「恢复原版」按钮', !!(topResetBtn && topResetBtn.textContent === '恢复原版'));
  const chkEnable27 = p27.querySelectorAll('.mgga-ap-toggle input[type=checkbox]')[0];
  chkEnable27.checked = true;
  fire(chkEnable27, 'change');
  check('T27c 启用外观后底部提示不再挂着「已还原到原生外观」',
    !!(p27.__note && !/已还原到原生外观/.test(p27.__note.textContent)),
    'note=' + (p27.__note && p27.__note.textContent));
  const noirSw27 = p27.querySelectorAll('.mgga-ap-sw').find((x) => x.getAttribute('data-id') === 'noir');
  const auroraSw27 = p27.querySelectorAll('.mgga-ap-sw').find((x) => x.getAttribute('data-id') === 'aurora');
  eq('T27c 深空壁纸卡片标记 data-tone="dark"', noirSw27 && noirSw27.getAttribute('data-tone'), 'dark');
  eq('T27c 浅色壁纸卡片标记 data-tone="light"', auroraSw27 && auroraSw27.getAttribute('data-tone'), 'light');
  fire(auroraSw27, 'click');
  check('T27c 切换壁纸后底部提示同步更新',
    !!(p27.__note && /极光/.test(p27.__note.textContent)),
    'note=' + (p27.__note && p27.__note.textContent));
  const css27 = cssRules();
  check('T27d panelCssV2() 壁纸网格为 3×3 (repeat(3, 1fr))', /grid-template-columns:\s*repeat\(3,\s*1fr\)/.test(css27));
  check('T27d panelCssV2() 同时匹配 :root[data-mgga-dark="1"] 与 body.theme-dark 面板深色',
    /:root\[data-mgga-dark="1"\] #mgga-appearance-panel/.test(css27) &&
    /body\.theme-dark #mgga-appearance-panel/.test(css27));
  const bareRootNot = (src.match(/:root:not\(\[data-mgga-dark="0"\]\)[^\n'{]*/g) || [])
    .filter((lineStr) => !/body\.theme-dark|body\.theme-coloured/.test(lineStr));
  eq('T27d live_patch.js 无裸露 :root:not([data-mgga-dark="0"]) 选择器', bareRootNot.length, 0);

  // ---- T28 · 分区独立透明度（侧边栏 / 聊天主区 / 输入框 / 顶栏 + 跟随整体复位） ----
  line('T28 分区独立透明度（4 根滑杆独立驱动 + 跟随整体复位）');
  reload(INITIAL_STATE, 'theme-light');
  A.set({
    enabled: true,
    scheme: { id: 'deepsea' },
    glass: { on: true, alpha: 0.62, alphaSidebar: 0.40, alphaChat: 0.68, alphaInput: 0.85, alphaHeader: 0.50, readabilityGuard: false }
  });
  eq('T28 alphaSidebar=0.40 精准驱动 --mgga-bg-sidebar 为 40%', mixPct('--mgga-bg-sidebar'), 40);
  eq('T28 alphaSidebar=0.40 精准驱动 --sidebar 为 40%', mixPct('--sidebar'), 40);
  eq('T28 alphaChat=0.68 精准驱动 --mgga-bg-chat 为 68%', mixPct('--mgga-bg-chat'), 68);
  eq('T28 alphaChat=0.68 精准驱动 --background 为 68%', mixPct('--background'), 68);
  eq('T28 alphaInput=0.85 精准驱动 --mgga-surface-input 为 85%', mixPct('--mgga-surface-input'), 85);
  eq('T28 alphaInput=0.85 精准驱动 --onyx-raised 为 85%', mixPct('--onyx-raised'), 85);
  eq('T28 alphaHeader=0.50 精准驱动 --mgga-surface-header 为 50%', mixPct('--mgga-surface-header'), 50);
  A.open();
  const p28 = panelEl();
  const resetSidebarBtn = p28.querySelector('[data-key="alphaSidebar-auto"]');
  const resetChatBtn = p28.querySelector('[data-key="alphaChat-auto"]');
  check('T28 存在「跟随整体」复位按钮', !!(resetSidebarBtn && resetChatBtn));
  if (resetSidebarBtn) fire(resetSidebarBtn, 'click');
  if (resetChatBtn) fire(resetChatBtn, 'click');
  eq('T28 点侧边栏跟随整体后 alphaSidebar 复位为 null', A.state().glass.alphaSidebar, null);
  eq('T28 点聊天主区跟随整体后 alphaChat 复位为 null', A.state().glass.alphaChat, null);
  eq('T28 跟随整体后 --mgga-bg-chat 回到整体 alpha=62%', mixPct('--mgga-bg-chat'), 62);

  // ---- T29 · 文字可读性自动保护独立开关 ----
  line('T29 文字可读性自动保护独立开关（开启钳位 vs 关闭放飞）');
  reload(INITIAL_STATE, 'theme-dark');
  A.set({
    enabled: true,
    scheme: { id: 'deepsea' },
    wp: { kind: 'preset', id: 'aurora', dim: 0 },
    glass: { on: true, alpha: 0.15, alphaChat: 0.10, readabilityGuard: true }
  });
  check('T29 readabilityGuard=true 时启用 floor 保护 (--mgga-bg-chat >= 52%)', mixPct('--mgga-bg-chat') >= 52);
  const vGuardOn = veil() && veil().style.background;
  const vmOn = String(vGuardOn).match(/(\d+)%/);
  check('T29 readabilityGuard=true 时启用遮罩保护 (veil >= 20%)', !!(vmOn && Number(vmOn[1]) >= 20), 'veil=' + vGuardOn);
  A.open();
  const guardChk = panelEl().querySelector('input[data-key="readabilityGuard"]');
  check('T29 定位到可读性保护独立开关', !!guardChk);
  if (guardChk) { guardChk.checked = false; fire(guardChk, 'change'); }
  eq('T29 readabilityGuard=false 解除 CHAT_FLOOR 钳位（--mgga-bg-chat === 10%）', mixPct('--mgga-bg-chat'), 10);
  const vGuardOff = veil() && veil().style.background;
  check('T29 readabilityGuard=false 且 dim=0 时遮罩彻底透明', vGuardOff === 'transparent', 'veil=' + vGuardOff);

  // ---- T30 · 自定义 CSS 注入与恢复原版零残留 ----
  line('T30 自定义 CSS 注入 (<style id="mgga-user-custom-css">) 与恢复原版零残留');
  reload(INITIAL_STATE, 'theme-light');
  A.open();
  const p30 = panelEl();
  const cssArea = p30.querySelector('textarea[data-key="customCss"]');
  const applyCssBtn = p30.querySelector('[data-action="apply-css"]');
  check('T30 定位到自定义 CSS 代码框与「应用 CSS」按钮', !!(cssArea && applyCssBtn));
  const sampleCss = '.agy-user-bubble { outline: 2px dashed #45b8e8; }';
  if (cssArea && applyCssBtn) {
    cssArea.value = sampleCss;
    fire(applyCssBtn, 'click');
  }
  const ucsNode1 = document.getElementById('mgga-user-custom-css');
  eq('T30 点应用 CSS 自动启用外观并挂载 mgga-user-custom-css', !!(ucsNode1 && ucsNode1.textContent === sampleCss), true);
  // 关闭总开关时立即清除
  const chkEn30 = p30.querySelector('input[data-key="enabled"]');
  if (chkEn30) { chkEn30.checked = false; fire(chkEn30, 'change'); }
  eq('T30 关闭主开关后 mgga-user-custom-css 立即移除', document.getElementById('mgga-user-custom-css'), null);
  // 重新开启后再点恢复原版：彻底清空并移除
  if (chkEn30) { chkEn30.checked = true; fire(chkEn30, 'change'); }
  check('T30 重新开启后 mgga-user-custom-css 自动恢复挂载', !!document.getElementById('mgga-user-custom-css'));
  const resetBtn30 = p30.querySelector('.mgga-ap-reset-top');
  if (resetBtn30) fire(resetBtn30, 'click');
  eq('T30 点「恢复原版」后 mgga-user-custom-css 彻底移除', document.getElementById('mgga-user-custom-css'), null);
  eq('T30 点「恢复原版」后 state.customCss 清空为 ""', A.state().customCss, '');

  // ---- T31 · 分层抽屉默认折叠 + 气泡圆角 + 多套个人预设保存/应用/删除 ----
  line('T31 分层「高级自由度」抽屉 + 气泡圆角 + 多套「我的预设」保存/应用/删除');
  reload(INITIAL_STATE, 'theme-light');
  A.open();
  const p31 = panelEl();
  const advToggle = p31.querySelector('[data-key="advToggle"]');
  const advBody = p31.querySelector('.mgga-ap-adv-body');
  eq('T31 第二层「高级自由度」默认折叠 (data-open="0")', advBody && advBody.getAttribute('data-open'), '0');
  if (advToggle) fire(advToggle, 'click');
  eq('T31 点击「高级自由度」后展开 (data-open="1")', advBody && advBody.getAttribute('data-open'), '1');
  A.set({ scheme: { id: null } });
  const radiusRange = p31.querySelector('input[data-key="bubbleRadius"]');
  if (radiusRange) { radiusRange.value = '20'; fire(radiusRange, 'input'); }
  flush();
  eq('T31 气泡圆角滑杆写入 --mgga-bubble-radius = 20px', body.style.getPropertyValue('--mgga-bubble-radius'), '20px');
  const presetInput = p31.querySelector('input[data-key="presetName"]');
  const savePresetBtn = p31.querySelector('[data-action="save-preset"]');
  if (presetInput && savePresetBtn) {
    presetInput.value = '极光微透';
    fire(savePresetBtn, 'click');
  }
  A.set({ scheme: { id: 'deepsea' }, glass: { alpha: 0.72 }, detail: { bubbleRadius: 10 }, customCss: '/* p2 */' });
  if (presetInput && savePresetBtn) {
    presetInput.value = '深海夜间';
    fire(savePresetBtn, 'click');
  }
  eq('T31 已保存 2 套个人预设', A.state().presets.length, 2);
  const items31 = p31.querySelectorAll('.mgga-ap-preset-item');
  eq('T31 预设列表渲染 2 行', items31.length, 2);
  // 切换应用第一套「极光微透」
  const applyFirstBtn = items31[0] && items31[0].querySelector('[data-action="apply-preset"]');
  if (applyFirstBtn) fire(applyFirstBtn, 'click');
  eq('T31 应用预设 1 后恢复 scheme.id === null', A.state().scheme.id, null);
  eq('T31 应用预设 1 后恢复 bubbleRadius === 20', A.state().detail.bubbleRadius, 20);
  // 删除第一套预设
  const delFirstBtn = p31.querySelectorAll('.mgga-ap-preset-item')[0].querySelector('[data-action="delete-preset"]');
  if (delFirstBtn) fire(delFirstBtn, 'click');
  eq('T31 删除预设后剩余 1 套', A.state().presets.length, 1);
  eq('T31 剩余预设名称为「深海夜间」', A.state().presets[0].name, '深海夜间');

  // ---- T32 · 质感滤镜绝不覆盖自定义图片/已选壁纸 + 「我的图片」专属卡片 ----
  line('T32 质感滤镜绝不覆盖 wp.kind="image" 与预设壁纸 + 「我的图片」一键切回');
  reload(INITIAL_STATE, 'theme-light');
  IDB.data.set('current', 'data:image/png;base64,CUSTOMWALLPAPER');
  A.set({ enabled: true, wp: { kind: 'image', imageId: 'current', lum: 0.7 } });
  await tick();
  A.open();
  await tick();
  const p32 = panelEl();
  // 切换所有 6 个质感卡片，确保都不改 wp.kind
  const texCards32 = p32.querySelectorAll('.mgga-ap-tex');
  eq('T32 质感滤镜卡片共 6 张 (3×2)', texCards32.length, 6);
  for (const tc of texCards32) {
    fire(tc, 'click');
    if (A.state().wp.kind !== 'image') break;
  }
  eq('T32 切换全部 6 个质感滤镜后 wp.kind 始终保持 image', A.state().wp.kind, 'image');
  // 临时切到极光预设后，「我的图片」卡片仍在，点一下立刻切回 image
  const auroraSw32 = p32.querySelectorAll('.mgga-ap-sw').find((x) => x.getAttribute('data-id') === 'aurora');
  if (auroraSw32) fire(auroraSw32, 'click');
  eq('T32 主动点极光预设后 wp.kind 变为 preset', A.state().wp.kind, 'preset');
  const myImgSw32 = p32.querySelector('.mgga-ap-sw-myimg');
  check('T32 本地有图时背景区常驻「我的图片」卡片', !!(myImgSw32 && myImgSw32.getAttribute('data-empty') === '0'));
  if (myImgSw32) fire(myImgSw32, 'click');
  eq('T32 点击「我的图片」卡片后 wp.kind 立刻回到 image', A.state().wp.kind, 'image');
  // setScheme 兼容调用不会覆盖 wp.kind 为 scheme
  A.set({ wp: { kind: 'none' } });
  A.setScheme('forest');
  eq('T32 兼容调用 setScheme 后 wp.kind 仍为 none（不启用方案）', A.state().wp.kind, 'none');
  eq('T32 兼容调用 setScheme 后 scheme.id 仍为 null', A.state().scheme.id, null);

  // ---- T33 · 表面透明度 0% ~ 100% 真实所见即所得（不再锁死 52%~58%）----
  line('T33 表面透明度 0% ~ 100% 所见即所得 + 默认 readabilityGuard=false + v4 迁移');
  reload(INITIAL_STATE, 'theme-light');
  eq('T33 默认 readabilityGuard === false', A.state().glass.readabilityGuard, false);
  A.open();
  const p33 = panelEl();
  const alphaRange33 = p33.querySelector('input[type=range][data-key="alpha"]');
  check('T33 表面透明度滑杆范围允许 0 ~ 100（0=实底, 100=全透明）', !!(alphaRange33 && alphaRange33.min === '0' && alphaRange33.max === '100'));
  A.set({ enabled: true, wp: { kind: 'preset', id: 'aurora', dim: null }, glass: { on: true, alpha: 0.15 } });
  eq('T33 拉到 15% 时 --mgga-bg-chat 真实输出 15%', mixPct('--mgga-bg-chat'), 15);
  eq('T33 拉到 15% 时 --card 真实输出 15%', mixPct('--card'), 15);
  eq('T33 拉到 15% 时 --mgga-surface-header 真实输出 15%', mixPct('--mgga-surface-header'), 15);
  eq('T33 拉到 15% 时 --mgga-bg-sidebar 为 9% (15%-6%)', mixPct('--mgga-bg-sidebar'), 9);
  const v33 = veil() && veil().style.background;
  const vm33 = String(v33).match(/(\d+)%/);
  eq('T33 默认壁纸压暗遮罩柔和为 6% (0.06)', vm33 ? Number(vm33[1]) : -1, 6);
  A.set({ glass: { alpha: 0 } });
  eq('T33 拉到 0% 时 --mgga-bg-chat 真实输出 0%', mixPct('--mgga-bg-chat'), 0);
  // 校验 v4 旧配置（readabilityGuard: true, wp.id: 'paper'）自动平滑迁移到 v5
  reload({
    v: 4, enabled: true,
    wp: { kind: 'preset', id: 'paper', fit: 'cover', blur: 0, dim: null, scale: 1 },
    glass: { on: true, alpha: 0.15, sidebarDelta: -0.06, readabilityGuard: true },
    accent: { hue: null }, scheme: { id: null }, ui: { fab: true, collapsed: false }
  }, 'theme-light');
  eq('T33 v4 旧配置自动解除 readabilityGuard 锁定 (false)', A.state().glass.readabilityGuard, false);
  eq('T33 v4 旧配置 alpha=0.15 真实输出 15%', mixPct('--mgga-bg-chat'), 15);
  eq('T33 v4 旧 paper 壁纸自动迁移为独立质感滤镜 texture.kind="paper"', A.state().texture.kind, 'paper');

  // ---- T34 · 独立质感滤镜层 #mgga-texture-layer 6 态 + 滤镜强度滑杆 + 恢复原版零残留 ----
  line('T34 独立质感滤镜层 #mgga-texture-layer 6 态切换 + 强度滑杆 + reset 零残留');
  reload(INITIAL_STATE, 'theme-light');
  A.set({ enabled: true, wp: { kind: 'preset', id: 'aurora' } });
  const texStates = ['none', 'dots', 'paper', 'grid', 'grain', 'frosted'];
  for (const tk of texStates) {
    A.set({ texture: { kind: tk, opacity: 0.42 } });
    const tl = document.getElementById('mgga-texture-layer');
    check('T34 #' + tk + ' 挂载 #mgga-texture-layer', !!tl && tl.getAttribute('data-texture') === tk);
    if (tk === 'none') {
      eq('T34 none 态隐藏滤镜层', tl && tl.style.display, 'none');
    } else {
      check('T34 ' + tk + ' 态显示且含图案与 0.42 透明度',
        !!(tl && tl.style.display === 'block' && tl.style.backgroundImage && tl.style.backgroundImage !== 'none' && tl.style.opacity === '0.42'),
        'display=' + (tl && tl.style.display) + ' op=' + (tl && tl.style.opacity));
    }
  }
  A.open();
  const texOpRange = panelEl().querySelector('input[type=range][data-key="texOpacity"]');
  check('T34 面板含「滤镜强度」滑杆 (0~1)', !!(texOpRange && texOpRange.min === '0' && texOpRange.max === '1'));
  if (texOpRange) { texOpRange.value = '0.75'; fire(texOpRange, 'input'); }
  flush();
  eq('T34 拖动滤镜强度滑杆到 75% 同步更新 #mgga-texture-layer opacity',
    document.getElementById('mgga-texture-layer').style.opacity, '0.75');
  const swIds34 = panelEl().querySelectorAll('.mgga-ap-sw').map((x) => x.getAttribute('data-id'));
  check('T34 壁纸预设不再混入 paper/grid', !swIds34.includes('paper') && !swIds34.includes('grid'));
  A.reset();
  eq('T34 resetToNative 后 #mgga-texture-layer 彻底移除 (零残留)', document.getElementById('mgga-texture-layer'), null);

  // ---- T35 · 左侧边栏白条斑马线 CSS 透明化规则校验 ----
  line('T35 左侧边栏白条斑马线透明化 CSS 规则校验');
  const css35 = cssRules();
  check('T35 侧栏内部 .bg-sidebar / section-header / project-header 全打通 transparent',
    /\[role="navigation"\]\.bg-sidebar \.bg-sidebar/.test(css35) &&
    /\[role="navigation"\]\.bg-sidebar \[data-testid="section-header"\]/.test(css35) &&
    /\[role="navigation"\]\.bg-sidebar \[data-testid="project-header"\]/.test(css35) &&
    /\[role="navigation"\]\.bg-sidebar \.agy-sidebar-row \.agy-row-actions::before/.test(css35) &&
    /backdrop-filter:\s*none\s*!important/.test(css35));

  // ---- T36 · 自由字体取色（快捷色卡 + 取色器）与 --mgga-text-muted / --mgga-hr-color 派生 + 旧配置迁移 ----
  line('T36 自由字体取色 + --mgga-text-muted(80%) / --mgga-hr-color(22%) 派生 + 旧配置迁移');
  reload({
    v: 5, enabled: true,
    wp: { kind: 'preset', id: 'aurora', fit: 'cover', blur: 0, dim: null, scale: 1 },
    glass: { on: true, alpha: 0.12, readabilityGuard: false },
    scheme: { id: null }, accent: { hue: null }
  }, 'theme-light');
  eq('T36 旧 state.json 无 text 字段时兼容迁移为 color=null', A.state().text.color, null);
  eq('T36 旧 state.json 无 text 字段时默认防糊投影 shadow=0', A.state().text.shadow, 0);
  eq('T36 旧 state.json 无 surfaceBlur 字段时默认 0', A.state().glass.surfaceBlur, 0);
  A.open();
  const p36 = panelEl();
  const tcSwatches = p36.querySelectorAll('.mgga-ap-tc-sw');
  eq('T36 面板含 6 个字体快捷色卡（自动/纯白/柔和白/暖米白/深炭黑/纯黑）', tcSwatches.length, 6);
  const whiteSw36 = tcSwatches.find((x) => x.getAttribute('data-text-color') === '#ffffff');
  if (whiteSw36) fire(whiteSw36, 'click');
  eq('T36 点纯白快捷色卡后 state.text.color === #ffffff', A.state().text.color, '#ffffff');
  eq('T36 同步写入 --foreground === #ffffff', body.style.getPropertyValue('--foreground'), '#ffffff');
  eq('T36 同步写入 --mgga-text-primary === #ffffff', body.style.getPropertyValue('--mgga-text-primary'), '#ffffff');
  eq('T36 同步派生 --mgga-text-secondary 为 88% 半透白',
    body.style.getPropertyValue('--mgga-text-secondary'), 'color-mix(in srgb, #ffffff 88%, transparent)');
  eq('T36 同步派生 --mgga-text-muted 为 80% 半透白',
    body.style.getPropertyValue('--mgga-text-muted'), 'color-mix(in srgb, #ffffff 80%, transparent)');
  eq('T36 同步派生 --mgga-hr-color 为 22% 半透线',
    body.style.getPropertyValue('--mgga-hr-color'), 'color-mix(in srgb, #ffffff 22%, transparent)');
  const picker36 = p36.querySelector('input[data-key="textColorPicker"]');
  check('T36 面板含原生自由取色器 input[type=color]', !!(picker36 && picker36.type === 'color'));
  if (picker36) {
    picker36.value = '#FFCC66';
    fire(picker36, 'input');
  }
  flush();
  eq('T36 自由取色器选择 #FFCC66 归一化并写入 --foreground', body.style.getPropertyValue('--foreground'), '#ffcc66');
  eq('T36 自由取色器派生 --mgga-text-muted',
    body.style.getPropertyValue('--mgga-text-muted'), 'color-mix(in srgb, #ffcc66 80%, transparent)');

  // ---- T37 · 防糊微投影自适应亮/暗字 & 0% 关闭 ----
  line('T37 防糊微投影自适应亮字黑影 / 暗字白光 / 0% 关闭');
  A.set({ text: { color: '#ffffff', shadow: 0.45 } });
  const shLight = body.style.getPropertyValue('--mgga-text-shadow');
  check('T37 亮字 #ffffff 自动加细腻深黑柔影 rgba(0, 0, 0, ...)',
    /^0 1px [\d.]+px rgba\(0, 0, 0, [\d.]+\)$/.test(shLight), 'got=' + shLight);
  const darkSw37 = p36.querySelectorAll('.mgga-ap-tc-sw').find((x) => x.getAttribute('data-text-color') === '#18181b');
  if (darkSw37) fire(darkSw37, 'click');
  eq('T37 点深炭黑快捷色卡后 state.text.color === #18181b', A.state().text.color, '#18181b');
  const shDark = body.style.getPropertyValue('--mgga-text-shadow');
  check('T37 暗字 #18181b 自动加细腻浅白柔光 rgba(255, 255, 255, ...)',
    /^0 1px [\d.]+px rgba\(255, 255, 255, [\d.]+\)$/.test(shDark), 'got=' + shDark);
  const shadowRange37 = p36.querySelector('input[type=range][data-key="textShadow"]');
  check('T37 面板含「文字防糊投影」滑杆 (0~1)', !!(shadowRange37 && shadowRange37.min === '0' && shadowRange37.max === '1'));
  if (shadowRange37) { shadowRange37.value = '0'; fire(shadowRange37, 'input'); }
  flush();
  eq('T37 防糊投影拉到 0% 后 --mgga-text-shadow === none', body.style.getPropertyValue('--mgga-text-shadow'), 'none');

  // ---- T38 · 全屏磨砂(默认 0px 保高清背景) + 悬浮控件玻璃质感 + 5 处漏网选择器覆盖 ----
  line('T38 全屏磨砂默认 0px(大背景无模糊) + 悬浮控件玻璃质感 + 5 处真实选择器覆盖');
  reload(INITIAL_STATE, 'theme-light');
  A.set({ enabled: true, wp: { kind: 'preset', id: 'aurora' }, glass: { on: true, alpha: 0.08 } });
  eq('T38 默认 surfaceBlur=0 时 --mgga-surface-blur === none', body.style.getPropertyValue('--mgga-surface-blur'), 'none');
  A.open();
  const sbRange38 = panelEl().querySelector('input[type=range][data-key="surfaceBlur"]');
  check('T38 面板含「全屏磨砂」滑杆 (0~20px)', !!(sbRange38 && sbRange38.min === '0' && sbRange38.max === '20'));
  if (sbRange38) { sbRange38.value = '10'; fire(sbRange38, 'input'); }
  flush();
  eq('T38 拖动全屏磨砂到 10px 写入 --mgga-surface-blur = blur(10px)',
    body.style.getPropertyValue('--mgga-surface-blur'), 'blur(10px)');
  const css38 = cssRules();
  check('T38 5 处真凶选择器全覆盖且保护 pre/.shiki 语法与 send-button',
    /div\[class\*="@container\/titlebar"\]/.test(css38) &&
    /\[data-testid="open-editor-single"\]/.test(css38) &&
    /\.surface-composer-card \[data-testid="model-selector-trigger"\]/.test(css38) &&
    /\[data-testid="permissions-selector-trigger"\]/.test(css38) &&
    /\[data-testid="user-message-actions"\]/.test(css38) &&
    /button\[aria-label="回答得好"\]/.test(css38) &&
    /\.md-divider-spacing hr/.test(css38) &&
    /\[data-testid="settings-button"\]/.test(css38) &&
    /\.shiki \* \{ text-shadow: none !important; \}/.test(css38) &&
    /:not\(\[data-testid="send-button"\]\)/.test(css38));
  check('T38 大背景层受 --mgga-surface-blur 控制而输入框保留轻磨砂与气泡零模糊微光边框',
    /\.group\\\/pane[\s\S]*backdrop-filter:\s*var\(--mgga-surface-blur,\s*none\)\s*!important/.test(css38) &&
    /\.surface-composer-card[\s\S]*backdrop-filter:\s*var\(--mgga-control-blur,\s*blur\(14px\)\s*saturate\(1\.3\)\)\s*!important/.test(css38) &&
    /\.agy-user-bubble[\s\S]*backdrop-filter:\s*none\s*!important/.test(css38));

  // ---- T39 · 恢复原版零残留（text / shadow / hr / surfaceBlur 全清零） ----
  line('T39 resetToNative 零残留（清理自定义字体色 / 防糊投影 / 分割线 / 全屏磨砂变量）');
  A.set({ enabled: true, text: { color: '#ffffff', shadow: 0.85 }, glass: { on: true, alpha: 0.1, surfaceBlur: 12 } });
  A.reset();
  eq('T39 reset 后 state.enabled === false', A.state().enabled, false);
  eq('T39 reset 后 state.text.color === null', A.state().text.color, null);
  eq('T39 reset 后 state.glass.surfaceBlur === 0', A.state().glass.surfaceBlur, 0);
  for (const tv39 of ['--mgga-text-shadow', '--mgga-text-muted', '--mgga-hr-color', '--mgga-voice-fg', '--mgga-surface-blur', '--mgga-control-blur', '--mgga-glass-popover-bg', '--mgga-glass-control-border']) {
    eq('T39 reset 后 body 残留清理 ' + tv39, body.style.getPropertyValue(tv39), '');
    eq('T39 reset 后 html 残留清理 ' + tv39, html.style.getPropertyValue(tv39), '');
  }

  // ---- T40 · wp.kind === 'image' 绝不回退画 aurora 渐变（含异步延迟加载 & reset 后重设） ----
  line('T40 本地壁纸 wp.kind==="image" && img===null 绝不回退 aurora，异步读回后立刻重绘');
  reload(INITIAL_STATE, 'theme-light');
  await tick();
  let resolveSlowWp = null;
  W.__MGGA_FS_BRIDGE = {
    loadAppearanceSync: () => null,
    saveAppearance: () => Promise.resolve({ ok: true }),
    wallpaperOp: (req) => {
      if (req && req.op === 'get' && req.id === 'current') {
        return new Promise((res) => { resolveSlowWp = res; });
      }
      return Promise.resolve(null);
    }
  };
  A.set({ enabled: true, wp: { kind: 'image', id: 'aurora', imageId: 'current' }, glass: { on: true, alpha: 0.03 } });
  const wpImgNode1 = document.querySelector('#mgga-wallpaper-layer .mgga-wp-img');
  const pendingImgBg = wpImgNode1 && wpImgNode1.style.backgroundImage;
  eq('T40 img 未异步返回时绝不画 aurora 渐变，暂置 backgroundImage=none', pendingImgBg, 'none');
  check('T40 img 未异步返回时不含 radial-gradient/aurora', !/radial-gradient/i.test(String(pendingImgBg)));
  if (resolveSlowWp) resolveSlowWp('data:image/jpeg;base64,LOCALWALLPAPERREAL');
  await tick();
  await tick();
  delete W.__MGGA_FS_BRIDGE;
  const wpImgNode2 = document.querySelector('#mgga-wallpaper-layer .mgga-wp-img');
  const loadedImgBg = wpImgNode2 && wpImgNode2.style.backgroundImage;
  check('T40 wpGet 异步返回后立刻重绘真实本地壁纸 DataURL',
    /data:image\/jpeg;base64,LOCALWALLPAPERREAL/.test(String(loadedImgBg)),
    'bg=' + loadedImgBg);

  // ---- T41 · 玻璃质感分级：一/二级浮层磨砂一致 vs [role="dialog"] >= 0.94 实底防叠字 vs 气泡去模糊 + 焦点环修复 ----
  line('T41 浮层与二级子菜单磨砂一致 + [role="dialog"]>=0.94 实底防叠字 + 气泡零模糊 + 焦点环修复');
  reload(INITIAL_STATE, 'theme-light');
  A.set({ enabled: true, wp: { kind: 'preset', id: 'aurora' }, glass: { on: true, alpha: 0.03, controlBlur: true, readabilityGuard: false } });
  const popMix41 = body.style.getPropertyValue('--mgga-glass-popover-bg');
  check('T41 alpha=3% 时浮层柔底 --mgga-glass-popover-bg 仍保持 >=80% 防透清晰文字',
    /80%\s*,\s*transparent/i.test(popMix41), 'got=' + popMix41);
  const css41 = cssRules();
  check('T41 Base UI [role="presentation"] 定位框透明无模糊，避免阻断二级子菜单',
    /\[data-base-ui-portal\] \[role="presentation"\]/.test(css41) &&
    /\[role="presentation"\]\[data-nested\]/.test(css41));
  check('T41 一级菜单使用 ::before 承载 blur(20px) saturate(1.4)，二级嵌套子菜单 [role="menu"][data-nested] / [data-nested][data-side] 同步拥有 blur(20px) saturate(1.4)',
    /\[role="menu"\]:not\(\[data-nested\]\)::before[\s\S]*backdrop-filter:\s*blur\(20px\)\s*saturate\(1\.4\)/.test(css41) &&
    /\[role="menu"\]\[data-nested\][\s\S]*\[data-nested\]\[data-side\]:not\(\[role="presentation"\]\)[\s\S]*backdrop-filter:\s*blur\(20px\)\s*saturate\(1\.4\)/.test(css41));
  check('T41 [role="dialog"] / .surface-opaque / [role="dialog"] .bg-card 在低透明下强制 >=0.94 高实底',
    /body\.mgga-appearance-on \[role="dialog"\][\s\S]*rgba\(250,\s*251,\s*253,\s*0\.95\)/.test(css41) &&
    /body\.mgga-appearance-on \[role="dialog"\] \.bg-card[\s\S]*rgba\(255,\s*255,\s*255,\s*0\.96\)/.test(css41) &&
    /:root\[data-mgga-dark="1"\] body\.mgga-appearance-on \[role="dialog"\][\s\S]*rgba\(22,\s*24,\s*30,\s*0\.95\)/.test(css41));
  check('T41 聊天滚动区 .agy-user-bubble 与 .agy-card 彻底移除 backdrop-filter 保留微光边框',
    /\.agy-user-bubble[\s\S]*backdrop-filter:\s*none\s*!important/.test(css41) &&
    /\.agy-card[\s\S]*backdrop-filter:\s*none\s*!important/.test(css41));
  check('T41 修复模型按钮 :focus:not(:focus-visible) 左右蓝括号焦点残留',
    /\[data-testid="model-selector-trigger"\]:focus:not\(:focus-visible\)[\s\S]*outline:\s*none\s*!important/.test(css41));
  eq('T41 默认 controlBlur=true 时 --mgga-control-blur === blur(14px) saturate(1.3)',
    body.style.getPropertyValue('--mgga-control-blur'), 'blur(14px) saturate(1.3)');
  A.open();
  const cbChk41 = panelEl().querySelector('input[data-key="controlBlur"]');
  check('T41 高级抽屉含「输入框轻磨砂」controlBlur 开关', !!cbChk41);
  if (cbChk41) { cbChk41.checked = false; fire(cbChk41, 'change'); }
  flush();
  eq('T41 关闭 controlBlur 后 --mgga-control-blur === none',
    body.style.getPropertyValue('--mgga-control-blur'), 'none');

  // ---- T42 · 消灭 text-shadow 炸弹：默认 0 + v5 0.45 迁移 + 自定义保留 + 不洒向 muted/secondary ----
  line('T42 默认 text.shadow=0 + v5 旧默认值 0.45 迁移归 0 + CSS 不再洒向 muted/secondary');
  reload({
    v: 5, enabled: true,
    wp: { kind: 'preset', id: 'aurora' },
    glass: { on: true, alpha: 0.2 },
    text: { color: null, shadow: 0.45 }
  }, 'theme-light');
  eq('T42 v5 旧默认 text.shadow=0.45 平滑迁移归 0', A.state().text.shadow, 0);
  eq('T42 默认态 --mgga-text-shadow === none', body.style.getPropertyValue('--mgga-text-shadow'), 'none');
  reload({
    v: 5, enabled: true,
    wp: { kind: 'preset', id: 'aurora' },
    glass: { on: true, alpha: 0.2 },
    text: { color: '#ffffff', shadow: 0.72 }
  }, 'theme-light');
  eq('T42 用户主动调过的非 0.45 值 (0.72) 迁移后完整保留', A.state().text.shadow, 0.72);
  const css42 = cssRules();
  const mutedRuleMatch = css42.match(/body\.mgga-appearance-on \.text-muted-foreground[^}]*\}/);
  const secRuleMatch = css42.match(/body\.mgga-appearance-on \.text-secondary-foreground[^}]*\}/);
  check('T42 .text-muted-foreground 与 .text-secondary-foreground 不再挂载 text-shadow',
    !!(mutedRuleMatch && !/text-shadow/.test(mutedRuleMatch[0]) && secRuleMatch && !/text-shadow/.test(secRuleMatch[0])));

  // ---- T43 · A-7：标题栏防撞车流式截断 + 更新胶囊提亮 + 面板去重模糊 + 滑杆 rAF 零写盘 + 6预设0空洞 ----
  line('T43 A-7 标题栏防撞车、更新胶囊提亮、面板去重模糊与滑杆 rAF 节流');
  const tboEvents43 = [];
  reload(INITIAL_STATE, 'theme-light');
  document.addEventListener('mgga:titlebar-overlay-sync', (ev) => {
    if (ev && ev.detail) tboEvents43.push(ev.detail);
  });
  A.set({
    enabled: true,
    wp: { kind: 'preset', id: 'noir', dim: 0.1 },
    glass: { on: true, alpha: 0.25 },
    text: { color: '#ffffff', shadow: 0 }
  });
  const css43 = cssRules();
  check('T43 标题栏左侧面包屑总容器强制 flex: 1 1 0% / min-width: 0 / overflow: hidden',
    /div\[class\*="@container\/titlebar"\] > div:first-child[\s\S]*flex:\s*1 1 0%\s*!important[\s\S]*min-width:\s*0\s*!important[\s\S]*overflow:\s*hidden\s*!important/.test(css43));
  check('T43 [data-testid="pane-titlebar-toolbar"].absolute 改为流式占位 position: static + flex-shrink: 0',
    /\[data-testid="pane-titlebar-toolbar"\]\.absolute[\s\S]*position:\s*static\s*!important[\s\S]*flex-shrink:\s*0\s*!important/.test(css43));
  check('T43 面包屑节点与文本容器开启 text-overflow: ellipsis 与 white-space: nowrap',
    /\[data-testid="breadcrumb-segment"\] > span[\s\S]*text-overflow:\s*ellipsis\s*!important[\s\S]*white-space:\s*nowrap\s*!important/.test(css43));
  check('T43 #mgga-top-update-btn 在外观态下接入高对比度 --mgga-upd-bg / --mgga-upd-fg 变量',
    /body\.mgga-appearance-on #mgga-top-update-btn[\s\S]*--mgga-upd-bg[\s\S]*--mgga-upd-fg/.test(css43) &&
    !!body.style.getPropertyValue('--mgga-upd-fg'));
  check('T43 面板 #mgga-appearance-panel 取消 26px backdrop-filter 并定制 4px 细滚动条',
    !/blur\(26px\)/.test(css43) &&
    /\.mgga-ap-body::-webkit-scrollbar\s*\{\s*width:\s*4px\s*!important/.test(css43));
  check('T43 开启暗调壁纸时派发 mgga:titlebar-overlay-sync 透明化控制区 (#00000000)',
    tboEvents43.some((d) => d && d.active === true && d.color === '#00000000' && /^#[0-9a-f]{6}$/i.test(d.symbolColor)));
  A.open();
  const p43 = panelEl();
  const swGrid43 = p43.querySelectorAll('.mgga-ap-grid .mgga-ap-sw');
  eq('T43 预设网格恰好 5 张卡片（单行 5 列：纯色无图 / 极光 / 暮色 / 陶土 / 深空）', swGrid43.length, 5);
  const myImgCard43 = p43.querySelector('.mgga-ap-gallery');
  check('T43 「我的壁纸画廊」容器结构 .mgga-ap-gallery 存在', !!myImgCard43);
  const alphaRange43 = p43.querySelector('input[type=range][data-key="alpha"]');
  const lsSnap43 = localStorage.getItem(LS);
  if (alphaRange43) {
    for (let k = 1; k <= 5; k++) {
      alphaRange43.value = String(85 - k * 5);
      fire(alphaRange43, 'input');
    }
  }
  eq('T43 启用态滑杆连续 5 次 oninput 绝不写盘 (rAF 节流前/后 localStorage 零变化)', localStorage.getItem(LS), lsSnap43);
  flush();
  eq('T43 rAF flush 后视觉变量已更新为 40% 且仍未写盘', mixPct('--mgga-bg-chat'), 40);
  eq('T43 flush 后 localStorage 仍未落盘', localStorage.getItem(LS), lsSnap43);
  if (alphaRange43) fire(alphaRange43, 'change');
  check('T43 滑杆松手 onchange 后才正式落盘保存', localStorage.getItem(LS) !== lsSnap43);
  A.reset();
  eq('T43 resetToNative 彻底清理 --mgga-upd-fg', body.style.getPropertyValue('--mgga-upd-fg'), '');
  check('T43 resetToNative 派发 active=false 还原原生 titleBarOverlay',
    tboEvents43.length > 0 && tboEvents43[tboEvents43.length - 1].active === false);

  // ---- T44 · A-8：表面透明度滑杆方向反转 + 玻璃通透化 FAB/更新胶囊 + resetToNative 保护本地图片 ----
  line('T44 A-8 透明度滑杆方向(100%=全透明/0%=实底) + FAB/更新胶囊玻璃通透化 + resetToNative 保护本地图');
  const wpOps44 = [];
  reload(INITIAL_STATE, 'theme-light');
  W.__MGGA_FS_BRIDGE = {
    wallpaperOp(args) {
      wpOps44.push(args);
      if (args && args.op === 'get') return Promise.resolve('data:image/png;base64,PROTECTEDWP44');
      if (args && args.op === 'del') return Promise.resolve(true);
      return Promise.resolve(true);
    }
  };
  A.set({ enabled: true, wp: { kind: 'image', id: 'aurora', imageId: 'current' }, glass: { on: true, alpha: 0.03, readabilityGuard: false } });
  await tick();
  await tick();
  A.open();
  const p44 = panelEl();
  const alphaRange44 = p44.querySelector('input[type=range][data-key="alpha"]');
  const alphaLab44 = alphaRange44 && alphaRange44.parentNode && alphaRange44.parentNode.querySelector('.mgga-ap-val');
  eq('T44 alpha=0.03 时滑杆值显示为 97（透明度 97%）', alphaRange44 && alphaRange44.value, '97');
  eq('T44 alpha=0.03 时滑杆数值文案为 97%', alphaLab44 && alphaLab44.textContent, '97%');
  check('T44 顶栏状态标签同步展示 97%', /97%/.test(p44.__status.textContent || ''), p44.__status.textContent);

  if (alphaRange44) {
    alphaRange44.value = '100';
    fire(alphaRange44, 'input');
    flush();
  }
  eq('T44 滑杆拉到 100% 时 state.glass.alpha === 0（全透明看壁纸）', A.state().glass.alpha, 0);
  eq('T44 滑杆拉到 100% 时 --mgga-bg-chat 不透明度 === 0%', mixPct('--mgga-bg-chat'), 0);

  if (alphaRange44) {
    alphaRange44.value = '0';
    fire(alphaRange44, 'input');
    flush();
  }
  eq('T44 滑杆拉到 0% 时 state.glass.alpha === 1（全实底）', A.state().glass.alpha, 1);
  eq('T44 滑杆拉到 0% 时 --mgga-bg-chat 不透明度 === 100%', mixPct('--mgga-bg-chat'), 100);

  const sidebarRange44 = p44.querySelector('input[type=range][data-key="alphaSidebar"]');
  if (sidebarRange44) {
    sidebarRange44.value = '90';
    fire(sidebarRange44, 'input');
    flush();
  }
  eq('T44 分区滑杆 alphaSidebar 拉到 90% 时 state.glass.alphaSidebar === 0.1', A.state().glass.alphaSidebar, 0.1);
  eq('T44 分区滑杆 alphaSidebar=90% 时 --mgga-bg-sidebar 不透明度 === 10%', mixPct('--mgga-bg-sidebar'), 10);

  const css44 = cssRules();
  const fabRule44 = css44.match(/#mgga-appearance-fab\s*\{[^}]*\}/);
  const updRule44 = css44.match(/body\.mgga-appearance-on #mgga-top-update-btn\s*\{[^}]*\}/);
  check('T44 #mgga-appearance-fab 使用低不透明度通透玻璃样式(blur(10px) + rgba(255, 255, 255, 0.28) + opacity 0.72)',
    !!(fabRule44 && /backdrop-filter:\s*blur\(10px\)/.test(fabRule44[0]) && /0\.28\)/.test(fabRule44[0]) && !/0\.9\)/.test(fabRule44[0]) && /opacity:\s*0\.72/.test(fabRule44[0])));
  check('T44 #mgga-top-update-btn 使用磨砂玻璃胶囊(blur(10px))与低不透明度柔底',
    !!(updRule44 && /backdrop-filter:\s*blur\(10px\)/.test(updRule44[0]) && /28%,\s*transparent/.test(body.style.getPropertyValue('--mgga-upd-bg'))));

  wpOps44.length = 0;
  A.reset();
  await tick();
  check('T44 resetToNative() 绝不调用 wpDel("current") 删除本地图',
    !wpOps44.some((op) => op && op.op === 'del'));
  const myImgAfterReset = p44.querySelector('.mgga-ap-myimg-card');
  check('T44 resetToNative() 后「我的图片」卡片仍安全保留供一键恢复',
    !!(myImgAfterReset && myImgAfterReset.getAttribute('data-empty') === '0'));
  const clearBtn44 = p44.querySelector('.mgga-ap-myimg-clear');
  if (clearBtn44) clearBtn44.click();
  await tick();
  check('T44 仅点击「清除图片」按钮时才调用 wpDel("current") 物理删除',
    wpOps44.some((op) => op && op.op === 'del' && op.id === 'current'));
  delete W.__MGGA_FS_BRIDGE;

  // ---- T45 · A-9：空/污染 mggaCleanHostVars 自愈 + 浅色 alpha=1 原生质感防发灰 ----
  line('T45 A-9 空/污染 mggaCleanHostVars 丢弃自愈 + 浅色 alpha=1 防 #cccccc/#101010/#191919 回漏');
  rootFallbackOverride = {
    '--background': '#101010', '--foreground': '#cccccc', '--card': '#191919',
    '--card-border': '#222222', '--border': '#191919', '--muted': '#151515',
    '--muted-foreground': '#6e6e6e', '--secondary': '#272727', '--secondary-foreground': '#9d9d9d',
    '--sidebar': '#151515', '--shell': '#101010', '--glass': '#191919'
  };
  reload(INITIAL_STATE, 'theme-standalone theme-light');
  // 模拟真实线上故障态：dataset.mggaCleanHostVars 为全空 "" 快照，html.style 残留 #101010/#cccccc/#191919 泄漏，仅保留 --placeholder 种子
  html.style.setProperty('--placeholder', 'color-mix(in srgb, #1D1C1C 45%, #FFFCFC)');
  html.style.setProperty('--background', 'color-mix(in srgb, #101010 100%, transparent)');
  html.style.setProperty('--foreground', '#cccccc');
  html.style.setProperty('--card', 'color-mix(in srgb, #191919 100%, transparent)');
  html.style.setProperty('--muted-foreground', '#6e6e6e');
  html.setAttribute('data-mgga-clean-host-vars', JSON.stringify({
    sig: 'theme-light theme-standalone',
    vars: {
      '--background': { h: { v: '', p: '' }, b: { v: '', p: '' } },
      '--foreground': { h: { v: '', p: '' }, b: { v: '', p: '' } },
      '--card': { h: { v: '', p: '' }, b: { v: '', p: '' } }
    }
  }));
  A.set({ enabled: true, wp: { kind: 'preset', id: 'aurora' }, scheme: { id: null }, text: { color: null, shadow: 0 }, glass: { on: true, alpha: 1, readabilityGuard: false } });
  await tick();
  eq('T45 浅色 alpha=1 时 --foreground 自愈为官方 #1D1C1C（非 #cccccc）', body.style.getPropertyValue('--foreground'), '#1D1C1C');
  check('T45 浅色 alpha=1 时 --background 基于 #FFFCFC 混色（绝不含 #101010）',
    /#fffcfc/i.test(body.style.getPropertyValue('--background')) && !/#101010/.test(body.style.getPropertyValue('--background')),
    body.style.getPropertyValue('--background'));
  check('T45 浅色 alpha=1 时 --card 绝不含 #191919',
    !/#191919/.test(body.style.getPropertyValue('--card')),
    body.style.getPropertyValue('--card'));
  eq('T45 浅色 alpha=1 时 --border 自愈为官方 rgb(10 10 12 / 0.06)', body.style.getPropertyValue('--border'), 'rgb(10 10 12 / 0.06)');
  eq('T45 浅色 alpha>=0.5 时 --mgga-glass-control-border 为 rgba(10, 10, 12, 0.11)',
    body.style.getPropertyValue('--mgga-glass-control-border'), 'rgba(10, 10, 12, 0.11)');
  check('T45 浅色 alpha=1 无方案时无灰暗 veil 遮罩',
    (veil() && (veil().style.background === 'transparent' || veil().style.background === 'none')),
    veil() && veil().style.background);
  const healedSnap45 = html.getAttribute('data-mgga-clean-host-vars') || '';
  check('T45 污染的 mggaCleanHostVars 已被替换为洁净官方快照',
    /#fffcfc/i.test(healedSnap45) && /#1d1c1c/i.test(healedSnap45));
  A.reset();
  await tick();
  eq('T45 resetToNative 后 documentElement --background 保持 #FFFCFC', html.style.getPropertyValue('--background'), '#FFFCFC');
  eq('T45 resetToNative 后 documentElement --foreground 保持 #1D1C1C', html.style.getPropertyValue('--foreground'), '#1D1C1C');
  rootFallbackOverride = null;

  // ---- T46 · A-10：alpha=1 实底外框与侧栏 100% 不透壁纸/暗角 ----
  line('T46 A-10 alpha=1 时 mgga-surface-opaque 实底外壳与侧栏 100% 不透明度');
  reload(INITIAL_STATE, 'theme-standalone theme-light');
  A.set({ enabled: true, wp: { kind: 'preset', id: 'aurora' }, scheme: { id: null }, glass: { on: true, alpha: 1, readabilityGuard: false } });
  await tick();
  check('T46 alpha=1 时 body 挂载 mgga-surface-opaque 类', body.classList.contains('mgga-surface-opaque'));
  eq('T46 alpha=1 时 --sidebar 不透明度 === 100%（非 94%）', mixPct('--sidebar'), 100);
  eq('T46 alpha=1 时 --sidebar-bg 不透明度 === 100%', mixPct('--sidebar-bg'), 100);
  eq('T46 alpha=1 时 --mgga-bg-sidebar 不透明度 === 100%', mixPct('--mgga-bg-sidebar'), 100);
  eq('T46 alpha=1 时 --shell 不透明度 === 100%', mixPct('--shell'), 100);
  eq('T46 alpha=1 时 html 背景设为 var(--shell, var(--background))', html.style.getPropertyValue('background-color'), 'var(--shell, var(--background))');
  eq('T46 alpha=1 时 body 背景设为 var(--shell, var(--background))', body.style.getPropertyValue('background-color'), 'var(--shell, var(--background))');
  const css46 = cssRules();
  check('T46 CSS 包含 mgga-surface-opaque 外壳实底规则与 :not(.mgga-surface-opaque) 透明门控',
    css46.includes('body.mgga-appearance-on.mgga-main-ui:not(.mgga-surface-opaque)') &&
    css46.includes('body.mgga-appearance-on.mgga-surface-opaque .agy-shell') &&
    css46.includes('body.mgga-appearance-on.mgga-surface-opaque #mgga-wallpaper-layer'));

  A.set({ glass: { alpha: 0.03 } });
  await tick();
  check('T46 alpha=0.03（97% 透明）时 body 摘除 mgga-surface-opaque 类', !body.classList.contains('mgga-surface-opaque'));
  eq('T46 alpha=0.03 时 html 背景恢复 transparent', html.style.getPropertyValue('background-color'), 'transparent');
  eq('T46 alpha=0.03 时 body 背景恢复 transparent', body.style.getPropertyValue('background-color'), 'transparent');

  A.set({ glass: { alpha: 1 } });
  await tick();
  check('T46 再次切回 alpha=1 时重新挂载 mgga-surface-opaque', body.classList.contains('mgga-surface-opaque'));
  A.reset();
  await tick();
  check('T46 resetToNative 后摘除 mgga-surface-opaque 类', !body.classList.contains('mgga-surface-opaque'));

  // ---- T47 · A-11：全透明档位（15% 等）统一外壳与圆角外框，杜绝暗角三角与双层叠alpha ----
  line('T47 A-11 15% 透明（alpha=0.85）统一顶栏/圆角外框且无双层叠alpha');
  reload(INITIAL_STATE, 'theme-standalone theme-light');
  A.set({ enabled: true, wp: { kind: 'preset', id: 'aurora' }, scheme: { id: null }, glass: { on: true, alpha: 0.85, readabilityGuard: false } });
  await tick();
  check('T47 alpha=0.85 时不挂载 mgga-surface-opaque', !body.classList.contains('mgga-surface-opaque'));
  eq('T47 alpha=0.85 时 --shell 不透明度 === 85%', mixPct('--shell'), 85);
  eq('T47 alpha=0.85 时 --mgga-bg-sidebar 不透明度 === 79%', mixPct('--mgga-bg-sidebar'), 79);
  const css47 = cssRules();
  check('T47 CSS 含顶栏与1px分隔条统一 --mgga-bg-sidebar 规则',
    css47.includes('.agy-shell > div.shrink-0') &&
    css47.includes('[data-testid="sidebar-split"] > .w-\\[1px\\]'));
  check('T47 CSS 含父层 overflow: hidden 裁切与圆角外框 24px box-shadow 填充',
    css47.includes('div:has(> div.flex-1.min-h-0.flex.flex-col:not(.overflow-y-auto))') &&
    css47.includes('box-shadow: 0 0 0 24px var(--mgga-bg-sidebar) !important;'));
  check('T47 CSS 清除 .group/pane 父层 border-border 的 linear-gradient 双层叠底',
    css47.includes('.agy-inset-shell div.border-border:has(> .group\\/pane)') &&
    css47.includes('background-image: none !important;'));
  A.reset();
  await tick();

  // ---- T48 · A-12：移除 Ctrl+Alt+A 防微信/QQ 截图撞车 + 滑块拖拽后自动 blur ----
  line('T48 A-12 移除 Ctrl+Alt+A 热键撞车 / Esc 仍可关面板 / 滑块 change 与 pointerup 自动 blur');
  reload(INITIAL_STATE, 'theme-dark');
  const p48 = panelEl();
  check('T48 初始面板关闭', !p48 || p48.style.display === 'none');
  dispatch('keydown', { key: 'a', ctrlKey: true, altKey: true });
  dispatch('keydown', { key: 'A', ctrlKey: true, altKey: true });
  const p48After = panelEl();
  check('T48 Ctrl+Alt+A 不再打开面板', !p48After || p48After.style.display === 'none');
  A.open();
  const p48Open = panelEl();
  eq('T48 A.open() 后面板打开', p48Open && p48Open.style.display, 'block');
  dispatch('keydown', { key: 'a', ctrlKey: true, altKey: true });
  eq('T48 打开态按 Ctrl+Alt+A 不再关闭面板', p48Open.style.display, 'block');
  dispatch('keydown', { key: 'Escape' });
  eq('T48 打开态按 Escape 仍正常关闭面板', p48Open.style.display, 'none');

  A.open();
  const alphaSlider48 = p48Open.querySelector('input[type=range][data-key="alpha"]');
  check('T48 面板中存在 alpha range 滑块', !!alphaSlider48);
  alphaSlider48.focus();
  check('T48 focus() 后滑块处于聚焦态', alphaSlider48._focused === true);
  alphaSlider48.value = '80';
  alphaSlider48.onchange();
  check('T48 makeSlider onchange 后自动 blur', alphaSlider48._focused === false && alphaSlider48._blurCount >= 1);
  alphaSlider48.focus();
  alphaSlider48.dispatchEvent({ type: 'pointerup' });
  check('T48 makeSlider pointerup 后自动 blur', alphaSlider48._focused === false && alphaSlider48._blurCount >= 2);
  alphaSlider48.focus();
  alphaSlider48.dispatchEvent({ type: 'mouseup' });
  check('T48 makeSlider mouseup 后自动 blur', alphaSlider48._focused === false && alphaSlider48._blurCount >= 3);

  const zoneSlider48 = p48Open.querySelector('input[type=range][data-key="alphaSidebar"]');
  check('T48 面板中存在 alphaSidebar range 滑块', !!zoneSlider48);
  zoneSlider48.focus();
  zoneSlider48.dispatchEvent({ type: 'pointerup' });
  check('T48 makeZoneSlider pointerup 后自动 blur', zoneSlider48._focused === false && zoneSlider48._blurCount >= 1);
  zoneSlider48.focus();
  zoneSlider48.onchange();
  check('T48 makeZoneSlider onchange 后自动 blur', zoneSlider48._focused === false && zoneSlider48._blurCount >= 2);
  A.reset();
  await tick();

  // ---- T49 · A-13：背景亮度（30..200）与背景对比度（50..200）实时滤镜与归位 ----
  line('T49 A-13 背景亮度/对比度默认值、边界钳位、组合 filter、resetToNative 与自动 blur');
  reload(INITIAL_STATE, 'theme-dark');
  eq('T49 默认 wp.brightness === 100', A.state().wp.brightness, 100);
  eq('T49 默认 wp.contrast === 100', A.state().wp.contrast, 100);
  A.set({ enabled: true, wp: { kind: 'preset', id: 'aurora', blur: 0, brightness: 100, contrast: 100 } });
  await tick();
  const wpInner49 = () => document.querySelector('#mgga-wallpaper-layer .mgga-wp-img');
  eq('T49 默认值下滤镜为 none', wpInner49() && wpInner49().style.filter, 'none');

  A.set({ wp: { brightness: 10, contrast: 999 } });
  await tick();
  eq('T49 brightness 下限钳位到 30', A.state().wp.brightness, 30);
  eq('T49 contrast 上限钳位到 200', A.state().wp.contrast, 200);
  eq('T49 钳位后 filter 输出 brightness(0.30) contrast(2.00)', wpInner49() && wpInner49().style.filter, 'brightness(0.30) contrast(2.00)');

  A.set({ wp: { blur: 6, brightness: 145, contrast: 115 } });
  await tick();
  eq('T49 组合 blur+brightness+contrast filter', wpInner49() && wpInner49().style.filter, 'blur(6px) brightness(1.45) contrast(1.15)');

  A.open();
  const p49 = panelEl();
  const brSlider49 = p49 && p49.querySelector('input[type=range][data-key="brightness"]');
  const ctSlider49 = p49 && p49.querySelector('input[type=range][data-key="contrast"]');
  check('T49 面板存在 brightness 滑块', !!brSlider49);
  check('T49 面板存在 contrast 滑块', !!ctSlider49);

  brSlider49.focus();
  brSlider49.value = '160';
  brSlider49.oninput();
  flush();
  await tick();
  eq('T49 brightness 滑块实时更新 state', A.state().wp.brightness, 160);
  eq('T49 brightness 滑块实时更新 filter', wpInner49() && wpInner49().style.filter, 'blur(6px) brightness(1.60) contrast(1.15)');
  brSlider49.dispatchEvent({ type: 'pointerup' });
  check('T49 brightness 滑块 pointerup 后自动 blur', brSlider49._focused === false && brSlider49._blurCount >= 1);

  ctSlider49.focus();
  ctSlider49.value = '40'; // below min in raw assignment; oninput clamps to 50
  ctSlider49.oninput();
  flush();
  await tick();
  eq('T49 contrast 滑块下限钳位到 50', A.state().wp.contrast, 50);
  eq('T49 contrast 滑块实时更新 filter', wpInner49() && wpInner49().style.filter, 'blur(6px) brightness(1.60) contrast(0.50)');
  ctSlider49.onchange();
  check('T49 contrast 滑块 onchange 后自动 blur', ctSlider49._focused === false && ctSlider49._blurCount >= 1);

  A.reset();
  await tick();
  eq('T49 resetToNative 后 brightness 恢复 100', A.state().wp.brightness, 100);
  eq('T49 resetToNative 后 contrast 恢复 100', A.state().wp.contrast, 100);

  // ---- T50 · A-14：移除冗余配色方案 UI / 面板深浅高不透明防透字 / titleBarOverlay 同步 ----
  line('T50 A-14 移除配色方案 UI + 面板深浅双色防透字 + titleBarOverlay 深浅 symbolColor 同步');
  reload(INITIAL_STATE, 'theme-dark');
  const tboEvents = [];
  document.addEventListener('mgga:titlebar-overlay-sync', (ev) => {
    if (ev && ev.detail) tboEvents.push(ev.detail);
  });
  A.open();
  await tick();
  const p50 = panelEl();
  eq('T50 面板中不再渲染 .mgga-ap-schemes', p50.querySelectorAll('.mgga-ap-schemes').length, 0);
  eq('T50 面板中不再渲染 .mgga-ap-chip', p50.querySelectorAll('.mgga-ap-chip').length, 0);
  eq('T50 禁用态下深色宿主面板 data-panel-tone==="dark"', p50.getAttribute('data-panel-tone'), 'dark');
  eq('T50 禁用态下深色宿主 html[data-mgga-dark]==="1"', html.getAttribute('data-mgga-dark'), '1');

  // 宿主从深色切换到浅色（即使 enabled=false）
  body.className = 'theme-standalone theme-light';
  fireMutation(body, 'class');
  await tick();
  eq('T50 宿主切浅色后（禁用态）面板同步为 data-panel-tone==="light"', p50.getAttribute('data-panel-tone'), 'light');
  eq('T50 宿主切浅色后（禁用态）html[data-mgga-dark]==="0"', html.getAttribute('data-mgga-dark'), '0');
  const lastLightTbo = tboEvents[tboEvents.length - 1];
  check('T50 浅色模式下 titleBarOverlay 同步为透明底 + 深色图标 (#1d1c1c)',
    !!(lastLightTbo && lastLightTbo.color === '#00000000' && lastLightTbo.symbolColor === '#1d1c1c'),
    'got=' + JSON.stringify(lastLightTbo));

  // 宿主切回深色（开启态）
  body.className = 'theme-standalone theme-dark';
  fireMutation(body, 'class');
  A.set({ enabled: true, wp: { kind: 'preset', id: 'noir' } });
  await tick();
  eq('T50 宿主切深色后（开启态）面板同步为 data-panel-tone==="dark"', p50.getAttribute('data-panel-tone'), 'dark');
  const lastDarkTbo = tboEvents[tboEvents.length - 1];
  check('T50 深色模式下 titleBarOverlay 同步为透明底 + 浅色图标 (#e6e8ec)',
    !!(lastDarkTbo && lastDarkTbo.color === '#00000000' && lastDarkTbo.symbolColor === '#e6e8ec'),
    'got=' + JSON.stringify(lastDarkTbo));

  const css50 = cssRules();
  check('T50 深色面板 CSS 使用高不透明深底 rgba(24, 25, 29, 0.985) + blur(18px) 防止背后文字透出',
    /#mgga-appearance-panel\[data-panel-tone="dark"\][\s\S]*background:\s*rgba\(24,\s*25,\s*29,\s*0\.985\)\s*!important/.test(css50) &&
    /#mgga-appearance-panel\[data-panel-tone="dark"\][\s\S]*backdrop-filter:\s*blur\(18px\)\s*!important/.test(css50));
  check('T50 浅色面板 CSS 使用高不透明白底 rgba(255, 255, 255, 0.985) + blur(18px) 防止背后文字透出',
    /#mgga-appearance-panel\[data-panel-tone="light"\][\s\S]*background:\s*rgba\(255,\s*255,\s*255,\s*0\.985\)\s*!important/.test(css50) &&
    /#mgga-appearance-panel\[data-panel-tone="light"\][\s\S]*backdrop-filter:\s*blur\(18px\)\s*!important/.test(css50));

  // ---- T51 · A-15：字体颜色自动适配合成背景明度（深空/纯色/alpha/本地图亮度/brightness） ----
  line('T51 A-15 字体颜色=自动 随深空/纯色/alpha/imageLuma/brightness 合成明度自适应切换');
  reload(INITIAL_STATE, 'theme-standalone theme-light');
  A.set({
    enabled: true,
    wp: { kind: 'preset', id: 'noir', brightness: 100 },
    glass: { on: true, alpha: 0.25, readabilityGuard: false },
    text: { color: 'auto', shadow: 0 }
  });
  await tick();
  eq('T51 浅色宿主+深空(noir)+alpha=0.25 自动文字为亮白 #F2F4F8', body.style.getPropertyValue('--foreground'), '#F2F4F8');

  A.set({ glass: { on: true, alpha: 0.03, readabilityGuard: false } });
  await tick();
  eq('T51 浅色宿主+深空(noir)+alpha=0.03 自动文字仍为亮白 #F2F4F8', body.style.getPropertyValue('--foreground'), '#F2F4F8');

  A.set({ wp: { kind: 'preset', id: 'plain' } });
  await tick();
  eq('T51 浅色宿主+纯色(plain)+alpha=0.03 自动文字切回深炭 #1D1C1C', body.style.getPropertyValue('--foreground'), '#1D1C1C');

  A.set({ wp: { kind: 'preset', id: 'mint' } });
  await tick();
  eq('T51 浅色宿主+薄荷(mint)+alpha=0.03 自动文字保持深炭 #1D1C1C', body.style.getPropertyValue('--foreground'), '#1D1C1C');

  A.set({ wp: { kind: 'preset', id: 'noir' }, glass: { on: true, alpha: 1, readabilityGuard: false } });
  await tick();
  eq('T51 浅色宿主+深空(noir)+alpha=1（0%透明实底）自动文字切回深炭 #1D1C1C', body.style.getPropertyValue('--foreground'), '#1D1C1C');

  A.set({
    wp: { kind: 'image', imageId: 'current', imageLuma: 0.15, brightness: 100 },
    glass: { on: true, alpha: 0.03, readabilityGuard: false },
    text: { color: null, shadow: 0 }
  });
  await tick();
  eq('T51 暗色本地壁纸(imageLuma=0.15)+alpha=0.03 自动文字为亮白 #F2F4F8', body.style.getPropertyValue('--foreground'), '#F2F4F8');

  A.set({
    wp: { kind: 'image', imageId: 'current', imageLuma: 0.30, brightness: 180 },
    glass: { on: true, alpha: 0.03, readabilityGuard: false },
    text: { color: null, shadow: 0 }
  });
  await tick();
  eq('T51 提高背景亮度(0.30*1.8=0.54>=0.48) 自动文字平滑翻回深炭 #1D1C1C', body.style.getPropertyValue('--foreground'), '#1D1C1C');

  // 手动锁死冲突深字色后点深空预设卡片，应自动解除冲突并切为自动亮白
  A.set({ wp: { kind: 'preset', id: 'plain' }, glass: { on: true, alpha: 0.25, readabilityGuard: false }, text: { color: '#18181b', shadow: 0 } });
  A.open();
  await tick();
  const p51 = panelEl();
  const noirSw51 = p51.querySelectorAll('.mgga-ap-sw').find((x) => x.getAttribute('data-id') === 'noir');
  if (noirSw51) fire(noirSw51, 'click');
  await tick();
  eq('T51 深字色冲突时点击深空卡片自动恢复 text.color=null(自动)', A.state().text.color, null);
  eq('T51 点击深空卡片后前景文字立即变为 #F2F4F8', body.style.getPropertyValue('--foreground'), '#F2F4F8');

  // ---- T52 · A-16：纯色无图实底保护与滑块禁用 + 3处白块消除规则校验 ----
  line('T52 A-16 纯色无图强制实底不透灰底 + 保留 alpha 状态 + 3处白块 CSS 规则校验');
  A.set({
    enabled: true,
    wp: { kind: 'none' },
    glass: { on: true, alpha: 0.44, readabilityGuard: false },
    text: { color: null, shadow: 0 }
  });
  A.open();
  await tick();
  const p52 = panelEl();
  const alphaSlider52 = p52.querySelector('input[type="range"][data-key="alpha"]');
  const alphaRow52 = p52.querySelector('.mgga-ap-row[data-key="alpha"]');
  check('T52 wp.kind===none 时强制 body.mgga-surface-opaque=true（实底无灰透）', body.classList.contains('mgga-surface-opaque'));
  eq('T52 wp.kind===none 时保留已存 state.glass.alpha=0.44 不篡改', A.state().glass.alpha, 0.44);
  check('T52 wp.kind===none 时禁用表面透明度滑块', !!(alphaSlider52 && alphaSlider52.disabled));
  eq('T52 wp.kind===none 时滑块行标记 data-disabled==="1"', alphaRow52 ? alphaRow52.getAttribute('data-disabled') : null, '1');

  A.set({ wp: { kind: 'preset', id: 'aurora' } });
  await tick();
  check('T52 切回 preset 壁纸后解除 mgga-surface-opaque', !body.classList.contains('mgga-surface-opaque'));
  eq('T52 切回 preset 壁纸后恢复保留的 alpha=0.44', A.state().glass.alpha, 0.44);
  check('T52 切回 preset 壁纸后重新启用表面透明度滑块', !!(alphaSlider52 && !alphaSlider52.disabled));

  const css52 = cssRules();
  check('T52 CSS 包含侧栏滚动区 box-shadow: none 规则（消除上下两条白横条）',
    css52.includes('.overflow-y-auto') && css52.includes('box-shadow: none !important'));
  check('T52 CSS 包含 :not(.overflow-y-auto) 保护（A-11 外框不误伤侧栏列表）',
    css52.includes('div.flex-1.min-h-0.flex.flex-col:not(.overflow-y-auto)'));
  check('T52 CSS 包含右上角 toggle-aux-sidebar 外壳 bg-[var(--shell-canvas)] 透明规则',
    css52.includes('toggle-aux-sidebar') && css52.includes('bg-[var(--shell-canvas)]'));

  // ---- T53 · A-17：侧边栏/历史会话行悬停操作区与长标题防重叠 CSS 规则校验 ----
  line('T53 A-17 侧边栏/历史会话行悬停操作区非重叠 flex 流 CSS 规则校验');
  const css53 = cssRules();
  check('T53 CSS 包含会话行/历史行标题容器 flex: 1 1 0% + min-width: 0 + overflow: hidden 规则',
    /:is\(\.agy-sidebar-row,\s*\[data-testid="conversation-row-history"\]\)\s*>\s*div\.min-w-0[\s\S]*flex:\s*1 1 0%\s*!important[\s\S]*min-width:\s*0\s*!important[\s\S]*overflow:\s*hidden\s*!important/.test(css53));
  check('T53 CSS 包含悬停/键盘聚焦/菜单展开时折叠 .agy-row-status 规则',
    /:is\(\.agy-sidebar-row,\s*\[data-testid="conversation-row-history"\]\):is\(:hover,\s*:focus-visible,[\s\S]*\)\s*\.agy-row-status\s*\{\s*display:\s*none\s*!important;/.test(css53));
  check('T53 CSS 包含悬停/键盘聚焦/菜单展开时 .agy-row-actions 切入 flex 流（position: relative + padding-left: 0 + height: 20px + flex-shrink: 0）',
    /:is\(\.agy-sidebar-row,\s*\[data-testid="conversation-row-history"\]\):is\(:hover,\s*:focus-visible,[\s\S]*\)\s*\.agy-row-actions\s*\{[\s\S]*position:\s*relative\s*!important;[\s\S]*padding-left:\s*0\s*!important;[\s\S]*height:\s*20px\s*!important;[\s\S]*flex-shrink:\s*0\s*!important;/.test(css53));
  check('T53 CSS 包含悬停时禁用 .agy-row-actions::before 伪元素规则（零白条遮挡）',
    /:is\(\.agy-sidebar-row,\s*\[data-testid="conversation-row-history"\]\):is\(:hover,\s*:focus-visible,[\s\S]*\)\s*\.agy-row-actions::before\s*\{\s*display:\s*none\s*!important;/.test(css53));
  check('T53 CSS 包含修饰键按下时 .agy-row-shortcut-badge 非重叠规则',
    /\[data-sidebar-modifier-held="true"\]\s*\.agy-sidebar-row:not\(:hover\):not\(:has\(:focus-visible\)\)\s*\.agy-row-shortcut-badge\s*\{[\s\S]*position:\s*relative\s*!important;[\s\S]*flex-shrink:\s*0\s*!important;/.test(css53));

  // ---- T54 · A-18：Antigravity 2.38.0 兼容（body[data-agy-theme] 特异性、custom-window-controls 优雅空操作、节日雪花层保护） ----
  line('T54 A-18 Antigravity 2.38.0 兼容性断言（data-agy-theme / custom-window-controls / holiday-snow）');
  const css54 = cssRules();
  check('T54 CSS 包含 body[data-agy-theme].mgga-appearance-on 高优先级悬停 .agy-row-actions 规则',
    /html body\[data-agy-theme\]\.mgga-appearance-on :is\(\.agy-sidebar-row,\s*\[data-testid="conversation-row-history"\]\):is\(:hover,[\s\S]*\)\s*\.agy-row-actions\s*\{[\s\S]*position:\s*relative\s*!important;/.test(css54));
  check('T54 CSS 包含 body[data-agy-theme].mgga-appearance-on 折叠 .agy-row-status 与禁用 ::before 规则',
    css54.includes('html body[data-agy-theme].mgga-appearance-on :is(.agy-sidebar-row, [data-testid="conversation-row-history"]):is(:hover,') &&
    css54.includes('html body[data-agy-theme].mgga-appearance-on [data-sidebar-modifier-held="true"] .agy-sidebar-row:not(:hover):not(:has(:focus-visible)) .agy-row-shortcut-badge'));
  check('T54 CSS 明确保护 holiday-snow-overlay 与 holiday-frost-dismiss-button 且壁纸/纹理层保持负 z-index',
    css54.includes('[data-testid="holiday-snow-overlay"]') &&
    css54.includes('[data-testid="holiday-frost-dismiss-button"]') &&
    /\#mgga-wallpaper-layer\s*\{[\s\S]*z-index:\s*-2\s*!important;/.test(css54) &&
    /\#mgga-texture-layer\s*\{[\s\S]*z-index:\s*-1\s*!important;/.test(css54) &&
    !/holiday-(?:snow-overlay|frost-dismiss-button)[^}]*display:\s*none/.test(css54));

  // custom-window-controls 存在时，syncTitlebarOverlay 必须优雅空操作，不派发 mgga:titlebar-overlay-sync
  reload({ enabled: true, wp: { kind: 'preset', id: 'aurora' }, glass: { on: true, alpha: 0.5 } }, 'theme-light');
  body.setAttribute('data-agy-theme', 'default-light');
  const cwc = makeEl('div');
  cwc.setAttribute('data-testid', 'custom-window-controls');
  body.appendChild(cwc);
  let tboEventsWithCwc = 0;
  const onTbo54 = () => { tboEventsWithCwc++; };
  document.addEventListener('mgga:titlebar-overlay-sync', onTbo54);
  A.set({ glass: { on: true, alpha: 0.85 } });
  await tick();
  A.reset();
  await tick();
  eq('T54 存在 custom-window-controls 时 syncTitlebarOverlay 优雅空操作（0 次派发）', tboEventsWithCwc, 0);
  cwc.remove();
  A.set({ enabled: true, wp: { kind: 'preset', id: 'noir' }, glass: { on: true, alpha: 0.2 } });
  await tick();
  check('T54 移除 custom-window-controls 后 syncTitlebarOverlay 恢复正常派发', tboEventsWithCwc > 0);
  document.removeEventListener('mgga:titlebar-overlay-sync', onTbo54);

  // ---- T55 · A-19：2.38.0 顶栏端到端底边线 + 窗格标题栏防 24px 阴影遮挡 ----
  line('T55 A-19 2.38.0 顶栏端到端底边线（无右上角断线）与窗格标题栏防 24px 阴影遮挡');
  const css55 = cssRules();
  check('T55 A-11 24px 外框阴影限定在 :not(.mgga-surface-opaque) 半透态且精准约束到外层圆角卡片',
    css55.includes('body.mgga-appearance-on.mgga-main-ui:not(.mgga-surface-opaque) .agy-inset-shell [data-testid="sidebar-split"] div.browser-hole-opaque > div.flex-1.min-h-0.flex.flex-col:not(.overflow-y-auto):not(.browser-hole-opaque)') &&
    css55.includes('body.mgga-appearance-on.mgga-main-ui:not(.mgga-surface-opaque) .agy-inset-shell div.flex-grow.basis-0.overflow-hidden'));
  check('T55 窗格内部 .group/pane 与 conversation-view 具备高优先级 box-shadow: none 保护',
    css55.includes('html body.mgga-appearance-on.mgga-main-ui .agy-inset-shell [data-testid="sidebar-split"] .group\\/pane .flex-1.min-h-0.flex.flex-col') &&
    css55.includes('html body.mgga-appearance-on.mgga-main-ui .agy-inset-shell [data-testid="conversation-view"] .flex-1.min-h-0.flex.flex-col'));
  check('T55 窗格标题栏与侧栏顶部页签条抬升至 z-index: 2（高于 flex-grow.basis-0 的 z-index: 0）',
    /div\[class\*="@container\/titlebar"\]\s*\{[\s\S]*position:\s*relative\s*!important;[\s\S]*z-index:\s*2\s*!important;/.test(css55) &&
    css55.includes('div:has(> div.flex-grow.basis-0.overflow-hidden) > div.shrink-0') &&
    /div\.flex-grow\.basis-0\.overflow-hidden\s*\{\s*position:\s*relative\s*!important;\s*z-index:\s*0\s*!important;\s*\}/.test(css55));
  check('T55 顶栏外层 .agy-shell > div.shrink-0 承接端到端底边线，内层 title-menu-bar 与 legacy-window-controls-reserve 去底边线去重底色',
    css55.includes('html body.mgga-appearance-on.mgga-main-ui .agy-shell > div.shrink-0') &&
    css55.includes('html body.mgga-appearance-on .agy-shell > div.shrink-0 [data-testid="title-menu-bar"]') &&
    css55.includes('html body.mgga-appearance-on .agy-shell > div.shrink-0 [data-testid="legacy-window-controls-reserve"]') &&
    /legacy-window-controls-reserve"\]\s*,[\s\S]*border-bottom:\s*none\s*!important;/.test(css55));

  // ---- T56 · A-20：半透模式下侧边栏分区头（项目列表）取消 sticky 防重叠 ----
  line('T56 A-20 半透模式下 conversation-list-sidebar sticky 分区头 position: static 防重叠（不误伤虚拟列表 position: absolute）');
  const css56 = cssRules();
  check('T56 CSS 在 :not(.mgga-surface-opaque) 半透态下仅对 [style*="position: sticky"] 分区头设为 position: static !important',
    css56.includes('html body.mgga-appearance-on:not(.mgga-surface-opaque) div[data-testid="conversation-list-sidebar"] > div.w-full.relative > div.bg-sidebar[style*="position: sticky"]') &&
    css56.includes('html body.mgga-appearance-on:not(.mgga-surface-opaque) div[data-testid="conversation-list-sidebar"] div.bg-sidebar[style*="position: sticky"]:has(> [data-testid="section-header"])') &&
    /conversation-list-sidebar"\] div\.bg-sidebar\[style\*="position: sticky"\]:has\(> \[data-testid="section-header"\]\)\s*\{\s*position:\s*static\s*!important;\s*\}/.test(css56));

  // ---- T57 · A-21：多图自定义壁纸画廊（旧 current 兼容迁移 / 多选上传 / 切换 / 单删 / resetToNative 保留） ----
  line('T57 A-21 多图自定义壁纸画廊（current 向后兼容迁移 / 多选上传不覆盖 / 切换 / 单张删除 / resetToNative 保留）');
  const wpStore57 = new Map([['current', 'data:image/png;base64,LEGACYCURRENT57']]);
  const wpOps57 = [];
  reload(INITIAL_STATE, 'theme-light');
  W.__MGGA_FS_BRIDGE = {
    wallpaperOp(args) {
      wpOps57.push(args);
      if (args && args.op === 'get') return Promise.resolve(wpStore57.get(args.id) || null);
      if (args && args.op === 'set') { wpStore57.set(args.id, args.dataUrl); return Promise.resolve({ ok: true }); }
      if (args && args.op === 'del') { wpStore57.delete(args.id); return Promise.resolve(true); }
      return Promise.resolve(true);
    }
  };
  A.set({ enabled: true, wp: { kind: 'image', imageId: 'current' } });
  await tick(); await tick();
  A.open();
  await tick();
  const p57 = panelEl();
  const st57Init = A.state();
  check('T57 启动/加载旧 current 壁纸时自动迁移登记到 state.wp.gallery',
    Array.isArray(st57Init.wp.gallery) && st57Init.wp.gallery.some((g) => g.id === 'current'));
  eq('T57 迁移不删除也不改写 wallpaper-current.dat', wpStore57.get('current'), 'data:image/png;base64,LEGACYCURRENT57');
  check('T57 上传按钮文案更新为「添加本地图片…」且 fileInput 支持 multiple',
    !!(p57.__file && p57.__file.multiple === true) &&
    p57.querySelectorAll('.mgga-ap-btn-primary').some((b) => /添加本地图片/.test(b.textContent || '')));

  p57.__file.files = [
    { name: 'sunset.png', type: 'image/png', size: 2048 },
    { name: 'forest.webp', type: 'image/webp', size: 2048 }
  ];
  fire(p57.__file, 'change');
  await tick(); await tick(); await tick();
  const st57AfterUp = A.state();
  eq('T57 连续上传 2 张新图后 gallery 共 3 张（含旧 current）', st57AfterUp.wp.gallery.length, 3);
  const ids57 = st57AfterUp.wp.gallery.map((g) => g.id);
  eq('T57 3 张壁纸 ID 全部唯一且符合安全正则',
    new Set(ids57).size === 3 && ids57.every((id) => /^[a-zA-Z0-9_-]{1,64}$/.test(id)), true);
  eq('T57 上传新图绝不覆盖旧 current 数据', wpStore57.get('current'), 'data:image/png;base64,LEGACYCURRENT57');
  check('T57 新上传的图片自动成为当前激活 imageId（非 current）',
    st57AfterUp.wp.kind === 'image' && st57AfterUp.wp.imageId !== 'current');

  const cards57 = p57.querySelectorAll('.mgga-ap-gallery .mgga-ap-gal-item');
  eq('T57 画廊网格渲染 3 张缩略卡', cards57.length, 3);
  const currentCard57 = cards57.find((c) => c.getAttribute('data-wp-id') === 'current');
  if (currentCard57) fire(currentCard57, 'click');
  eq('T57 点击 current 卡片后切回 imageId==="current"', A.state().wp.imageId, 'current');
  const secondId57 = ids57.find((id) => id !== 'current');
  const secondCard57 = p57.querySelectorAll('.mgga-ap-gallery .mgga-ap-gal-item').find((c) => c.getAttribute('data-wp-id') === secondId57);
  if (secondCard57) fire(secondCard57, 'click');
  eq('T57 点击第 2 张卡片后切到对应 imageId', A.state().wp.imageId, secondId57);

  wpOps57.length = 0;
  const secondDelBtn57 = p57.querySelectorAll('.mgga-ap-gallery .mgga-ap-gal-item')
    .find((c) => c.getAttribute('data-wp-id') === secondId57)
    .querySelector('.mgga-ap-gal-del');
  if (secondDelBtn57) fire(secondDelBtn57, 'click');
  await tick();
  const st57AfterDel = A.state();
  eq('T57 删除当前激活卡片后仅删该 ID，gallery 剩余 2 张', st57AfterDel.wp.gallery.length, 2);
  check('T57 wpDel 仅删除目标 ID，保留 current 与其余壁纸',
    wpOps57.some((op) => op && op.op === 'del' && op.id === secondId57) &&
    wpStore57.has('current') &&
    !wpStore57.has(secondId57));
  check('T57 删除当前激活图片后自动回退到剩余画廊图片而非损坏',
    st57AfterDel.wp.kind === 'image' && st57AfterDel.wp.gallery.some((g) => g.id === st57AfterDel.wp.imageId));

  wpOps57.length = 0;
  A.reset();
  await tick();
  const st57AfterReset = A.state();
  eq('T57 resetToNative() 完整保留剩余 2 张画廊壁纸且不调用 wpDel',
    st57AfterReset.wp.gallery.length === 2 && !wpOps57.some((op) => op && op.op === 'del'), true);
  check('T57 resetToNative() 后画廊 DOM 仍保留 2 张缩略卡供一键恢复',
    p57.querySelectorAll('.mgga-ap-gallery .mgga-ap-gal-item').length === 2);
  delete W.__MGGA_FS_BRIDGE;

  // ---- T58 · A-22：浅色文字/深色壁纸浮层深色毛玻璃 + 2.38.0 右上角按钮悬停 + 模型按钮焦点环消除 ----
  line('T58 A-22 data-mgga-light-text 深色浮层毛玻璃 + 窗口控制悬停 + 模型按钮焦点环消除');
  reload(INITIAL_STATE, 'theme-light');
  A.set({ enabled: true, wp: { kind: 'preset', id: 'noir' }, glass: { on: true, alpha: 0.1 }, text: { color: null } });
  eq('T58 浅色宿主配深空暗壁纸自动设置 data-mgga-light-text="1"',
    document.documentElement.getAttribute('data-mgga-light-text'), '1');
  A.set({ wp: { kind: 'preset', id: 'aurora' }, text: { color: null } });
  eq('T58 切回极光亮壁纸后 data-mgga-light-text 切换为 "0"',
    document.documentElement.getAttribute('data-mgga-light-text'), '0');
  A.set({ text: { color: '#ffffff' } });
  eq('T58 手动选纯白字体后 data-mgga-light-text 切换为 "1"',
    document.documentElement.getAttribute('data-mgga-light-text'), '1');
  const css58 = cssRules();
  check('T58 buildCss 包含 data-mgga-light-text="1" 一级/嵌套菜单与 Tooltip 深色毛玻璃规则',
    css58.includes('html[data-mgga-light-text="1"] body.mgga-appearance-on [role="menu"]:not([data-nested])::before') &&
    css58.includes('html[data-mgga-light-text="1"] body.mgga-appearance-on [role="menu"][data-nested]') &&
    css58.includes('rgba(22, 24, 30, 0.88)') &&
    css58.includes('rgba(24, 26, 32, 0.96)') &&
    css58.includes('.agy-overlay-item:hover'));
  check('T58 buildCss 包含 2.38.0 custom-window-controls 最小化/最大化悬停高亮规则',
    css58.includes('[data-testid="custom-window-controls"] button:not([data-testid="window-control-close"]):hover') &&
    css58.includes('rgba(255, 255, 255, 0.14)') &&
    css58.includes('rgba(0, 0, 0, 0.08)'));
  check('T58 buildCss 包含 2.38.0 body[data-agy-theme] model-selector-trigger 焦点环抑制规则',
    css58.includes('html body[data-agy-theme].mgga-appearance-on [data-testid="model-selector-trigger"]:focus-visible') &&
    css58.includes('--tw-ring-shadow: 0 0 #0000 !important'));
  A.reset();
  eq('T58 reset() 后彻底清理 data-mgga-light-text 属性',
    document.documentElement.getAttribute('data-mgga-light-text'), null);

  // ---- T59 · A-23：浅色文字/深色壁纸输入光标 caret-color、聚焦指示与选区高亮 ----
  line('T59 A-23 data-mgga-light-text 输入光标 caret-color / .surface-composer-card:focus-within / ::selection');
  const css59 = cssRules();
  check('T59 buildCss 包含 data-mgga-light-text="1" 强制白色光标 caret-color: #ffffff 规则（覆盖 textarea / input / contenteditable / ProseMirror / surface-composer-card）',
    /html\[data-mgga-light-text="1"\] body\.mgga-appearance-on textarea,[\s\S]*html\[data-mgga-light-text="1"\] body\.mgga-appearance-on \[contenteditable="true"\],[\s\S]*html\[data-mgga-light-text="1"\] body\.mgga-appearance-on \.surface-composer-card \*[\s\S]*caret-color:\s*#ffffff\s*!important/.test(css59) &&
    /:root\[data-mgga-light-text="1"\] body\.mgga-appearance-on \[contenteditable="true"\]/.test(css59));
  check('T59 buildCss 包含 data-mgga-light-text="1" 输入框 .surface-composer-card:focus-within 柔和亮边与内光环规则',
    /html\[data-mgga-light-text="1"\] body\.mgga-appearance-on \.surface-composer-card:focus-within[\s\S]*border-color:\s*rgba\(255,\s*255,\s*255,\s*0\.36\)\s*!important;[\s\S]*box-shadow:[^;]*0 0 0 1px rgba\(255,\s*255,\s*255,\s*0\.16\)\s*!important;/.test(css59));
  check('T59 buildCss 包含 data-mgga-light-text="1" 选区 ::selection 蓝色半透高亮规则',
    /html\[data-mgga-light-text="1"\] body\.mgga-appearance-on ::selection[\s\S]*background-color:\s*rgba\(96,\s*165,\s*250,\s*0\.38\)\s*!important;/.test(css59));
  check('T59 buildCss 包含 data-mgga-light-text="0" 深色光标 caret-color: #1D1C1C 与浅色态 .surface-composer-card:focus-within 规则',
    /html\[data-mgga-light-text="0"\] body\.mgga-appearance-on textarea,[\s\S]*html\[data-mgga-light-text="0"\] body\.mgga-appearance-on \[contenteditable="true"\][\s\S]*caret-color:\s*#1D1C1C\s*!important/.test(css59) &&
    /html\[data-mgga-light-text="0"\] body\.mgga-appearance-on \.surface-composer-card:focus-within\s*\{\s*border-color:\s*rgba\(29,\s*28,\s*28,\s*0\.28\)\s*!important;/.test(css59));

  // ---- T60 · A-24：浅色文字/深色壁纸半透态自动化/插件页方向性可读性暗幕 + 软光晕 + 暗色磨砂卡片衬底 ----
  line('T60 A-24 自动化/插件/非对话页方向性暗幕 + 软光晕 + 暗色磨砂玻璃卡片规则');
  reload(INITIAL_STATE, 'theme-light');
  A.set({ enabled: true, wp: { kind: 'preset', id: 'noir' }, glass: { on: true, alpha: 0.1 }, text: { color: null, shadow: 0 } });
  eq('T60 shadow=0 时设置 data-mgga-text-shadow="0"',
    document.documentElement.getAttribute('data-mgga-text-shadow'), '0');
  A.set({ text: { shadow: 0.45 } });
  eq('T60 shadow>0 时设置 data-mgga-text-shadow="1"',
    document.documentElement.getAttribute('data-mgga-text-shadow'), '1');
  const css60 = cssRules();
  check('T60 buildCss 包含 A-24 方向性可读性暗幕（限定 data-mgga-light-text="1" 且 :not(.mgga-surface-opaque)）',
    css60.includes('html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="sidecars-view"]') &&
    css60.includes('html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="workspace-customizations-view"]') &&
    css60.includes('linear-gradient(105deg, rgba(10, 12, 18, 0.34) 0%, rgba(10, 12, 18, 0.16) 55%, rgba(10, 12, 18, 0.08) 100%)'));
  check('T60 buildCss 包含 A-24 软光晕 text-shadow 与图标 drop-shadow 规则（仅 shadow=0 启用）',
    css60.includes('html[data-mgga-light-text="1"]:not([data-mgga-text-shadow="1"]) body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="sidecars-view"]') &&
    css60.includes('text-shadow: 0 1px 3px rgba(0, 0, 0, 0.58), 0 0 8px rgba(0, 0, 0, 0.28) !important;') &&
    css60.includes('filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.52)) !important;'));
  check('T60 buildCss 包含 A-24 暗色磨砂玻璃卡片衬底规则（sidecar-list-empty / customization-card / marketplace-bundles-banner / bg-card）',
    css60.includes('html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="sidecar-list-empty"]') &&
    css60.includes('html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="customization-card"]') &&
    css60.includes('html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="marketplace-bundles-banner"]') &&
    css60.includes('background: rgba(16, 18, 24, 0.44) !important;') &&
    css60.includes('backdrop-filter: blur(12px) saturate(1.2) !important;') &&
    css60.includes('border: 1px solid rgba(255, 255, 255, 0.10) !important;'));
  A.reset();
  eq('T60 reset() 后彻底清理 data-mgga-text-shadow 属性',
    document.documentElement.getAttribute('data-mgga-text-shadow'), null);

  // ---- T61 · A-25：[role="dialog"] 分段控件选中胶囊 + bg-white / bg-primary 对比度护栏 ----
  line('T61 A-25 data-mgga-light-text="1" 设置弹窗分段控件选中胶囊与 bg-white 对比度护栏');
  const css61 = cssRules();
  check('T61 buildCss 在 [role="dialog"] 覆写 --secondary / --muted / --accent 防止浅色宿主变量泄漏',
    css61.includes('--secondary: rgba(255, 255, 255, 0.14);') &&
    css61.includes('--muted: rgba(255, 255, 255, 0.08);') &&
    css61.includes('--accent: rgba(255, 255, 255, 0.12);'));
  check('T61 buildCss 包含 [role="dialog"] 分段控件轨道暗玻璃样式（[data-slot="toggle-group"] / [role="radiogroup"] / [role="tablist"]）',
    css61.includes('html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] [data-slot="toggle-group"]') &&
    css61.includes('background: rgba(255, 255, 255, 0.06) !important;'));
  check('T61 buildCss 包含 [role="dialog"] 选中胶囊高对比暗玻璃样式（data-pressed / aria-pressed / radio / tab / data-state）',
    css61.includes('html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] [data-slot="toggle-group"] button[data-pressed]') &&
    css61.includes('html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] [role="radio"][aria-checked="true"]') &&
    css61.includes('html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] [role="tab"][aria-selected="true"]') &&
    css61.includes('background: rgba(255, 255, 255, 0.18) !important;') &&
    css61.includes('border: 1px solid rgba(255, 255, 255, 0.22) !important;') &&
    css61.includes('box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35) !important;'));
  check('T61 buildCss 包含 [role="dialog"] bg-white / bg-foreground / bg-primary 对比度兜底护栏',
    css61.includes('html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] [class*="bg-white"]:not([class*="bg-white/"])') &&
    css61.includes('color: #18181B !important;') &&
    css61.includes('html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] [class*="bg-primary"]:not([class*="bg-primary/"])'));

  // ---- T62 · A-26：消除 2.40.0 输入框上方线性渐变白雾条（仅半透态生效，保留 0% 不透明态） ----
  line('T62 A-26 2.40.0 输入框上方 var(--background) 线性渐变白雾条清理（仅半透态）');
  const css62 = cssRules();
  check('T62 buildCss 包含半透态 :not(.mgga-surface-opaque) 下的输入框上方 div.absolute.bottom-0.pointer-events-none 清零规则',
    css62.includes('html body.mgga-appearance-on:not(.mgga-surface-opaque) div.absolute.bottom-0.pointer-events-none:not(.top-0):not(.agy-row-shortcut-badge)[style*="linear-gradient"]') &&
    css62.includes('html body.mgga-appearance-on:not(.mgga-surface-opaque) div.pointer-events-none[style*="linear-gradient(to top, var(--background)"]') &&
    css62.includes('html body.mgga-appearance-on:not(.mgga-surface-opaque) div.pointer-events-none[style*="linear-gradient(to left, var(--background)"]') &&
    css62.includes('background-image: none !important;'));
  check('T62 buildCss 规则严格限定 :not(.mgga-surface-opaque)，不波及 0% 不透明态原生过渡',
    !css62.includes('body.mgga-appearance-on.mgga-surface-opaque div.absolute.bottom-0.pointer-events-none'));

  // ---- T63 · A-27：消除 2.40.0 .surface-composer-card 点击聚焦与跨分屏输入时的 GPU backdrop-filter 闪烁与抖动 ----
  line('T63 A-27 2.40.0 .surface-composer-card 持久 GPU 合成层隔离 + 取消 transition + 保留 3 层 :focus-within box-shadow');
  const css63 = cssRules();
  check('T63 buildCss 在 #antigravity.agentSidePanelInputBox / .surface-composer 上禁用 transition',
    /html body\.mgga-appearance-on #antigravity\\\.agentSidePanelInputBox,\s*html body\.mgga-appearance-on \.surface-composer\s*\{[^}]*transition:\s*none\s*!important;/.test(css63));
  check('T63 buildCss 在 .surface-composer-card 上配置 transition: none / isolation: isolate / contain: layout style / transform: translateZ(0) / backface-visibility: hidden',
    /html body\.mgga-appearance-on \.surface-composer-card\s*\{[^}]*transition:\s*none\s*!important;[^}]*isolation:\s*isolate\s*!important;[^}]*contain:\s*layout style\s*!important;[^}]*transform:\s*translateZ\(0\)\s*!important;[^}]*backface-visibility:\s*hidden\s*!important;/.test(css63));
  check('T63 buildCss 在 data-mgga-light-text="1" .surface-composer-card:focus-within 保留基础 2 层阴影并叠加聚焦光环（3 层 box-shadow）',
    css63.includes('box-shadow: inset 0 1px 0 var(--mgga-glass-hi, rgba(255,255,255,0.22)), 0 10px 28px -10px rgba(0,0,0,0.22), 0 0 0 1px rgba(255, 255, 255, 0.16) !important;'));

  // ---- T64 · A-28：分屏任务完成提醒去绿框改 2px 顶部冰蓝极光微光条 + 预设单行 5 列紧凑卡片与「陶土」替换「薄荷」 ----
  line('T64 A-28 04_i18n_hooks_and_skins.js 顶部 2px 极光微光条 + 05_appearance_studio.js 单行 5 列紧凑预设与陶土');
  const mod04Src = fs.readFileSync(path.join(ROOT, 'src', 'modules', '04_i18n_hooks_and_skins.js'), 'utf8');
  check('T64 04_i18n_hooks_and_skins.js 包含 mgga-pane-done-shimmer-style、mggaPaneDoneSweep 与 mgga-pane-done-bar',
    mod04Src.includes('mgga-pane-done-shimmer-style') &&
    mod04Src.includes('@keyframes mggaPaneDoneSweep') &&
    mod04Src.includes('.mgga-pane-done-bar') &&
    mod04Src.includes('rgba(147, 197, 253, 0.85)') &&
    mod04Src.includes('2300'));
  check('T64 04_i18n_hooks_and_skins.js 与 live_patch.js 已彻底移除旧版翠绿矩形内边框 16, 185, 129, 0.75',
    !mod04Src.includes('16, 185, 129, 0.75') &&
    !src.includes('16, 185, 129, 0.75'));
  reload(INITIAL_STATE, 'theme-light');
  A.open();
  const p64 = panelEl();
  const swGrid64 = p64.querySelectorAll('.mgga-ap-grid .mgga-ap-sw');
  const swIds64 = Array.from(swGrid64).map((el) => el.getAttribute('data-id'));
  const swNames64 = Array.from(swGrid64).map((el) => (el.querySelector('span') || {}).textContent || '');
  eq('T64 内置预设网格恰好 5 张紧凑卡片', swGrid64.length, 5);
  eq('T64 内置预设卡片顺序为 none / aurora / dusk / mint / noir（不含冗余 plain）', swIds64.join(','), 'none,aurora,dusk,mint,noir');
  eq('T64 内置预设标签为 纯色无图 / 极光 / 暮色 / 陶土 / 深空', swNames64.join(','), '纯色无图,极光,暮色,陶土,深空');
  const css64 = cssRules();
  check('T64 .mgga-ap-grid 使用单行 5 列紧凑排布与 48px 高度',
    css64.includes('grid-template-columns: repeat(5, minmax(0, 1fr)) !important; gap: 6px !important;') &&
    css64.includes('height: 48px !important; aspect-ratio: auto !important;'));
  A.set({ enabled: true, wp: { kind: 'preset', id: 'aurora', blur: 0, scale: 1 } });
  const wpImg64 = document.querySelector('#mgga-wallpaper-layer .mgga-wp-img');
  eq('T64 blur=0 时 .mgga-wp-img inset=0px 且 transform=none',
    wpImg64.style.getPropertyValue('inset') + '|' + wpImg64.style.transform, '0px|none');
  A.set({ wp: { blur: 1, scale: 1 } });
  eq('T64 blur=1px 时 .mgga-wp-img 仅外扩 -2px 且无 scale(1.06) 跳变',
    wpImg64.style.getPropertyValue('inset') + '|' + wpImg64.style.transform, '-2px|none');
  A.set({ wp: { blur: 12, scale: 1 } });
  eq('T64 blur=12px 时 .mgga-wp-img 按比例外扩 -24px 防止边缘透白',
    wpImg64.style.getPropertyValue('inset') + '|' + wpImg64.style.transform, '-24px|none');
  A.set({ wp: { blur: 24, scale: 1 } });
  eq('T64 blur=24px 时 .mgga-wp-img 外扩封顶 -48px',
    wpImg64.style.getPropertyValue('inset') + '|' + wpImg64.style.transform, '-48px|none');
  check('T64 右侧辅助面板 [data-testid="aux-pane-split"] > div:last-child .flex-col.browser-hole-ancestor 统一承接 --mgga-surface-blur（消除楚河汉界磨砂断层）',
    css64.includes('body.mgga-appearance-on [data-testid="aux-pane-split"] > div:last-child .flex-col.browser-hole-ancestor:not(:has(.group\\/pane))') &&
    css64.includes('backdrop-filter: var(--mgga-surface-blur, none) !important;'));

  line('断言汇总（T7 / T9–T64，stub 已真实反映 DOM 行为与跨模级联）');
  console.log('通过 ' + PASS + ' / 失败 ' + FAIL + ' | FAIL 计数 = ' + FAIL);
  if (FAIL) console.log('失败项：\n  - ' + FAILS.join('\n  - '));
  if (GUARDS.length) {
    console.log('恒真守卫（回归保护 / 非缺陷探针）' + GUARDS.length + ' 条：');
    GUARDS.forEach((g) => console.log('  - ' + g));
  }
  console.log('\n复现台结束（全程未改任何项目文件）');
  process.exit(FAIL ? 1 : 0);
})().catch((e) => { console.error('新增用例执行异常：', e); process.exit(1); });
