/* ============================================================
 * MGGA 补丁 · 原生系统右键菜单与上下文菜单全域穿透拦截器
 * 1. 拦截 React Fiber TD 组件与全量菜单项，实现项目列表、会话、分屏 100% 汉化；
 * 2. 在分屏与分区状态下，向右键菜单中注入【打散这个分区】一键解绑功能；
 * 3. Preload 隔离环境与 Main World 双世界词库同步与事件穿透。
 * ============================================================ */
(function() {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    function installContextMenuInterceptor() {
        var W = typeof window !== 'undefined' ? window : globalThis;
        if (typeof document === 'undefined') return;

        // 如果在 Preload 隔离环境，将全量词库和拦截器一并注入到 Main World，实现双域全覆盖
        var bridgeId = 'mgga-context-menu-main-bridge-v3';
        if (document.currentScript && document.currentScript.id === bridgeId) {
            // 当前已是在 Main World 运行的副本，直接继续执行拦截逻辑，无需再次向 head 注入
        } else {
            var attachBridge = function () {
                var head = document.head || document.documentElement;
                if (!head) return false;
                var old = document.getElementById(bridgeId);
                if (old && old.parentNode) old.parentNode.removeChild(old);
                var s = document.createElement('script');
                s.id = bridgeId;
                s.textContent = 'window.__MGGA_LIVE_DICT = Object.assign(window.__MGGA_LIVE_DICT || {}, ' + JSON.stringify(W.__MGGA_LIVE_DICT || {}) + ');\n(' + installContextMenuInterceptor.toString() + ')();';
                head.appendChild(s);
                return true;
            };
            if (!attachBridge()) {
                window.addEventListener('DOMContentLoaded', attachBridge, { once: true });
            }
        }

        // 1. 扩充上下文菜单全量词库
        if (!W.__MGGA_LIVE_DICT) W.__MGGA_LIVE_DICT = {};
        Object.assign(W.__MGGA_LIVE_DICT, {
          "Built-in Browser": "内置浏览器",
          "Built-in browser": "内置浏览器",
          "Configure link opening and built-in browser preferences.": "配置链接打开方式与内置浏览器偏好。",
          "Configure link opening and built-in browser preferences": "配置链接打开方式与内置浏览器偏好",
          "Open Links In": "链接打开方式",
          "Open Links In:": "链接打开方式：",
          "Open links in": "链接打开方式",
          "Open links in:": "链接打开方式：",
          "Choose where links open by default when clicked.": "选择点击链接时默认打开的位置。",
          "Choose where links open by default when clicked": "选择点击链接时默认打开的位置",
          "External Browser": "外部浏览器",
          "External browser": "外部浏览器",
          "Browser Subagent": "浏览器子代理",
          "Browser subagent": "浏览器子代理",
          "Open in Built-in Browser": "在内置浏览器中打开",
          "Open in External Browser": "在外部浏览器中打开"
});
        Object.assign(W.__MGGA_LIVE_DICT, {
            // --- 项目与工作区右键菜单 ---
            "Copy Project Name": "复制项目名称",
            "Project Settings": "项目设置",
            "Show in File Explorer": "在资源管理器中显示",
            "Reveal in Finder": "在访达中显示",
            "Show in File Manager": "在文件管理器中显示",
            "Delete Project": "删除项目",
            "Delete Current Project": "删除当前项目",
            "Archive Project": "归档项目",
            "Rename Project": "重命名项目",
            "Edit Project": "编辑项目",
            "Open Project": "打开项目",
            "Close Project": "关闭项目",
            "Open in Cider": "在 Cider 中打开",
            "New Conversation in Project": "在项目中新建会话",

            // --- 核心会话菜单短词 ---
            "Rename": "重命名",
            "Pin": "置顶",
            "Unpin": "取消置顶",
            "Mark Unread": "标记为未读",
            "Mark Read": "标记为已读",
            "View Debug": "查看调试信息",
            "Copy": "复制",
            "Fork": "派生",
            "Split": "分屏",
            "Share": "分享",
            "Stop": "停止",
            "Delete": "删除",
            "Restore": "恢复",
            "Delete Permanently": "永久删除",
            "Telemetry": "数据遥测",

            "Copy Workspace Name": "复制工作区名称",
            "Workspace Settings": "工作区设置",
            "Archive Workspace": "归档工作区",
            "Delete Workspace": "删除工作区",
            "Rename Workspace": "重命名工作区",
            "Edit Workspace": "编辑工作区",
            "New Conversation in Workspace": "在工作区中新建会话",
            "Add Workspace": "添加工作区",
            "Create New Project": "创建新项目",
            "Display Options": "显示选项",

            // --- 会话与标签页操作 ---
            "Conversation Name": "复制会话名称",
            "Conversation ID": "复制会话 ID",
            "Pin Conversation": "置顶会话",
            "Unpin Conversation": "取消置顶会话",
            "Close Conversation": "关闭会话",
            "Open In New Window": "在新窗口中打开",
            "Open in New Window": "在新窗口中打开",
            "Open In Split Screen": "在新分屏中打开",
            "Open in Split Screen": "在新分屏中打开",
            "Duplicate Conversation": "复制会话",
            "Export Conversation": "导出会话",
            "Mark As Read": "标记为已读",
            "Mark As Unread": "标记为未读",

            // --- 分屏菜单增强 ---
            "Split Right": "向右分屏",
            "Split Down": "向下分屏",
            "Split Up": "向上分屏",
            "Split Left": "向左分屏",
            "Close Split": "关闭当前分屏",
            "Close Other Splits": "关闭其他分屏",
            "Close All Splits": "关闭全部分屏",
            "Reset Split Sizes": "重置分屏大小",
            "Equalize Split Sizes": "均分分屏大小",
            "Toggle Split Orientation": "切换分屏方向",
            "Dissolve Partition": "打散这个分区",
            "Dissolve Split": "打散这个分区",
            "Unbind Partition": "解绑分区",
            "Replace with New": "替换为新会话",
            "Replace with new": "替换为新会话",
            "Remove from Split": "从分屏中移出",
            "Remove From Split": "从分屏中移出",
            "Project": "所属项目"
        });

        // 2. 判定是否真的处于活跃分屏：优先读取分屏守护写在 DOM 上的权威状态
        //    （跨 world 读不到 window 属性，但 DOM 属性共享）
        function getSplitState() {
            try {
                var el = document.documentElement;
                var act = el ? el.getAttribute('data-mgga-split-active') : null;
                if (act === 'true' || act === 'false') {
                    var raw = (el.getAttribute('data-mgga-split-ids') || '').split(',');
                    var ids = [];
                    for (var i = 0; i < raw.length; i++) if (raw[i]) ids.push(raw[i]);
                    return { split: act === 'true', ids: ids };
                }
            } catch (e) {}
            try {
                var s = W.__MGGA_GET_SPLIT_STATE && W.__MGGA_GET_SPLIT_STATE();
                if (s) return s;
            } catch (e2) {}
            return { split: false, ids: [] };
        }
        function isSplitOrSectionActive(cid) {
            var st = getSplitState();
            if (!st.split) return false;
            if (!cid) return true;
            return st.ids.indexOf(cid) !== -1;
        }

        // 3. 执行打散分区
        function executeDissolveSplit(cid) {
            if (typeof W.__MGGA_DISSOLVE_SPLIT === 'function') {
                W.__MGGA_DISSOLVE_SPLIT(cid);
            }
        }

        // 注入项统一克隆原生 menuitem，保证 padding / hover / focus / 字重与原生完全一致
        function findNativeMenuItem(menuEl) {
            var items = menuEl.querySelectorAll('[role="menuitem"]');
            for (var i = 0; i < items.length; i++) {
                if (!items[i].hasAttribute('data-mgga-batch-trigger') && !items[i].hasAttribute('data-mgga-dissolve')) {
                    return items[i];
                }
            }
            return null;
        }
        function createMenuSeparator(menuEl) {
            var kids = menuEl.children;
            for (var i = 0; i < kids.length; i++) {
                if (kids[i].getAttribute && kids[i].getAttribute('role') === 'separator') {
                    return kids[i].cloneNode(false);
                }
            }
            var sep = document.createElement('div');
            sep.setAttribute('role', 'separator');
            sep.setAttribute('aria-orientation', 'horizontal');
            sep.className = 'h-px my-1 bg-border -mx-1';
            return sep;
        }
        // iconOpts 可选：{ viewBox, stroke }。默认走官方 Material Symbols 的 960 网格 fill 图标；
        // 批量动作三项用的是 24 网格的线性 path，必须显式切到 24 网格 + stroke，否则
        // 在 960 viewBox 里只占左上角 2.5% 且被 fill 涂成色块 = 菜单图标看着是空的/坏的。
        function buildMenuItem(menuEl, label, iconPath, marker, iconOpts) {
            var native = findNativeMenuItem(menuEl);
            var item = native ? native.cloneNode(true) : document.createElement('div');
            var strip = ['id', 'style', 'data-testid', 'data-value', 'data-highlighted', 'data-state',
                'data-disabled', 'aria-disabled', 'aria-labelledby', 'aria-describedby'];
            for (var i = 0; i < strip.length; i++) item.removeAttribute(strip[i]);
            item.setAttribute('role', 'menuitem');
            item.setAttribute('tabindex', '-1');
            item.setAttribute(marker, 'true');
            if (!native) {
                item.className = 'group w-full pr-2 pl-2 [&:has(>svg:first-child)]:pl-1.5 text-left text-[13px] cursor-pointer outline-none no-focus-ring transition-colors select-none flex items-center rounded-md py-1 gap-1.5 focus:bg-secondary focus:text-foreground data-[highlighted]:bg-secondary data-[highlighted]:text-foreground';
            }
            var svg = item.querySelector('svg');
            if (!svg) {
                svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
                item.insertBefore(svg, item.firstChild || null);
            }
            svg.setAttribute('width', '16');
            svg.setAttribute('height', '16');
            svg.setAttribute('viewBox', (iconOpts && iconOpts.viewBox) || '0 -960 960 960');
            svg.setAttribute('fill', (iconOpts && iconOpts.stroke) ? 'none' : 'currentColor');
            if (iconOpts && iconOpts.stroke) {
                svg.setAttribute('stroke', 'currentColor');
                svg.setAttribute('stroke-width', iconOpts.strokeWidth || '2');
                svg.setAttribute('stroke-linecap', 'round');
                svg.setAttribute('stroke-linejoin', 'round');
            }
            svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
            svg.setAttribute('class', 'shrink-0');
            svg.innerHTML = '<path d="' + iconPath + '"/>';
            var span = item.querySelector('span');
            if (!span) {
                span = document.createElement('span');
                item.appendChild(span);
            }
            span.className = 'truncate';
            span.textContent = label;

            // 原生项的高亮由 Base UI 写入 data-highlighted，克隆项不在其组件树内，需自行模拟
            item.addEventListener('mouseenter', function() {
                ensureMenuAnchorStyle();
                menuEl.setAttribute('data-mgga-hover-ours', '1');
                // 清掉原生默认高亮项（打开菜单时首项会被自动点亮），避免两项同时高亮
                var lit = menuEl.querySelectorAll('[data-highlighted]');
                for (var j = 0; j < lit.length; j++) lit[j].removeAttribute('data-highlighted');
                item.setAttribute('data-highlighted', '');
            });
            item.addEventListener('mouseleave', function() {
                menuEl.removeAttribute('data-mgga-hover-ours');
                item.removeAttribute('data-highlighted');
            });
            return item;
        }

        // 4. 浮层菜单即时穿透监听器
        // 【抽搐根治】processMenuNode 会被 MutationObserver 在菜单每次变化时回调，
        // 内部又无条件写 inline style（transform/append/insertBefore），写操作本身再触发 mutation，
        // 形成「观察→改→再观察」的自激循环 → 菜单抽搐、hover 项点不中（坑#8 变种）。
        // 解法：加同步重入守卫 + 值未变不写，把写操作变成幂等的。
        function processMenuNode(menuEl) {
            if (!menuEl) return;
            if (menuEl.__mggaProcessing) return;   // 防重入
            menuEl.__mggaProcessing = true;
            try {
                processMenuNodeInner(menuEl);
            } finally {
                menuEl.__mggaProcessing = false;
            }
        }

        function processMenuNodeInner(menuEl) {
            if (!menuEl) return;
            var dict = W.__MGGA_LIVE_DICT || {};

            // 1. 递归翻译所有文本节点并劫持原生取消分屏
            var textNodes = document.createTreeWalker(menuEl, NodeFilter.SHOW_TEXT);
            while (textNodes.nextNode()) {
                var tn = textNodes.currentNode;
                var raw = tn.nodeValue ? tn.nodeValue.trim() : '';
                if (raw && dict[raw]) {
                    tn.nodeValue = dict[raw];
                }
                if (tn.nodeValue) {
                    if (tn.nodeValue.indexOf('Weekly limit') !== -1) tn.nodeValue = tn.nodeValue.replace(/Weekly limit/g, '每周额度');
                    if (tn.nodeValue.indexOf('5h limit') !== -1) tn.nodeValue = tn.nodeValue.replace(/5h limit/g, '5小时额度');
                    if (/\bleft\b/.test(tn.nodeValue)) tn.nodeValue = tn.nodeValue.replace(/\bleft\b/g, '可用');
                }
            }

            // 1.1 专属美化：模型用量明细子面板底边自动平滑对齐与结构规范化
            var isQuotaSubmenu = (menuEl.matches && menuEl.matches('[data-nested][data-side="right"]')) ||
                                 (menuEl.textContent && (menuEl.textContent.indexOf('每周额度') !== -1 || menuEl.textContent.indexOf('Weekly limit') !== -1));
            if (isQuotaSubmenu) {
                // 规范化 Gemini 4 Argon 分组结构，杜绝单模型孤立悬挂标签
                var grids = Array.from(menuEl.querySelectorAll ? menuEl.querySelectorAll('.grid') : []);
                grids.forEach(function(g) {
                    var first = g.children && g.children[0];
                    if (first && first.textContent && first.textContent.trim() === 'Gemini 4 Argon') {
                        if (!g.previousElementSibling || !g.previousElementSibling.classList.contains('mgga-argon-header')) {
                            var header = document.createElement('div');
                            header.className = 'text-xs px-2 pb-1 text-muted-foreground font-medium select-none !pt-1 !pb-0 !text-foreground mgga-argon-header';
                            header.textContent = 'Gemini 4 Argon';
                            g.parentNode.insertBefore(header, g);

                            first.textContent = '每周额度';
                            first.className = 'truncate text-muted-foreground';

                            if (g.children[3]) g.children[3].style.display = 'none';
                            if (g.children[2]) g.children[2].style.display = 'none';
                        }
                    }
                });

                var leftMenu = document.querySelector('[role="menu"]:not([data-nested])');
                if (leftMenu) {
                    var lb = leftMenu.getBoundingClientRect().bottom;
                    var rb = menuEl.getBoundingClientRect().bottom;
                    var diff = rb - lb;
                    if (diff > 2) {
                        var newY = 'translateY(' + (-diff) + 'px)';
                        // 值未变则不写，避免每帧重写 inline transform 触发 mutation 自激
                        if (menuEl.style.transform !== newY) {
                            menuEl.style.transform = newY;
                        }
                    } else if (menuEl.style.transform) {
                        menuEl.style.transform = '';
                    }
                }
            }

            // 2. 严格区分菜单类型
            var txt = menuEl.textContent || '';
            var isProjectMenu = !!(
                menuEl.querySelector('[data-testid*="group-header"]') ||
                menuEl.querySelector('[data-testid="group-header-copy-item"]') ||
                menuEl.querySelector('[data-testid="group-header-settings-item"]') ||
                menuEl.querySelector('[data-testid="group-header-reveal-item"]') ||
                menuEl.querySelector('[data-testid="group-header-delete-item"]') ||
                txt.indexOf('项目名称') !== -1 || txt.indexOf('Project Name') !== -1 ||
                txt.indexOf('项目设置') !== -1 || txt.indexOf('Project Settings') !== -1 ||
                txt.indexOf('在资源管理器中显示') !== -1 || txt.indexOf('Show in File Explorer') !== -1 ||
                txt.indexOf('删除当前项目') !== -1 || txt.indexOf('Delete Project') !== -1 ||
                txt.indexOf('删除项目') !== -1
            );

            var isDisplayOptionsMenu = !!(
                txt.indexOf('分组方式') !== -1 || txt.indexOf('Group By') !== -1 ||
                txt.indexOf('会话排序') !== -1 || txt.indexOf('Sort Conversations') !== -1 ||
                txt.indexOf('项目排序') !== -1 || txt.indexOf('Sort Projects') !== -1
            );

            var isConversationMenu = !isProjectMenu && !isDisplayOptionsMenu && !!(
                menuEl.querySelector('[data-testid*="conversation-delete"], [data-testid*="conversation-rename"], [data-testid*="conversation-split"], [data-testid*="conversation-archive"]') ||
                txt.indexOf('标记为未读') !== -1 || txt.indexOf('Mark Unread') !== -1 ||
                txt.indexOf('重命名') !== -1 || txt.indexOf('Rename') !== -1 ||
                txt.indexOf('置顶') !== -1 || txt.indexOf('Pin') !== -1 ||
                txt.indexOf('归档') !== -1 || txt.indexOf('Archive') !== -1 ||
                txt.indexOf('删除') !== -1 || txt.indexOf('Delete') !== -1 ||
                txt.indexOf('分屏') !== -1 || txt.indexOf('Split') !== -1
            );

            // 3. 会话菜单增强：先注入，再定位（否则菜单高度测量会漏掉新增项）
            if (isConversationMenu) {
                // 批量管理会话：仅当批量模块真的可用时注入，并补分隔线，避免和「删除」粘连
                if (!menuEl.querySelector('[data-mgga-batch-trigger]') &&
                    typeof W.__MGGA_ENTER_BATCH_MODE === 'function') {
                    var batchItem = buildMenuItem(menuEl, '批量管理会话',
                        'm424-312 282-282-56-56-226 226-114-114-56 56 170 170ZM200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm0-80h560v-560H200v560Zm0 0v-560 560Z',
                        'data-mgga-batch-trigger');
                    batchItem.addEventListener('click', function(e) {
                        e.preventDefault();
                        e.stopPropagation();
                        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
                        var targetCid = W.__MGGA_LAST_RIGHT_CLICK_CID;
                        if (!targetCid) {
                            var hovered = document.querySelector('[data-testid="conversation-row-sidebar"]:hover, [data-testid="conversation-row-sidebar"][data-selected="true"]');
                            if (hovered) targetCid = hovered.getAttribute('data-cascade-id');
                        }
                        if (typeof W.__MGGA_ENTER_BATCH_MODE === 'function') {
                            W.__MGGA_ENTER_BATCH_MODE(targetCid);
                        }
                    });
                    menuEl.appendChild(createMenuSeparator(menuEl));
                    menuEl.appendChild(batchItem);
                }

                // 批量归档（选中 N 项）：批量模式下右键任一会话行，菜单即出此项，一键归档全部勾选。
                // 2026-11-08 新增（安需求）：批量模式开着时右键菜单注入，替代"新开 dock 窗口点按钮"路径。
                // 批量模式位写进 documentElement（跨世界共享）。菜单增强可能跑在 bystander 世界，
                // 那里 W.__MGGA_BATCH_MODE 恒 false、7 个桥函数已被哑化 → 旧条件下三项菜单永不注入，
                // 用户就报「没有那个三级选项菜单」。改成读 DOM 共享位 + 事件转发，任何世界都能注入并执行。
                // body class 是共享 DOM 且旧引擎也会设，是唯一 100% 可靠的跨世界批量模式信号。
                // 实勘（CDP 2326）：bodyBatchClass=true 但 data-mgga-batch-mode=null —— 冷启动旧引擎
                // 进入模式时新 ENTER 未必被调用，只读 DOM 属性会让三项菜单继续不注入。
                var bodyEl0 = document.body;
                var batchOn = (bodyEl0 && bodyEl0.classList.contains('mgga-batch-active')) ||
                              document.documentElement.getAttribute('data-mgga-batch-mode') === '1';
                if (batchOn && !menuEl.querySelector('[data-mgga-batch-archive-trigger]')) {
                    var nSel = Number(document.documentElement.getAttribute('data-mgga-batch-count') || '0') ||
                               document.querySelectorAll('.mgga-batch-checkbox[data-mgga-checked="true"]').length;
                    // 2026-11-08 安评审二轮：批量动作集中在右键菜单（胶囊条只留全选/归档/退出）
                    var ICON24 = { viewBox: '0 0 24 24', stroke: true };
                    var fireBatchAction = function (act) {
                        var fnName = { archive: '__MGGA_HANDLE_BATCH_ARCHIVE',
                            delete: '__MGGA_HANDLE_BATCH_DELETE',
                            export: '__MGGA_HANDLE_BATCH_EXPORT' }[act];
                        if (fnName && typeof W[fnName] === 'function') { W[fnName](); return; }
                        document.dispatchEvent(new CustomEvent('mgga:batch-action', { detail: act }));
                    };
                    var batchActions = [
                        ['归档选中的会话（' + nSel + '）', 'M21 8v13H3V8M1 3h22v5H1zM10 12h4', 'data-mgga-batch-archive-trigger', 'archive'],
                        ['删除选中的会话（' + nSel + '）', 'M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6', 'data-mgga-batch-delete-trigger', 'delete'],
                        ['导出选中会话为 Markdown（' + nSel + '）', 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3', 'data-mgga-batch-export-trigger', 'export']
                    ];
                    for (var bi = 0; bi < batchActions.length; bi++) {
                        (function(def) {
                            var item = buildMenuItem(menuEl, def[0], def[1], def[2], ICON24);
                            item.addEventListener('click', function(e) {
                                e.preventDefault();
                                e.stopPropagation();
                                document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
                                fireBatchAction(def[3]);
                            });
                            menuEl.appendChild(item);
                        })(batchActions[bi]);
                    }
                }

                // 打散这个分区：只在目标会话确实处于当前活跃分屏内才注入
                if (!menuEl.querySelector('[data-mgga-dissolve]') &&
                    isSplitOrSectionActive(W.__MGGA_LAST_RIGHT_CLICK_CID)) {
                    var dissolveItem = buildMenuItem(menuEl, '打散这个分区',
                        'M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm240-80v-560H200v560h240Zm80 0h240v-560H520v560Z',
                        'data-mgga-dissolve');
                    dissolveItem.addEventListener('click', function(e) {
                        e.preventDefault();
                        e.stopPropagation();
                        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
                        var targetCid = W.__MGGA_LAST_RIGHT_CLICK_CID;
                        var fn = W.__MGGA_DISSOLVE_SPLIT || executeDissolveSplit;
                        if (typeof fn === 'function') {
                            fn(targetCid);
                        }
                    });
                    menuEl.appendChild(createMenuSeparator(menuEl));
                    menuEl.appendChild(dissolveItem);
                }
            }

            // 4. 鼠标右键转接定位：交给 placeMenuAtPointer 异步守护（Base UI 用 transform 定位，必须等定位器就绪）
            try {
                if (W.__MGGA_CUSTOM_MENU_POS && (Date.now() - W.__MGGA_CUSTOM_MENU_POS.ts < 1000)) {
                    // 菜单节点会被 Base UI 复用，每次打开都要作废上一轮的定位批次
                    var posBatch = (menuEl.__mggaPosToken || 0) + 1;
                    menuEl.__mggaPosToken = posBatch;
                    menuEl.__mggaPosDone = false;
                    placeMenuAtPointer(menuEl, W.__MGGA_CUSTOM_MENU_POS, 0, posBatch);
                    delete W.__MGGA_CUSTOM_MENU_POS;
                }
            } catch (posErr) {}
        }

        // 样式表级定位锁：Base UI 每帧用 inline transform 回写，inline 普通声明压不住
        function ensureMenuAnchorStyle() {
            if (!document.getElementById('mgga-menu-anchor-style')) {
                var st = document.createElement('style');
                st.id = 'mgga-menu-anchor-style';
                st.textContent = '[data-mgga-menu-anchor]{position:fixed!important;left:var(--mgga-menu-x,0px)!important;top:var(--mgga-menu-y,0px)!important;right:auto!important;bottom:auto!important;margin:0!important;transform:none!important;will-change:auto!important;z-index:99999!important;}'
                    + '[data-mgga-hover-ours] [role="menuitem"]:focus:not([data-mgga-batch-trigger]):not([data-mgga-dissolve]){background-color:transparent!important;}';
                (document.head || document.documentElement).appendChild(st);
            }
            if (!W.__MGGA_MENU_ANCHOR_CLEANER) {
                W.__MGGA_MENU_ANCHOR_CLEANER = setInterval(cleanupMenuAnchors, 400);
            }
        }

        // 菜单关闭后解除锁定，避免节点被复用为其它浮层时被钉死在旧位置
        function cleanupMenuAnchors() {
            var els = document.querySelectorAll('[data-mgga-menu-anchor]');
            for (var i = 0; i < els.length; i++) {
                var el = els[i];
                var menu = el.getAttribute('role') === 'menu' ? el : el.querySelector('[role="menu"],[data-radix-menu-content]');
                if (!menu || !menu.isConnected || menu.getBoundingClientRect().height < 2) {
                    el.removeAttribute('data-mgga-menu-anchor');
                }
            }
            var hovered = document.querySelectorAll('[data-mgga-hover-ours]');
            for (var k = 0; k < hovered.length; k++) {
                if (hovered[k].getBoundingClientRect().height < 2) hovered[k].removeAttribute('data-mgga-hover-ours');
            }
        }

        // 找到真正承担浮层定位的祖先（Base UI 定位器：absolute + transform）
        function findMenuPositioner(menuEl) {
            var cur = menuEl.parentElement;
            while (cur && cur !== document.body && cur !== document.documentElement) {
                var cs = getComputedStyle(cur);
                if (cs.position !== 'static' || cs.transform !== 'none' ||
                    (cs.willChange && cs.willChange.indexOf('transform') !== -1)) return cur;
                cur = cur.parentElement;
            }
            return null;
        }

        // 右键菜单定位守护：等定位器出现后直接写 left/top（禁用 transform，否则与定位器自身 transform 叠加）
        function placeMenuAtPointer(menuEl, pos, tries, token) {
            try {
                if (!menuEl || !menuEl.isConnected) return;
                if (menuEl.__mggaPosToken !== token) return; // 已被更新的一次打开取代
                if (menuEl.__mggaPosDone && tries === 0) return;
                var mr = menuEl.getBoundingClientRect();
                if (mr.width > 40) pos.w = Math.max(pos.w || 0, mr.width);
                if (mr.height > 40) pos.h = Math.max(pos.h || 0, mr.height);
                var mw = pos.w || 200;
                var mh = pos.h || 260;

                var anchor = findMenuPositioner(menuEl);
                if (!anchor) {
                    // 定位器尚未挂载，下一帧再试
                    if (tries < 60) requestAnimationFrame(function() { placeMenuAtPointer(menuEl, pos, tries + 1, token); });
                    else menuEl.__mggaPosDone = true;
                    return;
                }

                var margin = 8, vw = window.innerWidth, vh = window.innerHeight;
                var posX = pos.x, posY = pos.y;
                if (posX + mw > vw - margin) posX = Math.max(margin, pos.x - mw);
                if (posY + mh > vh - margin) {
                    posY = (pos.y - mh >= margin) ? pos.y - mh : Math.max(margin, vh - mh - margin);
                }
                // 翻转后仍可能因指针本身在视口外而越界，最终夹取回视口内
                posX = Math.max(margin, Math.min(posX, vw - mw - margin));
                posY = Math.max(margin, Math.min(posY, vh - mh - margin));

                // Base UI 每帧用 inline transform 回写定位，inline 普通声明压不住 → 用样式表 !important + CSS 变量锁定
                ensureMenuAnchorStyle();
                anchor.setAttribute('data-mgga-menu-anchor', '1');
                anchor.style.setProperty('--mgga-menu-x', posX + 'px');
                anchor.style.setProperty('--mgga-menu-y', posY + 'px');

                if (anchor !== menuEl) {
                    menuEl.style.position = 'absolute';
                    menuEl.style.left = '0px';
                    menuEl.style.top = '0px';
                    menuEl.style.right = 'auto';
                    menuEl.style.bottom = 'auto';
                    menuEl.style.margin = '0px';
                    menuEl.style.removeProperty('transform');
                }
                if (mh > vh - margin * 2) {
                    menuEl.style.maxHeight = (vh - margin * 2) + 'px';
                    menuEl.style.overflowY = 'auto';
                }

                // 少量守护帧：定位器若被 Base UI 重建，重新挂标记
                if (tries < 6) requestAnimationFrame(function() { placeMenuAtPointer(menuEl, pos, tries + 1, token); });
                else menuEl.__mggaPosDone = true;
            } catch (e) {}
        }

        function getMenuElement(node) {
            if (!node || node.nodeType !== 1) return null;
            if (node.getAttribute) {
                var role = node.getAttribute('role');
                if (role === 'menu' || node.hasAttribute('data-radix-menu-content')) return node;
                if (node.hasAttribute('data-radix-popper-content-wrapper') && node.querySelector) {
                    return node.querySelector('[role="menu"], [data-radix-menu-content]');
                }
            }
            // 极速短路：Radix 浮层菜单均挂载在 body 顶层 Portal，绝不会出现在 .group/pane 聊天滚动区内
            if (node.closest && node.closest('.group\\/pane')) return null;
            if (node.closest) {
                var p = node.closest('[role="menu"], [data-radix-menu-content]');
                if (p) return p;
            }
            if (node.querySelector) {
                return node.querySelector('[role="menu"], [data-radix-menu-content]');
            }
            return null;
        }

        function scheduleProcess(menuEl) {
            if (!menuEl) return;
            processMenuNode(menuEl);
            [20, 60, 120, 240, 450].forEach(function(delay) {
                setTimeout(function() {
                    if (menuEl && menuEl.isConnected) {
                        processMenuNode(menuEl);
                    }
                }, delay);
            });
            if (!menuEl.__mggaObserved) {
                menuEl.__mggaObserved = true;
                var subMo = new MutationObserver(function() {
                    processMenuNode(menuEl);
                });
                try {
                    subMo.observe(menuEl, { childList: true, subtree: true });
                } catch (subErr) {}
                setTimeout(function() {
                    try { subMo.disconnect(); } catch(e) {}
                }, 3000);
            }
        }

        // 5. 断开旧监听器，防止幽灵多重监听
        if (W.__MGGA_MENU_OBSERVER) {
            try { W.__MGGA_MENU_OBSERVER.disconnect(); } catch (e) {}
        }

        var menuObserver = new MutationObserver(function(mutations) {
            for (var m = 0; m < mutations.length; m++) {
                var added = mutations[m].addedNodes;
                for (var a = 0; a < added.length; a++) {
                    var node = added[a];
                    var mEl = getMenuElement(node);
                    if (mEl) {
                        scheduleProcess(mEl);
                    }
                }
            }
        });
        W.__MGGA_MENU_OBSERVER = menuObserver;
        // preload 在 document-start 执行时 body 还不存在，直接 observe 会抛错
        // （表现为控制台 [MGGA] dict inject error），因此延迟到 body 可用再挂载
        var mountMenuObserver = function() {
            if (!document.body) return false;
            try {
                menuObserver.observe(document.body, { childList: true, subtree: true });
                console.log('[MGGA] 浮层菜单即时穿透监听器已升级挂载');
                return true;
            } catch (e) {
                return false;
            }
        };
        if (!mountMenuObserver()) {
            document.addEventListener('DOMContentLoaded', mountMenuObserver, { once: true });
        }

        // 6. 捕获阶段注入全局右键与 kebab 监听，记录目标 CID 并主动调度全量浮层巡检
        function scanAndProcessAllMenus() {
            var menus = document.querySelectorAll('[role="menu"], [data-radix-menu-content], [data-base-ui-focusable]');
            for (var i = 0; i < menus.length; i++) {
                processMenuNode(menus[i]);
            }
        }
        W.__MGGA_SCAN_MENUS = scanAndProcessAllMenus;

        // 核心动态委托：无条件每次热推均覆写更新，确保热重载毫秒级秒变
        W.__MGGA_HANDLE_MENU_TRIGGER = function(e) {
            try {
                var row = e.target && e.target.closest ? e.target.closest('[data-testid="conversation-row-sidebar"][data-cascade-id]') : null;
                if (row) {
                    var cid = row.getAttribute('data-cascade-id');
                    W.__MGGA_LAST_RIGHT_CLICK_CID = cid;

                    // 核心拦截：右键点击会话行时，阻断 Electron 原生黑盒弹窗，转接触发该行 kebab 按钮弹出完整 Web DOM 菜单
                    if (e.type === 'contextmenu') {
                        e.preventDefault();
                        e.stopPropagation();
                        if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();

                        W.__MGGA_CUSTOM_MENU_POS = {
                            x: e.clientX,
                            y: e.clientY,
                            ts: Date.now()
                        };

                        var kebab = row.querySelector('[data-testid="conversation-kebab"]');
                        if (kebab) {
                            kebab.click();
                        }
                        return false;
                    }
                }
            } catch (cidErr) {}
            // 主动高频巡检多帧，彻底斩断 Base UI 延迟渲染漏注入
            [0, 15, 45, 90, 180, 320, 500].forEach(function(delay) {
                setTimeout(scanAndProcessAllMenus, delay);
            });
        };

        if (!W.__MGGA_CONTEXT_MENU_INTERCEPTOR_ACTIVE) {
            W.__MGGA_CONTEXT_MENU_INTERCEPTOR_ACTIVE = true;
            window.addEventListener('contextmenu', function(e) { if (W.__MGGA_HANDLE_MENU_TRIGGER) W.__MGGA_HANDLE_MENU_TRIGGER(e); }, true);
            window.addEventListener('pointerdown', function(e) {
                if (e.button === 2 || (e.target && e.target.closest && (e.target.closest('[data-testid="conversation-kebab"]') || e.target.closest('[data-testid="project-header"]') || e.target.closest('[role="button"]')))) {
                    if (W.__MGGA_HANDLE_MENU_TRIGGER) W.__MGGA_HANDLE_MENU_TRIGGER(e);
                }
            }, true);
        }

        // 7. 批量管理会话专属引擎 (Main World Bridge 挂载版)
        function installBatchManagementHub() {
            if (typeof document === 'undefined') return;

            // 【2026-11-09 单实例仲裁 · 定谳结论，勿回退到 process 判据】
            // CDP 双 context 实测 + asar 直读：运行时是三份引擎对同一份 DOM 写勾选状态——
            //   ① asar 内 dist/preload.js 内联 806KB 冻结旧引擎（process.versions.electron 命中 0，无条件装）；
            //   ② mgga:get-live-patch 把项目 live_patch.js 热载进隔离世界（invoke().then → new Function）；
            //   ③ 调试期 CDP 推到主世界的第三份（reload 即丢失）。
            // 旧守卫 process.versions.electron 实测两个世界恒 falsy（隔离世界无 process、
            // 主世界 process.versions.electron 为空，与痛点台账 P-007 的 11-06 实测一致），
            // 等于从未生效：e944b75 声称的「只装主世界」并未发生。
            // 修法：documentElement 是唯一跨世界共享介质，用它做「唯一安装者」占位；后来者
            //   主动中和本世界残留引擎（断 MO / 清轮询 / 熄模式位 / 哑化桥函数）后退出。
            // 不读 __MGGA_WORLD：第十七轮在 8870 行才赋值，本函数在 6717 行同步执行时仍是 undefined。
            // 说明：热载通道落在隔离世界，是唯一稳定的落点；「Main World Bridge 挂载版」是旧注释的
            //   错误预期，但 DOM 与事件跨世界共享，批量功能在隔离世界同样完整可用。
            // 【2026-11-09 版本化接管 · 冷启动冻结引擎根治，勿删】
            // 实测（scratch/cdp-cold-diag.js）：冷启动主世界跑的是 asar 内 dist/preload.js
            // 内联冻结的旧引擎（__MGGA_ENTER_BATCH_MODE 仍是 if(cid) selectedCids.add(cid) 版）。
            // 磁盘 live_patch.js 虽经 mgga:get-live-patch 热载进隔离世界，却因同世界
            // __MGGA_BATCH_HUB_INSTALLED 已被旧引擎置真而直接 return——引擎改动从未生效。
            // 修法：documentElement 放跨世界共享版本戳，首个到达的新引擎做一次全局接管
            // （撤旧 owner 占位）；随后每个世界各自中和本世界旧 hub（断 MO / 停轮询 /
            // 熄模式位 / 清旧勾框），再走原有单实例仲裁。旧引擎 click 监听有
            // __MGGA_BATCH_CLICK_BOUND 守卫、桥函数按调用时解析，接管后自动指向新实现。
            // >> 以后每改一次批量引擎，必须把 HUB_VER 往前推一位，否则新代码仍被幂等守卫吞掉。
            var HUB_VER = '20261113a';
            var __mggaVerFlag = 'data-mgga-batch-ver';
            var __mggaDe0 = document.documentElement;
            // 2026-11-10 启动自检：documentElement 是跨世界共享介质，把「引擎执行了几次 / 各是什么版本」
            // 记在 DOM 上。P0-2 排查 reload 后发现「已选 N」与归档读到的选中数不一致，
            // 根因疑似同页存在两份引擎实例（各自一个 selectedCids 闭包）。留这个计数便于下次一眼看穿。
            try {
                var __bootPrev = parseInt(__mggaDe0.getAttribute('data-mgga-boot-count') || '0', 10) || 0;
                __mggaDe0.setAttribute('data-mgga-boot-count', String(__bootPrev + 1));
                var __bootVers = (__mggaDe0.getAttribute('data-mgga-boot-vers') || '').split(',').filter(Boolean);
                __bootVers.push(HUB_VER + '#' + (W.__MGGA_BATCH_HUB_INSTALLED ? 're' : 'first'));
                __mggaDe0.setAttribute('data-mgga-boot-vers', __bootVers.join(','));
            } catch (e) { void e; }
            var __mggaDomVer = '';
            try { __mggaDomVer = __mggaDe0.getAttribute(__mggaVerFlag) || ''; } catch (e) { void e; }
            if (__mggaDomVer !== HUB_VER) {
                try { __mggaDe0.setAttribute(__mggaVerFlag, HUB_VER); } catch (e) { void e; }
                try { __mggaDe0.removeAttribute('data-mgga-batch-owner'); } catch (e) { void e; }
                // 版本接管会全局熄模式位，DOM 上的跨世界共享位必须同步清掉，
                // 否则退出批量模式后三菜单仍会误注入。
                try {
                    __mggaDe0.removeAttribute('data-mgga-batch-mode');
                    __mggaDe0.removeAttribute('data-mgga-batch-count');
                } catch (e) { void e; }
            }
            if (W.__MGGA_BATCH_HUB_INSTALLED && W.__MGGA_BATCH_HUB_VER !== HUB_VER) {
                try { if (W.__MGGA_BATCH_MO) W.__MGGA_BATCH_MO.disconnect(); } catch (e) { void e; }
                try { if (W.__MGGA_BATCH_TICK) clearInterval(W.__MGGA_BATCH_TICK); } catch (e) { void e; }
                try { if (W.__MGGA_DOCK_WATCH_TICK) clearInterval(W.__MGGA_DOCK_WATCH_TICK); } catch (e) { void e; }
                W.__MGGA_BATCH_MO = null;
                W.__MGGA_BATCH_TICK = null;
                W.__MGGA_DOCK_WATCH_TICK = null;
                W.__MGGA_BATCH_MODE = false;
                W.__MGGA_BATCH_SELF_WRITE = false;
                W.__MGGA_BATCH_HUB_INSTALLED = false;
                try { document.querySelectorAll('.mgga-batch-checkbox').forEach(function (el) { el.remove(); }); } catch (e) { void e; }
                try { document.querySelectorAll('[data-mgga-selected]').forEach(function (el) { el.removeAttribute('data-mgga-selected'); }); } catch (e) { void e; }
            }
            if (W.__MGGA_BATCH_HUB_INSTALLED) return;   // 同版本热重载幂等，必须早于占位判定
            var __mggaDe = document.documentElement;
            // 归档执行桥的跨世界协议常量：必须放在下方 install 登记调用之前完成初始化，
            // 否则同 world 的 install 会拿到 undefined 事件名/属性名。
            var ARCHIVE_EXEC_REQ = 'mgga:archive-exec';
            var ARCHIVE_EXEC_RESULT = 'mgga:archive-exec-result';
            var ARCHIVE_EXEC_FLAG = 'data-mgga-archive-exec-bridge';
            var ARCHIVE_EXEC_TIMEOUT = 2500;       // 请求方等执行端回执
            var ARCHIVE_EXEC_READY_TIMEOUT = 1000; // 请求方等桥就绪
            var ARCHIVE_EXEC_READY_POLL = 50;      // 桥就绪轮询间隔
            var __mggaExecReqSeq = 0;
            var __mggaOwnerFlag = 'data-mgga-batch-owner';
            var __mggaOwner = null;
            try { __mggaOwner = __mggaDe.getAttribute(__mggaOwnerFlag); } catch (e) { void e; }
            var __mggaIAmOwner = !__mggaOwner;
            if (__mggaIAmOwner) {
                try { __mggaDe.setAttribute(__mggaOwnerFlag, 'hub'); } catch (e) { void e; }
            }
            W.__MGGA_BATCH_OWNER = __mggaIAmOwner;
            W.__MGGA_BATCH_INSTANCE = __mggaIAmOwner ? 'owner' : 'bystander';
            W.__MGGA_BATCH_HUB_INSTALLED = true;
            W.__MGGA_BATCH_HUB_VER = HUB_VER;
            // 每个 world 装载即尝试登记「归档执行桥」：能读到主世界能力的 world 抢到唯一执行端，
            // 其余 world 只保留派发请求能力。必须放在 bystander return 之前，否则旁世界里
            // 能读 props 的那份引擎会错过登记。能力惰性就绪由 install 内部有限延迟补登记兜住。
            try { installArchiveExecBridge(); } catch (e) { void e; }

            // 清掉本世界此前任何一份引擎留下的观察器 / 轮询（含 asar 冻结旧引擎）。
            try {
                if (W.__MGGA_BATCH_MO) { W.__MGGA_BATCH_MO.disconnect(); W.__MGGA_BATCH_MO = null; }
            } catch (e) { void e; }
            try {
                if (W.__MGGA_BATCH_TICK) { clearInterval(W.__MGGA_BATCH_TICK); W.__MGGA_BATCH_TICK = null; }
            } catch (e) { void e; }
            try {
                if (W.__MGGA_BATCH_MO_TIMER) { clearTimeout(W.__MGGA_BATCH_MO_TIMER); W.__MGGA_BATCH_MO_TIMER = null; }
            } catch (e) { void e; }
            // 胶囊条常驻看护定时器（本轮新增）也必须纳入单例清理，遵守坑#25 定时器卫生。
            try {
                if (W.__MGGA_DOCK_WATCH_TICK) { clearInterval(W.__MGGA_DOCK_WATCH_TICK); W.__MGGA_DOCK_WATCH_TICK = null; }
            } catch (e) { void e; }

            if (!__mggaIAmOwner) {
                // 旁世界：熄灭模式位 + 哑化桥函数。旧引擎闭包里的 click 捕获监听不可移除，
                // 但其回调首行是 `if (!W.__MGGA_BATCH_MODE) return;`，模式位常 false 即彻底静默；
                // 菜单注入段也因 ENTER 变 undefined 而不再重复追加批量菜单项。
                W.__MGGA_BATCH_MODE = false;
                W.__MGGA_BATCH_SELF_WRITE = false;
                try { if (document.body) document.body.classList.remove('mgga-batch-active'); } catch (e) { void e; }
                var __mggaBystanderFns = ['__MGGA_ENTER_BATCH_MODE', '__MGGA_EXIT_BATCH_MODE',
                    '__MGGA_TOGGLE_BATCH_CID', '__MGGA_HANDLE_BATCH_ARCHIVE',
                    '__MGGA_HANDLE_BATCH_DELETE', '__MGGA_HANDLE_BATCH_EXPORT',
                    '__MGGA_GET_BATCH_SELECTED_COUNT'];
                for (var __mggaBfi = 0; __mggaBfi < __mggaBystanderFns.length; __mggaBfi++) {
                    W[__mggaBystanderFns[__mggaBfi]] = undefined;
                }
                return;
            }

            var selectedCids = new Set();
            var lastClickedBatchCid = null;
            var isBusy = false;

            function updateBatchCheckboxes() {
                var isMode = Boolean(W.__MGGA_BATCH_MODE);
                // 官方 React 重渲染可能把插在官方容器里的外部 dock 摘掉；这里幂等补回，
                // 保证「全选 / 归档 / 退出」胶囊条在批量模式全程可见，不必再触发一次对账。
                if (isMode && !document.getElementById('mgga-batch-dock')) {
                    try { renderBatchDock(); } catch (e) { void e; }
                }
                // 模式位由 owner 世界独占写入：bystander / asar 冻结旧引擎不得覆盖。
                // 冷启动实勘 body class 为 true 但 modeAttr 为 null，就是旧引擎进模式留下的空档。
                if (W.__MGGA_BATCH_OWNER === true) {
                    try {
                        document.documentElement.setAttribute('data-mgga-batch-mode', isMode ? '1' : '0');
                    } catch (e) { void e; }
                }
                var rows = document.querySelectorAll('[data-testid="conversation-row-sidebar"][data-cascade-id]');
                for (var i = 0; i < rows.length; i++) {
                    var row = rows[i];
                    var cid = row.getAttribute('data-cascade-id');
                    var isSelected = cid ? selectedCids.has(cid) : false;

                    if (isMode) {
                        // 2026-11-09 闪烁终修②：选中态只写在我们自己创建的勾框元素上。
                        // 旧实现把 data-mgga-selected 写在官方行 DOM 上，React 每次重渲染都会
                        // 摘掉它 → CSS 勾先灭、MO 再补回来 → 肉眼「乱闪」。现在官方行上不再
                        // 有任何我们依赖的属性；顺手清掉历史 / 旧引擎残留的该属性。
                        if (row.hasAttribute('data-mgga-selected')) {
                            row.removeAttribute('data-mgga-selected');
                        }
                        var cb = row.querySelector('.mgga-batch-checkbox');
                        if (!cb) {
                            cb = document.createElement('div');
                            cb.className = 'mgga-batch-checkbox';
                            row.appendChild(cb);
                        }
                        // 旧冻结引擎可能在勾框里塞过内联 SVG 白勾；清一次，确保
                        // 视觉上只剩纯 CSS ::after 这一个勾（条件写，不产生常态 DOM 写）。
                        if (cb.childNodes.length) {
                            while (cb.firstChild) cb.removeChild(cb.firstChild);
                        }
                        var wantChecked = isSelected ? 'true' : 'false';
                        if (cb.getAttribute('data-mgga-checked') !== wantChecked) {
                            cb.setAttribute('data-mgga-checked', wantChecked);
                        }
                    } else {
                        if (row.hasAttribute('data-mgga-selected')) {
                            row.removeAttribute('data-mgga-selected');
                        }
                        var oldCb = row.querySelector('.mgga-batch-checkbox');
                        if (oldCb) oldCb.remove();
                    }
                }
                updateBatchCountUI();
            }

            function updateBatchCountUI() {
                var countEl = document.getElementById('mgga-batch-count');
                var next = String(selectedCids.size);
                if (countEl) {
                    // 2026-11-10：数字真变了才重播一次弹跳（同一值反复写会一直闪）。
                    // 用 animation 重排技巧（先 none 再强制 reflow 再赋值）触发一次性 keyframes。
                    if (countEl.textContent !== next) {
                        countEl.textContent = next;
                        try {
                            countEl.style.animation = 'none';
                            void countEl.offsetWidth;
                            countEl.style.animation = 'mgga-count-pop 0.32s cubic-bezier(0.2, 0.9, 0.25, 1)';
                        } catch (e) { void e; }
                    }
                }
                // 跨世界共享计数：菜单增强在 bystander 世界读不到桥函数，从这里读 DOM 属性。
                try {
                    document.documentElement.setAttribute('data-mgga-batch-count', next);
                } catch (e) { void e; }
                // 下一帧再核对一次：asar 旧引擎若仍持有别的 dock 计数元素 copy，
                // 会在同一拍把文案写回它自己的数字；这里纠正一次，用户看不到「勾 3 显示 1」。
                try {
                    requestAnimationFrame(function () {
                        var el2 = document.getElementById('mgga-batch-count');
                        if (el2 && el2.textContent !== next) el2.textContent = next;
                    });
                } catch (e) { void e; }
            }

            function showBatchToast(msg) {
                var old = document.getElementById('mgga-batch-toast');
                if (old) old.remove();
                var t = document.createElement('div');
                t.id = 'mgga-batch-toast';
                t.style.cssText = 'position:fixed;bottom:80px;left:50%;transform:translateX(-50%);z-index:999999;background:rgba(24,24,27,0.92);border:1px solid rgba(255,255,255,0.18);color:#fff;padding:8px 16px;border-radius:8px;font-size:13px;box-shadow:0 10px 20px rgba(0,0,0,0.4);backdrop-filter:blur(8px);pointer-events:none;animation:mgga-dock-slide-up 0.2s ease;';
                t.textContent = msg;
                document.body.appendChild(t);
                setTimeout(function() { if (t.parentNode) t.remove(); }, 2500);
            }

            function setDockBusy(busy, text) {
                isBusy = Boolean(busy);
                var dock = document.getElementById('mgga-batch-dock');
                if (!dock) return;
                // 2026-11-10：批量执行期间给一个「中止」键（P1-2）。长批量不该只能等它跑完。
                var abortBtn = dock.querySelector('#mgga-batch-abort');
                if (isBusy && !abortBtn) {
                    abortBtn = document.createElement('button');
                    abortBtn.type = 'button';
                    abortBtn.className = 'mgga-batch-btn';
                    abortBtn.id = 'mgga-batch-abort';
                    abortBtn.textContent = '中止';
                    abortBtn.onclick = function () { W.__MGGA_BATCH_ABORT = true; };
                    var anchorBtn = dock.querySelector('#mgga-batch-exit');
                    if (anchorBtn && anchorBtn.parentNode) anchorBtn.parentNode.insertBefore(abortBtn, anchorBtn);
                    else dock.appendChild(abortBtn);
                } else if (!isBusy && abortBtn) {
                    abortBtn.remove();
                }
                var btns = dock.querySelectorAll('.mgga-batch-btn');
                btns.forEach(function(b) { if (b.id !== 'mgga-batch-abort') b.disabled = isBusy; });
                var info = dock.querySelector('.mgga-batch-info');
                if (info && text) {
                    info.innerHTML = '<span>' + text + '</span>';
                } else if (info) {
                    info.innerHTML = '<span>已选 <strong id="mgga-batch-count">' + selectedCids.size + '</strong> 项</span>';
                }
            }

            function selectAllVisibleRows() {
                var rows = document.querySelectorAll('[data-testid="conversation-row-sidebar"][data-cascade-id]');
                rows.forEach(function(r) {
                    var cid = r.getAttribute('data-cascade-id');
                    if (cid) selectedCids.add(cid);
                });
                W.__MGGA_BATCH_SELF_WRITE = true;
                updateBatchCheckboxes();
            }

            function invertBatchSelection() {
                var rows = document.querySelectorAll('[data-testid="conversation-row-sidebar"][data-cascade-id]');
                rows.forEach(function(r) {
                    var cid = r.getAttribute('data-cascade-id');
                    if (!cid) return;
                    if (selectedCids.has(cid)) selectedCids.delete(cid);
                    else selectedCids.add(cid);
                });
                lastClickedBatchCid = null;
                W.__MGGA_BATCH_SELF_WRITE = true;
                updateBatchCheckboxes();
            }

            // 接管既有 dock（冷启动时通常是 asar 内联旧引擎建的 6 键版）。
            // 为什么必须接管：dock 的按钮 onclick 绑在「创建它的那个闭包」上，旧引擎的闭包有自己的
            // selectedCids 和「只写 textContent」的计数函数 —— 不接管就是两套状态各说各话。
            // 接管只改 6 个按钮的 onclick（都是普通 DOM 按钮，不是 React 节点，可安全重绑），
            // 不动 DOM 结构与文案，因此旧引擎的版式/图标全部保留。
            function adoptExistingDock(dock) {
                if (!dock || dock.getAttribute('data-mgga-dock-owned') === '1') return false;
                dock.setAttribute('data-mgga-dock-owned', '1');
                var bind = function (id, fn) {
                    var el = dock.querySelector('#' + id);
                    if (el) el.onclick = fn;
                };
                bind('mgga-batch-select-all', selectAllVisibleRows);
                bind('mgga-batch-invert', invertBatchSelection);
                bind('mgga-batch-export', function () { W.__MGGA_HANDLE_BATCH_EXPORT(); });
                bind('mgga-batch-archive', function () { handleBatchArchive(); });
                bind('mgga-batch-delete', function () { handleBatchDelete(); });
                bind('mgga-batch-exit', function () { W.__MGGA_EXIT_BATCH_MODE(); });
                try { updateBatchCountUI(); } catch (e) { void e; }
                return true;
            }

            function renderBatchDock() {
                var existing = document.getElementById('mgga-batch-dock');
                if (existing) return;

                // 挂载点三级兜底：官方 testid → 会话行的共同父容器 → fixed 贴侧栏顶部。
                // 旧实现只认 [data-testid="conversation-list-sidebar"]，找不到就挂 body 且 left:50%，
                // 胶囊条跑到整窗顶部正中、被顶栏盖住，侧栏里根本看不见 —— 安报「找不到批量归档」。
                var list = document.querySelector('[data-testid="conversation-list-sidebar"]');
                var mountAt = null;
                var anchor = null;
                if (list) {
                    // 必须插进 list 内部：list 是绝对定位的侧栏浮层，其 parentElement 是 BODY。
                    // 把 dock 插到 BODY 等于扔进普通文档流 —— CDP 实勘 dockRect
                    // x=4 / y=948 / w=1182（整窗宽、页面底部），DOM 里存在但侧栏里永远看不见。
                    mountAt = list;
                    anchor = list.firstElementChild;
                } else {
                    var anyRow = document.querySelector('[data-testid="conversation-row-sidebar"]');
                    var p = anyRow ? anyRow.parentElement : null;
                    while (p && p !== document.body && p.parentElement &&
                           p.querySelectorAll('[data-testid="conversation-row-sidebar"]').length < 2) {
                        p = p.parentElement;
                    }
                    if (p && p !== document.body &&
                        p.querySelectorAll('[data-testid="conversation-row-sidebar"]').length >= 2) {
                        mountAt = p;
                        anchor = p.firstElementChild;
                    }
                }

                var dock = document.createElement('div');
                dock.id = 'mgga-batch-dock';
                dock.setAttribute('data-mgga-dock-owned', '1');
                // 2026-11-08 安评审二轮：拥挤→瘦身。3 键版：全选/归档/退出；删除与导出移入
                // 批量模式右键菜单（见 menuEl 注入段），计数并成左侧一枚紧凑徽标。
                // 11-08 三修：徽标只写了个数字，实勘「1」孤零零挂在左边，看不出是选中数 —— 补回量词。
                // 2026-11-10：补回 反选 / 导出 / 批量删除 三键。冷启动常见的是 asar 旧引擎先建 6 键版，
                // 一旦本引擎自己建 dock（旧引擎没抢到），用户不能因此少三个功能；版式由 CSS 的
                // :has(nth-child(4)) 分支接管为 3×2 等宽格，与旧引擎版完全一致。
                dock.innerHTML =
                    '<span class="mgga-batch-info">已选<strong id="mgga-batch-count">' + selectedCids.size + '</strong>项</span>' +
                    '<div class="mgga-batch-actions" style="display:flex;align-items:center;gap:2px;">' +
                    '<button type="button" class="mgga-batch-btn" id="mgga-batch-select-all">全选</button>' +
                    '<button type="button" class="mgga-batch-btn" id="mgga-batch-invert">反选</button>' +
                    '<button type="button" class="mgga-batch-btn mgga-batch-btn-exit" id="mgga-batch-exit">退出</button>' +
                    '<button type="button" class="mgga-batch-btn" id="mgga-batch-export">' +
                    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M7 11l5 5 5-5"/><path d="M4 20h16"/></svg>导出</button>' +
                    '<button type="button" class="mgga-batch-btn" id="mgga-batch-archive">' +
                    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="4" rx="1.2"/><path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/></svg>归档</button>' +
                    '<button type="button" class="mgga-batch-btn mgga-batch-btn-danger" id="mgga-batch-delete">' +
                    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M9 7V5h6v2"/><path d="M6 7l1 13h10l1-13"/></svg>删除</button>' +
                    '</div>';

                if (mountAt) {
                    // 紧贴列表顶（insertBefore 第一个子节点）；anchor 为 null 时即 appendChild。
                    dock.removeAttribute('data-mgga-dock-fallback');
                    mountAt.insertBefore(dock, anchor);
                } else {
                    // 官方容器全找不到：按第一行会话的物理位置，把胶囊条钉在侧栏顶部。
                    dock.setAttribute('data-mgga-dock-fallback', '1');
                    var firstRow = document.querySelector('[data-testid="conversation-row-sidebar"]');
                    var r = firstRow ? firstRow.getBoundingClientRect() : null;
                    var dw = r && r.width > 120 ? Math.round(r.width + 4) : 268;
                    var dl = r && r.left > 0 ? Math.max(4, Math.round(r.left - 4)) : 8;
                    dock.style.setProperty('--mgga-dock-w', dw + 'px');
                    dock.style.setProperty('--mgga-dock-l', dl + 'px');
                    document.body.appendChild(dock);
                }

                // 可见性自检：sticky 挂进官方容器后若被 overflow 裁掉 / 落在视口外，
                // 自动降级为「贴侧栏顶部 fixed」。CDP 只查 dock 存在会误判成功，用户肉眼才是判据。
                setTimeout(function () {
                    if (!dock.isConnected) return;  // 被 React 摘掉交给 1s 常驻看护重建
                    if (dock.getAttribute('data-mgga-dock-fallback') === '1') return;
                    var rowRef = document.querySelector('[data-testid="conversation-row-sidebar"]');
                    var rr = rowRef ? rowRef.getBoundingClientRect() : null;
                    var sideW = rr && rr.width > 120 ? rr.width : 260;
                    var b = dock.getBoundingClientRect();
                    // 不只判「在视口内」：必须同时落在侧栏宽度内、且靠近列表顶部。
                    // 旧自检只看视口，把 y=948 / w=1182 的整窗底条判成可见 → 用户依旧找不到归档。
                    var visible = b.width > 100 && b.width < sideW * 1.6 &&
                        b.height > 10 && b.top >= 0 && b.top < (window.innerHeight || 900) * 0.6 &&
                        b.left >= 0 && b.left < sideW * 1.3;
                    if (visible) return;
                    dock.style.setProperty('--mgga-dock-w', Math.round(sideW) + 'px');
                    dock.style.setProperty('--mgga-dock-l', (rr && rr.left > 0 ? Math.max(4, Math.round(rr.left - 4)) : 8) + 'px');
                    dock.style.setProperty('--mgga-dock-t', (rr ? Math.min(140, Math.max(44, Math.round(rr.top - 32))) : 44) + 'px');
                    dock.setAttribute('data-mgga-dock-fallback', '1');
                    document.body.appendChild(dock);
                }, 150);

                dock.querySelector('#mgga-batch-select-all').onclick = selectAllVisibleRows;
                dock.querySelector('#mgga-batch-invert').onclick = invertBatchSelection;

                // 2026-11-08 瘦身二轮：删除/导出已移入批量模式右键菜单，此处只绑 3 键
                // 2026-11-10：补回 6 键，与 asar 旧引擎版对齐（见上方 innerHTML 注释）
                dock.querySelector('#mgga-batch-archive').onclick = handleBatchArchive;
                dock.querySelector('#mgga-batch-export').onclick = function () { W.__MGGA_HANDLE_BATCH_EXPORT(); };
                dock.querySelector('#mgga-batch-delete').onclick = function () { handleBatchDelete(); };
                dock.querySelector('#mgga-batch-exit').onclick = function() {
                    W.__MGGA_EXIT_BATCH_MODE();
                };
            }

            function removeBatchDock() {
                var dock = document.getElementById('mgga-batch-dock');
                if (dock) dock.remove();
            }

            function showBatchConfirmModal(msg) {
                return new Promise(function(resolve) {
                    var overlay = document.createElement('div');
                    overlay.id = 'mgga-batch-modal-overlay';
                    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.65);z-index:999999;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(4px);';
                    var modal = document.createElement('div');
                    modal.style.cssText = 'background:#18181b;border:1px solid rgba(255,255,255,0.15);border-radius:12px;padding:20px;max-width:400px;width:90%;box-shadow:0 20px 25px -5px rgba(0,0,0,0.5);color:#fafafa;font-family:inherit;';
                    modal.innerHTML = '<h3 style="margin:0 0 8px 0;font-size:16px;font-weight:600;">批量删除确认</h3>' +
                        '<p style="margin:0 0 20px 0;font-size:13px;color:rgba(255,255,255,0.7);line-height:1.5;">' + msg + '</p>' +
                        '<div style="display:flex;justify-content:flex-end;gap:8px;">' +
                        '<button type="button" id="mgga-modal-cancel" style="padding:6px 14px;border-radius:6px;border:1px solid rgba(255,255,255,0.15);background:transparent;color:inherit;cursor:pointer;font-size:13px;">取消</button>' +
                        '<button type="button" id="mgga-modal-confirm" style="padding:6px 14px;border-radius:6px;border:none;background:#ef4444;color:#fff;cursor:pointer;font-size:13px;font-weight:600;">确认删除</button>' +
                        '</div>';
                    overlay.appendChild(modal);
                    document.body.appendChild(overlay);

                    modal.querySelector('#mgga-modal-cancel').onclick = function() {
                        overlay.remove();
                        resolve(false);
                    };
                    modal.querySelector('#mgga-modal-confirm').onclick = function() {
                        overlay.remove();
                        resolve(true);
                    };
                });
            }

            // 打开某行的 kebab 菜单（2026-11-08 实测定谳：必须完整 6 事件指针序列，
            // 仅 pointerdown+click 两事件开不了 Radix 菜单 → 曾致批量归档/删除假成功）
            async function openRowKebabMenu(kebab) {
                kebab.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, cancelable: true }));
                kebab.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, pointerId: 1, isPrimary: true }));
                kebab.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
                kebab.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, cancelable: true, pointerId: 1, isPrimary: true }));
                kebab.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, cancelable: true }));
                kebab.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
                await new Promise(function(r) { setTimeout(r, 120); });
                return Boolean(document.querySelector('[role="menu"]'));
            }

            async function executeDeleteOne(cid) {
                var row = document.querySelector('[data-testid="conversation-row-sidebar"][data-cascade-id="' + cid + '"]');
                if (!row) {
                    var allRows = Array.from(document.querySelectorAll('[data-testid="conversation-row-sidebar"][data-cascade-id]'));
                    for (var r = 0; r < allRows.length; r++) {
                        if (allRows[r].getAttribute('data-cascade-id') === cid) { row = allRows[r]; break; }
                    }
                }
                if (!row) return false;
                try { row.scrollIntoView({ block: 'nearest' }); } catch(e) {}

                var kebab = row.querySelector('[data-testid="conversation-kebab"]') || row.querySelector('button');
                if (!kebab) return false;

                var menuOpen = await openRowKebabMenu(kebab);

                var deleteItem = document.querySelector('[data-testid="conversation-delete-menu-item"]');
                if (!menuOpen || !deleteItem) {
                    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
                    return false;
                }
                deleteItem.click();
                await new Promise(function(r) { setTimeout(r, 60); });

                var confirmBtn = document.querySelector('[data-testid="confirm-delete-conversation"]');
                if (!confirmBtn) {
                    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
                    return false;
                }
                confirmBtn.click();
                await new Promise(function(r) { setTimeout(r, 120); });
                return true;
            }

            // ---------------------------------------------------------------
            // 归档通道能力层（2026-11-10 · P0 收尾）
            // 11-09 的做法是「CDP 从 React 闭包取出官方 v() 挂到 window.__MGGA_ARCHIVE_V」。
            // 这条路只在启动器跑到 §7 时才成立；页面一 reload 或直接双击 exe，通道就没了，
            // executeArchiveOne 会静默退化回 DOM 点击链（8s 桥超时 + 2.5s 轮询/条）。
            // 11-10 实测新证据（tools/probe_archive_v.js，主世界 Runtime.evaluate）：
            //   · 补丁所在的世界**能**读到 __reactProps$xxx（11-09「隔离世界读不到」只对隔离世界成立）；
            //   · 会话行归档按钮 onClick = Tc=>{m(HISTORY_ITEM_ARCHIVE,"archive_button"); X(Tc)}，
            //     用一个普通对象当事件直接调 props.onClick，官方 X 链（P 写库 + h 跳转 + toast）照跑；
            //   · 实测 28ms 内 trajectorySummaries.indexes.archived[cid] 翻 true，零 CDP 依赖。
            // 结论：归档不再需要「预挂通道」，能力按需自举 —— 三个隐含前提（启动器/reload/节点）
            // 里前两个直接消失。
            // ---------------------------------------------------------------
            function readArchived(cid) {
                try {
                    var st = W.__MGGA_CACHED_STORE && W.__MGGA_CACHED_STORE.getState();
                    var ix = st && st.trajectorySummaries && st.trajectorySummaries.indexes
                        ? st.trajectorySummaries.indexes.archived : null;
                    return !!(ix && ix[cid] === true);
                } catch (e) { return false; }
            }

            // 每轮重新 getState()：Redux 不可变更新会替换 indexes.archived，缓存旧引用读不到新值。
            async function waitArchived(cid, timeoutMs) {
                var deadline = Date.now() + (timeoutMs || 1200);
                while (Date.now() < deadline) {
                    if (readArchived(cid)) return true;
                    await new Promise(function (r) { setTimeout(r, 50); });
                }
                return readArchived(cid);
            }

            function findRow(cid) {
                var row = document.querySelector('[data-testid="conversation-row-sidebar"][data-cascade-id="' + cid + '"]');
                if (row) return row;
                var rows = document.querySelectorAll('[data-testid="conversation-row-sidebar"][data-cascade-id]');
                for (var i = 0; i < rows.length; i++) {
                    if (rows[i].getAttribute('data-cascade-id') === cid) return rows[i];
                }
                return null;
            }

            // 当前可用的归档通道：direct（已挂官方 v()）/ inline（可自举行内按钮）/ bridge（跨世界桥）/ none
            function archiveChannelStatus() {
                try {
                    if (typeof W.__MGGA_ARCHIVE_V === 'function') return 'direct';
                    var row = document.querySelector('[data-testid="conversation-row-sidebar"][data-cascade-id]');
                    var btn = row ? row.querySelector('[data-testid="conversation-archive-button"]') : null;
                    if (btn) {
                        var pk0 = Object.keys(btn).find(function (k) { return k.indexOf('__reactProps') === 0; });
                        if (pk0 && btn[pk0] && typeof btn[pk0].onClick === 'function') return 'inline';
                    }
                    if (document.documentElement.getAttribute('data-mgga-archive-v-bridge') === '1') return 'bridge';
                } catch (e) { void e; }
                return 'none';
            }

            // 自举：直调官方归档按钮的 React onClick —— 等价于用户手点（含 X 链副作用），零 CDP。
            async function archiveByRowOnClick(cid) {
                var row = findRow(cid);
                if (!row) return false;
                try { row.scrollIntoView({ block: 'nearest' }); } catch (e) { void e; }
                var btn = row.querySelector('[data-testid="conversation-archive-button"]');
                if (!btn) return false;
                var pk = Object.keys(btn).find(function (k) { return k.indexOf('__reactProps') === 0; });
                var props = pk ? btn[pk] : null;
                if (!props || typeof props.onClick !== 'function') return false;
                try {
                    props.onClick({
                        stopPropagation: function () {},
                        preventDefault: function () {},
                        currentTarget: btn,
                        target: btn,
                        nativeEvent: { stopPropagation: function () {} }
                    });
                } catch (e) { return false; }
                return await waitArchived(cid, 1500);
            }

            async function executeArchiveOne(cid) {
                if (!cid) return false;

                // A. 已挂载官方 v()：最快，且不会触发「归档当前会话→跳首页」，批量里不乱跳。
                if (typeof W.__MGGA_ARCHIVE_V === 'function') {
                    try {
                        var vRes = await W.__MGGA_ARCHIVE_V({
                            cascadeId: cid,
                            annotations: { archived: true },
                            onError: { action: 'archive' }
                        });
                        if (vRes && vRes.ok) {
                            // P1-3 双判据：vRes.ok 只代表服务端受理，索引回写才代表用户看得见的状态。
                            if (await waitArchived(cid, 1200)) return true;
                            W.__MGGA_ARCHIVE_PENDING = (W.__MGGA_ARCHIVE_PENDING || 0) + 1;
                            return true;
                        }
                    } catch (e) { void e; }
                }

                // B. 自举：直调行内归档按钮 React onClick（11-10 实测 28ms 落地，不依赖启动器/reload）
                if (await archiveByRowOnClick(cid)) return true;

                // C. 跨世界桥：只在桥确实注册过时才等，避免白等 8s
                if (document.documentElement.getAttribute('data-mgga-archive-v-bridge') === '1') {

                    // 2026-11-09 审查修复：owner 可能落在 Electron Isolated Context（P-007S 定谳），
                    // 那里读不到主世界 window 上的 __MGGA_ARCHIVE_V，改走共享 document 的 CustomEvent 桥接：
                    // tools/mount_archive_v.js 注册 mgga:archive-v-call 监听、调官方函数、回传
                    // mgga:archive-v-result。detail 只用字符串（跨 world 不传对象）。
                    // 2026-11-10：超时 8000 → 2500。桥接只是第三顺位兜底，白等 8s 会把批量拖成分钟级。
                    try {
                        var bridgeOk = await new Promise(function (resolve) {
                            var settled = false;
                            var timer = setTimeout(function () {
                                if (settled) return;
                                settled = true;
                                document.removeEventListener('mgga:archive-v-result', onResult);
                                resolve(false);
                            }, 2500);
                            function onResult(ev) {
                                var d = ev && ev.detail;
                                if (typeof d !== 'string' || d.indexOf(cid + '|') !== 0 || settled) return;
                                settled = true;
                                clearTimeout(timer);
                                document.removeEventListener('mgga:archive-v-result', onResult);
                                resolve(d === cid + '|1');
                            }
                            document.addEventListener('mgga:archive-v-result', onResult);
                            document.dispatchEvent(new CustomEvent('mgga:archive-v-call', { detail: cid }));
                        });
                        if (bridgeOk) return true;
                    } catch (e) { void e; }
                }

                var row = findRow(cid);
                if (!row) return false;
                try { row.scrollIntoView({ block: 'nearest' }); } catch(e) {}

                // D. 元素 click + 短轮询：官方改版（props 读不到但 DOM 还在）时的最后兜底。
                // 判据只认 store 索引，拿不到 store 就如实失败，绝不盲报成功（11-09 定谳）。
                // 2026-11-10：轮询 2.5s → 900ms。合成 click 走不通 X→P→v 已定谳，
                // 多等只会把批量拖长；真需要桥的路由 C 段兜。
                var direct = row.querySelector('[data-testid="conversation-archive-button"]');
                if (direct) {
                    if (!W.__MGGA_CACHED_STORE) return false;
                    try { direct.click(); } catch (e) { void e; }
                    if (await waitArchived(cid, 900)) return true;
                    return false;
                }

                // 兜底：官方改版拿掉行内按钮时才回退到 kebab 菜单路径（原实现逐字保留）。
                var kebab = row.querySelector('[data-testid="conversation-kebab"]') || row.querySelector('button');
                if (!kebab) return false;

                var menuOpen = await openRowKebabMenu(kebab);

                var archiveItem = document.querySelector('[data-testid="conversation-archive-menu-item"]');
                if (!menuOpen || !archiveItem) {
                    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
                    return false;
                }
                archiveItem.click();
                await new Promise(function(r) { setTimeout(r, 80); });
                return true;
            }

            // ---------------------------------------------------------------
            // 归档执行桥（2026-11-10g · 跨世界委托，根治「整批 0 条」）
            // 2.31.0 实测：补丁被装进 3 份引擎，dock 由先到的 world 独占绑定
            // （renderBatchDock 见 existing 即 return），归档 handler 常落在隔离世界 ——
            // 那里读不到 __reactProps$ / __MGGA_CACHED_STORE，archiveChannelStatus()==='none'，
            // 旧逻辑当场 toast + return，整批 0 条。修法：document 是唯一跨世界共享介质，
            // 能读到主世界能力的 world 登记唯一执行端，其余 world 把逐条归档委托给它。
            // detail 走 JSON 字符串：沿用既有 mgga:archive-v-* / mgga:batch-action 桥的经验，
            // 跨 world 不传 JS 对象（对象 detail 在另一 world 读不到），只传 primitive。
            // ---------------------------------------------------------------

            // 兼容两种 detail：字符串（JSON，跨 world 安全）或对象（同 world 直传）。
            function parseArchiveExecDetail(d) {
                if (!d) return null;
                if (typeof d === 'string') {
                    try { return JSON.parse(d); } catch (e) { return null; }
                }
                if (typeof d === 'object') return d;
                return null;
            }

            // 本 world 是否具备「主世界归档能力」：以能力探测为准（不用 W.__MGGA_WORLD ——
            // 主世界那份在 8650 后中断，该键 absent；data-mgga-world 也只是隔离世界的首次占位）。
            // store object / #root.__reactContainer$ / 归档按钮 __reactProps$ 任一成立即认为可注册。
            function canExecArchiveHere() {
                try {
                    if (typeof W.__MGGA_CACHED_STORE === 'object' && W.__MGGA_CACHED_STORE &&
                        typeof W.__MGGA_CACHED_STORE.getState === 'function') return true;
                } catch (e) { void e; }
                try {
                    var root = document.getElementById('root');
                    if (root && Object.keys(root).some(function (k) { return k.indexOf('__reactContainer$') === 0; })) return true;
                } catch (e) { void e; }
                try {
                    var row = document.querySelector('[data-testid="conversation-row-sidebar"][data-cascade-id]');
                    var btn = row ? row.querySelector('[data-testid="conversation-archive-button"]') : null;
                    if (!btn) return false;
                    var pk = Object.keys(btn).find(function (k) { return k.indexOf('__reactProps$') === 0; });
                    return !!(pk && btn[pk] && typeof btn[pk].onClick === 'function');
                } catch (e) { return false; }
            }

            // 能力惰性就绪的补登记：每 400ms 重试一次 install，最多 8 次（3.2s 覆盖）。
            // per-world guard 保证一个 world 只挂一条重试链；一次性 setTimeout、次数有界（坑#25）。
            // 主世界由此在请求方等待桥就绪（最多 1000ms）的窗口内有机会完成注册。
            function scheduleArchiveExecBridgeRetry() {
                if (W.__MGGA_ARCHIVE_EXEC_BRIDGE_RETRY_BOUND) return;
                W.__MGGA_ARCHIVE_EXEC_BRIDGE_RETRY_BOUND = true;
                (function retry(n) {
                    if (n <= 0 || W.__MGGA_ARCHIVE_EXEC_BRIDGE_READY === true) return;
                    setTimeout(function () {
                        try { installArchiveExecBridge(); } catch (e) { void e; }
                        if (W.__MGGA_ARCHIVE_EXEC_BRIDGE_READY !== true) retry(n - 1);
                    }, 400);
                })(8);
            }

            // 幂等登记执行端：共享 DOM 属性做「唯一执行端」占位 + 就绪信号；
            // per-world READY/LISTENER 防重复 addEventListener。不满足能力的 world 不登记、不占位，
            // 但仍可派发请求。安装时 / 桥就绪轮询 / 归档入口三处均会调用本函数。
            function installArchiveExecBridge() {
                var de = document.documentElement;
                var flagOn = de.getAttribute(ARCHIVE_EXEC_FLAG) === '1';
                if (W.__MGGA_ARCHIVE_EXEC_BRIDGE_READY === true && flagOn) return true;
                if (!canExecArchiveHere()) {
                    scheduleArchiveExecBridgeRetry();      // 能力后来才就绪 → 补登记
                    return flagOn;                          // 无能力：只回报「是否已存在执行端」
                }
                if (flagOn) {                              // 另一 world 已抢到唯一执行端
                    W.__MGGA_ARCHIVE_EXEC_BRIDGE_READY = true;
                    return true;
                }
                try { de.setAttribute(ARCHIVE_EXEC_FLAG, '1'); } catch (e) { void e; }
                if (!W.__MGGA_ARCHIVE_EXEC_BRIDGE_LISTENER) {
                    W.__MGGA_ARCHIVE_EXEC_BRIDGE_LISTENER = true;
                    document.addEventListener(ARCHIVE_EXEC_REQ, function (ev) {
                        var d = parseArchiveExecDetail(ev && ev.detail);
                        if (!d || !d.cid || !d.requestId) return;
                        // 只有登记为执行端的 world 才响应，避免多 world 重复执行 / 矛盾 toast。
                        if (W.__MGGA_ARCHIVE_EXEC_BRIDGE_IS_EXEC !== true) return;
                        // 强制从能读 props 的 B 级起步；失败再复用 executeArchiveOne 的 A/C/D/E
                        // 降级（A 级 v() 两 world 实测 undefined）。成功判据 waitArchived 由本执行端
                        // （有 store）判定后回传请求方，请求方不碰 W.__MGGA_CACHED_STORE。
                        archiveByRowOnClick(d.cid).then(function (okB) {
                            return okB ? true : executeArchiveOne(d.cid);
                        }).then(function (ok) {
                            document.dispatchEvent(new CustomEvent(ARCHIVE_EXEC_RESULT, {
                                detail: JSON.stringify({ requestId: d.requestId, ok: !!ok, reason: ok ? 'ok' : 'exec failed' })
                            }));
                        }).catch(function () {
                            document.dispatchEvent(new CustomEvent(ARCHIVE_EXEC_RESULT, {
                                detail: JSON.stringify({ requestId: d.requestId, ok: false, reason: 'exec exception' })
                            }));
                        });
                    });
                }
                W.__MGGA_ARCHIVE_EXEC_BRIDGE_IS_EXEC = true;
                W.__MGGA_ARCHIVE_EXEC_BRIDGE_READY = true;
                return true;
            }

            // 请求方：逐条委托执行端，等回执。每个 requestId 只 resolve 一次（settled + 移除监听），
            // 2500ms 无果 → {ok:false, reason:'bridge timeout'}。成功判据完全由执行端回传，
            // 请求方（隔离世界）不碰 W.__MGGA_CACHED_STORE。
            function archiveViaBridge(cid) {
                return new Promise(function (resolve) {
                    var requestId = Date.now().toString(36) + '-' + (++__mggaExecReqSeq) + '-' +
                        Math.random().toString(36).slice(2, 8);
                    var settled = false;
                    var timer = setTimeout(function () {
                        if (settled) return;
                        settled = true;
                        document.removeEventListener(ARCHIVE_EXEC_RESULT, onResult);
                        resolve({ ok: false, reason: 'bridge timeout' });
                    }, ARCHIVE_EXEC_TIMEOUT);
                    function onResult(ev) {
                        var d = parseArchiveExecDetail(ev && ev.detail);
                        if (settled || !d || d.requestId !== requestId) return;
                        settled = true;
                        clearTimeout(timer);
                        document.removeEventListener(ARCHIVE_EXEC_RESULT, onResult);
                        resolve({ ok: !!d.ok, reason: d.reason || (d.ok ? 'ok' : 'exec failed') });
                    }
                    document.addEventListener(ARCHIVE_EXEC_RESULT, onResult);
                    document.dispatchEvent(new CustomEvent(ARCHIVE_EXEC_REQ, {
                        detail: JSON.stringify({ cid: cid, requestId: requestId })
                    }));
                });
            }

            // 请求方容忍「桥暂未就绪」：隔离世界先 boot、先建 dock，主世界执行端注册更晚。
            // 每 50ms 轮询共享 documentElement 上的就绪标记，最多 1000ms；期间顺带再尝试登记
            // 本 world 的执行端（能力就绪即可抢占位）。超时返回 false，由调用方给出如实 toast。
            function waitForArchiveExecBridge(timeoutMs) {
                return new Promise(function (resolve) {
                    var deadline = Date.now() + (timeoutMs || ARCHIVE_EXEC_READY_TIMEOUT);
                    (function poll() {
                        if (document.documentElement.getAttribute(ARCHIVE_EXEC_FLAG) === '1') { resolve(true); return; }
                        try { installArchiveExecBridge(); } catch (e) { void e; }
                        if (Date.now() >= deadline) { resolve(false); return; }
                        setTimeout(poll, ARCHIVE_EXEC_READY_POLL);
                    })();
                });
            }

            // 通道未就绪时给出可诊断的能力快照，避免又一次「无提示 0 条」。
            function describeArchiveExecCapability() {
                var storeOk = false, rootOk = false, propsOk = false;
                try {
                    storeOk = !!(typeof W.__MGGA_CACHED_STORE === 'object' && W.__MGGA_CACHED_STORE &&
                        typeof W.__MGGA_CACHED_STORE.getState === 'function');
                } catch (e) { void e; }
                try {
                    var root = document.getElementById('root');
                    rootOk = !!(root && Object.keys(root).some(function (k) { return k.indexOf('__reactContainer$') === 0; }));
                } catch (e) { void e; }
                try {
                    var row = document.querySelector('[data-testid="conversation-row-sidebar"][data-cascade-id]');
                    var btn = row ? row.querySelector('[data-testid="conversation-archive-button"]') : null;
                    propsOk = !!(btn && Object.keys(btn).some(function (k) { return k.indexOf('__reactProps$') === 0; }));
                } catch (e) { void e; }
                return 'store=' + (storeOk ? '有' : '无') + ' / rootFiber=' + (rootOk ? '有' : '无') +
                    ' / 按钮props=' + (propsOk ? '有' : '无') +
                    ' / 桥=' + (document.documentElement.getAttribute(ARCHIVE_EXEC_FLAG) === '1' ? '就绪' : '未就绪');
            }

            async function handleBatchDelete() {
                if (selectedCids.size === 0) {
                    showBatchToast('请先勾选需要删除的会话');
                    return;
                }
                var list = Array.from(selectedCids);
                var ok = await showBatchConfirmModal('确认批量删除选中的 ' + list.length + ' 个会话？此操作不可撤销。');
                if (!ok) return;

                setDockBusy(true, '正在删除 0/' + list.length + '...');
                var successCount = 0;
                for (var i = 0; i < list.length; i++) {
                    setDockBusy(true, '正在删除 ' + (i + 1) + '/' + list.length + '...');
                    var s = await executeDeleteOne(list[i]);
                    if (s) {
                        successCount++;
                        selectedCids.delete(list[i]);
                        W.__MGGA_BATCH_SELF_WRITE = true;
                        updateBatchCheckboxes();
                    }
                }
                setDockBusy(false);
                var failCountD = list.length - successCount;
                var msgD = '已成功删除 ' + successCount + ' 个会话！';
                if (failCountD > 0) msgD += '（' + failCountD + ' 个失败，已保留勾选可重试）';
                showBatchToast(msgD);
                if (selectedCids.size === 0) {
                    W.__MGGA_EXIT_BATCH_MODE();
                }
            }

            async function handleBatchArchive() {
                if (selectedCids.size === 0) {
                    showBatchToast('请先勾选需要归档的会话');
                    return;
                }
                // 前置探测：本世界读不到行内 props 时不再无条件 return，改为跨世界委托。
                // 旧行为（channel none → 让用户去跑挂载脚本的误导性 toast + return）正是整批 0 条的根因。
                installArchiveExecBridge();   // 幂等；能力就绪即登记唯一执行端
                var ch0 = archiveChannelStatus();
                var useBridge = false;
                if (ch0 === 'none') {
                    // 隔离世界先 boot、主世界执行端注册更晚；短等待桥就绪，不要一见标记
                    // 没置位就判失败（否则启动后极短时间内点归档会因竞态再次失败）。
                    var bridgeReady = await waitForArchiveExecBridge(ARCHIVE_EXEC_READY_TIMEOUT);
                    if (!bridgeReady) {
                        showBatchToast('归档通道不可用：当前执行世界读不到会话行归档按钮，且跨世界通道未就绪（' +
                            describeArchiveExecCapability() + '）。请完全退出并重启客户端后重试。');
                        return;
                    }
                    useBridge = true;
                }
                var list = Array.from(selectedCids);
                // 当前正打开的会话排最后：官方 X 链归档当前会话会跳首页（h()），中途跳走会打断后续行定位。
                var curCid = '';
                try { curCid = (location.pathname.split('/c/')[1] || '').split('?')[0] || ''; } catch (e) { void e; }
                if (curCid && list.indexOf(curCid) > -1) {
                    list.splice(list.indexOf(curCid), 1);
                    list.push(curCid);
                }
                W.__MGGA_BATCH_ABORT = false;
                W.__MGGA_ARCHIVE_PENDING = 0;
                var t0 = Date.now();
                setDockBusy(true, '正在归档 0/' + list.length + '...');
                var successCount = 0;
                var processed = 0;
                var aborted = false;
                for (var i = 0; i < list.length; i++) {
                    if (W.__MGGA_BATCH_ABORT) { aborted = true; break; }
                    setDockBusy(true, '正在归档 ' + (i + 1) + '/' + list.length + '...');
                    // 主世界本地路径零改动；隔离世界把逐条归档委托给桥执行端，成功判据由执行端回传。
                    var s, lastReason = '';
                    if (useBridge) {
                        var br = await archiveViaBridge(list[i]);
                        s = br.ok;
                        lastReason = br.reason || '';
                    } else {
                        s = await executeArchiveOne(list[i]);
                    }
                    processed++;
                    if (s) {
                        successCount++;
                        selectedCids.delete(list[i]);
                        W.__MGGA_BATCH_SELF_WRITE = true;
                        updateBatchCheckboxes();
                    } else if (i === 0) {
                        // 本地路径沿用 channel-none 判据；桥路径只在「超时 / 执行端掉线」时熔断，
                        // 单条执行失败继续下一条 —— 隔离世界 channel 恒 none，不能拿它当桥的熔断依据。
                        var fatal = useBridge
                            ? (lastReason === 'bridge timeout' || document.documentElement.getAttribute(ARCHIVE_EXEC_FLAG) !== '1')
                            : (archiveChannelStatus() === 'none');
                        if (fatal) { aborted = true; break; }
                    }
                }
                W.__MGGA_BATCH_ABORT = false;
                setDockBusy(false);
                var failCount = processed - successCount;
                var restCount = list.length - processed;   // 中止时未处理
                var pend = W.__MGGA_ARCHIVE_PENDING || 0;
                var msg = '已成功归档 ' + successCount + ' 个会话！';
                if (failCount > 0) msg += '（' + failCount + ' 个失败，已保留勾选可重试）';
                if (aborted && restCount > 0) msg += '（已中止，剩 ' + restCount + ' 条未处理）';
                if (pend > 0) msg += '（其中 ' + pend + ' 条服务端已受理、索引回写滞后，稍后自动消失）';
                msg += ' 耗时 ' + ((Date.now() - t0) / 1000).toFixed(1) + 's';
                showBatchToast(msg);
                if (selectedCids.size === 0) {
                    W.__MGGA_EXIT_BATCH_MODE();
                }
            }

            function handleBatchExport() {
                if (selectedCids.size === 0) {
                    showBatchToast('请先勾选需要导出的会话');
                    return;
                }
                var list = Array.from(selectedCids);
                setDockBusy(true, '正在导出 Markdown...');
                var doc = '# Antigravity 会话批量导出归档\n\n' +
                    '导出时间：' + new Date().toLocaleString() + '\n' +
                    '总计会话数：' + list.length + '\n\n---\n\n';

                for (var i = 0; i < list.length; i++) {
                    var cid = list[i];
                    var row = document.querySelector('[data-testid="conversation-row-sidebar"][data-cascade-id="' + cid + '"]');
                    var title = row ? (row.textContent || '').trim().replace(/\s+/g, ' ') : ('会话_' + cid.slice(0, 8));
                    doc += '## ' + (i + 1) + '. ' + title + '\n\n';
                    doc += '- **会话 ID**: `' + cid + '`\n';
                    doc += '- **访问链接**: `/c/' + cid + '`\n\n';
                    doc += '---\n\n';
                }

                var blob = new Blob([doc], { type: 'text/markdown;charset=utf-8' });
                var a = document.createElement('a');
                a.href = URL.createObjectURL(blob);
                a.download = 'Antigravity_会话批量归档_' + new Date().toISOString().slice(0, 10) + '.md';
                document.body.appendChild(a);
                a.click();
                a.remove();
                setDockBusy(false);
                showBatchToast('已成功导出 ' + list.length + ' 个会话为 Markdown 文件！');
            }

            W.__MGGA_ENTER_BATCH_MODE = function(cid) {
                W.__MGGA_BATCH_MODE = true;
                if (document.body) document.body.classList.add('mgga-batch-active');
                // documentElement 是唯一跨世界共享介质：bystander 世界的菜单增强靠这个位
                // 才知道「批量模式开着」，从而注入归档/删除/导出三项（原条件读本世界变量恒 false）。
                document.documentElement.setAttribute('data-mgga-batch-mode', '1');
                selectedCids.clear();
                // 2026-11-08 修「选2显示3」：右键进入批量模式时不再把右键的那一行预选为勾。
                // 旧行为：ENTER(cid) 无条件 add(cid)——用户右键当前页会话进入批量模式，
                // 该行被隐形勾上，随后手点 2 行 → 计数 3 ≠ 用户心智的 2。
                // 新行为：cid 只作 Shift 范围选择的锚点记录，不进选中集合。
                lastClickedBatchCid = cid || null;
                renderBatchDock();
                W.__MGGA_BATCH_SELF_WRITE = true;
                updateBatchCheckboxes();
            };

            W.__MGGA_EXIT_BATCH_MODE = function() {
                W.__MGGA_BATCH_MODE = false;
                if (document.body) document.body.classList.remove('mgga-batch-active');
                document.documentElement.removeAttribute('data-mgga-batch-mode');
                document.documentElement.removeAttribute('data-mgga-batch-count');
                selectedCids.clear();
                lastClickedBatchCid = null;
                removeBatchDock();
                W.__MGGA_BATCH_SELF_WRITE = true;
                updateBatchCheckboxes();
            };

            // 2026-11-08：右键菜单桥（批量动作全走右键菜单，胶囊条只留全选/归档/退出）
            W.__MGGA_HANDLE_BATCH_ARCHIVE = function() { handleBatchArchive(); };
            W.__MGGA_HANDLE_BATCH_DELETE = function() { handleBatchDelete(); };
            W.__MGGA_HANDLE_BATCH_EXPORT = function() { handleBatchExport(); };
            W.__MGGA_GET_BATCH_SELECTED_COUNT = function() { return selectedCids.size; };

            // 跨世界动作转发：菜单增强可能跑在 bystander 世界（7 个桥函数已哑化），
            // document 上的 CustomEvent 两界都能收到，owner 在这里统一执行。
            if (!W.__MGGA_BATCH_ACTION_BOUND) {
                W.__MGGA_BATCH_ACTION_BOUND = true;
                document.addEventListener('mgga:batch-action', function (ev) {
                    var act = ev && ev.detail;
                    if (act === 'archive') handleBatchArchive();
                    else if (act === 'delete') handleBatchDelete();
                    else if (act === 'export') handleBatchExport();
                });
            }

            W.__MGGA_TOGGLE_BATCH_CID = function(cid, isShift) {
                if (!cid) return;
                if (isShift && lastClickedBatchCid) {
                    var allRows = Array.from(document.querySelectorAll('[data-testid="conversation-row-sidebar"][data-cascade-id]'));
                    var cids = allRows.map(function(r) { return r.getAttribute('data-cascade-id'); });
                    var idx1 = cids.indexOf(lastClickedBatchCid);
                    var idx2 = cids.indexOf(cid);
                    if (idx1 !== -1 && idx2 !== -1) {
                        var start = Math.min(idx1, idx2);
                        var end = Math.max(idx1, idx2);
                        for (var s = start; s <= end; s++) {
                            selectedCids.add(cids[s]);
                        }
                    } else {
                        if (selectedCids.has(cid)) selectedCids.delete(cid);
                        else selectedCids.add(cid);
                    }
                } else {
                    if (selectedCids.has(cid)) selectedCids.delete(cid);
                    else selectedCids.add(cid);
                }
                lastClickedBatchCid = cid;
                W.__MGGA_BATCH_SELF_WRITE = true;
                updateBatchCheckboxes();
            };

            // 捕获阶段拦截会话行点击，执行多选切换
            if (!W.__MGGA_BATCH_CLICK_BOUND) {
                W.__MGGA_BATCH_CLICK_BOUND = true;
                window.addEventListener('click', function(e) {
                    if (!W.__MGGA_BATCH_MODE) return;
                    if (e.target && e.target.closest && e.target.closest('#mgga-batch-dock, #mgga-batch-modal-overlay')) {
                        return;
                    }
                    var row = e.target && e.target.closest ? e.target.closest('[data-testid="conversation-row-sidebar"][data-cascade-id]') : null;
                    if (row) {
                        e.preventDefault();
                        e.stopPropagation();
                        var cid = row.getAttribute('data-cascade-id');
                        W.__MGGA_TOGGLE_BATCH_CID(cid, e.shiftKey);
                    }
                }, true);
            }

            // 【2026-11-08 闪烁终修】轮询定时器已废除，观察器只做「行级增删补挂」：
            //   - 自激抑制：自己 updateBatchCheckboxes 造成的 DOM 变动不回调自己（抑制标志）；
            //   - 200ms 去抖：官方高频子树活动（徽章/时间戳）合并成一次全量对账。
            if (W.__MGGA_BATCH_TICK) { clearInterval(W.__MGGA_BATCH_TICK); W.__MGGA_BATCH_TICK = null; }
            if (W.__MGGA_BATCH_MO) { W.__MGGA_BATCH_MO.disconnect(); }
            W.__MGGA_BATCH_SELF_WRITE = false;
            W.__MGGA_BATCH_MO = new MutationObserver(function() {
                if (W.__MGGA_BATCH_SELF_WRITE) { W.__MGGA_BATCH_SELF_WRITE = false; return; }
                if (!W.__MGGA_BATCH_MODE) return;
                // 2026-11-09：一次全量对账期间挂起的官方变动不再叠二次对账（防 ping-pong）。
                if (W.__MGGA_BATCH_SYNCING) return;
                // 2026-11-08 安四报①：200ms 去抖产生肉眼可见空窗（勾闪现又变空）。
                // updateBatchCheckboxes 现已是零自激源（innerHTML 只创建时写一次、attr 写前比对），
                // 去抖砍到 0（setTimeout 0 = 下一宏任务，一帧内补回，肉眼无感）。
                if (W.__MGGA_BATCH_MO_TIMER) { clearTimeout(W.__MGGA_BATCH_MO_TIMER); }
                W.__MGGA_BATCH_MO_TIMER = setTimeout(function() {
                    W.__MGGA_BATCH_SYNCING = true;
                    try { updateBatchCheckboxes(); } finally {
                        setTimeout(function () { W.__MGGA_BATCH_SYNCING = false; }, 0);
                    }
                }, 0);
            });
            var sidebarList = document.querySelector('[data-testid="conversation-list-sidebar"]');
            if (sidebarList) {
                // 2026-11-09 观察器：只听官方行标识变化与子树增删（勾框被 React 整行替换时补挂）。
                // 我们自己的 data-mgga-checked 写在自建勾框上，不在监听表内 → 零自激反馈；
                // 旧的 data-mgga-selected 已无任何 CSS 依赖，旧引擎再怎么写也不影响视觉。
                W.__MGGA_BATCH_MO.observe(sidebarList, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-cascade-id', 'data-mgga-folder-state'] });
            }

            // 胶囊条常驻看护：① 被 React 摘掉时补回 ② 旧引擎创建的 dock 挂在 BODY 文档流底部
            // （实勘 y=948 / w=1182）时主动搬进侧栏列表。c 版 renderBatchDock 因 existing 早退，
            // 不会重建旧引擎留下的 dock，位置矫正只能放在这里做。
            // 单例 + 清理路径已挂在版本接管段与常规清理段（坑#25 定时器卫生）。
            if (W.__MGGA_DOCK_WATCH_TICK) { clearInterval(W.__MGGA_DOCK_WATCH_TICK); }
            W.__MGGA_DOCK_WATCH_TICK = setInterval(function () {
                // 2026-11-11 白屏取证：body 在 React 重建 DOM 期间可能短暂为 null，
                // 此时 document.body.classList 直接抛 TypeError，1 秒一轮把渲染进程刷爆
                // （实测 629 条同源异常，渲染进程僵死 → 整页白屏）。
                // 这里必须先判空再取 classList，缺 body 时直接跳过本轮。
                var bodyEl = document.body;
                if (!bodyEl) return;
                var on = bodyEl.classList.contains('mgga-batch-active') || W.__MGGA_BATCH_MODE;
                if (!on) return;
                var d = document.getElementById('mgga-batch-dock');
                if (!d) { try { renderBatchDock(); } catch (e) { void e; } return; }
                // 2026-11-10：现存 dock 若不是本引擎建的（冷启动时被 asar 内联旧引擎抢先建了 6 键版），
                // 就把它的按钮接管过来 —— 否则用户看到的是旧引擎的闭包：计数只写 textContent、
                // 归档只走它自己那份 selectedCids，表现为「勾了 3 条显示已选 1 项」「点归档只归档 1 条」。
                try { adoptExistingDock(d); } catch (e) { void e; }
                var l = document.querySelector('[data-testid="conversation-list-sidebar"]');
                if (l && d.parentElement !== l) {
                    try { l.insertBefore(d, l.firstElementChild); } catch (e) { void e; }
                }
                if (d.getAttribute('data-mgga-dock-fallback') === '1') return;
                var rrEl = document.querySelector('[data-testid="conversation-row-sidebar"]');
                var rr = rrEl ? rrEl.getBoundingClientRect() : null;
                var sideW = rr && rr.width > 120 ? rr.width : 260;
                var b = d.getBoundingClientRect();
                if (b.width > sideW * 1.6 || b.top < 0 || b.top > (window.innerHeight || 900) * 0.6) {
                    d.style.setProperty('--mgga-dock-w', Math.round(sideW) + 'px');
                    d.style.setProperty('--mgga-dock-l', (rr && rr.left > 0 ? Math.max(4, Math.round(rr.left - 4)) : 8) + 'px');
                    d.style.setProperty('--mgga-dock-t', (rr ? Math.min(140, Math.max(44, Math.round(rr.top - 32))) : 44) + 'px');
                    d.setAttribute('data-mgga-dock-fallback', '1');
                    try { document.body.appendChild(d); } catch (e) { void e; }
                }
            }, 1000);
        }

        installBatchManagementHub();

    }

    installContextMenuInterceptor();
})();



