/* ============================================================
 * 第三十七轮（2026-11-10）：外观工作室 Appearance Studio
 * —— 壁纸 / 毛玻璃 / 强调色，纯渲染层实现，**默认关闭**
 *
 * 设计蓝图：设计_外观工作室_壁纸与透明_2026-11-10.md
 * 关键决定：
 *   ① 不改 asar、不动主进程（UI 是 127.0.0.1 下发的 React 应用，见 rea/02 §5）；
 *   ② 表面透明化走「运行时读官方变量原值 → color-mix 混 alpha → 写回 :root」，
 *      不硬编码任何色值，浅色/深色/自定义主题自动适配；
 *   ③ 关闭态无外观副作用：不建壁纸层、不残留 MGGA 内联变量（purgeAll 装回宿主背景原值并清标记）、不挂定时器；仅留浮动入口 / 快捷键 / 样式节点作回来入口。
 * 入口：悬浮按钮 ｜ window.__MGGA_APPEARANCE.open()
 * ============================================================ */
(function () {
    'use strict';
    var W = window;

    var VERSION = '20261213d';
    var INSTANCE_ID = VERSION + '-' + Math.random().toString(36).slice(2, 10);
    var LS_KEY = 'mgga.appearance.v1';
    var STYLE_ID = 'mgga-appearance-style';
    var USER_CSS_ID = 'mgga-user-custom-css';
    var LAYER_ID = 'mgga-wallpaper-layer';
    var TEXTURE_LAYER_ID = 'mgga-texture-layer';
    var PANEL_ID = 'mgga-appearance-panel';
    var FAB_ID = 'mgga-appearance-fab';
    var DB_NAME = 'mgga-wallpapers';
    var disposed = false;

    function dispatchEventSafe(name, detail) {
        try {
            if (typeof CustomEvent === 'function') {
                document.dispatchEvent(new CustomEvent(name, { detail: detail }));
                return true;
            }
        } catch (e1) { void e1; }
        try {
            if (typeof document.createEvent === 'function') {
                var ev = document.createEvent('CustomEvent');
                ev.initCustomEvent(name, false, false, detail);
                document.dispatchEvent(ev);
                return true;
            }
        } catch (e2) { void e2; }
        return false;
    }

    // 跨世界唯一拆旧接管：新版本或另一世界挂载前先同步通知旧实例自卸载
    dispatchEventSafe('mgga:appearance-dispose', { next: VERSION, id: INSTANCE_ID });

    // 内置壁纸：纯 CSS，零外部资源，切换零网络（质感纸纹已解耦至独立叠加滤镜层 TEXTURES）
    var PRESETS = [
        { id: 'aurora', name: '极光', css: 'radial-gradient(1200px 800px at 12% 18%, #bfeee6 0%, rgba(191,238,230,0) 62%),radial-gradient(1000px 760px at 88% 12%, #cdd6f7 0%, rgba(205,214,247,0) 58%),radial-gradient(900px 900px at 46% 104%, #f6d2e4 0%, rgba(246,210,228,0) 62%),linear-gradient(158deg,#fbfcfe 0%,#eef2f8 100%)' },
        { id: 'mesh', name: '网格渐变', css: 'radial-gradient(760px 760px at 8% 88%, #ffe0d1 0%, rgba(255,224,209,0) 60%),radial-gradient(820px 820px at 92% 8%, #d9ecff 0%, rgba(217,236,255,0) 60%),radial-gradient(700px 700px at 70% 92%, #e6e2ff 0%, rgba(230,226,255,0) 62%),linear-gradient(150deg,#ffffff,#f4f6fa)' },
        { id: 'dusk', name: '暮色', css: 'radial-gradient(900px 620px at 78% 8%, #ffd0b8 0%, rgba(255,208,184,0) 58%),radial-gradient(900px 700px at 10% 92%, #c9b8ff 0%, rgba(201,184,255,0) 60%),linear-gradient(155deg,#fdf7f3,#eee9f7)' },
        { id: 'mint', name: '陶土', css: 'radial-gradient(ellipse 75% 65% at 18% 18%, rgba(214, 166, 138, 0.18), transparent 68%), radial-gradient(ellipse 70% 65% at 84% 82%, rgba(196, 152, 126, 0.14), transparent 68%), linear-gradient(160deg, #faf7f3 0%, #f4eee6 54%, #ede4da 100%)' },
        { id: 'noir', name: '深空', css: 'radial-gradient(800px 600px at 18% 12%, #1b2a44 0%, rgba(27,42,68,0) 62%),radial-gradient(760px 700px at 86% 86%, #2a1f3d 0%, rgba(42,31,61,0) 60%),linear-gradient(158deg,#0d0f13,#151922)' },
        { id: 'plain', name: '纯色', css: 'linear-gradient(0deg,#f6f7f9,#f6f7f9)' }
    ];

    // 独立质感滤镜层（叠加在壁纸之上、UI 内容之下，绝不覆盖自定义背景图）
    var PAPER_SVG_LIGHT = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.045 0.16' numOctaves='4' seed='7' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 0.56  0 0 0 0 0.49  0 0 0 0 0.36  0 0 0 0.55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23p)'/%3E%3C/svg%3E\")";
    var PAPER_SVG_DARK = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.045 0.16' numOctaves='4' seed='7' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 0.92  0 0 0 0 0.88  0 0 0 0 0.80  0 0 0 0.38 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23p)'/%3E%3C/svg%3E\")";
    var GRAIN_SVG_LIGHT = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' seed='11' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0.3 0.3 0.3 0 0  0.3 0.3 0.3 0 0  0.3 0.3 0.3 0 0  0 0 0 0.42 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E\")";
    var GRAIN_SVG_DARK = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' seed='11' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0.65 0.65 0.65 0 0.2  0.65 0.65 0.65 0 0.2  0.65 0.65 0.65 0 0.2  0 0 0 0.36 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E\")";
    var FROST_SVG = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.52' numOctaves='2' seed='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.28 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23f)'/%3E%3C/svg%3E\")";

    var TEXTURES = [
        { id: 'none', name: '无滤镜' },
        { id: 'dots', name: '点状纸' },
        { id: 'paper', name: '宣纸纹理' },
        { id: 'grid', name: '细坐标纸' },
        { id: 'grain', name: '胶片颗粒' },
        { id: 'frosted', name: '柔和磨砂' }
    ];

    // 会被「玻璃化」的表面变量：官方的 + MGGA 第二十四轮自定义的（共 20 个）。
    var SURFACE_VARS = [
        // —— 宿主（官方）——
        '--background', '--card', '--popover', '--sidebar-bg', '--sidebar', '--secondary', '--muted',
        '--content', '--shell', '--glass',
        // —— MGGA 第二十四轮 token ——
        '--mgga-bg-window', '--mgga-bg-chat', '--mgga-chat-bg', '--mgga-bg-sidebar', '--mgga-bg-editor',
        '--mgga-surface-sheet', '--mgga-surface-bubble',
        '--mgga-surface-popover', '--mgga-surface-input', '--mgga-surface-header'
    ];

    // >>> MGGA-SCHEMES-BEGIN —— 自动生成，勿手改；源文件 appearance/schemes/*.json，构建 node tools/build_schemes.js
    var SCHEMES = [
        {"id":"deepsea","name":"深海藏青","group":"a","desc":"藏青底冷白字，工程师仪表盘气质","mode":"dark","palette":{"accent":"#45b8e8","bg":"#0d1522","card":"#131d2e","sidebar":"#0a1120","text":"#e6edf7","faint":"#8b9bb4","border":"rgba(148,175,214,0.14)"},"wall":{"css":"radial-gradient(1100px 760px at 22% -6%, rgba(64,132,205,0.18), transparent 60%), radial-gradient(900px 720px at 88% 104%, rgba(24,84,140,0.22), transparent 58%), linear-gradient(172deg, #0a1220 0%, #0e1a2b 54%, #0b1524 100%)","veil":0.56},"swatch":["#0d1522","#0a1120","#45b8e8"]},
        {"id":"forest","name":"墨绿","group":"a","desc":"浅墨绿灰底，深绿强调，温和不甜腻","mode":"light","palette":{"accent":"#2e6b4f","bg":"#e7efe4","card":"#f4faf1","sidebar":"#dbe7d8","text":"#16211a","faint":"#5d7263","border":"rgba(22,45,32,0.10)"},"wall":{"css":"radial-gradient(1000px 720px at 12% 4%, rgba(255,255,255,0.8), transparent 60%), radial-gradient(880px 640px at 86% 96%, rgba(178,203,184,0.4), transparent 62%), linear-gradient(156deg, #eaf2e7 0%, #e7ede5 50%, #dfe7dd 100%)","veil":0.34},"swatch":["#e7efe4","#dbe7d8","#2e6b4f"]},
        {"id":"graphite","name":"石墨灰白","group":"a","desc":"中性冷灰低饱和，长文阅读不刺眼","mode":"light","palette":{"accent":"#2f6feb","bg":"#f6f7f9","card":"#ffffff","sidebar":"#eef1f5","text":"#15181d","faint":"#6b7280","border":"rgba(17,24,39,0.09)"},"wall":{"css":"radial-gradient(1200px 820px at 18% 6%, rgba(255,255,255,0.9), transparent 62%), radial-gradient(900px 700px at 84% 94%, rgba(199,209,222,0.42), transparent 60%), linear-gradient(162deg, #f3f5f8 0%, #eaedf2 50%, #e1e6ed 100%)","veil":0.38},"swatch":["#f6f7f9","#eef1f5","#2f6feb"]},
        {"id":"amber","name":"暖夜琥珀","group":"b","desc":"深褐黑底配琥珀，像台灯下的暖光","mode":"dark","palette":{"accent":"#f5a63c","bg":"#120d08","card":"#1b130c","sidebar":"#160f09","text":"#f4e8d9","faint":"#a58c72","border":"rgba(245,166,60,0.12)"},"wall":{"css":"radial-gradient(ellipse 85% 55% at 80% -8%, rgba(245,166,60,0.12), transparent 62%), radial-gradient(ellipse 70% 45% at 12% 4%, rgba(180,92,32,0.10), transparent 60%), radial-gradient(ellipse 100% 65% at 45% 110%, rgba(96,54,18,0.18), transparent 66%), linear-gradient(165deg, #140e08 0%, #110c07 58%, #0c0805 100%)","veil":0.74},"swatch":["#120d08","#160f09","#f5a63c"]},
        {"id":"midnight","name":"午夜霓虹","group":"b","desc":"近黑冷蓝底，深夜长盯屏不刺眼","mode":"dark","palette":{"accent":"#35d6f0","bg":"#04100f","card":"#0a1a17","sidebar":"#06140f","text":"#e6f2ee","faint":"#8aa8a1","border":"rgba(110,200,190,0.16)"},"wall":{"css":"radial-gradient(ellipse 90% 60% at 18% -10%, rgba(53,214,240,0.12), transparent 60%), radial-gradient(ellipse 70% 50% at 88% 6%, rgba(60,200,220,0.08), transparent 62%), radial-gradient(ellipse 100% 70% at 50% 112%, rgba(28,58,118,0.18), transparent 66%), linear-gradient(180deg, #060910 0%, #080c14 55%, #05070c 100%)","veil":0.72},"swatch":["#04100f","#06140f","#35d6f0"]},
        {"id":"violet","name":"暗紫星云","group":"b","desc":"深紫黑底配淡紫，克制的科幻感","mode":"dark","palette":{"accent":"#b18cff","bg":"#0b0812","card":"#130e1e","sidebar":"#0e0a17","text":"#eae2f8","faint":"#968aae","border":"rgba(177,140,255,0.13)"},"wall":{"css":"radial-gradient(ellipse 80% 55% at 22% -6%, rgba(177,140,255,0.14), transparent 62%), radial-gradient(ellipse 65% 45% at 90% 12%, rgba(92,70,190,0.11), transparent 60%), radial-gradient(ellipse 100% 60% at 55% 115%, rgba(58,40,118,0.16), transparent 66%), linear-gradient(180deg, #0a0711 0%, #0c0915 55%, #08060e 100%)","veil":0.78},"swatch":["#0b0812","#0e0a17","#b18cff"]},
        {"id":"kraft","name":"牛皮纸","group":"c","desc":"暖褐纸底配深棕字，焦糖色作点缀","mode":"light","palette":{"accent":"#9c5518","bg":"#ece3d1","card":"#f4eddd","sidebar":"#e2d7c0","text":"#33281c","faint":"#6f5f4a","border":"rgba(74,55,32,0.14)"},"wall":{"css":"repeating-linear-gradient(0deg,rgba(120,86,48,.05) 0 1px,transparent 1px 5px),repeating-linear-gradient(90deg,rgba(120,86,48,.04) 0 1px,transparent 1px 7px),radial-gradient(100% 70% at 20% 0%,rgba(255,246,225,.5),transparent 70%),linear-gradient(160deg,#eee5d3,#e6dbc4)","veil":0.2},"swatch":["#ece3d1","#e2d7c0","#9c5518"]},
        {"id":"tape","name":"复古磁带","group":"c","desc":"灰米印刷底，深靛字配洋红，八十年代感","mode":"light","palette":{"accent":"#c2185b","bg":"#dedcd5","card":"#ecebe4","sidebar":"#d2cfc7","text":"#232c4a","faint":"#6b6f7a","border":"rgba(35,44,74,0.12)"},"wall":{"css":"repeating-linear-gradient(45deg,rgba(35,44,74,.035) 0 1px,transparent 1px 4px),repeating-linear-gradient(-45deg,rgba(194,24,91,.022) 0 1px,transparent 1px 5px),radial-gradient(95% 75% at 50% 108%,rgba(35,44,74,.08),transparent 62%),linear-gradient(165deg,#dfddd6,#e7e3d9)","veil":0.18},"swatch":["#dedcd5","#d2cfc7","#c2185b"]},
        {"id":"xuanzhi","name":"宣纸墨","group":"c","desc":"米白宣纸底，墨字朱印，读长文如翻旧书","mode":"light","palette":{"accent":"#b23a2e","bg":"#f7f3ea","card":"#fdfaf3","sidebar":"#eee7d7","text":"#1f1c18","faint":"#6b6259","border":"rgba(58,46,32,0.12)"},"wall":{"css":"repeating-linear-gradient(0deg,rgba(122,104,74,.032) 0 1px,transparent 1px 4px),repeating-linear-gradient(90deg,rgba(122,104,74,.026) 0 1px,transparent 1px 5px),radial-gradient(120% 80% at 50% -10%,rgba(255,253,246,.6),transparent 65%),linear-gradient(165deg,#f8f4ea,#f2ecdf)","veil":0.16},"swatch":["#f7f3ea","#eee7d7","#b23a2e"]}
    ];
// >>> MGGA-SCHEMES-END

    function defaults() {
        return {
            v: 6,
            enabled: false,
            wp: { kind: 'preset', id: 'aurora', imageId: null, gallery: [], fit: 'cover', blur: 0, brightness: 100, contrast: 100, dim: null, scale: 1 },
            texture: { kind: 'none', opacity: 0.35 },
            glass: {
                on: true,
                alpha: 0.62,
                sidebarDelta: -0.06,
                alphaSidebar: null,
                alphaChat: null,
                alphaInput: null,
                alphaHeader: null,
                surfaceBlur: 0,
                controlBlur: true,
                readabilityGuard: false
            },
            accent: { hue: null },
            scheme: { id: null },
            text: { color: null, shadow: 0 },
            detail: { bubbleRadius: 14 },
            customCss: '',
            presets: [],
            ui: { fab: true, collapsed: false, advancedOpen: false, fabTop: null }
        };
    }

    function normalizeHexColor(v) {
        if (v === null || v === undefined) return null;
        var s = String(v).trim();
        if (!s) return null;
        if (/^#[0-9a-fA-F]{3}$/.test(s)) {
            return ('#' + s[1] + s[1] + s[2] + s[2] + s[3] + s[3]).toLowerCase();
        }
        if (/^#[0-9a-fA-F]{6}$/.test(s)) return s.toLowerCase();
        return null;
    }

    function colorLum(colorStr) {
        try {
            var s = String(colorStr || '').trim();
            var r, g, b;
            var hx = normalizeHexColor(s);
            if (hx) {
                r = parseInt(hx.slice(1, 3), 16) / 255;
                g = parseInt(hx.slice(3, 5), 16) / 255;
                b = parseInt(hx.slice(5, 7), 16) / 255;
            } else {
                var m = s.match(/rgba?\(\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})/i);
                if (!m) return 0.5;
                r = Number(m[1]) / 255;
                g = Number(m[2]) / 255;
                b = Number(m[3]) / 255;
            }
            var lin = function (c) { return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
            return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
        } catch (e) {
            return 0.5;
        }
    }

    function clone(o) { return JSON.parse(JSON.stringify(o)); }

    var state = defaults();
    function ensureAutoEnabled() {
        if (!state.enabled) state.enabled = true;
        return true;
    }
    function clampNum(v, lo, hi, fallback) {
        var n = Number(v);
        if (!isFinite(n)) return fallback;
        return Math.max(lo, Math.min(hi, n));
    }
    function parseNullableAlpha(v) {
        if (v === null || v === undefined || v === '') return null;
        var n = Number(v);
        if (!isFinite(n)) return null;
        return Math.max(0, Math.min(1, n));
    }
    var schemeVars = [];        // 方案写的变量（关玻璃时必须保留）
    var glassVars = [];         // 玻璃写的变量（关玻璃时清掉）
    var rawVars = {};           // 每个变量在当前主题下的原值
    var rawThemeSig = '';       // 原值对应的主题签名（body.className）
    var hostVarsPrev = {};
    var hostVarsSig = '';
    var hostVarsSnapped = false;
    var lastPaintedBgKey = '';
    var isApplying = false;
    var themeMO = null;

    // 签名只认宿主主题 token：排除 MGGA 自己加的 class（否则 toggle 时会自污染），
    // 并做排序消除 class 顺序影响。
    function hostThemeSig() {
        var cl = (document.body && document.body.className) || '';
        var toks = cl.split(/\s+/);
        var keep = [];
        for (var i = 0; i < toks.length; i++) {
            var t = toks[i];
            if (!t) continue;
            if (t.indexOf('mgga-') === 0) continue;
            if (!(/^theme-/.test(t) || t === 'dark' || t === 'light' || /^vscode-(dark|light)$/.test(t))) continue;
            keep.push(t);
        }
        keep.sort();
        return keep.join(' ');
    }

    var OFFICIAL_ONYX_BASELINE = {
        light: {
            '--background': '#FFFFFF',
            '--content': '#FFFFFF',
            '--foreground': '#0A0A0C',
            '--primary': '#2F75C3',
            '--primary-foreground': '#FFFFFF',
            '--shell': '#FAFAFA',
            '--sidebar': '#FAFAFA',
            '--sidebar-bg': '#FAFAFA',
            '--sidebar-secondary': 'rgb(10 10 12 / 0.075)',
            '--sidebar-muted': 'rgb(10 10 12 / 0.042)',
            '--secondary': 'rgb(10 10 12 / 0.06)',
            '--secondary-foreground': '#3F3F46',
            '--muted': 'rgb(10 10 12 / 0.038)',
            '--muted-foreground': '#71717A',
            '--placeholder': '#8E8E95',
            '--card': '#FFFFFF',
            '--card-border': 'rgb(10 10 12 / 0.07)',
            '--border': 'rgb(10 10 12 / 0.06)',
            '--popover': '#FFFFFF',
            '--glass': '#FFFFFF',
            '--glass-border': 'rgb(10 10 12 / 0.065)',
            '--glass-highlight': 'rgb(255 255 255 / 1)',
            '--scrim': 'rgb(10 10 12 / 0.28)',
            '--onyx-frame': '#F9F9F9',
            '--onyx-well': 'rgb(10 10 12 / 0.055)',
            '--onyx-raised': '#FFFFFF',
            '--onyx-selected': 'color-mix(in srgb, var(--foreground) 6.5%, var(--sidebar))',
            '--onyx-key': '#FFFFFF',
            '--code-foreground': 'color-mix(in oklab, var(--secondary-foreground) 65%, var(--primary))',
            '--home-glow': 'color-mix(in srgb, var(--primary) 10%, transparent)'
        },
        dark: {
            '--background': '#070708',
            '--content': '#070708',
            '--foreground': '#FFFFFF',
            '--primary': '#2F71E3',
            '--primary-foreground': '#FFFFFF',
            '--shell': '#111114',
            '--sidebar': '#111114',
            '--sidebar-bg': '#111114',
            '--sidebar-secondary': 'rgb(255 255 255 / 0.09)',
            '--sidebar-muted': 'rgb(255 255 255 / 0.048)',
            '--secondary': 'rgb(255 255 255 / 0.075)',
            '--secondary-foreground': '#BCBDC6',
            '--muted': 'rgb(255 255 255 / 0.042)',
            '--muted-foreground': '#87888F',
            '--placeholder': '#636470',
            '--card': '#131317',
            '--card-border': 'rgb(255 255 255 / 0.08)',
            '--border': 'rgb(255 255 255 / 0.06)',
            '--popover': '#131317',
            '--glass': '#131317',
            '--glass-border': 'rgb(255 255 255 / 0.085)',
            '--glass-highlight': 'rgb(255 255 255 / 0.085)',
            '--scrim': 'rgb(0 0 0 / 0.64)',
            '--onyx-frame': '#0D0D11',
            '--onyx-well': '#111115',
            '--onyx-raised': '#15151A',
            '--onyx-selected': '#1F1F24',
            '--onyx-key': '#24252A',
            '--code-foreground': 'color-mix(in oklab, var(--secondary-foreground) 65%, var(--primary))',
            '--home-glow': 'color-mix(in srgb, var(--primary) 11%, transparent)'
        }
    };

    var DARK_ROOT_FALLBACKS = {
        '#101010': 1, '#151515': 1, '#191919': 1, '#1b1b1b': 1, '#222222': 1, '#272727': 1,
        '#484848': 1, '#6e6e6e': 1, '#9d9d9d': 1, '#cccccc': 1,
        'rgb(16, 16, 16)': 1, 'rgb(21, 21, 21)': 1, 'rgb(25, 25, 25)': 1,
        'rgb(34, 34, 34)': 1, 'rgb(39, 39, 39)': 1, 'rgb(110, 110, 110)': 1,
        'rgb(157, 157, 157)': 1, 'rgb(204, 204, 204)': 1
    };

    function isDarkRootFallbackVal(v) {
        var s = String(v || '').trim().toLowerCase();
        return !!(s && DARK_ROOT_FALLBACKS[s]);
    }

    function resolveOfficialHostBaseline(darkUI) {
        var base = darkUI ? OFFICIAL_ONYX_BASELINE.dark : OFFICIAL_ONYX_BASELINE.light;
        var out = {};
        for (var k in base) {
            if (Object.prototype.hasOwnProperty.call(base, k)) out[k] = base[k];
        }
        if (!darkUI) {
            try {
                var hde = document.documentElement;
                var ph = hde ? (hde.style.getPropertyValue('--placeholder') || '').trim() : '';
                var m = ph.match(/^color-mix\(\s*in\s+srgb\s*,\s*(#[0-9a-fA-F]{3,8})\s+\d+%\s*,\s*(#[0-9a-fA-F]{3,8})\s*\)$/i);
                if (m) {
                    var fg = m[1];
                    var bg = m[2];
                    var mixCard = 'color-mix(in srgb, ' + bg + ' 30%, #ffffff)';
                    var mixSide = 'color-mix(in srgb, #0a0a0c 2%, ' + bg + ')';
                    var mixFrame = 'color-mix(in srgb, #0a0a0c 2.4%, ' + bg + ')';
                    out['--background'] = bg;
                    out['--content'] = bg;
                    out['--foreground'] = fg;
                    out['--shell'] = mixSide;
                    out['--sidebar'] = mixSide;
                    out['--sidebar-bg'] = mixSide;
                    out['--card'] = mixCard;
                    out['--popover'] = mixCard;
                    out['--glass'] = mixCard;
                    out['--secondary-foreground'] = 'color-mix(in srgb, ' + fg + ' 78%, ' + bg + ')';
                    out['--muted-foreground'] = 'color-mix(in srgb, ' + fg + ' 57%, ' + bg + ')';
                    out['--placeholder'] = ph;
                    out['--onyx-frame'] = mixFrame;
                    out['--onyx-raised'] = mixCard;
                    out['--onyx-key'] = mixCard;
                }
            } catch (eSeed) { void eSeed; }
        }
        return out;
    }

    function readHostVar(cs, name, darkUI) {
        var v = '';
        try { v = (cs && cs.getPropertyValue ? (cs.getPropertyValue(name) || '') : '').trim(); } catch (e) { void e; }
        if (v && !isPollutedVarVal(v) && (darkUI || !isDarkRootFallbackVal(v))) {
            return v;
        }
        var baseline = resolveOfficialHostBaseline(darkUI);
        return (baseline && baseline[name]) ? baseline[name] : '';
    }

    function healHostRootVars(force) {
        try {
            var hde = document.documentElement;
            if (!hde || isDarkTheme()) return false;
            var isLight = !!(document.body && document.body.classList && document.body.classList.contains('theme-light'));
            if (!isLight && !force) return false;
            var cs = getComputedStyle(hde);
            var coreKeys = ['--background', '--foreground', '--card', '--border', '--muted-foreground'];
            var needsHeal = !!force;
            if (!needsHeal) {
                for (var ci = 0; ci < coreKeys.length; ci++) {
                    var cv = (cs.getPropertyValue(coreKeys[ci]) || '').trim();
                    if (!cv || isPollutedVarVal(cv) || isDarkRootFallbackVal(cv)) {
                        needsHeal = true;
                        break;
                    }
                }
            }
            if (!needsHeal) return false;
            var baseline = resolveOfficialHostBaseline(false);
            var healed = false;
            for (var bk in baseline) {
                if (!Object.prototype.hasOwnProperty.call(baseline, bk)) continue;
                var curInline = (hde.style.getPropertyValue(bk) || '').trim();
                var curComp = (cs.getPropertyValue(bk) || '').trim();
                if (!curInline || isPollutedVarVal(curInline) || isDarkRootFallbackVal(curInline) ||
                    !curComp || isPollutedVarVal(curComp) || isDarkRootFallbackVal(curComp)) {
                    hde.style.setProperty(bk, baseline[bk]);
                    healed = true;
                }
            }
            return healed;
        } catch (eHeal) { void eHeal; return false; }
    }

    function isPollutedVarVal(v) {
        var s = String(v || '');
        return (/color-mix\([\s\S]*,\s*transparent\s*\)/i.test(s) || /hsl\(from /i.test(s));
    }

    function isCorruptedHostDataset(vars, sigNow) {
        if (!vars || typeof vars !== 'object') return true;
        var isLightSig = String(sigNow || '').indexOf('theme-light') > -1;
        var coreKeys = ['--background', '--foreground', '--card'];
        var emptyCount = 0;
        for (var i = 0; i < coreKeys.length; i++) {
            var rec = vars[coreKeys[i]];
            var hv = (rec && rec.h && rec.h.v) ? String(rec.h.v).trim() : '';
            if (!hv) emptyCount++;
            else if (isPollutedVarVal(hv) || (isLightSig && isDarkRootFallbackVal(hv))) return true;
        }
        return emptyCount === coreKeys.length;
    }

    function readCleanHostDataset(sigNow) {
        try {
            var hde = document.documentElement;
            if (!hde) return null;
            var raw = (hde.dataset && hde.dataset.mggaCleanHostVars) || hde.getAttribute('data-mgga-clean-host-vars') || '';
            if (!raw) return null;
            var parsed = JSON.parse(raw);
            if (!parsed || parsed.sig !== sigNow || !parsed.vars || typeof parsed.vars !== 'object') {
                clearCleanHostDataset();
                return null;
            }
            if (isCorruptedHostDataset(parsed.vars, sigNow)) {
                clearCleanHostDataset();
                return null;
            }
            return parsed.vars;
        } catch (e) { void e; clearCleanHostDataset(); return null; }
    }

    function writeCleanHostDataset(sigNow, vars) {
        try {
            var hde = document.documentElement;
            if (!hde) return;
            var raw = JSON.stringify({ sig: sigNow, vars: vars });
            if (hde.dataset) hde.dataset.mggaCleanHostVars = raw;
            else hde.setAttribute('data-mgga-clean-host-vars', raw);
        } catch (e) { void e; }
    }

    function clearCleanHostDataset() {
        try {
            var hde = document.documentElement;
            if (!hde) return;
            if (hde.dataset) delete hde.dataset.mggaCleanHostVars;
            else hde.removeAttribute('data-mgga-clean-host-vars');
        } catch (e) { void e; }
    }

    // 纯净宿主原值快照：优先复用共享在 documentElement.dataset.mggaCleanHostVars 的跨世界洁净快照，
    // 若无或宿主已换主题，则剥离残余 --mgga-bg-prev 并拒收含 color-mix(/hsl(from 的自污染值。
    function snapHostVars() {
        if (hostVarsSnapped) return;
        var hde = document.documentElement, hbd = document.body;
        if (!hde) return;
        hostVarsSig = hostThemeSig();
        var cached = readCleanHostDataset(hostVarsSig);
        if (cached) {
            var upgraded = false;
            for (var ck in cached) {
                if (!Object.prototype.hasOwnProperty.call(cached, ck)) continue;
                var rec = cached[ck];
                if (rec && rec.h && !rec.h.v) {
                    var curHv = hde.style.getPropertyValue(ck);
                    if (curHv && !isPollutedVarVal(curHv) && (isDarkTheme() || !isDarkRootFallbackVal(curHv))) {
                        rec.h.v = curHv;
                        rec.h.p = hde.style.getPropertyPriority(ck);
                        upgraded = true;
                    }
                }
            }
            if (upgraded) writeCleanHostDataset(hostVarsSig, cached);
            hostVarsPrev = cached;
            hostVarsSnapped = true;
            return;
        }
        healHostRootVars(false);
        var darkNow = isDarkTheme();
        var names = managedVarNames().slice();
        for (var i = 0; i < SURFACE_VARS.length; i++) {
            if (names.indexOf(SURFACE_VARS[i]) === -1) names.push(SURFACE_VARS[i]);
        }
        hostVarsPrev = {};
        for (var j = 0; j < names.length; j++) {
            var hk = names[j];
            var hv = hde ? hde.style.getPropertyValue(hk) : '';
            var hp = hde ? hde.style.getPropertyPriority(hk) : '';
            var bv = hbd ? hbd.style.getPropertyValue(hk) : '';
            var bp = hbd ? hbd.style.getPropertyPriority(hk) : '';
            var badH = isPollutedVarVal(hv) || (!darkNow && isDarkRootFallbackVal(hv));
            var badB = isPollutedVarVal(bv) || (!darkNow && isDarkRootFallbackVal(bv));
            hostVarsPrev[hk] = {
                h: hde ? { v: badH ? '' : hv, p: badH ? '' : hp } : null,
                b: hbd ? { v: badB ? '' : bv, p: badB ? '' : bp } : null
            };
        }
        writeCleanHostDataset(hostVarsSig, hostVarsPrev);
        hostVarsSnapped = true;
    }

    var panelEl = null;
    var layerEl = null;
    var texLayerEl = null;
    var MAX_GALLERY = 12;
    var imgCache = Object.create(null);    // id -> dataURL 内存缓存，支持多张本地壁纸快速切换
    var wpLoadingKeys = Object.create(null); // 防重：正在异步读取的壁纸键名集合

    // 写变量的宿主：body 是主战场（官方主题把 --background 等定义在 body.theme-* 上），
    // 但 React portal 若挂在 html 下就读不到 body 上的覆盖，所以两层都写。
    function varHosts() {
        var out = [];
        if (document.documentElement) out.push(document.documentElement);
        if (document.body && document.body !== document.documentElement) out.push(document.body);
        return out;
    }
    function setVarWide(name, val) {
        var hs = varHosts();
        for (var i = 0; i < hs.length; i++) {
            try { hs[i].style.setProperty(name, val, 'important'); } catch (e) { void e; }
        }
    }
    function removeVarWide(name) {
        var hs = varHosts();
        for (var i = 0; i < hs.length; i++) {
            try { hs[i].style.removeProperty(name); } catch (e) { void e; }
        }
    }
    function clearVarList(list) {
        for (var i = 0; i < list.length; i++) removeVarWide(list[i]);
    }
    function markVar(list, name) {
        if (list.indexOf(name) === -1) list.push(name);
    }
    // 把「可能是 transparent / 空」的颜色过滤掉，拿不到真色就返回 null
    function pickColor(v) {
        var s = String(v || '').trim();
        if (!s) return null;
        if (/^(transparent|none|initial|inherit|unset|currentcolor)$/i.test(s)) return null;
        if (/^rgba?\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0\s*\)$/i.test(s)) return null;
        return s;
    }

    // ---------- 跨端口磁盘桥接（preload __MGGA_FS_BRIDGE + 跨世界 CustomEvent 透传）----------
    var _bridgeReqSeq = 0;
    var _hasCrossBridge = null;
    function bridgeCallSync(cmd, payload) {
        try {
            if (W.__MGGA_FS_BRIDGE) {
                _hasCrossBridge = true;
                if (cmd === 'loadAppearanceSync' && typeof W.__MGGA_FS_BRIDGE.loadAppearanceSync === 'function') {
                    return { ok: true, value: W.__MGGA_FS_BRIDGE.loadAppearanceSync() };
                }
            }
        } catch (e1) { void e1; }
        var reqId = 'sync-' + (++_bridgeReqSeq) + '-' + Date.now();
        var got = { handled: false, ok: false, value: null };
        var onReply = function (ev) {
            try {
                var d = ev && ev.detail;
                var msg = typeof d === 'string' ? JSON.parse(d) : d;
                if (!msg || msg.reqId !== reqId) return;
                got.handled = true;
                got.ok = !!msg.ok;
                got.value = msg.result !== undefined ? msg.result : null;
            } catch (e2) { void e2; }
        };
        try {
            if (typeof document.addEventListener === 'function') {
                document.addEventListener('mgga:bridge-reply', onReply);
                dispatchEventSafe('mgga:bridge-call', JSON.stringify({ reqId: reqId, cmd: cmd, payload: payload }));
                document.removeEventListener('mgga:bridge-reply', onReply);
            }
        } catch (e3) {
            try { document.removeEventListener('mgga:bridge-reply', onReply); } catch (e4) { void e4; }
        }
        _hasCrossBridge = got.handled;
        return got.handled ? { ok: got.ok, value: got.value } : null;
    }

    function bridgeCallAsync(cmd, payload) {
        try {
            if (W.__MGGA_FS_BRIDGE) {
                _hasCrossBridge = true;
                if (cmd === 'saveAppearance' && typeof W.__MGGA_FS_BRIDGE.saveAppearance === 'function') {
                    return Promise.resolve(W.__MGGA_FS_BRIDGE.saveAppearance(payload));
                }
                if (cmd === 'wallpaperOp' && typeof W.__MGGA_FS_BRIDGE.wallpaperOp === 'function') {
                    return Promise.resolve(W.__MGGA_FS_BRIDGE.wallpaperOp(payload));
                }
            }
        } catch (e1) {
            return Promise.reject(e1);
        }
        if (_hasCrossBridge === false || typeof document.addEventListener !== 'function') {
            return Promise.reject(new Error('bridge unavailable'));
        }
        return new Promise(function (res, rej) {
            var reqId = 'async-' + (++_bridgeReqSeq) + '-' + Date.now();
            var settled = false;
            var timer = setTimeout(function () {
                if (settled) return;
                settled = true;
                try { document.removeEventListener('mgga:bridge-reply', onReply); } catch (e0) { void e0; }
                rej(new Error('bridge timeout'));
            }, 1500);
            var onReply = function (ev) {
                if (settled) return;
                try {
                    var d = ev && ev.detail;
                    var msg = typeof d === 'string' ? JSON.parse(d) : d;
                    if (!msg || msg.reqId !== reqId) return;
                    settled = true;
                    clearTimeout(timer);
                    try { document.removeEventListener('mgga:bridge-reply', onReply); } catch (e0) { void e0; }
                    if (msg.ok) res(msg.result);
                    else rej(new Error(msg.error || 'bridge error'));
                } catch (e2) { void e2; }
            };
            try {
                document.addEventListener('mgga:bridge-reply', onReply);
                dispatchEventSafe('mgga:bridge-call', JSON.stringify({ reqId: reqId, cmd: cmd, payload: payload }));
            } catch (e3) {
                if (!settled) {
                    settled = true;
                    clearTimeout(timer);
                    try { document.removeEventListener('mgga:bridge-reply', onReply); } catch (e0) { void e0; }
                    rej(e3);
                }
            }
        });
    }

    // ---------- 配置读写 ----------
    function sanitizePresets(arr) {
        if (!Array.isArray(arr)) return [];
        var out = [];
        for (var i = 0; i < arr.length && out.length < 32; i++) {
            var it = arr[i];
            if (!it || typeof it !== 'object' || !it.id || !it.name || !it.config || typeof it.config !== 'object') continue;
            out.push({
                id: String(it.id).slice(0, 48),
                name: String(it.name).slice(0, 40),
                createdAt: Number(it.createdAt) || Date.now(),
                config: it.config
            });
        }
        return out;
    }

    function validTextureKind(k) {
        for (var i = 0; i < TEXTURES.length; i++) if (TEXTURES[i].id === k) return k;
        return 'none';
    }

    function sanitizeGallery(arr) {
        if (!Array.isArray(arr)) return [];
        var out = [];
        var seen = Object.create(null);
        for (var i = 0; i < arr.length && out.length < MAX_GALLERY; i++) {
            var it = arr[i];
            if (!it || typeof it !== 'object') continue;
            var id = typeof it.id === 'string' ? it.id.trim() : '';
            if (!id || !/^[a-zA-Z0-9_-]{1,64}$/.test(id) || seen[id]) continue;
            seen[id] = 1;
            var rawLuma = it.luma;
            var luma = (typeof rawLuma === 'number' && isFinite(rawLuma))
                ? Math.max(0, Math.min(1, rawLuma))
                : null;
            out.push({
                id: id,
                label: (typeof it.label === 'string' && it.label.trim())
                    ? it.label.trim().slice(0, 32)
                    : ('我的图片 ' + (out.length + 1)),
                luma: luma,
                addedAt: Number(it.addedAt) || Date.now()
            });
        }
        return out;
    }

    function activeImgId() {
        return (state.wp && state.wp.imageId) || 'current';
    }

    function activeImgData() {
        var id = activeImgId();
        return (id && imgCache[id]) ? imgCache[id] : null;
    }

    function findGalleryItem(id) {
        var list = (state.wp && Array.isArray(state.wp.gallery)) ? state.wp.gallery : [];
        for (var i = 0; i < list.length; i++) {
            if (list[i] && list[i].id === id) return list[i];
        }
        return null;
    }

    function upsertGalleryItem(id, opts) {
        if (!id || !/^[a-zA-Z0-9_-]{1,64}$/.test(id)) return null;
        if (!state.wp) state.wp = defaults().wp;
        if (!Array.isArray(state.wp.gallery)) state.wp.gallery = [];
        var hit = findGalleryItem(id);
        if (hit) {
            if (opts && typeof opts.label === 'string' && opts.label.trim()) hit.label = opts.label.trim().slice(0, 32);
            if (opts && typeof opts.luma === 'number' && isFinite(opts.luma)) hit.luma = Math.max(0, Math.min(1, opts.luma));
            return hit;
        }
        var idx = state.wp.gallery.length + 1;
        var item = {
            id: id,
            label: (opts && typeof opts.label === 'string' && opts.label.trim())
                ? opts.label.trim().slice(0, 32)
                : ('我的图片 ' + idx),
            luma: (opts && typeof opts.luma === 'number' && isFinite(opts.luma))
                ? Math.max(0, Math.min(1, opts.luma))
                : null,
            addedAt: (opts && Number(opts.addedAt)) || Date.now()
        };
        state.wp.gallery.push(item);
        if (state.wp.gallery.length > MAX_GALLERY) {
            var removed = null;
            for (var r = 0; r < state.wp.gallery.length; r++) {
                var cand = state.wp.gallery[r];
                if (cand && cand.id !== state.wp.imageId && cand.id !== 'current') {
                    removed = state.wp.gallery.splice(r, 1)[0];
                    break;
                }
            }
            if (!removed) removed = state.wp.gallery.shift();
            if (removed && removed.id && removed.id !== 'current') {
                delete imgCache[removed.id];
                delete wpLoadingKeys[removed.id];
                wpDel(removed.id);
            }
        }
        return item;
    }

    function parseStateObj(o) {
        if (!o || typeof o !== 'object' || Array.isArray(o)) return null;
        var d = defaults();
        var oldVer = Number(o.v) || 0;
        var wp = Object.assign(d.wp, o.wp || {});
        wp.gallery = sanitizeGallery(o.wp && o.wp.gallery);
        wp.brightness = Math.round(clampNum(wp.brightness, 30, 200, 100));
        wp.contrast = Math.round(clampNum(wp.contrast, 50, 200, 100));
        if (oldVer < 2 && (!wp.dim || wp.dim === 0)) wp.dim = null;
        var rawTex = (o.texture && typeof o.texture === 'object') ? o.texture : null;
        var texture = {
            kind: validTextureKind(rawTex ? rawTex.kind : 'none'),
            opacity: clampNum(rawTex ? rawTex.opacity : 0.35, 0, 1, 0.35)
        };
        if (wp.kind === 'preset' && (wp.id === 'paper' || wp.id === 'grid')) {
            if (!rawTex) texture.kind = wp.id;
            wp.id = 'aurora';
        }
        var rawGlass = o.glass || {};
        var glass = Object.assign(d.glass, rawGlass);
        if (oldVer < 3 && Number(glass.alpha) === 0.78) glass.alpha = 0.62;
        glass.alpha = clampNum(glass.alpha, 0, 1, 0.62);
        glass.alphaSidebar = parseNullableAlpha(glass.alphaSidebar);
        glass.alphaChat = parseNullableAlpha(glass.alphaChat);
        glass.alphaInput = parseNullableAlpha(glass.alphaInput);
        glass.alphaHeader = parseNullableAlpha(glass.alphaHeader);
        glass.surfaceBlur = Math.round(clampNum((rawGlass && rawGlass.surfaceBlur !== undefined) ? rawGlass.surfaceBlur : 0, 0, 20, 0));
        glass.controlBlur = (typeof rawGlass.controlBlur === 'boolean') ? rawGlass.controlBlur : true;
        glass.readabilityGuard = (oldVer > 0 && oldVer < 5)
            ? false
            : ((typeof rawGlass.readabilityGuard === 'boolean') ? rawGlass.readabilityGuard : false);
        var rawText = (o.text && typeof o.text === 'object') ? o.text : null;
        var parsedShadow = clampNum((rawText && rawText.shadow !== undefined) ? rawText.shadow : 0, 0, 1, 0);
        if (oldVer > 0 && oldVer < 6 && (!rawText || rawText.shadow === undefined || Math.abs(parsedShadow - 0.45) < 0.001)) {
            parsedShadow = 0;
        }
        var textCfg = {
            color: normalizeHexColor(rawText ? rawText.color : null),
            shadow: parsedShadow
        };
        var detail = Object.assign(d.detail, o.detail || {});
        detail.bubbleRadius = Math.round(clampNum(detail.bubbleRadius, 6, 24, 14));
        var ui = Object.assign(d.ui, o.ui || {});
        ui.advancedOpen = !!(o.ui && o.ui.advancedOpen);
        var out = {
            v: 6,
            enabled: !!o.enabled,
            wp: wp,
            texture: texture,
            glass: glass,
            accent: Object.assign(d.accent, o.accent || {}),
            scheme: { id: null },
            text: textCfg,
            detail: detail,
            customCss: typeof o.customCss === 'string' ? o.customCss : '',
            presets: sanitizePresets(o.presets),
            ui: ui
        };
        if (out.wp.kind === 'scheme') out.wp.kind = 'none';
        return out;
    }

    function load() {
        try {
            var diskRes = bridgeCallSync('loadAppearanceSync');
            var raw = (diskRes && diskRes.ok && typeof diskRes.value === 'string' && diskRes.value.trim())
                ? diskRes.value
                : null;
            var lsRaw = null;
            try { lsRaw = localStorage.getItem(LS_KEY); } catch (eLs) { void eLs; }
            var migratedFromLs = false;
            if (!raw && lsRaw) {
                raw = lsRaw;
                if (diskRes && diskRes.ok) migratedFromLs = true;
            }
            if (!raw) return;
            var parsed = parseStateObj(JSON.parse(raw));
            if (!parsed) return;
            state = parsed;
            if (migratedFromLs) {
                try { bridgeCallAsync('saveAppearance', JSON.stringify(state)).catch(function () {}); } catch (eM) { void eM; }
            }
        } catch (e) { void e; }
    }

    function save() {
        var json = '';
        try { json = JSON.stringify(state); } catch (e0) { return; }
        try { localStorage.setItem(LS_KEY, json); } catch (e1) { void e1; }
        try { bridgeCallAsync('saveAppearance', json).catch(function () {}); } catch (e2) { void e2; }
    }

    // ---------- 图片壁纸存储（磁盘桥接优先，降级 IndexedDB）----------
    function idb() {
        return new Promise(function (res, rej) {
            var r = indexedDB.open(DB_NAME, 1);
            r.onupgradeneeded = function () {
                var db = r.result;
                if (!db.objectStoreNames.contains('img')) db.createObjectStore('img');
            };
            r.onsuccess = function () { res(r.result); };
            r.onerror = function () { rej(r.error); };
        });
    }
    function idbSet(key, val) {
        return idb().then(function (db) {
            return new Promise(function (res, rej) {
                var tx = db.transaction('img', 'readwrite');
                tx.objectStore('img').put(val, key);
                tx.oncomplete = function () { res(true); };
                tx.onerror = function () { rej(tx.error); };
            });
        });
    }
    function idbGet(key) {
        return idb().then(function (db) {
            return new Promise(function (res, rej) {
                var tx = db.transaction('img', 'readonly');
                var rq = tx.objectStore('img').get(key);
                rq.onsuccess = function () { res(rq.result || null); };
                rq.onerror = function () { rej(rq.error); };
            });
        });
    }
    function idbDel(key) {
        return idb().then(function (db) {
            return new Promise(function (res, rej) {
                var tx = db.transaction('img', 'readwrite');
                var st = tx.objectStore('img');
                if (typeof st.delete === 'function') st.delete(key);
                else if (typeof st.put === 'function') st.put(null, key);
                tx.oncomplete = function () { res(true); };
                tx.onerror = function () { rej(tx.error); };
            });
        });
    }
    function wpSet(key, val) {
        return bridgeCallAsync('wallpaperOp', { op: 'set', id: key, dataUrl: val }).then(function (r) {
            if (r && r.ok) return true;
            return idbSet(key, val);
        }).catch(function () {
            return idbSet(key, val);
        });
    }
    function wpGet(key) {
        return bridgeCallAsync('wallpaperOp', { op: 'get', id: key }).then(function (data) {
            if (typeof data === 'string' && data) return data;
            return idbGet(key).then(function (idbData) {
                if (idbData) {
                    bridgeCallAsync('wallpaperOp', { op: 'set', id: key, dataUrl: idbData }).catch(function () {});
                }
                return idbData || null;
            });
        }).catch(function () {
            return idbGet(key);
        });
    }
    function wpDel(key) {
        var p1 = bridgeCallAsync('wallpaperOp', { op: 'del', id: key }).catch(function () { return false; });
        var p2 = idbDel(key).catch(function () { return false; });
        return Promise.all([p1, p2]);
    }
    var imgLumaCache = {};
    function imgCacheKey(dataUrl) {
        var s = String(dataUrl || '');
        if (!s) return '';
        return s.length + '|' + s.slice(0, 64);
    }
    function sampleImageLuma(dataUrl, cb) {
        var key = imgCacheKey(dataUrl);
        if (!key) { if (cb) cb(null); return; }
        if (typeof imgLumaCache[key] === 'number' && isFinite(imgLumaCache[key])) {
            if (cb) cb(imgLumaCache[key]);
            return;
        }
        if (typeof Image !== 'function' || typeof document === 'undefined' || typeof document.createElement !== 'function') {
            if (cb) cb(null);
            return;
        }
        try {
            var probe = new Image();
            probe.onload = function () {
                try {
                    var cv = document.createElement('canvas');
                    if (!cv || typeof cv.getContext !== 'function') { if (cb) cb(null); return; }
                    cv.width = 16; cv.height = 16;
                    var ctx = cv.getContext('2d');
                    if (!ctx || typeof ctx.drawImage !== 'function' || typeof ctx.getImageData !== 'function') {
                        if (cb) cb(null);
                        return;
                    }
                    ctx.drawImage(probe, 0, 0, 16, 16);
                    var imgData = ctx.getImageData(0, 0, 16, 16);
                    var sd = imgData && imgData.data;
                    if (!sd || !sd.length) { if (cb) cb(null); return; }
                    var sum = 0, n = 0;
                    for (var li = 0; li < sd.length; li += 4) {
                        sum += (0.299 * sd[li] + 0.587 * sd[li + 1] + 0.114 * sd[li + 2]) / 255;
                        n++;
                    }
                    var luma = n ? Math.max(0, Math.min(1, sum / n)) : 0.42;
                    imgLumaCache[key] = luma;
                    if (cb) cb(luma);
                } catch (eInner) {
                    void eInner;
                    if (cb) cb(null);
                }
            };
            probe.onerror = function () { if (cb) cb(null); };
            probe.src = dataUrl;
        } catch (eOuter) {
            void eOuter;
            if (cb) cb(null);
        }
    }

    function ensureWpImageLoaded(key) {
        var targetKey = key || activeImgId();
        if (!targetKey) return;
        var existingData = imgCache[targetKey];
        if (existingData) {
            if ((!state.wp.gallery || state.wp.gallery.length === 0) && targetKey === 'current') {
                upsertGalleryItem('current', {
                    label: '我的图片 1',
                    luma: (typeof state.wp.imageLuma === 'number' ? state.wp.imageLuma : (typeof state.wp.lum === 'number' ? state.wp.lum : null))
                });
                save();
                if (panelEl) refreshSwatches();
            }
            if (state.wp && state.wp.kind === 'image' && activeImgId() === targetKey && (state.wp.imageLuma === undefined || state.wp.imageLuma === null)) {
                var cached = imgLumaCache[imgCacheKey(existingData)];
                if (typeof cached === 'number' && isFinite(cached)) {
                    state.wp.imageLuma = cached;
                    var gHit = findGalleryItem(targetKey);
                    if (gHit && gHit.luma === null) gHit.luma = cached;
                } else {
                    sampleImageLuma(existingData, function (luma) {
                        if (disposed || typeof luma !== 'number') return;
                        var gIt = findGalleryItem(targetKey);
                        if (gIt) gIt.luma = luma;
                        if (state.wp && activeImgId() === targetKey) { state.wp.imageLuma = luma; state.wp.lum = luma; }
                        if (state.enabled && state.wp && state.wp.kind === 'image' && activeImgId() === targetKey) {
                            try { applyGlass(); applyTextAndShadow(); } catch (e) { void e; }
                        }
                    });
                }
            }
            return;
        }
        if (wpLoadingKeys[targetKey]) return;
        wpLoadingKeys[targetKey] = true;
        wpGet(targetKey).then(function (data) {
            delete wpLoadingKeys[targetKey];
            if (disposed || !data) return;
            imgCache[targetKey] = data;
            var needSave = false;
            if ((!state.wp.gallery || state.wp.gallery.length === 0) && (targetKey === 'current' || state.wp.imageId === targetKey)) {
                upsertGalleryItem(targetKey, {
                    label: targetKey === 'current' ? '我的图片 1' : undefined,
                    luma: (typeof state.wp.imageLuma === 'number' ? state.wp.imageLuma : (typeof state.wp.lum === 'number' ? state.wp.lum : null))
                });
                needSave = true;
            }
            if (needSave) save();
            if (state.enabled && state.wp && state.wp.kind === 'image' && activeImgId() === targetKey) {
                lastPaintedBgKey = '';
                apply();
            }
            if (panelEl) refreshSwatches();
            sampleImageLuma(data, function (luma) {
                if (disposed || typeof luma !== 'number') return;
                var gItem = findGalleryItem(targetKey);
                if (gItem) gItem.luma = luma;
                if (state.wp && activeImgId() === targetKey) { state.wp.imageLuma = luma; state.wp.lum = luma; }
                if (state.enabled && state.wp && state.wp.kind === 'image' && activeImgId() === targetKey) {
                    try { applyGlass(); applyTextAndShadow(); } catch (e) { void e; }
                }
                if (panelEl) refreshSwatches();
            });
        }).catch(function () {
            delete wpLoadingKeys[targetKey];
        });
    }

    function ensureAllGalleryLoaded() {
        var list = (state.wp && Array.isArray(state.wp.gallery)) ? state.wp.gallery : [];
        if (list.length === 0) {
            var k = (state.wp && state.wp.kind === 'image' && state.wp.imageId) ? state.wp.imageId : 'current';
            ensureWpImageLoaded(k);
            if (k !== 'current') ensureWpImageLoaded('current');
            return;
        }
        for (var i = 0; i < list.length; i++) {
            if (list[i] && list[i].id && !imgCache[list[i].id]) {
                ensureWpImageLoaded(list[i].id);
            }
        }
    }

    // ---------- 方案（配色包）----------
    function schemeById(id) {
        if (!id) return null;
        for (var i = 0; i < SCHEMES.length; i++) if (SCHEMES[i].id === id) return SCHEMES[i];
        return null;
    }

    function currentScheme() { return null; }

    // 按 accent 相对亮度选前景色：浅 accent 配深字、深 accent 配白字，避免「accent 底 + 白字」不可读。
    function accentFg(hex) {
        try {
            var h = String(hex || '').replace('#', '');
            if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
            if (h.length < 6) return '#0b0812';
            var r = parseInt(h.slice(0, 2), 16) / 255,
                g = parseInt(h.slice(2, 4), 16) / 255,
                b = parseInt(h.slice(4, 6), 16) / 255;
            function lin(c) { return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
            var L = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
            // 两边对比度取大，不用魔数：白字 1.05/(L+0.05)、深字 (L+0.05)/(0.0029+0.05)。
            // 深字是 #0b0812（L≈0.0029），不是纯黑——所以「白/黑等对比度点 0.1791」并不适用：
            // 0.1791 会把 graphite #2f6feb（L=0.1797）判给深字（4.34:1，低于 AA），
            // 而白字反而是 4.57:1。取大后 9 套最差 4.57:1。
            var cWhite = 1.05 / (L + 0.05);
            var cDark = (L + 0.05) / 0.0529;
            return cDark >= cWhite ? '#0b0812' : '#ffffff';
        } catch (e) { return '#0b0812'; }
    }

    // 已移除配色方案覆盖，仅跟随系统/宿主浅色或深色模式；保留空实现以同步 data-mgga-dark
    function applyScheme() {
        if (state && state.scheme) state.scheme.id = null;
        try { document.body.removeAttribute('data-mgga-scheme'); } catch (e) { void e; }
        try {
            W.__MGGA_NATIVE_RESET = false;
            var deS = document.documentElement;
            deS.removeAttribute('data-mgga-scheme-mode');
            deS.setAttribute('data-mgga-dark', isDarkTheme() ? '1' : '0');
        } catch (e) { void e; }
        return null;
    }

    // ---------- 壁纸层 ----------
    function ensureLayer() {
        if (layerEl && layerEl.isConnected) return layerEl;
        var old = document.getElementById(LAYER_ID);
        if (old) old.remove();
        var node = document.createElement('div');
        node.id = LAYER_ID;
        node.setAttribute('aria-hidden', 'true');
        var inner = document.createElement('div');
        inner.className = 'mgga-wp-img';
        var veil = document.createElement('div');
        veil.className = 'mgga-wp-veil';
        node.appendChild(inner);
        node.appendChild(veil);
        (document.body || document.documentElement).appendChild(node);
        layerEl = node;
        return node;
    }

    function removeLayer() {
        var node = document.getElementById(LAYER_ID);
        if (node) node.remove();
        layerEl = null;
        lastPaintedBgKey = '';
    }

    // ---------- 独立质感滤镜层（叠加在壁纸之上、UI 之下）----------
    function textureName(id) {
        for (var i = 0; i < TEXTURES.length; i++) if (TEXTURES[i].id === id) return TEXTURES[i].name;
        return '无滤镜';
    }

    function ensureTextureLayer() {
        if (texLayerEl && texLayerEl.isConnected) return texLayerEl;
        var old = document.getElementById(TEXTURE_LAYER_ID);
        if (old) old.remove();
        var node = document.createElement('div');
        node.id = TEXTURE_LAYER_ID;
        node.setAttribute('aria-hidden', 'true');
        (document.body || document.documentElement).appendChild(node);
        texLayerEl = node;
        return node;
    }

    function removeTextureLayer() {
        var node = document.getElementById(TEXTURE_LAYER_ID);
        if (node) node.remove();
        texLayerEl = null;
    }

    function texturePattern(kind, darkUI) {
        if (kind === 'dots') {
            var dotCol = darkUI ? 'rgba(255,255,255,0.42)' : 'rgba(24,28,38,0.34)';
            return {
                bgImage: 'radial-gradient(circle at 1px 1px, ' + dotCol + ' 1px, transparent 0)',
                bgSize: '14px 14px',
                bgRepeat: 'repeat',
                backdrop: 'none'
            };
        }
        if (kind === 'paper') {
            return {
                bgImage: darkUI ? PAPER_SVG_DARK : PAPER_SVG_LIGHT,
                bgSize: '220px 220px',
                bgRepeat: 'repeat',
                backdrop: 'none'
            };
        }
        if (kind === 'grid') {
            var lineCol = darkUI ? 'rgba(226,232,240,0.28)' : 'rgba(30,41,59,0.24)';
            return {
                bgImage: 'linear-gradient(to right, ' + lineCol + ' 1px, transparent 1px), linear-gradient(to bottom, ' + lineCol + ' 1px, transparent 1px)',
                bgSize: '20px 20px',
                bgRepeat: 'repeat',
                backdrop: 'none'
            };
        }
        if (kind === 'grain') {
            return {
                bgImage: darkUI ? GRAIN_SVG_DARK : GRAIN_SVG_LIGHT,
                bgSize: '180px 180px',
                bgRepeat: 'repeat',
                backdrop: 'none'
            };
        }
        if (kind === 'frosted') {
            var sheen = darkUI
                ? 'radial-gradient(120% 90% at 50% 0%, rgba(255,255,255,0.12), rgba(18,22,30,0.18) 65%, rgba(255,255,255,0.08) 100%)'
                : 'radial-gradient(120% 90% at 50% 0%, rgba(255,255,255,0.42), rgba(248,250,252,0.18) 65%, rgba(255,255,255,0.34) 100%)';
            return {
                bgImage: FROST_SVG + ', ' + sheen,
                bgSize: '160px 160px, 100% 100%',
                bgRepeat: 'repeat, no-repeat',
                backdrop: 'blur(3px)'
            };
        }
        return { bgImage: 'none', bgSize: 'auto', bgRepeat: 'no-repeat', backdrop: 'none' };
    }

    function paintTexture() {
        var node = ensureTextureLayer();
        var tex = state.texture || { kind: 'none', opacity: 0.35 };
        var kind = validTextureKind(tex.kind);
        var op = clampNum(tex.opacity, 0, 1, 0.35);
        var sc = currentScheme();
        var darkUI = sc ? sc.mode === 'dark' : isDarkTheme();
        node.setAttribute('data-texture', kind);
        if (kind === 'none' || op <= 0) {
            node.style.display = 'none';
            node.style.backgroundImage = 'none';
            node.style.opacity = '0';
            node.style.backdropFilter = 'none';
            node.style.webkitBackdropFilter = 'none';
            return;
        }
        var pat = texturePattern(kind, darkUI);
        node.style.display = 'block';
        node.style.backgroundImage = pat.bgImage;
        node.style.backgroundSize = pat.bgSize;
        node.style.backgroundRepeat = pat.bgRepeat;
        node.style.opacity = String(op.toFixed(2));
        if (pat.backdrop && pat.backdrop !== 'none') {
            var blurPx = (op * 4).toFixed(2);
            node.style.backdropFilter = 'blur(' + blurPx + 'px)';
            node.style.webkitBackdropFilter = 'blur(' + blurPx + 'px)';
        } else {
            node.style.backdropFilter = 'none';
            node.style.webkitBackdropFilter = 'none';
        }
    }

    function isDarkTheme() {
        var b = document.body;
        var h = document.documentElement;
        var c = (b && b.className) || '';
        var hc = (h && h.className) || '';
        if ((' ' + c + ' ').indexOf(' theme-dark ') > -1 || (' ' + c + ' ').indexOf(' theme-coloured ') > -1) return true;
        if ((' ' + c + ' ').indexOf(' theme-light ') > -1) return false;
        if ((' ' + hc + ' ').indexOf(' dark ') > -1) return true;
        if (h && h.getAttribute('data-theme') === 'dark') return true;
        try {
            if (W.matchMedia && W.matchMedia('(prefers-color-scheme: dark)').matches) return true;
        } catch (e) { void e; }
        return false;
    }

    function presetCss(id) {
        for (var i = 0; i < PRESETS.length; i++) if (PRESETS[i].id === id) return PRESETS[i].css;
        return PRESETS[0].css;
    }

    var PRESET_LUMA = {
        noir: 0.09,
        dusk: 0.85,
        aurora: 0.90,
        mint: 0.90,
        mesh: 0.93,
        plain: 0.95
    };

    function getPresetLuma(id) {
        if (id && Object.prototype.hasOwnProperty.call(PRESET_LUMA, id)) return PRESET_LUMA[id];
        return 0.90;
    }

    function getBaseWpLuma() {
        var wp = state.wp || {};
        var kind = wp.kind;
        if (kind === 'none') return isDarkTheme() ? 0.09 : 0.94;
        if (kind === 'image') {
            if (typeof wp.imageLuma === 'number' && isFinite(wp.imageLuma)) {
                return Math.max(0, Math.min(1, wp.imageLuma));
            }
            var curImg = activeImgData();
            if (curImg) {
                var ck = imgCacheKey(curImg);
                if (ck && typeof imgLumaCache[ck] === 'number' && isFinite(imgLumaCache[ck])) {
                    return Math.max(0, Math.min(1, imgLumaCache[ck]));
                }
            }
            if (typeof wp.lum === 'number' && isFinite(wp.lum)) {
                return Math.max(0, Math.min(1, wp.lum));
            }
            return 0.42;
        }
        if (kind === 'scheme') {
            var sc = currentScheme();
            return sc ? (sc.mode === 'dark' ? 0.15 : 0.85) : 0.5;
        }
        return getPresetLuma(wp.id);
    }

    function computeEffectiveBgLuma() {
        var sc = currentScheme();
        var darkUI = sc ? sc.mode === 'dark' : isDarkTheme();
        var surfaceLuma = darkUI ? 0.08 : 0.98;
        if (state.wp && state.wp.kind === 'none') return surfaceLuma;
        var alpha = clampNum(state.glass && state.glass.alpha, 0, 1, 0.62);
        var br = clampNum(state.wp && state.wp.brightness, 30, 200, 100) / 100;
        var baseWpLuma = getBaseWpLuma();
        var litWpLuma = Math.max(0, Math.min(1, baseWpLuma * br));
        return alpha * surfaceLuma + (1 - alpha) * litWpLuma;
    }

    // 壁纸明度粗估（0=黑 1=白）：只用来决定遮罩该压多重。
    // 按 kind 分派：scheme 看 mode、image 读 wp.imageLuma/wp.lum、none 中性 0.5、preset 查表；图片亮度导入/加载时用 canvas 采样写入。
    function wallpaperLum() {
        var wp = state.wp || {};
        if (wp.kind === 'none') return 0.5;
        var br = clampNum(wp.brightness, 30, 200, 100) / 100;
        return Math.max(0, Math.min(1, getBaseWpLuma() * br));
    }

    // 主题自身底色：用来给壁纸配「同色系遮罩」。
    // 复审必修②：旧实现只摘 body 的内联 background-color，但 html 上同样被我们写了
    // `background-color: transparent !important`，于是 getComputedStyle 一路读到 transparent，
    // 最后掉进硬编码兜底（浅色永远是纯白、深色永远是 #0b0b0d）—— 换主题后遮罩色根本不跟着变。
    // 现在按「方案底色 → 宿主 --window-bg 变量 → 真摘掉两层内联再读 computed」三级取，取不到才兜底。
    var themeBase = null;
    var themeBaseSig = '';
    function readThemeBase() {
        var body = document.body;
        if (!body) return themeBase;
        var sig = ((body.className) || '') + '|' + ((state.scheme && state.scheme.id) || '');
        if (themeBase && sig === themeBaseSig) return themeBase;

        var c = null;
        // ① 有方案时方案底色最可靠（它是我们自己写的确定值）
        var sc = currentScheme();
        if (sc && sc.palette) c = pickColor(sc.palette.bg);
        // ② 宿主窗口底色变量：从 documentElement 读，因为 body 上的 .mgga-appearance-on
        //    会把 --window-bg 改成 transparent，读 body 等于读自己的产物
        if (!c) {
            try {
                var deCS = getComputedStyle(document.documentElement);
                var c1 = pickColor(deCS.getPropertyValue('--background'));
                var c2 = pickColor(deCS.getPropertyValue('--mgga-bg-window'));
                var c3 = pickColor(deCS.getPropertyValue('--window-bg'));
                if (c1 && !isPollutedVarVal(c1)) c = c1;
                else if (c2 && !isPollutedVarVal(c2)) c = c2;
                else if (c3 && !isPollutedVarVal(c3)) c = c3;
            } catch (e) { void e; }
        }
        // ③ 兜底：把 html + body 的内联底色都摘掉（记下原值与优先级，finally 原样装回），再读真底色
        if (!c) {
            var hEl = document.documentElement;
            var bPrev = body.style.getPropertyValue('background-color');
            var bPrio = body.style.getPropertyPriority('background-color');
            var hPrev = hEl.style.getPropertyValue('background-color');
            var hPrio = hEl.style.getPropertyPriority('background-color');
            try {
                body.style.removeProperty('background-color');
                hEl.style.removeProperty('background-color');
                c = pickColor(getComputedStyle(body).backgroundColor)
                    || pickColor(getComputedStyle(hEl).backgroundColor);
                if (!c) {
                    var shell = document.querySelector('div.h-screen.w-screen');
                    if (shell) c = pickColor(getComputedStyle(shell).backgroundColor);
                }
            } catch (e2) { void e2; }
            finally {
                try {
                    if (bPrev) body.style.setProperty('background-color', bPrev, bPrio || '');
                    if (hPrev) hEl.style.setProperty('background-color', hPrev, hPrio || '');
                } catch (e3) { void e3; }
            }
        }
        themeBase = c || null;
        themeBaseSig = sig;
        return themeBase;
    }

    // 遮罩保命下限：壁纸亮、界面暗这种「反相组合」最容易把字吃掉，给个底线。
    // 2026-11-11 下调（原 0.66/0.52/0.26）：实测遮罩压太重等于把壁纸抹平，用户看到的就是「壁纸没做出来」。
    // 现在遮罩只负责把壁纸「按主题色调压一层」，可读性交给表面 alpha + 该 alpha 的底线一起兜。
    function veilFloor() {
        var sc = currentScheme();
        var darkUI = sc ? sc.mode === 'dark' : isDarkTheme();
        var wpIsLight = wallpaperLum() > 0.5;
        if (darkUI) return wpIsLight ? 0.34 : 0.20;
        return wpIsLight ? 0.14 : 0.32;
    }

    // 遮罩：用「主题底色」压住壁纸，而不是纯黑/纯白 —— 深色主题压完仍是深色，
    // 浅色主题压完仍是浅色，文字对比度天然成立。
    function veilPlan() {
        if (state.wp && state.wp.kind === 'none') return 0;
        var guard = !!(state.glass && state.glass.readabilityGuard === true);
        var user = state.wp.dim;
        var floor = guard ? veilFloor() : 0;
        if (typeof user === 'number' && !isNaN(user)) {
            return Math.max(0, Math.min(0.95, Math.max(user, floor)));
        }
        var sc = currentScheme();
        if (state.wp.kind === 'scheme' && sc && sc.wall && typeof sc.wall.veil === 'number') {
            return Math.max(0, Math.min(0.95, Math.max(sc.wall.veil * 0.5, floor)));
        }
        var sc2 = currentScheme();
        var darkUI = sc2 ? sc2.mode === 'dark' : isDarkTheme();
        var wpDark = wallpaperLum() < 0.35;
        if (!guard) {
            var alphaNowV = clampNum(state.glass && state.glass.alpha, 0, 1, 0.62);
            if (!sc2 && alphaNowV >= 0.99) return 0;
            return 0.06;
        }
        if (darkUI) return wpDark ? 0.36 : 0.34;
        return wpDark ? 0.30 : 0.16;
    }

    function paintLayer() {
        var node = ensureLayer();
        var inner = node.querySelector('.mgga-wp-img');
        var veil = node.querySelector('.mgga-wp-veil');
        var wp = state.wp;

        var sc = currentScheme();
        var bgKey = '';
        var nextBgImage = '';
        if (wp.kind === 'image') {
            var curData = activeImgData();
            if (curData) {
                bgKey = 'image|' + activeImgId() + '|' + curData.length + '|' + curData.slice(0, 64);
                nextBgImage = 'url("' + curData + '")';
                inner.style.backgroundColor = 'transparent';
                inner.style.backgroundSize = wp.fit === 'contain' ? 'contain' : (wp.fit === 'tile' ? 'auto' : 'cover');
                inner.style.backgroundRepeat = wp.fit === 'tile' ? 'repeat' : 'no-repeat';
            } else {
                // 绝不回退去画 PRESETS[wp.id]（极光渐变）：先清空背景图并触发防重异步读取
                bgKey = 'image-pending|' + activeImgId();
                nextBgImage = 'none';
                inner.style.backgroundColor = 'transparent';
                ensureWpImageLoaded(activeImgId());
            }
        } else if (wp.kind === 'scheme' && sc && sc.wall && sc.wall.css) {
            var vig = (sc.mode === 'dark')
                ? 'radial-gradient(120% 80% at 50% -12%, rgba(255,255,255,0.075), transparent 62%)'
                : 'radial-gradient(125% 92% at 50% 122%, rgba(15,23,42,0.11), transparent 64%)';
            bgKey = 'scheme|' + sc.id;
            nextBgImage = vig + ', ' + sc.wall.css;
            inner.style.backgroundColor = 'transparent';
            inner.style.backgroundSize = 'cover';
            inner.style.backgroundRepeat = 'no-repeat';
        } else if (wp.kind === 'none') {
            bgKey = 'none';
            if (lastPaintedBgKey !== bgKey) {
                inner.style.backgroundImage = 'none';
                lastPaintedBgKey = bgKey;
            }
            var noneBase = null;
            try { noneBase = readThemeBase(); } catch (e0) { void e0; }
            if (!noneBase) noneBase = (sc ? sc.mode === 'dark' : isDarkTheme()) ? 'rgb(24,24,27)' : 'rgb(246,247,249)';
            inner.style.backgroundColor = noneBase;
            veil.style.background = 'none';
            inner.style.filter = 'none';
            inner.style.transform = 'none';
            inner.style.willChange = 'auto';
            return;
        } else {
            bgKey = 'preset|' + (wp.id || 'aurora');
            nextBgImage = presetCss(wp.id);
            inner.style.backgroundColor = 'transparent';
            if (nextBgImage.indexOf('/') > -1) {
                if (lastPaintedBgKey !== bgKey) {
                    inner.style.background = nextBgImage;
                    lastPaintedBgKey = bgKey;
                }
            } else {
                inner.style.backgroundSize = wp.fit === 'contain' ? 'contain' : (wp.fit === 'tile' ? 'auto' : 'cover');
                inner.style.backgroundRepeat = wp.fit === 'tile' ? 'repeat' : 'no-repeat';
            }
        }
        if (lastPaintedBgKey !== bgKey) {
            inner.style.backgroundImage = nextBgImage;
            lastPaintedBgKey = bgKey;
        }

        var b = Math.max(0, Math.min(24, Number(wp.blur) || 0));
        var br = Math.round(clampNum(wp.brightness, 30, 200, 100));
        var ct = Math.round(clampNum(wp.contrast, 50, 200, 100));
        var filters = [];
        if (b > 0) filters.push('blur(' + b + 'px)');
        if (br !== 100) filters.push('brightness(' + (br / 100).toFixed(2) + ')');
        if (ct !== 100) filters.push('contrast(' + (ct / 100).toFixed(2) + ')');
        inner.style.filter = filters.length ? filters.join(' ') : 'none';
        var pad = b > 0 ? Math.min(48, Math.ceil(b * 2)) : 0;
        var insetVal = pad > 0 ? ('-' + pad + 'px') : '0px';
        inner.style.setProperty('--mgga-wp-inset', insetVal);
        inner.style.setProperty('inset', insetVal, 'important');
        var us = Math.max(1, Math.min(1.8, Number(wp.scale) || 1));
        inner.style.transform = us === 1 ? 'none' : 'scale(' + us.toFixed(3) + ')';
        inner.style.willChange = filters.length ? 'filter' : 'auto';

        var va = veilPlan();
        var darkUI2 = sc ? sc.mode === 'dark' : isDarkTheme();
        var base = null;
        try { base = readThemeBase(); } catch (e) { void e; }
        if (!base) base = darkUI2 ? 'rgb(11,11,13)' : 'rgb(255,255,255)';
        if (va <= 0) {
            veil.style.background = 'transparent';
        } else {
            veil.style.background = 'color-mix(in srgb, ' + base + ' ' + Math.round(va * 100) + '%, transparent)';
        }
    }

    // ---------- 表面玻璃化 ----------
    // 写在哪一层很关键：官方主题把 --background / --card / --sidebar-bg 定义在 body.theme-* 上，
    // 写 documentElement 会被 body 上的主题规则盖掉（深色主题实测完全不生效）。所以统一写 body。
    function glassHost() { return document.body || document.documentElement; }

    function clearGlass() {
        clearVarList(glassVars);
        glassVars = [];
    }

    function clearScheme() {
        clearVarList(schemeVars);
        schemeVars = [];
    }

    function clearAllVars() {
        clearGlass();
        clearScheme();
    }

    // 我们可能写过的全部变量名（登记表 + 方案 + 玻璃 + 强调色 + 宿主窗口色）。
    // 「恢复原生」不依赖登记表：登记表只记本会话写过的，旧版本/异常路径漏登记的会残留。
    function managedVarNames() {
        var names = SURFACE_VARS.slice();
        var extra = [
            '--background', '--card', '--popover', '--secondary', '--muted', '--sidebar-bg',
            '--foreground', '--muted-foreground', '--border',
            // applyScheme 成对写的宿主按钮色；不进这份名单「恢复原生」会留下 accent 残色。
            '--primary', '--primary-foreground',
            '--mgga-accent', '--mgga-accent-base',
            '--mgga-bg-window', '--mgga-bg-sidebar', '--mgga-bg-chat', '--mgga-chat-bg',
            '--mgga-bg-editor', '--mgga-surface-sheet', '--mgga-surface-bubble',
            '--mgga-border-hairline', '--mgga-text-primary', '--mgga-text-secondary', '--mgga-text-muted', '--mgga-text-faint',
            '--mgga-hr-color', '--mgga-text-shadow', '--mgga-voice-fg', '--mgga-surface-blur', '--mgga-control-blur', '--mgga-glass-popover-bg', '--mgga-glass-control-border',
            '--mgga-upd-bg', '--mgga-upd-hover-bg', '--mgga-upd-fg', '--mgga-upd-border', '--mgga-upd-shadow',
            // 宿主语义变量（含 --color-* Tailwind v4 别名）：不进这份名单，「恢复原生」与 purgeAll
            // 不会清它们，关掉外观后会残留方案色。
            '--color-foreground', '--color-muted-foreground',
            '--secondary-foreground', '--color-secondary-foreground', '--code-foreground',
            '--sidebar-muted', '--color-sidebar-muted',
            '--sidebar-secondary', '--color-sidebar-secondary',
            '--card-border', '--color-card-border',
            '--mgga-border', '--mgga-border-specular', '--mgga-scrim', '--hairline', '--ink-1', '--ink-2',
            '--mgga-surface-popover', '--mgga-surface-input', '--mgga-surface-header',
            '--onyx-frame', '--onyx-raised', '--onyx-well', '--onyx-key', '--onyx-selected',
            '--glass-border', '--glass-highlight', '--glass-shadow', '--mgga-glass-hi', '--mgga-bubble-radius',
            '--window-bg',
            '--mgga-bg-prev'
        ];
        for (var i = 0; i < extra.length; i++) if (names.indexOf(extra[i]) === -1) names.push(extra[i]);
        return names;
    }

    function removeCustomCssStyle() {
        try {
            var ucs = document.getElementById(USER_CSS_ID);
            if (ucs) {
                ucs.textContent = '';
                ucs.remove();
            }
        } catch (e) { void e; }
    }

    function applyCustomCss() {
        var css = (state.enabled && typeof state.customCss === 'string') ? state.customCss : '';
        if (!css || !css.trim()) {
            removeCustomCssStyle();
            return;
        }
        try {
            var ex = document.getElementById(USER_CSS_ID);
            if (ex) {
                if (ex.textContent !== css) ex.textContent = css;
                return;
            }
            var st = document.createElement('style');
            st.id = USER_CSS_ID;
            st.textContent = css;
            (document.head || document.documentElement).appendChild(st);
        } catch (e) { void e; }
    }

    function applyDetail() {
        if (!state.enabled) return;
        var sc = currentScheme();
        var darkUI = sc ? sc.mode === 'dark' : isDarkTheme();
        var r = Math.round(clampNum(state.detail && state.detail.bubbleRadius, 6, 24, 14));
        setVarWide('--mgga-bubble-radius', r + 'px');
        markVar(schemeVars, '--mgga-bubble-radius');
        var hi = darkUI ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.55)';
        setVarWide('--mgga-glass-hi', hi);
        markVar(schemeVars, '--mgga-glass-hi');
        var alphaDet = clampNum(state.glass && state.glass.alpha, 0, 1, 0.62);
        var ctrlBorderDet = darkUI ? 'rgba(255, 255, 255, 0.22)' : (alphaDet >= 0.5 ? 'rgba(10, 10, 12, 0.11)' : 'rgba(15, 23, 42, 0.14)');
        setVarWide('--mgga-glass-control-border', ctrlBorderDet);
        markVar(schemeVars, '--mgga-glass-control-border');
        if (!sc) {
            setVarWide('--glass-highlight', hi);
            markVar(schemeVars, '--glass-highlight');
            setVarWide('--glass-border', darkUI ? 'rgba(255, 255, 255, 0.11)' : 'rgba(10, 10, 12, 0.08)');
            markVar(schemeVars, '--glass-border');
        }
    }

    // 彻底还原：清 MGGA 变量（含 --mgga-bg-prev）、装回宿主背景原值、拆壁纸层、摘 data 属性、去 class。
    function purgeAll(keepDataset) {
        var sigNow = hostThemeSig();
        if (!hostVarsSnapped) {
            try {
                var cachedPrev = readCleanHostDataset(sigNow);
                if (cachedPrev) {
                    hostVarsPrev = cachedPrev;
                    hostVarsSig = sigNow;
                    hostVarsSnapped = true;
                }
            } catch (e0) { void e0; }
        }
        var hs = varHosts();
        var names = managedVarNames();
        var hadAppearance = !!(document.body && document.body.classList && document.body.classList.contains('mgga-appearance-on'));
        for (var i = 0; i < hs.length; i++) {
            try {
                var prev = hs[i].style.getPropertyValue('--mgga-bg-prev');
                if (prev) {
                    var rec = JSON.parse(prev);
                    if (rec) hs[i].style.setProperty('background-color', rec.v || '', rec.p || '');
                }
            } catch (e2) { void e2; }
            finally {
                try { hs[i].style.removeProperty('--mgga-bg-prev'); } catch (e5) { void e5; }
            }
            var isRootEl = hs[i] === document.documentElement;
            for (var j = 0; j < names.length; j++) {
                try {
                    if (!hostVarsSnapped && isRootEl) {
                        var curVal = hs[i].style.getPropertyValue(names[j]);
                        if (isPollutedVarVal(curVal)) hs[i].style.removeProperty(names[j]);
                    } else if (hostVarsSnapped || hadAppearance || !isRootEl) {
                        hs[i].style.removeProperty(names[j]);
                    }
                } catch (e) { void e; }
            }
        }
        try {
            if (hostVarsSnapped && sigNow === hostVarsSig) {
                for (var rk in hostVarsPrev) {
                    if (!Object.prototype.hasOwnProperty.call(hostVarsPrev, rk)) continue;
                    var rec = hostVarsPrev[rk];
                    var rde = document.documentElement, rbd = document.body;
                    if (rde && rec.h) {
                        if (rec.h.v) rde.style.setProperty(rk, rec.h.v, rec.h.p || '');
                        else rde.style.removeProperty(rk);
                    }
                    if (rbd && rec.b) {
                        if (rec.b.v) rbd.style.setProperty(rk, rec.b.v, rec.b.p || '');
                        else rbd.style.removeProperty(rk);
                    }
                }
                hostVarsPrev = {}; hostVarsSig = ''; hostVarsSnapped = false;
                if (!keepDataset) clearCleanHostDataset();
            } else if (hostVarsSnapped) {
                hostVarsPrev = {}; hostVarsSig = ''; hostVarsSnapped = false;
                clearCleanHostDataset();
            }
        } catch (e8) { void e8; }
        try {
            healHostRootVars(false);
        } catch (eHeal) { void eHeal; }
        try { if (document.body) document.body.removeAttribute('data-mgga-scheme'); } catch (e3) { void e3; }
        // 方案明暗标记一并还原，仅在暗宿主且非 resetToNative 时同步标记，浅色原生保持干净无 data-mgga-dark
        try { if (document.documentElement) document.documentElement.removeAttribute('data-mgga-scheme-mode'); } catch (e6) { void e6; }
        try { if (document.documentElement) document.documentElement.removeAttribute('data-mgga-light-text'); } catch (e6b) { void e6b; }
        try { if (document.documentElement) document.documentElement.removeAttribute('data-mgga-text-shadow'); } catch (e6c) { void e6c; }
        try {
            var dElR = document.documentElement;
            if (dElR) {
                if (isDarkTheme() && !W.__MGGA_NATIVE_RESET) dElR.setAttribute('data-mgga-dark', '1');
                else dElR.removeAttribute('data-mgga-dark');
            }
        } catch (e7) { void e7; }
        try { if (document.body) document.body.classList.remove('mgga-appearance-on'); } catch (e4) { void e4; }
        try { if (document.body) document.body.classList.remove('mgga-surface-opaque'); } catch (e4b) { void e4b; }
        // 主界面标记也一并摘掉：漏摘会让下次启动时「on 已去但 main-ui 还在」，
        // 一旦重新启用，onboarding 页也会瞬间命中透明化规则，白屏复发。
        try { if (document.body) document.body.classList.remove('mgga-main-ui'); } catch (e5b) { void e5b; }
        try { if (mainUiMO) { mainUiMO.disconnect(); mainUiMO = null; } } catch (e5c) { void e5c; }
        removeLayer();
        removeTextureLayer();
        removeCustomCssStyle();
        syncTitlebarOverlay(false, isDarkTheme(), true);
        schemeVars = []; glassVars = []; rawVars = {};
        rawThemeSig = ''; themeBase = null; themeBaseSig = '';
    }

    // 一键回原生：清变量 + 拆层 + 移除用户 CSS + 关开关 + 摘 data-mgga-dark + 回写本地配置（保留我的图片、预设与浮动入口）
    function resetToNative() {
        var keepFab = !!(state.ui && state.ui.fab);
        var keepCollapsed = !!(state.ui && state.ui.collapsed);
        var keepAdv = !!(state.ui && state.ui.advancedOpen);
        var keepFabTop = state.ui ? state.ui.fabTop : null;
        var keepPresets = sanitizePresets(state.presets || []);
        var keepGallery = sanitizeGallery((state.wp && state.wp.gallery) || []);
        W.__MGGA_NATIVE_RESET = true;
        purgeAll();
        try { if (document.documentElement) document.documentElement.removeAttribute('data-mgga-dark'); } catch (e0) { void e0; }
        state = defaults();
        state.wp.kind = 'none';
        state.wp.gallery = keepGallery;
        state.wp.imageId = keepGallery.length ? keepGallery[0].id : null;
        state.enabled = false;
        state.customCss = '';
        state.presets = keepPresets;
        state.ui.fab = keepFab;
        state.ui.collapsed = keepCollapsed;
        state.ui.advancedOpen = keepAdv;
        state.ui.fabTop = keepFabTop;
        // 绝不在此处删除或清空用户的本地图片缓存，仅在点删除按钮时物理删除对应壁纸
        wpLoadingKeys = Object.create(null);
        lastPaintedBgKey = '';
        save();
        buildFab();
        syncPanel();
        syncCollapsedUi();
        updateStatus();
        if (panelEl && panelEl.__modeHint) panelEl.__modeHint();
        if (panelEl && panelEl.__note) panelEl.__note.textContent = '已恢复原版外观（自定义 CSS 已清空，本地图片已保留）';
    }

    function updateStatus() {
        if (!panelEl || !panelEl.__status) return;
        var sc = currentScheme();
        var kind = state.wp && state.wp.kind;
        var pct = alphaToTransparencyPct(state.glass && state.glass.alpha);
        var suffix = state.glass.on ? (' · ' + pct + '%') : ' · 实心';
        var texKind = state.texture && state.texture.kind;
        var texTag = (texKind && texKind !== 'none') ? (' · ' + textureName(texKind)) : '';
        var txt;
        if (!state.enabled) {
            txt = '当前：原生外观';
        } else if (kind === 'none') {
            txt = '当前：无壁纸' + texTag + suffix;
        } else {
            var label = (kind === 'image') ? '本地图片'
                : (kind === 'preset' ? presetName(state.wp.id)
                    : (sc ? sc.name : '自定义壁纸'));
            if (sc && kind === 'image') label = '本地图片+' + sc.name;
            txt = '当前：' + label + texTag + suffix;
        }
        panelEl.__status.textContent = txt;
    }

    function applyAccent() {
        if (!state.enabled) return;
        if (!state.accent || typeof state.accent.hue !== 'number' || !isFinite(state.accent.hue) || state.accent.hue === 0) return;
        try {
            var cs = getComputedStyle(glassHost());
            var acc = (cs.getPropertyValue('--mgga-accent-base') || '').trim()
                || (cs.getPropertyValue('--mgga-accent') || '').trim()
                || '#2563eb';
            if (isPollutedVarVal(acc)) acc = '#2563eb';
            var rotated = 'hsl(from ' + acc + ' calc(h + ' + state.accent.hue + ') s l)';
            setVarWide('--mgga-accent', rotated);
            setVarWide('--primary', rotated);
            markVar(schemeVars, '--mgga-accent');
            markVar(schemeVars, '--primary');
        } catch (e) { void e; }
    }

    function presetName(id) {
        for (var i = 0; i < PRESETS.length; i++) if (PRESETS[i].id === id) return PRESETS[i].name;
        return '预设壁纸';
    }

    function applyGlass() {
        var de = glassHost();
        var agyTheme = (document.body && typeof document.body.getAttribute === 'function') ? (document.body.getAttribute('data-agy-theme') || '') : '';
        var sig = ((document.body && document.body.className) || '') + '|' + agyTheme + '|' + ((state.scheme && state.scheme.id) || '');
        if (sig !== rawThemeSig) {
            rawVars = {};
            rawThemeSig = sig;
        }
        if (!(state.enabled && state.glass.on)) { clearGlass(); return; }

        var sc = currentScheme();
        var darkUI = sc ? sc.mode === 'dark' : isDarkTheme();
        var cs = getComputedStyle(de);
        var GLASS_VARS = SURFACE_VARS.concat(['--onyx-frame', '--onyx-raised']);
        for (var si = 0; si < GLASS_VARS.length; si++) {
            var sn = GLASS_VARS[si];
            if (!(sn in rawVars) || (!darkUI && isDarkRootFallbackVal(rawVars[sn]))) {
                rawVars[sn] = readHostVar(cs, sn, darkUI);
            }
        }
        if (!sc) {
            var TEXT_VARS = ['--foreground', '--muted-foreground', '--secondary-foreground', '--border', '--card-border', '--mgga-text-primary', '--mgga-text-secondary', '--mgga-text-faint'];
            for (var ti = 0; ti < TEXT_VARS.length; ti++) {
                var tv = TEXT_VARS[ti], ck = '__text_' + tv;
                if (!(ck in rawVars) || (!darkUI && isDarkRootFallbackVal(rawVars[ck]))) {
                    rawVars[ck] = readHostVar(cs, tv, darkUI);
                }
                var tvRaw = rawVars[ck];
                if (!tvRaw || /^(0|none|transparent)$/i.test(tvRaw)) continue;
                try { setVarWide(tv, tvRaw); markVar(glassVars, tv); } catch (e) { void e; }
            }
        }

        var guard = !!(state.glass && state.glass.readabilityGuard === true);
        var isNoWp = !!(state.wp && state.wp.kind === 'none');
        var av = Number(state.glass.alpha);
        var rawAlpha = isNoWp ? 1 : Math.max(0.00, Math.min(1.00, isFinite(av) ? av : 0.62));
        var bgLum = wallpaperLum();
        var clash = darkUI ? bgLum > 0.5 : bgLum < 0.4;
        var floorA = darkUI ? (clash ? 0.56 : 0.48) : (clash ? 0.50 : 0.40);
        var base = guard ? Math.max(rawAlpha, floorA) : rawAlpha;
        var delta = Number(state.glass.sidebarDelta);
        if (!isFinite(delta)) delta = -0.06;

        function stripAlphaIfSurface(varName, val) {
            if (varName === '--secondary' || varName === '--muted') return val;
            var m = String(val || '').match(/^rgba\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*[\d.]+\s*\)$/i);
            if (m) return 'rgb(' + m[1] + ', ' + m[2] + ', ' + m[3] + ')';
            return val;
        }

        function zoneAlpha(val, fallback, floorVal) {
            if (val !== null && val !== undefined && val !== '' && isFinite(Number(val))) {
                var z = Math.max(0.00, Math.min(1.00, Number(val)));
                return guard ? Math.max(z, floorVal) : z;
            }
            return fallback;
        }

        var CHAT_SURFACE = {
            '--background': 1, '--mgga-bg-window': 1, '--mgga-bg-chat': 1, '--mgga-chat-bg': 1,
            '--content': 1, '--shell': 1, '--mgga-bg-editor': 1
        };
        var CARD_SURFACE = {
            '--card': 1, '--popover': 1, '--secondary': 1, '--muted': 1, '--glass': 1,
            '--mgga-surface-sheet': 1, '--mgga-surface-bubble': 1,
            '--mgga-surface-popover': 1
        };
        var INPUT_SURFACE = {
            '--mgga-surface-input': 1, '--onyx-frame': 1, '--onyx-raised': 1
        };
        var CHAT_FLOOR = darkUI ? (clash ? 0.58 : 0.54) : (clash ? 0.56 : 0.52);
        var CARD_FLOOR = darkUI ? 0.78 : 0.80;
        var HEADER_FLOOR = darkUI ? 0.72 : 0.74;
        var SIDEBAR_FLOOR = darkUI ? 0.35 : 0.30;
        var INPUT_FLOOR = darkUI ? 0.48 : 0.48;

        var isOpaqueSurface = rawAlpha >= 0.995;
        var defaultSidebarA = isOpaqueSurface ? 1 : Math.max(guard ? 0.05 : 0.00, Math.min(1.00, base + delta));
        var defaultChatA = guard ? Math.max(base, CHAT_FLOOR) : rawAlpha;
        var defaultCardA = guard ? Math.max(base, CARD_FLOOR) : rawAlpha;
        var defaultHeaderA = guard ? Math.max(base, HEADER_FLOOR) : rawAlpha;

        var sidebarA = isNoWp ? 1 : zoneAlpha(state.glass.alphaSidebar, defaultSidebarA, SIDEBAR_FLOOR);
        var chatA = isNoWp ? 1 : zoneAlpha(state.glass.alphaChat, defaultChatA, CHAT_FLOOR);
        var inputA = isNoWp ? 1 : zoneAlpha(state.glass.alphaInput, defaultCardA, INPUT_FLOOR);
        var headerA = isNoWp ? 1 : zoneAlpha(state.glass.alphaHeader, defaultHeaderA, HEADER_FLOOR);
        var isOpaqueShell = isOpaqueSurface && sidebarA >= 0.995 && chatA >= 0.995;
        try { if (document.body) document.body.classList.toggle('mgga-surface-opaque', isOpaqueShell); } catch (eOp) { void eOp; }

        for (var i = 0; i < GLASS_VARS.length; i++) {
            var name = GLASS_VARS[i];
            if (!(name in rawVars) || (!darkUI && isDarkRootFallbackVal(rawVars[name]))) {
                rawVars[name] = readHostVar(cs, name, darkUI);
            }
            var raw = stripAlphaIfSurface(name, rawVars[name]);
            if (name === '--mgga-surface-header' && !sc && (!raw || /^rgba\(/i.test(raw))) {
                raw = stripAlphaIfSurface(name, rawVars['--sidebar'] || rawVars['--background'] || (darkUI ? '#151518' : '#fafafa'));
            }
            if (!raw) continue;
            if (/^(0|none|transparent)$/i.test(raw)) continue;
            var a = base;
            if (name === '--sidebar-bg' || name === '--sidebar' || name === '--mgga-bg-sidebar') a = sidebarA;
            else if (name === '--mgga-surface-header') a = headerA;
            else if (INPUT_SURFACE[name]) a = inputA;
            else if (CHAT_SURFACE[name]) a = chatA;
            else if (CARD_SURFACE[name]) a = defaultCardA;
            var mixed = 'color-mix(in srgb, ' + raw + ' ' + Math.round(a * 100) + '%, transparent)';
            setVarWide(name, mixed);
            markVar(glassVars, name);
        }

        try {
            var bgHosts = varHosts();
            for (var hi = 0; hi < bgHosts.length; hi++) {
                var bh = bgHosts[hi];
                if (!bh.style.getPropertyValue('--mgga-bg-prev')) {
                    var rec = { v: bh.style.getPropertyValue('background-color'), p: bh.style.getPropertyPriority('background-color') };
                    bh.style.setProperty('--mgga-bg-prev', JSON.stringify(rec));
                }
            }
            var rootShellBg = isOpaqueShell ? 'var(--shell, var(--background))' : 'transparent';
            document.documentElement.style.setProperty('background-color', rootShellBg, 'important');
            if (document.body) document.body.style.setProperty('background-color', rootShellBg, 'important');
        } catch (e) { void e; }

        var sbPx = Math.round(clampNum(state.glass && state.glass.surfaceBlur, 0, 20, 0));
        setVarWide('--mgga-surface-blur', sbPx > 0 ? ('blur(' + sbPx + 'px)') : 'none');
        markVar(glassVars, '--mgga-surface-blur');

        var controlBlurOn = !(state.glass && state.glass.controlBlur === false);
        setVarWide('--mgga-control-blur', controlBlurOn ? 'blur(14px) saturate(1.3)' : 'none');
        markVar(glassVars, '--mgga-control-blur');

        var popoverBase = (sc && sc.palette && sc.palette.card)
            ? sc.palette.card
            : (stripAlphaIfSurface('--popover', rawVars['--popover'] || rawVars['--card'] || '') || (darkUI ? '#1a1c24' : '#fafbfd'));
        if (!popoverBase || /^(0|none|transparent)$/i.test(popoverBase)) popoverBase = darkUI ? '#1a1c24' : '#fafbfd';
        var popoverA = Math.max(0.80, rawAlpha);
        setVarWide('--mgga-glass-popover-bg', 'color-mix(in srgb, ' + popoverBase + ' ' + Math.round(popoverA * 100) + '%, transparent)');
        markVar(glassVars, '--mgga-glass-popover-bg');
    }

    // ---------- 原生 titleBarOverlay 跨世界同步（消除右上角 — □ × 白底块）----------
    var TBO_BRIDGE_ID = 'mgga-tbo-bridge';
    var lastTboKey = '';
    var tboResyncTimer = null;
    function installTitlebarOverlayInMainWorld() {
        try {
            var W2 = window;
            if (W2.__MGGA_TBO_INSTALLED) return;
            W2.__MGGA_TBO_INSTALLED = true;
            var callNative = null;
            var en = W2.electronNative;
            if (en && typeof en.setTitleBarOverlay === 'function') {
                callNative = en.setTitleBarOverlay.bind(en);
                if (!Object.isFrozen || !Object.isFrozen(en)) {
                    var wrapped = function (opts) {
                        if (opts && typeof opts === 'object') {
                            W2.__mggaOrigTBO = {
                                color: opts.color,
                                symbolColor: opts.symbolColor,
                                height: opts.height
                            };
                        }
                        if (document.body && document.body.classList.contains('mgga-appearance-on') && W2.__mggaActiveTBO) {
                            var activeOpts = {
                                color: W2.__mggaActiveTBO.color,
                                symbolColor: W2.__mggaActiveTBO.symbolColor
                            };
                            if (opts && typeof opts.height === 'number') activeOpts.height = opts.height;
                            return callNative(activeOpts);
                        }
                        return callNative(opts);
                    };
                    try {
                        en.setTitleBarOverlay = wrapped;
                    } catch (eWrap) {
                        try { Object.defineProperty(en, 'setTitleBarOverlay', { value: wrapped, configurable: true, writable: true }); } catch (eWrap2) { void eWrap2; }
                    }
                }
            }
            document.addEventListener('mgga:titlebar-overlay-sync', function (ev) {
                var d = ev && ev.detail;
                if (!d) return;
                if (!callNative) {
                    var en2 = W2.electronNative;
                    if (en2 && typeof en2.setTitleBarOverlay === 'function') callNative = en2.setTitleBarOverlay.bind(en2);
                }
                if (!callNative) return;
                if (d.active) {
                    W2.__mggaActiveTBO = { color: d.color, symbolColor: d.symbolColor };
                    try { Promise.resolve(callNative({ color: d.color, symbolColor: d.symbolColor })).catch(function () {}); } catch (e1) { void e1; }
                } else {
                    W2.__mggaActiveTBO = null;
                    var darkNow = document.body && (document.body.classList.contains('theme-dark') || document.body.classList.contains('theme-coloured'));
                    var restore = {
                        color: '#00000000',
                        symbolColor: darkNow ? '#e6e8ec' : '#1d1c1c'
                    };
                    try { Promise.resolve(callNative(restore)).catch(function () {}); } catch (e2) { void e2; }
                }
            });
        } catch (e) { void e; }
    }

    function ensureTitlebarOverlayBridge() {
        try {
            if (typeof document === 'undefined' || !document.createElement) return;
            var root = document.documentElement;
            if (root && root.getAttribute('data-mgga-tbo-ver') === VERSION) return;
            var host = document.head || root;
            if (!host) return;
            var old = document.getElementById(TBO_BRIDGE_ID);
            if (old && old.parentNode) old.parentNode.removeChild(old);
            var sc = document.createElement('script');
            sc.id = TBO_BRIDGE_ID;
            sc.textContent = '(' + installTitlebarOverlayInMainWorld.toString() + ')();';
            host.appendChild(sc);
            if (root) root.setAttribute('data-mgga-tbo-ver', VERSION);
        } catch (e) { void e; }
    }

    function syncTitlebarOverlay(active, useLightSymbol, force) {
        try {
            if (typeof document !== 'undefined' && typeof document.querySelector === 'function' && document.querySelector('[data-testid="custom-window-controls"]')) {
                if (tboResyncTimer) { clearTimeout(tboResyncTimer); tboResyncTimer = null; }
                return;
            }
            ensureTitlebarOverlayBridge();
            var darkMode = !!useLightSymbol;
            var color = '#00000000';
            var symbolColor = darkMode ? '#e6e8ec' : '#1d1c1c';
            var key = (active ? '1' : '0') + '|' + color + '|' + symbolColor;
            if (!force && key === lastTboKey) return;
            lastTboKey = key;
            var payload = {
                active: !!active,
                color: color,
                symbolColor: symbolColor
            };
            dispatchEventSafe('mgga:titlebar-overlay-sync', payload);
            if (tboResyncTimer) { clearTimeout(tboResyncTimer); tboResyncTimer = null; }
            tboResyncTimer = setTimeout(function () {
                tboResyncTimer = null;
                if (disposed) return;
                dispatchEventSafe('mgga:titlebar-overlay-sync', payload);
            }, 120);
        } catch (e) { void e; }
    }

    // ---------- 字体自由取色 + 次要文字抬亮 + 防糊微投影 + 柔和分割线 ----------
    function resolveEffectiveTextColor() {
        var userCol = normalizeHexColor(state.text && state.text.color);
        if (userCol) return userCol;
        var sc = currentScheme();
        if (sc && sc.palette && sc.palette.text) return sc.palette.text;
        if (state.enabled && state.wp) {
            return computeEffectiveBgLuma() < 0.48 ? '#F2F4F8' : '#1D1C1C';
        }
        var darkUI = sc ? sc.mode === 'dark' : isDarkTheme();
        var hostFg = '';
        try {
            if (rawVars && rawVars['__text_--foreground'] && (darkUI || !isDarkRootFallbackVal(rawVars['__text_--foreground']))) {
                hostFg = rawVars['__text_--foreground'];
            }
            if (!hostFg) {
                var deCS = getComputedStyle(glassHost());
                var cand = readHostVar(deCS, '--foreground', darkUI);
                if (cand && !/^(0|none|transparent)$/i.test(cand)) hostFg = cand;
            }
            if (!hostFg && rawVars && rawVars['__text_--mgga-text-primary'] && (darkUI || !isDarkRootFallbackVal(rawVars['__text_--mgga-text-primary']))) {
                hostFg = rawVars['__text_--mgga-text-primary'];
            }
        } catch (e) { void e; }
        if (hostFg) return hostFg;
        return darkUI ? '#F2F4F8' : '#1D1C1C';
    }

    function computeTextShadowValue(isLightText) {
        var sh = clampNum((state.text && state.text.shadow !== undefined) ? state.text.shadow : 0, 0, 1, 0);
        if (sh <= 0.005) return 'none';
        var blur = (1.4 + sh * 3.0).toFixed(1);
        var alpha = (0.16 + sh * 0.62).toFixed(2);
        return isLightText
            ? ('0 1px ' + blur + 'px rgba(0, 0, 0, ' + alpha + ')')
            : ('0 1px ' + blur + 'px rgba(255, 255, 255, ' + alpha + ')');
    }

    function applyTextShadowFast() {
        if (!state.enabled) return;
        var effFg = resolveEffectiveTextColor();
        var isLightText = colorLum(effFg) >= 0.45;
        var shadowVal = computeTextShadowValue(isLightText);
        setVarWide('--mgga-text-shadow', shadowVal);
        markVar(schemeVars, '--mgga-text-shadow');
        try { if (document.documentElement) document.documentElement.setAttribute('data-mgga-text-shadow', shadowVal === 'none' ? '0' : '1'); } catch (eTs) { void eTs; }
    }

    function applyTextAndShadow() {
        if (!state.enabled) return;
        var sc = currentScheme();
        var userCol = normalizeHexColor(state.text && state.text.color);
        var hasWp = !!(state.wp && state.wp.kind && state.wp.kind !== 'none');
        var darkUI = sc ? sc.mode === 'dark' : isDarkTheme();
        var bgLum = wallpaperLum();
        var headerAlpha = parseNullableAlpha(state.glass && state.glass.alphaHeader);
        if (headerAlpha === null) headerAlpha = clampNum(state.glass && state.glass.alpha, 0, 1, 0.62);

        var effBgLuma = computeEffectiveBgLuma();
        var effFg = resolveEffectiveTextColor();
        var lum = colorLum(effFg);
        var isLightText = lum >= 0.45;
        var useLightOnDark = isLightText || (hasWp && effBgLuma < 0.48 && headerAlpha < 0.68);
        try { if (document.documentElement) document.documentElement.setAttribute('data-mgga-light-text', isLightText ? '1' : '0'); } catch (eLt) { void eLt; }

        syncTitlebarOverlay(true, useLightOnDark);

        var writePair = function (k, v) {
            setVarWide(k, v);
            markVar(schemeVars, k);
        };

        // #mgga-top-update-btn 通透磨砂玻璃胶囊（浅/深背景均约 22%~32% 柔底 + 1px 柔和亮边 + 内高光）
        if (useLightOnDark) {
            writePair('--mgga-upd-bg', 'color-mix(in srgb, color-mix(in srgb, var(--mgga-accent, #60a5fa) 38%, rgb(15, 23, 42)) 28%, transparent)');
            writePair('--mgga-upd-hover-bg', 'color-mix(in srgb, color-mix(in srgb, var(--mgga-accent, #60a5fa) 44%, rgb(15, 23, 42)) 42%, transparent)');
            writePair('--mgga-upd-fg', 'color-mix(in srgb, var(--mgga-accent, #bfdbfe) 22%, #ffffff)');
            writePair('--mgga-upd-border', 'color-mix(in srgb, var(--mgga-accent, #93c5fd) 38%, rgba(255, 255, 255, 0.28))');
            writePair('--mgga-upd-shadow', 'inset 0 1px 0 rgba(255, 255, 255, 0.24), 0 2px 8px rgba(0, 0, 0, 0.20)');
        } else {
            writePair('--mgga-upd-bg', 'color-mix(in srgb, color-mix(in srgb, var(--mgga-accent, #2563eb) 22%, #ffffff) 28%, transparent)');
            writePair('--mgga-upd-hover-bg', 'color-mix(in srgb, color-mix(in srgb, var(--mgga-accent, #2563eb) 28%, #ffffff) 44%, transparent)');
            writePair('--mgga-upd-fg', 'color-mix(in srgb, var(--mgga-accent, #1d4ed8) 84%, #0f172a)');
            writePair('--mgga-upd-border', 'color-mix(in srgb, var(--mgga-accent, #2563eb) 28%, rgba(255, 255, 255, 0.52))');
            writePair('--mgga-upd-shadow', 'inset 0 1px 0 rgba(255, 255, 255, 0.55), 0 2px 6px rgba(15, 23, 42, 0.08)');
        }

        if (!(userCol || sc || hasWp)) return;

        var shadowVal = computeTextShadowValue(isLightText);
        var secFg = 'color-mix(in srgb, ' + effFg + ' 88%, transparent)';
        var mutedFg = 'color-mix(in srgb, ' + effFg + ' 80%, transparent)';
        var hrCol = 'color-mix(in srgb, ' + effFg + ' 22%, transparent)';
        var voiceFg = isLightText ? '#111827' : '#ffffff';
        var alphaNow = clampNum(state.glass && state.glass.alpha, 0, 1, 0.62);
        var ctrlBorder = (darkUI || isLightText)
            ? 'rgba(255, 255, 255, 0.22)'
            : (alphaNow >= 0.5 ? 'rgba(10, 10, 12, 0.11)' : 'rgba(15, 23, 42, 0.14)');

        writePair('--mgga-text-shadow', shadowVal);
        try { if (document.documentElement) document.documentElement.setAttribute('data-mgga-text-shadow', shadowVal === 'none' ? '0' : '1'); } catch (eTs2) { void eTs2; }
        writePair('--mgga-text-muted', mutedFg);
        writePair('--mgga-hr-color', hrCol);
        writePair('--mgga-voice-fg', voiceFg);
        writePair('--mgga-glass-control-border', ctrlBorder);
        writePair('--secondary-foreground', secFg);
        writePair('--color-secondary-foreground', secFg);
        writePair('--code-foreground', secFg);
        if (!sc) writePair('--mgga-border-hairline', hrCol);

        // 仅在选定自定义字色、配色方案、自动模式下极性翻转，或浅色宿主下由自动明度计算（#1D1C1C / #F2F4F8）时覆盖全局文字色；深色宿主同极性时保留宿主原生变量
        var polarityFlip = (!userCol && !sc && hasWp && (isLightText !== darkUI));
        if (userCol || sc || polarityFlip || (!darkUI && hasWp)) {
            writePair('--foreground', effFg);
            writePair('--color-foreground', effFg);
            writePair('--mgga-text-primary', effFg);
            writePair('--ink-1', effFg);
            writePair('--mgga-text-secondary', secFg);
            writePair('--muted-foreground', mutedFg);
            writePair('--color-muted-foreground', mutedFg);
            writePair('--mgga-text-faint', mutedFg);
            writePair('--ink-2', mutedFg);
            if (polarityFlip) {
                if (isLightText && !darkUI) {
                    writePair('--border', 'rgba(255, 255, 255, 0.16)');
                    writePair('--card-border', 'rgba(255, 255, 255, 0.16)');
                } else if (!isLightText && darkUI) {
                    writePair('--border', 'rgba(10, 10, 12, 0.14)');
                    writePair('--card-border', 'rgba(10, 10, 12, 0.14)');
                }
            }
        }
    }

    // ---------- 总应用 ----------
    var applyTimer = null;

    // ---------- 主界面探测 ----------
    // onboarding / 登录页没有主界面骨架，把 --window-bg 和 h-screen 容器透明化会让整页变空白（2.32.1 白屏）。
    // 只有认出主界面特征元素（侧栏 / 输入卡 / 区块头）时才给 body 挂 mgga-main-ui，透明化规则挂在它上面。
    var mainUiMO = null;
    function syncMainUi() {
        if (!document.body) return false;
        var hit = false;
        try {
            hit = !!(document.querySelector('[data-testid="section-header"], .surface-composer-card, .bg-sidebar'));
            document.body.classList.toggle('mgga-main-ui', hit);
        } catch (e4) { void e4; }
        return hit;
    }

    // onboarding → 主界面 的切换可能只发生在 root 容器内部，body 的 class 未必变，
    // watchTheme 的 class MO 抓不到，所以这里单独盯 DOM：只在「开着外观但还没认出主界面」时挂上，认出即摘除。
    function watchMainUi() {
        if (mainUiMO || typeof MutationObserver === 'undefined' || !document.body) return;
        if (document.body.classList.contains('mgga-main-ui')) return;
        mainUiMO = new MutationObserver(function () {
            if (!state.enabled) { mainUiMO.disconnect(); mainUiMO = null; return; }
            if (syncMainUi()) {
                mainUiMO.disconnect(); mainUiMO = null;
                // 主界面到了：重算一遍，--window-bg 透明化从这里才开始生效。
                try { apply(); } catch (e) { void e; }
            }
        });
        mainUiMO.observe(document.body, { childList: true, subtree: true });
    }

    function stripPollutedInlineVars() {
        var hs = varHosts();
        var names = managedVarNames();
        var darkNow = isDarkTheme();
        for (var i = 0; i < hs.length; i++) {
            for (var j = 0; j < names.length; j++) {
                try {
                    var cur = hs[i].style.getPropertyValue(names[j]);
                    if (isPollutedVarVal(cur) || (!darkNow && isDarkRootFallbackVal(cur))) {
                        hs[i].style.removeProperty(names[j]);
                    }
                } catch (e) { void e; }
            }
        }
    }

    function apply() {
        if (disposed || !document.body || isApplying) return;
        isApplying = true;
        try {
            var on = !!state.enabled;
            try { document.body.classList.toggle('mgga-appearance-on', on); } catch (e) { void e; }
            if (!on) {
                purgeAll();
                return;
            }
            W.__MGGA_NATIVE_RESET = false;
            var isMainUI = syncMainUi();
            if (!isMainUI) watchMainUi();
            if (!hostVarsSnapped) stripPollutedInlineVars();
            snapHostVars();
            clearAllVars();
            try { applyScheme(); } catch (e) { void e; }
            try { applyAccent(); } catch (e2) { void e2; }
            try { applyDetail(); } catch (e3) { void e3; }
            paintLayer();
            paintTexture();
            applyGlass();
            try { applyTextAndShadow(); } catch (e5) { void e5; }
            try { applyCustomCss(); } catch (e4) { void e4; }
        } finally {
            isApplying = false;
        }
    }

    var pendingSoftPart = null;
    function applyFast(part) {
        if (disposed || !document.body || !state.enabled || isApplying) return;
        if (part === 'shadow') { try { applyTextShadowFast(); } catch (e) { void e; } return; }
        if (part === 'textShadow') { try { applyTextAndShadow(); } catch (e) { void e; } return; }
        if (part === 'wp') { try { paintLayer(); applyTextAndShadow(); } catch (e) { void e; } return; }
        if (part === 'texture') { try { paintTexture(); } catch (e) { void e; } return; }
        if (part === 'glass') { try { applyGlass(); applyTextAndShadow(); } catch (e) { void e; } return; }
        if (part === 'detail') {
            try {
                var r = Math.round(clampNum(state.detail && state.detail.bubbleRadius, 6, 24, 14));
                setVarWide('--mgga-bubble-radius', r + 'px');
                markVar(schemeVars, '--mgga-bubble-radius');
            } catch (e) { void e; }
            return;
        }
        apply();
    }
    function applySoft(part) {
        if (!state.enabled) return;
        pendingSoftPart = (!pendingSoftPart || pendingSoftPart === part) ? (part || 'full') : 'full';
        if (applyTimer) return;
        applyTimer = requestAnimationFrame(function () {
            var nextPart = pendingSoftPart;
            pendingSoftPart = null;
            applyTimer = null;
            try { applyFast(nextPart); } catch (e) { console.warn('[MGGA][外观]', e); }
        });
    }

    // ---------- 面板视觉 v2（2026-11-11）----------
    // 老版是原生 checkbox + 原生 range + 平铺 chip = 一套没设计过的 HTML 表单。
    // 这里只做「覆盖层」：全部用 #id 前缀 + !important，靠靠后的位置压过上面那套规则，
    // 不动 DOM 结构，降低改坏的风险。
    function panelCssV2() {
        var P = '#' + PANEL_ID;
        return [
            /* 设计令牌：浅色一套、深色一套，跟着宿主主题明暗走 */
            P + ' {',
            '  --ap-fg: #1d1c1c !important;',
            '  --ap-dim: #6b7280 !important;',
            '  --ap-line: rgba(10, 10, 12, 0.12) !important;',
            '  --ap-soft: rgba(10, 10, 12, 0.045) !important;',
            '  --ap-soft2: rgba(10, 10, 12, 0.08) !important;',
            '  --ap-card: rgba(255, 255, 255, 0.88) !important;',
            '  --ap-input: rgba(255, 255, 255, 0.94) !important;',
            '  width: 364px !important;',
            '  max-height: calc(100vh - 68px) !important;',
            '  padding: 14px 16px 14px !important;',
            '  border-radius: 16px !important;',
            '  background: rgba(255, 255, 255, 0.985) !important;',
            '  border: 1px solid rgba(10, 10, 12, 0.12) !important;',
            '  -webkit-backdrop-filter: blur(18px) !important;',
            '  backdrop-filter: blur(18px) !important;',
            '  color: #1d1c1c !important;',
            '}',
            P + ':not([style*="display: none"]):not([style*="display:none"]) {',
            '  display: flex !important;',
            '  flex-direction: column !important;',
            '  overflow: hidden !important;',
            '}',
            P + '[data-panel-tone="dark"],',
            ':root[data-mgga-dark="1"] ' + P + ':not([data-panel-tone="light"]),',
            ':root:not([data-mgga-dark="0"]) body.theme-dark ' + P + ':not([data-panel-tone="light"]),',
            'body.theme-dark ' + P + ':not([data-panel-tone="light"]),',
            ':root:not([data-mgga-dark="0"]) body.theme-coloured ' + P + ':not([data-panel-tone="light"]),',
            'html.dark ' + P + ':not([data-panel-tone="light"]) {',
            '  --ap-fg: #eceef2 !important;',
            '  --ap-dim: #9aa1ad !important;',
            '  --ap-line: rgba(255, 255, 255, 0.12) !important;',
            '  --ap-soft: rgba(255, 255, 255, 0.06) !important;',
            '  --ap-soft2: rgba(255, 255, 255, 0.12) !important;',
            '  --ap-card: rgba(255, 255, 255, 0.08) !important;',
            '  --ap-input: rgba(15, 17, 22, 0.88) !important;',
            '  background: rgba(24, 25, 29, 0.985) !important;',
            '  -webkit-backdrop-filter: blur(18px) !important;',
            '  backdrop-filter: blur(18px) !important;',
            '  border-color: rgba(255, 255, 255, 0.12) !important;',
            '  box-shadow: 0 2px 6px rgba(0,0,0,0.34), 0 22px 48px -14px rgba(0,0,0,0.76), inset 0 1px 0 rgba(255,255,255,0.08) !important;',
            '  color: #eceef2 !important;',
            '}',
            P + '[data-panel-tone="light"],',
            ':root[data-mgga-dark="0"] ' + P + ':not([data-panel-tone="dark"]) {',
            '  --ap-fg: #1d1c1c !important;',
            '  --ap-dim: #6b7280 !important;',
            '  --ap-line: rgba(10, 10, 12, 0.12) !important;',
            '  --ap-soft: rgba(10, 10, 12, 0.045) !important;',
            '  --ap-soft2: rgba(10, 10, 12, 0.08) !important;',
            '  --ap-card: rgba(255, 255, 255, 0.88) !important;',
            '  --ap-input: rgba(255, 255, 255, 0.94) !important;',
            '  background: rgba(255, 255, 255, 0.985) !important;',
            '  -webkit-backdrop-filter: blur(18px) !important;',
            '  backdrop-filter: blur(18px) !important;',
            '  border-color: rgba(10, 10, 12, 0.12) !important;',
            '  box-shadow: 0 1px 2px rgba(16,24,40,0.05), 0 18px 40px -18px rgba(16,24,40,0.38), inset 0 1px 0 rgba(255,255,255,0.60) !important;',
            '  color: #1d1c1c !important;',
            '}',
            /* 顶部常驻固定区（标题 + 恢复原版 + ✕；第二行：总开关 + 实时状态） */
            P + ' .mgga-ap-hd { flex-shrink: 0 !important; gap: 8px !important; margin-bottom: 0 !important; padding-bottom: 9px !important; border-bottom: 1px solid var(--ap-line) !important; }',
            P + ' .mgga-ap-title { font-size: 14px !important; font-weight: 650 !important; letter-spacing: .2px !important; color: var(--ap-fg) !important; white-space: nowrap !important; }',
            P + ' .mgga-ap-hd-actions { display: flex !important; align-items: center !important; gap: 6px !important; flex-shrink: 0 !important; }',
            P + ' .mgga-ap-top { flex-shrink: 0 !important; display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 8px !important; padding: 8px 0 9px !important; border-bottom: 1px solid var(--ap-line) !important; }',
            P + ' .mgga-ap-reset-top {',
            '  flex: 0 0 auto !important; height: 26px !important; padding: 0 10px !important; border-radius: 8px !important;',
            '  border: 1px solid color-mix(in srgb, var(--mgga-accent, #2563eb) 38%, var(--ap-line)) !important;',
            '  background: color-mix(in srgb, var(--mgga-accent, #2563eb) 14%, var(--ap-card)) !important;',
            '  color: var(--ap-fg) !important; font-size: 11.5px !important; font-weight: 600 !important; cursor: pointer !important; white-space: nowrap !important;',
            '  transition: background-color .16s ease, transform .14s ease !important;',
            '}',
            P + ' .mgga-ap-reset-top:hover { background: color-mix(in srgb, var(--mgga-accent, #2563eb) 22%, var(--ap-card)) !important; transform: translateY(-1px) !important; }',
            P + ' .mgga-ap-status {',
            '  flex: 0 1 auto !important; margin: 0 !important; padding: 2px 8px !important; border-radius: 999px !important;',
            '  background: var(--ap-soft) !important; border: 1px solid var(--ap-line) !important;',
            '  font-size: 10.5px !important; color: var(--ap-dim) !important; white-space: nowrap !important;',
            '  overflow: hidden !important; text-overflow: ellipsis !important; max-width: 168px !important;',
            '}',
            /* 主体独立滚动区 + 纤细 4px 优雅滚动条 */
            P + ' .mgga-ap-body {',
            '  flex: 1 1 auto !important; min-height: 0 !important; overflow-y: auto !important; overflow-x: hidden !important;',
            '  padding-right: 7px !important; margin-right: -5px !important; padding-top: 4px !important;',
            '  scrollbar-width: thin !important; scrollbar-color: rgba(128,128,136,0.32) transparent !important;',
            '}',
            P + ' .mgga-ap-body::-webkit-scrollbar { width: 4px !important; height: 4px !important; }',
            P + ' .mgga-ap-body::-webkit-scrollbar-track { background: transparent !important; }',
            P + ' .mgga-ap-body::-webkit-scrollbar-thumb { background: rgba(128,128,136,0.28) !important; border-radius: 999px !important; }',
            P + ' .mgga-ap-body:hover::-webkit-scrollbar-thumb { background: rgba(128,128,136,0.44) !important; }',
            P + ' .mgga-ap-body::-webkit-scrollbar-thumb:hover { background: rgba(128,128,136,0.64) !important; }',
            /* 分区标题（适度放宽留白） */
            P + ' .mgga-ap-sec {',
            '  margin: 15px 0 9px !important; padding-top: 13px !important;',
            '  border-top: 1px solid var(--ap-line) !important;',
            '  font-size: 11px !important; font-weight: 600 !important; letter-spacing: .6px !important;',
            '  color: var(--ap-dim) !important; text-transform: none !important;',
            '}',
            P + ' .mgga-ap-body > .mgga-ap-sec:first-child { border-top: none !important; padding-top: 0 !important; margin-top: 8px !important; }',
            P + ' .mgga-ap-subsec {',
            '  margin: 13px 0 7px !important; font-size: 11px !important; font-weight: 600 !important;',
            '  color: var(--ap-fg) !important; opacity: 0.84 !important;',
            '}',
            /* 行高与间距统一（清爽呼吸感） */
            P + ' .mgga-ap-row { gap: 10px !important; margin: 9px 0 !important; min-height: 28px !important; }',
            P + ' .mgga-ap-row[data-disabled="1"] { opacity: 0.48 !important; pointer-events: none !important; }',
            P + ' .mgga-ap-row > label:not(.mgga-ap-toggle) { flex: 0 0 74px !important; font-size: 11.5px !important; color: var(--ap-dim) !important; white-space: nowrap !important; }',
            P + ' .mgga-ap-val { flex: 0 0 42px !important; font-size: 11px !important; font-variant-numeric: tabular-nums !important; color: var(--ap-dim) !important; }',
            /* 字体颜色快捷色点与取色器 */
            P + ' .mgga-ap-tc-bar { display: flex !important; flex: 1 !important; align-items: center !important; gap: 6px !important; flex-wrap: wrap !important; }',
            P + ' .mgga-ap-tc-sw {',
            '  position: relative !important; width: 22px !important; height: 22px !important; padding: 0 !important;',
            '  border-radius: 999px !important; border: 1.5px solid var(--ap-line) !important;',
            '  cursor: pointer !important; display: inline-flex !important; align-items: center !important; justify-content: center !important;',
            '  box-shadow: inset 0 0 0 1px rgba(128,128,136,0.16) !important;',
            '  transition: transform .14s ease, box-shadow .14s ease !important;',
            '}',
            P + ' .mgga-ap-tc-sw:hover { transform: translateY(-1px) scale(1.06) !important; }',
            P + ' .mgga-ap-tc-sw[data-on="1"] { box-shadow: 0 0 0 2px var(--ap-card, #fff), 0 0 0 3.5px var(--mgga-accent, #2563eb) !important; }',
            P + ' .mgga-ap-tc-auto {',
            '  width: auto !important; padding: 0 8px !important; font-size: 10.5px !important; font-weight: 600 !important;',
            '  color: var(--ap-fg) !important; background: linear-gradient(135deg, var(--ap-card) 48%, var(--ap-soft2) 52%) !important;',
            '}',
            P + ' .mgga-ap-tc-picker {',
            '  -webkit-appearance: none !important; appearance: none !important;',
            '  width: 24px !important; height: 24px !important; padding: 1px !important; margin-left: auto !important;',
            '  border-radius: 7px !important; border: 1px solid var(--ap-line) !important;',
            '  background: var(--ap-card) !important; cursor: pointer !important;',
            '}',
            P + ' .mgga-ap-tc-picker::-webkit-color-swatch-wrapper { padding: 0 !important; }',
            P + ' .mgga-ap-tc-picker::-webkit-color-swatch { border: none !important; border-radius: 5px !important; }',
            /* 开关：iOS 滑块 */
            P + ' .mgga-ap-toggle { gap: 8px !important; font-size: 12.5px !important; color: var(--ap-fg) !important; }',
            P + ' .mgga-ap-toggle input[type=checkbox] {',
            '  -webkit-appearance: none !important; appearance: none !important;',
            '  width: 34px !important; height: 20px !important; flex: 0 0 34px !important;',
            '  margin: 0 !important; border-radius: 999px !important; cursor: pointer !important;',
            '  background: var(--ap-soft2) !important; position: relative !important;',
            '  transition: background-color .2s cubic-bezier(.2,.9,.25,1) !important;',
            '}',
            P + ' .mgga-ap-toggle input[type=checkbox]::after {',
            '  content: "" !important; position: absolute !important; top: 3px !important; left: 3px !important;',
            '  width: 14px !important; height: 14px !important; border-radius: 50% !important;',
            '  background: #fff !important; box-shadow: 0 1px 3px rgba(16,24,40,.28) !important;',
            '  transition: transform .2s cubic-bezier(.2,.9,.25,1) !important;',
            '}',
            P + ' .mgga-ap-toggle input[type=checkbox]:checked { background: var(--mgga-accent, #2563eb) !important; }',
            P + ' .mgga-ap-toggle input[type=checkbox]:checked::after { transform: translateX(14px) !important; }',
            /* 滑杆 */
            P + ' input[type=range] {',
            '  -webkit-appearance: none !important; appearance: none !important;',
            '  height: 18px !important; background: transparent !important; cursor: pointer !important;',
            '}',
            P + ' input[type=range]::-webkit-slider-runnable-track {',
            '  height: 4px !important; border-radius: 999px !important;',
            '  background: linear-gradient(to right,',
            '    var(--mgga-accent, #2563eb) 0%, var(--mgga-accent, #2563eb) var(--fill, 50%),',
            '    var(--ap-soft2) var(--fill, 50%), var(--ap-soft2) 100%) !important;',
            '}',
            P + ' input[type=range]::-webkit-slider-thumb {',
            '  -webkit-appearance: none !important; appearance: none !important;',
            '  width: 14px !important; height: 14px !important; margin-top: -5px !important;',
            '  border-radius: 50% !important; background: #fff !important;',
            '  border: 1px solid rgba(16,24,40,.16) !important;',
            '  box-shadow: 0 1px 4px rgba(16,24,40,.28) !important;',
            '  transition: transform .14s cubic-bezier(.2,.9,.25,1) !important;',
            '}',
            P + ' input[type=range]:active::-webkit-slider-thumb { transform: scale(1.12) !important; }',
            /* 方案：两列卡片 */
            P + ' .mgga-ap-schemes { display: grid !important; grid-template-columns: 1fr 1fr !important; gap: 7px !important; }',
            P + ' .mgga-ap-chip {',
            '  padding: 7px 9px !important; border-radius: 10px !important;',
            '  border: 1px solid var(--ap-line) !important;',
            '  background: var(--ap-card) !important;',
            '  gap: 8px !important; justify-content: flex-start !important;',
            '}',
            P + ' .mgga-ap-chip:hover { background: var(--ap-soft2) !important; transform: translateY(-1px) !important; }',
            P + ' .mgga-ap-chip[data-on="1"] {',
            '  box-shadow: 0 0 0 2px var(--mgga-accent, #2563eb) inset !important;',
            '  background: color-mix(in srgb, var(--mgga-accent, #2563eb) 10%, var(--ap-card)) !important;',
            '}',
            P + ' .mgga-ap-chip-sw { width: 24px !important; height: 24px !important; border-radius: 7px !important; flex: 0 0 24px !important; }',
            P + ' .mgga-ap-chip-nm { font-size: 12px !important; font-weight: 500 !important; color: var(--ap-fg) !important; }',
            /* 壁纸：单行 5 列紧凑缩略图（纯色无图 / 极光 / 暮色 / 陶土 / 深空），把空间让给本地多图画廊 */
            P + ' .mgga-ap-grid { grid-template-columns: repeat(5, minmax(0, 1fr)) !important; gap: 6px !important; }',
            P + ' .mgga-ap-sw {',
            '  height: 48px !important; aspect-ratio: auto !important; border-radius: 9px !important;',
            '  border: 1px solid var(--ap-line) !important; overflow: hidden !important;',
            '}',
            P + ' .mgga-ap-sw:hover { transform: translateY(-1px) !important; box-shadow: 0 8px 18px -10px rgba(16,24,40,.55) !important; }',
            P + ' .mgga-ap-sw[data-on="1"] {',
            '  box-shadow: 0 0 0 2px var(--mgga-accent, #2563eb) !important;',
            '}',
            P + ' .mgga-ap-sw[data-on="1"]::before {',
            '  content: "✓" !important; position: absolute !important; top: 3px !important; right: 3px !important; z-index: 2 !important;',
            '  width: 14px !important; height: 14px !important; border-radius: 50% !important;',
            '  display: flex !important; align-items: center !important; justify-content: center !important;',
            '  background: var(--mgga-accent, #2563eb) !important; color: #fff !important; font-size: 9px !important;',
            '  box-shadow: 0 1px 3px rgba(16,24,40,.35) !important;',
            '}',
            P + ' .mgga-ap-sw:not([data-tone="dark"])::after {',
            '  content: "" !important; position: absolute !important; left: 0 !important; right: 0 !important; bottom: 0 !important;',
            '  height: 20px !important; border-radius: 0 0 8px 8px !important;',
            '  background: linear-gradient(to top, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.74) 65%, rgba(255,255,255,0) 100%) !important;',
            '}',
            P + ' .mgga-ap-sw:not([data-tone="dark"]) span {',
            '  font-size: 11px !important; font-weight: 600 !important; bottom: 3px !important; left: 3px !important; right: 3px !important; text-align: center !important; letter-spacing: 0 !important;',
            '  color: #1d1d1f !important; text-shadow: 0 1px 0 rgba(255,255,255,0.85) !important;',
            '}',
            P + ' .mgga-ap-sw[data-tone="dark"]::after {',
            '  content: "" !important; position: absolute !important; left: 0 !important; right: 0 !important; bottom: 0 !important;',
            '  height: 20px !important; border-radius: 0 0 8px 8px !important;',
            '  background: linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.36) 65%, rgba(0,0,0,0) 100%) !important;',
            '}',
            P + ' .mgga-ap-sw[data-tone="dark"] span {',
            '  font-size: 11px !important; font-weight: 600 !important; bottom: 3px !important; left: 3px !important; right: 3px !important; text-align: center !important; letter-spacing: 0 !important;',
            '  color: #ffffff !important; text-shadow: 0 1px 2px rgba(0,0,0,0.75) !important;',
            '}',
            P + ' .mgga-ap-sw-myimg[data-empty="1"], ' + P + ' .mgga-ap-gallery[data-empty="1"] { display: none !important; }',
            /* 「我的壁纸画廊」多图缩略网格（3列紧凑排布，支持多图切换与单张删除） */
            P + ' .mgga-ap-gallery {',
            '  display: grid !important; grid-template-columns: repeat(3, 1fr) !important; gap: 8px !important;',
            '  margin: 8px 0 10px !important;',
            '}',
            P + ' .mgga-ap-gal-item {',
            '  position: relative !important; display: block !important; height: auto !important;',
            '  aspect-ratio: 16 / 10 !important; padding: 0 !important; margin: 0 !important;',
            '  border-radius: 10px !important; border: 1px solid var(--ap-line) !important;',
            '  background: var(--ap-card) !important; overflow: hidden !important; cursor: pointer !important;',
            '  transition: transform .16s cubic-bezier(.2,.9,.25,1), box-shadow .16s ease, border-color .16s ease !important;',
            '}',
            P + ' .mgga-ap-gal-item:hover { transform: translateY(-1px) !important; box-shadow: 0 6px 14px -8px rgba(16,24,40,.45) !important; }',
            P + ' .mgga-ap-gal-item[data-on="1"] {',
            '  box-shadow: 0 0 0 2px var(--mgga-accent, #2563eb) !important;',
            '  border-color: var(--mgga-accent, #2563eb) !important;',
            '}',
            P + ' .mgga-ap-gal-thumb {',
            '  position: absolute !important; inset: 0 !important;',
            '  background-size: cover !important; background-position: center !important;',
            '  background-color: var(--ap-soft) !important;',
            '}',
            P + ' .mgga-ap-gal-label {',
            '  position: absolute !important; left: 0 !important; right: 0 !important; bottom: 0 !important;',
            '  padding: 10px 6px 3px !important; font-size: 10px !important; font-weight: 600 !important;',
            '  color: #ffffff !important; text-shadow: 0 1px 2px rgba(0,0,0,0.75) !important;',
            '  background: linear-gradient(transparent, rgba(0,0,0,0.54)) !important;',
            '  white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important;',
            '  pointer-events: none !important;',
            '}',
            P + ' .mgga-ap-gal-del {',
            '  position: absolute !important; top: 4px !important; right: 4px !important;',
            '  width: 18px !important; height: 18px !important; padding: 0 !important;',
            '  border: none !important; border-radius: 999px !important;',
            '  background: rgba(0,0,0,0.58) !important; color: #ffffff !important;',
            '  font-size: 12px !important; line-height: 18px !important; text-align: center !important;',
            '  cursor: pointer !important; opacity: 0.78 !important; z-index: 2 !important;',
            '  transition: opacity .14s ease, background-color .14s ease !important;',
            '}',
            P + ' .mgga-ap-gal-item:hover .mgga-ap-gal-del, ' + P + ' .mgga-ap-gal-del:hover {',
            '  opacity: 1 !important; background: rgba(220,38,38,0.88) !important;',
            '}',
            /* 质感滤镜：3×2 卡片 */
            P + ' .mgga-ap-tex-grid { display: grid !important; grid-template-columns: repeat(3, 1fr) !important; gap: 8px !important; margin-bottom: 6px !important; }',
            P + ' .mgga-ap-tex {',
            '  position: relative !important; height: auto !important; aspect-ratio: 16 / 10 !important; border-radius: 10px !important;',
            '  border: 1px solid var(--ap-line) !important; overflow: hidden !important; cursor: pointer !important;',
            '  background: var(--ap-card) !important;',
            '  transition: transform .16s cubic-bezier(.2,.9,.25,1), box-shadow .16s ease !important;',
            '}',
            P + ' .mgga-ap-tex:hover { transform: translateY(-1px) !important; box-shadow: 0 6px 14px -8px rgba(16,24,40,.45) !important; }',
            P + ' .mgga-ap-tex[data-on="1"] { box-shadow: 0 0 0 2px var(--mgga-accent, #2563eb) !important; }',
            P + ' .mgga-ap-tex[data-on="1"]::before {',
            '  content: "✓" !important; position: absolute !important; top: 4px !important; right: 4px !important; z-index: 3 !important;',
            '  width: 15px !important; height: 15px !important; border-radius: 50% !important;',
            '  display: flex !important; align-items: center !important; justify-content: center !important;',
            '  background: var(--mgga-accent, #2563eb) !important; color: #fff !important; font-size: 9px !important;',
            '  box-shadow: 0 1px 3px rgba(16,24,40,.35) !important;',
            '}',
            P + ' .mgga-ap-tex-prev { position: absolute !important; inset: 0 !important; pointer-events: none !important; }',
            P + ' .mgga-ap-tex span {',
            '  position: absolute !important; left: 5px !important; right: 5px !important; bottom: 3px !important; z-index: 2 !important;',
            '  font-size: 10.5px !important; font-weight: 600 !important; letter-spacing: .2px !important;',
            '  color: var(--ap-fg) !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important;',
            '}',
            /* 按钮 */
            P + ' .mgga-ap-btn { height: 30px !important; padding: 0 10px !important; border-radius: 9px !important; border: 1px solid var(--ap-line) !important; background: var(--ap-card) !important; color: var(--ap-fg) !important; font-size: 12px !important; font-weight: 500 !important; white-space: nowrap !important; }',
            P + ' .mgga-ap-btn:hover { background: var(--ap-soft2) !important; }',
            P + ' .mgga-ap-btn-primary { border-color: color-mix(in srgb, var(--mgga-accent, #2563eb) 42%, var(--ap-line)) !important; background: color-mix(in srgb, var(--mgga-accent, #2563eb) 14%, var(--ap-card)) !important; }',
            P + ' .mgga-ap-mini { flex: 0 0 auto !important; height: 22px !important; padding: 0 7px !important; border-radius: 6px !important; border: 1px solid var(--ap-line) !important; background: var(--ap-card) !important; color: var(--ap-dim) !important; font-size: 10.5px !important; cursor: pointer !important; white-space: nowrap !important; }',
            P + ' .mgga-ap-mini:hover { background: var(--ap-soft2) !important; color: var(--ap-fg) !important; }',
            P + ' .mgga-ap-mini[data-on="1"] { border-color: var(--mgga-accent, #2563eb) !important; color: var(--mgga-accent, #2563eb) !important; font-weight: 600 !important; }',
            P + ' .mgga-ap-seg { display: flex !important; flex: 1 !important; gap: 6px !important; }',
            P + ' .mgga-ap-seg-btn { flex: 1 !important; height: 26px !important; border-radius: 7px !important; border: 1px solid var(--ap-line) !important; background: var(--ap-card) !important; color: var(--ap-dim) !important; font-size: 11px !important; cursor: pointer !important; white-space: nowrap !important; }',
            P + ' .mgga-ap-seg-btn[data-on="1"] { border-color: var(--mgga-accent, #2563eb) !important; color: var(--ap-fg) !important; background: color-mix(in srgb, var(--mgga-accent, #2563eb) 12%, var(--ap-card)) !important; font-weight: 600 !important; }',
            /* 第二层「高级自由度」折叠抽屉 */
            P + ' .mgga-ap-adv-toggle {',
            '  width: 100% !important; margin-top: 12px !important; padding: 8px 10px !important;',
            '  display: flex !important; align-items: center !important; justify-content: space-between !important;',
            '  border-radius: 10px !important; border: 1px solid var(--ap-line) !important;',
            '  background: var(--ap-soft) !important; color: var(--ap-fg) !important;',
            '  font-size: 12px !important; font-weight: 600 !important; cursor: pointer !important;',
            '  transition: background-color .16s ease !important;',
            '}',
            P + ' .mgga-ap-adv-toggle:hover { background: var(--ap-soft2) !important; }',
            P + ' .mgga-ap-adv-body { margin-top: 8px !important; padding-top: 4px !important; border-top: 1px dashed var(--ap-line) !important; }',
            P + ' .mgga-ap-adv-body[data-open="0"] { display: none !important; }',
            /* 自定义 CSS 与预设输入控件 */
            P + ' .mgga-ap-css-input {',
            '  width: 100% !important; min-height: 76px !important; max-height: 180px !important; resize: vertical !important;',
            '  box-sizing: border-box !important; padding: 8px 9px !important; border-radius: 9px !important;',
            '  border: 1px solid var(--ap-line) !important; background: var(--ap-input) !important;',
            '  color: var(--ap-fg) !important; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace !important;',
            '  font-size: 11px !important; line-height: 1.45 !important; outline: none !important; cursor: text !important;',
            '}',
            P + ' .mgga-ap-css-input:focus { border-color: var(--mgga-accent, #2563eb) !important; }',
            P + ' .mgga-ap-preset-name {',
            '  flex: 1 !important; min-width: 0 !important; height: 28px !important; padding: 0 9px !important;',
            '  border-radius: 8px !important; border: 1px solid var(--ap-line) !important;',
            '  background: var(--ap-input) !important; color: var(--ap-fg) !important;',
            '  font-size: 11.5px !important; outline: none !important; cursor: text !important;',
            '}',
            P + ' .mgga-ap-preset-name:focus { border-color: var(--mgga-accent, #2563eb) !important; }',
            P + ' .mgga-ap-preset-list { display: flex !important; flex-direction: column !important; gap: 6px !important; margin: 6px 0 8px !important; }',
            P + ' .mgga-ap-preset-item {',
            '  display: flex !important; align-items: center !important; gap: 6px !important;',
            '  padding: 6px 8px !important; border-radius: 8px !important;',
            '  border: 1px solid var(--ap-line) !important; background: var(--ap-card) !important;',
            '}',
            P + ' .mgga-ap-preset-title { flex: 1 !important; min-width: 0 !important; font-size: 11.5px !important; color: var(--ap-fg) !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; }',
            P + ' .mgga-ap-preset-empty { font-size: 11px !important; color: var(--ap-dim) !important; padding: 4px 2px !important; }',
            /* 提示 / 注释 */
            P + ' .mgga-ap-hint {',
            '  margin: 8px 0 2px !important; padding: 8px 10px !important; border-radius: 9px !important;',
            '  font-size: 10.5px !important; line-height: 1.55 !important;',
            '  color: #1e40af !important; background: rgba(37, 99, 235, 0.08) !important;',
            '  border: 1px solid rgba(37, 99, 235, 0.20) !important;',
            '}',
            ':root[data-mgga-dark="1"] ' + P + ' .mgga-ap-hint,',
            ':root:not([data-mgga-dark="0"]) body.theme-dark ' + P + ' .mgga-ap-hint,',
            ':root:not([data-mgga-dark="0"]) body.theme-coloured ' + P + ' .mgga-ap-hint {',
            '  color: #bfdbfe !important; background: rgba(59, 130, 246, 0.14) !important;',
            '  border-color: rgba(96, 165, 250, 0.28) !important;',
            '}',
            P + ' .mgga-ap-note { font-size: 10.5px !important; line-height: 1.55 !important; color: var(--ap-dim) !important; margin-top: 8px !important; }',
            '@media (max-width: 420px) { ' + P + ' { width: calc(100vw - 20px) !important; } }',
            /* 收起（折叠态只留标题条与状态行） */
            P + '.mgga-ap-collapsed { padding: 10px 12px !important; }',
            P + '.mgga-ap-collapsed > *:not(.mgga-ap-hd):not(.mgga-ap-top):not(.mgga-ap-status) { display: none !important; }',
            P + '.mgga-ap-collapsed .mgga-ap-hd { margin-bottom: 0 !important; padding-bottom: 6px !important; }',
            P + '.mgga-ap-collapsed .mgga-ap-top { border-bottom: none !important; padding-bottom: 2px !important; }',
            P + ' .mgga-ap-hdmain { display: flex !important; align-items: center !important; gap: 6px !important; cursor: pointer !important; flex: 1 !important; min-width: 0 !important; user-select: none !important; }',
            P + ' .mgga-ap-chev { font-size: 12px !important; color: var(--ap-dim, #6b7280) !important; transition: transform .18s ease !important; }',
            P + '.mgga-ap-collapsed .mgga-ap-chev { transform: rotate(-90deg) !important; }',
            P + ' .mgga-ap-close {',
            '  width: 26px !important; height: 26px !important; border-radius: 8px !important;',
            '  display: flex !important; align-items: center !important; justify-content: center !important;',
            '  border: 1px solid var(--ap-line, rgba(17,24,39,0.10)) !important;',
            '  background: var(--ap-card, rgba(255,255,255,0.7)) !important;',
            '  color: var(--ap-fg, #1d1d1f) !important; font-size: 13px !important;',
            '}',
            P + ' .mgga-ap-close:hover { background: var(--ap-soft2, rgba(17,24,39,0.10)) !important; }'
        ];
    }

    // ---------- 样式 ----------
    function ensureStyle() {
        var existing = document.getElementById(STYLE_ID);
        var CSS = [
            /* 壁纸层与独立质感滤镜层：负 z-index + 不吃事件；html/body 变透明后可见 */
            '#' + LAYER_ID + ' {',
            '  position: fixed !important;',
            '  inset: 0 !important;',
            '  z-index: -2 !important;',
            '  pointer-events: none !important;',
            '  overflow: hidden !important;',
            '  contain: strict !important;',
            '}',
            '#' + TEXTURE_LAYER_ID + ' {',
            '  position: fixed !important;',
            '  inset: 0 !important;',
            '  z-index: -1 !important;',
            '  pointer-events: none !important;',
            '  overflow: hidden !important;',
            '  contain: strict !important;',
            '}',
            /* [A-18] 保护 2.38.0 官方节日雪花层（z-[2]）与隐藏雪花按钮（z-[3]）不被壁纸/玻璃规则遮挡或隐藏 */
            'html body.mgga-appearance-on [data-testid="holiday-snow-overlay"],',
            'html body[data-agy-theme].mgga-appearance-on [data-testid="holiday-snow-overlay"],',
            'html body.mgga-appearance-on .holiday-snow-overlay,',
            'html body[data-agy-theme].mgga-appearance-on .holiday-snow-overlay {',
            '  pointer-events: none !important;',
            '  background: transparent !important;',
            '}',
            'html body.mgga-appearance-on [data-testid="holiday-frost-dismiss-button"],',
            'html body[data-agy-theme].mgga-appearance-on [data-testid="holiday-frost-dismiss-button"],',
            'html body.mgga-appearance-on .holiday-frost-dismiss-button,',
            'html body[data-agy-theme].mgga-appearance-on .holiday-frost-dismiss-button {',
            '  pointer-events: auto !important;',
            '}',
            '#' + LAYER_ID + ' .mgga-wp-img {',
            '  position: absolute !important;',
            '  inset: var(--mgga-wp-inset, 0px) !important;',
            '  background-position: center center !important;',
            '  transform-origin: center center !important;',
            '}',
            '#' + LAYER_ID + ' .mgga-wp-veil {',
            '  position: absolute !important;',
            '  inset: 0 !important;',
            '}',
            'body.mgga-appearance-on.mgga-main-ui:not(.mgga-surface-opaque) { --window-bg: transparent !important; }',
            'body.mgga-appearance-on.mgga-main-ui:not(.mgga-surface-opaque) div.h-screen.w-screen,',
            'body.mgga-appearance-on:not(.mgga-surface-opaque) .agy-shell,',
            'body.mgga-appearance-on:not(.mgga-surface-opaque) .agy-inset-shell,',
            'body.mgga-appearance-on:not(.mgga-surface-opaque) .agy-inset-shell > div.border-border {',
            '  background: transparent !important;',
            '  background-color: transparent !important;',
            '  background-image: none !important;',
            '  backdrop-filter: none !important;',
            '  -webkit-backdrop-filter: none !important;',
            '}',
            'body.mgga-appearance-on.mgga-surface-opaque.mgga-main-ui { --window-bg: var(--shell, var(--background)) !important; }',
            'body.mgga-appearance-on.mgga-surface-opaque.mgga-main-ui div.h-screen.w-screen,',
            'body.mgga-appearance-on.mgga-surface-opaque .agy-shell,',
            'body.mgga-appearance-on.mgga-surface-opaque .agy-inset-shell {',
            '  background: var(--shell, var(--background)) !important;',
            '  background-color: var(--shell, var(--background)) !important;',
            '  background-image: none !important;',
            '  backdrop-filter: none !important;',
            '  -webkit-backdrop-filter: none !important;',
            '}',
            'body.mgga-appearance-on.mgga-surface-opaque #' + LAYER_ID + ',',
            'body.mgga-appearance-on.mgga-surface-opaque #' + TEXTURE_LAYER_ID + ' {',
            '  display: none !important;',
            '}',
            /* [A-11 / A-19] 全透明档位统一外壳与圆角外框：仅在半透态（:not(.mgga-surface-opaque)）给真正带 12px 圆角的外层主卡片与侧栏内容区投射 24px 外框阴影，纯色不透明档位外壳本身已实心无需阴影；同时将窗格标题栏与侧栏顶部页签条抬升至 z-index: 2，杜绝阴影向上遮挡「打开 IDE」与面包屑 */
            'body.mgga-appearance-on.mgga-main-ui .agy-shell > div.shrink-0,',
            'body.mgga-appearance-on.mgga-main-ui [data-testid="sidebar-split"] > .w-\\[1px\\] {',
            '  background: var(--mgga-bg-sidebar) !important;',
            '  background-color: var(--mgga-bg-sidebar) !important;',
            '  background-image: none !important;',
            '}',
            'body.mgga-appearance-on.mgga-main-ui:not(.mgga-surface-opaque) .agy-inset-shell [data-testid="sidebar-split"] div:has(> div.flex-1.min-h-0.flex.flex-col:not(.overflow-y-auto)):not([role="navigation"]):not(.group\\/pane),',
            'body.mgga-appearance-on.mgga-main-ui:not(.mgga-surface-opaque) .agy-inset-shell div:has(> div.flex-grow.basis-0.overflow-hidden) {',
            '  overflow: hidden !important;',
            '}',
            'body.mgga-appearance-on.mgga-main-ui:not(.mgga-surface-opaque) .agy-inset-shell [data-testid="sidebar-split"] div.browser-hole-opaque > div.flex-1.min-h-0.flex.flex-col:not(.overflow-y-auto):not(.browser-hole-opaque),',
            'body.mgga-appearance-on.mgga-main-ui:not(.mgga-surface-opaque) .agy-inset-shell div.flex-grow.basis-0.overflow-hidden {',
            '  box-shadow: 0 0 0 24px var(--mgga-bg-sidebar) !important;',
            '}',
            'body.mgga-appearance-on.mgga-main-ui .agy-inset-shell div.flex-grow.basis-0.overflow-hidden {',
            '  position: relative !important;',
            '  z-index: 0 !important;',
            '}',
            'body.mgga-appearance-on.mgga-main-ui .agy-inset-shell div:has(> div.flex-grow.basis-0.overflow-hidden) > div.shrink-0 {',
            '  position: relative !important;',
            '  z-index: 2 !important;',
            '}',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar .overflow-y-auto,',
            'html body.mgga-appearance-on [data-testid="sidebar-split"] > [role="navigation"] .overflow-y-auto,',
            'html body.mgga-appearance-on.mgga-main-ui .agy-inset-shell [data-testid="sidebar-split"] .group\\/pane .flex-1.min-h-0.flex.flex-col,',
            'html body.mgga-appearance-on.mgga-main-ui .agy-inset-shell [data-testid="sidebar-split"] div[class*="group/pane"] .flex-1.min-h-0.flex.flex-col,',
            'html body.mgga-appearance-on.mgga-main-ui .agy-inset-shell [data-testid="conversation-view"] .flex-1.min-h-0.flex.flex-col,',
            'body.mgga-appearance-on .group\\/pane .flex-1.min-h-0.flex.flex-col {',
            '  box-shadow: none !important;',
            '}',
            'body.mgga-appearance-on .agy-inset-shell > div.absolute.right-0.z-50 [class*="bg-[var(--shell-canvas)]"],',
            'body.mgga-appearance-on .agy-inset-shell div[class*="bg-[var(--shell-canvas)]"]:has(> [data-testid="toggle-aux-sidebar"]) {',
            '  background: transparent !important;',
            '  background-color: transparent !important;',
            '}',
            'body.mgga-appearance-on .agy-inset-shell div.border-border:has(> .group\\/pane),',
            'body.mgga-appearance-on .agy-inset-shell div.border-border:has(> div[class*="group/pane"]) {',
            '  background-image: none !important;',
            '}',
            /* 侧边栏单层透出：外层承载 var(--mgga-bg-sidebar) + 可控全屏磨砂（默认 none 保高清背景），内部全打通 transparent */
            'html body.mgga-appearance-on [data-testid="sidebar-split"] > [role="navigation"],',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar,',
            'html body.mgga-appearance-on div[style*="container-type"] > div.flex:first-child {',
            '  background: var(--mgga-bg-sidebar) !important;',
            '  background-color: var(--mgga-bg-sidebar) !important;',
            '  background-image: none !important;',
            '  backdrop-filter: var(--mgga-surface-blur, none) !important;',
            '  -webkit-backdrop-filter: var(--mgga-surface-blur, none) !important;',
            '}',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar .bg-sidebar,',
            'html body.mgga-appearance-on [data-testid="sidebar-split"] > [role="navigation"] .bg-sidebar,',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar [data-testid="section-header"],',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar [data-testid="section-header"] .bg-sidebar,',
            'html body.mgga-appearance-on [data-testid="sidebar-split"] > [role="navigation"] [data-testid="section-header"],',
            'html body.mgga-appearance-on [data-testid="sidebar-split"] > [role="navigation"] [data-testid="section-header"] .bg-sidebar,',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar .group\\/section-header,',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar [data-testid="project-header"],',
            'html body.mgga-appearance-on [data-testid="sidebar-split"] > [role="navigation"] [data-testid="project-header"],',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar [data-testid="conversation-list-sidebar"],',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar [data-testid="conversation-list-sidebar"] .sticky,',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar .agy-sidebar-row:not([data-selected="true"]):not(:hover),',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar .agy-sidebar-row .agy-row-actions,',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar .agy-sidebar-row .agy-row-actions::before,',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar .agy-sidebar-row .agy-row-shortcut-badge,',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar .agy-sidebar-row .agy-row-shortcut-badge::before {',
            '  background: transparent !important;',
            '  background-color: transparent !important;',
            '  background-image: none !important;',
            '  backdrop-filter: none !important;',
            '  -webkit-backdrop-filter: none !important;',
            '}',
            /* [A-20] 半透模式下禁用侧边栏分区头（如「项目列表」）sticky 悬停，随列表自然滚动，避免透明底浮在项目行文字/图标上造成重叠；精准限定 [style*="position: sticky"]，绝不误伤 position: absolute 虚拟列表项（项目头与未吸顶的「会话列表」） */
            'html body.mgga-appearance-on:not(.mgga-surface-opaque) div[data-testid="conversation-list-sidebar"] > div.w-full.relative > div.bg-sidebar[style*="position: sticky"],',
            'html body.mgga-appearance-on:not(.mgga-surface-opaque) div[data-testid="conversation-list-sidebar"] div.bg-sidebar[style*="position: sticky"]:has(> [data-testid="section-header"]) {',
            '  position: static !important;',
            '}',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar [data-testid="project-header"]:hover,',
            'html body.mgga-appearance-on [data-testid="sidebar-split"] > [role="navigation"] [data-testid="project-header"]:hover,',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar .agy-sidebar-row:hover {',
            '  background: color-mix(in srgb, var(--foreground) 7%, transparent) !important;',
            '  background-color: color-mix(in srgb, var(--foreground) 7%, transparent) !important;',
            '  --row-bg: transparent !important;',
            '}',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar .agy-sidebar-row[data-selected="true"],',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar .agy-sidebar-row.bg-sidebar-secondary {',
            '  background: color-mix(in srgb, var(--foreground) 11%, transparent) !important;',
            '  background-color: color-mix(in srgb, var(--foreground) 11%, transparent) !important;',
            '  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--foreground) 10%, transparent) !important;',
            '  --row-bg: transparent !important;',
            '}',
            /* [A-17 & A-18] 侧边栏/历史会话行悬停操作区防重叠：同步覆盖 2.38.0 body[data-agy-theme] 高优先级选择器，改为 hover/focus-visible/菜单展开时让操作区参与 flex 流压缩长标题省略号，零重叠零白条零高度抖动 */
            'html body.mgga-appearance-on :is(.agy-sidebar-row, [data-testid="conversation-row-history"]) .agy-row-actions,',
            'html body[data-agy-theme].mgga-appearance-on :is(.agy-sidebar-row, [data-testid="conversation-row-history"]) .agy-row-actions,',
            'html body.mgga-appearance-on :is(.agy-sidebar-row, [data-testid="conversation-row-history"]) .agy-row-actions::before,',
            'html body[data-agy-theme].mgga-appearance-on :is(.agy-sidebar-row, [data-testid="conversation-row-history"]) .agy-row-actions::before {',
            '  background: transparent !important;',
            '  background-color: transparent !important;',
            '  background-image: none !important;',
            '  backdrop-filter: none !important;',
            '  -webkit-backdrop-filter: none !important;',
            '}',
            'html body.mgga-appearance-on :is(.agy-sidebar-row, [data-testid="conversation-row-history"]) > div.min-w-0,',
            'html body[data-agy-theme].mgga-appearance-on :is(.agy-sidebar-row, [data-testid="conversation-row-history"]) > div.min-w-0 {',
            '  flex: 1 1 0% !important;',
            '  min-width: 0 !important;',
            '  overflow: hidden !important;',
            '}',
            'html body.mgga-appearance-on :is(.agy-sidebar-row, [data-testid="conversation-row-history"]) .truncate,',
            'html body[data-agy-theme].mgga-appearance-on :is(.agy-sidebar-row, [data-testid="conversation-row-history"]) .truncate {',
            '  min-width: 0 !important;',
            '  overflow: hidden !important;',
            '  text-overflow: ellipsis !important;',
            '  white-space: nowrap !important;',
            '}',
            'html body.mgga-appearance-on :is(.agy-sidebar-row, [data-testid="conversation-row-history"]):is(:hover, :focus-visible, :has(:focus-visible), :has([aria-expanded="true"]), :has([data-popup-open]), :has([data-state="open"])) .agy-row-status,',
            'html body[data-agy-theme].mgga-appearance-on :is(.agy-sidebar-row, [data-testid="conversation-row-history"]):is(:hover, :focus-visible, :has(:focus-visible), :has([aria-expanded="true"]), :has([data-popup-open]), :has([data-state="open"])) .agy-row-status {',
            '  display: none !important;',
            '}',
            'html body.mgga-appearance-on :is(.agy-sidebar-row, [data-testid="conversation-row-history"]):is(:hover, :focus-visible, :has(:focus-visible), :has([aria-expanded="true"]), :has([data-popup-open]), :has([data-state="open"])) .agy-row-actions,',
            'html body[data-agy-theme].mgga-appearance-on :is(.agy-sidebar-row, [data-testid="conversation-row-history"]):is(:hover, :focus-visible, :has(:focus-visible), :has([aria-expanded="true"]), :has([data-popup-open]), :has([data-state="open"])) .agy-row-actions {',
            '  position: relative !important;',
            '  top: auto !important;',
            '  bottom: auto !important;',
            '  left: auto !important;',
            '  right: auto !important;',
            '  padding-left: 0 !important;',
            '  margin-right: -4px !important;',
            '  height: 20px !important;',
            '  flex-shrink: 0 !important;',
            '  overflow: visible !important;',
            '  opacity: 1 !important;',
            '}',
            'html body.mgga-appearance-on :is(.agy-sidebar-row, [data-testid="conversation-row-history"]):is(:hover, :focus-visible, :has(:focus-visible), :has([aria-expanded="true"]), :has([data-popup-open]), :has([data-state="open"])) .agy-row-actions::before,',
            'html body[data-agy-theme].mgga-appearance-on :is(.agy-sidebar-row, [data-testid="conversation-row-history"]):is(:hover, :focus-visible, :has(:focus-visible), :has([aria-expanded="true"]), :has([data-popup-open]), :has([data-state="open"])) .agy-row-actions::before {',
            '  display: none !important;',
            '}',
            'html body.mgga-appearance-on [data-sidebar-modifier-held="true"] .agy-sidebar-row:not(:hover):not(:has(:focus-visible)) .agy-row-status,',
            'html body[data-agy-theme].mgga-appearance-on [data-sidebar-modifier-held="true"] .agy-sidebar-row:not(:hover):not(:has(:focus-visible)) .agy-row-status {',
            '  display: none !important;',
            '}',
            'html body.mgga-appearance-on [data-sidebar-modifier-held="true"] .agy-sidebar-row:not(:hover):not(:has(:focus-visible)) .agy-row-shortcut-badge,',
            'html body[data-agy-theme].mgga-appearance-on [data-sidebar-modifier-held="true"] .agy-sidebar-row:not(:hover):not(:has(:focus-visible)) .agy-row-shortcut-badge {',
            '  position: relative !important;',
            '  top: auto !important;',
            '  bottom: auto !important;',
            '  left: auto !important;',
            '  right: auto !important;',
            '  padding-left: 0 !important;',
            '  flex-shrink: 0 !important;',
            '}',
            'html body.mgga-appearance-on [data-sidebar-modifier-held="true"] .agy-sidebar-row:not(:hover):not(:has(:focus-visible)) .agy-row-shortcut-badge::before,',
            'html body[data-agy-theme].mgga-appearance-on [data-sidebar-modifier-held="true"] .agy-sidebar-row:not(:hover):not(:has(:focus-visible)) .agy-row-shortcut-badge::before {',
            '  display: none !important;',
            '}',
            /* [P0-2] 破除 .group/pane 多层嵌套实底与发雾源：大面积背景层默认 backdrop-filter: none，仅随 surfaceBlur 调节 */
            'body.mgga-appearance-on .group\\/pane,',
            'body.mgga-appearance-on div[class*="group/pane"],',
            'html.dark body.mgga-appearance-on .group\\/pane,',
            'html.dark body.mgga-appearance-on div[class*="group/pane"],',
            'body.theme-dark.mgga-appearance-on .group\\/pane,',
            'body.theme-dark.mgga-appearance-on div[class*="group/pane"] {',
            '  background: var(--mgga-bg-chat) !important;',
            '  backdrop-filter: var(--mgga-surface-blur, none) !important;',
            '  -webkit-backdrop-filter: var(--mgga-surface-blur, none) !important;',
            '}',
            /* [A-28] 右侧辅助/产物/文件预览面板统一承接 --mgga-surface-blur，消除与左侧 .group/pane 之间的“楚河汉界”磨砂断层（仅外层单层生效，绝不与嵌套 .group/pane 叠加双模糊） */
            'body.mgga-appearance-on [data-testid="aux-pane-split"] > div:last-child .flex-col.browser-hole-ancestor:not(:has(.group\\/pane)),',
            'html.dark body.mgga-appearance-on [data-testid="aux-pane-split"] > div:last-child .flex-col.browser-hole-ancestor:not(:has(.group\\/pane)),',
            'body.theme-dark.mgga-appearance-on [data-testid="aux-pane-split"] > div:last-child .flex-col.browser-hole-ancestor:not(:has(.group\\/pane)) {',
            '  background: var(--mgga-bg-chat) !important;',
            '  backdrop-filter: var(--mgga-surface-blur, none) !important;',
            '  -webkit-backdrop-filter: var(--mgga-surface-blur, none) !important;',
            '}',
            'body.mgga-appearance-on .group\\/pane .h-full.w-full.overflow-hidden,',
            'body.mgga-appearance-on .group\\/pane .relative.flex.h-full,',
            'body.mgga-appearance-on .group\\/pane [data-testid="overview-panel-host"],',
            'body.mgga-appearance-on .group\\/pane [data-testid="conversation-view"],',
            'body.mgga-appearance-on .group\\/pane .md-table-bleed,',
            'body.mgga-appearance-on .group\\/pane .overflow-y-auto,',
            'body.mgga-appearance-on div[class*="group/pane"] div[class*="group/pane"],',
            'html.dark body.mgga-appearance-on .group\\/pane .h-full.w-full.overflow-hidden,',
            'html.dark body.mgga-appearance-on .group\\/pane .relative.flex.h-full,',
            'html.dark body.mgga-appearance-on .group\\/pane .md-table-bleed,',
            'html.dark body.mgga-appearance-on .group\\/pane .overflow-y-auto,',
            'body.theme-dark.mgga-appearance-on .group\\/pane .h-full.w-full.overflow-hidden,',
            'body.theme-dark.mgga-appearance-on .group\\/pane .relative.flex.h-full,',
            'body.theme-dark.mgga-appearance-on .group\\/pane .md-table-bleed,',
            'body.theme-dark.mgga-appearance-on .group\\/pane .overflow-y-auto {',
            '  background: transparent !important;',
            '  background-color: transparent !important;',
            '  background-image: none !important;',
            '  backdrop-filter: none !important;',
            '  -webkit-backdrop-filter: none !important;',
            '}',
            'body.mgga-appearance-on .md-sticky-message-bleed,',
            'body.mgga-appearance-on .md-sticky-message-bleed::before,',
            'body.mgga-appearance-on .md-sticky-message-bleed::after {',
            '  background: transparent !important;',
            '  backdrop-filter: none !important;',
            '  -webkit-backdrop-filter: none !important;',
            '}',
            /* [P0-4 & A-6] 浮层与设置弹窗分级玻璃体系 */
            /* 0) Base UI 定位外框永远保持纯透明无边框无模糊，避免阻断嵌套子菜单 backdrop-filter */
            'body.mgga-appearance-on [data-base-ui-portal] [role="presentation"],',
            'body.mgga-appearance-on [role="presentation"][data-nested] {',
            '  background: transparent !important;',
            '  background-color: transparent !important;',
            '  border: none !important;',
            '  box-shadow: none !important;',
            '  backdrop-filter: none !important;',
            '  -webkit-backdrop-filter: none !important;',
            '}',
            /* 1) 一级弹出菜单：把模糊放在 ::before 伪元素上，避免父层成为 Backdrop Root 导致二级子菜单失去模糊 */
            'body.mgga-appearance-on [role="menu"]:not([data-nested]),',
            'body.mgga-appearance-on [data-radix-menu-content]:not([data-nested]),',
            'body.mgga-appearance-on [role="listbox"]:not([data-nested]) {',
            '  position: relative !important;',
            '  background: transparent !important;',
            '  background-color: transparent !important;',
            '  backdrop-filter: none !important;',
            '  -webkit-backdrop-filter: none !important;',
            '  animation: none !important;',
            '  color: var(--foreground) !important;',
            '  border: 1px solid var(--mgga-glass-control-border, var(--mgga-border-hairline, var(--border))) !important;',
            '  box-shadow: inset 0 1px 0 var(--mgga-glass-hi, rgba(255,255,255,0.22)), 0 12px 34px -10px rgba(0,0,0,0.28) !important;',
            '}',
            'body.mgga-appearance-on [role="menu"]:not([data-nested])::before,',
            'body.mgga-appearance-on [data-radix-menu-content]:not([data-nested])::before,',
            'body.mgga-appearance-on [role="listbox"]:not([data-nested])::before {',
            '  content: "" !important;',
            '  position: absolute !important;',
            '  inset: 0 !important;',
            '  z-index: -1 !important;',
            '  border-radius: inherit !important;',
            '  pointer-events: none !important;',
            '  background: var(--mgga-glass-popover-bg, rgba(250, 251, 253, 0.80)) !important;',
            '  backdrop-filter: blur(20px) saturate(1.4) !important;',
            '  -webkit-backdrop-filter: blur(20px) saturate(1.4) !important;',
            '}',
            /* 2) 二级/嵌套子菜单、右键菜单、权限菜单、用量明细、Tooltip 等所有轻量弹出层统一磨砂玻璃 */
            'body.mgga-appearance-on [role="menu"][data-nested],',
            'body.mgga-appearance-on [data-radix-menu-content][data-nested],',
            'body.mgga-appearance-on [role="listbox"][data-nested],',
            'body.mgga-appearance-on [data-nested][data-side]:not([role="presentation"]),',
            'body.mgga-appearance-on [role="tooltip"],',
            'body.mgga-appearance-on [data-radix-popper-content-wrapper] > *:not([role="dialog"]):not([role="presentation"]),',
            'body.mgga-appearance-on .surface-glass:not([role="dialog"]):not(.surface-opaque):not([role="presentation"]):not([role="menu"]:not([data-nested])):not([role="listbox"]:not([data-nested])):not([data-radix-menu-content]:not([data-nested])) {',
            '  background: var(--mgga-glass-popover-bg, rgba(250, 251, 253, 0.80)) !important;',
            '  background-color: var(--mgga-glass-popover-bg, rgba(250, 251, 253, 0.80)) !important;',
            '  color: var(--foreground) !important;',
            '  border: 1px solid var(--mgga-glass-control-border, var(--mgga-border-hairline, var(--border))) !important;',
            '  box-shadow: inset 0 1px 0 var(--mgga-glass-hi, rgba(255,255,255,0.22)), 0 12px 34px -10px rgba(0,0,0,0.28) !important;',
            '  backdrop-filter: blur(20px) saturate(1.4) !important;',
            '  -webkit-backdrop-filter: blur(20px) saturate(1.4) !important;',
            '}',
            /* 3) 设置大弹窗与模态框重保护：>= 0.94 高实底阻断背后聊天正文透字叠字 */
            'body.mgga-appearance-on [role="dialog"],',
            'body.mgga-appearance-on .surface-opaque {',
            '  background: rgba(250, 251, 253, 0.95) !important;',
            '  background-color: rgba(250, 251, 253, 0.95) !important;',
            '  color: var(--foreground) !important;',
            '  border: 1px solid var(--mgga-glass-control-border, var(--mgga-border-hairline, var(--border))) !important;',
            '  box-shadow: 0 20px 56px -12px rgba(0,0,0,0.32) !important;',
            '  backdrop-filter: blur(20px) saturate(1.2) !important;',
            '  -webkit-backdrop-filter: blur(20px) saturate(1.2) !important;',
            '  --background: rgba(250, 251, 253, 0.95);',
            '  --card: rgba(255, 255, 255, 0.96);',
            '  --popover: rgba(250, 251, 253, 0.95);',
            '  --sidebar: rgba(243, 245, 249, 0.96);',
            '  --sidebar-bg: rgba(243, 245, 249, 0.96);',
            '}',
            'body.mgga-appearance-on [role="dialog"] .bg-card,',
            'body.mgga-appearance-on [role="dialog"] .bg-background {',
            '  background-color: rgba(255, 255, 255, 0.96) !important;',
            '  backdrop-filter: none !important;',
            '  -webkit-backdrop-filter: none !important;',
            '}',
            'body.mgga-appearance-on [role="dialog"] .bg-sidebar {',
            '  background-color: rgba(243, 245, 249, 0.96) !important;',
            '  backdrop-filter: none !important;',
            '  -webkit-backdrop-filter: none !important;',
            '}',
            ':root[data-mgga-dark="1"] body.mgga-appearance-on [role="dialog"],',
            ':root[data-mgga-dark="1"] body.mgga-appearance-on .surface-opaque,',
            ':root:not([data-mgga-dark="0"]) body.theme-dark.mgga-appearance-on [role="dialog"],',
            ':root:not([data-mgga-dark="0"]) body.theme-dark.mgga-appearance-on .surface-opaque,',
            ':root:not([data-mgga-dark="0"]) body.theme-coloured.mgga-appearance-on [role="dialog"],',
            ':root:not([data-mgga-dark="0"]) body.theme-coloured.mgga-appearance-on .surface-opaque {',
            '  background: rgba(22, 24, 30, 0.95) !important;',
            '  background-color: rgba(22, 24, 30, 0.95) !important;',
            '  --background: rgba(22, 24, 30, 0.95);',
            '  --card: rgba(30, 33, 41, 0.96);',
            '  --popover: rgba(26, 28, 36, 0.95);',
            '  --sidebar: rgba(18, 20, 26, 0.96);',
            '  --sidebar-bg: rgba(18, 20, 26, 0.96);',
            '}',
            ':root[data-mgga-dark="1"] body.mgga-appearance-on [role="dialog"] .bg-card,',
            ':root[data-mgga-dark="1"] body.mgga-appearance-on [role="dialog"] .bg-background,',
            ':root:not([data-mgga-dark="0"]) body.theme-dark.mgga-appearance-on [role="dialog"] .bg-card,',
            ':root:not([data-mgga-dark="0"]) body.theme-dark.mgga-appearance-on [role="dialog"] .bg-background,',
            ':root:not([data-mgga-dark="0"]) body.theme-coloured.mgga-appearance-on [role="dialog"] .bg-card,',
            ':root:not([data-mgga-dark="0"]) body.theme-coloured.mgga-appearance-on [role="dialog"] .bg-background {',
            '  background-color: rgba(30, 33, 41, 0.96) !important;',
            '}',
            ':root[data-mgga-dark="1"] body.mgga-appearance-on [role="dialog"] .bg-sidebar,',
            ':root:not([data-mgga-dark="0"]) body.theme-dark.mgga-appearance-on [role="dialog"] .bg-sidebar,',
            ':root:not([data-mgga-dark="0"]) body.theme-coloured.mgga-appearance-on [role="dialog"] .bg-sidebar {',
            '  background-color: rgba(18, 20, 26, 0.96) !important;',
            '}',
            'body.mgga-appearance-on [role="menuitem"],',
            'body.mgga-appearance-on [role="menuitemradio"],',
            'body.mgga-appearance-on [role="option"] {',
            '  color: var(--foreground) !important;',
            '}',
            /* [A-22] 浅色宿主配深色壁纸 / 浅色文字模式（data-mgga-light-text="1"）：浮层菜单、子菜单、Tooltip 与弹窗统一切为深色磨砂玻璃，彻底消除白字白底 */
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="menu"]:not([data-nested]),',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [data-radix-menu-content]:not([data-nested]),',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="listbox"]:not([data-nested]) {',
            '  color: #F2F4F8 !important;',
            '  --foreground: #F2F4F8;',
            '  --popover-foreground: #F2F4F8;',
            '  --secondary-foreground: rgba(242, 244, 248, 0.88);',
            '  --muted-foreground: rgba(242, 244, 248, 0.68);',
            '  --mgga-text-muted: rgba(242, 244, 248, 0.68);',
            '  --border: rgba(255, 255, 255, 0.14);',
            '  border-color: rgba(255, 255, 255, 0.14) !important;',
            '  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 14px 36px -10px rgba(0, 0, 0, 0.55) !important;',
            '}',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="menu"]:not([data-nested])::before,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [data-radix-menu-content]:not([data-nested])::before,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="listbox"]:not([data-nested])::before {',
            '  background: rgba(22, 24, 30, 0.88) !important;',
            '  backdrop-filter: blur(22px) saturate(1.3) !important;',
            '  -webkit-backdrop-filter: blur(22px) saturate(1.3) !important;',
            '}',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="menu"][data-nested],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [data-radix-menu-content][data-nested],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="listbox"][data-nested],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [data-nested][data-side]:not([role="presentation"]),',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="tooltip"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [data-radix-popper-content-wrapper] > *:not([role="dialog"]):not([role="presentation"]),',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [data-base-ui-portal] .agy-overlay:not([role="menu"]:not([data-nested])):not([role="dialog"]):not([role="presentation"]),',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on .surface-glass:not([role="dialog"]):not(.surface-opaque):not([role="presentation"]):not([role="menu"]:not([data-nested])):not([role="listbox"]:not([data-nested])):not([data-radix-menu-content]:not([data-nested])) {',
            '  background: rgba(22, 24, 30, 0.88) !important;',
            '  background-color: rgba(22, 24, 30, 0.88) !important;',
            '  color: #F2F4F8 !important;',
            '  --foreground: #F2F4F8;',
            '  --popover-foreground: #F2F4F8;',
            '  --secondary-foreground: rgba(242, 244, 248, 0.88);',
            '  --muted-foreground: rgba(242, 244, 248, 0.68);',
            '  --mgga-text-muted: rgba(242, 244, 248, 0.68);',
            '  --border: rgba(255, 255, 255, 0.14);',
            '  border: 1px solid rgba(255, 255, 255, 0.14) !important;',
            '  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 14px 36px -10px rgba(0, 0, 0, 0.55) !important;',
            '  backdrop-filter: blur(22px) saturate(1.3) !important;',
            '  -webkit-backdrop-filter: blur(22px) saturate(1.3) !important;',
            '}',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="menuitem"]:hover,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="menuitem"][data-highlighted],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="menuitem"][data-popup-open],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="menuitemradio"]:hover,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="menuitemradio"][data-highlighted],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="option"]:hover,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="option"][data-highlighted],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on .agy-overlay-item:hover,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on .agy-overlay-item[data-highlighted],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on .agy-overlay-item[data-popup-open] {',
            '  background-color: rgba(255, 255, 255, 0.10) !important;',
            '  color: #F2F4F8 !important;',
            '}',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on .surface-opaque {',
            '  background: rgba(24, 26, 32, 0.96) !important;',
            '  background-color: rgba(24, 26, 32, 0.96) !important;',
            '  color: #F2F4F8 !important;',
            '  border-color: rgba(255, 255, 255, 0.14) !important;',
            '  --background: rgba(24, 26, 32, 0.96);',
            '  --card: rgba(32, 35, 44, 0.96);',
            '  --popover: rgba(26, 28, 36, 0.96);',
            '  --sidebar: rgba(18, 20, 26, 0.96);',
            '  --sidebar-bg: rgba(18, 20, 26, 0.96);',
            '  --secondary: rgba(255, 255, 255, 0.14);',
            '  --secondary-foreground: rgba(242, 244, 248, 0.88);',
            '  --muted: rgba(255, 255, 255, 0.08);',
            '  --accent: rgba(255, 255, 255, 0.12);',
            '  --accent-foreground: #F2F4F8;',
            '  --border: rgba(255, 255, 255, 0.14);',
            '  --foreground: #F2F4F8;',
            '  --popover-foreground: #F2F4F8;',
            '  --muted-foreground: rgba(242, 244, 248, 0.68);',
            '}',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] .bg-card,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] .bg-background {',
            '  background-color: rgba(32, 35, 44, 0.96) !important;',
            '}',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] .bg-sidebar {',
            '  background-color: rgba(18, 20, 26, 0.96) !important;',
            '}',
            /* [A-25] 设置弹窗（[role="dialog"]）在 data-mgga-light-text="1" 下的分段控件/选中胶囊与高对比度护栏：修复选中胶囊白底白字 */
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] [data-slot="toggle-group"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] [role="radiogroup"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] [role="tablist"] {',
            '  background: rgba(255, 255, 255, 0.06) !important;',
            '  background-color: rgba(255, 255, 255, 0.06) !important;',
            '  border-color: rgba(255, 255, 255, 0.14) !important;',
            '}',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] [data-slot="toggle-group"] button:not([data-pressed]):not([aria-pressed="true"]) {',
            '  background: transparent !important;',
            '  background-color: transparent !important;',
            '  color: rgba(242, 244, 248, 0.72) !important;',
            '}',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] [data-slot="toggle-group"] button:not([data-pressed]):not([aria-pressed="true"]):hover {',
            '  color: #ffffff !important;',
            '}',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] [data-slot="toggle-group"] button[data-pressed],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] [data-slot="toggle-group"] button[aria-pressed="true"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] [role="radio"][aria-checked="true"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] [role="tab"][aria-selected="true"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] button[aria-pressed="true"]:not([role="switch"]):not([role="checkbox"]),',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] button[data-pressed]:not([role="switch"]):not([role="checkbox"]),',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] [data-state="active"]:not([role="switch"]):not([role="checkbox"]),',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] [data-state="checked"]:not([role="switch"]):not([role="checkbox"]),',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] [data-checked]:not([role="switch"]):not([role="checkbox"]),',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] [data-active]:not([role="switch"]):not([role="checkbox"]),',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] [data-slot="toggle-group"] [class*="bg-white"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] [role="tablist"] [class*="bg-white"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] [role="radiogroup"] [class*="bg-white"] {',
            '  background: rgba(255, 255, 255, 0.18) !important;',
            '  background-color: rgba(255, 255, 255, 0.18) !important;',
            '  color: #ffffff !important;',
            '  border: 1px solid rgba(255, 255, 255, 0.22) !important;',
            '  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35) !important;',
            '}',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] [class*="bg-white"]:not([class*="bg-white/"]):not([data-slot="toggle-group"] *):not([role="tablist"] *):not([role="radiogroup"] *):not([data-pressed]):not([aria-pressed="true"]):not([aria-selected="true"]):not([data-state="active"]):not([data-state="checked"]),',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] [class*="bg-foreground"]:not([class*="bg-foreground/"]) {',
            '  color: #18181B !important;',
            '}',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="dialog"] [class*="bg-primary"]:not([class*="bg-primary/"]) {',
            '  color: var(--primary-foreground, #ffffff) !important;',
            '}',
            'body.mgga-appearance-on .text-muted-foreground:not(#mgga-appearance-panel *):not(pre *):not(.shiki *):not([data-testid="send-button"]):not([data-testid="send-button"] *),',
            'body.mgga-appearance-on [class*="muted-foreground"]:not(#mgga-appearance-panel *):not(pre *):not(.shiki *):not([data-testid="send-button"]):not([data-testid="send-button"] *) {',
            '  color: var(--mgga-text-muted, var(--muted-foreground)) !important;',
            '}',
            'body.mgga-appearance-on .text-secondary-foreground:not(#mgga-appearance-panel *):not(pre *):not(.shiki *):not([data-testid="send-button"]):not([data-testid="send-button"] *),',
            'body.mgga-appearance-on [class*="secondary-foreground"]:not(#mgga-appearance-panel *):not(pre *):not(.shiki *):not([data-testid="send-button"]):not([data-testid="send-button"] *) {',
            '  color: var(--secondary-foreground, var(--mgga-text-secondary)) !important;',
            '}',
            /* [A-19] 2.38.0 顶栏外层 .agy-shell > div.shrink-0 撑满全宽（含右侧 — □ × 预留区），统一承接 --mgga-surface-header 背景与端到端 1px 底边线；内部 title-menu-bar 与 legacy-window-controls-reserve 去底色去底边线，消除右上角断线 */
            'html body.mgga-appearance-on .agy-shell > div.shrink-0,',
            'html body.mgga-appearance-on.mgga-main-ui .agy-shell > div.shrink-0,',
            'html body.mgga-appearance-on div.shrink-0:has(> [data-testid="title-menu-bar"]) {',
            '  background: var(--mgga-surface-header) !important;',
            '  background-color: var(--mgga-surface-header) !important;',
            '  background-image: none !important;',
            '  color: var(--foreground) !important;',
            '  border-bottom: 1px solid var(--mgga-hr-color, var(--mgga-border-hairline, var(--border))) !important;',
            '  backdrop-filter: var(--mgga-surface-blur, none) !important;',
            '  -webkit-backdrop-filter: var(--mgga-surface-blur, none) !important;',
            '  box-sizing: border-box !important;',
            '}',
            'html body.mgga-appearance-on [data-testid="title-menu-bar"],',
            'html body.mgga-appearance-on div[class*="flex items-center gap-1 px-2 h-full bg-sidebar"] {',
            '  background: var(--mgga-surface-header) !important;',
            '  background-color: var(--mgga-surface-header) !important;',
            '  color: var(--foreground) !important;',
            '  border-bottom: 1px solid var(--mgga-hr-color, var(--mgga-border-hairline, var(--border))) !important;',
            '  backdrop-filter: var(--mgga-surface-blur, none) !important;',
            '  -webkit-backdrop-filter: var(--mgga-surface-blur, none) !important;',
            '}',
            'html body.mgga-appearance-on .agy-shell > div.shrink-0 > div,',
            'html body.mgga-appearance-on .agy-shell > div.shrink-0 [data-testid="title-menu-bar"],',
            'html body.mgga-appearance-on .agy-shell > div.shrink-0 [data-testid="legacy-window-controls-reserve"],',
            'html body.mgga-appearance-on div.shrink-0:has(> [data-testid="title-menu-bar"]) > [data-testid="title-menu-bar"] {',
            '  background: transparent !important;',
            '  background-color: transparent !important;',
            '  background-image: none !important;',
            '  border-bottom: none !important;',
            '  backdrop-filter: none !important;',
            '  -webkit-backdrop-filter: none !important;',
            '}',
            'html body.mgga-appearance-on [data-testid="title-menu-bar"] [data-testid="title-menu-bar-item"] {',
            '  color: var(--secondary-foreground, var(--mgga-text-muted)) !important;',
            '}',
            'html body.mgga-appearance-on [data-testid="title-menu-bar"] [data-testid="title-menu-bar-item"]:hover {',
            '  color: var(--foreground) !important;',
            '  background-color: var(--secondary) !important;',
            '}',
            /* [A-22] 2.38.0 右上角自定义窗口控制按钮（— / □）悬停高亮补齐：--secondary 在 0% 透明下为空透明，显式按字色明暗给出统一悬停底色 */
            'html body.mgga-appearance-on [data-testid="custom-window-controls"] button:not([data-testid="window-control-close"]):hover,',
            'html body[data-agy-theme].mgga-appearance-on [data-testid="custom-window-controls"] button:not([data-testid="window-control-close"]):hover {',
            '  background-color: rgba(0, 0, 0, 0.08) !important;',
            '  color: var(--foreground) !important;',
            '  border-radius: 8px !important;',
            '}',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [data-testid="custom-window-controls"] button:not([data-testid="window-control-close"]):hover,',
            'html[data-mgga-light-text="1"] body[data-agy-theme].mgga-appearance-on [data-testid="custom-window-controls"] button:not([data-testid="window-control-close"]):hover,',
            ':root[data-mgga-dark="1"] body.mgga-appearance-on [data-testid="custom-window-controls"] button:not([data-testid="window-control-close"]):hover {',
            '  background-color: rgba(255, 255, 255, 0.14) !important;',
            '  color: #F2F4F8 !important;',
            '}',
            /* 1) 窗格标题栏面包屑、右侧图标与「打开 IDE」按钮（强制流式占位 + 长标题省略 0 重叠 + z-index: 2 防遮挡） */
            'html body.mgga-appearance-on div[class*="@container/titlebar"] {',
            '  position: relative !important;',
            '  z-index: 2 !important;',
            '  background: transparent !important;',
            '  background-color: transparent !important;',
            '  border-bottom-color: var(--mgga-hr-color, var(--mgga-border-hairline, var(--border))) !important;',
            '  backdrop-filter: var(--mgga-surface-blur, none) !important;',
            '  -webkit-backdrop-filter: var(--mgga-surface-blur, none) !important;',
            '  color: var(--foreground) !important;',
            '  display: flex !important;',
            '  align-items: center !important;',
            '  justify-content: space-between !important;',
            '  gap: 6px !important;',
            '  overflow: hidden !important;',
            '}',
            'html body.mgga-appearance-on div[class*="@container/titlebar"] > div:first-child {',
            '  flex: 1 1 0% !important;',
            '  min-width: 0 !important;',
            '  overflow: hidden !important;',
            '  display: flex !important;',
            '  align-items: center !important;',
            '}',
            'html body.mgga-appearance-on div[class*="@container/titlebar"] > div:first-child > div,',
            'html body.mgga-appearance-on div[class*="@container/titlebar"] nav,',
            'html body.mgga-appearance-on div[class*="@container/titlebar"] nav > ol {',
            '  flex: 1 1 auto !important;',
            '  min-width: 0 !important;',
            '  max-width: 100% !important;',
            '  overflow: hidden !important;',
            '  display: flex !important;',
            '  align-items: center !important;',
            '}',
            'html body.mgga-appearance-on div[class*="@container/titlebar"] nav > ol > li:first-child:not(:only-child) {',
            '  flex: 0 1 auto !important;',
            '  min-width: 44px !important;',
            '  max-width: 112px !important;',
            '  overflow: hidden !important;',
            '}',
            'html body.mgga-appearance-on div[class*="@container/titlebar"] nav > ol > li:last-child {',
            '  flex: 1 1 0% !important;',
            '  min-width: 0 !important;',
            '  overflow: hidden !important;',
            '}',
            'html body.mgga-appearance-on div[class*="@container/titlebar"] [data-testid="breadcrumb-segment"] {',
            '  display: flex !important;',
            '  align-items: center !important;',
            '  min-width: 0 !important;',
            '  max-width: 100% !important;',
            '  overflow: hidden !important;',
            '  text-overflow: ellipsis !important;',
            '  white-space: nowrap !important;',
            '}',
            'html body.mgga-appearance-on div[class*="@container/titlebar"] [data-testid="breadcrumb-segment"] > span {',
            '  display: block !important;',
            '  min-width: 0 !important;',
            '  max-width: 100% !important;',
            '  overflow: hidden !important;',
            '  text-overflow: ellipsis !important;',
            '  white-space: nowrap !important;',
            '}',
            'html body.mgga-appearance-on div[class*="@container/titlebar"] > [data-testid="pane-titlebar-toolbar"],',
            'html body.mgga-appearance-on div[class*="@container/titlebar"] > [data-testid="pane-titlebar-toolbar"].absolute {',
            '  position: static !important;',
            '  inset: auto !important;',
            '  margin-left: auto !important;',
            '  flex: 0 0 auto !important;',
            '  flex-shrink: 0 !important;',
            '  background: transparent !important;',
            '  background-color: transparent !important;',
            '}',
            'html body.mgga-appearance-on div[class*="@container/titlebar"] > [data-testid="pane-titlebar-toolbar"] > div.pointer-events-none.right-full {',
            '  display: none !important;',
            '}',
            'html body.mgga-appearance-on div[class*="@container/titlebar"] [data-testid="breadcrumb-segment"],',
            'html body.mgga-appearance-on div[class*="@container/titlebar"] nav,',
            'html body.mgga-appearance-on div[class*="@container/titlebar"] nav span {',
            '  color: var(--foreground) !important;',
            '}',
            'html body.mgga-appearance-on #mgga-top-update-btn,',
            ':root[data-mgga-dark] body.mgga-appearance-on #mgga-top-update-btn {',
            '  background: var(--mgga-upd-bg, rgba(255, 255, 255, 0.26)) !important;',
            '  background-color: var(--mgga-upd-bg, rgba(255, 255, 255, 0.26)) !important;',
            '  color: var(--mgga-upd-fg, #0f172a) !important;',
            '  border: 1px solid var(--mgga-upd-border, rgba(255, 255, 255, 0.42)) !important;',
            '  box-shadow: var(--mgga-upd-shadow, inset 0 1px 0 rgba(255, 255, 255, 0.45), 0 2px 8px rgba(15, 23, 42, 0.14)) !important;',
            '  backdrop-filter: blur(10px) saturate(1.35) !important;',
            '  -webkit-backdrop-filter: blur(10px) saturate(1.35) !important;',
            '}',
            'html body.mgga-appearance-on #mgga-top-update-btn:hover,',
            ':root[data-mgga-dark] body.mgga-appearance-on #mgga-top-update-btn:hover {',
            '  background: var(--mgga-upd-hover-bg, rgba(255, 255, 255, 0.42)) !important;',
            '  background-color: var(--mgga-upd-hover-bg, rgba(255, 255, 255, 0.42)) !important;',
            '}',
            'html body.mgga-appearance-on div[class*="@container/titlebar"] [data-testid="pane-titlebar-toolbar"] button,',
            'html body.mgga-appearance-on div[class*="@container/titlebar"] button,',
            'html body.mgga-appearance-on [data-testid="open-editor-single"],',
            'html body.mgga-appearance-on [data-testid="titlebar-more-actions"],',
            'html body.mgga-appearance-on [data-testid="close-pane-button"],',
            'html body.mgga-appearance-on [data-testid="toggle-overview-panel"] {',
            '  color: var(--secondary-foreground, var(--foreground)) !important;',
            '}',
            'html body.mgga-appearance-on div[class*="@container/titlebar"] button svg {',
            '  color: inherit !important;',
            '}',
            'html body.mgga-appearance-on [data-testid="open-editor-single"] {',
            '  border-color: var(--mgga-hr-color, var(--mgga-glass-control-border, var(--border))) !important;',
            '}',
            /* 用户气泡与卡片：零渲染开销微光半透玻璃卡片（移除滚动区 backdrop-filter 释放帧率） */
            'html body.mgga-appearance-on .agy-user-bubble-frame,',
            'html body.mgga-appearance-on [data-testid="user-input-step"] > .w-full > .bg-card-border {',
            '  background: transparent !important;',
            '  background-color: transparent !important;',
            '  border: none !important;',
            '  box-shadow: none !important;',
            '  padding: 0 !important;',
            '  border-radius: var(--mgga-bubble-radius, 14px) !important;',
            '}',
            'html body.mgga-appearance-on .agy-user-bubble,',
            'html body.mgga-appearance-on [data-testid="user-input-step"] > .w-full > .bg-card-border > .bg-card,',
            'html[data-mgga-dark] body.mgga-appearance-on [data-testid="user-input-step"] > .w-full > .bg-card-border > .bg-card {',
            '  background: var(--mgga-surface-bubble, var(--card)) !important;',
            '  background-color: var(--mgga-surface-bubble, var(--card)) !important;',
            '  border: 1px solid var(--mgga-glass-control-border, rgba(255,255,255,0.22)) !important;',
            '  box-shadow: inset 0 1px 0 rgba(255,255,255,0.22), 0 2px 8px rgba(0,0,0,0.05) !important;',
            '  border-radius: var(--mgga-bubble-radius, 14px) !important;',
            '  color: var(--foreground) !important;',
            '  text-shadow: var(--mgga-text-shadow, none) !important;',
            '  backdrop-filter: none !important;',
            '  -webkit-backdrop-filter: none !important;',
            '}',
            'html body.mgga-appearance-on div.bg-card:not(.agy-user-bubble):has(> [class*="markdown"]),',
            'html body.mgga-appearance-on div.bg-card[class*="assistant"],',
            'html body.mgga-appearance-on [data-testid="assistant-message"] .bg-card,',
            'html body.mgga-appearance-on .agy-card,',
            'html body.mgga-appearance-on .artifact-card,',
            'html body.mgga-appearance-on [data-testid="comment-card"] {',
            '  border-radius: var(--mgga-bubble-radius, 14px) !important;',
            '  border: 1px solid var(--mgga-glass-control-border, rgba(255,255,255,0.22)) !important;',
            '  box-shadow: inset 0 1px 0 rgba(255,255,255,0.22), 0 2px 8px rgba(0,0,0,0.05) !important;',
            '  backdrop-filter: none !important;',
            '  -webkit-backdrop-filter: none !important;',
            '}',
            /* 2) 输入框：外框透明无重叠边，内卡片承担轻磨砂玻璃质感（受 glass.controlBlur 控制）+ 焦点左右蓝括号清理 */
            'html body.mgga-appearance-on #antigravity\\.agentSidePanelInputBox,',
            'html body.mgga-appearance-on .surface-composer {',
            '  background: transparent !important;',
            '  background-color: transparent !important;',
            '  box-shadow: none !important;',
            '  border: none !important;',
            '  padding: 0 !important;',
            '  transition: none !important;',
            '}',
            'html body.mgga-appearance-on .surface-composer-card {',
            '  background: var(--mgga-surface-input) !important;',
            '  background-color: var(--mgga-surface-input) !important;',
            '  color: var(--foreground) !important;',
            '  border: 1px solid var(--mgga-glass-control-border, rgba(255,255,255,0.22)) !important;',
            '  box-shadow: inset 0 1px 0 var(--mgga-glass-hi, rgba(255,255,255,0.22)), 0 10px 28px -10px rgba(0,0,0,0.22) !important;',
            '  backdrop-filter: var(--mgga-control-blur, blur(14px) saturate(1.3)) !important;',
            '  -webkit-backdrop-filter: var(--mgga-control-blur, blur(14px) saturate(1.3)) !important;',
            '  transition: none !important;',
            '  isolation: isolate !important;',
            '  contain: layout style !important;',
            '  transform: translateZ(0) !important;',
            '  backface-visibility: hidden !important;',
            '}',
            /* [A-26] 消除 2.40.0 输入框上方与窄标题栏的 var(--background) 线性渐变白雾条（仅半透态生效，保留 0% 不透明态原生过渡） */
            'html body.mgga-appearance-on:not(.mgga-surface-opaque) div.absolute.bottom-0.pointer-events-none:not(.top-0):not(.agy-row-shortcut-badge)[style*="linear-gradient"],',
            'html body.mgga-appearance-on:not(.mgga-surface-opaque) div.pointer-events-none[style*="linear-gradient(to top, var(--background)"],',
            'html body.mgga-appearance-on:not(.mgga-surface-opaque) div.pointer-events-none[style*="linear-gradient(to left, var(--background)"],',
            'html body.mgga-appearance-on:not(.mgga-surface-opaque) div.pointer-events-none.bottom-0.bg-gradient-to-t[class*="from-background"] {',
            '  background: transparent !important;',
            '  background-color: transparent !important;',
            '  background-image: none !important;',
            '}',
            /* [A-6 & A-22] 抑制 2.38.0 body[data-agy-theme] 模型选择按钮蓝色双括号焦点环（覆盖 outline + box-shadow + tw-ring） */
            'html body.mgga-appearance-on [data-testid="model-selector-trigger"]:focus:not(:focus-visible),',
            'html body.mgga-appearance-on [data-testid="permissions-selector-trigger"]:focus:not(:focus-visible),',
            'html body.mgga-appearance-on .surface-composer-card button:focus:not(:focus-visible),',
            'html body.mgga-appearance-on [data-testid="model-selector-trigger"]:focus-visible,',
            'html body.mgga-appearance-on [data-testid="permissions-selector-trigger"]:focus-visible,',
            'html body.mgga-appearance-on .surface-composer-card button:focus-visible,',
            'html body[data-agy-theme].mgga-appearance-on [data-testid="model-selector-trigger"]:focus,',
            'html body[data-agy-theme].mgga-appearance-on [data-testid="model-selector-trigger"]:focus-visible,',
            'html body[data-agy-theme].mgga-appearance-on [data-testid="permissions-selector-trigger"]:focus,',
            'html body[data-agy-theme].mgga-appearance-on [data-testid="permissions-selector-trigger"]:focus-visible,',
            'html body[data-agy-theme].mgga-appearance-on .surface-composer-card button:focus:not(:focus-visible),',
            'html body[data-agy-theme].mgga-appearance-on .surface-composer-card button:focus-visible {',
            '  outline: none !important;',
            '  outline-offset: 0 !important;',
            '  box-shadow: none !important;',
            '  --tw-ring-shadow: 0 0 #0000 !important;',
            '  --tw-ring-offset-shadow: 0 0 #0000 !important;',
            '}',
            'html body.mgga-appearance-on .surface-composer-card [role="combobox"],',
            'html body.mgga-appearance-on .surface-composer-card [contenteditable="true"],',
            'html body.mgga-appearance-on .surface-composer-card textarea {',
            '  color: var(--foreground) !important;',
            '}',
            'html body.mgga-appearance-on .surface-composer-card p.opacity-60,',
            'html body.mgga-appearance-on .surface-composer-card [class*="placeholder"] {',
            '  color: var(--mgga-text-muted, var(--foreground)) !important;',
            '  opacity: 0.85 !important;',
            '}',
            'html body.mgga-appearance-on .surface-composer-card button:not([data-testid="send-button"]):not([data-testid="voice-start-button"]),',
            'html body.mgga-appearance-on .surface-composer-card [data-testid="model-selector-trigger"],',
            'html body.mgga-appearance-on .surface-composer-card [data-testid="model-selector-trigger"] span,',
            'html body.mgga-appearance-on .surface-composer-card [data-testid="permissions-selector-trigger"],',
            'html body.mgga-appearance-on .surface-composer-card [data-testid="permissions-selector-trigger"] span {',
            '  color: var(--secondary-foreground, var(--foreground)) !important;',
            '  opacity: 1 !important;',
            '}',
            'html body.mgga-appearance-on .surface-composer-card button:not([data-testid="send-button"]):not([data-testid="voice-start-button"]) svg {',
            '  color: inherit !important;',
            '}',
            'html body.mgga-appearance-on .surface-composer-card .bg-foreground.text-background,',
            'html body.mgga-appearance-on .surface-composer-card [data-testid="voice-start-button"] {',
            '  color: var(--mgga-voice-fg, #111827) !important;',
            '}',
            /* 3) 消息底部点赞/点踩/复制/撤销/时间戳操作栏 */
            'html body.mgga-appearance-on [data-testid="user-message-actions"] span,',
            'html body.mgga-appearance-on [data-testid="user-message-actions"] button,',
            'html body.mgga-appearance-on [data-testid="conversation-view"] button[aria-label="复制"],',
            'html body.mgga-appearance-on [data-testid="conversation-view"] button[aria-label="回答得好"],',
            'html body.mgga-appearance-on [data-testid="conversation-view"] button[aria-label="回答得不好"],',
            'html body.mgga-appearance-on [data-testid="conversation-view"] button[aria-label*="Copy"],',
            'html body.mgga-appearance-on [data-testid="conversation-view"] button[aria-label*="Good"],',
            'html body.mgga-appearance-on [data-testid="conversation-view"] button[aria-label*="Bad"],',
            'html body.mgga-appearance-on [data-testid="conversation-view"] [data-testid="revert-button"] {',
            '  color: var(--mgga-text-muted, var(--muted-foreground)) !important;',
            '}',
            'html body.mgga-appearance-on [data-testid="conversation-view"] .-mx-1 > span,',
            'html body.mgga-appearance-on [data-testid="user-message-actions"] svg,',
            'html body.mgga-appearance-on [data-testid="conversation-view"] button[aria-label="复制"] svg,',
            'html body.mgga-appearance-on [data-testid="conversation-view"] button[aria-label="回答得好"] svg,',
            'html body.mgga-appearance-on [data-testid="conversation-view"] button[aria-label="回答得不好"] svg {',
            '  color: var(--mgga-text-muted, var(--muted-foreground)) !important;',
            '}',
            /* 4) 正文 Markdown 标题/段落/列表/引用/柔和分割线 <hr>（仅最核心正文/标题承接可选投影，绝不破坏 pre/.shiki） */
            'html body.mgga-appearance-on .md-divider-spacing hr,',
            'html body.mgga-appearance-on .prose hr,',
            'html body.mgga-appearance-on [class*="markdown"] hr,',
            'html body.mgga-appearance-on [data-testid="conversation-view"] hr {',
            '  background-color: var(--mgga-hr-color, rgba(128, 128, 136, 0.22)) !important;',
            '  border-color: var(--mgga-hr-color, rgba(128, 128, 136, 0.22)) !important;',
            '}',
            'html body.mgga-appearance-on .md-divider-spacing :is(h1, h2, h3, h4, h5, h6, p, li):not(pre *):not(.shiki *),',
            'html body.mgga-appearance-on .prose :is(h1, h2, h3, h4, h5, h6, p, li):not(pre *):not(.shiki *),',
            'html body.mgga-appearance-on [class*="markdown"] :is(h1, h2, h3, h4, h5, h6, p, li):not(pre *):not(.shiki *) {',
            '  color: var(--foreground) !important;',
            '  text-shadow: var(--mgga-text-shadow, none) !important;',
            '}',
            'html body.mgga-appearance-on .md-divider-spacing blockquote,',
            'html body.mgga-appearance-on .prose blockquote,',
            'html body.mgga-appearance-on [class*="markdown"] blockquote {',
            '  color: var(--secondary-foreground, var(--foreground)) !important;',
            '  border-left-color: var(--mgga-hr-color, rgba(128, 128, 136, 0.22)) !important;',
            '}',
            /* 5) 左侧边栏项目名、会话名、时间与底部「设置」按钮 */
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar [data-testid="section-header"] h2 {',
            '  color: var(--mgga-text-muted, var(--secondary-foreground)) !important;',
            '  opacity: 0.88 !important;',
            '}',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar [data-testid="project-header"],',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar [data-testid="project-header"] span,',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar [data-testid="project-header"] svg {',
            '  color: var(--secondary-foreground, var(--foreground)) !important;',
            '}',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar [data-testid="conversation-row-sidebar"] span:not(.mgga-split-badge):not(.mgga-split-badge *),',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar [data-testid="new-conversation-button"],',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar [data-testid="new-conversation-button"] span {',
            '  color: var(--foreground) !important;',
            '}',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar [data-testid="conversation-row-sidebar"] span.opacity-60 {',
            '  color: var(--mgga-text-muted, var(--secondary-foreground)) !important;',
            '  opacity: 0.85 !important;',
            '}',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar [data-testid="automations-button"],',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar [data-testid="settings-button"],',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar a.agy-button:not([data-testid="new-conversation-button"]),',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar [data-testid="conversation-archive-button"],',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar [data-testid="conversation-pin-button"],',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar [data-testid="conversation-kebab"],',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar [data-testid="sidebar-add-project-button"] {',
            '  color: var(--secondary-foreground, var(--foreground)) !important;',
            '}',
            'html body.mgga-appearance-on [role="navigation"].bg-sidebar [data-testid="new-conversation-button"] {',
            '  border-color: var(--mgga-hr-color, var(--mgga-glass-control-border, var(--border))) !important;',
            '}',
            /* [P0-4] 跨模光标与 I-beam 指针：按实际生效明暗 data-mgga-dark 决定黑芯白边或白芯黑边 */
            ':root[data-mgga-dark="1"] body.mgga-appearance-on [contenteditable="true"],',
            ':root[data-mgga-dark="1"] body.mgga-appearance-on textarea,',
            ':root[data-mgga-dark="1"] body.mgga-appearance-on input[type="text"],',
            ':root[data-mgga-dark="1"] body.mgga-appearance-on input[type="search"],',
            ':root[data-mgga-dark="1"] body.mgga-appearance-on input:not([type]),',
            ':root[data-mgga-dark="1"] body.mgga-appearance-on #antigravity\\.agentSidePanelInputBox [contenteditable="true"],',
            ':root[data-mgga-dark="1"] body.mgga-appearance-on #antigravity\\.agentSidePanelInputBox .cursor-text {',
            '  cursor: url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'9\' height=\'17\' viewBox=\'0 0 9 17\' shape-rendering=\'crispEdges\'%3E%3Cpath d=\'M1.5 1.5h6M1.5 15.5h6M4.5 1.5v14\' stroke=\'%23000000\' stroke-width=\'2.5\' fill=\'none\'/%3E%3Cpath d=\'M2 1.5h5M2 15.5h5M4.5 1.5v14\' stroke=\'%23ffffff\' stroke-width=\'1\' fill=\'none\'/%3E%3C/svg%3E") 4 8, text !important;',
            '  caret-color: #ffffff !important;',
            '}',
            ':root[data-mgga-dark="0"] body.mgga-appearance-on [contenteditable="true"],',
            ':root[data-mgga-dark="0"] body.mgga-appearance-on textarea,',
            ':root[data-mgga-dark="0"] body.mgga-appearance-on input[type="text"],',
            ':root[data-mgga-dark="0"] body.mgga-appearance-on input[type="search"],',
            ':root[data-mgga-dark="0"] body.mgga-appearance-on input:not([type]),',
            ':root[data-mgga-dark="0"] body.mgga-appearance-on #antigravity\\.agentSidePanelInputBox [contenteditable="true"],',
            ':root[data-mgga-dark="0"] body.mgga-appearance-on #antigravity\\.agentSidePanelInputBox .cursor-text {',
            '  cursor: url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'9\' height=\'17\' viewBox=\'0 0 9 17\' shape-rendering=\'crispEdges\'%3E%3Cpath d=\'M1.5 1.5h6M1.5 15.5h6M4.5 1.5v14\' stroke=\'%23ffffff\' stroke-width=\'2.5\' fill=\'none\'/%3E%3Cpath d=\'M2 1.5h5M2 15.5h5M4.5 1.5v14\' stroke=\'%23000000\' stroke-width=\'1\' fill=\'none\'/%3E%3C/svg%3E") 4 8, text !important;',
            '  caret-color: #000000 !important;',
            '}',
            /* [A-23] 浅色文字/深色壁纸模式（data-mgga-light-text="1"）输入光标可见性、输入框聚焦指示与选区高亮 */
            'html[data-mgga-light-text="1"] body.mgga-appearance-on textarea,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on input,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [contenteditable="true"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [role="textbox"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on .ProseMirror,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on .surface-composer-card *,',
            ':root[data-mgga-light-text="1"] body.mgga-appearance-on textarea,',
            ':root[data-mgga-light-text="1"] body.mgga-appearance-on input,',
            ':root[data-mgga-light-text="1"] body.mgga-appearance-on [contenteditable="true"],',
            ':root[data-mgga-light-text="1"] body.mgga-appearance-on [role="textbox"],',
            ':root[data-mgga-light-text="1"] body.mgga-appearance-on .ProseMirror,',
            ':root[data-mgga-light-text="1"] body.mgga-appearance-on .surface-composer-card *,',
            ':root[data-mgga-light-text="1"] body.mgga-appearance-on #antigravity\\.agentSidePanelInputBox [contenteditable="true"],',
            ':root[data-mgga-light-text="1"] body.mgga-appearance-on #antigravity\\.agentSidePanelInputBox .cursor-text,',
            'html[data-mgga-dark="1"]:not([data-mgga-light-text="0"]) body.mgga-appearance-on textarea,',
            'html[data-mgga-dark="1"]:not([data-mgga-light-text="0"]) body.mgga-appearance-on input,',
            'html[data-mgga-dark="1"]:not([data-mgga-light-text="0"]) body.mgga-appearance-on [contenteditable="true"],',
            'html[data-mgga-dark="1"]:not([data-mgga-light-text="0"]) body.mgga-appearance-on [role="textbox"],',
            'html[data-mgga-dark="1"]:not([data-mgga-light-text="0"]) body.mgga-appearance-on .ProseMirror,',
            'html[data-mgga-dark="1"]:not([data-mgga-light-text="0"]) body.mgga-appearance-on .surface-composer-card * {',
            '  caret-color: #ffffff !important;',
            '}',
            ':root[data-mgga-light-text="1"] body.mgga-appearance-on [contenteditable="true"],',
            ':root[data-mgga-light-text="1"] body.mgga-appearance-on textarea,',
            ':root[data-mgga-light-text="1"] body.mgga-appearance-on input[type="text"],',
            ':root[data-mgga-light-text="1"] body.mgga-appearance-on input[type="search"],',
            ':root[data-mgga-light-text="1"] body.mgga-appearance-on input:not([type]),',
            ':root[data-mgga-light-text="1"] body.mgga-appearance-on #antigravity\\.agentSidePanelInputBox [contenteditable="true"],',
            ':root[data-mgga-light-text="1"] body.mgga-appearance-on #antigravity\\.agentSidePanelInputBox .cursor-text {',
            '  cursor: url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'9\' height=\'17\' viewBox=\'0 0 9 17\' shape-rendering=\'crispEdges\'%3E%3Cpath d=\'M1.5 1.5h6M1.5 15.5h6M4.5 1.5v14\' stroke=\'%23000000\' stroke-width=\'2.5\' fill=\'none\'/%3E%3Cpath d=\'M2 1.5h5M2 15.5h5M4.5 1.5v14\' stroke=\'%23ffffff\' stroke-width=\'1\' fill=\'none\'/%3E%3C/svg%3E") 4 8, text !important;',
            '}',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on .surface-composer-card:focus-within,',
            'html[data-mgga-dark="1"]:not([data-mgga-light-text="0"]) body.mgga-appearance-on .surface-composer-card:focus-within {',
            '  border-color: rgba(255, 255, 255, 0.36) !important;',
            '  box-shadow: inset 0 1px 0 var(--mgga-glass-hi, rgba(255,255,255,0.22)), 0 10px 28px -10px rgba(0,0,0,0.22), 0 0 0 1px rgba(255, 255, 255, 0.16) !important;',
            '}',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on ::selection,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on .surface-composer-card ::selection,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on [data-testid="conversation-view"] ::selection {',
            '  background-color: rgba(96, 165, 250, 0.38) !important;',
            '  color: #ffffff !important;',
            '}',
            'html[data-mgga-light-text="0"] body.mgga-appearance-on textarea,',
            'html[data-mgga-light-text="0"] body.mgga-appearance-on input,',
            'html[data-mgga-light-text="0"] body.mgga-appearance-on [contenteditable="true"],',
            'html[data-mgga-light-text="0"] body.mgga-appearance-on [role="textbox"],',
            'html[data-mgga-light-text="0"] body.mgga-appearance-on .ProseMirror,',
            ':root[data-mgga-light-text="0"] body.mgga-appearance-on textarea,',
            ':root[data-mgga-light-text="0"] body.mgga-appearance-on input,',
            ':root[data-mgga-light-text="0"] body.mgga-appearance-on [contenteditable="true"],',
            ':root[data-mgga-light-text="0"] body.mgga-appearance-on [role="textbox"],',
            ':root[data-mgga-light-text="0"] body.mgga-appearance-on .ProseMirror {',
            '  caret-color: #1D1C1C !important;',
            '}',
            'html[data-mgga-light-text="0"] body.mgga-appearance-on .surface-composer-card:focus-within {',
            '  border-color: rgba(29, 28, 28, 0.28) !important;',
            '}',
            /* [A-24] 方案2+方案3融合：深色壁纸/浅色文字且非实底（:not(.mgga-surface-opaque)）下的自动化/插件/非对话主视图方向性柔光暗幕 + 文字防吞软光晕 + 暗色磨砂玻璃卡片衬底 */
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="sidecars-view"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-sidecar-type="automation"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="workspace-customizations-view"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="project-customizations-content"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) .agy-sheet:not(:has([data-testid="conversation-view"])):not(:has(.group\\/pane)) {',
            '  background-color: transparent !important;',
            '  background-image: linear-gradient(105deg, rgba(10, 12, 18, 0.34) 0%, rgba(10, 12, 18, 0.16) 55%, rgba(10, 12, 18, 0.08) 100%) !important;',
            '}',
            'html[data-mgga-light-text="1"]:not([data-mgga-text-shadow="1"]) body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="sidecars-view"] :is(h1, h2, h3, h4, p, span, a, label, button):not(pre *):not(.shiki *):not(code *),',
            'html[data-mgga-light-text="1"]:not([data-mgga-text-shadow="1"]) body.mgga-appearance-on:not(.mgga-surface-opaque) [data-sidecar-type="automation"] :is(h1, h2, h3, h4, p, span, a, label, button):not(pre *):not(.shiki *):not(code *),',
            'html[data-mgga-light-text="1"]:not([data-mgga-text-shadow="1"]) body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="workspace-customizations-view"] :is(h1, h2, h3, h4, p, span, a, label, button):not(pre *):not(.shiki *):not(code *),',
            'html[data-mgga-light-text="1"]:not([data-mgga-text-shadow="1"]) body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="project-customizations-content"] :is(h1, h2, h3, h4, p, span, a, label, button):not(pre *):not(.shiki *):not(code *),',
            'html[data-mgga-light-text="1"]:not([data-mgga-text-shadow="1"]) body.mgga-appearance-on:not(.mgga-surface-opaque) .agy-sheet:not(:has([data-testid="conversation-view"])):not(:has(.group\\/pane)) :is(h1, h2, h3, h4, p, span, a, label, button):not(pre *):not(.shiki *):not(code *) {',
            '  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.58), 0 0 8px rgba(0, 0, 0, 0.28) !important;',
            '}',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="sidecars-view"] svg,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-sidecar-type="automation"] svg,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="workspace-customizations-view"] svg,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="project-customizations-content"] svg,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) .agy-sheet:not(:has([data-testid="conversation-view"])):not(:has(.group\\/pane)) svg {',
            '  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.52)) !important;',
            '}',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="sidecar-list-empty"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="remote-automation-chat-card"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="customizations-empty-state"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="customization-card"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="marketplace-bundles-banner"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="plugin-suggestion-card"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="mcp-server-row"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="sidecar-create-with-prompt"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="sidecar-new-button"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="cloud-trigger-renew-all-credentials"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="sidecars-view"] .bg-card,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="sidecars-view"] .rounded-xl.border,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="sidecars-view"] .rounded-2xl.border,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="sidecars-view"] header,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="sidecars-view"] input[type="search"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="sidecars-view"] input[type="text"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="sidecars-view"] [role="searchbox"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="workspace-customizations-view"] .bg-card,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="workspace-customizations-view"] .rounded-xl.border,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="workspace-customizations-view"] .rounded-2xl.border,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="workspace-customizations-view"] .rounded-3xl.border,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="workspace-customizations-view"] header,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="workspace-customizations-view"] input[type="search"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="workspace-customizations-view"] input[type="text"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="workspace-customizations-view"] [role="searchbox"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="project-customizations-content"] .bg-card,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="project-customizations-content"] .rounded-xl.border,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="project-customizations-content"] .rounded-2xl.border,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="project-customizations-content"] .rounded-3xl.border,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) .agy-sheet:not(:has([data-testid="conversation-view"])):not(:has(.group\\/pane)) .bg-card,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) .agy-sheet:not(:has([data-testid="conversation-view"])):not(:has(.group\\/pane)) .rounded-xl.border,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) .agy-sheet:not(:has([data-testid="conversation-view"])):not(:has(.group\\/pane)) .rounded-2xl.border,',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) .agy-sheet:not(:has([data-testid="conversation-view"])):not(:has(.group\\/pane)) .rounded-3xl.border {',
            '  background: rgba(16, 18, 24, 0.44) !important;',
            '  background-color: rgba(16, 18, 24, 0.44) !important;',
            '  backdrop-filter: blur(12px) saturate(1.2) !important;',
            '  -webkit-backdrop-filter: blur(12px) saturate(1.2) !important;',
            '  border: 1px solid rgba(255, 255, 255, 0.10) !important;',
            '  border-radius: 12px;',
            '  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 8px 24px -10px rgba(0, 0, 0, 0.35) !important;',
            '}',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="sidecar-list-empty"],',
            'html[data-mgga-light-text="1"] body.mgga-appearance-on:not(.mgga-surface-opaque) [data-testid="customizations-empty-state"] {',
            '  padding: 28px 24px !important;',
            '}',
            /* [P0-4] 跨模代码块保护：当宿主明暗与方案相反时为 Shiki/pre 保持与宿主语法 token 匹配的衬底 */
            ':root[data-mgga-dark="0"] body.theme-dark.mgga-appearance-on pre,',
            ':root[data-mgga-dark="0"] body.theme-dark.mgga-appearance-on .shiki,',
            ':root[data-mgga-dark="0"] body.theme-coloured.mgga-appearance-on pre,',
            ':root[data-mgga-dark="0"] body.theme-coloured.mgga-appearance-on .shiki,',
            ':root[data-mgga-dark="0"] html.dark body.mgga-appearance-on pre,',
            ':root[data-mgga-dark="0"] html.dark body.mgga-appearance-on .shiki {',
            '  background-color: #18181c !important;',
            '  color: #e4e4e7 !important;',
            '  border-color: rgba(255, 255, 255, 0.12) !important;',
            '}',
            ':root[data-mgga-dark="1"] body.mgga-appearance-on:not(.theme-dark):not(.theme-coloured) pre,',
            ':root[data-mgga-dark="1"] body.mgga-appearance-on:not(.theme-dark):not(.theme-coloured) .shiki {',
            '  background-color: #f6f8fa !important;',
            '  color: #1f2328 !important;',
            '  border-color: rgba(27, 31, 36, 0.15) !important;',
            '}',
            'body.mgga-appearance-on pre > code { background: transparent !important; }',
            'body.mgga-appearance-on pre, body.mgga-appearance-on pre *, body.mgga-appearance-on .shiki, body.mgga-appearance-on .shiki * { text-shadow: none !important; }',
            '#' + PANEL_ID + ' {',
            '  position: fixed !important;',
            '  top: 52px !important;',
            '  right: 12px !important;',
            '  z-index: 2147483640 !important;',
            '  width: min(326px, calc(100vw - 28px)) !important;',
            '  max-height: calc(100vh - 68px) !important;',
            '  overflow: hidden !important;',
            '  box-sizing: border-box !important;',
            '  padding: 14px !important;',
            '  border-radius: 14px !important;',
            '  background: color-mix(in srgb, var(--mgga-dock-bg, rgba(255,255,255,0.92)) 88%, transparent) !important;',
            '  border: 1px solid var(--mgga-dock-border, rgba(17,24,39,0.10)) !important;',
            '  box-shadow: 0 1px 2px rgba(16,24,40,0.05), 0 18px 40px -18px rgba(16,24,40,0.38),',
            '              inset 0 1px 0 rgba(255,255,255,0.55) !important;',
            '  color: var(--mgga-dock-fg, #1d1d1f) !important;',
            '  font-family: inherit !important;',
            '  font-size: 12px !important;',
            '  -webkit-backdrop-filter: none !important;',
            '  backdrop-filter: none !important;',
            '  animation: mgga-ap-in .22s cubic-bezier(.2,.9,.25,1) both !important;',
            '}',
            '@keyframes mgga-ap-in { from { opacity: 0; transform: translateY(-6px) scale(.985); } to { opacity: 1; transform: none; } }',
            '#' + PANEL_ID + ' .mgga-ap-hd {',
            '  display: flex !important; align-items: center !important; justify-content: space-between !important;',
            '  margin-bottom: 10px !important; padding-bottom: 9px !important;',
            '  border-bottom: 1px solid var(--mgga-dock-divider, rgba(17,24,39,0.08)) !important;',
            '}',
            '#' + PANEL_ID + ' .mgga-ap-title { font-size: 13px !important; font-weight: 650 !important; letter-spacing: .2px !important; }',
            '#' + PANEL_ID + ' .mgga-ap-close {',
            '  width: 22px !important; height: 22px !important; border-radius: 6px !important;',
            '  border: 1px solid var(--mgga-dock-border, rgba(17,24,39,0.10)) !important;',
            '  background: transparent !important; cursor: pointer !important;',
            '  color: var(--mgga-dock-fg-dim, #6b7280) !important; font-size: 13px !important; line-height: 1 !important;',
            '}',
            '#' + PANEL_ID + ' .mgga-ap-close:hover { background: var(--mgga-dock-btn-hover, rgba(17,24,39,0.08)) !important; }',
            '#' + PANEL_ID + ' .mgga-ap-sec { margin: 12px 0 6px !important; font-size: 11px !important; color: var(--mgga-dock-fg-dim, #6b7280) !important; letter-spacing: .3px !important; }',
            '#' + PANEL_ID + ' .mgga-ap-row { display: flex !important; align-items: center !important; gap: 8px !important; margin: 7px 0 !important; }',
            '#' + PANEL_ID + ' .mgga-ap-row > label:not(.mgga-ap-toggle) { flex: 0 0 62px !important; font-size: 11px !important; color: var(--mgga-dock-fg-dim, #6b7280) !important; white-space: nowrap !important; }',
            '#' + PANEL_ID + ' input[type=range] { flex: 1 !important; accent-color: var(--mgga-accent, #2563eb) !important; height: 16px !important; }',
            '#' + PANEL_ID + ' .mgga-ap-val { flex: 0 0 36px !important; text-align: right !important; font-variant-numeric: tabular-nums !important; font-size: 11px !important; color: var(--mgga-dock-fg-dim, #6b7280) !important; }',
            '#' + PANEL_ID + ' .mgga-ap-schemes { display: flex !important; flex-wrap: wrap !important; gap: 6px !important; }',
            '#' + PANEL_ID + ' .mgga-ap-chip {',
            '  display: inline-flex !important; align-items: center !important; gap: 6px !important;',
            '  padding: 4px 8px 4px 4px !important; border-radius: 8px !important; cursor: pointer !important;',
            '  border: 1px solid var(--mgga-dock-border, rgba(17,24,39,0.10)) !important;',
            '  background: var(--mgga-dock-btn-bg, rgba(17,24,39,0.04)) !important;',
            '  transition: transform .16s cubic-bezier(.2,.9,.25,1), box-shadow .16s ease, background-color .16s ease !important;',
            '}',
            '#' + PANEL_ID + ' .mgga-ap-chip:hover { transform: translateY(-1px) !important; background: var(--mgga-dock-btn-hover, rgba(17,24,39,0.08)) !important; }',
            '#' + PANEL_ID + ' .mgga-ap-chip[data-on="1"] { box-shadow: 0 0 0 2px var(--mgga-accent, #2563eb) !important; }',
            '#' + PANEL_ID + ' .mgga-ap-chip-sw { width: 24px !important; height: 16px !important; border-radius: 4px !important; display: block !important; box-shadow: inset 0 0 0 1px rgba(0,0,0,.10) !important; }',
            '#' + PANEL_ID + ' .mgga-ap-chip-nm { font-size: 11px !important; white-space: nowrap !important; }',
            '#' + PANEL_ID + ' .mgga-ap-grid { display: grid !important; grid-template-columns: repeat(5, minmax(0, 1fr)) !important; gap: 6px !important; }',
            '#' + PANEL_ID + ' .mgga-ap-sw {',
            '  position: relative !important; height: 48px !important; border-radius: 9px !important; cursor: pointer !important;',
            '  border: 1px solid var(--mgga-dock-border, rgba(17,24,39,0.10)) !important;',
            '  background-size: cover !important; background-position: center !important;',
            '  transition: transform .16s cubic-bezier(.2,.9,.25,1), box-shadow .16s ease !important;',
            '}',
            '#' + PANEL_ID + ' .mgga-ap-sw:hover { transform: translateY(-1px) !important; box-shadow: 0 6px 14px -8px rgba(16,24,40,.5) !important; }',
            '#' + PANEL_ID + ' .mgga-ap-sw[data-on="1"] { box-shadow: 0 0 0 2px var(--mgga-accent, #2563eb) !important; }',
            '#' + PANEL_ID + ' .mgga-ap-sw::after {',
            '  content: "" !important; position: absolute !important; left: 0 !important; right: 0 !important; bottom: 0 !important;',
            '  height: 18px !important; border-radius: 0 0 9px 9px !important;',
            '  background: linear-gradient(to top, rgba(0,0,0,.52), rgba(0,0,0,0)) !important;',
            '  pointer-events: none !important;',
            '}',
            '#' + PANEL_ID + ' .mgga-ap-sw span {',
            '  position: absolute !important; left: 5px !important; right: 5px !important; bottom: 3px !important; z-index: 1 !important;',
            '  font-size: 10px !important; color: #fff !important; text-shadow: 0 1px 2px rgba(0,0,0,.55) !important;',
            '  white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important;',
            '}',
            '#' + PANEL_ID + ' .mgga-ap-btn {',
            '  flex: 1 !important; height: 28px !important; border-radius: 8px !important; cursor: pointer !important;',
            '  border: 1px solid var(--mgga-dock-border, rgba(17,24,39,0.10)) !important;',
            '  background: var(--mgga-dock-btn-bg, rgba(17,24,39,0.05)) !important;',
            '  color: var(--mgga-dock-fg, #1d1d1f) !important; font-size: 11.5px !important; font-family: inherit !important;',
            '  transition: background-color .16s ease, transform .16s cubic-bezier(.2,.9,.25,1) !important;',
            '}',
            '#' + PANEL_ID + ' .mgga-ap-btn:hover { background: var(--mgga-dock-btn-hover, rgba(17,24,39,0.09)) !important; transform: translateY(-1px) !important; }',
            '#' + PANEL_ID + ' .mgga-ap-btn:active { transform: scale(.98) !important; }',
            '#' + PANEL_ID + ' .mgga-ap-toggle {',
            '  display: inline-flex !important; align-items: center !important; gap: 7px !important; cursor: pointer !important; user-select: none !important;',
            '  flex: 1 !important; white-space: nowrap !important; font-size: 12px !important;',
            '}',
            '#' + PANEL_ID + ' .mgga-ap-toggle input { accent-color: var(--mgga-accent, #2563eb) !important; }',
            '#' + PANEL_ID + ' .mgga-ap-hint {',
            '  display: none !important; margin: 6px 0 2px !important; padding: 7px 9px !important;',
            '  border-radius: 8px !important; font-size: 10.5px !important; line-height: 1.55 !important;',
            '  color: color-mix(in srgb, var(--mgga-dock-danger, #dc2626) 82%, var(--mgga-dock-fg, #1d1d1f)) !important;',
            '  background: color-mix(in srgb, var(--mgga-dock-danger, #dc2626) 9%, transparent) !important;',
            '  border: 1px solid color-mix(in srgb, var(--mgga-dock-danger, #dc2626) 22%, transparent) !important;',
            '}',
            '#' + PANEL_ID + ' .mgga-ap-note { margin-top: 10px !important; font-size: 10.5px !important; line-height: 1.5 !important; color: var(--mgga-dock-fg-dim, #6b7280) !important; opacity: .9 !important; }',
            /* 浮动入口：面板只有快捷键太隐蔽，给一个常驻小圆钮。
               复审建议①：原来 right:0 会盖住右侧滚动条那一条热区，点滚动条变成点面板；
               改 right:14 + 全圆角，退出滚动条列。 */
            '#' + FAB_ID + ' {',
            '  position: fixed !important; right: 14px !important; top: 46% !important;',
            '  width: 20px !important; height: 44px !important; border-radius: 10px !important;',
            '  z-index: 2147483630 !important; cursor: pointer !important; user-select: none !important;',
            '  display: flex !important; align-items: center !important; justify-content: center !important;',
            '  border: 1px solid rgba(255, 255, 255, 0.46) !important;',
            '  background: rgba(255, 255, 255, 0.28) !important;',
            '  backdrop-filter: blur(10px) saturate(1.35) !important;',
            '  -webkit-backdrop-filter: blur(10px) saturate(1.35) !important;',
            '  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.56), 0 4px 12px -4px rgba(16, 24, 40, 0.22) !important;',
            '  color: var(--mgga-accent, #2563eb) !important; font-size: 12px !important; line-height: 1 !important;',
            '  opacity: 0.72 !important;',
            '  transition: opacity .16s ease, transform .16s cubic-bezier(.2,.9,.25,1), background-color .16s ease, box-shadow .16s ease !important;',
            '}',
            '#' + FAB_ID + ':hover {',
            '  opacity: 1 !important; transform: translateX(-2px) !important;',
            '  background: rgba(255, 255, 255, 0.42) !important;',
            '  border-color: rgba(255, 255, 255, 0.68) !important;',
            '  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.72), 0 6px 16px -6px rgba(16, 24, 40, 0.30) !important;',
            '}',
            ':root[data-mgga-dark="1"] #' + FAB_ID + ',',
            ':root:not([data-mgga-dark="0"]) body.theme-dark #' + FAB_ID + ',',
            ':root:not([data-mgga-dark="0"]) body.theme-coloured #' + FAB_ID + ',',
            'html.dark:not([data-mgga-dark="0"]) #' + FAB_ID + ' {',
            '  background: rgba(18, 22, 32, 0.28) !important;',
            '  border-color: rgba(255, 255, 255, 0.24) !important;',
            '  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 4px 14px -4px rgba(0, 0, 0, 0.40) !important;',
            '}',
            ':root[data-mgga-dark="1"] #' + FAB_ID + ':hover,',
            ':root:not([data-mgga-dark="0"]) body.theme-dark #' + FAB_ID + ':hover,',
            ':root:not([data-mgga-dark="0"]) body.theme-coloured #' + FAB_ID + ':hover,',
            'html.dark:not([data-mgga-dark="0"]) #' + FAB_ID + ':hover {',
            '  background: rgba(24, 28, 42, 0.44) !important;',
            '  border-color: rgba(255, 255, 255, 0.38) !important;',
            '  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.34), 0 6px 18px -6px rgba(0, 0, 0, 0.52) !important;',
            '}',
            '#' + FAB_ID + ':active { transform: translateX(0) scale(.96) !important; }',
            /* 行内 code 保护，排除 pre 内代码块 */
            'body.mgga-appearance-on code:not(pre code) {',
            '  background-color: color-mix(in srgb, var(--foreground) 12%, transparent) !important;',
            '  color: var(--foreground) !important;',
            '  border: 1px solid var(--mgga-hr-color, transparent) !important;',
            '  border-radius: 4px !important;',
            '}',
            /* 强调色文本收窄至消息正文区外链，避免误伤侧栏「新建会话」等导航 <a> */
            'body.mgga-appearance-on .prose a:not([class*="text-red"]):not([class*="text-error"]):not([class*="text-destructive"])' +
                ':not([class*="text-warning"]):not([class*="text-danger"]):not([class*="text-success"]):not([class*="text-green"]),',
            'body.mgga-appearance-on [data-message-content] a:not([class*="text-red"]):not([class*="text-error"]):not([class*="text-destructive"])' +
                ':not([class*="text-warning"]):not([class*="text-danger"]):not([class*="text-success"]):not([class*="text-green"]),',
            'body.mgga-appearance-on [class*="markdown"] a:not([class*="text-red"]):not([class*="text-error"]):not([class*="text-destructive"])' +
                ':not([class*="text-warning"]):not([class*="text-danger"]):not([class*="text-success"]):not([class*="text-green"]) { color: var(--mgga-accent) !important; }',
            'body.mgga-appearance-on [class~="text-accent"] { color: var(--mgga-accent) !important; }',
            'body.mgga-appearance-on a.text-accent { color: var(--mgga-accent) !important; }',
            '@media (prefers-reduced-motion: reduce) { #' + PANEL_ID + ' { animation: none !important; } }'
        ].concat(panelCssV2()).join('\n');
        if (existing) { existing.textContent = CSS; return; }
        var st = document.createElement('style');
        st.id = STYLE_ID;
        st.textContent = CSS;
        (document.head || document.documentElement).appendChild(st);
    }

    // ---------- 面板 ----------
    function el(tag, cls, txt) {
        var node = document.createElement(tag);
        if (cls) node.className = cls;
        if (txt != null) node.textContent = txt;
        return node;
    }

    function swatchStyle(p) {
        if (p.id === 'none') return 'background:#e9eaee';
        if (String(p.css || '').indexOf('/') > -1) return 'background:' + p.css + ';';
        return 'background-image:' + p.css + ';background-size:cover;background-position:center;';
    }

    function alphaToTransparencyPct(a) {
        return Math.round((1 - clampNum(a, 0, 1, 0.62)) * 100);
    }

    function transparencyPctToAlpha(tPct) {
        return Number((1 - clampNum(tPct, 0, 100, 38) / 100).toFixed(2));
    }

    function fmt(n, unit) {
        if (!isFinite(Number(n))) return '—';
        if (unit === 'px') return Math.round(n) + 'px';
        if (unit === 'x') return Number(n).toFixed(2) + '×';
        if (unit === 'deg') return Math.round(n) + '°';
        if (unit === 'pct') return Math.round(n) + '%';
        return Math.round(n * 100) + '%';
    }

    function blurRangeOnRelease(r) {
        if (!r || typeof r.blur !== 'function') return null;
        var doBlur = function () {
            try { r.blur(); } catch (e) { void e; }
        };
        if (typeof r.addEventListener === 'function') {
            r.addEventListener('pointerup', doBlur);
            r.addEventListener('mouseup', doBlur);
        }
        return doBlur;
    }

    function makeSlider(label, min, max, step, value, onInput, unit, key, onCommit) {
        var row = el('div', 'mgga-ap-row');
        row.appendChild(el('label', '', label));
        var r = document.createElement('input');
        r.type = 'range';
        r.min = String(min); r.max = String(max); r.step = String(step); r.value = String(value);
        var v = el('span', 'mgga-ap-val', fmt(value, unit));
        if (key) { r.setAttribute('data-key', key); row.setAttribute('data-key', key); }
        // 轨道填充进度：CSS 用 --fill 画「已选段」，原生 range 没有这个能力
        var paintFill = function () {
            var lo = Number(min), hi = Number(max);
            var pct = hi > lo ? ((Number(r.value) - lo) / (hi - lo)) * 100 : 0;
            try { r.style.setProperty('--fill', Math.max(0, Math.min(100, pct)).toFixed(1) + '%'); } catch (e) { void e; }
        };
        paintFill();
        r.oninput = function () {
            var n = Number(r.value);
            paintFill();
            v.textContent = fmt(n, unit);
            onInput(n);
        };
        var blurSlider = blurRangeOnRelease(r);
        r.onchange = function () {
            var n = Number(r.value);
            paintFill();
            v.textContent = fmt(n, unit);
            if (typeof onCommit === 'function') onCommit(n);
            else { save(); syncPanel(); }
            if (blurSlider) blurSlider();
        };
        row.appendChild(r);
        row.appendChild(v);
        return row;
    }

    var DEFAULT_NOTE = 'Esc 关闭本面板，点击左侧悬浮按钮可再次打开。点击工作区不会误关面板，调整效果即时可见。';

    function makeZoneSlider(label, key, getVal, onSet, onReset, onCommit) {
        var row = el('div', 'mgga-ap-row');
        row.setAttribute('data-key', key);
        row.title = '0% 为实底，100% 为全透明看壁纸';
        row.appendChild(el('label', '', label));
        var r = document.createElement('input');
        r.type = 'range';
        r.min = '0'; r.max = '100'; r.step = '1';
        r.setAttribute('data-key', key);
        var cur = getVal();
        var eff = (cur === null || cur === undefined) ? clampNum(state.glass && state.glass.alpha, 0, 1, 0.62) : clampNum(cur, 0, 1, 0.62);
        var effPct = alphaToTransparencyPct(eff);
        r.value = String(effPct);
        try { r.style.setProperty('--fill', effPct.toFixed(1) + '%'); } catch (e) { void e; }
        var v = el('span', 'mgga-ap-val', (cur === null || cur === undefined) ? '跟随' : effPct + '%');
        r.oninput = function () {
            var tPct = clampNum(r.value, 0, 100, 38);
            try { r.style.setProperty('--fill', tPct.toFixed(1) + '%'); } catch (e) { void e; }
            v.textContent = Math.round(tPct) + '%';
            onSet(transparencyPctToAlpha(tPct));
        };
        var blurSlider = blurRangeOnRelease(r);
        r.onchange = function () {
            var tPct = clampNum(r.value, 0, 100, 38);
            var n = transparencyPctToAlpha(tPct);
            if (typeof onCommit === 'function') onCommit(n);
            else { save(); syncPanel(); }
            if (blurSlider) blurSlider();
        };
        var btn = el('button', 'mgga-ap-mini', '跟随整体');
        btn.type = 'button';
        btn.setAttribute('data-key', key + '-auto');
        btn.setAttribute('data-on', (cur === null || cur === undefined) ? '1' : '0');
        btn.onclick = function () { onReset(); };
        row.appendChild(r);
        row.appendChild(v);
        row.appendChild(btn);
        return row;
    }

    function savePreset(name) {
        var nm = String(name || '').trim() || ('预设 ' + ((state.presets && state.presets.length) + 1));
        state.presets = sanitizePresets(state.presets || []);
        var item = {
            id: 'p-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
            name: nm.slice(0, 40),
            createdAt: Date.now(),
            config: {
                wp: clone(state.wp),
                texture: clone(state.texture),
                glass: clone(state.glass),
                accent: clone(state.accent),
                scheme: clone(state.scheme),
                text: clone(state.text),
                detail: clone(state.detail),
                customCss: String(state.customCss || '')
            }
        };
        state.presets.push(item);
        save();
        if (panelEl && panelEl.__renderPresets) panelEl.__renderPresets();
        return clone(item);
    }

    function applyPreset(id) {
        var list = state.presets || [];
        var hit = null;
        for (var i = 0; i < list.length; i++) {
            if (list[i] && list[i].id === id) { hit = list[i]; break; }
        }
        if (!hit || !hit.config) return false;
        ensureAutoEnabled();
        var d = defaults();
        var c = hit.config;
        state.wp = Object.assign(d.wp, clone(c.wp || {}));
        state.wp.brightness = Math.round(clampNum(state.wp.brightness, 30, 200, 100));
        state.wp.contrast = Math.round(clampNum(state.wp.contrast, 50, 200, 100));
        state.texture = {
            kind: validTextureKind(c.texture && c.texture.kind),
            opacity: clampNum(c.texture && c.texture.opacity, 0, 1, 0.35)
        };
        state.glass = Object.assign(d.glass, clone(c.glass || {}));
        state.glass.alphaSidebar = parseNullableAlpha(state.glass.alphaSidebar);
        state.glass.alphaChat = parseNullableAlpha(state.glass.alphaChat);
        state.glass.alphaInput = parseNullableAlpha(state.glass.alphaInput);
        state.glass.alphaHeader = parseNullableAlpha(state.glass.alphaHeader);
        state.glass.surfaceBlur = Math.round(clampNum((c.glass && c.glass.surfaceBlur !== undefined) ? c.glass.surfaceBlur : 0, 0, 20, 0));
        state.glass.controlBlur = (typeof state.glass.controlBlur === 'boolean') ? state.glass.controlBlur : true;
        state.glass.readabilityGuard = (typeof state.glass.readabilityGuard === 'boolean') ? state.glass.readabilityGuard : false;
        state.accent = Object.assign(d.accent, clone(c.accent || {}));
        state.scheme = Object.assign(d.scheme, clone(c.scheme || {}));
        state.text = {
            color: normalizeHexColor(c.text && c.text.color),
            shadow: clampNum((c.text && c.text.shadow !== undefined) ? c.text.shadow : 0, 0, 1, 0)
        };
        state.detail = Object.assign(d.detail, clone(c.detail || {}));
        state.customCss = typeof c.customCss === 'string' ? c.customCss : '';
        if (state.wp.kind === 'image' && !activeImgData()) {
            ensureWpImageLoaded(activeImgId());
        }
        save();
        apply();
        refreshPanel();
        if (panelEl && panelEl.__note) panelEl.__note.textContent = '已应用预设：' + hit.name;
        return true;
    }

    function deletePreset(id) {
        var list = state.presets || [];
        state.presets = list.filter(function (x) { return x && x.id !== id; });
        save();
        if (panelEl && panelEl.__renderPresets) panelEl.__renderPresets();
    }

    function buildPanel() {
        var stale = document.getElementById(PANEL_ID);
        if (stale) stale.remove();
        var p = el('div');
        p.id = PANEL_ID;

        // 顶栏（常驻固定）
        var hd = el('div', 'mgga-ap-hd');
        var hdmain = el('div', 'mgga-ap-hdmain');
        hdmain.appendChild(el('div', 'mgga-ap-title', '外观工作室'));
        hdmain.appendChild(el('span', 'mgga-ap-chev', '⌄'));
        hdmain.onclick = function () { setCollapsed(!isCollapsed()); };
        hd.appendChild(hdmain);
        var hdAct = el('div', 'mgga-ap-hd-actions');
        var bResetTop = el('button', 'mgga-ap-btn mgga-ap-keep mgga-ap-reset-top', '恢复原版');
        bResetTop.type = 'button';
        bResetTop.title = '一键清理所有外观自定义与自定义 CSS 并还原官方原版';
        bResetTop.onclick = function () { resetToNative(); };
        hdAct.appendChild(bResetTop);
        var close = el('button', 'mgga-ap-close', '✕');
        close.type = 'button';
        close.title = '关闭（Esc）';
        close.setAttribute('aria-label', '关闭外观工作室');
        close.onclick = function () { togglePanel(false); };
        hdAct.appendChild(close);
        hd.appendChild(hdAct);
        p.appendChild(hd);

        // 第二行常驻：启用主开关 + 实时状态标签
        var topBar = el('div', 'mgga-ap-top');
        var lab0 = el('label', 'mgga-ap-toggle');
        var chk = document.createElement('input');
        chk.type = 'checkbox';
        chk.setAttribute('data-key', 'enabled');
        chk.checked = !!state.enabled;
        chk.onchange = function () {
            state.enabled = chk.checked;
            save(); apply(); syncPanel();
            if (p.__note) p.__note.textContent = state.enabled ? '已启用自定义外观' : '已关闭自定义外观，当前为官方原版';
        };
        lab0.appendChild(chk);
        lab0.appendChild(document.createTextNode('启用自定义外观'));
        topBar.appendChild(lab0);
        var status = el('div', 'mgga-ap-note mgga-ap-status', '');
        topBar.appendChild(status);
        p.__status = status;
        p.appendChild(topBar);

        var bodyWrap = el('div', 'mgga-ap-body');
        p.appendChild(bodyWrap);
        p.__body = bodyWrap;

        // ==================== 第一层：基础层 ====================
        bodyWrap.appendChild(el('div', 'mgga-ap-sec', '自定义背景'));
        var rowImg = el('div', 'mgga-ap-row');
        var bImg = el('button', 'mgga-ap-btn mgga-ap-btn-primary', '添加本地图片…');
        bImg.type = 'button';
        bImg.onclick = function () { ensureAutoEnabled(); pickImage(); };
        rowImg.appendChild(bImg);
        bodyWrap.appendChild(rowImg);

        // 「我的壁纸画廊」多图缩略网格（存在本地图时展现，下面 6 个预设 3×2 刚好填满 0 空洞）
        var galleryEl = el('div', 'mgga-ap-gallery');
        galleryEl.setAttribute('data-empty', '1');
        bodyWrap.appendChild(galleryEl);
        p.__galleryEl = galleryEl;

        var grid = el('div', 'mgga-ap-grid');
        var noneSw = el('div', 'mgga-ap-sw');
        noneSw.setAttribute('style', swatchStyle({ id: 'none' }));
        noneSw.setAttribute('data-id', 'none');
        noneSw.setAttribute('data-tone', 'light');
        noneSw.setAttribute('data-on', (state.wp.kind === 'none') ? '1' : '0');
        noneSw.appendChild(el('span', '', '纯色无图'));
        var resetClashingTextToAuto = function () {
            var lockedCol = normalizeHexColor(state.text && state.text.color);
            if (!lockedCol) return;
            var bgLum = computeEffectiveBgLuma();
            var fgLum = colorLum(lockedCol);
            if ((bgLum < 0.48 && fgLum < 0.45) || (bgLum >= 0.48 && fgLum >= 0.45)) {
                state.text.color = null;
            }
        };
        noneSw.onclick = function () {
            ensureAutoEnabled();
            state.wp.kind = 'none';
            resetClashingTextToAuto();
            save(); apply(); refreshPanel();
            if (p.__note) p.__note.textContent = '已切为纯色无图';
        };
        grid.appendChild(noneSw);

        PRESETS.forEach(function (pr) {
            if (pr.id === 'mesh' || pr.id === 'plain') return;
            var sw = el('div', 'mgga-ap-sw');
            sw.setAttribute('style', swatchStyle(pr));
            sw.setAttribute('data-id', pr.id);
            sw.setAttribute('data-tone', pr.id === 'noir' ? 'dark' : 'light');
            sw.setAttribute('data-on', (state.wp.kind === 'preset' && state.wp.id === pr.id) ? '1' : '0');
            sw.appendChild(el('span', '', pr.name));
            sw.onclick = function () {
                ensureAutoEnabled();
                state.wp.kind = 'preset';
                state.wp.id = pr.id;
                resetClashingTextToAuto();
                save(); apply(); refreshPanel();
                if (p.__note) p.__note.textContent = '已切换壁纸：' + pr.name;
            };
            grid.appendChild(sw);
        });
        bodyWrap.appendChild(grid);

        var fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = 'image/*';
        fileInput.multiple = true;
        fileInput.style.display = 'none';
        fileInput.onchange = function () {
            var files = fileInput.files;
            if (files && files.length) {
                ensureAutoEnabled();
                for (var fi = 0; fi < files.length; fi++) {
                    if (files[fi]) importImage(files[fi]);
                }
            }
            fileInput.value = '';
        };
        bodyWrap.appendChild(fileInput);

        var commitSlider = function () { save(); syncPanel(); updateStatus(); };
        var onSliderAutoEnable = function () {
            if (!state.enabled) {
                ensureAutoEnabled();
                save(); apply(); syncPanel();
                return true;
            }
            return false;
        };

        bodyWrap.appendChild(el('div', 'mgga-ap-sec', '透明与模糊'));
        var alphaCur = isFinite(Number(state.glass.alpha)) ? Number(state.glass.alpha) : 0.62;
        var alphaRow = makeSlider('表面透明度', 0, 100, 1, alphaToTransparencyPct(alphaCur), function (tPct) {
            state.glass.on = true;
            state.glass.alpha = transparencyPctToAlpha(tPct);
            if (!onSliderAutoEnable()) applySoft('glass');
        }, 'pct', 'alpha', commitSlider);
        alphaRow.title = '0% 为实底，100% 为全透明看壁纸';
        bodyWrap.appendChild(alphaRow);
        var alphaHint = el('div', 'mgga-ap-hint', '无壁纸时保持原版实底，选择图片或背景后生效');
        alphaHint.style.display = (state.wp && state.wp.kind === 'none') ? '' : 'none';
        bodyWrap.appendChild(alphaHint);
        p.__alphaHint = alphaHint;
        bodyWrap.appendChild(makeSlider('背景模糊', 0, 24, 1, state.wp.blur, function (v) {
            state.wp.blur = v;
            if (!onSliderAutoEnable()) applySoft('wp');
        }, 'px', 'blur', commitSlider));
        var wpBrightnessCur = Math.round(clampNum(state.wp && state.wp.brightness, 30, 200, 100));
        bodyWrap.appendChild(makeSlider('背景亮度', 30, 200, 5, wpBrightnessCur, function (v) {
            state.wp.brightness = Math.round(clampNum(v, 30, 200, 100));
            if (!onSliderAutoEnable()) applySoft('wp');
        }, 'pct', 'brightness', commitSlider));
        var wpContrastCur = Math.round(clampNum(state.wp && state.wp.contrast, 50, 200, 100));
        bodyWrap.appendChild(makeSlider('背景对比度', 50, 200, 5, wpContrastCur, function (v) {
            state.wp.contrast = Math.round(clampNum(v, 50, 200, 100));
            if (!onSliderAutoEnable()) applySoft('wp');
        }, 'pct', 'contrast', commitSlider));
        var surfaceBlurCur = Math.round(clampNum(state.glass && state.glass.surfaceBlur, 0, 20, 0));
        bodyWrap.appendChild(makeSlider('全屏磨砂', 0, 20, 1, surfaceBlurCur, function (v) {
            state.glass.on = true;
            state.glass.surfaceBlur = Math.round(v);
            if (!onSliderAutoEnable()) applySoft('glass');
        }, 'px', 'surfaceBlur', commitSlider));

        bodyWrap.appendChild(el('div', 'mgga-ap-sec', '字体与清晰度'));
        var rowTextCol = el('div', 'mgga-ap-row');
        rowTextCol.appendChild(el('label', '', '字体颜色'));
        var tcBar = el('div', 'mgga-ap-tc-bar');
        var TEXT_SWATCHES = [
            { id: 'auto', name: '自动（跟随主题）', color: null, cls: 'mgga-ap-tc-sw mgga-ap-tc-auto', label: '自动' },
            { id: 'white', name: '纯白 #ffffff', color: '#ffffff', cls: 'mgga-ap-tc-sw' },
            { id: 'soft-white', name: '柔和白 #f4f4f6', color: '#f4f4f6', cls: 'mgga-ap-tc-sw' },
            { id: 'warm-cream', name: '暖米白 #fff4dc', color: '#fff4dc', cls: 'mgga-ap-tc-sw' },
            { id: 'charcoal', name: '深炭黑 #18181b', color: '#18181b', cls: 'mgga-ap-tc-sw' },
            { id: 'black', name: '纯黑 #000000', color: '#000000', cls: 'mgga-ap-tc-sw' }
        ];
        var curTextColor = normalizeHexColor(state.text && state.text.color);
        TEXT_SWATCHES.forEach(function (swDef) {
            var btn = el('button', swDef.cls, swDef.label || '');
            btn.type = 'button';
            btn.title = swDef.name;
            btn.setAttribute('data-text-color', swDef.color || '');
            btn.setAttribute('data-on', ((swDef.color || '') === (curTextColor || '')) ? '1' : '0');
            if (swDef.color) btn.style.backgroundColor = swDef.color;
            btn.onclick = function () {
                ensureAutoEnabled();
                state.text = state.text || { color: null, shadow: 0 };
                state.text.color = swDef.color;
                save(); apply(); refreshPanel();
                if (p.__note) p.__note.textContent = swDef.color ? ('字体颜色已设为：' + swDef.name) : '字体颜色已恢复自动';
            };
            tcBar.appendChild(btn);
        });
        var tcPicker = document.createElement('input');
        tcPicker.type = 'color';
        tcPicker.className = 'mgga-ap-tc-picker';
        tcPicker.title = '自由取色（任意颜色）';
        tcPicker.setAttribute('data-key', 'textColorPicker');
        tcPicker.value = curTextColor || normalizeHexColor(resolveEffectiveTextColor()) || '#ffffff';
        var onPickColor = function () {
            var hx = normalizeHexColor(tcPicker.value);
            if (!hx) return;
            state.text = state.text || { color: null, shadow: 0 };
            state.text.color = hx;
            if (!onSliderAutoEnable()) applySoft('textShadow');
        };
        tcPicker.oninput = onPickColor;
        tcPicker.onchange = function () {
            var hx = normalizeHexColor(tcPicker.value);
            if (!hx) return;
            ensureAutoEnabled();
            state.text = state.text || { color: null, shadow: 0 };
            state.text.color = hx;
            save(); apply(); syncPanel();
        };
        tcBar.appendChild(tcPicker);
        rowTextCol.appendChild(tcBar);
        bodyWrap.appendChild(rowTextCol);

        var textShadowCur = clampNum((state.text && state.text.shadow !== undefined) ? state.text.shadow : 0, 0, 1, 0);
        bodyWrap.appendChild(makeSlider('文字防糊投影', 0.00, 1.00, 0.01, textShadowCur, function (v) {
            state.text = state.text || { color: null, shadow: 0 };
            state.text.shadow = v;
            if (!onSliderAutoEnable()) applySoft('shadow');
        }, '', 'textShadow', commitSlider));

        bodyWrap.appendChild(el('div', 'mgga-ap-sec', '质感滤镜（叠加在背景上）'));
        var tgrid = el('div', 'mgga-ap-tex-grid');
        var curTexKind = (state.texture && validTextureKind(state.texture.kind)) || 'none';
        TEXTURES.forEach(function (tx) {
            var card = el('div', 'mgga-ap-tex');
            card.setAttribute('data-tex-id', tx.id);
            card.setAttribute('data-on', curTexKind === tx.id ? '1' : '0');
            var prev = el('div', 'mgga-ap-tex-prev');
            var pat = texturePattern(tx.id, false);
            if (tx.id !== 'none') {
                prev.style.backgroundImage = pat.bgImage;
                prev.style.backgroundSize = pat.bgSize;
                prev.style.backgroundRepeat = pat.bgRepeat;
            }
            card.appendChild(prev);
            card.appendChild(el('span', '', tx.name));
            card.onclick = function () {
                ensureAutoEnabled();
                state.texture = state.texture || { kind: 'none', opacity: 0.35 };
                state.texture.kind = tx.id;
                save(); apply(); refreshPanel();
                if (p.__note) p.__note.textContent = tx.id === 'none' ? '已关闭质感滤镜' : ('已叠加质感滤镜：' + tx.name);
            };
            tgrid.appendChild(card);
        });
        bodyWrap.appendChild(tgrid);
        var texOpCur = clampNum(state.texture && state.texture.opacity, 0, 1, 0.35);
        bodyWrap.appendChild(makeSlider('滤镜强度', 0.00, 1.00, 0.01, texOpCur, function (v) {
            state.texture = state.texture || { kind: 'none', opacity: 0.35 };
            state.texture.opacity = v;
            if (!onSliderAutoEnable()) applySoft('texture');
        }, '', 'texOpacity', commitSlider));

        // ==================== 第二层：高级自由度抽屉 ====================
        var advOpen = !!(state.ui && state.ui.advancedOpen);
        var advBtn = el('button', 'mgga-ap-adv-toggle', advOpen ? '高级自由度 ▾' : '高级自由度 ▸');
        advBtn.type = 'button';
        advBtn.setAttribute('data-key', 'advToggle');
        var advBody = el('div', 'mgga-ap-adv-body');
        advBody.setAttribute('data-open', advOpen ? '1' : '0');
        advBtn.onclick = function () {
            state.ui = state.ui || {};
            state.ui.advancedOpen = !state.ui.advancedOpen;
            advBody.setAttribute('data-open', state.ui.advancedOpen ? '1' : '0');
            advBtn.textContent = state.ui.advancedOpen ? '高级自由度 ▾' : '高级自由度 ▸';
            save();
        };
        bodyWrap.appendChild(advBtn);
        bodyWrap.appendChild(advBody);
        p.__advBtn = advBtn;
        p.__advBody = advBody;

        // 1. 分区独立表面透明度
        advBody.appendChild(el('div', 'mgga-ap-subsec', '分区独立表面透明度'));
        var zoneDefs = [
            { label: '侧边栏', key: 'alphaSidebar' },
            { label: '聊天主区', key: 'alphaChat' },
            { label: '输入框', key: 'alphaInput' },
            { label: '顶栏', key: 'alphaHeader' }
        ];
        zoneDefs.forEach(function (zd) {
            advBody.appendChild(makeZoneSlider(
                zd.label,
                zd.key,
                function () { return state.glass ? state.glass[zd.key] : null; },
                function (v) {
                    state.glass.on = true;
                    state.glass[zd.key] = v;
                    if (!onSliderAutoEnable()) applySoft('glass');
                },
                function () {
                    ensureAutoEnabled();
                    state.glass[zd.key] = null;
                    save(); apply(); refreshPanel();
                    if (p.__note) p.__note.textContent = zd.label + '透明度已恢复跟随整体';
                },
                commitSlider
            ));
        });

        // 2. 背景精细控制
        advBody.appendChild(el('div', 'mgga-ap-subsec', '背景精细控制'));
        var rowFit = el('div', 'mgga-ap-row');
        rowFit.appendChild(el('label', '', '铺放方式'));
        var segFit = el('div', 'mgga-ap-seg');
        [{ k: 'cover', t: '填充' }, { k: 'contain', t: '适应' }, { k: 'tile', t: '平铺' }].forEach(function (it) {
            var fb = el('button', 'mgga-ap-seg-btn', it.t);
            fb.type = 'button';
            fb.setAttribute('data-fit', it.k);
            fb.setAttribute('data-on', ((state.wp.fit || 'cover') === it.k) ? '1' : '0');
            fb.onclick = function () {
                ensureAutoEnabled();
                state.wp.fit = it.k;
                save(); apply(); syncPanel();
                if (p.__note) p.__note.textContent = '铺放方式已设为：' + it.t;
            };
            segFit.appendChild(fb);
        });
        rowFit.appendChild(segFit);
        advBody.appendChild(rowFit);

        advBody.appendChild(makeSlider('铺满缩放', 1, 1.8, 0.02, state.wp.scale || 1, function (v) {
            state.wp.scale = v;
            if (!onSliderAutoEnable()) applySoft('wp');
        }, 'x', 'scale', commitSlider));

        var veilCur = veilPlan();
        var dimRow = makeSlider('壁纸压暗', 0, 0.85, 0.01, veilCur, function (v) {
            state.wp.dim = v;
            if (!onSliderAutoEnable()) applySoft('wp');
        }, '', 'dim', commitSlider);
        var bDimAuto = el('button', 'mgga-ap-mini', '自动');
        bDimAuto.type = 'button';
        bDimAuto.setAttribute('data-key', 'dim-auto');
        bDimAuto.setAttribute('data-on', (state.wp.dim === null || state.wp.dim === undefined) ? '1' : '0');
        bDimAuto.onclick = function () {
            ensureAutoEnabled();
            state.wp.dim = null;
            save(); apply(); refreshPanel();
            if (p.__note) p.__note.textContent = '壁纸遮罩已恢复自动';
        };
        dimRow.appendChild(bDimAuto);
        advBody.appendChild(dimRow);

        // 3. 文字可读性自动保护独立开关
        advBody.appendChild(el('div', 'mgga-ap-subsec', '保护与细节'));
        var rowGuard = el('div', 'mgga-ap-row');
        var labGuard = el('label', 'mgga-ap-toggle');
        var chkGuard = document.createElement('input');
        chkGuard.type = 'checkbox';
        chkGuard.setAttribute('data-key', 'readabilityGuard');
        chkGuard.checked = !!(state.glass && state.glass.readabilityGuard === true);
        chkGuard.onchange = function () {
            ensureAutoEnabled();
            state.glass.readabilityGuard = chkGuard.checked;
            save(); apply(); refreshPanel();
            if (p.__note) p.__note.textContent = chkGuard.checked ? '已开启文字可读性自动保护' : '已解除下限钳位（可自由拉到底透出壁纸）';
        };
        labGuard.appendChild(chkGuard);
        labGuard.appendChild(document.createTextNode('文字可读性自动保护'));
        rowGuard.appendChild(labGuard);
        advBody.appendChild(rowGuard);

        var rowG = el('div', 'mgga-ap-row');
        var labG = el('label', 'mgga-ap-toggle');
        var chkG = document.createElement('input');
        chkG.type = 'checkbox';
        chkG.setAttribute('data-key', 'glassOn');
        chkG.checked = !!state.glass.on;
        chkG.onchange = function () {
            ensureAutoEnabled();
            state.glass.on = chkG.checked; save(); apply(); refreshPanel();
            if (p.__note) p.__note.textContent = state.glass.on ? '已开启表面半透明' : '已切换为实心表面';
        };
        labG.appendChild(chkG);
        labG.appendChild(document.createTextNode('表面半透明'));
        rowG.appendChild(labG);
        advBody.appendChild(rowG);

        var rowCB = el('div', 'mgga-ap-row');
        var labCB = el('label', 'mgga-ap-toggle');
        var chkCB = document.createElement('input');
        chkCB.type = 'checkbox';
        chkCB.setAttribute('data-key', 'controlBlur');
        chkCB.checked = !(state.glass && state.glass.controlBlur === false);
        chkCB.onchange = function () {
            ensureAutoEnabled();
            state.glass.controlBlur = chkCB.checked;
            save(); applySoft('glass'); refreshPanel();
            if (p.__note) p.__note.textContent = chkCB.checked ? '已开启输入框轻磨砂玻璃' : '已关闭输入框轻磨砂（极致省电流畅）';
        };
        labCB.appendChild(chkCB);
        labCB.appendChild(document.createTextNode('输入框轻磨砂'));
        rowCB.appendChild(labCB);
        advBody.appendChild(rowCB);

        var hueVal = (state.accent && typeof state.accent.hue === 'number' && isFinite(state.accent.hue)) ? state.accent.hue : 0;
        var hueRow = makeSlider('强调色相', -180, 180, 5, hueVal, function (v) {
            state.accent = state.accent || {};
            state.accent.hue = v === 0 ? null : v;
            if (!onSliderAutoEnable()) applySoft();
        }, 'deg', 'hue', commitSlider);
        var bHueDef = el('button', 'mgga-ap-mini', '默认');
        bHueDef.type = 'button';
        bHueDef.setAttribute('data-key', 'hue-default');
        bHueDef.setAttribute('data-on', (!state.accent || state.accent.hue === null || state.accent.hue === undefined) ? '1' : '0');
        bHueDef.onclick = function () {
            ensureAutoEnabled();
            state.accent = state.accent || {};
            state.accent.hue = null;
            save(); apply(); refreshPanel();
            if (p.__note) p.__note.textContent = '强调色相已恢复默认';
        };
        hueRow.appendChild(bHueDef);
        advBody.appendChild(hueRow);

        var radiusVal = Math.round(clampNum(state.detail && state.detail.bubbleRadius, 6, 24, 14));
        advBody.appendChild(makeSlider('气泡圆角', 6, 24, 1, radiusVal, function (v) {
            state.detail = state.detail || {};
            state.detail.bubbleRadius = Math.round(v);
            if (!onSliderAutoEnable()) applySoft('detail');
        }, 'px', 'bubbleRadius', commitSlider));

        // 4. 自定义 CSS
        advBody.appendChild(el('div', 'mgga-ap-subsec', '自定义 CSS'));
        var cssArea = document.createElement('textarea');
        cssArea.className = 'mgga-ap-css-input';
        cssArea.setAttribute('data-key', 'customCss');
        cssArea.placeholder = '/* 例：.agy-user-bubble { backdrop-filter: blur(12px); } */';
        cssArea.value = typeof state.customCss === 'string' ? state.customCss : '';
        advBody.appendChild(cssArea);
        p.__cssArea = cssArea;

        var rowCssAct = el('div', 'mgga-ap-row');
        var bApplyCss = el('button', 'mgga-ap-btn mgga-ap-btn-primary', '应用 CSS');
        bApplyCss.type = 'button';
        bApplyCss.setAttribute('data-action', 'apply-css');
        bApplyCss.onclick = function () {
            ensureAutoEnabled();
            state.customCss = String(cssArea.value || '');
            save(); apply(); refreshPanel();
            if (p.__note) p.__note.textContent = state.customCss.trim() ? '已注入自定义 CSS' : '已清空自定义 CSS';
        };
        rowCssAct.appendChild(bApplyCss);
        var bClearCss = el('button', 'mgga-ap-btn', '清空');
        bClearCss.type = 'button';
        bClearCss.setAttribute('data-action', 'clear-css');
        bClearCss.onclick = function () {
            cssArea.value = '';
            state.customCss = '';
            save(); apply(); refreshPanel();
            if (p.__note) p.__note.textContent = '已清空自定义 CSS';
        };
        rowCssAct.appendChild(bClearCss);
        advBody.appendChild(rowCssAct);

        // 5. 多套「我的预设」存档
        advBody.appendChild(el('div', 'mgga-ap-subsec', '我的预设'));
        var rowPresetSave = el('div', 'mgga-ap-row');
        var presetInput = document.createElement('input');
        presetInput.type = 'text';
        presetInput.className = 'mgga-ap-preset-name';
        presetInput.setAttribute('data-key', 'presetName');
        presetInput.placeholder = '预设名称（如：极光微透）';
        rowPresetSave.appendChild(presetInput);
        var bSavePreset = el('button', 'mgga-ap-btn mgga-ap-btn-primary', '保存预设');
        bSavePreset.type = 'button';
        bSavePreset.setAttribute('data-action', 'save-preset');
        bSavePreset.onclick = function () {
            var item = savePreset(presetInput.value);
            presetInput.value = '';
            if (p.__note) p.__note.textContent = '已保存预设：' + item.name;
        };
        rowPresetSave.appendChild(bSavePreset);
        advBody.appendChild(rowPresetSave);

        var presetList = el('div', 'mgga-ap-preset-list');
        presetList.setAttribute('data-key', 'presetList');
        advBody.appendChild(presetList);

        function renderPresets() {
            while (presetList.children && presetList.children.length) {
                presetList.children[presetList.children.length - 1].remove();
            }
            var arr = state.presets || [];
            if (!arr.length) {
                presetList.appendChild(el('div', 'mgga-ap-preset-empty', '暂无保存的预设'));
                return;
            }
            arr.forEach(function (it) {
                var rowP = el('div', 'mgga-ap-preset-item');
                rowP.setAttribute('data-preset-id', it.id);
                rowP.appendChild(el('span', 'mgga-ap-preset-title', it.name));
                var bUse = el('button', 'mgga-ap-mini', '应用');
                bUse.type = 'button';
                bUse.setAttribute('data-action', 'apply-preset');
                bUse.setAttribute('data-preset-id', it.id);
                bUse.onclick = function () { applyPreset(it.id); };
                rowP.appendChild(bUse);
                var bDel = el('button', 'mgga-ap-mini', '删除');
                bDel.type = 'button';
                bDel.setAttribute('data-action', 'delete-preset');
                bDel.setAttribute('data-preset-id', it.id);
                bDel.onclick = function () {
                    deletePreset(it.id);
                    if (p.__note) p.__note.textContent = '已删除预设：' + it.name;
                };
                rowP.appendChild(bDel);
                presetList.appendChild(rowP);
            });
        }
        p.__renderPresets = renderPresets;
        renderPresets();

        // 6. 导入导出 & 浮动入口
        var rowB = el('div', 'mgga-ap-row');
        var bExport = el('button', 'mgga-ap-btn mgga-ap-keep', '导出配置');
        bExport.type = 'button';
        bExport.onclick = exportCfg;
        rowB.appendChild(bExport);
        var bImport = el('button', 'mgga-ap-btn', '导入配置');
        bImport.type = 'button';
        bImport.onclick = function () { ensureAutoEnabled(); cfgInput.click(); };
        rowB.appendChild(bImport);
        advBody.appendChild(rowB);

        var cfgInput = document.createElement('input');
        cfgInput.type = 'file';
        cfgInput.accept = 'application/json,.json';
        cfgInput.style.display = 'none';
        cfgInput.onchange = function () {
            var f = cfgInput.files && cfgInput.files[0];
            if (!f) return;
            var fr = new FileReader();
            fr.onload = function () {
                ensureAutoEnabled();
                try {
                    var o = JSON.parse(String(fr.result));
                    if (!o || typeof o !== 'object' || Array.isArray(o)) {
                        if (p.__note) p.__note.textContent = '导入失败：不是合法配置对象';
                        return;
                    }
                    var imported = parseStateObj(o);
                    if (!imported) {
                        if (p.__note) p.__note.textContent = '导入失败：不是合法配置对象';
                        return;
                    }
                    state = imported;
                    imgCache = Object.create(null);
                    wpLoadingKeys = Object.create(null);
                    lastPaintedBgKey = '';
                    save(); apply(); buildFab(); syncPanel(); syncCollapsedUi();
                    ensureAllGalleryLoaded();
                    if (p.__note) p.__note.textContent = '配置已导入';
                } catch (e) {
                    if (p.__note) p.__note.textContent = '导入失败：不是合法 JSON';
                }
            };
            fr.readAsText(f);
            cfgInput.value = '';
        };
        advBody.appendChild(cfgInput);

        var rowF = el('div', 'mgga-ap-row');
        var labF = el('label', 'mgga-ap-toggle');
        var chkF = document.createElement('input');
        chkF.type = 'checkbox';
        chkF.setAttribute('data-key', 'fab');
        chkF.checked = !!(state.ui && state.ui.fab);
        chkF.onchange = function () {
            state.ui = state.ui || {};
            state.ui.fab = chkF.checked;
            save(); buildFab();
        };
        labF.appendChild(chkF);
        labF.appendChild(document.createTextNode('显示浮动入口'));
        rowF.appendChild(labF);
        advBody.appendChild(rowF);

        var note = el('div', 'mgga-ap-note', DEFAULT_NOTE);
        bodyWrap.appendChild(note);
        p.__note = note;
        p.__file = fileInput;

        ensureStyle();
        document.body.appendChild(p);
        panelEl = p;
        syncCollapsedUi();
        syncPanel();
        return p;
    }

    function setScheme() {
        state.scheme = { id: null };
        if (state.wp && state.wp.kind === 'scheme') state.wp.kind = 'none';
        save();
        apply();
        refreshSwatches();
        syncPanel();
    }

    function selectGalleryImage(id) {
        if (!id) return;
        ensureAutoEnabled();
        var item = findGalleryItem(id);
        state.wp.kind = 'image';
        state.wp.imageId = id;
        if (item && typeof item.luma === 'number' && isFinite(item.luma)) {
            state.wp.imageLuma = item.luma;
            state.wp.lum = item.luma;
        }
        lastPaintedBgKey = '';
        if (!imgCache[id]) {
            ensureWpImageLoaded(id);
        }
        save(); apply(); refreshPanel();
        if (panelEl && panelEl.__note) panelEl.__note.textContent = '已切换至本地图片：' + ((item && item.label) || id);
    }

    function deleteGalleryImage(id) {
        if (!id) return;
        delete imgCache[id];
        delete wpLoadingKeys[id];
        wpDel(id);
        var list = (state.wp && Array.isArray(state.wp.gallery)) ? state.wp.gallery : [];
        state.wp.gallery = list.filter(function (x) { return x && x.id !== id; });
        if (state.wp.kind === 'image' && activeImgId() === id) {
            if (state.wp.gallery.length > 0) {
                var nextItem = state.wp.gallery[0];
                state.wp.kind = 'image';
                state.wp.imageId = nextItem.id;
                if (typeof nextItem.luma === 'number' && isFinite(nextItem.luma)) {
                    state.wp.imageLuma = nextItem.luma;
                    state.wp.lum = nextItem.luma;
                }
                if (!imgCache[nextItem.id]) ensureWpImageLoaded(nextItem.id);
            } else {
                state.wp.kind = 'none';
                state.wp.imageId = null;
                delete state.wp.lum;
                delete state.wp.imageLuma;
            }
        } else if (state.wp.imageId === id) {
            state.wp.imageId = state.wp.gallery.length ? state.wp.gallery[0].id : null;
        }
        lastPaintedBgKey = '';
        save(); apply(); refreshPanel();
        if (panelEl && panelEl.__note) panelEl.__note.textContent = '已删除本地图片';
    }

    function renderGallery() {
        if (!panelEl || !panelEl.__galleryEl) return;
        var gEl = panelEl.__galleryEl;
        var list = (state.wp && Array.isArray(state.wp.gallery)) ? state.wp.gallery : [];
        if (list.length === 0 && (imgCache['current'] || (state.wp && state.wp.kind === 'image'))) {
            var fallbackId = activeImgId();
            upsertGalleryItem(fallbackId, {
                label: fallbackId === 'current' ? '我的图片 1' : undefined,
                luma: (typeof state.wp.imageLuma === 'number' ? state.wp.imageLuma : (typeof state.wp.lum === 'number' ? state.wp.lum : null))
            });
            list = state.wp.gallery;
        }
        gEl.setAttribute('data-empty', list.length ? '0' : '1');
        while (gEl.children && gEl.children.length) {
            gEl.children[gEl.children.length - 1].remove();
        }
        var curId = activeImgId();
        for (var i = 0; i < list.length; i++) {
            (function (item) {
                if (!item || !item.id) return;
                var isActive = (state.wp.kind === 'image' && curId === item.id);
                var card = el('div', 'mgga-ap-gal-item mgga-ap-myimg-card mgga-ap-sw-myimg');
                card.setAttribute('data-empty', '0');
                card.setAttribute('data-id', 'my-image');
                card.setAttribute('data-wp-id', item.id);
                card.setAttribute('data-on', isActive ? '1' : '0');
                card.setAttribute('data-tone', (typeof item.luma === 'number' && item.luma > 0.55) ? 'light' : 'dark');
                card.title = (item.label || item.id) + (isActive ? '（当前壁纸）' : '（点击切换）');
                var thumb = el('div', 'mgga-ap-gal-thumb');
                if (imgCache[item.id]) {
                    thumb.style.backgroundImage = 'url("' + imgCache[item.id] + '")';
                } else {
                    ensureWpImageLoaded(item.id);
                }
                var lbl = el('div', 'mgga-ap-gal-label', item.label || '我的图片');
                var delBtn = el('button', 'mgga-ap-gal-del mgga-ap-myimg-clear', '×');
                delBtn.type = 'button';
                delBtn.title = '删除此壁纸';
                delBtn.setAttribute('aria-label', '删除壁纸 ' + (item.label || item.id));
                delBtn.onclick = function (ev) {
                    if (ev && typeof ev.stopPropagation === 'function') ev.stopPropagation();
                    deleteGalleryImage(item.id);
                };
                card.onclick = function () { selectGalleryImage(item.id); };
                card.appendChild(thumb);
                card.appendChild(lbl);
                card.appendChild(delBtn);
                gEl.appendChild(card);
            })(list[i]);
        }
    }

    function refreshSwatches() {
        if (!panelEl) return;
        renderGallery();
        var list = panelEl.querySelectorAll('.mgga-ap-sw');
        for (var i = 0; i < list.length; i++) {
            var id = list[i].getAttribute('data-id');
            if (!id) continue;
            var on = id === 'my-image'
                ? (state.wp.kind === 'image')
                : (id === 'none'
                    ? (state.wp.kind === 'none')
                    : (state.wp.kind === 'preset' && state.wp.id === id));
            list[i].setAttribute('data-on', on ? '1' : '0');
        }
        var texCards = panelEl.querySelectorAll('.mgga-ap-tex');
        var curTex = (state.texture && validTextureKind(state.texture.kind)) || 'none';
        var scT = currentScheme();
        var darkT = scT ? scT.mode === 'dark' : isDarkTheme();
        for (var ti = 0; ti < texCards.length; ti++) {
            var tid = texCards[ti].getAttribute('data-tex-id');
            texCards[ti].setAttribute('data-on', tid === curTex ? '1' : '0');
            var prevEl = texCards[ti].querySelector('.mgga-ap-tex-prev');
            if (prevEl && tid && tid !== 'none') {
                var pat = texturePattern(tid, darkT);
                prevEl.style.backgroundImage = pat.bgImage;
                prevEl.style.backgroundSize = pat.bgSize;
                prevEl.style.backgroundRepeat = pat.bgRepeat;
            }
        }
        var chips = panelEl.querySelectorAll('.mgga-ap-chip');
        var curSchemeId = (state.scheme && state.scheme.id) || '';
        for (var j = 0; j < chips.length; j++) {
            chips[j].setAttribute('data-on', chips[j].getAttribute('data-id') === curSchemeId ? '1' : '0');
        }
    }

    function syncPanel() {
        if (!panelEl) return;
        panelEl.setAttribute('data-enabled', state.enabled ? '1' : '0');
        var darkUI = isDarkTheme();
        panelEl.setAttribute('data-panel-tone', darkUI ? 'dark' : 'light');
        try { if (document.documentElement) document.documentElement.setAttribute('data-mgga-dark', darkUI ? '1' : '0'); } catch (e) { void e; }

        var chkEnabled = panelEl.querySelector('input[data-key="enabled"]');
        if (chkEnabled) chkEnabled.checked = !!state.enabled;
        var chkGlass = panelEl.querySelector('input[data-key="glassOn"]');
        if (chkGlass) chkGlass.checked = !!(state.glass && state.glass.on);
        var chkControlBlur = panelEl.querySelector('input[data-key="controlBlur"]');
        if (chkControlBlur) chkControlBlur.checked = !(state.glass && state.glass.controlBlur === false);
        var chkGuard = panelEl.querySelector('input[data-key="readabilityGuard"]');
        if (chkGuard) chkGuard.checked = !!(state.glass && state.glass.readabilityGuard === true);
        var chkFab = panelEl.querySelector('input[data-key="fab"]');
        if (chkFab) chkFab.checked = !!(state.ui && state.ui.fab);

        var advOpen = !!(state.ui && state.ui.advancedOpen);
        if (panelEl.__advBody) panelEl.__advBody.setAttribute('data-open', advOpen ? '1' : '0');
        if (panelEl.__advBtn) panelEl.__advBtn.textContent = advOpen ? '高级自由度 ▾' : '高级自由度 ▸';

        var hueCur = (state.accent && typeof state.accent.hue === 'number' && isFinite(state.accent.hue)) ? state.accent.hue : 0;
        var isNoWp = !!(state.wp && state.wp.kind === 'none');
        var alphaBase = isFinite(Number(state.glass && state.glass.alpha)) ? Number(state.glass.alpha) : 0.62;
        var alphaRowEl = panelEl.querySelector('.mgga-ap-row[data-key="alpha"]');
        if (alphaRowEl) {
            alphaRowEl.setAttribute('data-disabled', isNoWp ? '1' : '0');
            alphaRowEl.title = isNoWp ? '无壁纸时保持原版实底，选择图片或背景后生效' : '0% 为实底，100% 为全透明看壁纸';
        }
        if (panelEl.__alphaHint) panelEl.__alphaHint.style.display = isNoWp ? '' : 'none';
        var texOpVal = clampNum(state.texture && state.texture.opacity, 0, 1, 0.35);
        var surfaceBlurVal = Math.round(clampNum(state.glass && state.glass.surfaceBlur, 0, 20, 0));
        var textShadowVal = clampNum((state.text && state.text.shadow !== undefined) ? state.text.shadow : 0, 0, 1, 0);
        if (state.wp && state.wp.kind === 'image' && !activeImgData()) {
            ensureWpImageLoaded(activeImgId());
        }
        var want = {
            blur: state.wp.blur || 0,
            brightness: Math.round(clampNum(state.wp && state.wp.brightness, 30, 200, 100)),
            contrast: Math.round(clampNum(state.wp && state.wp.contrast, 50, 200, 100)),
            surfaceBlur: surfaceBlurVal,
            dim: veilPlan(),
            scale: state.wp.scale || 1,
            alpha: alphaToTransparencyPct(alphaBase),
            texOpacity: texOpVal,
            textShadow: textShadowVal,
            hue: hueCur,
            bubbleRadius: Math.round(clampNum(state.detail && state.detail.bubbleRadius, 6, 24, 14))
        };
        var unitOf = { blur: 'px', brightness: 'pct', contrast: 'pct', surfaceBlur: 'px', dim: '', scale: 'x', alpha: 'pct', texOpacity: '', textShadow: '', hue: 'deg', bubbleRadius: 'px' };
        var zoneKeys = { alphaSidebar: 1, alphaChat: 1, alphaInput: 1, alphaHeader: 1 };
        var ranges = panelEl.querySelectorAll('input[type=range]');
        for (var i = 0; i < ranges.length; i++) {
            var k = ranges[i].getAttribute('data-key');
            if (!k) continue;
            if (k === 'alpha' || zoneKeys[k]) ranges[i].disabled = isNoWp;
            if (zoneKeys[k]) {
                var zv = state.glass ? state.glass[k] : null;
                var zEff = (zv === null || zv === undefined) ? alphaBase : clampNum(zv, 0, 1, alphaBase);
                var zPct = alphaToTransparencyPct(zEff);
                ranges[i].value = String(zPct);
                try { ranges[i].style.setProperty('--fill', zPct.toFixed(1) + '%'); } catch (e) { void e; }
                var zLab = ranges[i].parentNode && ranges[i].parentNode.querySelector('.mgga-ap-val');
                if (zLab) zLab.textContent = (zv === null || zv === undefined) ? '跟随' : (zPct + '%');
                var zBtn = panelEl.querySelector('[data-key="' + k + '-auto"]');
                if (zBtn) zBtn.setAttribute('data-on', (zv === null || zv === undefined) ? '1' : '0');
                continue;
            }
            if (!(k in want)) continue;
            var val = (k === 'alpha' && isNoWp) ? 0 : want[k];
            ranges[i].value = String(val);
            var lo = Number(ranges[i].min), hi = Number(ranges[i].max);
            var pct = hi > lo ? ((val - lo) / (hi - lo)) * 100 : 0;
            try { ranges[i].style.setProperty('--fill', Math.max(0, Math.min(100, pct)).toFixed(1) + '%'); } catch (e) { void e; }
            var lab = ranges[i].parentNode && ranges[i].parentNode.querySelector('.mgga-ap-val');
            if (lab) lab.textContent = fmt(val, unitOf[k]);
        }
        var fitBtns = panelEl.querySelectorAll('.mgga-ap-seg-btn');
        var curFit = (state.wp && state.wp.fit) || 'cover';
        for (var fi = 0; fi < fitBtns.length; fi++) {
            fitBtns[fi].setAttribute('data-on', fitBtns[fi].getAttribute('data-fit') === curFit ? '1' : '0');
        }
        var dimAutoBtn = panelEl.querySelector('[data-key="dim-auto"]');
        if (dimAutoBtn) dimAutoBtn.setAttribute('data-on', (state.wp.dim === null || state.wp.dim === undefined) ? '1' : '0');
        var hueDefBtn = panelEl.querySelector('[data-key="hue-default"]');
        if (hueDefBtn) hueDefBtn.setAttribute('data-on', (!state.accent || state.accent.hue === null || state.accent.hue === undefined) ? '1' : '0');
        var curTc = normalizeHexColor(state.text && state.text.color);
        var tcBtns = panelEl.querySelectorAll('.mgga-ap-tc-sw');
        for (var tci = 0; tci < tcBtns.length; tci++) {
            tcBtns[tci].setAttribute('data-on', (tcBtns[tci].getAttribute('data-text-color') || '') === (curTc || '') ? '1' : '0');
        }
        var tcPick = panelEl.querySelector('input[data-key="textColorPicker"]');
        if (tcPick) {
            var effHex = curTc || normalizeHexColor(resolveEffectiveTextColor());
            if (!effHex) effHex = darkUI ? '#f4f4f6' : '#18181b';
            tcPick.value = effHex;
        }
        if (panelEl.__cssArea) {
            panelEl.__cssArea.value = typeof state.customCss === 'string' ? state.customCss : '';
        }
        if (panelEl.__renderPresets) panelEl.__renderPresets();
        refreshSwatches();
        try { updateStatus(); } catch (e) { void e; }
        if (panelEl.__modeHint) panelEl.__modeHint();
        if (state.enabled && panelEl.__note && /已还原到原生外观|已恢复原版外观/.test(panelEl.__note.textContent || '')) {
            panelEl.__note.textContent = DEFAULT_NOTE;
        }
    }

    var fabMoveHandler = null;
    var fabUpHandler = null;
    function clearFabDragListeners() {
        if (fabMoveHandler) {
            try { document.removeEventListener('mousemove', fabMoveHandler); } catch (e) { void e; }
            fabMoveHandler = null;
        }
        if (fabUpHandler) {
            try { document.removeEventListener('mouseup', fabUpHandler); } catch (e) { void e; }
            fabUpHandler = null;
        }
    }

    function buildFab() {
        clearFabDragListeners();
        var old = document.getElementById(FAB_ID);
        if (old) old.remove();
        if (!(state.ui && state.ui.fab)) return;
        var b = el('div', '', '◐');
        b.id = FAB_ID;
        b.title = '外观工作室（点击开关，可上下拖拽位置）';
        if (typeof state.ui.fabTop === 'number' && isFinite(state.ui.fabTop)) {
            var clampedInit = Math.max(44, Math.min((W.innerHeight || 900) - 56, state.ui.fabTop));
            try { b.style.setProperty('top', Math.round(clampedInit) + 'px', 'important'); } catch (e) { void e; }
        }
        var suppressClick = false;
        b.onmousedown = function (e) {
            if (!e || e.button !== 0) return;
            var startY = Number(e.clientY) || 0;
            var rect = b.getBoundingClientRect ? b.getBoundingClientRect() : { top: Number(state.ui.fabTop) || 360 };
            var startTop = isFinite(rect.top) && rect.top > 0 ? rect.top : (Number(state.ui.fabTop) || Math.round((W.innerHeight || 900) * 0.46));
            var moved = false;
            clearFabDragListeners();
            fabMoveHandler = function (mv) {
                var dy = (Number(mv && mv.clientY) || 0) - startY;
                if (Math.abs(dy) > 5) moved = true;
                if (!moved) return;
                var nextTop = Math.max(44, Math.min((W.innerHeight || 900) - 56, startTop + dy));
                try { b.style.setProperty('top', Math.round(nextTop) + 'px', 'important'); } catch (e2) { void e2; }
            };
            fabUpHandler = function (up) {
                clearFabDragListeners();
                if (moved) {
                    suppressClick = true;
                    var dy = (Number(up && up.clientY) || 0) - startY;
                    var finalTop = Math.max(44, Math.min((W.innerHeight || 900) - 56, startTop + dy));
                    state.ui = state.ui || {};
                    state.ui.fabTop = Math.round(finalTop);
                    save();
                }
            };
            document.addEventListener('mousemove', fabMoveHandler);
            document.addEventListener('mouseup', fabUpHandler);
        };
        b.onclick = function (e) {
            if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
            if (suppressClick) { suppressClick = false; return; }
            togglePanel();
        };
        document.body.appendChild(b);
    }

    function isCollapsed() { return !!(state.ui && state.ui.collapsed); }

    // 只切 class + 箭头，不重建面板（重建会丢滚动位置、闪一下）
    function syncCollapsedUi() {
        if (!panelEl) return;
        var on = isCollapsed();
        panelEl.classList.toggle('mgga-ap-collapsed', on);
        var chev = panelEl.querySelector('.mgga-ap-chev');
        if (chev) chev.textContent = on ? '›' : '⌄';
    }

    function setCollapsed(v) {
        state.ui = state.ui || {};
        state.ui.collapsed = !!v;
        save();
        syncCollapsedUi();
    }

    function refreshPanel() {
        syncPanel(); syncCollapsedUi(); updateStatus(); refreshSwatches();
        if (panelEl && panelEl.__modeHint) panelEl.__modeHint();
    }

    function togglePanel(show) {
        // 首次调用时 panelEl 还是 null，旧写法会算出 null → 直接 return，面板永远打不开（快捷键失效的根因）。
        var want = (typeof show === 'boolean') ? show : !(panelEl && panelEl.style.display !== 'none');
        if (!want) {
            if (panelEl) panelEl.style.display = 'none';
            return;
        }
        if (!panelEl) buildPanel();
        panelEl.style.display = 'block';
        if (panelEl.__body) panelEl.__body.scrollTop = 0;
        panelEl.scrollTop = 0;
        refreshPanel();
        ensureAllGalleryLoaded();
    }

    // ---------- 图片 ----------
    function pickImage() {
        if (!panelEl) buildPanel();
        if (panelEl && panelEl.__file) panelEl.__file.click();
    }

    function importImage(file) {
        var note = panelEl && panelEl.__note;
        if (note) note.textContent = '正在处理图片…';
        var fr = new FileReader();
        fr.onload = function () {
            var im = new Image();
            im.onload = function () {
                try {
                    var max = 3840;
                    var maxRawBytes = 8 * 1024 * 1024;
                    var w = im.naturalWidth, h = im.naturalHeight;
                    var scale = Math.min(1, max / Math.max(w, h));
                    var cw = Math.max(1, Math.round(w * scale));
                    var ch = Math.max(1, Math.round(h * scale));
                    var fname = (file && file.name) || '';
                    var ftype = (file && file.type) || '';
                    var isPng = /image\/png/i.test(ftype) || /\.png$/i.test(fname);
                    var isWebp = /image\/webp/i.test(ftype) || /\.webp$/i.test(fname);
                    var data;
                    if (scale === 1 && file && typeof file.size === 'number' && file.size > 0 && file.size <= maxRawBytes) {
                        data = String(fr.result);
                    } else {
                        var cv = document.createElement('canvas');
                        cv.width = cw; cv.height = ch;
                        var ctx = cv.getContext('2d');
                        if (ctx) {
                            ctx.imageSmoothingEnabled = true;
                            ctx.imageSmoothingQuality = 'high';
                            ctx.drawImage(im, 0, 0, cw, ch);
                        }
                        if (isPng) data = cv.toDataURL('image/png');
                        else if (isWebp) data = cv.toDataURL('image/webp', 0.94);
                        else data = cv.toDataURL('image/jpeg', 0.94);
                    }
                    var lum = 0.42;
                    try {
                        var thumb = document.createElement('canvas');
                        thumb.width = 16; thumb.height = 16;
                        var tctx = thumb.getContext && thumb.getContext('2d');
                        if (tctx && typeof tctx.drawImage === 'function' && typeof tctx.getImageData === 'function') {
                            tctx.drawImage(im, 0, 0, 16, 16);
                            var sd = tctx.getImageData(0, 0, 16, 16).data;
                            var sum = 0, n = 0;
                            for (var li = 0; li < sd.length; li += 4) {
                                sum += (0.299 * sd[li] + 0.587 * sd[li + 1] + 0.114 * sd[li + 2]) / 255;
                                n++;
                            }
                            if (n) lum = Math.max(0, Math.min(1, sum / n));
                        }
                    } catch (eLum) { void eLum; }
                    var newId = 'img_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
                    var baseName = fname ? fname.replace(/\.[^.]+$/, '').trim().slice(0, 20) : '';
                    var imgLabel = baseName || ('我的图片 ' + (((state.wp && Array.isArray(state.wp.gallery)) ? state.wp.gallery.length : 0) + 1));
                    var done = function (msg) {
                        if (disposed) return;
                        imgCache[newId] = data;
                        imgLumaCache[imgCacheKey(data)] = lum;
                        delete wpLoadingKeys[newId];
                        lastPaintedBgKey = '';
                        upsertGalleryItem(newId, { label: imgLabel, luma: lum, addedAt: Date.now() });
                        state.wp.kind = 'image';
                        state.wp.imageId = newId;
                        state.wp.lum = lum;
                        state.wp.imageLuma = lum;
                        save(); apply(); refreshPanel();
                        if (note) note.textContent = msg;
                    };
                    wpSet(newId, data).then(function () {
                        done('图片壁纸已添加并应用（' + cw + '×' + ch + '，' + Math.round(data.length / 1024) + ' KB）');
                    }).catch(function () {
                        done('已应用（存储不可用，本次会话有效）');
                    });
                } catch (e) {
                    if (note) note.textContent = '处理失败：' + ((e && e.message) || e);
                }
            };
            im.onerror = function () { if (note) note.textContent = '图片解码失败（格式不支持？）'; };
            im.src = String(fr.result);
        };
        fr.onerror = function () { if (note) note.textContent = '读取文件失败'; };
        fr.readAsDataURL(file);
    }

    // ---------- 配置导入导出 ----------
    function exportCfg() {
        try {
            var blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
            var a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'mgga-appearance.json';
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
        } catch (e) { void e; }
    }

    // ---------- 主题切换时重算 ----------
    function syncHostThemeMarkers() {
        var darkNow = isDarkTheme();
        try {
            if (document.documentElement) {
                document.documentElement.setAttribute('data-mgga-dark', darkNow ? '1' : '0');
            }
        } catch (e) { void e; }
        syncPanel();
        syncTitlebarOverlay(!!state.enabled, darkNow, true);
    }

    function watchTheme() {
        if (!document.body || typeof MutationObserver === 'undefined') return;
        if (themeMO) { try { themeMO.disconnect(); } catch (e0) { void e0; } themeMO = null; }
        themeMO = new MutationObserver(function () {
            if (disposed) return;
            syncHostThemeMarkers();
            if (!state.enabled) return;
            apply();
        });
        themeMO.observe(document.body, { attributes: true, attributeFilter: ['class', 'data-agy-theme'] });
    }

    function panelVisible() { return !!(panelEl && panelEl.style.display !== 'none'); }

    var onKeyDown = null;
    var onDispose = null;

    function dispose() {
        if (disposed) return;
        disposed = true;
        if (applyTimer && typeof cancelAnimationFrame === 'function') {
            try { cancelAnimationFrame(applyTimer); } catch (e0) { void e0; }
        }
        applyTimer = null;
        if (tboResyncTimer) { try { clearTimeout(tboResyncTimer); } catch (e0b) { void e0b; } tboResyncTimer = null; }
        clearFabDragListeners();
        if (onKeyDown) { try { W.removeEventListener('keydown', onKeyDown, true); } catch (e1) { void e1; } onKeyDown = null; }
        if (onDispose) { try { document.removeEventListener('mgga:appearance-dispose', onDispose); } catch (e3) { void e3; } onDispose = null; }
        if (themeMO) { try { themeMO.disconnect(); } catch (e4) { void e4; } themeMO = null; }
        if (mainUiMO) { try { mainUiMO.disconnect(); } catch (e5) { void e5; } mainUiMO = null; }
        try { purgeAll(true); } catch (e6) { void e6; }
        try { var pOld = document.getElementById(PANEL_ID); if (pOld) pOld.remove(); } catch (e7) { void e7; }
        panelEl = null;
        try { var fOld = document.getElementById(FAB_ID); if (fOld) fOld.remove(); } catch (e8) { void e8; }
        try { var sOld = document.getElementById(STYLE_ID); if (sOld) sOld.remove(); } catch (e9) { void e9; }
        try { var tOld = document.getElementById(TBO_BRIDGE_ID); if (tOld) tOld.remove(); } catch (e9b) { void e9b; }
        removeCustomCssStyle();
        try { if (W.__MGGA_APPEARANCE && W.__MGGA_APPEARANCE._id === INSTANCE_ID) delete W.__MGGA_APPEARANCE; } catch (e10) { void e10; }
    }

    function bindHotkey() {
        onKeyDown = function (e) {
            if (disposed || !e) return;
            if (e.key === 'Escape') {
                if (!panelVisible()) return;
                e.preventDefault();
                togglePanel(false);
                return;
            }
        };
        W.addEventListener('keydown', onKeyDown, true);

        onDispose = function (ev) {
            var d = ev && ev.detail;
            if (d && d.id === INSTANCE_ID) return;
            dispose();
        };
        if (typeof document.addEventListener === 'function') {
            document.addEventListener('mgga:appearance-dispose', onDispose);
        }
    }

    // ---------- 启动 ----------
    function boot() {
        if (disposed) return;
        load();
        ensureTitlebarOverlayBridge();
        ensureStyle();
        apply();
        syncHostThemeMarkers();
        buildFab();
        bindHotkey();
        watchTheme();
        ensureAllGalleryLoaded();
        console.log('[MGGA] 第三十七轮：外观工作室已就绪（' + VERSION + '，当前' + (state.enabled ? '开启' : '关闭') + '）');
    }

    function parseBgAlpha(bg) {
        var s = String(bg || '').trim();
        if (!s || s === 'transparent' || s === 'none') return 0;
        var m = s.match(/rgba?\(([^)]+)\)/);
        if (!m) return 0;
        var parts = m[1].split(',').map(function (x) { return parseFloat(x); });
        return parts.length > 3 && isFinite(parts[3]) ? Math.max(0, Math.min(1, parts[3])) : 1;
    }

    function isInnerPaneDescendant(node) {
        if (!node || !node.parentNode) return false;
        var ownCls = String(node.className || '');
        var p = node.parentNode;
        while (p && p !== document.body && p !== document.documentElement) {
            var pc = String(p.className || '');
            if (pc.indexOf('group/pane') > -1) {
                return /(?:^|\s)(?:h-full|relative|md-table-bleed|overflow-y-auto|bg-background)\b/.test(ownCls) ||
                    ownCls.indexOf('group/pane') > -1;
            }
            p = p.parentNode;
        }
        return false;
    }

    W.__MGGA_APPEARANCE = {
        _id: INSTANCE_ID,
        version: VERSION,
        dispose: dispose,
        open: function () { togglePanel(true); },
        close: function () { togglePanel(false); },
        toggle: function () { togglePanel(); },
        state: function () { return clone(state); },
        schemes: function () { return SCHEMES.map(function (x) { return { id: x.id, name: x.name, group: x.group }; }); },
        setScheme: function (id) { setScheme(id); return clone(state); },
        set: function (patch) {
            var p2 = Object.assign({}, patch || {});
            if (p2.wp) {
                p2.wp = Object.assign({}, state.wp, p2.wp);
                p2.wp.brightness = Math.round(clampNum(p2.wp.brightness, 30, 200, 100));
                p2.wp.contrast = Math.round(clampNum(p2.wp.contrast, 50, 200, 100));
                if ('gallery' in p2.wp) p2.wp.gallery = sanitizeGallery(p2.wp.gallery);
            }
            if (p2.texture) {
                p2.texture = Object.assign({}, state.texture || { kind: 'none', opacity: 0.35 }, p2.texture);
                p2.texture.kind = validTextureKind(p2.texture.kind);
                p2.texture.opacity = clampNum(p2.texture.opacity, 0, 1, 0.35);
            }
            if (p2.glass) {
                p2.glass = Object.assign({}, state.glass, p2.glass);
                p2.glass.surfaceBlur = Math.round(clampNum((p2.glass.surfaceBlur !== undefined) ? p2.glass.surfaceBlur : 0, 0, 20, 0));
                p2.glass.controlBlur = (typeof p2.glass.controlBlur === 'boolean') ? p2.glass.controlBlur : true;
            }
            if (p2.accent) p2.accent = Object.assign({}, state.accent, p2.accent);
            if (p2.scheme) p2.scheme = Object.assign({}, state.scheme, p2.scheme);
            if (p2.text) {
                var mergedT = Object.assign({}, state.text || { color: null, shadow: 0 }, p2.text);
                p2.text = {
                    color: normalizeHexColor(mergedT.color),
                    shadow: clampNum((mergedT.shadow !== undefined) ? mergedT.shadow : 0, 0, 1, 0)
                };
            }
            if (p2.detail) p2.detail = Object.assign({}, state.detail, p2.detail);
            if (p2.ui) p2.ui = Object.assign({}, state.ui, p2.ui);
            delete p2.v;
            state = Object.assign(state, p2);
            if (state.wp && state.wp.kind === 'image' && !activeImgData()) {
                ensureWpImageLoaded(activeImgId());
            }
            save();
            apply();
            syncPanel(); syncCollapsedUi(); buildFab(); updateStatus(); refreshSwatches();
            if (panelEl && panelEl.__modeHint) panelEl.__modeHint();
            return clone(state);
        },
        savePreset: savePreset,
        applyPreset: applyPreset,
        deletePreset: deletePreset,
        reset: function () { resetToNative(); return clone(state); },
        // 诊断：检测单节点实底 (>=0.9)、父链累积遮挡 (>85%) 及开启态 .group/pane 内部残余非透明层
        opaqueSurfaces: function () {
            var out = [];
            var all = document.querySelectorAll('body *');
            var appOn = !!(document.body && document.body.classList && document.body.classList.contains('mgga-appearance-on'));
            for (var i = 0; i < all.length && out.length < 24; i++) {
                var node = all[i];
                var r = node.getBoundingClientRect();
                if (r.width < W.innerWidth * 0.45 || r.height < W.innerHeight * 0.35) continue;
                var bg = getComputedStyle(node).backgroundColor;
                var a = parseBgAlpha(bg);
                var transmittance = 1 - a;
                var cur = node.parentNode;
                while (cur && cur !== document.documentElement) {
                    var pBg = getComputedStyle(cur).backgroundColor;
                    transmittance *= (1 - parseBgAlpha(pBg));
                    cur = cur.parentNode;
                }
                var cumOcc = 1 - transmittance;
                var innerPaneLeak = appOn && a > 0.02 && isInnerPaneDescendant(node);
                if (a < 0.9 && cumOcc <= 0.85 && !innerPaneLeak) continue;
                var reason = a >= 0.9 ? 'opaque-self' : (innerPaneLeak ? 'inner-pane-leak' : 'cumulative-occlusion');
                out.push({
                    cls: (node.className || '').toString().slice(0, 70),
                    tag: node.tagName,
                    bg: bg,
                    alpha: Number(a.toFixed(3)),
                    cumOcclusion: Number(cumOcc.toFixed(3)),
                    reason: reason,
                    w: Math.round(r.width),
                    h: Math.round(r.height)
                });
            }
            return out;
        }
    };

    if (document.body) boot();
    else document.addEventListener('DOMContentLoaded', boot, { once: true });
})();


