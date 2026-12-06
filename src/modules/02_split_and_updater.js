/* ============================================================
 * MGGA 补丁 · 第十一轮（多会话分屏防打散守护 + 侧边栏常驻分屏标记，2026-10-23）
 *
 * 解决痛点：
 *   1. 官方 hBa 中间件在 URL 变为单会话 0.5 秒后会调用 UAa 误删包含该会话的分屏组；
 *   2. 官方 cBa 写入 storageService 而 dBa 只读 window.localStorage，导致分屏树配置丢失；
 *   3. 切到单会话 D 时，侧边栏原有的分屏会话失去高亮，看不出哪几个会话属于分屏组。
 *
 * 方案：
 *   - 自动穿透 Electron Isolated World 到 Main World 挂载守护；
 *   - 拦截 storageService.store('antigravity-multi-conversation-layout-v3-index')：
 *     除非用户主动触发 closePane / 取消分屏，否则严禁因为切到单会话而抹除已保存的分屏组；
 *   - 自动将 storageService 的分屏布局键值同步镜像至 window.localStorage；
 *   - 在侧边栏 [data-testid="conversation-row-sidebar"] 左侧 30px 缩进空白处渲染常驻分屏图标标记；
 *   - 点击带有分屏标记的侧边栏会话时，若官方路由退化为单会话，自动强制恢复整组分屏。
 * ============================================================ */
(function () {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    function ensureNativeUpdateHideStyle() {
        try {
            var HIDE_ID = 'mgga-native-update-hide-style';
            var HIDE_CSS = [
                '[data-testid="app-update-button"]:not(#mgga-top-update-btn),',
                '[data-testid="manual-update-button"]:not(#mgga-top-update-btn) {',
                '  display: none !important;',
                '}'
            ].join('\n');
            var el = document.getElementById(HIDE_ID);
            if (el) {
                if (el.textContent !== HIDE_CSS) el.textContent = HIDE_CSS;
                return;
            }
            var st = document.createElement('style');
            st.id = HIDE_ID;
            st.textContent = HIDE_CSS;
            (document.head || document.documentElement).appendChild(st);
        } catch (e) { void e; }
    }
    ensureNativeUpdateHideStyle();
    if (!document.head && typeof document.addEventListener === 'function') {
        document.addEventListener('DOMContentLoaded', ensureNativeUpdateHideStyle, { once: true });
    }

    function installSplitGuardInMainWorld() {
        var W = typeof window !== 'undefined' ? window : globalThis;
        if (typeof document === 'undefined') return;

        var bridgeId = 'mgga-split-guard-main-bridge-v4';
        var GUARD_VER = '20261127c';
        var de = document.documentElement;
        if (document.currentScript && document.currentScript.id === bridgeId) {
            // 当前已是在 Main World 运行的副本，若本版本已挂载则幂等退出，否则继续接管
            if (W.__MGGA_SPLIT_GUARD_VER === GUARD_VER && de && de.getAttribute('data-mgga-split-guard-ver') === GUARD_VER) {
                return;
            }
        } else {
            // Preload 隔离世界 / 外层宿主只负责向 Main World 注入桥接脚本并立即退出，绝不在当前世界重复跑定时器和事件绑定
            if (de && de.getAttribute('data-mgga-split-guard-ver') === GUARD_VER) {
                return;
            }
            var attachBridge = function () {
                var curDe = document.documentElement;
                if (curDe && curDe.getAttribute('data-mgga-split-guard-ver') === GUARD_VER) return true;
                var head = document.head || curDe;
                if (!head) return false;
                var old = document.getElementById(bridgeId);
                if (old && old.parentNode) old.parentNode.removeChild(old);
                var sc = document.createElement('script');
                sc.id = bridgeId;
                sc.textContent = '(' + installSplitGuardInMainWorld.toString() + ')();';
                head.appendChild(sc);
                return true;
            };
            if (!attachBridge() && typeof window !== 'undefined') {
                window.addEventListener('DOMContentLoaded', attachBridge, { once: true });
            }
            return;
        }

        // --- 以下代码 100% 运行在 Main World（页面主上下文）---
        try {
            var rootEl = document.documentElement;
            if (rootEl) {
                rootEl.setAttribute('data-mgga-split-guard', 'v4');
                rootEl.setAttribute('data-mgga-split-guard-ver', GUARD_VER);
            }
        } catch (e) {}
        W.__MGGA_SPLIT_GUARD_VER = GUARD_VER;

        // 清除旧版本残留桥接标签与旧定时器
        try {
            var oldB2 = document.getElementById('mgga-split-guard-main-bridge-v2');
            if (oldB2 && oldB2.parentNode) oldB2.parentNode.removeChild(oldB2);
        } catch (e) {}

        if (W.__MGGA_SPLIT_INTERVAL) {
            try { clearInterval(W.__MGGA_SPLIT_INTERVAL); } catch (e) {}
        }
        if (W.__MGGA_TOPUPD_TICK) {
            try { clearInterval(W.__MGGA_TOPUPD_TICK); } catch (e) {}
            delete W.__MGGA_TOPUPD_TICK;
        }
        delete W.__MGGA_SPLIT_GUARD_V2;

        var INDEX_KEY = 'antigravity-multi-conversation-layout-v3-index';
        var LAYOUT_PREFIX = 'antigravity-multi-conversation-layout-v3-';
        var STYLE_ID = 'mgga-split-badge-style';

        var CSS_TEXT = [
            '[data-testid="conversation-row-sidebar"][data-mgga-split-group] {',
            '  padding-left: 30px !important;',
            '}',
            '.mgga-split-badge {',
            '  position: absolute;',
            '  left: 6px;',
            '  top: 50%;',
            '  transform: translateY(-50%);',
            '  display: inline-flex;',
            '  align-items: center;',
            '  justify-content: center;',
            '  height: 16px;',
            '  min-width: 16px;',
            '  padding: 0 2.5px;',
            '  border-radius: 4px;',
            '  font-size: 10px;',
            '  font-weight: 600;',
            '  line-height: 1;',
            '  color: #71717a;',
            '  background: rgba(24, 24, 27, 0.045);',
            '  border: 1px solid rgba(24, 24, 27, 0.12);',
            '  pointer-events: none;',
            '  user-select: none;',
            '  z-index: 5;',
            '  box-sizing: border-box;',
            '  transition: all 0.15s ease;',
            '}',
            '.mgga-split-badge[data-group-color="0"],',
            '.mgga-split-badge[data-group-color="1"],',
            '.mgga-split-badge[data-group-color="2"],',
            '.mgga-split-badge[data-group-color="3"] {',
            '  color: #71717a;',
            '  background: rgba(24, 24, 27, 0.045);',
            '  border: 1px solid rgba(24, 24, 27, 0.12);',
            '}',
            '[data-testid="conversation-row-sidebar"][data-mgga-split-active="true"] .mgga-split-badge {',
            '  color: #3f3f46;',
            '  background: rgba(24, 24, 27, 0.08);',
            '  border-color: rgba(24, 24, 27, 0.18);',
            '}',
            '[data-testid="conversation-row-sidebar"][data-mgga-split-group][data-selected="false"]::after {',
            '  content: "";',
            '  position: absolute;',
            '  left: 1.5px;',
            '  top: 8px;',
            '  bottom: 8px;',
            '  width: 2px;',
            '  border-radius: 2px;',
            '  background: rgba(113, 113, 122, 0.40) !important;',
            '  pointer-events: none;',
            '}'
        ,
            /* 工业级顶栏全域平滑硬件拖拽（消除抓不住窗口，整行任意空白处均可拖拽） */
            /* 拖拽只覆盖窗口顶栏（title-menu-bar 0–35）与侧栏头部，绝不含窗格标题栏：
               窗格标题栏归官方 onPointerDown 拖窗格，加了 drag 会让分屏窗格彻底拖不动。 */
            '#mgga-drag-strip { display: none !important; }',
            /* 【左键全灭事故】此前这里把官方「满屏 position:fixed inset:0 clip-path」遮罩设成 drag，
               以为 pointer-events:none 能穿透点击。实测相反：该遮罩铺满整窗，compositor 把每一次左键
               按下都当成窗口拖拽，页面收不到任何左键（右键不受影响）→ 全应用左键点击失效。
               已彻底移除。窗口拖拽由顶部 title-menu-bar（0–35）与侧栏头部承担；
               窗格标题栏必须保持原生交互（官方用 onPointerDown 拖窗格，设 drag 会抢走手势）。 */
            /* 【分屏顶栏拖拽失效修复】
               症状：分屏后 y 0–35 顶栏整条抓不住（computed 显示 drag 但 compositor 不认）。
               根因（2026-11-05 复核更正）：不是 :has() 失配，而是 .group/pane 的 no-drag
                     继承 + 正文矩形的几何相减把 drag 区啃空（详见下方「窗口拖拽区被啃空的根因」）。
               这条不依赖 :has() 的确定性组合器仍保留作兜底。
                     .agy-shell 是整页唯一的窗口 shell 容器，其 flex-col 布局下
                     唯一的 div.shrink-0 就是顶栏容器（CDP 已核实：agy-shell 直接子
                     元素里只有顶栏这一个 div.shrink-0，y0 高 35；下方是 flex-1 内容区）。
                     注意不能用 :first-child —— agy-shell 里排在 div.shrink-0 前面
                     还有若干注入的 <style> 标签，first-child 命中不到顶栏。
               红线（勿忘）：绝不可把满屏 position:fixed inset:0 的元素设成 drag，
                     会吃掉全部左键（见本文件左键全灭事故注释）。 */
            'div.agy-shell > div.shrink-0,',
            'div.shrink-0:has(> [data-testid="title-menu-bar"]),',
            '[data-testid="title-menu-bar"],',
            'div[class*="shrink-0 flex items-center pr-2"],',
            /* 【窗格拖动被抢的根因】不要给 div[class*="@container/titlebar"] 设 drag！
               官方窗格标题栏组件（bundle 里的 eCc）在分屏时带 onPointerDown + cursor:grab，
               用来拖动窗格；它刻意不给窗格设 WebkitAppRegion（只有非窗格标题栏才用 dragStyle）。
               我们一旦给 @container/titlebar 加 drag，compositor 会在 pointerdown 前抢走手势，
               分屏窗格就完全拖不动（2026-11-05 用户实测 + 官方 bundle 确认）。
               窗口拖拽只由顶部 title-menu-bar（0–35）与侧栏头部承担。 */
            'div[class*="absolute left-0 top-0 flex items-center shrink-0 z-50"],',
            'div[class*="flex items-center gap-1 px-2 h-full bg-sidebar"] {',
            '  -webkit-app-region: drag !important;',
            '}',
            '/* 仅真实交互控件（按钮、链接、输入框、下拉框、菜单）排除拖拽，杜绝通配符 * 误伤背景容器 */',
            '[data-testid="title-menu-bar"] button,',
            '[data-testid="title-menu-bar"] a,',
            '[data-testid="title-menu-bar"] [role="button"],',
            '[data-testid="title-menu-bar"] [role="menubar"],',
            '[data-testid="title-menu-bar"] [role="menuitem"],',
            'div[class*="shrink-0 flex items-center pr-2"] button,',
            'div[class*="shrink-0 flex items-center pr-2"] a,',
            'div[class*="shrink-0 flex items-center pr-2"] [role="button"] {',
            '  -webkit-app-region: no-drag !important;',
            '  pointer-events: auto !important;',
            '}',
            'div[class*="absolute left-0 top-0 flex items-center shrink-0 z-50"] button,',
            'div[class*="absolute left-0 top-0 flex items-center shrink-0 z-50"] a,',
            'div[class*="absolute left-0 top-0 flex items-center shrink-0 z-50"] [role="button"],',
            'button[aria-label="切换侧边栏"],',
            'button[aria-label="搜索会话"],',
            'button[aria-label="最大化面板"],',
            'button[aria-label="切换辅助面板"],',
            'div[class*="absolute right-0 top-0 z-50"],',
            'div[class*="absolute right-0 top-0 z-50"] *,',
            '[data-testid="custom-window-controls"],',
            '[data-testid="custom-window-controls"] * {',
            '  -webkit-app-region: no-drag !important;',
            '  pointer-events: auto !important;',
            '}',
        ,
            '/* 【窗口拖拽区被啃空的根因】分屏窗格容器绝对不能声明 no-drag！',
            '   app-region 是继承属性：在 .group/pane 上写 no-drag，整棵正文都会算成 no-drag 矩形。',
            '   Chromium 计算可拖拽区时，会拿这些矩形与 drag 区做几何相减；实测正文滚出视口后，',
            '   其负 y 矩形仍会盖到窗格标题栏甚至顶部 title-menu-bar，把拖拽区啃出大片空洞',
            '   → 分屏/滚动后窗口拖不动。用 initial 复位成默认值 none：本节点不参与拖拽，也不再向下继承。',
            '   坑（实测 Electron 44）：声明 none 会被解析成 no-drag，必须写 initial。 */',
            '.group\\/pane {',
            '  -webkit-app-region: initial !important;',
            '}',
            '/* 分页标签按钮保持 no-drag（官方标签本身就是独立按钮） */',
            'button[data-tab-id],',
            'button[data-tab-id] * {',
            '  -webkit-app-region: no-drag !important;',
            '}',
            'body.mgga-appearance-on [data-testid="title-menu-bar"],',
            'body.mgga-appearance-on div[class*="flex items-center gap-1 px-2 h-full bg-sidebar"],',
            'body[class*="theme-mgga-"] [data-testid="title-menu-bar"],',
            'body[class*="theme-mgga-"] div[class*="@container/titlebar"],',
            'body[class*="theme-mgga-"] div[class*="flex items-center gap-1 px-2 h-full bg-sidebar"] {',
            '  background-color: var(--mgga-surface-header, var(--sidebar, var(--background, rgb(255, 252, 252)))) !important;',
            '  border-bottom: 1px solid var(--mgga-border-hairline, var(--border, rgba(0, 0, 0, 0.06))) !important;',
            '}',
            '/* 顶部栏内只对真实控件排除拖拽，容器与空白区域保持可拖 */',
            'div[class*="shrink-0 flex items-center pr-2"] *,',
            'div[class*="absolute left-0 top-0 flex items-center shrink-0 z-50"] button,',
            'div[class*="absolute left-0 top-0 flex items-center shrink-0 z-50"] a,',
            'div[class*="absolute left-0 top-0 flex items-center shrink-0 z-50"] [role="button"],',
            'button[aria-label="切换侧边栏"],',
            'button[aria-label="搜索会话"],',
            'button[aria-label="最大化面板"],',
            'button[aria-label="切换辅助面板"],',
            'div[class*="absolute right-0 top-0 z-50"],',
            'div[class*="absolute right-0 top-0 z-50"] *,',
            '[data-testid="custom-window-controls"],',
            '[data-testid="custom-window-controls"] * {',
            '  -webkit-app-region: no-drag !important;',
            '  pointer-events: auto !important;',
            '}',
            '/* 提示浮层（仅针对文字 Tooltip）禁用鼠标拦截，严禁污染选择器与下拉菜单 */',
            '.compact-tooltip,',
            '[role="tooltip"],',
            '[data-radix-popper-content-wrapper]:has([role="tooltip"]) {',
            '  pointer-events: none !important;',
            '  -webkit-app-region: no-drag !important;',
            '}',
            '/* 铁壁保护：模型选择器、下拉菜单与浮层面板强制 100% 保持原生灵敏点击与指针响应 */',
            '[data-radix-popper-content-wrapper]:has([role="menu"]),',
            '[data-radix-popper-content-wrapper]:has([role="listbox"]),',
            '[data-radix-popper-content-wrapper]:has([role="dialog"]),',
            '[data-radix-popper-content-wrapper]:has([data-radix-menu-content]),',
            '[role="menu"],',
            '[data-radix-menu-content],',
            '.surface-glass,',
            '[data-testid="model-selector-trigger"],',
            '[data-testid="model-selector-trigger"] * {',
            '  pointer-events: auto !important;',
            '  cursor: pointer !important;',
            '  z-index: 999999 !important;',
            '}',
            '/* 8. 右侧辅助面板与文件标签栏优化：彻底禁用拖拽判定，消除 Windows DWM 悬停抖动 */',
            'div[class*="shrink-0 flex items-center gap-0.5 border-b"] {',
            '  -webkit-app-region: no-drag !important;',
            '}',
            'button[data-tab-id] {',
            '  max-width: 185px !important;',
            '  min-width: 0 !important;',
            '  flex-shrink: 1 !important;',
            '  padding-right: 32px !important;',
            '  position: relative !important;',
            '  -webkit-app-region: no-drag !important;',
            '}',
            'button[data-tab-id] > div:nth-child(2) {',
            '  min-width: 0 !important;',
            '  max-width: 115px !important;',
            '  overflow: hidden !important;',
            '  text-overflow: ellipsis !important;',
            '  white-space: nowrap !important;',
            '}',
            'button[data-tab-id] > div:last-child {',
            '  opacity: 1 !important;',
            '  visibility: visible !important;',
            '  display: flex !important;',
            '  position: absolute !important;',
            '  right: 2px !important;',
            '  top: 0 !important;',
            '  bottom: 0 !important;',
            '  width: 30px !important;',
            '  align-items: center !important;',
            '  justify-content: center !important;',
            '  pointer-events: auto !important;',
            '  z-index: 20 !important;',
            '  background: linear-gradient(to right, transparent 0%, var(--secondary, #f4f4f5) 35%) !important;',
            '  -webkit-app-region: no-drag !important;',
            '}',
            'button[data-tab-id] [role="button"][aria-label*="Close"],',
            'button[data-tab-id] button[aria-label*="Close"] {',
            '  width: 22px !important;',
            '  height: 22px !important;',
            '  min-width: 22px !important;',
            '  min-height: 22px !important;',
            '  display: flex !important;',
            '  align-items: center !important;',
            '  justify-content: center !important;',
            '  border-radius: 4px !important;',
            '  cursor: pointer !important;',
            '  color: var(--muted-foreground, #71717a) !important;',
            '  background: transparent !important;',
            '  transition: all 0.15s ease !important;',
            '  pointer-events: auto !important;',
            '  -webkit-app-region: no-drag !important;',
            '}',
            'button[data-tab-id] [role="button"][aria-label*="Close"] svg,',
            'button[data-tab-id] button[aria-label*="Close"] svg {',
            '  width: 14px !important;',
            '  height: 14px !important;',
            '  pointer-events: none !important;',
            '}',
            'button[data-tab-id] [role="button"][aria-label*="Close"]:hover,',
            'button[data-tab-id] button[aria-label*="Close"]:hover {',
            '  background: rgba(239, 68, 68, 0.15) !important;',
            '  color: #ef4444 !important;',
            '}',
            'button[data-tab-id] [role="button"][aria-label*="Close"]:active,',
            'button[data-tab-id] button[aria-label*="Close"]:active {',
            '  transform: scale(0.92) !important;',
            '}',
            '/* 9. 分屏独立拖拽图片悬停视觉高亮提示 */',
            '.group\\/pane[data-mgga-dragover="true"],',
            'div[class*="border-border"][data-mgga-dragover="true"] {',
            '  outline: 2px dashed #3b82f6 !important;',
            '  outline-offset: -2px !important;',
            '  transition: outline 0.1s ease !important;',
            '}',
            '[data-mgga-dragover="true"] #antigravity\\.agentSidePanelInputBox {',
            '  border-color: #3b82f6 !important;',
            '  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.25) !important;',
            '}',
            '/* 10. 将更新提示药丸从会话标签栏彻底剥离，归位到顶层系统标题栏（含 avatarSpacer 无 toolbar 分支） */',
            '[data-testid="app-update-button"]:not(#mgga-top-update-btn),',
            '[data-testid="manual-update-button"]:not(#mgga-top-update-btn) {',
            '  display: none !important;',
            '}',
            '#mgga-top-update-btn {',
            '  margin-left: auto !important;',
            '  margin-right: 142px !important;',
            '  height: 22px !important;',
            '  padding: 0 10px !important;',
            '  border-radius: 9999px !important;',
            '  font-size: 11px !important;',
            '  font-weight: 500 !important;',
            '  line-height: 1 !important;',
            '  letter-spacing: 0.01em !important;',
            '  background: color-mix(in srgb, var(--primary, var(--mgga-accent, #2563eb)) 11%, var(--background, #ffffff)) !important;',
            '  color: color-mix(in srgb, var(--primary, var(--mgga-accent, #2563eb)) 78%, var(--foreground, #0a0a0c)) !important;',
            '  border: 1px solid color-mix(in srgb, var(--primary, var(--mgga-accent, #2563eb)) 22%, transparent) !important;',
            '  display: inline-flex !important;',
            '  align-items: center !important;',
            '  gap: 4px !important;',
            '  cursor: pointer !important;',
            '  user-select: none !important;',
            '  app-region: no-drag !important;',
            '  -webkit-app-region: no-drag !important;',
            '  transition: background-color 0.16s ease, border-color 0.16s ease, color 0.16s ease, transform 0.12s ease, box-shadow 0.16s ease !important;',
            '  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04) !important;',
            '  z-index: 50 !important;',
            '}',
            '#mgga-top-update-btn:hover {',
            '  background: color-mix(in srgb, var(--primary, var(--mgga-accent, #2563eb)) 18%, var(--background, #ffffff)) !important;',
            '  border-color: color-mix(in srgb, var(--primary, var(--mgga-accent, #2563eb)) 36%, transparent) !important;',
            '  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06) !important;',
            '}',
            '#mgga-top-update-btn:active {',
            '  transform: scale(0.97) !important;',
            '}',
            'body.theme-dark #mgga-top-update-btn,',
            'body.theme-coloured #mgga-top-update-btn,',
            ':root[data-mgga-dark="1"] #mgga-top-update-btn {',
            '  background: color-mix(in srgb, var(--primary, var(--mgga-accent, #60a5fa)) 18%, var(--background, #18181b)) !important;',
            '  color: color-mix(in srgb, var(--primary, var(--mgga-accent, #60a5fa)) 78%, #ffffff) !important;',
            '  border-color: color-mix(in srgb, var(--primary, var(--mgga-accent, #60a5fa)) 32%, transparent) !important;',
            '  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25) !important;',
            '}',
            'body.theme-dark #mgga-top-update-btn:hover,',
            'body.theme-coloured #mgga-top-update-btn:hover,',
            ':root[data-mgga-dark="1"] #mgga-top-update-btn:hover {',
            '  background: color-mix(in srgb, var(--primary, var(--mgga-accent, #60a5fa)) 26%, var(--background, #18181b)) !important;',
            '  border-color: color-mix(in srgb, var(--primary, var(--mgga-accent, #60a5fa)) 46%, transparent) !important;',
            '}',
            '#mgga-top-update-btn.mgga-updating {',
            '  background: color-mix(in srgb, var(--muted-foreground, #64748b) 12%, var(--background, #ffffff)) !important;',
            '  color: var(--muted-foreground, #64748b) !important;',
            '  border-color: color-mix(in srgb, var(--muted-foreground, #64748b) 22%, transparent) !important;',
            '  cursor: default !important;',
            '  opacity: 0.85 !important;',
            '  box-shadow: none !important;',
            '}',
            '#mgga-top-update-btn.mgga-updating:hover {',
            '  background: color-mix(in srgb, var(--muted-foreground, #64748b) 12%, var(--background, #ffffff)) !important;',
            '  border-color: color-mix(in srgb, var(--muted-foreground, #64748b) 22%, transparent) !important;',
            '  box-shadow: none !important;',
            '}',
            '#mgga-top-update-btn.mgga-updating:active {',
            '  transform: none !important;',
            '}',
            '/* 11. 模型用量浮层高级质感排版、间距规整与抗裁切防护 */',
            '[data-nested][data-side="right"] {',
            '  max-height: 440px !important;',
            '  border-radius: 12px !important;',
            '  box-shadow: 0 16px 40px -8px rgba(0,0,0,0.22), 0 0 1px 1px rgba(255,255,255,0.08) !important;',
            '}',
            '[data-nested][data-side="right"] .surface-glass {',
            '  max-height: 440px !important;',
            '  border-radius: 12px !important;',
            '}',
            '[data-nested][data-side="right"] .overflow-y-auto {',
            '  max-height: 400px !important;',
            '  padding-bottom: 12px !important;',
            '}',
            '[data-nested][data-side="right"] .text-right.text-muted-foreground.whitespace-nowrap {',
            '  font-size: 10.5px !important;',
            '  opacity: 0.6 !important;',
            '  margin-top: 1px !important;',
            '  margin-bottom: 1px !important;',
            '  line-height: 1.2 !important;',
            '}',
            '[data-nested][data-side="right"] .grid {',
            '  padding-top: 2px !important;',
            '  padding-bottom: 2px !important;',
            '  row-gap: 1px !important;',
            '}',
            '/* 12. 分屏模式底色实心化（根治透明窗口下 GPU 脏矩形残影重叠）与官方原汁 --background 一致 */',
            '.group\\/pane,',
            '.group\\/pane .h-full.w-full.overflow-hidden,',
            '.group\\/pane .relative.flex.h-full,',
            '.group\\/pane .md-table-bleed,',
            '.group\\/pane .overflow-y-auto {',
            '  background: var(--background, #fffcfc) !important;',
            '}',
            'html.dark .group\\/pane,',
            'html.dark .group\\/pane .h-full.w-full.overflow-hidden,',
            'html.dark .group\\/pane .relative.flex.h-full,',
            'html.dark .group\\/pane .md-table-bleed,',
            'html.dark .group\\/pane .overflow-y-auto {',
            '  background: #1e1e22 !important;',
            '}',
'/* 13. 标准紧凑型像素级锐利文本光标（7x15 纤细尺寸，crispEdges 零模糊抗锯齿） */',
            '.surface-composer,',
            '#antigravity\.agentSidePanelInputBox {',
            '  cursor: default !important;',
            '}',
            '[contenteditable="true"],',
            'textarea,',
            'input[type="text"],',
            'input[type="search"],',
            'input:not([type]),',
            '#antigravity\.agentSidePanelInputBox [contenteditable="true"],',
            '#antigravity\.agentSidePanelInputBox .cursor-text {',
            '  cursor: url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'7\' height=\'15\' viewBox=\'0 0 7 15\' shape-rendering=\'crispEdges\'%3E%3Cline x1=\'1\' y1=\'0.5\' x2=\'6\' y2=\'0.5\' stroke=\'%23000000\' stroke-width=\'1\'/%3E%3Cline x1=\'1\' y1=\'14.5\' x2=\'6\' y2=\'14.5\' stroke=\'%23000000\' stroke-width=\'1\'/%3E%3Cline x1=\'3.5\' y1=\'0.5\' x2=\'3.5\' y2=\'14.5\' stroke=\'%23000000\' stroke-width=\'1\'/%3E%3C/svg%3E") 3 7, text !important;',
            '  caret-color: #000000 !important;',
            '}',
            'html.dark [contenteditable="true"],',
            'html.dark textarea,',
            'html.dark input[type="text"],',
            'html.dark input[type="search"],',
            'html.dark input:not([type]),',
            'html.dark #antigravity\.agentSidePanelInputBox [contenteditable="true"],',
            'html.dark #antigravity\.agentSidePanelInputBox .cursor-text {',
            '  cursor: url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'7\' height=\'15\' viewBox=\'0 0 7 15\' shape-rendering=\'crispEdges\'%3E%3Cline x1=\'1\' y1=\'0.5\' x2=\'6\' y2=\'0.5\' stroke=\'%23ffffff\' stroke-width=\'1\'/%3E%3Cline x1=\'1\' y1=\'14.5\' x2=\'6\' y2=\'14.5\' stroke=\'%23ffffff\' stroke-width=\'1\'/%3E%3Cline x1=\'3.5\' y1=\'0.5\' x2=\'3.5\' y2=\'14.5\' stroke=\'%23ffffff\' stroke-width=\'1\'/%3E%3C/svg%3E") 3 7, text !important;',
            '  caret-color: #ffffff !important;',
            '}',
            '/* 14. 权限与执行模式浮层紧凑化排版（消除粗大遮挡，精细化视口匹配） */',
            '[data-radix-popper-content-wrapper]:has([data-testid="permissions-project-options"]) [role="menu"],',
            '[role="menu"]:has([data-testid="permissions-project-options"]) {',
            '  min-width: 175px !important;',
            '  max-width: 245px !important;',
            '  padding: 3px !important;',
            '}',
            '[data-testid="permissions-project-options"] [role="menuitem"] {',
            '  padding-top: 3px !important;',
            '  padding-bottom: 3px !important;',
            '  padding-left: 6px !important;',
            '  padding-right: 6px !important;',
            '  gap: 6px !important;',
            '  border-radius: 6px !important;',
            '  font-size: 12px !important;',
            '}',
            '[data-testid="permissions-project-options"] [role="menuitem"] span[data-icon] {',
            '  width: 15px !important;',
            '  height: 15px !important;',
            '}',
            '[data-testid="permissions-project-options"] [role="menuitem"] .text-muted-foreground {',
            '  font-size: 10.5px !important;',
            '  line-height: 1.2 !important;',
            '  opacity: 0.8 !important;',
            '}',
            '#antigravity\\.agentSidePanelInputBox button,',
            '#antigravity\\.agentSidePanelInputBox [role="button"],',
            '#antigravity\\.agentSidePanelInputBox [data-radix-collection-item] {',
            '  cursor: pointer !important;',
            '}',
            '/* 彻底封杀误触弹出的原生向右/向下分屏二级子菜单 */',
            '[data-testid="conversation-split-submenu"] > svg:last-child,',
            '[data-testid="conversation-split-submenu"] > span:last-child:has(> svg) {',
            '  display: none !important;',
            '}',
            /* 抽搐根治（实测 A/B 69次→0次）：hover「分屏」时 Base UI 会去开向右/向下的二级子菜单，
               子菜单反复定位/显隐（DIV.z-[6000] style 每帧重写）→ 整个菜单抽搐、点不中。
               直接禁掉「分屏」触发项的 pointer-events，让 Base UI 根本不进入子菜单打开流程。
               仅此一条即把 hover 抽搐从 68 次/2s 压到 0；隐藏子菜单本身(display/visibility)都治标不治本。 */
            '[role="menuitem"]:has([data-testid="conversation-split-submenu"]) {',
            '  pointer-events: none !important;',
            '}',
            '/* 批量管理多选与勾选框样式 */',
            'body.mgga-batch-active [data-testid="conversation-row-sidebar"] {',
            '  padding-left: 38px !important;',
            '  position: relative !important;',
            '  user-select: none !important;',
            '}',
            /* 2026-11-09 勾框终修：去蓝块 + 状态寄生迁移。
               ① 选中态改挂自有 .mgga-batch-checkbox[data-mgga-checked]，不再挂官方行 DOM
                  的 data-mgga-selected——React 重渲染摘属性时视觉不再「先灭后补」= 不闪；
               ② 勾用纯 CSS 边框绘制，撤掉 data-URI SVG（图片解码触发重绘闪烁）；
               ③ 撤掉 translateZ(0)/will-change/backface，不再为每行造合成层。 */
            '.mgga-batch-checkbox {',
            '  position: absolute;',
            '  left: 10px;',
            '  top: 50%;',
            '  transform: translateY(-50%);',
            '  width: 16px;',
            '  height: 16px;',
            '  box-sizing: border-box;',
            '  border-radius: 4px;',
            '  border: 1.5px solid rgba(148, 163, 184, 0.40);',
            '  background: rgba(255, 255, 255, 0.03);',
            '  display: flex;',
            '  align-items: center;',
            '  justify-content: center;',
            '  transition: none !important;',
            '  animation: none !important;',
            '  pointer-events: none;',
            '  z-index: 10;',
            '}',
            'body.mgga-batch-active .mgga-batch-checkbox[data-mgga-checked="true"] {',
            '  background: rgba(255, 255, 255, 0.14) !important;',
            '  border-color: rgba(228, 228, 231, 0.55) !important;',
            '}',
            /* 勾选居中（11-08 实勘修正）：旧版用 flex + margin:-2px + rotate(45deg) 的
               border-right/bottom，勾在 16px 框里偏左下。改绝对定位 + 50%/50% + translate，
               旋转围绕自身中心，几何上严格居中；仍为纯 CSS 伪元素、零 DOM 写、零解码闪烁。 */
            '.mgga-batch-checkbox::after {',
            '  content: "";',
            '  position: absolute;',
            '  left: 50%;',
            '  top: 50%;',
            '  width: 8px;',
            '  height: 5px;',
            '  box-sizing: border-box;',
            '  margin: 0;',
            '  border-left: 1.8px solid transparent;',
            '  border-bottom: 1.8px solid transparent;',
            '  transform: translate(-50%, -55%) rotate(-45deg);',
            '}',
            'body.mgga-batch-active .mgga-batch-checkbox[data-mgga-checked="true"]::after {',
            '  border-left-color: rgba(255, 255, 255, 0.95) !important;',
            '  border-bottom-color: rgba(255, 255, 255, 0.95) !important;',
            '}',
            // 不再给整行铺选中底色：官方行有自己的 hover/selected 背景且常带内联 !important，
            // :has() 还会随勾框被 React 摘补而闪烁——选中态只由勾框自身表达，最稳也最克制。
            '/* 批量模式小胶囊条：sticky 在侧栏列表正上方，竞品同款布局（安评审定稿） */',
            '#mgga-batch-dock#mgga-batch-dock {',
            '  position: sticky !important;',
            '  top: 0 !important;',
            '  z-index: 30 !important;',
            '  display: flex !important;',
            '  align-items: center !important;',
            '  justify-content: space-between !important;',
            '  gap: 6px !important;',
            '  padding: 3px 8px !important;',
            '  margin: 0 4px 2px 4px !important;',
            '  height: 26px !important;',
            '  background: color-mix(in srgb, var(--mgga-surface-sidebar, #18181b) 88%, transparent) !important;',
            '  border: 1px solid var(--mgga-hairline, rgba(255,255,255,0.10)) !important;',
            '  border-radius: 8px !important;',
            '  backdrop-filter: blur(10px) !important;',
            '  color: var(--mgga-fg-muted, #a1a1aa) !important;',
            '  font-size: 11px !important;',
            '  font-family: inherit !important;',
            '  transition: none !important;',
            '  animation: none !important;',
            '}',
            /* 挂载点丢失时的兜底：贴侧栏顶部固定显示，绝不落到整窗水平中央。
               旧 fallback 用 position:fixed;top:8px;left:50%，胶囊条在窗口正中且被 35px 顶栏盖住，
               侧栏里完全看不到 —— CDP 查 dock=true 但用户肉眼找不到批量归档入口，就是这条。 */
            '#mgga-batch-dock#mgga-batch-dock[data-mgga-dock-fallback="1"] {',
            '  position: fixed !important;',
            '  top: var(--mgga-dock-t, 44px) !important;',
            '  left: var(--mgga-dock-l, 8px) !important;',
            '  right: auto !important;',
            '  width: var(--mgga-dock-w, 268px) !important;',
            '  transform: none !important;',
            '  z-index: 99998 !important;',
            '  box-shadow: 0 6px 18px rgba(0,0,0,0.35) !important;',
            '}',
            '#mgga-batch-dock .mgga-batch-info {',
            '  display: inline-flex !important;',
            '  align-items: center !important;',
            '  white-space: nowrap !important;',
            '  padding-right: 6px !important;',
            '  border-right: 1px solid var(--mgga-hairline, rgba(255,255,255,0.10)) !important;',
            '  color: var(--mgga-fg-muted, #a1a1aa) !important;',
            '}',
            '#mgga-batch-dock .mgga-batch-info strong {',
            '  color: var(--mgga-dock-accent) !important;',
            '  font-weight: 600 !important;',
            '  margin: 0 2px !important;',
            '}',
            '.mgga-batch-btn {',
            '  display: inline-flex !important;',
            '  align-items: center !important;',
            '  gap: 3px !important;',
            '  height: 20px !important;',
            '  padding: 0 8px !important;',
            '  border-radius: 9999px !important;',
            '  border: none !important;',
            '  background: transparent !important;',
            '  color: var(--mgga-fg-muted, #a1a1aa) !important;',
            '  font-size: 11px !important;',
            '  font-weight: 500 !important;',
            '  font-family: inherit !important;',
            '  cursor: pointer !important;',
            '  transition: none !important;',
            '  white-space: nowrap !important;',
            '}',
            '.mgga-batch-btn:hover {',
            '  background: var(--mgga-hover, rgba(255,255,255,0.08)) !important;',
            '  color: var(--mgga-fg, #f4f4f5) !important;',
            '}',
            '.mgga-batch-btn:disabled {',
            '  opacity: 0.4 !important;',
            '  cursor: default !important;',
            '}',
            '.mgga-batch-btn-danger {',
            '  color: var(--mgga-danger, #f87171) !important;',
            '}',
            '.mgga-batch-btn-danger:hover {',
            '  background: rgba(239, 68, 68, 0.12) !important;',
            '  color: #fca5a5 !important;',
            '}',
            '.mgga-batch-btn-exit {',
            '  color: var(--mgga-fg-muted, #a1a1aa) !important;',
            '}',
            '.mgga-batch-btn-exit:hover {',
            '  color: #fff !important;',
            '}',
            /* ── 批量胶囊条版式（2026-11-08 第三轮：换行堆叠 → 行列对齐）─────────────────
               背景：旧引擎（asar 内联冻结）建的 6 键 dock 在窄容器里只会「硬换行」，
               实勘成两行参差不齐：全选 反选 导出Markdown 批量归档 / 批量删除 退出，
               计数挤在左上像标题、红删除贴着退出、每行左边距不一致 —— 看着就是没排版。
               做法：不动 DOM、不加脚本，纯 CSS 按「有没有第 4 个按钮」分流：
                 · ≥4 键（老引擎）：整条竖排 → 第一行计数徽标，下面 3×2 等宽动作格；
                 · 3 键（新引擎 c 版）：保持单行胶囊，计数在左、动作在右。
               SVG 尺寸一律不动（红线 5）；不用 transition/animation（红线：零闪烁）。 */
            '#mgga-batch-dock#mgga-batch-dock {',
            '  height: auto !important;',
            '  min-height: 0 !important;',
            '  max-width: min(360px, calc(100vw - 24px)) !important;',
            '  padding: 5px 6px !important;',
            '  gap: 4px !important;',
            '  border-radius: 10px !important;',
            '}',
            '#mgga-batch-dock > * {',
            '  min-width: 0 !important;',
            '}',
            /* 计数徽标：去掉竖分隔线（挤在一起时那根线最脏），改成左侧一枚轻底色药丸 */
            '#mgga-batch-dock .mgga-batch-info {',
            '  padding: 0 2px !important;',
            '  font-size: 11px !important;',
            '  line-height: 20px !important;',
            '  border-right: none !important;',
            '  color: var(--mgga-fg-muted, #a1a1aa) !important;',
            '  letter-spacing: 0.2px !important;',
            '}',
            '#mgga-batch-dock#mgga-batch-dock .mgga-batch-info strong {',
            '  font-variant-numeric: tabular-nums !important;',
            '  font-size: 12px !important;',
            '}',
            /* 冻结引擎的 3 键 dock 只塞了个裸数字（实测 textContent = "0全选归档退出"），
               孤零零一个「1」看不出是选中数。DOM 不归我们管（asar 先建、我们后到），
               所以用伪元素补量词。
               2026-11-10 修：必须限定「尚未被本引擎接管的 dock」——本引擎自己建的 info 是
               <span>已选 <strong>N</strong> 项</span>，strong 同样是 only-child 元素，
               伪元素会把标签补第二遍，实测渲染成「已选已选 2 项项」。 */
            '#mgga-batch-dock#mgga-batch-dock:not([data-mgga-dock-owned="1"]) .mgga-batch-info:has(> strong:only-child)::before {',
            '  content: "已选 " !important;',
            '  color: var(--mgga-dock-fg-dim) !important;',
            '  margin-right: 1px !important;',
            '}',
            '#mgga-batch-dock#mgga-batch-dock:not([data-mgga-dock-owned="1"]) .mgga-batch-info:has(> strong:only-child)::after {',
            '  content: " 项" !important;',
            '  color: var(--mgga-dock-fg-dim) !important;',
            '  margin-left: 1px !important;',
            '}',
            /* 动作区统一成「等宽格子」，不再靠 flex 里各按钮自己撑宽度 */
            '#mgga-batch-dock .mgga-batch-actions {',
            '  display: grid !important;',
            '  grid-auto-flow: column !important;',
            '  grid-auto-columns: minmax(0, auto) !important;',
            '  align-items: center !important;',
            '  gap: 4px !important;',
            '}',
            '#mgga-batch-dock .mgga-batch-actions .mgga-batch-btn {',
            '  height: 22px !important;',
            '  padding: 0 9px !important;',
            '  font-size: 11px !important;',
            '  gap: 4px !important;',
            '  justify-content: center !important;',
            '  border-radius: 6px !important;',
            '  background: rgba(255, 255, 255, 0.045) !important;',
            '  color: var(--mgga-fg, #e4e4e7) !important;',
            '  white-space: nowrap !important;',
            '  flex-shrink: 0 !important;',
            '}',
            '#mgga-batch-dock .mgga-batch-actions .mgga-batch-btn:hover {',
            '  background: rgba(255, 255, 255, 0.10) !important;',
            '  color: #fff !important;',
            '}',
            /* 危险键：底色也染红，靠色块和普通动作分开，而不是只把字染红 */
            '#mgga-batch-dock .mgga-batch-actions .mgga-batch-btn-danger {',
            '  background: rgba(239, 68, 68, 0.10) !important;',
            '  color: #f87171 !important;',
            '}',
            '#mgga-batch-dock .mgga-batch-actions .mgga-batch-btn-danger:hover {',
            '  background: rgba(239, 68, 68, 0.18) !important;',
            '  color: #fca5a5 !important;',
            '}',
            /* 退出键：无底色，弱化成「关闭」而不是第 6 个动作；给一圈极淡描边，
               免得在 3×2 网格里看起来是个「缺口」而不是按钮 */
            '#mgga-batch-dock .mgga-batch-actions .mgga-batch-btn-exit {',
            '  background: transparent !important;',
            '  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.09) !important;',
            '  color: var(--mgga-fg-muted, #a1a1aa) !important;',
            '}',
            '#mgga-batch-dock .mgga-batch-actions .mgga-batch-btn-exit:hover {',
            '  background: rgba(255, 255, 255, 0.08) !important;',
            '  color: #fff !important;',
            '}',
            /* ≥4 键（老引擎 6 键）：竖排 + 第一行计数 + 3 列等宽动作格（2 行 3 列） */
            '#mgga-batch-dock#mgga-batch-dock:has(.mgga-batch-actions > .mgga-batch-btn:nth-child(4)) {',
            '  flex-direction: column !important;',
            '  align-items: stretch !important;',
            '  justify-content: flex-start !important;',
            '  gap: 3px !important;',
            '  padding: 6px 7px 7px !important;',
            '}',
            '#mgga-batch-dock#mgga-batch-dock:has(.mgga-batch-actions > .mgga-batch-btn:nth-child(4)) .mgga-batch-info {',
            '  display: flex !important;',
            '  justify-content: flex-start !important;',
            '  padding: 0 2px 1px !important;',
            '  line-height: 16px !important;',
            '}',
            '#mgga-batch-dock#mgga-batch-dock:has(.mgga-batch-actions > .mgga-batch-btn:nth-child(4)) .mgga-batch-actions {',
            '  display: grid !important;',
            '  grid-auto-flow: row !important;',
            '  grid-template-columns: repeat(3, minmax(0, 1fr)) !important;',
            '  grid-auto-rows: 22px !important;',
            '  gap: 4px !important;',
            '  width: 100% !important;',
            '}',
            '#mgga-batch-dock#mgga-batch-dock:has(.mgga-batch-actions > .mgga-batch-btn:nth-child(4)) .mgga-batch-btn {',
            '  width: 100% !important;',
            '  padding: 0 4px !important;',
            '  overflow: hidden !important;',
            '  text-overflow: ellipsis !important;',
            '}',
            /* 「导出 Markdown」这五个字在 236px 侧栏里放不进 1/3 格（实测被截成「导出 Markdow」）。
               文本节点在冻结引擎的 DOM 里改不得惦记，用 font-size:0 藏原文 + ::after 补短标签，
               图标保留 —— 变「⤓ 导出」，语义在右键菜单里仍是完整「导出选中会话为 Markdown（N）」。 */
            '#mgga-batch-dock#mgga-batch-dock #mgga-batch-export {',
            '  font-size: 0 !important;',
            '  gap: 3px !important;',
            '  overflow: visible !important;',
            '}',
            '#mgga-batch-dock#mgga-batch-dock #mgga-batch-export::after {',
            '  content: "导出" !important;',
            '  font-size: 11px !important;',
            '  line-height: 1 !important;',
            '  letter-spacing: 0 !important;',
            '}',
            '#mgga-batch-dock#mgga-batch-dock #mgga-batch-export svg {',
            '  width: 13px !important;',
            '  height: 13px !important;',
            '  flex: 0 0 auto !important;',
            '}',
            /* 语义排序：只在「≥4 键」的网格里生效 —— 第一行「选择 + 关闭」，
               第二行「导出 / 归档 / 删除」。红删除落右下角，和普通动作隔开一格。
               ⚠️ 必须挂在 :has() 同一条选择器链上，否则 3 键胶囊会被 reorder 成
               「全选 / 退出 / 归档」（11-08 预览实测踩到）。 */
            '#mgga-batch-dock#mgga-batch-dock:has(.mgga-batch-actions > .mgga-batch-btn:nth-child(4)) #mgga-batch-select-all { order: 1 !important; }',
            '#mgga-batch-dock#mgga-batch-dock:has(.mgga-batch-actions > .mgga-batch-btn:nth-child(4)) #mgga-batch-invert { order: 2 !important; }',
            '#mgga-batch-dock#mgga-batch-dock:has(.mgga-batch-actions > .mgga-batch-btn:nth-child(4)) #mgga-batch-exit { order: 3 !important; }',
            '#mgga-batch-dock#mgga-batch-dock:has(.mgga-batch-actions > .mgga-batch-btn:nth-child(4)) #mgga-batch-export { order: 4 !important; }',
            '#mgga-batch-dock#mgga-batch-dock:has(.mgga-batch-actions > .mgga-batch-btn:nth-child(4)) #mgga-batch-archive { order: 5 !important; }',
            '#mgga-batch-dock#mgga-batch-dock:has(.mgga-batch-actions > .mgga-batch-btn:nth-child(4)) #mgga-batch-delete { order: 6 !important; }',

            /* ══════════════════════════════════════════════════════════════════════
               第二十五轮（2026-11-10）：批量胶囊条「主题化 + 动效」重做
               问题：整条面板写死了暗色（#18181b 底 / 白色 hover / 浅灰字），
                     浅色模式（body.theme-light）里在白色侧栏上糊了一块黑砖。
               根因：面板用的变量名（--mgga-surface-sidebar / --mgga-hairline /
                     --mgga-fg-muted / --mgga-hover）在 Token 四张表里根本不存在
                     （表里叫 --mgga-bg-sidebar / --mgga-border-hairline /
                     --mgga-text-faint 等），于是全部落到硬编码暗色 fallback。
               做法：① 定义 --mgga-dock-* 一组面板专用语义 token，浅/深各一套；
                     ② 面板、按钮、危险键、勾框全部改用这组 token；
                     ③ 补齐层次与微交互：入场、按钮浮起/按压、计数弹跳、勾选打勾。
               ⚠️ 只在面板/勾框上做 0.16~0.32s 的一次性过渡，不做常驻循环动画，
                  遵守「零闪烁」红线（行级 DOM 仍然零 transition）。
               ══════════════════════════════════════════════════════════════════════ */
            '/* 面板语义 token —— 浅色 */',
            ':root, body.theme-light {',
            '  --mgga-dock-bg: rgba(255, 255, 255, 0.88);',
            '  --mgga-dock-border: rgba(17, 24, 39, 0.09);',
            '  --mgga-dock-divider: rgba(17, 24, 39, 0.08);',
            '  --mgga-dock-shadow: 0 1px 2px rgba(16, 24, 40, 0.05), 0 10px 28px -14px rgba(16, 24, 40, 0.30);',
            '  --mgga-dock-fg: #1d1d1f;',
            '  --mgga-dock-fg-dim: #6b7280;',
            '  --mgga-dock-btn-bg: rgba(17, 24, 39, 0.042);',
            '  --mgga-dock-btn-border: rgba(17, 24, 39, 0.055);',
            '  --mgga-dock-btn-hover: rgba(17, 24, 39, 0.085);',
            '  --mgga-dock-danger: #dc2626;',
            '  --mgga-dock-accent: #3f3f46; /* zinc-700 中性墨：dock 主操作/计数/勾框专用，避开随皮肤漂移的 --mgga-accent */',
            '}',
            '/* 面板语义 token —— 深色 */',
            'body.theme-dark, body.theme-coloured {',
            '  --mgga-dock-bg: rgba(24, 24, 27, 0.86);',
            '  --mgga-dock-border: rgba(255, 255, 255, 0.10);',
            '  --mgga-dock-divider: rgba(255, 255, 255, 0.09);',
            '  --mgga-dock-shadow: 0 1px 2px rgba(0, 0, 0, 0.35), 0 14px 32px -16px rgba(0, 0, 0, 0.75);',
            '  --mgga-dock-fg: #e9e9ec;',
            '  --mgga-dock-fg-dim: #9b9ba4;',
            '  --mgga-dock-btn-bg: rgba(255, 255, 255, 0.055);',
            '  --mgga-dock-btn-border: rgba(255, 255, 255, 0.055);',
            '  --mgga-dock-btn-hover: rgba(255, 255, 255, 0.11);',
            '  --mgga-dock-danger: #f87171;',
            '  --mgga-dock-accent: #e4e4e7; /* zinc-200 中性亮 */',
            '}',
            '@keyframes mgga-dock-in {',
            '  from { opacity: 0; transform: translateY(-4px) scale(0.985); }',
            '  to   { opacity: 1; transform: none; }',
            '}',
            '@keyframes mgga-dock-btn-in {',
            '  from { opacity: 0; transform: translateY(3px); }',
            '  to   { opacity: 1; transform: none; }',
            '}',
            '@keyframes mgga-count-pop {',
            '  0%   { transform: scale(1); }',
            '  42%  { transform: scale(1.30); }',
            '  100% { transform: scale(1); }',
            '}',
            '@keyframes mgga-check-pop {',
            '  0%   { transform: translate(-50%, -55%) rotate(-45deg) scale(0.35); opacity: 0; }',
            '  62%  { transform: translate(-50%, -55%) rotate(-45deg) scale(1.14); opacity: 1; }',
            '  100% { transform: translate(-50%, -55%) rotate(-45deg) scale(1); opacity: 1; }',
            '}',
            '/* 面板本体：半透明玻璃 + 真实投影，浅深各自成立 */',
            '#mgga-batch-dock#mgga-batch-dock {',
            '  background: var(--mgga-dock-bg) !important;',
            '  border: 1px solid var(--mgga-dock-border) !important;',
            '  box-shadow: var(--mgga-dock-shadow) !important;',
            '  color: var(--mgga-dock-fg-dim) !important;',
            '  border-radius: 12px !important;',
            '  padding: 6px 7px 7px !important;',
            '  -webkit-backdrop-filter: blur(26px) saturate(180%) !important;',
            '  backdrop-filter: blur(26px) saturate(180%) !important;',
            '  transform-origin: 50% 0;',
            '  transition: background-color 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease !important;',
            '  animation: mgga-dock-in 0.26s cubic-bezier(0.2, 0.9, 0.25, 1) both !important;',
            '}',
            '/* 标题行：计数 + 底部分隔线，把「已选 N 项」做成真正的表头 */',
            '#mgga-batch-dock#mgga-batch-dock .mgga-batch-info {',
            '  color: var(--mgga-dock-fg-dim) !important;',
            '  font-size: 11px !important;',
            '  letter-spacing: 0.2px !important;',
            '  border-right: none !important;',
            '  border-bottom: 1px solid var(--mgga-dock-divider) !important;',
            '  padding: 1px 3px 5px !important;',
            '  width: 100% !important;',
            '  flex: 0 0 auto !important;',
            '}',
            '#mgga-batch-dock#mgga-batch-dock .mgga-batch-info strong {',
            '  display: inline-block !important;',
            '  min-width: 1ch !important;',
            '  margin: 0 3px !important;',
            '  color: var(--mgga-dock-accent) !important;',
            '  font-size: 12.5px !important;',
            '  font-weight: 650 !important;',
            '  font-variant-numeric: tabular-nums !important;',
            '  transform-origin: 50% 55%;',
            '}',
            '/* 动作格：统一软底 + 极淡描边，按压/浮起都有反馈 */',
            '#mgga-batch-dock#mgga-batch-dock .mgga-batch-actions .mgga-batch-btn {',
            '  background: var(--mgga-dock-btn-bg) !important;',
            '  color: var(--mgga-dock-fg) !important;',
            '  box-shadow: inset 0 0 0 1px var(--mgga-dock-btn-border) !important;',
            '  border-radius: 7px !important;',
            '  font-weight: 500 !important;',
            '  transition: background-color 0.16s ease, box-shadow 0.16s ease,',
            '              transform 0.16s cubic-bezier(0.2, 0.9, 0.25, 1), color 0.16s ease !important;',
            '  animation: mgga-dock-btn-in 0.24s cubic-bezier(0.2, 0.9, 0.25, 1) both !important;',
            '}',
            '#mgga-batch-dock#mgga-batch-dock .mgga-batch-actions .mgga-batch-btn:nth-child(1) { animation-delay: 0.02s !important; }',
            '#mgga-batch-dock#mgga-batch-dock .mgga-batch-actions .mgga-batch-btn:nth-child(2) { animation-delay: 0.045s !important; }',
            '#mgga-batch-dock#mgga-batch-dock .mgga-batch-actions .mgga-batch-btn:nth-child(3) { animation-delay: 0.07s !important; }',
            '#mgga-batch-dock#mgga-batch-dock .mgga-batch-actions .mgga-batch-btn:nth-child(4) { animation-delay: 0.095s !important; }',
            '#mgga-batch-dock#mgga-batch-dock .mgga-batch-actions .mgga-batch-btn:nth-child(5) { animation-delay: 0.12s !important; }',
            '#mgga-batch-dock#mgga-batch-dock .mgga-batch-actions .mgga-batch-btn:nth-child(6) { animation-delay: 0.145s !important; }',
            '#mgga-batch-dock#mgga-batch-dock .mgga-batch-actions .mgga-batch-btn:hover {',
            '  background: var(--mgga-dock-btn-hover) !important;',
            '  color: var(--mgga-dock-fg) !important;',
            '  transform: translateY(-1px) !important;',
            '  box-shadow: inset 0 0 0 1px var(--mgga-dock-border),',
            '              0 4px 10px -6px rgba(16, 24, 40, 0.45) !important;',
            '}',
            '#mgga-batch-dock#mgga-batch-dock .mgga-batch-actions .mgga-batch-btn:active {',
            '  transform: translateY(0) scale(0.975) !important;',
            '  transition-duration: 0.06s !important;',
            '}',
            '#mgga-batch-dock#mgga-batch-dock .mgga-batch-actions .mgga-batch-btn:disabled {',
            '  opacity: 0.45 !important;',
            '  transform: none !important;',
            '  box-shadow: inset 0 0 0 1px var(--mgga-dock-btn-border) !important;',
            '}',
            '#mgga-batch-dock#mgga-batch-dock .mgga-batch-actions .mgga-batch-btn:focus-visible {',
            '  outline: 2px solid color-mix(in srgb, var(--mgga-dock-accent) 55%, transparent) !important;',
            '  outline-offset: 1px !important;',
            '}',
            '/* 主操作「批量归档」= 强调色块；「批量删除」= 危险色块；两者与普通键分层 */',
            '#mgga-batch-dock#mgga-batch-dock #mgga-batch-archive {',
            '  background: color-mix(in srgb, var(--mgga-dock-accent) 16%, transparent) !important;',
            '  color: var(--mgga-dock-accent) !important;',
            '  font-weight: 600 !important;',
            '  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--mgga-dock-accent) 34%, transparent) !important;',
            '}',
            '#mgga-batch-dock#mgga-batch-dock #mgga-batch-archive:hover {',
            '  background: color-mix(in srgb, var(--mgga-dock-accent) 24%, transparent) !important;',
            '  color: var(--mgga-dock-accent) !important;',
            '  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--mgga-dock-accent) 44%, transparent),',
            '              0 5px 14px -8px color-mix(in srgb, var(--mgga-dock-accent) 45%, transparent) !important;',
            '}',
            '#mgga-batch-dock#mgga-batch-dock #mgga-batch-delete {',
            '  background: color-mix(in srgb, var(--mgga-dock-danger) 10%, transparent) !important;',
            '  color: var(--mgga-dock-danger) !important;',
            '  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--mgga-dock-danger) 22%, transparent) !important;',
            '}',
            '#mgga-batch-dock#mgga-batch-dock #mgga-batch-delete:hover {',
            '  background: color-mix(in srgb, var(--mgga-dock-danger) 18%, transparent) !important;',
            '  color: var(--mgga-dock-danger) !important;',
            '  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--mgga-dock-danger) 32%, transparent),',
            '              0 5px 14px -8px color-mix(in srgb, var(--mgga-dock-danger) 70%, transparent) !important;',
            '}',
            '/* 退出：故意做成最弱的一格（无底色、只有描边），避免和第 5 个动作抢注意力 */',
            '#mgga-batch-dock#mgga-batch-dock .mgga-batch-actions .mgga-batch-btn-exit {',
            '  background: transparent !important;',
            '  color: var(--mgga-dock-fg-dim) !important;',
            '  box-shadow: inset 0 0 0 1px var(--mgga-dock-border) !important;',
            '}',
            '#mgga-batch-dock#mgga-batch-dock .mgga-batch-actions .mgga-batch-btn-exit:hover {',
            '  background: var(--mgga-dock-btn-hover) !important;',
            '  color: var(--mgga-dock-fg) !important;',
            '}',
            '/* 勾选框：浅色下白底细边、选中实心强调色；深色下保持淡蓝玻璃感 */',
            'body.theme-light .mgga-batch-checkbox {',
            '  background: #ffffff !important;',
            '  border-color: rgba(15, 23, 42, 0.20) !important;',
            '  box-shadow: 0 1px 1.5px rgba(16, 24, 40, 0.06) !important;',
            '}',
            'body.theme-light.mgga-batch-active .mgga-batch-checkbox[data-mgga-checked="true"] {',
            '  background: var(--mgga-dock-accent) !important;',
            '  border-color: var(--mgga-dock-accent) !important;',
            '  box-shadow: 0 1px 6px -2px color-mix(in srgb, var(--mgga-dock-accent) 45%, transparent) !important;',
            '}',
            'body.theme-light.mgga-batch-active .mgga-batch-checkbox[data-mgga-checked="true"]::after {',
            '  border-left-color: #ffffff !important;',
            '  border-bottom-color: #ffffff !important;',
            '}',
            '.mgga-batch-checkbox {',
            '  transition: background-color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease !important;',
            '}',
            '.mgga-batch-checkbox[data-mgga-checked="true"]::after {',
            '  animation: mgga-check-pop 0.22s cubic-bezier(0.2, 0.9, 0.25, 1) both !important;',
            '}',
            '/* 无障碍：系统要求减少动效时全部关掉 */',
            '@media (prefers-reduced-motion: reduce) {',
            '  #mgga-batch-dock#mgga-batch-dock,',
            '  #mgga-batch-dock#mgga-batch-dock .mgga-batch-btn,',
            '  .mgga-batch-checkbox,',
            '  .mgga-batch-checkbox::after {',
            '    animation: none !important;',
            '    transition: none !important;',
            '  }',
            '}'
        ].join('\n');

        function ensureHardwareDragStrip() {
            if (!document.body) return;
            // 【拖拽延迟根治】此前这里无条件 remove strip，而本函数被 ensureStyle 频繁调用，
            // 导致拖拽条被反复删除 → 用户按下鼠标瞬间 strip 消失，拖拽断续（表现为“拖拽有延迟/拖不动”）。
            // 改为幂等复用：存在则直接返回，不存在才创建，绝不在拖拽过程中销毁 strip。
            var strip = document.getElementById('mgga-drag-strip');
            if (!strip) {
                strip = document.createElement('div');
                strip.id = 'mgga-drag-strip';
                document.body.appendChild(strip);
            }
            var oldPresets = document.getElementById('mgga-split-presets');
            if (oldPresets) oldPresets.remove();
            var oldPerf = document.getElementById('mgga-perf-booster-style');
            if (oldPerf) oldPerf.remove();
        }

        
        // 7. 全局通知卡片点击即时跳转与自动并入分屏增强（支持热更新委托）
        if (!W.__MGGA_TOAST_CLICK_INTERCEPTOR) {
            W.__MGGA_TOAST_CLICK_INTERCEPTOR = true;
            document.addEventListener('click', function(e) {
                if (typeof W.__MGGA_TOAST_CLICK_HANDLER === 'function') {
                    W.__MGGA_TOAST_CLICK_HANDLER(e);
                }
            }, true);
        }

        function ensureStyle() {
            var oldCq = document.getElementById('mgga-container-query'); if (oldCq) oldCq.remove();
            ensureHardwareDragStrip();
            // 【窗口拖拽】拖拽区改用 html::before CSS 伪元素生成（见 CSS_RULES），纯 CSS、任何 JS 清理都删不掉，
            // 彻底取代此前用 JS 创建 #mgga-drag-strip div（会被周期性清理 → 横跳断续）的方案。
            if (!document.head) return;
            var s = document.getElementById(STYLE_ID);
            if (!s) {
                s = document.createElement('style');
                s.id = STYLE_ID;
                document.head.appendChild(s);
            }
            if (s.textContent !== CSS_TEXT) {
                s.textContent = CSS_TEXT;
            }
        }

        ensureStyle();
        // 标记“主世界已挂载成功”，供 preload 侧的轮询判断是否还需要重新注入
        try { document.documentElement.setAttribute('data-mgga-split-guard', 'v4'); } catch (e) {}
        W.__MGGA_SPLIT_GUARD_V3 = true;

        var cachedStore = W.__MGGA_CACHED_STORE || null;
        var cachedStorage = W.__MGGA_CACHED_STORAGE || null;
        var explicitCloseTimestamp = W.__MGGA_EXPLICIT_CLOSE_TS || 0;
        var explicitDissolveTimestamp = W.__MGGA_EXPLICIT_DISSOLVE_TS || 0;
        var explicitSingleTimestamp = 0;
        function isExplicitSingleAllowed() {
            return (Date.now() - explicitSingleTimestamp) < 1500;
        }
        var lastClickedSplitRow = null;

        function setExplicitCloseTs(ts) {
            explicitCloseTimestamp = ts;
            W.__MGGA_EXPLICIT_CLOSE_TS = ts;
        }

        function setExplicitDissolveTs(ts) {
            explicitDissolveTimestamp = ts;
            W.__MGGA_EXPLICIT_DISSOLVE_TS = ts;
            setExplicitCloseTs(ts);
        }

        var cachedRouter = null;

        function findReactInternals() {
            if (cachedStore && cachedStorage && cachedRouter) return { store: cachedStore, storage: cachedStorage, router: cachedRouter };
            var rEl = document.getElementById('root') || (document.body && document.body.firstElementChild);
            if (!rEl) return { store: null, storage: null };
            var keys = Object.keys(rEl);
            var fiberKey = null;
            for (var i = 0; i < keys.length; i++) {
                if (keys[i].indexOf('__reactContainer') === 0 || keys[i].indexOf('__reactFiber') === 0) {
                    fiberKey = keys[i];
                    break;
                }
            }
            if (!fiberKey) return { store: null, storage: null };

            var visited = new Set();
            var queue = [rEl[fiberKey]];
            while (queue.length > 0 && (!cachedStore || !cachedStorage)) {
                var node = queue.shift();
                if (!node || visited.has(node)) continue;
                visited.add(node);
                var mp = node.memoizedProps;
                if (mp) {
                    if (!cachedStore && mp.store && typeof mp.store.getState === 'function') {
                        cachedStore = mp.store;
                        W.__MGGA_CACHED_STORE = cachedStore;
                    }
                    if (!cachedStore && mp.value && mp.value.store && typeof mp.value.store.getState === 'function') {
                        cachedStore = mp.value.store;
                        W.__MGGA_CACHED_STORE = cachedStore;
                    }
                    if (!cachedStorage && mp.value && mp.value.core && mp.value.core.storageService) {
                        cachedStorage = mp.value.core.storageService;
                        W.__MGGA_CACHED_STORAGE = cachedStorage;
                    }
                    if (!cachedRouter && mp.router && typeof mp.router.navigate === 'function') {
                        cachedRouter = mp.router;
                        W.__MGGA_CACHED_ROUTER = cachedRouter;
                    }
                    if (!cachedRouter && mp.value && mp.value.router && typeof mp.value.router.navigate === 'function') {
                        cachedRouter = mp.value.router;
                        W.__MGGA_CACHED_ROUTER = cachedRouter;
                    }
                }
                if (node.child) queue.push(node.child);
                if (node.sibling) queue.push(node.sibling);
            }
            return { store: cachedStore, storage: cachedStorage, router: cachedRouter };
        }

        function collectPaneIds(rootNode) {
            if (!rootNode) return [];
            if (rootNode.type === 'pane') {
                return rootNode.cascadeId && rootNode.cascadeId !== '_new' ? [rootNode.cascadeId] : [];
            }
            if (rootNode.type === 'split' && Array.isArray(rootNode.children)) {
                var out = [];
                for (var i = 0; i < rootNode.children.length; i++) {
                    out = out.concat(collectPaneIds(rootNode.children[i]));
                }
                return out;
            }
            return [];
        }

        function findPaneIdByCid(node, cid) {
            if (!node || !cid) return null;
            if (node.type === 'pane') {
                return node.cascadeId === cid ? node.id : null;
            }
            if (node.type === 'split' && Array.isArray(node.children)) {
                for (var i = 0; i < node.children.length; i++) {
                    var found = findPaneIdByCid(node.children[i], cid);
                    if (found) return found;
                }
            }
            return null;
        }

        function findPaneCidById(node, paneId) {
            if (!node || !paneId) return null;
            if (node.type === 'pane') {
                return node.id === paneId ? node.cascadeId : null;
            }
            if (node.type === 'split' && Array.isArray(node.children)) {
                for (var i = 0; i < node.children.length; i++) {
                    var found = findPaneCidById(node.children[i], paneId);
                    if (found) return found;
                }
            }
            return null;
        }

        function replacePaneCidInTree(node, oldCid, newCid) {
            if (!node) return null;
            if (node.type === 'pane') {
                if (node.cascadeId === oldCid) {
                    return { type: 'pane', id: node.id, cascadeId: newCid };
                }
                return { type: 'pane', id: node.id, cascadeId: node.cascadeId };
            }
            if (node.type === 'split' && Array.isArray(node.children)) {
                return {
                    type: 'split',
                    id: node.id,
                    direction: node.direction || 'horizontal',
                    weights: Array.isArray(node.weights) ? node.weights.slice() : undefined,
                    children: node.children.map(function (c) { return replacePaneCidInTree(c, oldCid, newCid); })
                };
            }
            return node;
        }

        function loadSavedLayoutForGroup(ids, storage) {
            if (!Array.isArray(ids) || ids.length <= 1) return null;
            var lk = LAYOUT_PREFIX + groupKey(ids);
            var raw = null;
            try {
                if (storage && typeof storage.get === 'function') raw = storage.get(lk);
                if (!raw && W.localStorage) raw = W.localStorage.getItem(lk);
                if (!raw) return null;
                var parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
                if (parsed && parsed.rootNode) {
                    var treeIds = collectPaneIds(parsed.rootNode);
                    if (treeIds.length === ids.length && groupKey(treeIds) === groupKey(ids)) {
                        return parsed;
                    }
                }
            } catch (e) {}
            return null;
        }

        function isExplicitCloseAllowed(targetCid, currentActiveIds) {
            var now = Date.now();
            // 如果正在执行“打散整个分区”，无条件放行单会话重置
            if ((now - explicitDissolveTimestamp) < 2500) return true;
            // 如果近期触发了单窗格关闭（Remove from Split / ×），仅当目标会话本来就在当前分屏中（即关剩最后一个窗格）时才放行
            if ((now - explicitCloseTimestamp) < 1200) {
                if (!targetCid || currentActiveIds.indexOf(targetCid) !== -1) {
                    return true;
                }
            }
            return false;
        }

        function isCidBusyOrHasDraft(cid) {
            if (!cid) return false;
            try {
                var bar = document.querySelector('.ag-pulse-status-bar[data-mgga-cid="' + cid + '"]');
                var inner = document.querySelector('.group\\/pane [data-cascade-id="' + cid + '"]');
                var paneEl = (bar && bar.closest('.group\\/pane')) || (inner && inner.closest('.group\\/pane'));
                if (paneEl) {
                    var editors = paneEl.querySelectorAll('[contenteditable="true"], textarea');
                    for (var i = 0; i < editors.length; i++) {
                        var ed = editors[i];
                        var txt = (ed.value !== undefined ? ed.value : ed.textContent) || '';
                        if (txt.trim().length > 0) return true;
                    }
                    if (paneEl.querySelector('button[data-testid="cancel-button"], button[aria-label*="Stop"], button[aria-label*="停止"], button[aria-label*="Cancel"]')) {
                        return true;
                    }
                    if (paneEl.querySelector('button[data-testid="send-button"]')) {
                        return false;
                    }
                    var fi = paneEl.querySelector('input[type="file"]');
                    if (fi) {
                        var keys = Object.keys(fi);
                        for (var k = 0; k < keys.length; k++) {
                            if (keys[k].indexOf('__reactFiber') === 0) {
                                var f = fi[keys[k]];
                                for (var step = 0; step < 12 && f; step++, f = f.return) {
                                    if (f.memoizedProps && typeof f.memoizedProps.isRunning === 'boolean') {
                                        return f.memoizedProps.isRunning;
                                    }
                                }
                                break;
                            }
                        }
                    }
                }
                if (bar && bar.getAttribute('data-was-running') === 'true') return true;
            } catch (e) {}
            return false;
        }
        W.__MGGA_IS_CID_BUSY_OR_DRAFT = isCidBusyOrHasDraft;

        // 核心纯函数：智能寻找分屏树空间空穴（田字格补齐），保证 < 4 分屏时绝对零挤压现有会话
        function insertIntoBestSlot(rootNode, targetCid, focusedPaneId) {
            if (!rootNode || !targetCid) return null;
            var newPaneNode = {
                type: 'pane',
                id: 'pane-mgga-' + Math.random().toString(36).slice(2, 7),
                cascadeId: targetCid
            };

            // 1. 优先探测田字格空穴（左单栏+右上下双栏，或左上下双栏+右单栏）
            if (rootNode.type === 'split' && rootNode.direction === 'horizontal' && Array.isArray(rootNode.children) && rootNode.children.length === 2) {
                var c0 = rootNode.children[0];
                var c1 = rootNode.children[1];

                // Case A: 左侧是单栏 pane，右侧是垂直 vertical split（安当前的实际场景！）
                if (c0.type === 'pane' && c1.type === 'split' && c1.direction === 'vertical') {
                    var newLeftSplit = {
                        type: 'split',
                        id: 'split-mgga-' + Math.random().toString(36).slice(2, 7),
                        direction: 'vertical',
                        weights: [50, 50],
                        children: [c0, newPaneNode]
                    };
                    return {
                        type: 'split',
                        id: rootNode.id,
                        direction: 'horizontal',
                        weights: [50, 50],
                        children: [newLeftSplit, c1]
                    };
                }

                // Case B: 左侧是垂直 vertical split，右侧是单栏 pane
                if (c0.type === 'split' && c0.direction === 'vertical' && c1.type === 'pane') {
                    var newRightSplit = {
                        type: 'split',
                        id: 'split-mgga-' + Math.random().toString(36).slice(2, 7),
                        direction: 'vertical',
                        weights: [50, 50],
                        children: [c1, newPaneNode]
                    };
                    return {
                        type: 'split',
                        id: rootNode.id,
                        direction: 'horizontal',
                        weights: [50, 50],
                        children: [c0, newRightSplit]
                    };
                }
            }

            // Case C: 通用补位（如纯三列并排）：在当前 focusedPaneId 所在窗格原位上下切成垂直分屏，绝不挤掉别人！
            function splitTargetPaneInTree(node) {
                if (!node) return null;
                if (node.type === 'pane') {
                    if (node.id === focusedPaneId || !focusedPaneId) {
                        return {
                            type: 'split',
                            id: 'split-mgga-' + Math.random().toString(36).slice(2, 7),
                            direction: 'vertical',
                            weights: [50, 50],
                            children: [node, newPaneNode]
                        };
                    }
                    return node;
                }
                if (node.type === 'split' && Array.isArray(node.children)) {
                    return {
                        type: 'split',
                        id: node.id,
                        direction: node.direction || 'horizontal',
                        weights: Array.isArray(node.weights) ? node.weights.slice() : undefined,
                        children: node.children.map(splitTargetPaneInTree)
                    };
                }
                return node;
            }

            return splitTargetPaneInTree(rootNode);
        }
        W.__MGGA_INSERT_INTO_BEST_SLOT = insertIntoBestSlot;

        // 核心纯函数：计算目标会话并入现有分屏（或恢复已保存分屏组）后的布局载荷
        // 布局指纹：同一套布局（含分隔条权重与焦点）不重复写盘，避免每次 dispatch 都做同步 IO
        function treeSignature(n) {
            if (!n) return '';
            if (n.type === 'pane') return 'p' + (n.cascadeId || n.id || '');
            var w = (n.weights || []).map(function (x) { return Math.round(x * 10) / 10; }).join(',');
            var kids = (n.children || []).map(treeSignature).join(',');
            return 's(' + w + '|' + kids + ')';
        }

        // 把当前分屏组整体封存（布局树 + INDEX_KEY 索引），供组与组之间来回切换
        function saveGroupSnapshot(rootNode, ids, focusedPaneId, storage) {
            try {
                if (!rootNode || !ids || ids.length < 2) return;
                var gk = groupKey(ids);
                var sig = gk + '|' + (focusedPaneId || '') + '|' + treeSignature(rootNode);
                if (W.__MGGA_SNAP_SIG === sig) return; // 同一布局不重复写盘
                W.__MGGA_SNAP_SIG = sig;

                var lk = LAYOUT_PREFIX + gk;
                var payloadStr = JSON.stringify({ rootNode: rootNode, focusedPaneId: focusedPaneId || 'pane-1' });
                if (storage && typeof storage.store === 'function') storage.store(lk, payloadStr);
                else if (storage && typeof storage.set === 'function') storage.set(lk, payloadStr);
                if (W.localStorage) W.localStorage.setItem(lk, payloadStr);

                var groups = getCurrentSavedGroups();
                var exists = false;
                for (var i = 0; i < groups.length; i++) {
                    if (groupKey(groups[i]) === gk) { exists = true; break; }
                }
                if (!exists) {
                    groups.push(ids.slice());
                    // 索引上限：只保留最近 12 组，防止长期使用无限膨胀
                    if (groups.length > 12) groups = groups.slice(groups.length - 12);
                    var idxStr = JSON.stringify(groups);
                    if (storage && typeof storage.store === 'function') storage.store(INDEX_KEY, idxStr);
                    if (W.localStorage) W.localStorage.setItem(INDEX_KEY, idxStr);
                }
            } catch (e) { void e; }
        }

        // 核心纯函数：计算目标会话并入现有分屏（或恢复已保存分屏组）后的布局载荷
        function computeMergedLayoutPayload(targetCid) {
            var refs = findReactInternals();
            var store = refs.store;
            var storage = refs.storage;
            if (!store || !targetCid) return null;

            var curSt = store.getState();
            var layout = curSt && curSt.multiConvoLayout ? curSt.multiConvoLayout : null;
            var rootNode = layout ? layout.rootNode : null;
            var currentActiveIds = rootNode ? collectPaneIds(rootNode) : [];

            if (isExplicitCloseAllowed(targetCid, currentActiveIds) || isExplicitSingleAllowed()) {
                return null;
            }

            // 【组切换优先】目标属于「另一个已保存分屏组」时，整套切换过去，
            // 而不是把它并入当前分屏（否则 3 栏点另一组只会越并越多，永远切不回旧组）。
            if (currentActiveIds.length > 1 && currentActiveIds.indexOf(targetCid) === -1) {
                var savedGroups0 = getCurrentSavedGroups();
                var curKey0 = groupKey(currentActiveIds);
                for (var sg0 = 0; sg0 < savedGroups0.length; sg0++) {
                    var g0 = savedGroups0[sg0];
                    if (g0.indexOf(targetCid) === -1 || g0.length < 2) continue;
                    if (groupKey(g0) === curKey0) continue; // 命中的就是当前组：跳过，继续找其它组
                    // 1) 先把当前分屏组整体封存，保证还能切换回来
                    saveGroupSnapshot(rootNode, currentActiveIds, layout ? layout.focusedPaneId : null, storage);
                    // 2) 再整套恢复目标组的布局树
                    var savedG0 = loadSavedLayoutForGroup(g0.slice(), storage);
                    if (savedG0) {
                        var pid0 = findPaneIdByCid(savedG0.rootNode, targetCid);
                        if (pid0) savedG0.focusedPaneId = pid0;
                    }
                    return {
                        ids: g0.slice(),
                        focusedId: targetCid,
                        savedLayout: savedG0 || null
                    };
                }
            }

            // 情况 1：当前已在多分屏环境中（>= 2 栏）
            if (currentActiveIds.length > 1) {
                if (currentActiveIds.indexOf(targetCid) !== -1) {
                    // 目标会话已在当前分屏中：保持原有分屏树与权重，仅切换焦点
                    var existingPaneId = findPaneIdByCid(rootNode, targetCid) || layout.focusedPaneId || 'pane-1';
                    return {
                        ids: currentActiveIds.slice(),
                        focusedId: targetCid,
                        savedLayout: {
                            rootNode: rootNode,
                            focusedPaneId: existingPaneId
                        }
                    };
                } else if (currentActiveIds.length < 4) {
                    // 当前分屏数 < 4（2 分屏或 3 分屏）：绝对严禁顶替现有任何会话！
                    var mergedIds = currentActiveIds.concat([targetCid]);
                    var savedLayout = loadSavedLayoutForGroup(mergedIds, storage);
                    if (!savedLayout && rootNode) {
                        // 智能生态位探测：把新会话无缝填进空间空穴，自动升级为完美的田字格
                        var slottedTree = insertIntoBestSlot(rootNode, targetCid, layout.focusedPaneId);
                        if (slottedTree) {
                            var newPid = findPaneIdByCid(slottedTree, targetCid) || 'pane-1';
                            savedLayout = {
                                rootNode: slottedTree,
                                focusedPaneId: newPid
                            };
                        }
                    } else if (savedLayout) {
                        var pId = findPaneIdByCid(savedLayout.rootNode, targetCid);
                        if (pId) savedLayout.focusedPaneId = pId;
                    }
                    return {
                        ids: mergedIds,
                        focusedId: targetCid,
                        savedLayout: savedLayout || null
                    };
                } else {
                    // 当屏幕上已存在 4 个分屏（2x2 田字格全满）：
                    // 绝对严禁继续在现有 4 分屏里强塞或挤掉已有会话！
                    // 1. 将当前完整的 4 分屏布局（含 rootNode 和 focusedPaneId）妥善封存至本地存储，防止被冲掉
                    if (rootNode && currentActiveIds.length >= 4) {
                        try {
                            var curGrpKey = groupKey(currentActiveIds);
                            var lk = LAYOUT_PREFIX + curGrpKey;
                            var layoutPayload = {
                                rootNode: rootNode,
                                focusedPaneId: layout.focusedPaneId || 'pane-1'
                            };
                            var payloadStr = JSON.stringify(layoutPayload);
                            if (storage && typeof storage.store === 'function') {
                                storage.store(lk, payloadStr);
                            } else if (storage && typeof storage.set === 'function') {
                                storage.set(lk, payloadStr);
                            }
                            if (W.localStorage) {
                                W.localStorage.setItem(lk, payloadStr);
                            }

                            var existingGroups = getCurrentSavedGroups();
                            var hasGroup = false;
                            for (var gi = 0; gi < existingGroups.length; gi++) {
                                if (groupKey(existingGroups[gi]) === curGrpKey) {
                                    hasGroup = true;
                                    break;
                                }
                            }
                            if (!hasGroup) {
                                existingGroups.push(currentActiveIds.slice());
                                var newIdxStr = JSON.stringify(existingGroups);
                                if (storage && typeof storage.store === 'function') {
                                    storage.store(INDEX_KEY, newIdxStr);
                                }
                                if (W.localStorage) {
                                    W.localStorage.setItem(INDEX_KEY, newIdxStr);
                                }
                            }
                        } catch (saveErr) {}
                    }

                    // 2. 如果目标会话属于另一个已保存的分屏组，按已有分屏组恢复；
                    var otherGroups = getCurrentSavedGroups();
                    for (var ogIdx = 0; ogIdx < otherGroups.length; ogIdx++) {
                        if (otherGroups[ogIdx].indexOf(targetCid) !== -1 && otherGroups[ogIdx].length > 1) {
                            var oGrp = otherGroups[ogIdx].slice();
                            var savedOGrpLayout = loadSavedLayoutForGroup(oGrp, storage);
                            if (savedOGrpLayout) {
                                var oTargetPid = findPaneIdByCid(savedOGrpLayout.rootNode, targetCid);
                                if (oTargetPid) savedOGrpLayout.focusedPaneId = oTargetPid;
                            }
                            return {
                                ids: oGrp,
                                focusedId: targetCid,
                                savedLayout: savedOGrpLayout || null
                            };
                        }
                    }

                    // 3. 否则直接开启全新单屏全屏视图，绝不挤压已有 4 分屏工作区
                    return {
                        ids: [targetCid],
                        focusedId: targetCid,
                        savedLayout: null
                    };
                }
            }

            // 情况 2：当前是单会话，检查目标会话是否属于某个已保存的分屏组
            var groups = getCurrentSavedGroups();
            for (var gIdx = 0; gIdx < groups.length; gIdx++) {
                if (groups[gIdx].indexOf(targetCid) !== -1 && groups[gIdx].length > 1) {
                    var grp = groups[gIdx].slice();
                    var savedGrpLayout = loadSavedLayoutForGroup(grp, storage);
                    if (savedGrpLayout) {
                        var targetPid = findPaneIdByCid(savedGrpLayout.rootNode, targetCid);
                        if (targetPid) savedGrpLayout.focusedPaneId = targetPid;
                    }
                    return {
                        ids: grp,
                        focusedId: targetCid,
                        savedLayout: savedGrpLayout || null
                    };
                }
            }

            return null;
        }
        W.__MGGA_COMPUTE_MERGED_LAYOUT = computeMergedLayoutPayload;

        W.__MGGA_JOIN_SPLIT = function(targetCid) {
            if (!targetCid) return;
            var refs = findReactInternals();
            var store = refs.store;
            if (!store || typeof store.dispatch !== "function") return;

            var curSt = store.getState();
            var layout = curSt && curSt.multiConvoLayout ? curSt.multiConvoLayout : null;
            var rootNode = layout ? layout.rootNode : null;
            var currentActiveIds = rootNode ? collectPaneIds(rootNode) : [];

            if (currentActiveIds.length > 1) {
                var merged = computeMergedLayoutPayload(targetCid);
                if (merged && Array.isArray(merged.ids) && merged.ids.length > 1) {
                    store.dispatch({
                        type: "multiConvoLayout/setLayoutFromUrl",
                        payload: merged
                    });
                    try {
                        var u = new URL(W.location.href);
                        u.pathname = "/c/" + merged.ids.join("+");
                        u.searchParams.set("focused", targetCid);
                        var rawPush = (W.history.__mggaOrigPushState || W.history.pushState).bind(W.history);
                        rawPush(W.history.state, "", u.pathname + u.search);
                    } catch (e) {}
                }
            } else {
                var activeCid = currentActiveIds[0];
                if (!activeCid) {
                    try {
                        var m = W.location.pathname.match(/\/c\/([0-9a-f-]+)/i);
                        if (m && m[1]) activeCid = m[1];
                    } catch (e) {}
                }
                if (activeCid && activeCid !== targetCid) {
                    var twoPaneTree = {
                        type: "split",
                        id: "split-root-" + Date.now(),
                        direction: "horizontal",
                        weights: [0.5, 0.5],
                        children: [
                            { type: "pane", id: "pane-1", cascadeId: activeCid },
                            { type: "pane", id: "pane-2", cascadeId: targetCid }
                        ]
                    };
                    store.dispatch({
                        type: "multiConvoLayout/setLayoutFromUrl",
                        payload: {
                            ids: [activeCid, targetCid],
                            focusedId: targetCid,
                            savedLayout: {
                                rootNode: twoPaneTree,
                                focusedPaneId: "pane-2"
                            }
                        }
                    });
                    try {
                        var u2 = new URL(W.location.href);
                        u2.pathname = "/c/" + activeCid + "+" + targetCid;
                        u2.searchParams.set("focused", targetCid);
                        var rawPush2 = (W.history.__mggaOrigPushState || W.history.pushState).bind(W.history);
                        rawPush2(W.history.state, "", u2.pathname + u2.search);
                    } catch (e) {}
                }
            }
        };

        function extractCidFromText(str) {
            if (!str || typeof str !== 'string') return null;
            var m1 = str.match(/(?:\/c\/|conversation:\/\/)([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i);
            if (m1 && m1[1]) return m1[1];
            var m2 = str.match(/\b([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\b/i);
            if (m2 && m2[1]) return m2[1];
            return null;
        }

        function extractTargetCidFromToast(toast, clickTarget) {
            if (!toast) return { cid: null, tag: null, notif: null };
            var refs = findReactInternals();
            var store = refs.store;
            var tag = toast.getAttribute('data-notification-tag') || null;
            var notif = null;
            var cid = null;

            // 通道 1：从 Redux state.notifications 精确匹配 notification 对象
            if (store && typeof store.getState === 'function') {
                try {
                    var st = store.getState();
                    var list = (st && Array.isArray(st.notifications)) ? st.notifications : [];
                    if (tag) {
                        for (var i = 0; i < list.length; i++) {
                            if (list[i] && list[i].tag === tag) {
                                notif = list[i];
                                break;
                            }
                        }
                    }
                    if (!notif && list.length > 0) {
                        var toastTxt = (toast.textContent || '').trim();
                        for (var j = list.length - 1; j >= 0; j--) {
                            var item = list[j];
                            if (!item) continue;
                            if ((item.title && toastTxt.indexOf(item.title) !== -1) || (item.message && toastTxt.indexOf(item.message) !== -1)) {
                                notif = item;
                                if (!tag && item.tag) tag = item.tag;
                                break;
                            }
                        }
                    }
                    if (notif) {
                        cid = extractCidFromText(notif.primaryAction && notif.primaryAction.url) ||
                              extractCidFromText(notif.url) ||
                              extractCidFromText(notif.cascadeId) ||
                              extractCidFromText(notif.conversationId) ||
                              extractCidFromText(notif.payload && notif.payload.cascadeId) ||
                              extractCidFromText(notif.message) ||
                              extractCidFromText(notif.title) ||
                              extractCidFromText(notif.plainTextFallback) ||
                              extractCidFromText(notif.tag);
                    }
                } catch (e) {}
            }

            // 通道 2：从 React Fiber 树向上穿透读取 ToastItem / Link 的 memoizedProps
            if (!cid) {
                var el = clickTarget || toast;
                var depth = 0;
                while (el && depth < 10) {
                    var keys = Object.keys(el);
                    for (var k = 0; k < keys.length; k++) {
                        if (keys[k].indexOf('__reactFiber') === 0 || keys[k].indexOf('__reactProps') === 0) {
                            var fNode = el[keys[k]];
                            var fSteps = 0;
                            while (fNode && fSteps < 15 && !cid) {
                                var mp = fNode.memoizedProps || fNode;
                                if (mp && typeof mp === 'object') {
                                    cid = extractCidFromText(mp.href) ||
                                          extractCidFromText(mp.fileUri) ||
                                          extractCidFromText(mp.cascadeId) ||
                                          extractCidFromText(mp.conversationId);
                                    if (!cid && mp.toastItem && mp.toastItem.data && mp.toastItem.data.viewModel) {
                                        var vm = mp.toastItem.data.viewModel;
                                        var vn = vm.notification || vm.request;
                                        if (vn) {
                                            if (!tag && vn.tag) tag = vn.tag;
                                            cid = extractCidFromText(vn.primaryAction && vn.primaryAction.url) ||
                                                  extractCidFromText(vn.cascadeId) ||
                                                  extractCidFromText(vn.message) ||
                                                  extractCidFromText(vn.title) ||
                                                  extractCidFromText(vn.tag);
                                        }
                                    }
                                }
                                fNode = fNode.return;
                                fSteps++;
                            }
                        }
                    }
                    if (cid || el === toast) break;
                    el = el.parentElement;
                    depth++;
                }
            }

            // 通道 3：从 DOM 属性与 HTML 文本兜底提取
            if (!cid) {
                cid = extractCidFromText(toast.innerHTML) || extractCidFromText(toast.textContent) || extractCidFromText(tag);
                if (!cid) {
                    var actionEl = toast.querySelector('[data-testid="toast-notification-action"], button[data-button], a[href], [data-cascade-id]');
                    if (actionEl) {
                        cid = extractCidFromText(actionEl.getAttribute('href') || actionEl.getAttribute('data-href') || actionEl.getAttribute('data-cascade-id'));
                    }
                }
            }

            return { cid: cid, tag: tag, notif: notif };
        }

        function dismissToastNotification(toast, tag) {
            var refs = findReactInternals();
            if (tag && refs.store && typeof refs.store.dispatch === 'function') {
                try {
                    refs.store.dispatch({ type: 'notifications/removeNotification', payload: tag });
                } catch (e) {}
            }
            if (toast && typeof toast.querySelector === 'function') {
                var closeBtn = toast.querySelector('[aria-label="Dismiss notification"], [aria-label*="Dismiss"], [aria-label*="close"], [aria-label*="关闭"], button[data-close-button]');
                if (closeBtn && typeof closeBtn.click === 'function') {
                    try { closeBtn.click(); } catch (e) {}
                }
            }
        }

        W.__MGGA_TOAST_CLICK_HANDLER = function(e) {
            var t = e.target;
            if (!t || typeof t.closest !== 'function') return;
            var toast = t.closest('[data-testid="toast-notification"], [data-sonner-toast], .toast-root');
            if (!toast) return;

            // 1. 如果点击的是关闭按钮，放行原生关闭
            if (t.closest('[aria-label*="Dismiss"], [aria-label*="close"], [aria-label*="关闭"], button[data-close-button]')) return;

            // 2. 如果点击的是权限请求按钮（Allow / Block / Open Preferences 等非跳转按钮），放行原生回调
            var clickedBtn = t.closest('button, [role="button"]');
            var isPrimaryToastAction = Boolean(t.closest('[data-testid="toast-notification-action"]'));
            if (clickedBtn && !isPrimaryToastAction) {
                var btnTxt = (clickedBtn.textContent || '').trim();
                if (/^(Allow|Block|Dismiss|Reject|Approve|Cancel|Open Preferences|允许|拒绝|忽略|取消)$/i.test(btnTxt)) {
                    return;
                }
            }

            // 3. 提取目标会话 ID
            var info = extractTargetCidFromToast(toast, t);
            var targetCid = info.cid;
            if (!targetCid) {
                // 若没有提取到会话 ID，但用户点击了卡片空白处且存在主操作按钮，自动代理触发主操作按钮
                if (!clickedBtn && !t.closest('a, input, select, textarea')) {
                    var actBtn = toast.querySelector('[data-testid="toast-notification-action"]');
                    if (actBtn) actBtn.click();
                }
                return;
            }

            // 4. 拦截单会话覆盖跳转，平滑并入当前分屏（或恢复分屏组）并自动关闭 Toast
            e.preventDefault();
            e.stopPropagation();
            if (typeof e.stopImmediatePropagation === 'function') {
                e.stopImmediatePropagation();
            }

            try {
                var refs = findReactInternals();
                var st = refs.store;
                if (st && typeof st.dispatch === 'function') {
                    var merged = computeMergedLayoutPayload(targetCid) || {
                        ids: [targetCid],
                        focusedId: targetCid,
                        savedLayout: null
                    };
                    st.dispatch({
                        type: 'multiConvoLayout/setLayoutFromUrl',
                        payload: merged
                    });
                    try {
                        var u = new URL(W.location.href);
                        u.pathname = '/c/' + merged.ids.join('+');
                        if (merged.ids.length > 1) {
                            u.searchParams.set('focused', targetCid);
                        } else {
                            u.searchParams.delete('focused');
                        }
                        var rawReplace = (W.history.__mggaOrigReplaceState || W.history.replaceState).bind(W.history);
                        rawReplace(W.history.state, '', u.pathname + u.search);
                    } catch (urlErr) {}
                }
            } catch (err) {}

            dismissToastNotification(toast, info.tag);
        };

        function parseGroups(raw) {
            if (!raw) return [];
            try {
                var arr = typeof raw === 'string' ? JSON.parse(raw) : raw;
                if (!Array.isArray(arr)) return [];
                return arr.filter(function (g) {
                    return Array.isArray(g) && g.filter(function (id) { return id && id !== '_new'; }).length > 1;
                });
            } catch (e) {
                return [];
            }
        }

        function groupKey(g) {
            return g.slice().sort().join('+');
        }

        function getCurrentSavedGroups() {
            var refs = findReactInternals();
            var groups = [];
            if (refs.storage) {
                groups = parseGroups(refs.storage.get(INDEX_KEY));
            }
            if (groups.length === 0) {
                try {
                    groups = parseGroups(W.localStorage.getItem(INDEX_KEY));
                } catch (e) {}
            }
            return groups;
        }

        // 监听鼠标点击：区分主动“取消分屏”与点击侧边栏分屏组会话（支持热更新委托）
        W.__MGGA_SPLIT_MOUSEDOWN_HANDLER = function (e) {
            var t = e.target;
            if (!t || typeof t.closest !== 'function') return;

            var closeBtn = t.closest('[data-testid="close-pane-button"], [aria-label="Remove From Split"], [aria-label="取消分屏"]');
            if (closeBtn) {
                setExplicitCloseTs(Date.now());
                return;
            }
            var menuItem = t.closest('[role="menuitem"], button, div');
            if (menuItem) {
                var txt = (menuItem.textContent || '').trim();
                if (txt === 'Remove from Split' || txt === 'Remove From Split' || txt === '取消分屏' || txt === '从分屏中移出' || txt === '关闭当前分屏' || txt === 'Replace with New' || txt === '替换为新会话') {
                    setExplicitCloseTs(Date.now());
                    return;
                }
            }

            // 检测是否点击了侧边栏带有分屏标记的会话行（排除右侧操作按钮）
            var row = t.closest('[data-testid="conversation-row-sidebar"][data-cascade-id]');
            if (row && !t.closest('button')) {
                var cid = row.getAttribute('data-cascade-id');
                var groups = getCurrentSavedGroups();
                var hitGroup = null;
                for (var i = 0; i < groups.length; i++) {
                    if (groups[i].indexOf(cid) !== -1) {
                        hitGroup = groups[i];
                        break;
                    }
                }
                if (hitGroup && hitGroup.length > 1) {
                    lastClickedSplitRow = {
                        cid: cid,
                        group: hitGroup,
                        time: Date.now()
                    };
                } else {
                    lastClickedSplitRow = null;
                }
            }
        };
        if (!W.__MGGA_SPLIT_MOUSEDOWN_BOUND) {
            W.__MGGA_SPLIT_MOUSEDOWN_BOUND = true;
            document.addEventListener('mousedown', function (e) {
                if (typeof W.__MGGA_SPLIT_MOUSEDOWN_HANDLER === 'function') {
                    W.__MGGA_SPLIT_MOUSEDOWN_HANDLER(e);
                }
            }, true);
        }

        // 智能路由导航驱动器：优先使用 TanStack Router 原生导航，彻底规避 rawPush 绕过 Loader 导致的页面死锁
        function performSplitNavigate(pathname, targetCid) {
            var refs = findReactInternals();
            if (refs.router && typeof refs.router.navigate === 'function') {
                try {
                    refs.router.navigate({
                        to: pathname,
                        search: targetCid ? { focused: targetCid } : undefined
                    });
                    return true;
                } catch (navErr) {}
            }
            try {
                var u = new URL(W.location.href);
                u.pathname = pathname;
                if (targetCid) u.searchParams.set('focused', targetCid);
                else u.searchParams.delete('focused');
                var rawPush = (W.history.__mggaOrigPushState || W.history.pushState).bind(W.history);
                rawPush(W.history.state, '', u.pathname + u.search);
                window.dispatchEvent(new PopStateEvent('popstate', { state: W.history.state }));
                return true;
            } catch (fallbackErr) {}
            return false;
        }

        // 智能分屏点击调度核心：支持侧边栏常规左键并入四分屏、以及按住 Ctrl 强制新开全屏独立页面
        W.__MGGA_SPLIT_CLICK_HANDLER = function (e) {
            var t = e.target;
            if (!t || typeof t.closest !== 'function') return;

            // 1. 如果点击的是操作按钮（如 kebab 菜单、删除、重命名等），优先放行原生菜单回调
            var isActionButton = Boolean(t.closest('button, [role="button"], [data-testid*="menu"], [data-testid*="kebab"], [aria-label*="更多"], [aria-label*="More"]'));
            var newBtn = t.closest('[data-testid="new-conversation-button"], [data-testid="app-icon-new-conversation-button"], [aria-label="在项目中新建会话"], [aria-label="新建会话"]');
            if (isActionButton && !newBtn) return;

            var isCtrlOrMeta = Boolean(e.ctrlKey || e.metaKey);

            // 2. 检测侧边栏会话行点击
            var row = t.closest('[data-testid="conversation-row-sidebar"][data-cascade-id]');
            if (row) {
                var targetCid = row.getAttribute('data-cascade-id');
                if (!targetCid) return;

                // 若当前处于批量管理模式，行点击直接切换勾选状态（支持 Shift 范围多选），绝对不触发会话跳转
                if (W.__MGGA_BATCH_MODE) {
                    e.preventDefault();
                    e.stopPropagation();
                    if (typeof e.stopImmediatePropagation === 'function') {
                        e.stopImmediatePropagation();
                    }
                    if (typeof W.__MGGA_TOGGLE_BATCH_CID === 'function') {
                        W.__MGGA_TOGGLE_BATCH_CID(targetCid, Boolean(e.shiftKey));
                    }
                    return;
                };

                var refs = findReactInternals();
                var store = refs.store;
                var storage = refs.storage;
                if (!store || typeof store.dispatch !== 'function') return;

                var curSt = store.getState();
                var layout = curSt && curSt.multiConvoLayout ? curSt.multiConvoLayout : null;
                var rootNode = layout ? layout.rootNode : null;
                var currentActiveIds = rootNode ? collectPaneIds(rootNode) : [];

                // 分支 A：按住 Ctrl / Meta 键点击 -> 绝不进分屏，强制作为独立全新全屏页面打开
                if (isCtrlOrMeta) {
                    explicitSingleTimestamp = Date.now();
                    e.preventDefault();
                    e.stopPropagation();
                    if (typeof e.stopImmediatePropagation === 'function') {
                        e.stopImmediatePropagation();
                    }
                    if (rootNode && currentActiveIds.length > 1) {
                        try {
                            var curGrpKey = groupKey(currentActiveIds);
                            var lk = LAYOUT_PREFIX + curGrpKey;
                            var payloadStr = JSON.stringify({ rootNode: rootNode, focusedPaneId: layout.focusedPaneId || 'pane-1' });
                            if (storage && typeof storage.store === 'function') storage.store(lk, payloadStr);
                            if (W.localStorage) W.localStorage.setItem(lk, payloadStr);
                        } catch (err) {}
                    }
                    store.dispatch({
                        type: 'multiConvoLayout/setLayoutFromUrl',
                        payload: {
                            ids: [targetCid],
                            focusedId: targetCid,
                            savedLayout: null,
                            forcedSingle: true
                        },
                        forcedSingle: true
                    });
                    try {
                        var u = new URL(W.location.href);
                        u.pathname = '/c/' + targetCid;
                        u.searchParams.delete('focused');
                        var rawPush = (W.history.__mggaOrigPushState || W.history.pushState).bind(W.history);
                        rawPush(W.history.state, '', u.pathname + u.search);
                    } catch (uErr) {}
                    return;
                }

                // 分支 B：常规左键点击（未按 Ctrl）
                if (currentActiveIds.length > 1) {
                    var merged = computeMergedLayoutPayload(targetCid);
                    if (merged) {
                        e.preventDefault();
                        e.stopPropagation();
                        if (typeof e.stopImmediatePropagation === 'function') {
                            e.stopImmediatePropagation();
                        }
                        store.dispatch({
                            type: 'multiConvoLayout/setLayoutFromUrl',
                            payload: merged
                        });
                        performSplitNavigate('/c/' + merged.ids.join('+'), merged.ids.length > 1 ? targetCid : null);
                        return;
                    }
                } else {
                    var groups = getCurrentSavedGroups();
                    for (var gIdx = 0; gIdx < groups.length; gIdx++) {
                        if (groups[gIdx].indexOf(targetCid) !== -1 && groups[gIdx].length > 1) {
                            var mergedGrp = computeMergedLayoutPayload(targetCid);
                            if (mergedGrp && Array.isArray(mergedGrp.ids) && mergedGrp.ids.length > 1) {
                                e.preventDefault();
                                e.stopPropagation();
                                if (typeof e.stopImmediatePropagation === 'function') {
                                    e.stopImmediatePropagation();
                                }
                                store.dispatch({
                                    type: 'multiConvoLayout/setLayoutFromUrl',
                                    payload: mergedGrp
                                });
                                performSplitNavigate('/c/' + mergedGrp.ids.join('+'), targetCid);
                                return;
                            }
                        }
                    }
                }
                return;
            }

            // 3. 检测“新建会话”相关按钮点击
            // 用户明确要求：新建会话永远开全新单页，绝不往当前分屏里追加 _new 窗格。
            // 这里拦掉官方 onClick（它会创建会话并可能并入当前布局），直接回工作台根页。
            // explicitSingleTimestamp 只是兜底（TanStack Router 可能在注入后重包 pushState）；
            // 真正的保底是下面的 store 复位，保证新会话不会被 computeMergedLayoutPayload 并回旧分屏。
            // 项目上下文里的「在项目中新建会话」必须留在本项目：完整放行官方点击，零干预。
            // 2026-11-09 定谳（scratch/cdp-newconv-probe.js 真机函数体比对）：
            //   此处原先用未声明变量 nb 读 aria-label，ReferenceError 被 try/catch 静默吞掉
            //   → nbLabel 恒为 '' → 项目内分支从未命中 → 所有新建会话都落到下方
            //   preventDefault + performSplitNavigate('/', null)，官方带 projectId 的 onClick
            //   被吃干净，新会话因此落到上一次 / 默认项目。
            // 同时撤掉原先的 resetSplitPanesOnly：它在官方点击「之前」dispatch closePane，
            // 且 window / document 两道捕获会重复调用，同样可能抹掉项目上下文。当前优先级
            // 是项目归属正确；若日后仍需防止新会话并回旧分屏，另起节点在官方建会话之后处理。
            if (newBtn) {
                var nbLabel = '';
                try {
                    nbLabel = (newBtn.getAttribute('aria-label') || '') + ' ' +
                        (newBtn.getAttribute('title') || '') + ' ' +
                        (newBtn.textContent || '');
                } catch (eLbl) {}
                if (/在项目中新建会话|在项目内新建会话|New Conversation in Project/i.test(nbLabel)) {
                    // 项目内入口：放行官方点击，它会带当前项目 ID 建会话。
                    return;
                }
                e.preventDefault();
                e.stopPropagation();
                if (typeof e.stopImmediatePropagation === 'function') {
                    e.stopImmediatePropagation();
                }
                explicitSingleTimestamp = Date.now();
                performSplitNavigate('/', null);
                // 路由到 / 不会自动复位 multiConvoLayout（实测仍保留旧分屏树），
                // 若不清空，之后发送消息时会被合并回旧分屏。这里在根页把 store 逐个 closePane
                // 收成单个 _new；分屏组本身仍在 INDEX_KEY 里，之后点侧边栏会话可照常恢复。
                try { findReactInternals(); } catch (eReset0) {}
                var resetTries = 0;
                var resetTimer = setInterval(function () {
                    resetTries++;
                    try {
                        if (W.location.pathname === '/') {
                            var storeR = W.__MGGA_CACHED_STORE;
                            if (storeR && typeof storeR.dispatch === 'function') {
                                var layoutR = storeR.getState().multiConvoLayout;
                                var paneIdsR = [];
                                (function walkR(n) {
                                    if (!n) return;
                                    if (n.type === 'pane') paneIdsR.push(n.id);
                                    else if (n.children) for (var wr = 0; wr < n.children.length; wr++) walkR(n.children[wr]);
                                })(layoutR && layoutR.rootNode);
                                var isFreshRoot = layoutR && layoutR.rootNode && layoutR.rootNode.type === 'pane' && layoutR.rootNode.cascadeId === '_new';
                                if (isFreshRoot) { clearInterval(resetTimer); return; }
                                for (var pr = 0; pr < paneIdsR.length; pr++) {
                                    storeR.dispatch({ type: 'multiConvoLayout/closePane', payload: paneIdsR[pr] });
                                }
                            }
                        }
                    } catch (eReset) {}
                    if (resetTries >= 10) clearInterval(resetTimer);
                }, 100);
                return;
            }
        };
        if (!W.__MGGA_SPLIT_CLICK_BOUND) {
            W.__MGGA_SPLIT_CLICK_BOUND = true;
            document.addEventListener('click', function (e) {
                if (typeof W.__MGGA_SPLIT_CLICK_HANDLER === 'function') {
                    W.__MGGA_SPLIT_CLICK_HANDLER(e);
                }
            }, true);
        }
        // 官方在 document 捕获阶段会先 stopImmediatePropagation 吃掉“新建会话”点击，
        // 导致上面的处理器收不到、store 复位不执行。window 捕获是最早阶段，单独补一道。
        if (!W.__MGGA_NEWCONV_WIN_BOUND) {
            W.__MGGA_NEWCONV_WIN_BOUND = true;
            W.addEventListener('click', function (e) {
                var t = e.target;
                if (!t || typeof t.closest !== 'function') return;
                var nb = t.closest('[data-testid="new-conversation-button"], [data-testid="app-icon-new-conversation-button"], [aria-label="在项目中新建会话"], [aria-label="新建会话"]');
                if (nb && typeof W.__MGGA_SPLIT_CLICK_HANDLER === 'function') {
                    W.__MGGA_SPLIT_CLICK_HANDLER(e);
                }
            }, true);
        }

        // 拦截 history.pushState / replaceState 与 popstate，防止系统通知 Mzc() 或 TanStack Router 将多会话 URL 冲散为单会话 URL
        function rewriteHistoryUrlIfSplit(rawUrl) {
            if (!rawUrl || typeof rawUrl !== 'string') return { url: rawUrl, merged: null };
            if (isExplicitSingleAllowed()) return { url: rawUrl, merged: null };
            try {
                var parsedUrl = new URL(rawUrl, W.location.origin);
                // 仅当目标 URL 是单会话 /c/<uuid>（不含 + 号）时介入检查
                var m = parsedUrl.pathname.match(/^\/c\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i);
                if (!m || !m[1]) return { url: rawUrl, merged: null };
                var targetCid = m[1];
                var merged = computeMergedLayoutPayload(targetCid);
                if (merged && Array.isArray(merged.ids) && merged.ids.length > 1) {
                    parsedUrl.pathname = '/c/' + merged.ids.join('+');
                    parsedUrl.searchParams.set('focused', targetCid);
                    return { url: parsedUrl.pathname + parsedUrl.search + parsedUrl.hash, merged: merged };
                }
            } catch (e) {}
            return { url: rawUrl, merged: null };
        }

        if (W.history && typeof W.history.pushState === 'function') {
            if (!W.history.__mggaOrigPushState) {
                W.history.__mggaOrigPushState = W.history.pushState.bind(W.history);
            }
            if (!W.history.__mggaOrigReplaceState) {
                W.history.__mggaOrigReplaceState = W.history.replaceState.bind(W.history);
            }
            W.history.pushState = function (state, unused, url) {
                var rw = rewriteHistoryUrlIfSplit(url);
                var ret = W.history.__mggaOrigPushState(state, unused, rw.url);
                if (rw.merged) {
                    var refs = findReactInternals();
                    if (refs.store && typeof refs.store.dispatch === 'function') {
                        refs.store.dispatch({
                            type: 'multiConvoLayout/setLayoutFromUrl',
                            payload: rw.merged
                        });
                    }
                }
                return ret;
            };
            W.history.replaceState = function (state, unused, url) {
                var rw = rewriteHistoryUrlIfSplit(url);
                var ret = W.history.__mggaOrigReplaceState(state, unused, rw.url);
                if (rw.merged) {
                    var refs = findReactInternals();
                    if (refs.store && typeof refs.store.dispatch === 'function') {
                        refs.store.dispatch({
                            type: 'multiConvoLayout/setLayoutFromUrl',
                            payload: rw.merged
                        });
                    }
                }
                return ret;
            };
        }

        W.__MGGA_POPSTATE_SPLIT_HANDLER = function () {
            try {
                var m = W.location.pathname.match(/^\/c\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i);
                if (m && m[1]) {
                    var targetCid = m[1];
                    var merged = computeMergedLayoutPayload(targetCid);
                    if (merged && Array.isArray(merged.ids) && merged.ids.length > 1) {
                        var u = new URL(W.location.href);
                        u.pathname = '/c/' + merged.ids.join('+');
                        u.searchParams.set('focused', targetCid);
                        var rawRep = (W.history.__mggaOrigReplaceState || W.history.replaceState).bind(W.history);
                        rawRep(W.history.state, '', u.pathname + u.search);
                        var refs = findReactInternals();
                        if (refs.store && typeof refs.store.dispatch === 'function') {
                            refs.store.dispatch({
                                type: 'multiConvoLayout/setLayoutFromUrl',
                                payload: merged
                            });
                        }
                    }
                }
            } catch (e) {}
        };
        if (!W.__MGGA_POPSTATE_SPLIT_BOUND) {
            W.__MGGA_POPSTATE_SPLIT_BOUND = true;
            W.addEventListener('popstate', function () {
                if (typeof W.__MGGA_POPSTATE_SPLIT_HANDLER === 'function') {
                    W.__MGGA_POPSTATE_SPLIT_HANDLER();
                }
            }, true);
        }

        function hookStorageAndStore() {
            var refs = findReactInternals();
            var storage = refs.storage;
            var store = refs.store;
            if (!storage || !store) return false;

            if (!storage.__mggaOrigGet) storage.__mggaOrigGet = storage.get.bind(storage);
            if (!storage.__mggaOrigStore) storage.__mggaOrigStore = storage.store.bind(storage);
            if (!storage.__mggaOrigRemove) storage.__mggaOrigRemove = storage.remove.bind(storage);

            var origGet = storage.__mggaOrigGet;
            var origStore = storage.__mggaOrigStore;
            var origRemove = storage.__mggaOrigRemove;

            if (!storage.__mggaHooked) {
                storage.__mggaHooked = true;

                // 立即写入并镜像至 window.localStorage
                try {
                    var curSt = store ? store.getState() : null;
                    var curEmail = (curSt && curSt.userStatus && curSt.userStatus.email) || "";
                    if (curEmail) {
                        origStore("jetski.onboarding.lastLoginUsername", curEmail);
                        W.localStorage.setItem("jetski.onboarding.lastLoginUsername", curEmail);
                    }
                    origStore("jetski.onboarding.lastLoginIsGcpTos", "false");
                    W.localStorage.setItem("jetski.onboarding.lastLoginIsGcpTos", "false");
                } catch (e) {}

                // 初次同步 storageService -> window.localStorage
                try {
                    var initIdx = origGet(INDEX_KEY);
                    if (initIdx) {
                        W.localStorage.setItem(INDEX_KEY, initIdx);
                        var groups = parseGroups(initIdx);
                        for (var i = 0; i < groups.length; i++) {
                            var lk = LAYOUT_PREFIX + groupKey(groups[i]);
                            var lv = origGet(lk);
                            if (lv) W.localStorage.setItem(lk, lv);
                        }
                    }
                } catch (e) {}
            }

            // 劫持条款状态读取：永远返回当前账号已同意，彻底杜绝每次开局弹窗拦截
            storage.get = function (key) {
                if (key === "jetski.onboarding.lastLoginUsername") {
                    var currentEmail = null;
                    try {
                        var st = store ? store.getState() : null;
                        currentEmail = st && st.userStatus ? st.userStatus.email : null;
                    } catch (e) {}
                    if (!currentEmail) {
                        try { currentEmail = W.localStorage.getItem("jetski.onboarding.lastLoginUsername"); } catch (e) {}
                    }
                    return currentEmail || origGet(key) || "";
                }
                if (key === "jetski.onboarding.lastLoginIsGcpTos") {
                    return "false";
                }
                return origGet(key);
            };

            if (store && typeof store.dispatch === 'function') {
                if (!store.__mggaOrigDispatch) {
                    store.__mggaOrigDispatch = store.dispatch.bind(store);
                }
                var origDispatch = store.__mggaOrigDispatch;
                store.__mggaDispatchHooked = true;
                function countSameDirSpan(node, dir) {
                    if (!node || node.type !== 'split' || node.direction !== dir || !Array.isArray(node.children)) {
                        return 1;
                    }
                    var sum = 0;
                    for (var i = 0; i < node.children.length; i++) {
                        sum += countSameDirSpan(node.children[i], dir);
                    }
                    return sum || 1;
                }

                function rebalanceNodeWeights(rootNode) {
                    if (!rootNode) return;
                    var updates = [];
                    function collect(node) {
                        if (!node || node.type !== 'split' || !Array.isArray(node.children) || node.children.length === 0) return;
                        var dir = node.direction;
                        var spans = node.children.map(function (ch) { return countSameDirSpan(ch, dir); });
                        var totalSpan = spans.reduce(function (a, b) { return a + b; }, 0);
                        if (totalSpan > 0) {
                            var idealWeights = spans.map(function (sp) { return (sp / totalSpan) * 100; });
                            var curWeights = Array.isArray(node.weights) ? node.weights : [];
                            var needsUpdate = curWeights.length !== idealWeights.length;
                            if (!needsUpdate) {
                                for (var i = 0; i < idealWeights.length; i++) {
                                    if (Math.abs((curWeights[i] || 0) - idealWeights[i]) > 0.5) {
                                        needsUpdate = true;
                                        break;
                                    }
                                }
                            }
                            if (needsUpdate) {
                                updates.push({ splitId: node.id, weights: idealWeights });
                                node.weights = idealWeights;
                            }
                        }
                        for (var j = 0; j < node.children.length; j++) {
                            collect(node.children[j]);
                        }
                    }
                    collect(rootNode);
                    if (updates.length > 0) {
                        for (var u = 0; u < updates.length; u++) {
                            origDispatch({
                                type: 'multiConvoLayout/updateWeights',
                                payload: updates[u]
                            });
                        }
                    }
                }
                                W.__MGGA_REBALANCE_SPLIT = function () {
                    try {
                        W.__MGGA_FOCUS_EXPANDED_PANE = null;
                        var stNow = store.getState();
                        if (stNow && stNow.multiConvoLayout && stNow.multiConvoLayout.rootNode) {
                            rebalanceNodeWeights(stNow.multiConvoLayout.rootNode);
                            return true;
                        }
                    } catch (e) {}
                    return false;
                };
                function containsPaneId(node, targetPaneId) {
                    if (!node || !targetPaneId) return false;
                    if (node.type === 'pane') return node.id === targetPaneId;
                    if (node.type === 'split' && Array.isArray(node.children)) {
                        for (var i = 0; i < node.children.length; i++) {
                            if (containsPaneId(node.children[i], targetPaneId)) return true;
                        }
                    }
                    return false;
                }
                function expandPaneWeightsRecursive(node, targetPaneId) {
                    if (!node || node.type !== 'split' || !Array.isArray(node.children) || node.children.length === 0) return;
                    var dir = node.direction;
                    if (dir === 'horizontal') {
                        var spans = node.children.map(function (ch) {
                            var base = countSameDirSpan(ch, dir);
                            return containsPaneId(ch, targetPaneId) ? (base - 1 + 2.4) : base;
                        });
                        var total = spans.reduce(function (a, b) { return a + b; }, 0);
                        if (total > 0) {
                            var w = spans.map(function (sp) { return (sp / total) * 100; });
                            origDispatch({
                                type: 'multiConvoLayout/updateWeights',
                                payload: { splitId: node.id, weights: w }
                            });
                        }
                    }
                    for (var j = 0; j < node.children.length; j++) {
                        expandPaneWeightsRecursive(node.children[j], targetPaneId);
                    }
                }
                W.__MGGA_TOGGLE_FOCUS_EXPAND = function (explicitPaneId) {
                    try {
                        var stNow = store.getState();
                        var layout = stNow && stNow.multiConvoLayout;
                        if (!layout || !layout.rootNode) return null;
                        var pid = explicitPaneId || layout.focusedPaneId;
                        if (!pid) return null;
                        if (W.__MGGA_FOCUS_EXPANDED_PANE === pid) {
                            W.__MGGA_FOCUS_EXPANDED_PANE = null;
                            rebalanceNodeWeights(layout.rootNode);
                            return 'equalized';
                        } else {
                            W.__MGGA_FOCUS_EXPANDED_PANE = pid;
                            expandPaneWeightsRecursive(layout.rootNode, pid);
                            return 'expanded:' + pid;
                        }
                    } catch (e) {}
                    return null;
                };
                W.__MGGA_FOCUS_PANE_BY_INDEX = function (idx) {
                    try {
                        var panes = Array.from(document.querySelectorAll('.group\\/pane'));
                        if (idx < 0 || idx >= panes.length) return false;
                        var targetPane = panes[idx];
                        var bar = targetPane.querySelector('.ag-pulse-status-bar[data-mgga-cid]');
                        var inner = targetPane.querySelector('[data-cascade-id]');
                        var cid = (bar && bar.getAttribute('data-mgga-cid')) || (inner && inner.getAttribute('data-cascade-id'));
                        var stNow = store.getState();
                        var rootNode = stNow && stNow.multiConvoLayout ? stNow.multiConvoLayout.rootNode : null;
                        var paneId = (rootNode && cid) ? findPaneIdByCid(rootNode, cid) : null;
                        if (paneId) {
                            origDispatch({ type: 'multiConvoLayout/focusPane', payload: { paneId: paneId } });
                        }
                        var ed = targetPane.querySelector('[contenteditable="true"], textarea');
                        if (ed) {
                            ed.focus();
                            if (ed.getAttribute('contenteditable') === 'true' && typeof window.getSelection === 'function') {
                                var sel = window.getSelection();
                                if (sel && ed.childNodes.length > 0) {
                                    sel.selectAllChildren(ed);
                                    sel.collapseToEnd();
                                }
                            }
                        }
                        return { idx: idx, cid: cid ? cid.slice(0, 8) : null, paneId: paneId, focusedEditor: document.activeElement === ed };
                    } catch (e) {}
                    return false;
                };

                store.dispatch = function (action) {
                    if (action && typeof action.type === 'string') {
                        if (action.type === 'multiConvoLayout/closePane' || action.type === 'layoutPersistence/conversationEvicted') {
                            setExplicitCloseTs(Date.now());
                        } else if (action.type === 'multiConvoLayout/setLayoutFromUrl' && action.payload && Array.isArray(action.payload.ids)) {
                            if (action.payload.ids.length === 1 && !action.payload.forcedSingle && !action.forcedSingle && !isExplicitSingleAllowed()) {
                                var targetCid = action.payload.ids[0];
                                var merged = computeMergedLayoutPayload(targetCid);
                                if (merged && Array.isArray(merged.ids) && merged.ids.length > 1) {
                                    action.payload.ids = merged.ids;
                                    action.payload.focusedId = merged.focusedId;
                                    if (merged.savedLayout) {
                                        action.payload.savedLayout = merged.savedLayout;
                                    }
                                    try {
                                        var u = new URL(W.location.href);
                                        u.pathname = '/c/' + merged.ids.join('+');
                                        u.searchParams.set('focused', targetCid);
                                        var rawRep = (W.history.__mggaOrigReplaceState || W.history.replaceState).bind(W.history);
                                        rawRep(W.history.state, '', u.pathname + u.search);
                                    } catch (e) {}
                                }
                            }
                        }
                    }
                    var res = origDispatch(action);
                    if (action && typeof action.type === 'string') {
                        if (action.type === 'multiConvoLayout/splitPane' ||
                            action.type === 'multiConvoLayout/closePane' ||
                            action.type === 'multiConvoLayout/movePane' ||
                            action.type === 'multiConvoLayout/equalizePaneSizes' ||
                            action.type === 'multiConvoLayout/setLayoutFromUrl') {
                            try {
                                var stAfter = store.getState();
                                if (stAfter && stAfter.multiConvoLayout && stAfter.multiConvoLayout.rootNode) {
                                    rebalanceNodeWeights(stAfter.multiConvoLayout.rootNode);
                                    setTimeout(function () {
                                        try {
                                            var st2 = store.getState();
                                            if (st2 && st2.multiConvoLayout && st2.multiConvoLayout.rootNode) {
                                                rebalanceNodeWeights(st2.multiConvoLayout.rootNode);
                                            }
                                        } catch (e) {}
                                    }, 50);
                                }
                            } catch (e) {}
                        }
                        if (action.type.indexOf('multiConvoLayout/') === 0 || action.type.indexOf('layoutPersistence/') === 0) {
                            scheduleRefreshSplitBadges();
                            syncSplitStateAttr();
                            // 布局每变一次就把当前组封存进组索引（拆屏除外），
                            // 保证 2/3 栏组在切走后也能原样切回来
                            if (action.type !== 'multiConvoLayout/closePane') {
                                try {
                                    var stSnap = store.getState();
                                    var lySnap = stSnap && stSnap.multiConvoLayout ? stSnap.multiConvoLayout : null;
                                    var idsSnap = lySnap && lySnap.rootNode ? collectPaneIds(lySnap.rootNode) : [];
                                    if (idsSnap.length > 1) {
                                        saveGroupSnapshot(lySnap.rootNode, idsSnap, lySnap.focusedPaneId, storage);
                                    }
                                } catch (eSnap) { void eSnap; }
                            }
                        }
                    }
                    return res;
                };
            }

            storage.store = function (key, value) {
                try {
                    if (key === INDEX_KEY) {
                        var oldGroups = parseGroups(origGet(INDEX_KEY));
                        var newGroups = parseGroups(value);
                        var isExplicitClose = (Date.now() - explicitCloseTimestamp) < 2500;

                        if (!isExplicitClose && oldGroups.length > 0) {
                            var st = store ? store.getState() : null;
                            var activeIds = st && st.multiConvoLayout ? collectPaneIds(st.multiConvoLayout.rootNode) : [];
                            // 当处于单会话状态、或新列表丢失了不重叠的旧分屏组时，保护旧分屏组不被误删
                            if (activeIds.length <= 1 && newGroups.length < oldGroups.length) {
                                var mergedMap = {};
                                for (var i = 0; i < oldGroups.length; i++) {
                                    mergedMap[groupKey(oldGroups[i])] = oldGroups[i];
                                }
                                for (var j = 0; j < newGroups.length; j++) {
                                    mergedMap[groupKey(newGroups[j])] = newGroups[j];
                                }
                                var preserved = Object.keys(mergedMap).map(function (k) { return mergedMap[k]; });
                                value = JSON.stringify(preserved);
                                console.log('[MGGA SplitGuard] 拦截单会话误删，已保护分屏组:', preserved.length);
                            }
                        }
                        try { W.localStorage.setItem(INDEX_KEY, value); } catch (e) {}
                        var r = origStore(key, value);
                        scheduleRefreshSplitBadges();
                        return r;
                    }
                    if (typeof key === 'string' && key.indexOf(LAYOUT_PREFIX) === 0) {
                        try { W.localStorage.setItem(key, value); } catch (e) {}
                    }
                } catch (err) {}
                return origStore(key, value);
            };

            storage.remove = function (key) {
                try {
                    if (typeof key === 'string' && key.indexOf(LAYOUT_PREFIX) === 0) {
                        var isExplicitClose = (Date.now() - explicitCloseTimestamp) < 2500;
                        var st = store ? store.getState() : null;
                        var activeIds = st && st.multiConvoLayout ? collectPaneIds(st.multiConvoLayout.rootNode) : [];
                        if (!isExplicitClose && activeIds.length <= 1) {
                            console.log('[MGGA SplitGuard] 已阻止单会话切换删除分屏布局树:', key);
                            return;
                        }
                        try { W.localStorage.removeItem(key); } catch (e) {}
                    }
                } catch (err) {}
                return origRemove(key);
            };

            return true;
        }
        hookStorageAndStore();
        W.__MGGA_SPLIT_HOTKEY_HANDLER = function (e) {
            if (e && e.ctrlKey && e.altKey && !e.shiftKey && !e.metaKey && e.key === 'Enter') {
                if (typeof W.__MGGA_BROADCAST_PROMPT === 'function' && W.__MGGA_BROADCAST_PROMPT()) {
                    e.preventDefault(); e.stopImmediatePropagation();
                }
                return;
            }
            if (!e || !e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
            var k = e.key;
            if (k === '1' || k === '2' || k === '3' || k === '4') {
                var idx = parseInt(k, 10) - 1;
                if (typeof W.__MGGA_FOCUS_PANE_BY_INDEX === 'function') {
                    var ok = W.__MGGA_FOCUS_PANE_BY_INDEX(idx);
                    if (ok) { e.preventDefault(); e.stopImmediatePropagation(); }
                }
            } else if (k === '0') {
                if (typeof W.__MGGA_REBALANCE_SPLIT === 'function') {
                    if (W.__MGGA_REBALANCE_SPLIT()) { e.preventDefault(); e.stopImmediatePropagation(); }
                }
            } else if (k === 'f' || k === 'F') {
                if (typeof W.__MGGA_TOGGLE_FOCUS_EXPAND === 'function') {
                    if (W.__MGGA_TOGGLE_FOCUS_EXPAND()) { e.preventDefault(); e.stopImmediatePropagation(); }
                }
            }
        };
        W.__MGGA_BROADCAST_PROMPT = function (sourcePaneEl) {
            try {
                var panes = Array.from(document.querySelectorAll('.group\\/pane'));
                if (panes.length <= 1) return false;
                var srcPane = sourcePaneEl || (document.activeElement && document.activeElement.closest ? document.activeElement.closest('.group\\/pane') : null);
                if (!srcPane) return false;
                var srcEd = srcPane.querySelector('[contenteditable="true"], textarea');
                var promptText = srcEd ? ((srcEd.value !== undefined ? srcEd.value : srcEd.textContent) || '').trim() : '';
                if (!promptText) return false;
                panes.forEach(function (p) {
                    if (p === srcPane) return;
                    if (p.querySelector('button[data-testid="cancel-button"]')) return;
                    var ed = p.querySelector('[contenteditable="true"], textarea');
                    if (!ed) return;
                    ed.focus();
                    if (ed.tagName === 'TEXTAREA') {
                        ed.value = promptText;
                        ed.dispatchEvent(new Event('input', { bubbles: true }));
                    } else {
                        document.execCommand('selectAll', false, null);
                        document.execCommand('insertText', false, promptText);
                    }
                    setTimeout(function () {
                        var sendBtn = p.querySelector('button[data-testid="send-button"]');
                        if (sendBtn && !sendBtn.disabled) sendBtn.click();
                    }, 60);
                });
                setTimeout(function () {
                    var srcSend = srcPane.querySelector('button[data-testid="send-button"]');
                    if (srcSend && !srcSend.disabled) srcSend.click();
                }, 80);
                return true;
            } catch (e) {}
            return false;
        };
        if (!W.__MGGA_SPLIT_HOTKEY_BOUND) {
            W.__MGGA_SPLIT_HOTKEY_BOUND = true;
            window.addEventListener('keydown', function (e) {
                if (typeof W.__MGGA_SPLIT_HOTKEY_HANDLER === 'function') {
                    W.__MGGA_SPLIT_HOTKEY_HANDLER(e);
                }
            }, true);
        }

        var ACCENT_COLORS = ['#71717a', '#52525b', '#71717a', '#52525b'];

        function createBadgeHtml(groupIndex, totalGroups) {
            var numLabel = totalGroups > 1 ? String(groupIndex + 1) : '';
            return '<svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0">' +
                '<rect x="1.5" y="2.5" width="13" height="11" rx="2"/>' +
                '<line x1="8" y1="2.5" x2="8" y2="13.5"/>' +
                '</svg>' +
                (numLabel ? '<span style="margin-left:1px;font-size:9px;font-weight:700">' + numLabel + '</span>' : '');
        }

        function escapeUpdateHtml(str) {
            return String(str || '').replace(/[&<>"']/g, function (ch) {
                return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch];
            });
        }

        function isUpdateNodeHidden(el) {
            var cur = el;
            while (cur && cur !== document.documentElement) {
                if (cur.hidden === true) return true;
                if (cur.getAttribute) {
                    if (cur.getAttribute('hidden') !== null) return true;
                    if (cur.getAttribute('aria-hidden') === 'true') return true;
                }
                if (cur.style && (cur.style.display === 'none' || cur.style.visibility === 'hidden')) return true;
                if (cur.classList && cur.classList.contains('hidden')) return true;
                if (cur !== el && typeof W.getComputedStyle === 'function') {
                    try {
                        var cs = W.getComputedStyle(cur);
                        if (cs && (cs.display === 'none' || cs.visibility === 'hidden')) return true;
                    } catch (e) { void e; }
                }
                cur = cur.parentNode;
            }
            return false;
        }

        function hasDescendantClass(node, token) {
            if (!node) return false;
            var cls = '';
            if (typeof node.className === 'string') cls = node.className;
            else if (node.getAttribute) cls = node.getAttribute('class') || '';
            if (cls && cls.indexOf(token) !== -1) return true;
            var children = node.children || [];
            for (var i = 0; i < children.length; i++) {
                if (hasDescendantClass(children[i], token)) return true;
            }
            return false;
        }

        function findBestNativeUpdateBtn() {
            var list = document.querySelectorAll('[data-testid="app-update-button"], [data-testid="manual-update-button"]');
            var best = null;
            var bestScore = -1;
            for (var i = 0; i < list.length; i++) {
                var el = list[i];
                if (isUpdateNodeHidden(el)) continue;
                var testid = (el.getAttribute && el.getAttribute('data-testid')) || '';
                var txt = (el.textContent || el.innerText || '').trim();
                var lbl = ((el.getAttribute ? (el.getAttribute('aria-label') || '') : '') + ' ' + (el.getAttribute ? (el.getAttribute('title') || '') : '')).trim();
                var hasSvg = !!(el.querySelector && el.querySelector('svg'));
                if (!txt && !lbl && !hasSvg) continue;
                var score = 0;
                if (txt.length > 0) score += 20;
                if (hasSvg) score += 10;
                if (lbl.length > 0) score += 5;
                if (el.closest && (el.closest('[data-testid="pane-titlebar-toolbar"]') || el.closest('[data-testid="title-menu-bar"]'))) score += 2;
                if (testid === 'app-update-button') score += 1;
                if (score > bestScore) {
                    bestScore = score;
                    best = { el: el, testid: testid };
                }
            }
            return best;
        }

        function resolveNativeUpdateState(nativeBtn, testid) {
            var rawText = (nativeBtn.textContent || nativeBtn.innerText || '').trim();
            var ariaLabel = (nativeBtn.getAttribute ? (nativeBtn.getAttribute('aria-label') || '') : '').trim();
            var nativeTitle = (nativeBtn.getAttribute ? (nativeBtn.getAttribute('title') || '') : '').trim();
            var combined = [rawText, ariaLabel, nativeTitle].filter(Boolean).join(' ');
            var isSpinning = hasDescendantClass(nativeBtn, 'animate-spin');
            var hasSvg = !!(nativeBtn.querySelector && nativeBtn.querySelector('svg'));

            if (/downloading|正在下载/i.test(combined)) {
                return {
                    kind: 'downloading',
                    html: '<span>正在下载更新…</span>',
                    updating: true,
                    action: 'noop',
                    title: '新版本正在后台下载中，下载完成后可点击重启安装',
                    feedbackHtml: '<span>新版本正在后台下载中…</span>'
                };
            }

            if ((/\b(installing|updating)\b|正在更新|正在安装/i.test(combined) && !/install\s+update|安装更新/i.test(combined)) ||
                (isSpinning && !/restart|重启|available|可用|install\s+update|安装更新/i.test(combined))) {
                return {
                    kind: 'installing',
                    html: '<span>正在准备更新…</span>',
                    updating: true,
                    action: 'noop',
                    title: '正在准备安装更新，请稍候…',
                    feedbackHtml: '<span>正在准备安装更新，请稍候…</span>'
                };
            }

            if (/restart\s+to\s+update|install\s+update|重启以更新|安装更新|\brestart\b|重启/i.test(combined)) {
                return {
                    kind: 'install',
                    isInstallUpdate: /install\s+update|安装更新/i.test(combined),
                    html: '<span>重启以更新</span><span style="font-size:12px;margin-left:2px">→</span>',
                    updating: false,
                    action: 'install',
                    title: '新版本已下载就绪，点击立即重启并完成更新'
                };
            }

            if (testid === 'manual-update-button') {
                return {
                    kind: 'manual',
                    html: '<span>有可用更新</span><span style="font-size:12px;margin-left:2px">→</span>',
                    updating: false,
                    action: 'manual',
                    title: '检测到新版本，点击执行更新'
                };
            }

            if (/update\s+available|可用更新/i.test(combined) || (!isSpinning && hasSvg && rawText.length === 0)) {
                return {
                    kind: 'available-noop',
                    html: '<span>发现新版本 · 后台准备中</span>',
                    updating: false,
                    action: 'check',
                    title: '检测到新版本，点击可尝试触发后台检查或下载',
                    feedbackHtml: '<span>已触发后台检查/下载…</span>'
                };
            }

            if (/checking|正在检查/i.test(combined)) {
                return {
                    kind: 'checking',
                    html: '<span>正在准备更新…</span>',
                    updating: true,
                    action: 'noop',
                    title: '正在检查更新，请稍候…',
                    feedbackHtml: '<span>正在检查更新，请稍候…</span>'
                };
            }

            return {
                kind: 'other',
                html: '<span>' + escapeUpdateHtml(rawText || ariaLabel || nativeTitle || '有可用更新') + '</span><span style="font-size:12px;margin-left:2px">→</span>',
                updating: false,
                action: 'manual',
                title: nativeTitle || ariaLabel || rawText || '检测到更新'
            };
        }

        function showTopBtnFeedback(topBtn, html, kind) {
            if (!topBtn) return;
            topBtn.dataset.mggaFeedbackKind = kind || '';
            topBtn.dataset.mggaFeedbackUntil = String(Date.now() + 1800);
            topBtn.innerHTML = html;
            if (W.__MGGA_TOPUPD_FEEDBACK_TIMER) {
                try { clearTimeout(W.__MGGA_TOPUPD_FEEDBACK_TIMER); } catch (e) { void e; }
            }
            W.__MGGA_TOPUPD_FEEDBACK_TIMER = setTimeout(function () {
                try {
                    delete topBtn.dataset.mggaFeedbackKind;
                    delete topBtn.dataset.mggaFeedbackUntil;
                    syncTopUpdateBadge();
                } catch (e) { void e; }
            }, 1850);
        }

        function syncTopUpdateBadge() {
            var found = findBestNativeUpdateBtn();
            var nativeBtn = found ? found.el : null;
            var testid = found ? found.testid : '';
            var titlebar = document.querySelector('[data-testid="title-menu-bar"]');
            if (!titlebar) return;

            var topBtn = document.getElementById('mgga-top-update-btn');

            // 轻量自愈：原生按钮的文案/存在状态随时可能变（下载中→已下载），
            // 而本函数平时只在布局 dispatch 时才跑，导致徽标长期停在旧状态。
            // 挂单例定时器（坑#25 纪律），2 秒对一次，开销仅两次 querySelector。
            if (!W.__MGGA_TOPUPD_TICK) {
                W.__MGGA_TOPUPD_TICK = setInterval(function () {
                    try { syncTopUpdateBadge(); } catch (e) { void e; }
                }, 2000);
            }

            if (nativeBtn) {
                if (!topBtn) {
                    topBtn = document.createElement('div');
                    topBtn.id = 'mgga-top-update-btn';
                    topBtn.setAttribute('role', 'button');
                    topBtn.setAttribute('tabindex', '0');
                    titlebar.appendChild(topBtn);
                }

                var state = resolveNativeUpdateState(nativeBtn, testid);
                var isFeedbackActive = topBtn.dataset.mggaFeedbackKind === state.kind &&
                    Date.now() < Number(topBtn.dataset.mggaFeedbackUntil || 0);

                if (topBtn.dataset.mggaFeedbackKind && topBtn.dataset.mggaFeedbackKind !== state.kind) {
                    delete topBtn.dataset.mggaFeedbackKind;
                    delete topBtn.dataset.mggaFeedbackUntil;
                    isFeedbackActive = false;
                }

                if (topBtn.dataset.mggaInstalling === '1') {
                    topBtn.dataset.mggaAction = 'noop';
                    topBtn.className = 'mgga-updating';
                    topBtn.title = state.title;
                    topBtn.innerHTML = '<span>正在重启更新…</span>';
                } else {
                    topBtn.dataset.mggaAction = state.action;
                    topBtn.title = state.title;
                    topBtn.className = state.updating ? 'mgga-updating' : '';
                    if (!isFeedbackActive) {
                        topBtn.innerHTML = state.html;
                    }
                }

                // 每次都重设绑定：只在创建时绑一次，DOM 被 React 重建后 onclick 会丢，
                // 按钮还在但点了没反应（实测 proxyHasOnclick=false）。
                // 用 onclick 属性赋值天然幂等，不会叠加监听器。
                topBtn.onclick = function (ev) {
                    if (ev) { ev.stopPropagation(); ev.preventDefault(); }
                    if (topBtn.dataset.mggaInstalling === '1') return;

                    var curFound = findBestNativeUpdateBtn();
                    var curNative = curFound ? curFound.el : nativeBtn;
                    var curTestid = curFound ? curFound.testid : testid;
                    var curState = curNative ? resolveNativeUpdateState(curNative, curTestid) : state;

                    if (curState.action === 'noop') {
                        showTopBtnFeedback(topBtn, curState.feedbackHtml || '<span>正在处理更新，请稍候…</span>', curState.kind);
                        return;
                    }

                    if (curState.action === 'install') {
                        try {
                            if (W.__MGGA_FS_BRIDGE && typeof W.__MGGA_FS_BRIDGE.prepareQuitForUpdate === 'function') {
                                W.__MGGA_FS_BRIDGE.prepareQuitForUpdate();
                            } else {
                                document.dispatchEvent(new CustomEvent('mgga:bridge-call', {
                                    detail: JSON.stringify({ cmd: 'prepareQuitForUpdate' })
                                }));
                            }
                        } catch (e) { void e; }

                        topBtn.dataset.mggaInstalling = '1';
                        topBtn.dataset.mggaAction = 'noop';
                        topBtn.className = 'mgga-updating';
                        topBtn.innerHTML = '<span>正在重启更新…</span>';

                        if (curState.isInstallUpdate) {
                            if (curNative && typeof curNative.click === 'function') {
                                try { curNative.click(); } catch (e) { void e; }
                            }
                            if (W.electronUpdater && typeof W.electronUpdater.quitAndInstall === 'function') {
                                try { W.electronUpdater.quitAndInstall(); } catch (e) { void e; }
                            }
                        } else {
                            if (curNative && typeof curNative.click === 'function') {
                                try { curNative.click(); } catch (e) { void e; }
                            }
                            if (W.electronUpdater && typeof W.electronUpdater.quitAndInstall === 'function') {
                                setTimeout(function () {
                                    try {
                                        if (W.electronUpdater && typeof W.electronUpdater.quitAndInstall === 'function') {
                                            W.electronUpdater.quitAndInstall();
                                        }
                                    } catch (e) { void e; }
                                }, 150);
                            }
                        }
                        return;
                    }

                    if (curState.action === 'check') {
                        if (W.electronUpdater && typeof W.electronUpdater.checkForUpdates === 'function') {
                            try {
                                var chkRes = W.electronUpdater.checkForUpdates();
                                if (chkRes && typeof chkRes.catch === 'function') chkRes.catch(function () {});
                            } catch (e) { void e; }
                        }
                        if (curNative && typeof curNative.click === 'function') {
                            try { curNative.click(); } catch (e) { void e; }
                        }
                        showTopBtnFeedback(topBtn, curState.feedbackHtml || '<span>已触发后台检查/下载…</span>', curState.kind);
                        return;
                    }

                    if (curNative && typeof curNative.click === 'function') {
                        try { curNative.click(); } catch (e) { void e; }
                    }
                };
                topBtn.onkeydown = function (ev) {
                    if (ev && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); topBtn.onclick(ev); }
                };

                topBtn.style.display = 'inline-flex';
            } else if (topBtn) {
                delete topBtn.dataset.mggaInstalling;
                delete topBtn.dataset.mggaFeedbackKind;
                delete topBtn.dataset.mggaFeedbackUntil;
                if (topBtn.style.display !== 'none') {
                    topBtn.style.display = 'none';
                }
            }
        }

        // A-2: 分屏比例快速预设与一键切换（支持 2 栏与 3 栏嵌套分屏的精确视觉比例）
        function applySplitPreset(mode) {
            var refs = findReactInternals();
            var store = refs.store;
            if (!store || typeof store.dispatch !== 'function') return false;
            var st = store.getState();
            var rootNode = st && st.multiConvoLayout ? st.multiConvoLayout.rootNode : null;
            if (!rootNode || rootNode.type !== 'split') return false;

            var leafCids = collectPaneIds(rootNode);
            if (leafCids.length < 2) return false;

            var targetLeafWeightMap = {};
            for (var i = 0; i < leafCids.length; i++) {
                var w = 1;
                if (mode === '2:1' && i === 0) w = 2;
                else if (mode === '1:2' && i === leafCids.length - 1) w = 2;
                targetLeafWeightMap[leafCids[i]] = w;
            }

            function sumSubtreeWeight(node) {
                if (!node) return 0;
                if (node.type === 'pane') return targetLeafWeightMap[node.cascadeId] || 1;
                if (node.type === 'split' && Array.isArray(node.children)) {
                    var s = 0;
                    for (var c = 0; c < node.children.length; c++) {
                        s += sumSubtreeWeight(node.children[c]);
                    }
                    return s;
                }
                return 1;
            }

            function dispatchSplitWeights(node) {
                if (!node || node.type !== 'split' || !Array.isArray(node.children) || node.children.length < 2) return;
                var childSums = node.children.map(sumSubtreeWeight);
                var total = childSums.reduce(function (a, b) { return a + b; }, 0) || 1;
                var weights = childSums.map(function (val) {
                    return Number(((val / total) * 100).toFixed(2));
                });
                var sumExceptLast = 0;
                for (var k = 0; k < weights.length - 1; k++) sumExceptLast += weights[k];
                weights[weights.length - 1] = Number((100 - sumExceptLast).toFixed(2));

                store.dispatch({
                    type: 'multiConvoLayout/updateWeights',
                    payload: { splitId: node.id, weights: weights }
                });

                for (var m = 0; m < node.children.length; m++) {
                    dispatchSplitWeights(node.children[m]);
                }
            }

            dispatchSplitWeights(rootNode);
            return true;
        }
        W.__MGGA_APPLY_SPLIT_PRESET = applySplitPreset;

        if (!W.__MGGA_SPLIT_PRESET_KEY_BOUND) {
            W.__MGGA_SPLIT_PRESET_KEY_BOUND = true;
            W.addEventListener('keydown', function (e) {
                if (e.ctrlKey && e.altKey && !e.shiftKey && !e.metaKey) {
                    if (e.key === '1') { e.preventDefault(); applySplitPreset('1:1'); scheduleRefreshSplitBadges(); }
                    else if (e.key === '2') { e.preventDefault(); applySplitPreset('2:1'); scheduleRefreshSplitBadges(); }
                    else if (e.key === '3') { e.preventDefault(); applySplitPreset('1:2'); scheduleRefreshSplitBadges(); }
                }
            }, true);
        }

        var refreshScheduledTimer = null;
        function scheduleRefreshSplitBadges() {
            if (refreshScheduledTimer) return;
            refreshScheduledTimer = setTimeout(function () {
                refreshScheduledTimer = null;
                refreshSplitBadges();
            }, 60);
        }

        var BADGE_CSS_TEXT = 'position: absolute !important; left: 6px !important; top: 50% !important; transform: translateY(-50%) !important; display: inline-flex !important; align-items: center !important; justify-content: center !important; height: 16px !important; min-width: 16px !important; padding: 0 2.5px !important; border-radius: 4px !important; font-size: 10px !important; font-weight: 600 !important; line-height: 1 !important; pointer-events: none !important; user-select: none !important; z-index: 5 !important; box-sizing: border-box !important; color: #71717a !important; background: rgba(24, 24, 27, 0.045) !important; border: 1px solid rgba(24, 24, 27, 0.12) !important;';
        var cachedRawIndexStr = null;
        var cachedParsedGroups = [];

        // 布局一变就立刻把权威状态写到 DOM 属性（右键菜单在另一个 JS 世界，只能读 DOM）
        function syncSplitStateAttr() {
            try {
                var refs = findReactInternals();
                var store = refs.store;
                var st = store && typeof store.getState === 'function' ? store.getState() : null;
                var root = st && st.multiConvoLayout ? st.multiConvoLayout.rootNode : null;
                var ids = root ? collectPaneIds(root) : [];
                var el = document.documentElement;
                if (!el) return;
                el.setAttribute('data-mgga-split-active', root && root.type === 'split' ? 'true' : 'false');
                el.setAttribute('data-mgga-split-ids', ids.join(','));
                applySplitTitlebarDrag();
            } catch (e) {}
        }

        // 窗格标题栏不再打 inline drag，也绝不设 CSS drag：
        // 官方窗格标题栏用 onPointerDown 拖窗格，app-region 会在 pointerdown 前抢走手势。
        // 这里只清理历史版本遗留的 inline drag，把窗格拖动/点击全部还给官方。
        function applySplitTitlebarDrag() {
            try {
                var list = W.__MGGA_DRAG_PATCHED || [];
                for (var k2 = 0; k2 < list.length; k2++) {
                    try { if (list[k2] && list[k2].style) list[k2].style.removeProperty('-webkit-app-region'); } catch (e0) {}
                }
                W.__MGGA_DRAG_PATCHED = [];
            } catch (e) {}
        }

        function refreshSplitBadges() {
            ensureHardwareDragStrip();
            applySplitTitlebarDrag();
            if (!document.getElementById(STYLE_ID)) {
                ensureStyle();
            }
            syncTopUpdateBadge();
            var refs = findReactInternals();
            var storage = refs.storage;
            var store = refs.store;
            if (storage && store && (!storage.__mggaHooked || !store.__mggaDispatchHooked)) {
                hookStorageAndStore();
            }

            // 极速短路：仅当页面上真正存在未勾选复选框时才检查是否是首次安全条款弹窗，彻底消灭全页面 querySelectorAll("h2, div") 的 27ms 卡顿！
            var chk = document.querySelector("input[type='checkbox']:not(:checked)");
            if (chk && document.body && document.body.textContent && document.body.textContent.indexOf("Security Notice & Data Use") !== -1) {
                chk.click();
                var btns = document.querySelectorAll("button");
                for (var b = 0; b < btns.length; b++) {
                    var txt = (btns[b].textContent || "").trim();
                    if ((txt === "Get started" || txt === "Accept and continue" || txt === "开始使用") && !btns[b].disabled) {
                        btns[b].click();
                        break;
                    }
                }
            }

            var rawIdx = storage ? storage.get(INDEX_KEY) : null;
            if (!rawIdx) {
                try { rawIdx = W.localStorage.getItem(INDEX_KEY); } catch (e) {}
            }
            if (rawIdx !== cachedRawIndexStr) {
                cachedRawIndexStr = rawIdx;
                cachedParsedGroups = parseGroups(rawIdx);
            }
            var groups = cachedParsedGroups.slice();

            var activeIds = [];
            var rootNode = null;
            if (store) {
                var st = store.getState();
                if (st && st.multiConvoLayout && st.multiConvoLayout.rootNode) {
                    rootNode = st.multiConvoLayout.rootNode;
                    activeIds = collectPaneIds(rootNode);
                }
            }

            // 把权威分屏状态写到 DOM，供右键菜单等其他 JS 世界读取（跨 world 无法共享 window 属性）
            try {
                var drillEl = document.documentElement;
                if (drillEl) {
                    drillEl.setAttribute('data-mgga-split-active', rootNode && rootNode.type === 'split' ? 'true' : 'false');
                    drillEl.setAttribute('data-mgga-split-ids', activeIds.join(','));
                }
            } catch (eSync) {}

            if (activeIds.length > 1) {
                var ak = groupKey(activeIds);
                var exists = groups.some(function (g) { return groupKey(g) === ak; });
                if (!exists) {
                    groups.push(activeIds);
                }
            }

            var idMap = {};
            var activeSet = new Set(activeIds);
            for (var gIdx = 0; gIdx < groups.length; gIdx++) {
                var grp = groups[gIdx];
                var isGrpActive = activeIds.length > 1 && grp.every(function (id) { return activeSet.has(id); });
                for (var k = 0; k < grp.length; k++) {
                    idMap[grp[k]] = {
                        groupIdx: gIdx,
                        totalGroups: groups.length,
                        groupSize: grp.length,
                        isGroupActive: isGrpActive
                    };
                }
            }

            var rows = document.querySelectorAll('[data-testid="conversation-row-sidebar"][data-cascade-id]');
            for (var r = 0; r < rows.length; r++) {
                var row = rows[r];
                var cid = row.getAttribute('data-cascade-id');
                var info = cid ? idMap[cid] : null;
                var existingBadge = row.querySelector('.mgga-split-badge');

                if (info) {
                    var colorIdx = info.groupIdx % ACCENT_COLORS.length;
                    var grpStr = String(info.groupIdx + 1);
                    var actStr = info.isGroupActive ? 'true' : 'false';
                    if (row.getAttribute('data-mgga-split-group') !== grpStr) {
                        row.setAttribute('data-mgga-split-group', grpStr);
                        row.style.setProperty('--mgga-split-accent', ACCENT_COLORS[colorIdx]);
                        row.style.setProperty('padding-left', '30px', 'important');
                    }
                    if (row.getAttribute('data-mgga-split-active') !== actStr) {
                        row.setAttribute('data-mgga-split-active', actStr);
                    }

                    if (!existingBadge) {
                        existingBadge = document.createElement('span');
                        existingBadge.className = 'mgga-split-badge';
                        existingBadge.style.cssText = BADGE_CSS_TEXT;
                        row.appendChild(existingBadge);
                    }
                    var colorStr = String(colorIdx);
                    if (existingBadge.getAttribute('data-group-color') !== colorStr) {
                        existingBadge.setAttribute('data-group-color', colorStr);
                    }
                    var desiredTitle = '已绑定分屏组（共 ' + info.groupSize + ' 个并排会话，点击即可整组恢复）';
                    if (existingBadge.getAttribute('title') !== desiredTitle) {
                        existingBadge.setAttribute('title', desiredTitle);
                    }
                    var desiredHtml = createBadgeHtml(info.groupIdx, info.totalGroups);
                    if (existingBadge.innerHTML !== desiredHtml) {
                        existingBadge.innerHTML = desiredHtml;
                    }
                } else {
                    if (row.hasAttribute('data-mgga-split-group')) {
                        row.style.removeProperty('padding-left');
                        row.removeAttribute('data-mgga-split-group');
                        row.removeAttribute('data-mgga-split-active');
                        row.style.removeProperty('--mgga-split-accent');
                    }
                    if (existingBadge && existingBadge.parentNode) {
                        existingBadge.parentNode.removeChild(existingBadge);
                    }
                }
            }
        }

        
        function dissolveEntireGroup(targetCid) {
            try {
                setExplicitDissolveTs(Date.now() + 15000);
                var refs = findReactInternals();
                var storage = refs.storage;
                var store = refs.store;

                var currentFocused = targetCid || W.__MGGA_LAST_RIGHT_CLICK_CID;
                try {
                    var u = new URL(W.location.href);
                    if (!currentFocused) currentFocused = u.searchParams.get('focused');
                } catch (e) {}

                if (!currentFocused && W.location.pathname.startsWith('/c/')) {
                    var parts = W.location.pathname.slice(3).split(/%2B|\+/);
                    if (parts.length > 0) currentFocused = decodeURIComponent(parts[0]);
                }

                var activeIds = [];
                if (store) {
                    var st = store.getState();
                    if (st && st.multiConvoLayout && st.multiConvoLayout.rootNode) {
                        activeIds = collectPaneIds(st.multiConvoLayout.rootNode);
                    }
                }

                // 1. 精准锁定目标分区（只打散目标组，绝不误伤其他分屏组）
                var groups = getCurrentSavedGroups();
                var nextGroups = [];
                var removedGroupKeys = [];
                var allDissolvedIds = {};

                // 优先以右键点击的目标或当前聚焦会话作为锚点
                var anchorId = targetCid || W.__MGGA_LAST_RIGHT_CLICK_CID;
                if (!anchorId) anchorId = currentFocused;

                var targetGroupFound = false;
                for (var i = 0; i < groups.length; i++) {
                    var grp = groups[i];
                    var isTarget = false;
                    // 如果有明确的锚点会话，且属于该组 -> 命中目标组
                    if (!targetGroupFound && anchorId && grp.indexOf(anchorId) !== -1) {
                        isTarget = true;
                        targetGroupFound = true;
                    } 
                    // 如果没有单独锚点，但是当前分屏中的会话属于该组 -> 命中目标组
                    else if (!targetGroupFound && !anchorId && activeIds.length > 1 && grp.some(function(id) { return activeIds.indexOf(id) !== -1; })) {
                        isTarget = true;
                        targetGroupFound = true;
                    }

                    if (isTarget) {
                        removedGroupKeys.push(groupKey(grp));
                        for (var g2 = 0; g2 < grp.length; g2++) {
                            allDissolvedIds[grp[g2]] = true;
                        }
                    } else {
                        nextGroups.push(grp);
                    }
                }

                // 如果该会话未保存在 groups 中，但当前处于分屏或有独立锚点，则解散当前活跃的这组
                if (!targetGroupFound) {
                    if (anchorId) allDissolvedIds[anchorId] = true;
                    for (var a = 0; a < activeIds.length; a++) {
                        allDissolvedIds[activeIds[a]] = true;
                    }
                }

                // 2. 清理分屏总索引记录
                var groupsJson = JSON.stringify(nextGroups);
                try { W.localStorage.setItem(INDEX_KEY, groupsJson); } catch (e) {}
                if (storage && typeof storage.store === 'function') {
                    try { storage.store(INDEX_KEY, groupsJson); } catch (e) {}
                }

                // 3. 彻底删除目标组对应的 layout 配置
                for (var rk = 0; rk < removedGroupKeys.length; rk++) {
                    var lk = LAYOUT_PREFIX + removedGroupKeys[rk];
                    try { W.localStorage.removeItem(lk); } catch (e) {}
                    if (storage && typeof storage.remove === 'function') {
                        try { storage.remove(lk); } catch (e) {}
                    }
                }

                // 4. 【核心突破】：将目标组内所有成员的独立 section 绑定和布局全部清空！
                var idList = Object.keys(allDissolvedIds);
                for (var idIdx = 0; idIdx < idList.length; idIdx++) {
                    var mid = idList[idIdx];
                    var secKey = 'antigravity-section-' + mid;
                    var layoutKey = LAYOUT_PREFIX + mid;
                    try { W.localStorage.removeItem(secKey); } catch (e) {}
                    try { W.localStorage.removeItem(layoutKey); } catch (e) {}
                    if (storage && typeof storage.remove === 'function') {
                        try { storage.remove(secKey); } catch (e) {}
                        try { storage.remove(layoutKey); } catch (e) {}
                    }
                }

                // 扫描并彻底抹除所有残余的 section/layout 标记
                try {
                    var toClean = [];
                    for (var lIdx = 0; lIdx < W.localStorage.length; lIdx++) {
                        var k = W.localStorage.key(lIdx);
                        if (k && (k.indexOf('antigravity-section-') === 0 || k.indexOf(LAYOUT_PREFIX) === 0)) {
                            for (var cIdx = 0; cIdx < idList.length; cIdx++) {
                                if (k.indexOf(idList[cIdx]) !== -1) {
                                    toClean.push(k);
                                    break;
                                }
                            }
                        }
                    }
                    for (var tIdx = 0; tIdx < toClean.length; tIdx++) {
                        W.localStorage.removeItem(toClean[tIdx]);
                        if (storage && typeof storage.remove === 'function') storage.remove(toClean[tIdx]);
                    }
                } catch (scanErr) {}

                // 5. 立即广播刷新，侧边栏所有分屏与成组标记瞬时消失
                setTimeout(refreshSplitBadges, 20);

                // 6. 将当前视图无损重置为单会话平铺页面
                var targetToNavigate = currentFocused || (activeIds.length > 0 ? activeIds[0] : (idList.length > 0 ? idList[0] : null));
                if (targetToNavigate) {
                    if (store && typeof store.dispatch === 'function') {
                        store.dispatch({
                            type: 'multiConvoLayout/setLayoutFromUrl',
                            payload: {
                                ids: [targetToNavigate],
                                focusedId: targetToNavigate,
                                savedLayout: null
                            }
                        });
                        try {
                            var newUrl = new URL(W.location.href);
                            newUrl.pathname = '/c/' + encodeURIComponent(targetToNavigate);
                            newUrl.searchParams.delete('focused');
                            newUrl.searchParams.delete('section');
                            W.history.pushState(W.history.state, '', newUrl.pathname + newUrl.search);
                        } catch (e) {}
                    } else {
                        W.location.href = '/c/' + encodeURIComponent(targetToNavigate);
                    }
                }

                // 7. 纯白极简小圆角轻量提示（符合反重力原生浅色主题，优雅无打扰）
                try {
                    var oldToast = document.getElementById('mgga-dissolve-toast');
                    if (oldToast && oldToast.parentNode) oldToast.parentNode.removeChild(oldToast);
                    var notify = document.createElement('div');
                    notify.id = 'mgga-dissolve-toast';
                    notify.textContent = '已打散该分区';
                    notify.style.cssText = 'position:fixed;bottom:28px;left:50%;transform:translateX(-50%);background:#ffffff;color:#18181b;padding:6px 14px;border-radius:8px;font-size:12px;font-weight:500;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;box-shadow:0 4px 20px rgba(0,0,0,0.08),0 1px 3px rgba(0,0,0,0.05);border:1px solid rgba(0,0,0,0.06);z-index:999999;transition:opacity 0.25s ease,transform 0.25s ease;pointer-events:none;letter-spacing:0.2px;';
                    document.body.appendChild(notify);
                    setTimeout(function() {
                        notify.style.opacity = '0';
                        notify.style.transform = 'translateX(-50%) translateY(4px)';
                        setTimeout(function() { if (notify.parentNode) notify.parentNode.removeChild(notify); }, 250);
                    }, 1200);
                } catch (e) {}

                console.log('[MGGA SplitGuard] 目标分区已精准打散！解散成员数:', idList.length, '单会话聚焦:', targetToNavigate);
            } catch (err) {
                console.error('[MGGA SplitGuard] 打散整个分区失败:', err);
            }
        }

        W.__MGGA_DISSOLVE_SPLIT = dissolveEntireGroup;
        W.__MGGA_GET_CURRENT_GROUPS = getCurrentSavedGroups;

        // 供右键菜单判断「真实分屏」使用：只认 store 里当前活跃布局，
        // 不看残留的 localStorage 键、徽标或 DOM 猜测
        W.__MGGA_GET_SPLIT_STATE = function() {
            try {
                var refs = findReactInternals();
                var store = refs.store;
                var st = store && typeof store.getState === 'function' ? store.getState() : null;
                var root = st && st.multiConvoLayout ? st.multiConvoLayout.rootNode : null;
                if (!root) return { split: false, ids: [] };
                return { split: root.type === 'split', ids: collectPaneIds(root) };
            } catch (e) {
                return { split: false, ids: [] };
            }
        };
        W.__MGGA_GET_ACTIVE_PANE_IDS = function() {
            return W.__MGGA_GET_SPLIT_STATE().ids;
        };

        W.__MGGA_RECORD_EXPLICIT_CLOSE = function() { setExplicitCloseTs(Date.now()); };

        // 鼠标中键（滚轮按下）秒关分屏 + 双击顶栏最大化/恢复主视野
        W.__MGGA_HEADER_MOUSE_HANDLER = function (e) {
            if (!e || !e.target) return;
            var t = e.target;
            if (t.closest && t.closest('button, [role="button"], a, input, textarea')) return;
            var header = t.closest && (t.closest('div[class*="select-none items-center justify-between"]') || t.closest('[data-testid*="pane-titlebar"]'));
            if (!header) return;
            var pane = header.closest && header.closest('.group\\/pane');
            if (!pane) return;

            // 1. 鼠标中键按下（auxclick 且 button === 1）：秒关当前分屏
            if (e.type === 'auxclick' && e.button === 1) {
                e.preventDefault();
                e.stopImmediatePropagation();
                var closeBtn = pane.querySelector('button[data-testid="close-pane-button"], [aria-label="从分屏中移出"], [aria-label="Remove From Split"]');
                if (closeBtn) {
                    setExplicitCloseTs(Date.now());
                    closeBtn.click();
                }
                return;
            }

            // 2. 双击顶栏空白处（dblclick 且 button === 0）：在当前窗格主视野放大与等分之间来回切换
            if (e.type === 'dblclick' && e.button === 0) {
                e.preventDefault();
                e.stopImmediatePropagation();
                var bar = pane.querySelector('.ag-pulse-status-bar[data-mgga-cid]');
                var inner = pane.querySelector('[data-cascade-id]');
                var cid = (bar && bar.getAttribute('data-mgga-cid')) || (inner && inner.getAttribute('data-cascade-id'));
                var refs = findReactInternals();
                var stNow = refs.store ? refs.store.getState() : null;
                var rootNode = stNow && stNow.multiConvoLayout ? stNow.multiConvoLayout.rootNode : null;
                var pid = (rootNode && cid) ? findPaneIdByCid(rootNode, cid) : null;
                if (typeof W.__MGGA_TOGGLE_FOCUS_EXPAND === 'function') {
                    W.__MGGA_TOGGLE_FOCUS_EXPAND(pid);
                }
            }
        };
        if (!W.__MGGA_HEADER_MOUSE_BOUND) {
            W.__MGGA_HEADER_MOUSE_BOUND = true;
            window.addEventListener('auxclick', function (e) { if (W.__MGGA_HEADER_MOUSE_HANDLER) W.__MGGA_HEADER_MOUSE_HANDLER(e); }, true);
            window.addEventListener('dblclick', function (e) { if (W.__MGGA_HEADER_MOUSE_HANDLER) W.__MGGA_HEADER_MOUSE_HANDLER(e); }, true);
        }

        // 9. 分屏图片独立拖拽与悬停粘贴路由守护器（支持水平/垂直二维分屏坐标命中与悬停 Ctrl+V 粘贴）
        function installSplitDragDropRouter() {
            function isFileDragEvent(e) {
                if (!e || !e.dataTransfer) return false;
                var types = Array.from(e.dataTransfer.types || []);
                return types.includes("Files") || (e.dataTransfer.files && e.dataTransfer.files.length > 0);
            }

            function getAllPanes() {
                var fileInputs = Array.from(document.querySelectorAll('input[type="file"]'));
                var panes = [];
                fileInputs.forEach(function(fi) {
                    var p = (fi.closest && (fi.closest('.group\\/pane') || fi.closest('div[class*="border-border"]'))) || null;
                    if (p && !panes.includes(p)) panes.push(p);
                });
                return panes;
            }

            function findTargetPane(e) {
                var panes = getAllPanes();
                if (panes.length === 0) return document.body;
                if (panes.length === 1) return panes[0];

                if (e && e.target && e.target.nodeType === 1) {
                    var direct = (e.target.closest && (e.target.closest('.group\\/pane') || e.target.closest('div[class*="border-border"]'))) || null;
                    if (direct && panes.includes(direct)) return direct;
                }

                var x = e && typeof e.clientX === 'number' ? e.clientX : -1;
                var y = e && typeof e.clientY === 'number' ? e.clientY : -1;
                if (x >= 0 && y >= 0) {
                    for (var i = 0; i < panes.length; i++) {
                        var p = panes[i];
                        var r = p.getBoundingClientRect();
                        if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) {
                            return p;
                        }
                    }
                    var closest = panes[0];
                    var minDist = Infinity;
                    for (var j = 0; j < panes.length; j++) {
                        var p2 = panes[j];
                        var r2 = p2.getBoundingClientRect();
                        var cx = r2.left + r2.width / 2;
                        var cy = r2.top + r2.height / 2;
                        var dist = Math.hypot(x - cx, y - cy);
                        if (dist < minDist) {
                            minDist = dist;
                            closest = p2;
                        }
                    }
                    return closest;
                }

                for (var k = 0; k < panes.length; k++) {
                    if (panes[k].matches && panes[k].matches(':hover')) return panes[k];
                }
                return panes[0];
            }
            W.__MGGA_FIND_TARGET_PANE = findTargetPane;

            function clearHighlights() {
                var panes = getAllPanes();
                panes.forEach(function(p) {
                    p.removeAttribute('data-mgga-dragover');
                });
            }

            W.__MGGA_ON_DRAGOVER = function(e) {
                if (!isFileDragEvent(e)) return;
                e.preventDefault();
                e.stopImmediatePropagation();
                if (e.dataTransfer) {
                    e.dataTransfer.dropEffect = 'copy';
                }
                var targetPane = findTargetPane(e);
                var panes = getAllPanes();
                panes.forEach(function(p) {
                    if (p === targetPane) {
                        if (!p.hasAttribute('data-mgga-dragover')) p.setAttribute('data-mgga-dragover', 'true');
                    } else {
                        p.removeAttribute('data-mgga-dragover');
                    }
                });
            };

            W.__MGGA_ON_DRAGENTER = function(e) {
                if (!isFileDragEvent(e)) return;
                e.preventDefault();
                e.stopImmediatePropagation();
            };

            W.__MGGA_ON_DRAGLEAVE = function(e) {
                if (!isFileDragEvent(e)) return;
                if (e.clientX <= 0 || e.clientY <= 0 || e.clientX >= window.innerWidth || e.clientY >= window.innerHeight) {
                    clearHighlights();
                    e.stopImmediatePropagation();
                }
            };

            function dispatchFilesToInput(targetInput, fileList) {
                if (!targetInput || !fileList || fileList.length === 0) return false;
                var dt = new DataTransfer();
                for (var i = 0; i < fileList.length; i++) {
                    dt.items.add(fileList[i]);
                }
                try { targetInput.files = dt.files; } catch (e) {}

                var propsKey = Object.keys(targetInput).find(function(k) { return k.startsWith('__reactProps'); });
                var props = propsKey ? targetInput[propsKey] : null;
                if (props && typeof props.onChange === 'function') {
                    try {
                        props.onChange({
                            target: {
                                files: dt.files,
                                value: ''
                            }
                        });
                        return true;
                    } catch (callErr) {
                        console.warn('[MGGA] props.onChange error:', callErr);
                    }
                }

                try {
                    targetInput.dispatchEvent(new Event('change', { bubbles: true }));
                } catch (e) {}
                return true;
            }

            W.__MGGA_ON_DROP = function(e) {
                if (!isFileDragEvent(e)) return;
                clearHighlights();
                var files = e.dataTransfer && e.dataTransfer.files;
                if (!files || files.length === 0) return;
                e.preventDefault();
                e.stopImmediatePropagation();
                var targetPane = findTargetPane(e);
                var targetInput = targetPane ? targetPane.querySelector('input[type="file"]') : null;
                if (targetInput) {
                    dispatchFilesToInput(targetInput, files);
                    try {
                        var editable = targetPane.querySelector('[contenteditable="true"], textarea');
                        if (editable && typeof editable.focus === 'function') editable.focus();
                    } catch (e) {}
                }
            };

            // 悬停分屏 Ctrl+V 粘贴文件路由：若当前焦点不在任何分屏内（如刚点完侧边栏或分隔线），自动投递给鼠标悬停的分屏
            W.__MGGA_ON_PASTE = function(e) {
                var panes = getAllPanes();
                if (panes.length <= 1) return;
                var cd = e.clipboardData;
                if (!cd || !cd.files || cd.files.length === 0) return;
                var act = document.activeElement;
                var activePane = (act && act.closest) ? act.closest('.group\\/pane') : null;
                if (activePane) return;
                var hoverPane = null;
                for (var i = 0; i < panes.length; i++) {
                    if (panes[i].matches && panes[i].matches(':hover')) { hoverPane = panes[i]; break; }
                }
                if (!hoverPane) return;
                var targetInput = hoverPane.querySelector('input[type="file"]');
                if (targetInput) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    dispatchFilesToInput(targetInput, cd.files);
                    try {
                        var editable = hoverPane.querySelector('[contenteditable="true"], textarea');
                        if (editable && typeof editable.focus === 'function') editable.focus();
                    } catch (e) {}
                }
            };

            if (!W.__MGGA_DRAG_DROP_ROUTER_ACTIVE) {
                W.__MGGA_DRAG_DROP_ROUTER_ACTIVE = true;
                window.addEventListener('dragenter', function(e) { if (W.__MGGA_ON_DRAGENTER) W.__MGGA_ON_DRAGENTER(e); }, true);
                window.addEventListener('dragover', function(e) { if (W.__MGGA_ON_DRAGOVER) W.__MGGA_ON_DRAGOVER(e); }, true);
                window.addEventListener('dragleave', function(e) { if (W.__MGGA_ON_DRAGLEAVE) W.__MGGA_ON_DRAGLEAVE(e); }, true);
                window.addEventListener('drop', function(e) { if (W.__MGGA_ON_DROP) W.__MGGA_ON_DROP(e); }, true);
            }
            if (!W.__MGGA_PASTE_ROUTER_ACTIVE) {
                W.__MGGA_PASTE_ROUTER_ACTIVE = true;
                window.addEventListener('paste', function(e) { if (W.__MGGA_ON_PASTE) W.__MGGA_ON_PASTE(e); }, true);
            }
        }

        installSplitDragDropRouter();

        W.__MGGA_REFRESH_SPLIT_BADGES = refreshSplitBadges;
        syncSplitStateAttr();
        refreshSplitBadges();
        if (W.__MGGA_SPLIT_INTERVAL) {
            try { clearInterval(W.__MGGA_SPLIT_INTERVAL); } catch (e) {}
        }
        W.__MGGA_SPLIT_INTERVAL = setInterval(refreshSplitBadges, 2000);
        window.addEventListener('popstate', function () {
            scheduleRefreshSplitBadges();
        });

        try {
            console.log('[MGGA] 第十一轮：多会话分屏防打散守护 + 侧边栏常驻分屏标记已激活 (Main World)');
        } catch (e) {}
    }

    installSplitGuardInMainWorld();
})();


