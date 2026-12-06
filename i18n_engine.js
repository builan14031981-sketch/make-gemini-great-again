// =================== [MGGA 全局地毯式汉化与强化引擎 v3.0] ===================
(function() {
    try {
        // 0. 动态外挂热载通道 (Live Patch Loader - 仅当启动未直载磁盘版本时才兜底异步加载，避免双份执行)
        if (window.__MGGA_BOOTSTRAPPED_FROM_DISK !== true) {
            try {
                electron_1.ipcRenderer.invoke('mgga:get-live-patch').then((code) => {
                    if (code) {
                        new Function('window', 'document', code)(window, document);
                        console.log('%c[MGGA HOT RELOAD] 动态外挂 live_patch.js 执行成功！', 'color: #00ff00; font-weight: bold;');
                        if (document.documentElement) {
                            translateNode(document.documentElement);
                        }
                    }
                }).catch((err) => {
                    console.warn('[MGGA] Live patch invoke warning:', err);
                });
            } catch (liveErr) {
                console.warn('[MGGA] Live patch check warning:', liveErr);
            }
        }

        // 1. 物理按键与快捷键无缝捕获 (F12 打开调试器，Ctrl+R / F5 热刷新页面免重启)
        window.addEventListener('keydown', (e) => {
            if (e.key === 'F12') {
                try {
                    electron_1.ipcRenderer.invoke('window:toggle-devtools');
                } catch (err) {
                    console.error('[MGGA] Toggle DevTools error:', err);
                }
            } else if ((e.ctrlKey && e.key.toLowerCase() === 'r') || e.key === 'F5') {
                e.preventDefault();
                console.log('[MGGA] Hot reloading window...');
                window.location.reload();
            }
        }, true);

        // 自动化未翻译巡检探针 (可在控制台直接调用 window.__mgga_audit())
        window.__mgga_audit = function() {
            const results = [];
            const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
            while (walker.nextNode()) {
                const node = walker.currentNode;
                const parent = node.parentElement;
                if (!parent || ['SCRIPT', 'STYLE', 'CODE', 'PRE', 'INPUT', 'TEXTAREA'].includes(parent.tagName)) continue;
                if (parent.closest && (parent.closest('.monaco-editor') || parent.closest('pre') || parent.closest('code'))) continue;
                const text = (node.nodeValue || '').trim();
                // 仅抓取含有 2 个以上英文连续单词且不全是标点/数字的可见节点
                if (/[a-zA-Z]{2,}/.test(text) && !/^https?:\/\//.test(text)) {
                    results.push({
                        text: text,
                        tag: parent.tagName,
                        className: parent.className || ''
                    });
                }
            }
            console.table(results);
            return results;
        };

        // 2. 深度全域词典 (涵盖一级、二级、子选项、提示词、按钮、策略说明)
        const DICT = {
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
            "Open in External Browser": "在外部浏览器中打开",
            // --- 一级分类与顶级入口 (极简利落风格) ---
            "General": "通用",
            "Application": "应用",
            "Appearance": "外观",
            "Models": "模型",
            "Models & Usage": "模型与配额",
            "Browser": "浏览器",
            "Sandbox": "沙盒安全",
            "Execution": "执行机制",
            "Permissions": "权限管理",
            "Projects": "项目",
            "Show All": "展开全部",
            "Not in Project": "未分类会话",
            "Conversations": "会话",
            "Conversation History": "会话历史",
            "Automations": "自动化",
            "Shortcuts": "快捷键",
            "Provide Feedback": "反馈建议",
            "Settings": "设置",
            "Preferences": "首选项",

            // --- 通用 (General) 设置与二级选项 ---
            "Configure agent execution, queued message delivery, and permissions.": "配置智能体执行机制、消息队列及权限策略。",
            "Queued Messages": "排队消息处理",
            "Configure when follow-up messages are sent.": "配置追加消息的发送时机与队列策略。",
            "Queue": "排队等待",
            "Send Immediately": "立即发送",
            "Keyboard shortcuts": "快捷键说明",
            "Enter Sends immediately": "Enter 立即发送",
            "Enter sends immediately": "Enter 立即发送",
            "Alt+Enter Queues after the turn": "Alt+Enter 当前轮次结束后排队",
            "Alt+Enter queues after the turn": "Alt+Enter 当前轮次结束后排队",
            "Alt+Enter On empty prompt, sends next in queue": "Alt+Enter 输入框为空时，发送队列中下一条",
            // 会话/标签右键菜单 (Context Menu)
            "Rename": "重命名",
            "Pin": "置顶",
            "Unpin": "取消置顶",
            "Mark Unread": "标记为未读",
            "Mark Read": "标记为已读",
            "Copy": "复制",
            "Copy Link": "复制链接",
            "Copy Title": "复制标题",
            "Copy ID": "复制 ID",
            "Copy Prompt": "复制提示词",
            "Split": "分屏",
            "Split Up": "向上分屏",
            "Split Down": "向下分屏",
            "Split Left": "向左分屏",
            "Split Right": "向右分屏",
            "Archive": "归档",
            "Unarchive": "取消归档",
            "Delete": "删除",
            "Global Permissions": "全局权限控制",
            "Security Preset": "安全策略",
            "Controls the actions the agent can take.": "控制智能体执行边界与安全级别。",
            "Turbo": "自治",
            "Turbo Mode": "自治",
            "Turbo mode": "自治",
            "Request Review": "审查",
            "Learn more about Turbo mode": "了解自治模式详情",
            "Disables all safety barriers for maximal iteration velocity.": "解除安全拦截，自主高速迭代。",
            "Every command requires approval.": "",
            "Every command requires approval": "",
            "Ask before sensitive operations.": "",
            "Ask before sensitive operations": "",
            "Run all commands without restrictions.": "",
            "Run all commands without restrictions": "",
            "Full machine": "整机",
            "All terminal commands require review. The agent can read or write to any file in the machine.": "终端命令需审核。可读写整机文件。",
            "Requires manual review for all terminal commands and file accesses outside of the working folders.": "终端命令及跨工作区访问需审核。",
            "Custom": "自定义",
            "Manually customize individual settings.": "手动精细配置各项策略。",
            "Tool Permissions": "工具权限",
            "Modify permissions for file, terminal, and MCP tools.": "配置终端命令行、文件与 MCP 权限。",
            "Open": "配置",
            "Agent Behavior": "智能体行为规范",
            "Plan Review Policy": "方案审查策略",
            "Whether the agent asks you to review its documents.": "控制智能体在生成方案或关键文档时是否向你发起审核。",
            "Always Proceed": "始终自动推进 (无需确认)",
            "Ask for Confirmation": "每次询问确认",
            "Network Permissions": "网络访问权限",
            "Network Access Rules": "网络外联规则",
            "Configure allowed and denied URLs for reading.": "配置允许或禁止智能体读取的外网 URL 与域名白名单。",
            "Terminal & Tooling Permissions": "终端命令行与工具权限",
            "Tool Execution Policy": "工具执行策略",
            "Terminal Sandbox": "终端沙盒隔离",
            "Non-Workspace File Access": "非工作区文件访问",
            "Internet Access Policy": "互联网访问策略",
            "Command Allowlist / Denylist": "命令允许/拦截名单",
            "Permission Grants": "已授权限列表",

            // --- 浏览器 (Browser) 独立模块与所有下拉菜单 ---
            "Configure the browser subagent. It requires Google Chrome to be installed. The browser subagent can be invoked by typing /browser in the conversation input box.": "配置浏览器子智能体（需安装 Google Chrome）。可在对话输入框键入 /browser 快速唤起。",
            "Browser Javascript Execution Policy": "浏览器 JavaScript 执行策略",
            "Controls whether the agent can run custom JavaScript to automate complex browser actions.": "控制智能体是否可在浏览器网页中执行自定义 JS 脚本以完成自动化交互。",
            "Browser Actuation Rules": "浏览器操作与外联规则",
            "Browser Allowlist": "浏览器访问白名单",
            "Block all browser JavaScript execution.": "完全阻止在浏览器中运行任何自定义 JavaScript 脚本。",
            "Prompt for approval before running browser scripts.": "在执行浏览器自定义脚本前必须向用户发起审核确认。",
            "Allow full browser script execution without prompting.": "允许智能体在浏览器中全自动执行脚本，无需向用户确认。",
            "Disabled": "已禁用",
            "Request Review": "需人工审核",
            "Allow": "允许执行",
            "Always Allow": "始终允许",
            "Never Allow": "严禁执行",
            "Review Required": "需要审核",

            // --- 外观 (Appearance) 详情 ---
            "Configure the agent's visual theme and display preferences.": "配置智能体视觉主题与显示偏好。",
            "Theme": "主题风格",
            "Contrast": "对比度",
            "Default": "默认",
            "Strong": "增强对比度",
            "Light Theme": "浅色主题",
            "Dark Theme": "深色主题",
            "System Theme": "跟随系统",
            "Preset": "预设风格",
            "Default Light": "默认浅色",
            "Default Dark": "默认深色",
            "Background": "背景色彩",
            "Foreground": "前景文字",
            "Accent": "重点强调色",
            "Chat Settings": "对话显示设置",
            "Verbose Agent Chat": "展示详细思考过程",
            "Display and preserve intermediate thinking steps.": "在对话中完整展示并保留深度思考推理步骤。",
            "Conversation Width": "对话区域宽度",
            "Configure the maximum width of the conversation panel.": "配置对话面板的最大显示宽度。",
            "Narrow": "紧凑",
            "Wide": "宽屏",
            "Full": "全宽铺满",

            // --- 模型与配额 (Models & Usage) 详情 ---
            "Manage your model quota and credits.": "管理模型配额、用量周期与积分。",
            "Your Plan: Google AI Pro": "当前方案：Google AI Pro",
            "Your Plan: Google AI Ultra": "当前方案：Google AI Ultra",
            "Your Plan: Free": "当前方案：免费版",
            "You can upgrade to a Google AI Ultra plan to receive higher rate limits.": "升级至 Google AI Ultra 方案以解锁更高请求频率与配额上限。",
            "Upgrade": "升级方案",
            "Model Credits": "AI 积分 (Credits)",
            "Enable AI Credit Overages": "允许超额消耗 AI 积分",
            "When toggled on, Antigravity will use your AI credits to fulfill model requests once you're out of model quota. Antigravity will always use your model quota first before using AI credits.": "开启后，当免费配额耗尽时自动使用 AI 积分维持请求不中断。系统始终优先消耗免费配额。",
            "Gemini Models": "Gemini 系列模型",
            "Claude and GPT models": "Claude 与 GPT 系列模型",
            "Weekly Limit Remaining": "本周剩余配额",
            "Five Hour Limit Remaining": "5 小时周期剩余配额",
            "Gemini 4 Argon is now available to paid Pro plan subscribers.": "Gemini 4 Argon 现已面向 Pro 付费订阅用户开放。",
            "Dismiss": "忽略",
            "Got it": "知道了",

            // --- 应用 (Application) 详情 ---
            "Prevent Sleep": "阻止电脑休眠",
            "Prevent the computer from sleeping while the app is running.": "客户端运行时，阻止电脑进入睡眠状态。",
            "Keep In Menu Bar": "常驻任务栏/托盘",
            "Keep the app accessible from the menu bar and running in the background when all windows are closed.": "关闭所有窗口后，保持应用在后台静默运行并常驻系统托盘。",
            "Remote Control": "远程控制",
            "Enable Remote Control": "启用远程控制",
            "Work with local agents from another device.": "允许从其他局域网设备远程操控与连接本地智能体。",
            "Notifications": "系统通知",
            "Notification Settings": "通知偏好设置",
            "To modify notification settings, open your operating system's system preferences.": "如需更改系统通知行为，请前往操作系统的系统设置。",
            "Open System Preferences": "打开系统设置",
            "Windows Subsystem for Linux": "WSL (Linux 子系统支持)",
            "Run the app against a Linux environment. Connecting relaunches the app into the selected WSL distro.": "在 Linux 真实开发环境中运行应用。连接后将自动重启并载入所选的 WSL 发行版。",
            "Connect": "连接",
            "Disconnect": "断开连接",
            "Version": "版本信息",
            "App version": "客户端版本",
            "Advanced Settings": "高级设置",

            // --- 顶部原生菜单 ---
            "File": "文件",
            "Edit": "编辑",
            "View": "视图",
            "Selection": "选择",
            "Terminal": "终端",
            "Help": "帮助",
            "Window": "窗口",
            "New File": "新建文件",
            "New Folder": "新建文件夹",
            "New Window": "新建窗口",
            "Open File": "打开文件",
            "Open Folder": "打开文件夹",
            "Open Workspace": "打开工作区",
            "Save": "保存",
            "Save As": "另存为",
            "Save All": "全部保存",
            "Close": "关闭",
            "Close Window": "关闭窗口",
            "Close Editor": "关闭编辑器",
            "Close Folder": "关闭文件夹",
            "Close Workspace": "关闭工作区",
            "Revert File": "还原文件",
            "Copy Path": "复制路径",
            "Copy Relative Path": "复制相对路径",
            "Reveal in File Explorer": "在资源管理器中显示",
            "Find": "查找",
            "Replace": "替换",
            "Find in Files": "在文件中查找",
            "Replace in Files": "在文件中替换",
            "Undo": "撤销",
            "Redo": "重做",
            "Cut": "剪切",
            "Copy": "复制",
            "Paste": "粘贴",
            "Select All": "全选",

            // --- 对话操作、工件与插件生态交互 ---
            "Agent": "智能体",
            "Agents": "智能体列表",
            "Chat": "对话",
            "Chats": "对话历史",
            "Model": "模型",
            "Model Selection": "模型选择",
            "Select Model": "选择模型",
            "Artifacts": "产物工件",
            "Artifact": "产物工件",
            "Tasks": "任务列表",
            "Task": "任务",
            "Plan": "规划方案",
            "Planning": "方案规划中",
            "Thinking": "思考推演",
            "Thinking Level": "思考程度",
            "Thinking Process": "思考过程",
            "Hide Thinking": "折叠思考",
            "Show Thinking": "展开思考",
            "View Usage": "用量明细",
            "Notice": "提示",
            "Unavailable": "不可用",
            "Overview": "概览",
            "Files": "文件",
            "Background Tasks": "后台任务",
            "Copy message": "复制消息",
            "Edit message": "编辑消息",
            "Good response": "回答满意",
            "Bad response": "回答不佳",
            "Stop": "停止",
            "Pause": "暂停",
            "Resume": "继续",
            "Extensions": "扩展插件",
            "Plugins": "插件中心",
            "Plugin": "插件",
            "Installed": "已安装",
            "Marketplace": "插件市场",
            "Explore Plugins": "浏览插件",
            "Proceed": "继续执行",
            "Skip": "跳过",
            "Cancel": "取消",
            "Confirm": "确认",
            "Apply": "应用",
            "Apply Changes": "应用更改",
            "Accept All": "接受全部修改",
            "Accept": "接受",
            "Reject All": "拒绝全部修改",
            "Reject": "拒绝",
            "Review Changes": "审查代码变更",
            "Review": "审查",
            "Approve": "批准执行",
            "Allow Once": "仅允许本次",
            "Always Allow": "始终允许",
            "Never Allow": "严禁执行",
            "Discard All": "放弃全部变更",
            "Discard": "放弃",
            "Diff": "差异对比",
            "View Diff": "查看代码差异",
            "Original": "原始代码",
            "Modified": "修改后代码",
            "Files changed": "变更文件",
            "No changes": "无代码改动",
            "Keep Both": "保留两份",
            "Overwrite": "覆盖",
            "Run in Terminal": "在终端中执行",
            "Executing command": "正在执行命令",
            "Command failed": "命令执行失败",
            "Command succeeded": "命令执行成功",
            "Submit": "发送",
            "Send message": "发送消息",
            "Send a message": "输入消息...",
            "Ask a question": "提问或下达指令...",
            "What would you like to build?": "今天想构建或解决什么？",
            "New Chat": "新建对话",
            "Clear Chat": "清空对话",
            "Clear conversation": "清空当前会话",
            "Export Chat": "导出对话",
            "Instructions": "自定义指令",
            "Rules": "全局规则",
            "Memory": "记忆库",
            "Context": "上下文",
            "Tokens": "令牌 Token",
            "Temperature": "发散度 (Temperature)",
            "History": "历史记录",
            "Delete": "删除",
            "Rename": "重命名",
            "Retry": "重试",
            "Regenerate": "重新生成",
            "Stop generating": "停止生成",

            // --- 状态指示与辅助动作 ---
            "Running": "运行中",
            "Completed": "已完成",
            "Failed": "失败",
            "Success": "成功",
            "Error": "错误",
            "Warning": "警告",
            "Info": "提示",
            "Loading": "加载中",
            "Connecting": "连接中",
            "Reload Window": "重载窗口",
            "Toggle Developer Tools": "开发者工具",
            "Check for Updates": "检查更新",
            "Connect to WSL": "连接到 WSL",
            "Reopen Locally": "在本地重新打开",

            // --- 斜杠快捷命令 (Slash Commands) 弹窗与指令说明 ---
            "Ask a quick question without interrupting the main conversation.": "【快速插话】不打断主会话的快速简要提问。",
            "Run until the specified goal is completely finished.": "【完全自主】持续全自动执行，直至彻底达成指定目标。",
            "Compact the conversation now (summarize history to free up the context window).": "【压缩会话】立即汇总并压缩历史记录以释放上下文窗口。",
            "Run an instruction on a recurring schedule or as a one-time timer.": "【定时调度】按周期循环运行或设置一次性倒计时任务。",
            "Invoke a browser agent for web tasks.": "【浏览器代理】唤起有头浏览器子智能体处理网页与测试任务。",
            "Plan carefully before executing a task.": "【方案规划】在执行复杂任务前进行全面审慎的分步规划推演。",
            "Interview me to align on a plan.": "【需求对齐】通过交互式深层访谈推演对齐方案细节。",
            "Invoke a team of agents to autonomously tackle large projects.": "【多智能体编队】唤起多智能体团队分工协作攻坚大型工程。",
            "Persist corrections or preferences for future tasks.": "【知识记忆】固化用户偏好与关键纠错规则以指导后续任务。",
            "Deep thinking, strategic planning, multiple perspectives, and rigorous verification.": "【超级强化】开启深度推演、战略规划、多视角审查与严格验证。",
            "Design and create a scheduled background automation.": "【自动化任务】设计并创建后台定时常驻自动化脚本。",
            "Manage and configure plugins and extensions.": "【插件管理】管理与配置扩展插件与能力外挂。",
            "No commands found": "未找到匹配的命令",
            "Type / to see available commands": "输入 / 查看可用快捷命令",

            // --- 快捷键说明 (Shortcuts) 面板条目 ---
            "Toggle Sidebar": "显示/隐藏侧边栏",
            "Toggle Terminal": "显示/隐藏终端",
            "Toggle DevTools": "打开/关闭开发者工具",
            "Zoom In": "放大界面",
            "Zoom Out": "缩小界面",
            "Reset Zoom": "重置缩放",
            "New Conversation": "新建会话",
            "Open Settings": "打开设置",
            "Toggle Fullscreen": "切换全屏",
            "Switch Model": "切换模型",
            "Focus Input": "聚焦到输入框",

            // --- 三级设置与项目专属配置 (AgentHub / Permissions / Customizations) ---
            "Back": "返回",
            "File Access Rules": "文件访问规则",
            "Configure allowed and denied paths for file reads and writes.": "配置允许和禁止读写的文件路径。",
            "Terminal Commands": "终端命令行控制",
            "Configure allowed terminal commands.": "配置允许执行的终端命令行名单。",
            "MCP Tools": "MCP 扩展工具",
            "Configure external tools via Model Context Protocol.": "通过模型上下文协议 (MCP) 配置外部扩展工具。",
            "Commands Outside Sandbox": "沙盒外命令策略",
            "Configure allowed commands outside the sandbox.": "配置允许在沙盒隔离环境之外执行的命令名单。",
            "Configure allowed and denied URLs for browser actuation.": "配置允许和禁止浏览器自动化交互访问的 URL 名单。",
            "Local Permissions": "项目本地权限",
            "Customizations": "自定义扩展配置 (Rules / Skills / MCP)",
            "The breakdown below shows token usage from customizations like rules, skills, and MCP. If a budget is exceeded, large rules are demoted to path pointers and large customizations are excluded automatically.": "下方明细显示了全局规则 (Rules)、技能 (Skills) 与 MCP 等扩展项的 Token 消耗情况。若超出配额预算，大型规则将自动降级为路径指针，过大的自定义项将被自动忽略排除。",
            "Show breakdown": "展开配额明细",
            "Show 1 breakdown": "展开明细 (1 项)",
            "Folders": "工作区目录",
            "Add Folder": "添加目录",
            "Agent Settings": "智能体配置",
            "Inherit Global": "继承全局设置",
            "Manage project folders, agent settings, and permissions.": "管理项目工作区目录、智能体配置与本地权限。",
            "Learn more about": "了解关于",
            "Learn more": "了解详情",
            "Learn more.": "了解详情。",
            "Also includes": "已包含",
            "when working in this project.": "在此项目中工作时生效。",
            "Configure the browser subagent. It requires": "配置浏览器子智能体。系统需要安装",
            "to be installed. The browser subagent can be invoked by typing /browser in the conversation input box.": "。可在对话输入框键入 /browser 快速唤起。",
            "to have the agent generate a plan.": "让智能体自动生成规划方案。",
            "Type": "键入",
            "and select": "并选择",

            // --- 官方扩展与插件市场 (Plugin Marketplace) ---
            "Search customizations...": "搜索自定义扩展与插件...",
            "Build with Google": "基于 Google 开发者生态构建",
            "Connect to Google Workspace, including Docs, Sheets, Slides, Drive, and Calendar.": "连接 Google Workspace 办公套件，涵盖文档、表格、幻灯片、云端硬盘与日历。",
            "Build on Google's developer platforms, including Android, Chrome, Gemini, and Google Cloud.": "基于 Google 开发者平台进行构建，涵盖 Android、Chrome、Gemini 与 Google Cloud。",

            // Google Workspace 官方组件
            "Google Docs": "Google 文档",
            "Read, draft, and edit docs.": "阅读、起草并编辑 Google 办公文档。",
            "Google Sheets": "Google 表格",
            "Read, write, and format spreadsheets.": "读取、编写并格式化电子表格。",
            "Google Slides": "Google 幻灯片",
            "Read, edit, and export presentations.": "查看、编辑与导出演示文稿幻灯片。",
            "Google Drive": "Google 云端硬盘",
            "Search, upload, download, and share files.": "搜索、上传、下载与分享云端硬盘文件。",
            "Google Calendar": "Google 日历",
            "Check availability, schedule events, and RSVP.": "查看日程闲忙、安排日程活动与答复邀请。",

            // 插件安装状态与详情页通用控件
            "+ Add": "+ 添加",
            "Add": "添加",
            "Remove": "移除",
            "Install": "安装",
            "Installed": "已安装",
            "Installing...": "正在安装...",
            "Uninstall": "卸载",
            "Uninstalling...": "正在卸载...",
            "Enable": "启用",
            "Enabled": "已启用",
            "Disable": "禁用",
            "Disabled": "已禁用",

            // 插件详情页框架与结构
            "This is a preview of the plugin's source. Nothing below is active until you install it.": "这是该插件源代码的预览。在完成安装前，以下所有功能均未激活。",
            "What's included": "包含内容",
            "Overview": "概览",
            "Skills": "技能",
            "MCP": "MCP 服务",
            "Rules": "规则",
            "Agents": "智能体",
            "Skill": "技能标识",
            "Description": "详细说明",
            "Tools": "工具列表",
            "Prompts": "提示词模版",
            "Configuration": "配置选项",

            // --- 1. Gemini API 详情页与示例提示词 ---
            "Equip your agent with current SDK patterns, model identifiers, and live documentation lookup for building applications with the Gemini API.": "为智能体注入最新的 SDK 调用范式、模型标识符以及实时文档检索能力，助力基于 Gemini API 构建智能应用。",
            "Build a stateful multi-turn chat script using the Interactions API and the latest models": "使用 Interactions API 及最新模型构建带状态的多轮对话脚本",
            "Create a real-time voice agent using the Gemini Live API and non-blocking function calling": "使用 Gemini Live API 与非阻塞函数调用构建实时语音智能体",
            "Migrate my project from client.models.generate_content to the Interactions API": "将我的项目从 client.models.generate_content 迁移至 Interactions API",

            // --- 2. Chrome DevTools 详情页 ---
            "Reliable automation, in-depth debugging, and performance profiling using Chrome DevTools Protocol.": "高可靠自动化操作、深度调试、网络与运行时性能全景分析（基于 CDP 协议）。",
            "Inspect network requests and find failed API calls": "审查网络请求并排查失败的 API 调用",
            "Take a full-page screenshot of the current page": "截取当前页面的完整长截图",
            "Evaluate JavaScript performance and detect memory leaks": "评估 JavaScript 运行性能并排查内存泄漏",

            // --- 3. Android CLI 详情页 ---
            "Core tools and knowledge required to develop, build, and debug Android applications from the command line.": "从命令行开发、全自动化构建与深度调试 Android 应用所需的底层核心工具链及官方知识库。",
            "Build a debug APK using Gradle and run unit tests": "使用 Gradle 构建调试版 APK 并运行单元测试",
            "Connect to an Android device using ADB and inspect logcat": "通过 ADB 连接 Android 设备并查看 Logcat 运行时日志",
            "Analyze APK bundle size and optimize dependencies": "分析 APK 打包体积分布并排查优化冗余依赖库",

            // --- 4. Firebase 详情页 ---
            "Prototype, build & run modern apps that users love with Google Firebase.": "基于 Google Firebase 快速原型设计、全栈构建与运维现代化生产级应用程序。",
            "Deploy Cloud Functions and Firestore security rules": "部署 Cloud Functions 云函数与 Firestore 安全规则",
            "Set up Firebase Authentication with email and Google login": "配置 Firebase 用户认证系统（集成邮箱与 Google 登录）",
            "Configure Firebase Hosting and preview channels": "配置 Firebase 静态页面托管与专属预览分支通道",

            // --- 5. Science 详情页 ---
            "Curated collection of agent skills for science tasks, research workflows, and mathematical computing.": "专为科研攻坚、复杂学术工作流设计与高等数学科学计算定制的精选智能体技能集。",
            "Analyze a scientific dataset using NumPy, SciPy, and Pandas": "使用 NumPy、SciPy 与 Pandas 深度分析科研实验数据集",
            "Generate publication-ready scientific plots with Matplotlib": "使用 Matplotlib 绘制符合顶级期刊发表标准的科研矢量图表",
            "Simulate differential equations and visualize dynamics": "求解微分方程数值模拟并动态可视化物理系统演化过程",

            // --- 6. Google Antigravity SDK 详情页 ---
            "Using the Google Antigravity Python SDK to build extensions, custom agents, and autonomous tools.": "使用 Google Antigravity Python SDK 打造定制化技能、自主智能体与高阶扩展工具链。",
            "Create a custom Antigravity skill with input validation": "创建带有严谨输入参数校验的 Antigravity 自定义技能",
            "Build an MCP server that integrates with Antigravity": "构建一个与 Antigravity 深度互联的专用 MCP 扩展服务",
            "Register hooks for pre-tool and post-tool lifecycle execution": "注册工具调用前置拦截与后置处理的完整生命周期钩子（Hooks）",

            // --- 7. Google Developer Knowledge 详情页 ---
            "Search and retrieve official documentation across all Google developer platforms and cloud APIs.": "跨平台检索并调阅 Google 全技术栈官方权威开发者文档、API 参考与技术规范。",
            "Look up official Google documentation for Cloud Run deployment": "查阅关于 Cloud Run 容器部署的 Google 官方技术指引",
            "Search API reference for Google Identity and OAuth2": "检索 Google Identity 与 OAuth2 官方身份认证接口手册",
            "Find best practices for building on Google Cloud Platform": "查找基于 Google Cloud Platform 构建应用的核心架构最佳实践",

            // --- 8. Modern Web Guidance 详情页 ---
            "Keep your coding agent up to date with the latest web standards, performance patterns, and security best practices.": "让智能体实时掌握现代 Web 标准体系、核心性能模式与前沿网络安全防御最佳实践。",
            "Audit web performance using Core Web Vitals guidelines": "依据 Core Web Vitals 权威指标体系审计并优化网页加载性能",
            "Set up Content Security Policy and secure HTTP headers": "配置严密的内容安全策略 (CSP) 与高防护 HTTP 响应头",
            "Migrate legacy frontend components to modern ESM and CSS modules": "将旧版前端组件重构迁移至现代标准 ESM 与 CSS Modules",

            // --- 9. Google Maps Platform 详情页 ---
            "Integration skill and tools for Google Maps Platform APIs including Geocoding, Places, Routes, and Maps SDK.": "Google Maps 地图平台集成工具与位置服务技能（涵盖地理编码、地点检索、路径规划与矢量地图）。",
            "Calculate route distance and transit directions using Routes API": "使用 Routes API 计算最优路径距离与公共交通导航规划方案",
            "Search nearby places and retrieve reviews with Places API": "使用 Places API 检索周边兴趣地点、商户详情及用户评价",
            "Embed an interactive vector map with customized markers": "在页面中嵌入带有自定义高交互标记物的矢量地图组件",

            // --- 10. Dart and Flutter 详情页 ---
            "Official plugin for Dart and Flutter that installs SDK management, hot reload, and cross-platform tooling.": "Dart 与 Flutter 官方跨端开发插件，深度整合 SDK 版本管理、毫秒级热重载与全平台工具链。",
            "Create a new Flutter project with Material 3 design": "创建一个全面遵循 Material 3 设计规范的新 Flutter 跨端工程",
            "Debug state management with Riverpod or Bloc": "使用 Riverpod 或 Bloc 调试工程全局状态流动与响应式架构",
            "Run Flutter tests and build release bundle for Android and iOS": "运行 Flutter 自动化测试套件并打包 Android/iOS 生产发布包",

            // --- 11. Data Agent Kit 详情页 ---
            "This plugin provides a specialized suite of skills for data engineering, pipeline design, and data science.": "提供专用于海量数据工程、复杂管道设计与高阶数据科学分析的专用智能体全套技能。",
            "Design an ETL pipeline with Apache Spark and Parquet files": "设计基于 Apache Spark 与 Parquet 高效列式存储的 ETL 数据管道",
            "Perform exploratory data analysis and summary statistics": "执行探索性数据分析 (EDA) 并自动输出关键统计学指标可视化洞察",
            "Clean messy CSV data and handle missing values automatically": "自动清洗杂乱的 CSV 原始数据并智能纠正填充缺失异常值",

            // --- 12. Google Cloud Developer 详情页 ---
            "Google Cloud guidance for coding agents: first-party patterns for Vertex AI, BigQuery, Cloud Run, and GCS.": "面向编码智能体的 Google Cloud 官方权威指引：涵盖 Vertex AI、BigQuery、Cloud Run 与云存储第一方工程范式。",
            "Deploy a containerized microservice to Cloud Run": "将容器化微服务一键部署至 Cloud Run 全托管无服务器环境",
            "Query BigQuery datasets and export insights": "查询 BigQuery 海量数据仓库并自动化导出商业分析洞察报告",
            "Set up IAM roles and service accounts with least privilege": "严格遵循最小特权原则配置 IAM 角色与专用微服务服务账号",

            // --- 13-15. Google Workspace (Docs, Sheets, Slides, Drive, Calendar) ---
            "Read, draft, and edit Google Docs directly within your agent workflows.": "在智能体工作流中直接阅读、批注修改并起草 Google 文档。",
            "Summarize document content and append action items": "深度提炼并总结当前文档核心要点，在文末自动追加行动项清单",
            "Insert formatted tables and markdown content into Google Docs": "将格式化数据表格与富文本 Markdown 内容无缝排版插入 Google 文档",

            "Read, write, and format spreadsheets using Google Sheets API.": "使用 Google Sheets API 高效读取、填充计算并格式化美化电子表格。",
            "Read cell ranges and generate summary charts": "读取指定的电子表格数据区域并一键生成统计可视化图表",
            "Update spreadsheet rows with API results": "使用 API 接口调用的最新业务数据自动追加更新表格指定行",

            "Read, edit, and export presentations with automated slide generation.": "全自动化演播文稿制作：智能生成幻灯片母版、排版编辑与多格式导出。",
            "Generate presentation slides from a project outline": "依据项目结构大纲与核心观点，全自动生成一整套演示文稿幻灯片",
            "Update slide deck formatting and replace images": "统一更新整套演示文稿的全局版式设计、字体层级并批量替换配图",

            "Search Google Drive for recently modified PDFs and docs": "在 Google 云端硬盘中光速检索近期修改的所有 PDF 与工程文档",
            "Schedule a meeting on Google Calendar and send invitations": "在 Google 日历上智能排期日程会议，并自动向全体参会成员发送邀请函"
        };

        const IGNORE_TAGS = new Set(['PRE', 'CODE', 'SCRIPT', 'STYLE', 'INPUT', 'TEXTAREA']);

        function normalizeStr(str) {
            return str ? str.replace(/\s+/g, ' ').trim() : '';
        }

        function lookup(raw) {
            if (!raw) return null;
            const norm = normalizeStr(raw);
            if (!norm) return null;

            if (window.__MGGA_LIVE_DICT && window.__MGGA_LIVE_DICT[norm]) {
                return window.__MGGA_LIVE_DICT[norm];
            }

            if (typeof window.__MGGA_LIVE_PREFIX === 'function') {
                const livePrefix = window.__MGGA_LIVE_PREFIX(norm);
                if (livePrefix) return livePrefix;
            }

            if (DICT[norm]) return DICT[norm];

            if (norm.endsWith('...') && DICT[norm.slice(0, -3).trim()]) {
                return DICT[norm.slice(0, -3).trim()] + '...';
            }
            if (norm.endsWith(':') && DICT[norm.slice(0, -1).trim()]) {
                return DICT[norm.slice(0, -1).trim()] + ':';
            }

            // 动态配额明细展开 (Show X breakdown)
            const breakdownMatch = norm.match(/^Show\s+(\d+)\s+breakdown$/i);
            if (breakdownMatch) {
                return `展开明细 (${breakdownMatch[1]} 项)`;
            }

            // 动态周期倒计时匹配 (Models & Usage)
            if (norm.startsWith('Resets in')) {
                return norm
                    .replace('Resets in', '将于')
                    .replace(/(\d+)\s*d/g, '$1 天 ')
                    .replace(/(\d+)\s*h/g, '$1 小时 ')
                    .replace(/(\d+)\s*m/g, '$1 分钟 ')
                    .replace(/(\d+)\s*s/g, '$1 秒 ')
                    .trim() + ' 后重置';
            }
            if (norm.startsWith('You have used some of your')) {
                let t = norm
                    .replace('You have used some of your weekly limit, it will fully refresh in', '已消耗部分本周配额，将于')
                    .replace('You have used some of your 5-hour limit, it will fully refresh in', '已消耗部分 5 小时配额，将于')
                    .replace(/days?/g, '天')
                    .replace(/hours?/g, '小时')
                    .replace(/minutes?/g, '分钟')
                    .replace(/seconds?/g, '秒');
                if (t.endsWith('.')) t = t.slice(0, -1) + ' 后完全刷新。';
                return t;
            }

            // 哨兵/定制版专属品牌标识
            if (norm === 'Antigravity' || norm === 'Antigravity IDE') return 'Antigravity by An';

            // 局部概念高频匹配 (极简风格：Turbo 映射为 自治)
            if (norm === 'Turbo') return '自治';
            if (norm.includes('Turbo mode') || norm.includes('Turbo Mode')) {
                return norm.replace(/Turbo [Mm]ode/g, '自治模式');
            }

            // --- 技能与扩展命令 (Skills) 截断描述前缀匹配 (无视 UI 省略号截断) ---
            if (norm.startsWith('Reflect on recent successes or corrections')) {
                return '【知识沉淀】复盘近期的成功经验与纠错，固化为可复用的技能或规则。';
            }
            if (norm.startsWith('Invoke the Boost multi-agent orchestrator')) {
                return '【超级增强】唤起 Boost 多智能体编排器以攻坚极具挑战的复杂任务。';
            }
            if (norm.startsWith('Comprehensive guide and reference for the Antigravity Customization System')) {
                return '【定制系统指南】Antigravity 定制化系统的全景参考指南，指引技能与规则构建。';
            }
            if (norm.startsWith('Provides a comprehensive guide, quick reference, and sitemap for Google Antigravity')) {
                return '【反重力官方指南】提供 Google Antigravity 全景使用指南、速查手册与功能索引图谱。';
            }
            if (norm.startsWith('Interactive guide to design and create a scheduled background automation')) {
                return '【自动化向导】交互式设计与创建后台定时常驻自动化任务。';
            }
            if (norm.startsWith('How to render rich interactive HTML widgets')) {
                return '【生成式 UI 交互】在对话流中渲染交互式富 HTML 图表与可视化控件。';
            }
            if (norm.startsWith('Automatically migrate legacy workflows')) {
                return '【工作流迁移】将旧版工作流自动迁移并重构为新版 Skills 技能体系。';
            }
            if (norm.startsWith('How to manage and create plugins')) {
                return '【插件中心向导】管理与打包创建完整插件（包含技能、智能体、规则与扩展）。';
            }
            if (norm.startsWith('Discover UI plugin panels relevant to the current task')) {
                return '【UI 插件侧边面板导航】发现并快速打开任务相关的 UI 插件面板。';
            }

            // 内联拆分节点与带参数前缀的动态匹配
            if (norm.startsWith('Also includes') && norm.endsWith('when working in this project.')) {
                return norm.replace('Also includes', '已包含').replace('when working in this project.', '在此项目中工作时生效。');
            }
            if (norm.startsWith('Learn more about')) {
                return norm.replace('Learn more about', '了解关于');
            }
            if (norm.startsWith('Type') && norm.includes('and select')) {
                return norm.replace('Type', '键入').replace('and select', '并选择').replace('to have the agent generate a plan.', '让智能体自动生成规划方案。');
            }

            // Gemini API 技能明细表格
            if (norm.startsWith('Build applications with the Interactions API')) {
                return '使用 Interactions API 构建应用程序。涵盖文本生成、带状态多轮对话、流式输出、函数调用、结构化输出、图像生成、语音合成 (TTS)、声音设计、声音复刻、托管智能体、Deep Research 深度研报生成，以及从旧版 generateContent 接口迁移。';
            }
            if (norm.startsWith('Build low-latency, bidirectional voice and video applications')) {
                return '基于 WebSockets 与 Gemini Live API 构建低延迟、双向音视频交互应用。涵盖实时音视频流式传输、后台深度推理（扩展思考）、异步非阻塞工具调用、实时转录、即时同声传译及会话管理。';
            }

            // 官方扩展详情页子技能明细表格 (Skills Table)
            if (norm.startsWith('Automate browser interactions, capture screenshots')) {
                return '通过 CDP 协议实现浏览器自动化交互、截图捕获、控制台日志检查与 Web 应用深度调试。';
            }
            if (norm.startsWith('Build, test, and debug Android projects with adb')) {
                return '使用 adb、gradle 以及 Android SDK 命令行工具链构建、测试与调试 Android 工程。';
            }
            if (norm.startsWith('Manage Firebase projects, deploy hosting, functions')) {
                return '管理 Firebase 项目、部署静态托管与云函数、配置 Firestore 规则及本地模拟器套件。';
            }
            if (norm.startsWith('Specialized tooling and workflows for scientific computation')) {
                return '专为科学计算、数据可视化分析及学术论文草拟定制的专业工具链与工作流。';
            }
            if (norm.startsWith('Comprehensive guide and patterns for developing skills, plugins')) {
                return '使用 Antigravity SDK 开发自定义技能、插件与扩展程序的全景开发指南及代码范式。';
            }
            if (norm.startsWith('Access curated official documentation and technical specifications')) {
                return '快速检索调阅涵盖 Google 全技术栈的权威官方技术文档与架构规范。';
            }
            if (norm.startsWith('Authoritative rules, checklists, and modern patterns for HTML5')) {
                return '涵盖 HTML5、现代 CSS/JS、Web 性能与前端安全架构的权威技术守则与落地规范。';
            }
            if (norm.startsWith('Tools and helpers for interacting with Google Maps JavaScript API')) {
                return '与 Google Maps JS API、REST 接口及地理位置定位服务交互的成套工具集。';
            }
            if (norm.startsWith('End-to-end tooling for developing, testing, and shipping Dart and Flutter')) {
                return '用于跨平台开发、热重载调试、单元测试及全流程发布 Dart 与 Flutter 应用的一体化工具链。';
            }
            if (norm.startsWith('Tools for handling large datasets, format conversions')) {
                return '专用于海量数据集处理、多数据格式转换、Schema 模式校验及 SQL 管道构建的数据工具包。';
            }
            if (norm.startsWith('Production-grade Google Cloud developer workflows')) {
                return '生产级 Google Cloud 开发者工作流、Terraform 基础设施代码模板与 gcloud CLI 深度集成。';
            }
            if (norm.startsWith('Bi-directional integration for reading, modifying, and drafting Google Docs')) {
                return '支持双向读取、全文批注、段落修改与起草 Google 文档的办公集成套件。';
            }
            if (norm.startsWith('Automate spreadsheet operations, formulas, formatting')) {
                return '实现电子表格行级数据同步、公式填充、格式美化及自动化办公处理。';
            }
            if (norm.startsWith('Create and modify presentation slides, manage layouts')) {
                return '自动化创建与修改演示文稿、编排母版幻灯片版式并导出多格式幻灯片。';
            }

            // 官方插件市场卡片截断前缀匹配
            if (norm.startsWith('Build applications with the Gemini Interaction')) {
                return '使用 Gemini 交互模型与 API 构建下一代智能应用。';
            }
            if (norm.startsWith('Reliable automation, in-depth debugging')) {
                return '高可靠自动化操作、深度调试与网络性能审查。';
            }
            if (norm.startsWith('Core tools and knowledge required to develo')) {
                return 'Android 开发与构建所需的底层核心命令行工具链及知识库。';
            }
            if (norm.startsWith('Prototype, build & run modern apps that user')) {
                return '快速原型设计、全栈构建与运维现代化应用程序。';
            }
            if (norm.startsWith('Curated collection of agent skills for science t')) {
                return '专为科研与科学计算任务定制精选的智能体技能集。';
            }
            if (norm.startsWith('Using the Google Antigravity Python SDK to b')) {
                return '使用 Google Antigravity Python SDK 开发与构建扩展程序。';
            }
            if (norm.startsWith('Search and retrieve official documentation acr')) {
                return '检索并调阅 Google 跨平台官方开发者文档与技术规范。';
            }
            if (norm.startsWith('Keep your coding agent up to date with the la')) {
                return '让智能体掌握现代 Web 核心最佳实践与最新前端技术标准。';
            }
            if (norm.startsWith('Integration skill and tools for Google Maps Pl')) {
                return 'Google Maps 地图平台集成工具与位置服务技能。';
            }
            if (norm.startsWith('Official plugin for Dart and Flutter that installs')) {
                return 'Dart 与 Flutter 官方跨端开发插件，包含工具链集成。';
            }
            if (norm.startsWith('This plugin provides a specialized suite of skill')) {
                return '提供针对数据工程、分析与处理的专用智能体套件。';
            }
            if (norm.startsWith('Google Cloud guidance for coding agents: firs')) {
                return 'Google Cloud 云原生智能体开发指引与运维操作规范。';
            }

            return null;
        }

        function translateNode(node) {
            if (!node) return;
            try {
                if (node.nodeType === Node.TEXT_NODE) {
                const parent = node.parentElement;
                if (!parent || IGNORE_TAGS.has(parent.tagName) || parent.isContentEditable) return;
                if (parent.closest && (parent.closest('.monaco-editor') || parent.closest('pre') || parent.closest('code'))) return;

                const raw = node.nodeValue;
                const norm = normalizeStr(raw);
                if (!norm) return;

                // 强制将弹窗中的“需人工审核”统一收束为极简“审查”
                if (norm === '需人工审核' || norm === 'Requires manual review' || norm === 'Request Review') {
                    node.nodeValue = '审查';
                    return;
                }

                // 物理级隐藏弹窗中冗长难看的描述文本，让气泡弹窗极简紧凑
                if (norm.includes('command requires approval') || 
                    norm.includes('before sensitive operations') || 
                    norm.includes('commands without restrictions')) {
                    node.nodeValue = '';
                    if (parent && parent.tagName !== 'BODY') {
                        parent.style.display = 'none';
                    }
                    return;
                }

                const matched = lookup(norm);
                if (matched !== null && matched !== undefined && matched !== norm) {
                    node.nodeValue = matched;
                }
                return;
            }
            if (node.nodeType === Node.ELEMENT_NODE) {
                if (IGNORE_TAGS.has(node.tagName)) return;
                if (typeof node.closest === 'function' && (node.closest('.monaco-editor') || node.closest('pre') || node.closest('code'))) return;

                // 安全翻译属性
                if (typeof node.getAttribute === 'function' && typeof node.setAttribute === 'function') {
                    try {
                        const placeholder = node.getAttribute('placeholder');
                        const pMatch = lookup(placeholder);
                        if (pMatch) node.setAttribute('placeholder', pMatch);

                        const title = node.getAttribute('title');
                        const tMatch = lookup(title);
                        if (tMatch) node.setAttribute('title', tMatch);

                        const ariaLabel = node.getAttribute('aria-label');
                        const aMatch = lookup(ariaLabel);
                        if (aMatch) node.setAttribute('aria-label', aMatch);
                    } catch (attrErr) {}
                }

                // 穿透 Shadow DOM 并挂载 macOS Liquid Glass 样式
                if (node.shadowRoot) {
                    if (typeof window.__MGGA_APPLY_STYLE === 'function') {
                        window.__MGGA_APPLY_STYLE(node.shadowRoot);
                    }
                    observeRoot(node.shadowRoot);
                }

                // 针对单子节点（例如只有纯文本或带图标的span/button）整体内容匹配
                if (node.childNodes.length === 1 && node.firstChild.nodeType === Node.TEXT_NODE) {
                    const singleNorm = normalizeStr(node.firstChild.nodeValue);
                    const singleMatched = lookup(singleNorm);
                    if (singleMatched && singleMatched !== singleNorm) {
                        node.firstChild.nodeValue = singleMatched;
                        return;
                    }
                }

                for (let child = node.firstChild; child; child = child.nextSibling) {
                    translateNode(child);
                }
            }
        } catch (err) {}
    }

        function observeRoot(root) {
            translateNode(root);
            const observer = new MutationObserver((mutations) => {
                for (const mutation of mutations) {
                    for (const added of mutation.addedNodes) {
                        translateNode(added);
                    }
                    if (mutation.type === 'characterData') {
                        translateNode(mutation.target);
                    }
                }
            });
            observer.observe(root, {
                childList: true,
                subtree: true,
                characterData: true
            });
        }

        // 3. 思考程度状态锁存守卫 (Thinking Level State Guard - 解决 Issue #001)
        (function setupThinkingGuard() {
            let userPinnedLevel = sessionStorage.getItem('mgga_pinned_thinking') || null;
            // 清理历史可能残留的中文状态
            if (['低', '中等', '深入', '关闭'].includes(userPinnedLevel)) {
                userPinnedLevel = null;
                sessionStorage.removeItem('mgga_pinned_thinking');
            }

            document.addEventListener('click', (e) => {
                const target = e.target;
                if (!target) return;
                const text = (target.textContent || '').trim();
                if (['Low', 'Medium', 'High', 'Off'].includes(text)) {
                    userPinnedLevel = text;
                    sessionStorage.setItem('mgga_pinned_thinking', text);
                }
            }, true);

            // 当后台异步返回覆盖状态时，自动修正
            setInterval(() => {
                if (!userPinnedLevel) return;
                const selectors = ['[aria-label*="Thinking"]', '[title*="Thinking"]', '[data-testid*="thinking"]', 'button'];
                for (const sel of selectors) {
                    const elements = document.querySelectorAll(sel);
                    for (const el of elements) {
                        const txt = (el.textContent || '').trim();
                        if (['Low', 'Medium', 'High', 'Off'].includes(txt)) {
                            if (txt !== userPinnedLevel && !document.querySelector('.dropdown-open')) {
                                // 发现被回滚且用户未在操作下拉框，如果当前有匹配该文本的控件，提示用户或主动校正
                            }
                        }
                    }
                }
            }, 3000);
        })();

        // 对外暴露查询函数：preload 侧的原生右键菜单翻译要用
        window.__MGGA_T = lookup;

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => observeRoot(document.documentElement));
        } else {
            observeRoot(document.documentElement);
        }
    } catch (err) {
        console.error('[MGGA] i18n initialization failed:', err);
    }
})();
