/* ============================================================
 * MGGA 补丁 · 第四十轮：主界面持续补扫（React 重渲染兜底）
 * ============================================================
 * 现象（2026-11-22 实测）：
 *   设置页的长描述（如 "Simplified interface for research..."）热注入后能翻，
 *   但 React 一重渲染就回到英文；preload 引擎的 MutationObserver 并没有兜住。
 *   结果是「标题标签是中文、副标题长句仍是英文」。
 *
 * 本段做法：
 *   每 3 秒对全页做一次轻量补扫（文本节点 + title/aria-label/placeholder/alt），
 *   词典用 W.__MGGA_LIVE_DICT 与 W.__MGGA_LIVE_PREFIX（与引擎同源），
 *   命中即替换。只会把英文换成中文，中文节点查不到英文键，天然幂等。
 *
 * 约束：
 *   - 跳过 SCRIPT/STYLE/CODE/PRE/TEXTAREA 与 contenteditable、monaco 编辑器
 *   - 单例定时器 W.__MGGA_RECAN_TICK（坑#25 卫生纪律）
 *   - 纯追加，删段即回滚
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (typeof document === 'undefined' || !document) return;
    if (W.__MGGA_RECAN_TICK) { try { clearInterval(W.__MGGA_RECAN_TICK); } catch (e) { void e; } }

    var SKIP = { SCRIPT: 1, STYLE: 1, CODE: 1, PRE: 1, TEXTAREA: 1, NOSCRIPT: 1 };
    var ATTRS = ['title', 'aria-label', 'placeholder', 'alt'];
    var SHORT_TIME_RE = /^(\d+)\s*(mo|w|d|h|m)$/i;
    var SHORT_TIME_UNIT = { mo: '个月', w: '周', d: '天', h: '小时', m: '分钟' };
    var SIDEBAR_TIME_CTX = '.agy-row-status, [data-testid="conversation-row-sidebar"] time, [data-testid="conversation-row-history"] time';

    function norm(s) { return (s || '').replace(/\s+/g, ' ').trim(); }

    function translateShortTime(k, el) {
        if (!k || !el || !el.closest) return null;
        var m = SHORT_TIME_RE.exec(k);
        if (!m) return null;
        if (!el.closest(SIDEBAR_TIME_CTX)) return null;
        var unit = SHORT_TIME_UNIT[m[2].toLowerCase()];
        return unit ? (m[1] + unit) : null;
    }

    function lookup(k) {
        if (!k) return null;
        var d = W.__MGGA_LIVE_DICT;
        if (d && Object.prototype.hasOwnProperty.call(d, k)) return d[k];
        if (typeof W.__MGGA_LIVE_PREFIX === 'function') {
            try { var v = W.__MGGA_LIVE_PREFIX(k); if (v) return v; } catch (e) { void e; }
        }
        return null;
    }

    function scan() {
        try {
            if (!document.body) return;
            // A-24: 兼容 React 拆分文本节点（"No " + "automations" + " yet"），原位写值不删节点以免破坏 React reconciliation
            var emptyPs = document.querySelectorAll('[data-testid="sidecar-list-empty"] p');
            for (var ep = 0; ep < emptyPs.length; ep++) {
                var pEl = emptyPs[ep];
                var pNorm = norm(pEl.textContent || '');
                if (/^No\s+(?:automations|自动化)\s+yet$/i.test(pNorm)) {
                    var tNodes = [];
                    for (var cn = 0; cn < pEl.childNodes.length; cn++) {
                        if (pEl.childNodes[cn].nodeType === 3) tNodes.push(pEl.childNodes[cn]);
                    }
                    if (tNodes.length > 0 && tNodes.length === pEl.childNodes.length) {
                        tNodes[0].nodeValue = '暂无自动化任务';
                        for (var tn = 1; tn < tNodes.length; tn++) tNodes[tn].nodeValue = '';
                    }
                }
            }
            var tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
            var n;
            while ((n = tw.nextNode())) {
                var p = n.parentElement;
                if (!p || SKIP[p.tagName] || p.isContentEditable) continue;
                if (p.closest && p.closest('.monaco-editor')) continue;
                var raw = n.nodeValue || '';
                var k = norm(raw);
                if (!k || k.length < 2) continue;
                var v = lookup(k) || translateShortTime(k, p);
                if (v && v !== k) {
                    n.nodeValue = (raw.match(/^\s*/) || [''])[0] + v;
                }
            }
            var els = document.querySelectorAll('*');
            for (var i = 0; i < els.length; i++) {
                var el = els[i];
                if (SKIP[el.tagName]) continue;
                for (var a = 0; a < ATTRS.length; a++) {
                    var av = el.getAttribute(ATTRS[a]);
                    if (!av) continue;
                    var ak = norm(av);
                    var avv = lookup(ak);
                    if (avv && avv !== ak) el.setAttribute(ATTRS[a], avv);
                }
            }
        } catch (e) { void e; }
    }

    W.__MGGA_RECAN = scan;
    scan();
    W.__MGGA_RECAN_TICK = setInterval(scan, 3000);
    console.log('[MGGA] 第四十轮已加载：主界面每 3 秒持续补扫（React 重渲染兜底）');
})();
