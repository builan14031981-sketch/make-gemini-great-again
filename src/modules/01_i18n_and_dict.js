// [MGGA 动态热重载外挂引擎 - 单一真实数据源 SSOT 全量穿透严谨编译版]
console.log('%c[MGGA] 全量 17 官方插件与 148 技能大白话引擎加载成功！词库数: 710', 'color: #00ff00; font-weight: bold;');

var _win = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this);

_win.__MGGA_LIVE_DICT = {
    // --- 侧边栏显示与排序选项菜单 ---
    "Group By": "分组方式",
    "Sort Conversations": "会话排序",
    "Sort Projects": "项目排序",
    "Filter": "过滤筛选",
    "Display": "显示设置",
    "Auto Pin": "自动置顶",
    "Archived Only": "仅看已归档",
    "Mark all as read": "全部标记为已读",
    "Mark All as Read": "全部标记为已读",
    "Recent": "最近",
    "Alphabetical": "按字母排序",
    "Custom": "自定义排序",
    "Activity": "最近活跃",
    "Updated": "最近更新",
    "Created": "创建时间",
    "All Projects": "所有项目",
    "Current Project": "当前项目",
    "No Project": "无项目",
    "Project options": "项目选项",
    "Conversation options": "会话选项",
    "More options": "更多选项",
    "New conversation in project": "在项目中新建会话",
    "Weekly limit": "每周额度",
    "5h limit": "5小时额度",

    // --- 项目与工作区右键与三点菜单 ---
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
    "What's included": "包含内容",
    "What's Included": "包含内容",
    "Bundled Skills": "内置技能集",
    "Overview": "概览",
    "Skills": "技能列表",
    "MCP": "MCP 服务",
    "MCP servers": "MCP 协议服务",
    "MCP server": "MCP 协议服务",
    "Rules": "规则",
    "Routing Rules": "路由分发规则",
    "Agents": "智能体",
    "Skill": "技能标识",
    "Description": "功能说明",
    "Tools": "工具列表",
    "Prompts": "提示词模版",
    "Configuration": "配置选项",
    "Prerequisites": "先决条件与环境准备",
    "API key:": "API 密钥:",
    "SDK installation:": "SDK 依赖安装:",
    "Python:": "Python 环境:",
    "JavaScript / TypeScript:": "JavaScript / TypeScript 环境:",
    "Example prompts": "示例提示词模版",
    "Example Prompts": "示例提示词模版",
    "Resources": "官方权威资源与文档",
    "Commands": "扩展命令",
    "GitHub Repository": "GitHub 开源仓库",
    "Plugin in Action": "插件实战演示",
    "Included Components": "包含的核心组件",
    "Authentication & Setup": "身份认证与环境初始化",
    "Usage": "使用指南",
    "Customizing or creating extensions": "自定义或创建扩展",
    "Learn More": "了解更多与使用案例",
    "Licensing & Disclaimer": "开源协议与免责声明",
    "This is a preview of the plugin's source. Nothing below is active until you install it.": "这是该插件源代码的预览。在完成安装前，以下所有功能均未激活。",
    "API key": "API 密钥",
    "SDK installation": "SDK 依赖安装",
    "Python": "Python 环境",
    "JavaScript / TypeScript": "JavaScript / TypeScript 环境",
    "Node.js": "Node.js 环境",
    "Node.js (latest LTS recommended).": "Node.js 环境（建议安装最新的 LTS 长期支持版）。",
    "Environment awareness": "环境感知",
    "Environment awareness:": "环境感知:",
    "Review": "安全审查",
    "Review:": "安全审查:",
    "Interaction with guardrails": "带安全防护的交互",
    "Interaction with guardrails:": "带安全防护的交互:",
    "Project Scaffolding": "项目脚手架",
    "Device & Emulator Management": "真机与模拟器管理",
    "Agent Skills Management": "智能体技能管理",
    "UI Layout Inspection & Screen Analysis": "UI 布局检查与屏幕分析",
    "Journey Testing": "全流程旅程测试",
    "Official Android Knowledge Base": "官方 Android 知识库",
    "+ New": "+ 新建",
    "New": "新建",
    "Create with Prompt": "基于提示词创建",
    "Create with prompt": "基于提示词创建",
    "Search automations...": "搜索自动化任务...",
    "Search automations": "搜索自动化任务",
    "No automations configured.": "暂无已配置的自动化任务。",
    "No automations configured": "暂无已配置的自动化任务",
    "Automation name": "自动化任务名称",
    "Run schedule": "调度计划",
    "Schedule": "计划周期",
    "Cron expression": "Cron 表达式",
    "Every day": "每天",
    "Every hour": "每小时",
    "Every week": "每周",
    "Every month": "每月",
    "Active": "已激活",
    "Inactive": "未激活",
    "Last run": "上次运行",
    "Next run": "下次运行",
    "Edit automation": "编辑自动化",
    "Delete automation": "删除自动化",
    "This plugin provides a specialized suite of skills for data engineers and database practitioners working on Google Cloud. It acts as an expert assistant, allowing you to use natural language prompts in your preferred coding agent to architect complex data pipelines, transform data with dbt, write Spark and BigQuery SQL notebooks, and orchestrate end-to-end workflows across GCP's data ecosystem.": "专为 Google Cloud 数据工程师打造的助手，用大白话就能自动搭建复杂数据管道、写 Spark 和 BigQuery SQL、跑 dbt 任务与编排整套数据工作流。",
    "data-agent-kit-plugin": "Data Agent Kit 数据工程套件",
    "Data Agent Kit": "Data Agent Kit 数据工程套件",
    "Check availability, schedule events, and RSVP.": "智能管理个人与团队日程，自动查看空闲时间、预约排期会议、发送与回复日程邀请。",
    "gcalendar": "Google 日历",
    "Google Calendar": "Google 日历",
    "Read, draft, and edit docs.": "在线文档全能助手，支持读取链接总结正文、草拟新文档、批量修改润色及协同批注。",
    "gdocs": "Google 文档",
    "Google Docs": "Google 文档",
    "Search, upload, download, and share files.": "云盘文件全景管家，飞速搜索文件、整理分类文件夹、安全上传下载及批量共享管理。",
    "gdrive": "Google 云端硬盘",
    "Google Drive": "Google 云端硬盘",
    "Read, write, and format spreadsheets.": "电子表格数据专家，自动提取分析数据、生成带公式的分析报表、制作图表及数据透视表。",
    "gsheets": "Google 表格",
    "Google Sheets": "Google 表格",
    "Read, edit, and export presentations.": "演示文稿制作助手，自动将备忘草稿转为专业 PPT 幻灯片、编排演讲备注并导出 PDF。",
    "gslides": "Google 幻灯片",
    "Google Slides": "Google 幻灯片",
    "Core tools and knowledge required to develop for Android.": "Android 移动开发必备底层工具链，直接调用 adb 和 gradle 进行工程构建、真机调试与打包发布。",
    "android-cli-plugin": "Android 命令行工具箱",
    "Android CLI": "Android 命令行工具箱",
    "Reliable automation, in-depth debugging, and performance analysis in Chrome using Chrome DevTools and Puppeteer": "浏览器深度调试与自动化利器，支持无头网页自动化、网络请求抓包分析、性能体检与内存排查。",
    "chrome-devtools-plugin": "Chrome 开发者工具",
    "Chrome DevTools": "Chrome 开发者工具",
    "Prototype, build & run modern apps that users love with Firebase's backend, AI, and operational infrastructure.": "现代全栈开发大本营，一键配置用户认证、云数据库规则、静态与 SSR 网页托管及接入 AI 能力。",
    "firebase": "Firebase 全栈云平台",
    "Firebase": "Firebase 全栈云平台",
    "Using the Google Antigravity Python SDK to build AI agents": "使用官方 Python SDK 开发、编排并部署自主运行的 AI 智能体与高阶桌面扩展。",
    "google-antigravity-sdk": "Google Antigravity 智能体 SDK",
    "Google Antigravity SDK": "Google Antigravity 智能体 SDK",
    "Search and retrieve official documentation across Google Cloud, Gemini, Android, Firebase, Flutter, and Web. Requires Google Cloud credentials (ADC) or an API key.": "直连 Google 官方最新技术文档，涵盖云平台、Android、Gemini、Firebase 与 Flutter 权威规范。",
    "google-developer-knowledge": "Google 官方开发者知识库",
    "Google Developer Knowledge": "Google 官方开发者知识库",
    "Integration skill and tools for Google Maps Platform APIs": "Google Maps 官方 API 集成套件，提供高精度地理定位、地址检索、路线规划与地图交互。",
    "google_maps_platform": "Google 地图平台",
    "Google Maps Platform": "Google 地图平台",
    "Curated collection of agent skills for science tasks.": "专为科研人员打造的工具箱，精选 40+ 项顶尖生物信息学、药物研发、文献检索与基因组分析专用技能。",
    "science": "Science 科学计算套件",
    "Science": "Science 科学计算套件",
    "Build applications with the Gemini Interactions API and Live API, including text, image, video, and speech generation, managed agents, and real-time multimodal streaming.": "为智能体接入最新 SDK 与官方文档，快速构建对话、生图、做视频、语音合成及实时双向音视频应用。",
    "gemini-api": "Gemini 官方 API 与模型套件",
    "Gemini API": "Gemini 官方 API 与模型套件",
    "Google Cloud guidance for coding agents: first-project onboarding, authentication and credential selection, and safety-critical validation for gcloud CLI commands. Includes the Google Developer Knowledge MCP server for grounded, up-to-date Google Cloud documentation.": "Google Cloud 云上开发向导，涵盖新项目开通、结算绑定、身份登录鉴权与 gcloud 命令安全体检。",
    "google-cloud-developer": "Google Cloud 开发者中心",
    "Google Cloud Developer": "Google Cloud 开发者中心",
    "Keep your coding agent up to date with the latest web best practices.": "紧跟当今现代 Web 最新标准，提供 HTML5、现代 CSS 布局、弹窗规范及扩展开发的权威最佳实践。",
    "modern-web-guidance-plugin": "现代 Web 前端开发权威规范",
    "Modern Web Guidance": "现代 Web 前端开发权威规范",
    "Official plugin for Dart and Flutter that installs Flutter/Dart Skills, Rules, Custom Agents, and Dart MCP server for building natively compiled, visually stunning applications for mobile, web, desktop, and embedded devices from a single codebase": "一套代码通吃手机、电脑和网页端，提供 Flutter 组件库构建、UI 布局自适应、自动化测试与代码体检。",
    "flutter": "Dart 与 Flutter 官方跨端开发套件",
    "Dart and Flutter": "Dart 与 Flutter 官方跨端开发套件",
    "Create a PySpark notebook to train a distributed Random Forest model on the BigQuery table my_transactions": "帮我在 BigQuery 的 my_transactions 表上创建一个 PySpark 脚本，训练一个分布式随机森林模型",
    "\"Create a PySpark notebook to train a distributed Random Forest model on the BigQuery table my_transactions\"": "“帮我在 BigQuery 的 my_transactions 表上创建一个 PySpark 脚本，训练一个分布式随机森林模型”",
    "“Create a PySpark notebook to train a distributed Random Forest model on the BigQuery table my_transactions”": "“帮我在 BigQuery 的 my_transactions 表上创建一个 PySpark 脚本，训练一个分布式随机森林模型”",
    "*Create a PySpark notebook to train a distributed Random Forest model on the BigQuery table my_transactions*": "“帮我在 BigQuery 的 my_transactions 表上创建一个 PySpark 脚本，训练一个分布式随机森林模型”",
    "*\"Create a PySpark notebook to train a distributed Random Forest model on the BigQuery table my_transactions\"*": "“帮我在 BigQuery 的 my_transactions 表上创建一个 PySpark 脚本，训练一个分布式随机森林模型”",
    "*“Create a PySpark notebook to train a distributed Random Forest model on the BigQuery table my_transactions”*": "“帮我在 BigQuery 的 my_transactions 表上创建一个 PySpark 脚本，训练一个分布式随机森林模型”",
    "Find datasets about customer orders in Knowledge Catalog and show their lineage": "在知识目录里帮我查找所有客户订单的数据集，并展示数据流向血缘图",
    "\"Find datasets about customer orders in Knowledge Catalog and show their lineage\"": "“在知识目录里帮我查找所有客户订单的数据集，并展示数据流向血缘图”",
    "“Find datasets about customer orders in Knowledge Catalog and show their lineage”": "“在知识目录里帮我查找所有客户订单的数据集，并展示数据流向血缘图”",
    "*Find datasets about customer orders in Knowledge Catalog and show their lineage*": "“在知识目录里帮我查找所有客户订单的数据集，并展示数据流向血缘图”",
    "*\"Find datasets about customer orders in Knowledge Catalog and show their lineage\"*": "“在知识目录里帮我查找所有客户订单的数据集，并展示数据流向血缘图”",
    "*“Find datasets about customer orders in Knowledge Catalog and show their lineage”*": "“在知识目录里帮我查找所有客户订单的数据集，并展示数据流向血缘图”",
    "My last Dataflow job failed. Find the root cause in the logs and propose a fix": "我刚才跑的 Dataflow 任务报错失败了，请在日志里查出原因并告诉我怎么修复",
    "\"My last Dataflow job failed. Find the root cause in the logs and propose a fix\"": "“我刚才跑的 Dataflow 任务报错失败了，请在日志里查出原因并告诉我怎么修复”",
    "“My last Dataflow job failed. Find the root cause in the logs and propose a fix”": "“我刚才跑的 Dataflow 任务报错失败了，请在日志里查出原因并告诉我怎么修复”",
    "*My last Dataflow job failed. Find the root cause in the logs and propose a fix*": "“我刚才跑的 Dataflow 任务报错失败了，请在日志里查出原因并告诉我怎么修复”",
    "*\"My last Dataflow job failed. Find the root cause in the logs and propose a fix\"*": "“我刚才跑的 Dataflow 任务报错失败了，请在日志里查出原因并告诉我怎么修复”",
    "*“My last Dataflow job failed. Find the root cause in the logs and propose a fix”*": "“我刚才跑的 Dataflow 任务报错失败了，请在日志里查出原因并告诉我怎么修复”",
    "Book 30 minutes with Priya and Sam next week": "帮我下周约一个和 Priya、Sam 的 30 分钟会议",
    "\"Book 30 minutes with Priya and Sam next week\"": "“帮我下周约一个和 Priya、Sam 的 30 分钟会议”",
    "“Book 30 minutes with Priya and Sam next week”": "“帮我下周约一个和 Priya、Sam 的 30 分钟会议”",
    "*Book 30 minutes with Priya and Sam next week*": "“帮我下周约一个和 Priya、Sam 的 30 分钟会议”",
    "*\"Book 30 minutes with Priya and Sam next week\"*": "“帮我下周约一个和 Priya、Sam 的 30 分钟会议”",
    "*“Book 30 minutes with Priya and Sam next week”*": "“帮我下周约一个和 Priya、Sam 的 30 分钟会议”",
    "What's on my calendar today? Flag any conflicts": "看看我今天日程都有什么安排，如果有时间冲突请标出来",
    "\"What's on my calendar today? Flag any conflicts\"": "“看看我今天日程都有什么安排，如果有时间冲突请标出来”",
    "“What's on my calendar today? Flag any conflicts”": "“看看我今天日程都有什么安排，如果有时间冲突请标出来”",
    "*What's on my calendar today? Flag any conflicts*": "“看看我今天日程都有什么安排，如果有时间冲突请标出来”",
    "*\"What's on my calendar today? Flag any conflicts\"*": "“看看我今天日程都有什么安排，如果有时间冲突请标出来”",
    "*“What's on my calendar today? Flag any conflicts”*": "“看看我今天日程都有什么安排，如果有时间冲突请标出来”",
    "Block focus time before Friday's launch review": "在周五的产品发布会之前，帮我锁下一段免打扰的专注工作时间",
    "\"Block focus time before Friday's launch review\"": "“在周五的产品发布会之前，帮我锁下一段免打扰的专注工作时间”",
    "“Block focus time before Friday's launch review”": "“在周五的产品发布会之前，帮我锁下一段免打扰的专注工作时间”",
    "*Block focus time before Friday's launch review*": "“在周五的产品发布会之前，帮我锁下一段免打扰的专注工作时间”",
    "*\"Block focus time before Friday's launch review\"*": "“在周五的产品发布会之前，帮我锁下一段免打扰的专注工作时间”",
    "*“Block focus time before Friday's launch review”*": "“在周五的产品发布会之前，帮我锁下一段免打扰的专注工作时间”",
    "Summarize this design doc and list the open questions": "提炼这份设计文档的核心内容，并列出目前悬而未决的问题",
    "\"Summarize this design doc and list the open questions\"": "“提炼这份设计文档的核心内容，并列出目前悬而未决的问题”",
    "“Summarize this design doc and list the open questions”": "“提炼这份设计文档的核心内容，并列出目前悬而未决的问题”",
    "*Summarize this design doc and list the open questions*": "“提炼这份设计文档的核心内容，并列出目前悬而未决的问题”",
    "*\"Summarize this design doc and list the open questions\"*": "“提炼这份设计文档的核心内容，并列出目前悬而未决的问题”",
    "*“Summarize this design doc and list the open questions”*": "“提炼这份设计文档的核心内容，并列出目前悬而未决的问题”",
    "Draft a launch announcement in a new doc from my notes": "根据我的备忘草稿，在新文档里起草一份产品上线发布公告",
    "\"Draft a launch announcement in a new doc from my notes\"": "“根据我的备忘草稿，在新文档里起草一份产品上线发布公告”",
    "“Draft a launch announcement in a new doc from my notes”": "“根据我的备忘草稿，在新文档里起草一份产品上线发布公告”",
    "*Draft a launch announcement in a new doc from my notes*": "“根据我的备忘草稿，在新文档里起草一份产品上线发布公告”",
    "*\"Draft a launch announcement in a new doc from my notes\"*": "“根据我的备忘草稿，在新文档里起草一份产品上线发布公告”",
    "*“Draft a launch announcement in a new doc from my notes”*": "“根据我的备忘草稿，在新文档里起草一份产品上线发布公告”",
    "Reply to the open comments on my doc and resolve them": "帮我回复文档里的所有未决批注，并把它们标记为已解决",
    "\"Reply to the open comments on my doc and resolve them\"": "“帮我回复文档里的所有未决批注，并把它们标记为已解决”",
    "“Reply to the open comments on my doc and resolve them”": "“帮我回复文档里的所有未决批注，并把它们标记为已解决”",
    "*Reply to the open comments on my doc and resolve them*": "“帮我回复文档里的所有未决批注，并把它们标记为已解决”",
    "*\"Reply to the open comments on my doc and resolve them\"*": "“帮我回复文档里的所有未决批注，并把它们标记为已解决”",
    "*“Reply to the open comments on my doc and resolve them”*": "“帮我回复文档里的所有未决批注，并把它们标记为已解决”",
    "Find last quarter's budget and share it with Alex": "帮我找到上个季度的预算表格，并把它共享给 Alex",
    "\"Find last quarter's budget and share it with Alex\"": "“帮我找到上个季度的预算表格，并把它共享给 Alex”",
    "“Find last quarter's budget and share it with Alex”": "“帮我找到上个季度的预算表格，并把它共享给 Alex”",
    "*Find last quarter's budget and share it with Alex*": "“帮我找到上个季度的预算表格，并把它共享给 Alex”",
    "*\"Find last quarter's budget and share it with Alex\"*": "“帮我找到上个季度的预算表格，并把它共享给 Alex”",
    "*“Find last quarter's budget and share it with Alex”*": "“帮我找到上个季度的预算表格，并把它共享给 Alex”",
    "Move this week's design exports into the Launch folder": "把本周导出的所有设计文件归档移动到 Launch 文件夹中",
    "\"Move this week's design exports into the Launch folder\"": "“把本周导出的所有设计文件归档移动到 Launch 文件夹中”",
    "“Move this week's design exports into the Launch folder”": "“把本周导出的所有设计文件归档移动到 Launch 文件夹中”",
    "*Move this week's design exports into the Launch folder*": "“把本周导出的所有设计文件归档移动到 Launch 文件夹中”",
    "*\"Move this week's design exports into the Launch folder\"*": "“把本周导出的所有设计文件归档移动到 Launch 文件夹中”",
    "*“Move this week's design exports into the Launch folder”*": "“把本周导出的所有设计文件归档移动到 Launch 文件夹中”",
    "Download the Q3 report as a PDF": "把第三季度报告导出并下载成 PDF 格式",
    "\"Download the Q3 report as a PDF\"": "“把第三季度报告导出并下载成 PDF 格式”",
    "“Download the Q3 report as a PDF”": "“把第三季度报告导出并下载成 PDF 格式”",
    "*Download the Q3 report as a PDF*": "“把第三季度报告导出并下载成 PDF 格式”",
    "*\"Download the Q3 report as a PDF\"*": "“把第三季度报告导出并下载成 PDF 格式”",
    "*“Download the Q3 report as a PDF”*": "“把第三季度报告导出并下载成 PDF 格式”",
    "Find the trends and outliers in this sales sheet": "分析这份销售数据表，帮我找出整体发展趋势和明显的异常数据",
    "\"Find the trends and outliers in this sales sheet\"": "“分析这份销售数据表，帮我找出整体发展趋势和明显的异常数据”",
    "“Find the trends and outliers in this sales sheet”": "“分析这份销售数据表，帮我找出整体发展趋势和明显的异常数据”",
    "*Find the trends and outliers in this sales sheet*": "“分析这份销售数据表，帮我找出整体发展趋势和明显的异常数据”",
    "*\"Find the trends and outliers in this sales sheet\"*": "“分析这份销售数据表，帮我找出整体发展趋势和明显的异常数据”",
    "*“Find the trends and outliers in this sales sheet”*": "“分析这份销售数据表，帮我找出整体发展趋势和明显的异常数据”",
    "Build a monthly budget tracker with formulas and a chart": "帮我建一个带自动计算公式和图表的月度预算记账表",
    "\"Build a monthly budget tracker with formulas and a chart\"": "“帮我建一个带自动计算公式和图表的月度预算记账表”",
    "“Build a monthly budget tracker with formulas and a chart”": "“帮我建一个带自动计算公式和图表的月度预算记账表”",
    "*Build a monthly budget tracker with formulas and a chart*": "“帮我建一个带自动计算公式和图表的月度预算记账表”",
    "*\"Build a monthly budget tracker with formulas and a chart\"*": "“帮我建一个带自动计算公式和图表的月度预算记账表”",
    "*“Build a monthly budget tracker with formulas and a chart”*": "“帮我建一个带自动计算公式和图表的月度预算记账表”",
    "Import this CSV and turn it into a pivot table by region": "导入这个 CSV 数据文件，并按照地区维度自动生成数据透视表",
    "\"Import this CSV and turn it into a pivot table by region\"": "“导入这个 CSV 数据文件，并按照地区维度自动生成数据透视表”",
    "“Import this CSV and turn it into a pivot table by region”": "“导入这个 CSV 数据文件，并按照地区维度自动生成数据透视表”",
    "*Import this CSV and turn it into a pivot table by region*": "“导入这个 CSV 数据文件，并按照地区维度自动生成数据透视表”",
    "*\"Import this CSV and turn it into a pivot table by region\"*": "“导入这个 CSV 数据文件，并按照地区维度自动生成数据透视表”",
    "*“Import this CSV and turn it into a pivot table by region”*": "“导入这个 CSV 数据文件，并按照地区维度自动生成数据透视表”",
    "Turn my project notes into a 10-slide pitch deck": "把我的项目大纲整理成一份 10 页的精美商业路演 PPT",
    "\"Turn my project notes into a 10-slide pitch deck\"": "“把我的项目大纲整理成一份 10 页的精美商业路演 PPT”",
    "“Turn my project notes into a 10-slide pitch deck”": "“把我的项目大纲整理成一份 10 页的精美商业路演 PPT”",
    "*Turn my project notes into a 10-slide pitch deck*": "“把我的项目大纲整理成一份 10 页的精美商业路演 PPT”",
    "*\"Turn my project notes into a 10-slide pitch deck\"*": "“把我的项目大纲整理成一份 10 页的精美商业路演 PPT”",
    "*“Turn my project notes into a 10-slide pitch deck”*": "“把我的项目大纲整理成一份 10 页的精美商业路演 PPT”",
    "Add a summary slide and speaker notes to my review deck": "在我的评审 PPT 里加一页总结概括，并为每一页补上演讲者备忘词",
    "\"Add a summary slide and speaker notes to my review deck\"": "“在我的评审 PPT 里加一页总结概括，并为每一页补上演讲者备忘词”",
    "“Add a summary slide and speaker notes to my review deck”": "“在我的评审 PPT 里加一页总结概括，并为每一页补上演讲者备忘词”",
    "*Add a summary slide and speaker notes to my review deck*": "“在我的评审 PPT 里加一页总结概括，并为每一页补上演讲者备忘词”",
    "*\"Add a summary slide and speaker notes to my review deck\"*": "“在我的评审 PPT 里加一页总结概括，并为每一页补上演讲者备忘词”",
    "*“Add a summary slide and speaker notes to my review deck”*": "“在我的评审 PPT 里加一页总结概括，并为每一页补上演讲者备忘词”",
    "Export the final deck as a PDF": "将做好的最终定稿 PPT 导出为 PDF 格式",
    "\"Export the final deck as a PDF\"": "“将做好的最终定稿 PPT 导出为 PDF 格式”",
    "“Export the final deck as a PDF”": "“将做好的最终定稿 PPT 导出为 PDF 格式”",
    "*Export the final deck as a PDF*": "“将做好的最终定稿 PPT 导出为 PDF 格式”",
    "*\"Export the final deck as a PDF\"*": "“将做好的最终定稿 PPT 导出为 PDF 格式”",
    "*“Export the final deck as a PDF”*": "“将做好的最终定稿 PPT 导出为 PDF 格式”",
    "Create a new Android project called MyFirstApp using the empty-activity template": "用 empty-activity 模板帮我新建一个名为 MyFirstApp 的安卓工程",
    "\"Create a new Android project called MyFirstApp using the empty-activity template\"": "“用 empty-activity 模板帮我新建一个名为 MyFirstApp 的安卓工程”",
    "“Create a new Android project called MyFirstApp using the empty-activity template”": "“用 empty-activity 模板帮我新建一个名为 MyFirstApp 的安卓工程”",
    "*Create a new Android project called MyFirstApp using the empty-activity template*": "“用 empty-activity 模板帮我新建一个名为 MyFirstApp 的安卓工程”",
    "*\"Create a new Android project called MyFirstApp using the empty-activity template\"*": "“用 empty-activity 模板帮我新建一个名为 MyFirstApp 的安卓工程”",
    "*“Create a new Android project called MyFirstApp using the empty-activity template”*": "“用 empty-activity 模板帮我新建一个名为 MyFirstApp 的安卓工程”",
    "Run my app on a Samsung Galaxy Ultra device.": "把写好的 App 编译安装并运行在三星手机上",
    "\"Run my app on a Samsung Galaxy Ultra device.\"": "“把写好的 App 编译安装并运行在三星手机上”",
    "“Run my app on a Samsung Galaxy Ultra device.”": "“把写好的 App 编译安装并运行在三星手机上”",
    "*Run my app on a Samsung Galaxy Ultra device.*": "“把写好的 App 编译安装并运行在三星手机上”",
    "*\"Run my app on a Samsung Galaxy Ultra device.\"*": "“把写好的 App 编译安装并运行在三星手机上”",
    "*“Run my app on a Samsung Galaxy Ultra device.”*": "“把写好的 App 编译安装并运行在三星手机上”",
    "Test my app and make sure that it's ready to publish to Google Play.": "帮我对 App 进行全方位自动化测试，确保达到 Google Play 商店的上架标准",
    "\"Test my app and make sure that it's ready to publish to Google Play.\"": "“帮我对 App 进行全方位自动化测试，确保达到 Google Play 商店的上架标准”",
    "“Test my app and make sure that it's ready to publish to Google Play.”": "“帮我对 App 进行全方位自动化测试，确保达到 Google Play 商店的上架标准”",
    "*Test my app and make sure that it's ready to publish to Google Play.*": "“帮我对 App 进行全方位自动化测试，确保达到 Google Play 商店的上架标准”",
    "*\"Test my app and make sure that it's ready to publish to Google Play.\"*": "“帮我对 App 进行全方位自动化测试，确保达到 Google Play 商店的上架标准”",
    "*“Test my app and make sure that it's ready to publish to Google Play.”*": "“帮我对 App 进行全方位自动化测试，确保达到 Google Play 商店的上架标准”",
    "Set up Firebase in my app and connect it to a Firebase project": "在我的应用里初始化配置 Firebase，并连上对应的云端项目",
    "\"Set up Firebase in my app and connect it to a Firebase project\"": "“在我的应用里初始化配置 Firebase，并连上对应的云端项目”",
    "“Set up Firebase in my app and connect it to a Firebase project”": "“在我的应用里初始化配置 Firebase，并连上对应的云端项目”",
    "*Set up Firebase in my app and connect it to a Firebase project*": "“在我的应用里初始化配置 Firebase，并连上对应的云端项目”",
    "*\"Set up Firebase in my app and connect it to a Firebase project\"*": "“在我的应用里初始化配置 Firebase，并连上对应的云端项目”",
    "*“Set up Firebase in my app and connect it to a Firebase project”*": "“在我的应用里初始化配置 Firebase，并连上对应的云端项目”",
    "Add Firebase Authentication with Google sign-in to my app": "给我的应用集成 Firebase 用户系统，并加上 Google 账号一键登录功能",
    "\"Add Firebase Authentication with Google sign-in to my app\"": "“给我的应用集成 Firebase 用户系统，并加上 Google 账号一键登录功能”",
    "“Add Firebase Authentication with Google sign-in to my app”": "“给我的应用集成 Firebase 用户系统，并加上 Google 账号一键登录功能”",
    "*Add Firebase Authentication with Google sign-in to my app*": "“给我的应用集成 Firebase 用户系统，并加上 Google 账号一键登录功能”",
    "*\"Add Firebase Authentication with Google sign-in to my app\"*": "“给我的应用集成 Firebase 用户系统，并加上 Google 账号一键登录功能”",
    "*“Add Firebase Authentication with Google sign-in to my app”*": "“给我的应用集成 Firebase 用户系统，并加上 Google 账号一键登录功能”",
    "Write and audit Firestore security rules for my data model": "针对我的业务数据结构，编写并体检审计 Firestore 数据库的安全访问规则",
    "\"Write and audit Firestore security rules for my data model\"": "“针对我的业务数据结构，编写并体检审计 Firestore 数据库的安全访问规则”",
    "“Write and audit Firestore security rules for my data model”": "“针对我的业务数据结构，编写并体检审计 Firestore 数据库的安全访问规则”",
    "*Write and audit Firestore security rules for my data model*": "“针对我的业务数据结构，编写并体检审计 Firestore 数据库的安全访问规则”",
    "*\"Write and audit Firestore security rules for my data model\"*": "“针对我的业务数据结构，编写并体检审计 Firestore 数据库的安全访问规则”",
    "*“Write and audit Firestore security rules for my data model”*": "“针对我的业务数据结构，编写并体检审计 Firestore 数据库的安全访问规则”",
    "Add a Gemini-powered feature to my app with Firebase AI Logic": "借助 Firebase AI Logic 为我的应用接入 Gemini 驱动的 AI 智能特性",
    "\"Add a Gemini-powered feature to my app with Firebase AI Logic\"": "“借助 Firebase AI Logic 为我的应用接入 Gemini 驱动的 AI 智能特性”",
    "“Add a Gemini-powered feature to my app with Firebase AI Logic”": "“借助 Firebase AI Logic 为我的应用接入 Gemini 驱动的 AI 智能特性”",
    "*Add a Gemini-powered feature to my app with Firebase AI Logic*": "“借助 Firebase AI Logic 为我的应用接入 Gemini 驱动的 AI 智能特性”",
    "*\"Add a Gemini-powered feature to my app with Firebase AI Logic\"*": "“借助 Firebase AI Logic 为我的应用接入 Gemini 驱动的 AI 智能特性”",
    "*“Add a Gemini-powered feature to my app with Firebase AI Logic”*": "“借助 Firebase AI Logic 为我的应用接入 Gemini 驱动的 AI 智能特性”",
    "Deploy my web app with Firebase App Hosting": "使用 Firebase App Hosting 把我的网页应用一键发布部署上线",
    "\"Deploy my web app with Firebase App Hosting\"": "“使用 Firebase App Hosting 把我的网页应用一键发布部署上线”",
    "“Deploy my web app with Firebase App Hosting”": "“使用 Firebase App Hosting 把我的网页应用一键发布部署上线”",
    "*Deploy my web app with Firebase App Hosting*": "“使用 Firebase App Hosting 把我的网页应用一键发布部署上线”",
    "*\"Deploy my web app with Firebase App Hosting\"*": "“使用 Firebase App Hosting 把我的网页应用一键发布部署上线”",
    "*“Deploy my web app with Firebase App Hosting”*": "“使用 Firebase App Hosting 把我的网页应用一键发布部署上线”",
    "Look up the exact gcloud CLI command and IAM roles needed to deploy a Cloud Run service with Secret Manager": "帮我查一下通过 Secret Manager 部署 Cloud Run 服务所需的准确 gcloud 命令和对应权限角色",
    "\"Look up the exact gcloud CLI command and IAM roles needed to deploy a Cloud Run service with Secret Manager\"": "“帮我查一下通过 Secret Manager 部署 Cloud Run 服务所需的准确 gcloud 命令和对应权限角色”",
    "“Look up the exact gcloud CLI command and IAM roles needed to deploy a Cloud Run service with Secret Manager”": "“帮我查一下通过 Secret Manager 部署 Cloud Run 服务所需的准确 gcloud 命令和对应权限角色”",
    "*Look up the exact gcloud CLI command and IAM roles needed to deploy a Cloud Run service with Secret Manager*": "“帮我查一下通过 Secret Manager 部署 Cloud Run 服务所需的准确 gcloud 命令和对应权限角色”",
    "*\"Look up the exact gcloud CLI command and IAM roles needed to deploy a Cloud Run service with Secret Manager\"*": "“帮我查一下通过 Secret Manager 部署 Cloud Run 服务所需的准确 gcloud 命令和对应权限角色”",
    "*“Look up the exact gcloud CLI command and IAM roles needed to deploy a Cloud Run service with Secret Manager”*": "“帮我查一下通过 Secret Manager 部署 Cloud Run 服务所需的准确 gcloud 命令和对应权限角色”",
    "Look up the exact `gcloud` CLI command and IAM roles needed to deploy a Cloud Run service with Secret Manager.": "帮我查一下通过 Secret Manager 部署 Cloud Run 服务所需的准确 gcloud 命令和对应权限角色。",
    "\"Look up the exact `gcloud` CLI command and IAM roles needed to deploy a Cloud Run service with Secret Manager.\"": "“帮我查一下通过 Secret Manager 部署 Cloud Run 服务所需的准确 gcloud 命令和对应权限角色。”",
    "“Look up the exact `gcloud` CLI command and IAM roles needed to deploy a Cloud Run service with Secret Manager.”": "“帮我查一下通过 Secret Manager 部署 Cloud Run 服务所需的准确 gcloud 命令和对应权限角色。”",
    "*Look up the exact `gcloud` CLI command and IAM roles needed to deploy a Cloud Run service with Secret Manager.*": "“帮我查一下通过 Secret Manager 部署 Cloud Run 服务所需的准确 gcloud 命令和对应权限角色。”",
    "*\"Look up the exact `gcloud` CLI command and IAM roles needed to deploy a Cloud Run service with Secret Manager.\"*": "“帮我查一下通过 Secret Manager 部署 Cloud Run 服务所需的准确 gcloud 命令和对应权限角色。”",
    "*“Look up the exact `gcloud` CLI command and IAM roles needed to deploy a Cloud Run service with Secret Manager.”*": "“帮我查一下通过 Secret Manager 部署 Cloud Run 服务所需的准确 gcloud 命令和对应权限角色。”",
    "Search official Google documentation for how to implement structured outputs with the Gemini API": "检索 Google 官方文档，看看用 Gemini API 做结构化输出的标准写法是什么",
    "\"Search official Google documentation for how to implement structured outputs with the Gemini API\"": "“检索 Google 官方文档，看看用 Gemini API 做结构化输出的标准写法是什么”",
    "“Search official Google documentation for how to implement structured outputs with the Gemini API”": "“检索 Google 官方文档，看看用 Gemini API 做结构化输出的标准写法是什么”",
    "*Search official Google documentation for how to implement structured outputs with the Gemini API*": "“检索 Google 官方文档，看看用 Gemini API 做结构化输出的标准写法是什么”",
    "*\"Search official Google documentation for how to implement structured outputs with the Gemini API\"*": "“检索 Google 官方文档，看看用 Gemini API 做结构化输出的标准写法是什么”",
    "*“Search official Google documentation for how to implement structured outputs with the Gemini API”*": "“检索 Google 官方文档，看看用 Gemini API 做结构化输出的标准写法是什么”",
    "Search official Google documentation for how to implement structured outputs with the Gemini API.": "检索 Google 官方文档，看看用 Gemini API 做结构化输出的标准写法是什么。",
    "\"Search official Google documentation for how to implement structured outputs with the Gemini API.\"": "“检索 Google 官方文档，看看用 Gemini API 做结构化输出的标准写法是什么。”",
    "“Search official Google documentation for how to implement structured outputs with the Gemini API.”": "“检索 Google 官方文档，看看用 Gemini API 做结构化输出的标准写法是什么。”",
    "*Search official Google documentation for how to implement structured outputs with the Gemini API.*": "“检索 Google 官方文档，看看用 Gemini API 做结构化输出的标准写法是什么。”",
    "*\"Search official Google documentation for how to implement structured outputs with the Gemini API.\"*": "“检索 Google 官方文档，看看用 Gemini API 做结构化输出的标准写法是什么。”",
    "*“Search official Google documentation for how to implement structured outputs with the Gemini API.”*": "“检索 Google 官方文档，看看用 Gemini API 做结构化输出的标准写法是什么。”",
    "Compare Cloud Run, GKE Autopilot, and App Engine based on official Google Cloud architecture guides": "根据官方架构手册，详细对比一下 Cloud Run、GKE Autopilot 和 App Engine 的优劣与选型建议",
    "\"Compare Cloud Run, GKE Autopilot, and App Engine based on official Google Cloud architecture guides\"": "“根据官方架构手册，详细对比一下 Cloud Run、GKE Autopilot 和 App Engine 的优劣与选型建议”",
    "“Compare Cloud Run, GKE Autopilot, and App Engine based on official Google Cloud architecture guides”": "“根据官方架构手册，详细对比一下 Cloud Run、GKE Autopilot 和 App Engine 的优劣与选型建议”",
    "*Compare Cloud Run, GKE Autopilot, and App Engine based on official Google Cloud architecture guides*": "“根据官方架构手册，详细对比一下 Cloud Run、GKE Autopilot 和 App Engine 的优劣与选型建议”",
    "*\"Compare Cloud Run, GKE Autopilot, and App Engine based on official Google Cloud architecture guides\"*": "“根据官方架构手册，详细对比一下 Cloud Run、GKE Autopilot 和 App Engine 的优劣与选型建议”",
    "*“Compare Cloud Run, GKE Autopilot, and App Engine based on official Google Cloud architecture guides”*": "“根据官方架构手册，详细对比一下 Cloud Run、GKE Autopilot 和 App Engine 的优劣与选型建议”",
    "Compare Cloud Run, GKE Autopilot, and App Engine based on official Google Cloud architecture guides.": "根据官方架构手册，详细对比一下 Cloud Run、GKE Autopilot 和 App Engine 的优劣与选型建议。",
    "\"Compare Cloud Run, GKE Autopilot, and App Engine based on official Google Cloud architecture guides.\"": "“根据官方架构手册，详细对比一下 Cloud Run、GKE Autopilot 和 App Engine 的优劣与选型建议。”",
    "“Compare Cloud Run, GKE Autopilot, and App Engine based on official Google Cloud architecture guides.”": "“根据官方架构手册，详细对比一下 Cloud Run、GKE Autopilot 和 App Engine 的优劣与选型建议。”",
    "*Compare Cloud Run, GKE Autopilot, and App Engine based on official Google Cloud architecture guides.*": "“根据官方架构手册，详细对比一下 Cloud Run、GKE Autopilot 和 App Engine 的优劣与选型建议。”",
    "*\"Compare Cloud Run, GKE Autopilot, and App Engine based on official Google Cloud architecture guides.\"*": "“根据官方架构手册，详细对比一下 Cloud Run、GKE Autopilot 和 App Engine 的优劣与选型建议。”",
    "*“Compare Cloud Run, GKE Autopilot, and App Engine based on official Google Cloud architecture guides.”*": "“根据官方架构手册，详细对比一下 Cloud Run、GKE Autopilot 和 App Engine 的优劣与选型建议。”",
    "What are the latest Compose navigation best practices according to official Android developer docs?": "查阅官方 Android 文档，目前 Jetpack Compose 导航的最佳实践是什么？",
    "\"What are the latest Compose navigation best practices according to official Android developer docs?\"": "“查阅官方 Android 文档，目前 Jetpack Compose 导航的最佳实践是什么？”",
    "“What are the latest Compose navigation best practices according to official Android developer docs?”": "“查阅官方 Android 文档，目前 Jetpack Compose 导航的最佳实践是什么？”",
    "*What are the latest Compose navigation best practices according to official Android developer docs?*": "“查阅官方 Android 文档，目前 Jetpack Compose 导航的最佳实践是什么？”",
    "*\"What are the latest Compose navigation best practices according to official Android developer docs?\"*": "“查阅官方 Android 文档，目前 Jetpack Compose 导航的最佳实践是什么？”",
    "*“What are the latest Compose navigation best practices according to official Android developer docs?”*": "“查阅官方 Android 文档，目前 Jetpack Compose 导航的最佳实践是什么？”",
    "Help me set up a new Google Cloud project, link billing, and configure local authentication.": "带我新建一个 Google Cloud 项目、绑定好结算账单，并配好电脑本地的身份凭据",
    "\"Help me set up a new Google Cloud project, link billing, and configure local authentication.\"": "“带我新建一个 Google Cloud 项目、绑定好结算账单，并配好电脑本地的身份凭据”",
    "“Help me set up a new Google Cloud project, link billing, and configure local authentication.”": "“带我新建一个 Google Cloud 项目、绑定好结算账单，并配好电脑本地的身份凭据”",
    "*Help me set up a new Google Cloud project, link billing, and configure local authentication.*": "“带我新建一个 Google Cloud 项目、绑定好结算账单，并配好电脑本地的身份凭据”",
    "*\"Help me set up a new Google Cloud project, link billing, and configure local authentication.\"*": "“带我新建一个 Google Cloud 项目、绑定好结算账单，并配好电脑本地的身份凭据”",
    "*“Help me set up a new Google Cloud project, link billing, and configure local authentication.”*": "“带我新建一个 Google Cloud 项目、绑定好结算账单，并配好电脑本地的身份凭据”",
    "Configure Application Default Credentials (ADC) and IAM permissions for my local development environment.": "为我本地开发环境配好 ADC 认证凭据和必要的 IAM 访问权限",
    "\"Configure Application Default Credentials (ADC) and IAM permissions for my local development environment.\"": "“为我本地开发环境配好 ADC 认证凭据和必要的 IAM 访问权限”",
    "“Configure Application Default Credentials (ADC) and IAM permissions for my local development environment.”": "“为我本地开发环境配好 ADC 认证凭据和必要的 IAM 访问权限”",
    "*Configure Application Default Credentials (ADC) and IAM permissions for my local development environment.*": "“为我本地开发环境配好 ADC 认证凭据和必要的 IAM 访问权限”",
    "*\"Configure Application Default Credentials (ADC) and IAM permissions for my local development environment.\"*": "“为我本地开发环境配好 ADC 认证凭据和必要的 IAM 访问权限”",
    "*“Configure Application Default Credentials (ADC) and IAM permissions for my local development environment.”*": "“为我本地开发环境配好 ADC 认证凭据和必要的 IAM 访问权限”",
    "Search official Google Cloud documentation using Developer Knowledge and validate my gcloud CLI commands.": "使用知识库查阅官方权威文档，并帮我审查要跑的 gcloud 命令行指令是否合规安全",
    "\"Search official Google Cloud documentation using Developer Knowledge and validate my gcloud CLI commands.\"": "“使用知识库查阅官方权威文档，并帮我审查要跑的 gcloud 命令行指令是否合规安全”",
    "“Search official Google Cloud documentation using Developer Knowledge and validate my gcloud CLI commands.”": "“使用知识库查阅官方权威文档，并帮我审查要跑的 gcloud 命令行指令是否合规安全”",
    "*Search official Google Cloud documentation using Developer Knowledge and validate my gcloud CLI commands.*": "“使用知识库查阅官方权威文档，并帮我审查要跑的 gcloud 命令行指令是否合规安全”",
    "*\"Search official Google Cloud documentation using Developer Knowledge and validate my gcloud CLI commands.\"*": "“使用知识库查阅官方权威文档，并帮我审查要跑的 gcloud 命令行指令是否合规安全”",
    "*“Search official Google Cloud documentation using Developer Knowledge and validate my gcloud CLI commands.”*": "“使用知识库查阅官方权威文档，并帮我审查要跑的 gcloud 命令行指令是否合规安全”",
    "Build a stateful multi-turn chat script using the Interactions API and the latest models": "使用最新的模型和 Interactions API 写一个带多轮记忆的聊天脚本",
    "\"Build a stateful multi-turn chat script using the Interactions API and the latest models\"": "“使用最新的模型和 Interactions API 写一个带多轮记忆的聊天脚本”",
    "“Build a stateful multi-turn chat script using the Interactions API and the latest models”": "“使用最新的模型和 Interactions API 写一个带多轮记忆的聊天脚本”",
    "*Build a stateful multi-turn chat script using the Interactions API and the latest models*": "“使用最新的模型和 Interactions API 写一个带多轮记忆的聊天脚本”",
    "*\"Build a stateful multi-turn chat script using the Interactions API and the latest models\"*": "“使用最新的模型和 Interactions API 写一个带多轮记忆的聊天脚本”",
    "*“Build a stateful multi-turn chat script using the Interactions API and the latest models”*": "“使用最新的模型和 Interactions API 写一个带多轮记忆的聊天脚本”",
    "Build a stateful multi-turn chat script using the Interactions API and the latest models.": "使用最新的模型和 Interactions API 写一个带多轮记忆的聊天脚本。",
    "\"Build a stateful multi-turn chat script using the Interactions API and the latest models.\"": "“使用最新的模型和 Interactions API 写一个带多轮记忆的聊天脚本。”",
    "“Build a stateful multi-turn chat script using the Interactions API and the latest models.”": "“使用最新的模型和 Interactions API 写一个带多轮记忆的聊天脚本。”",
    "*Build a stateful multi-turn chat script using the Interactions API and the latest models.*": "“使用最新的模型和 Interactions API 写一个带多轮记忆的聊天脚本。”",
    "*\"Build a stateful multi-turn chat script using the Interactions API and the latest models.\"*": "“使用最新的模型和 Interactions API 写一个带多轮记忆的聊天脚本。”",
    "*“Build a stateful multi-turn chat script using the Interactions API and the latest models.”*": "“使用最新的模型和 Interactions API 写一个带多轮记忆的聊天脚本。”",
    "Create a real-time voice agent using the Gemini Live API and non-blocking function calling": "使用 Gemini Live API 和异步非阻塞工具调用，做一个低延迟的实时语音对话助手",
    "\"Create a real-time voice agent using the Gemini Live API and non-blocking function calling\"": "“使用 Gemini Live API 和异步非阻塞工具调用，做一个低延迟的实时语音对话助手”",
    "“Create a real-time voice agent using the Gemini Live API and non-blocking function calling”": "“使用 Gemini Live API 和异步非阻塞工具调用，做一个低延迟的实时语音对话助手”",
    "*Create a real-time voice agent using the Gemini Live API and non-blocking function calling*": "“使用 Gemini Live API 和异步非阻塞工具调用，做一个低延迟的实时语音对话助手”",
    "*\"Create a real-time voice agent using the Gemini Live API and non-blocking function calling\"*": "“使用 Gemini Live API 和异步非阻塞工具调用，做一个低延迟的实时语音对话助手”",
    "*“Create a real-time voice agent using the Gemini Live API and non-blocking function calling”*": "“使用 Gemini Live API 和异步非阻塞工具调用，做一个低延迟的实时语音对话助手”",
    "Create a real-time voice agent using the Gemini Live API and non-blocking function calling.": "使用 Gemini Live API 和异步非阻塞工具调用，做一个低延迟的实时语音对话助手。",
    "\"Create a real-time voice agent using the Gemini Live API and non-blocking function calling.\"": "“使用 Gemini Live API 和异步非阻塞工具调用，做一个低延迟的实时语音对话助手。”",
    "“Create a real-time voice agent using the Gemini Live API and non-blocking function calling.”": "“使用 Gemini Live API 和异步非阻塞工具调用，做一个低延迟的实时语音对话助手。”",
    "*Create a real-time voice agent using the Gemini Live API and non-blocking function calling.*": "“使用 Gemini Live API 和异步非阻塞工具调用，做一个低延迟的实时语音对话助手。”",
    "*\"Create a real-time voice agent using the Gemini Live API and non-blocking function calling.\"*": "“使用 Gemini Live API 和异步非阻塞工具调用，做一个低延迟的实时语音对话助手。”",
    "*“Create a real-time voice agent using the Gemini Live API and non-blocking function calling.”*": "“使用 Gemini Live API 和异步非阻塞工具调用，做一个低延迟的实时语音对话助手。”",
    "Generate multi-speaker dialogue audio using the latest Gemini TTS models and speech_metadata annotations.": "使用最新的 Gemini TTS 语音模型，根据剧本角色生成多人对话音频。",
    "\"Generate multi-speaker dialogue audio using the latest Gemini TTS models and speech_metadata annotations.\"": "“使用最新的 Gemini TTS 语音模型，根据剧本角色生成多人对话音频。”",
    "“Generate multi-speaker dialogue audio using the latest Gemini TTS models and speech_metadata annotations.”": "“使用最新的 Gemini TTS 语音模型，根据剧本角色生成多人对话音频。”",
    "*Generate multi-speaker dialogue audio using the latest Gemini TTS models and speech_metadata annotations.*": "“使用最新的 Gemini TTS 语音模型，根据剧本角色生成多人对话音频。”",
    "*\"Generate multi-speaker dialogue audio using the latest Gemini TTS models and speech_metadata annotations.\"*": "“使用最新的 Gemini TTS 语音模型，根据剧本角色生成多人对话音频。”",
    "*“Generate multi-speaker dialogue audio using the latest Gemini TTS models and speech_metadata annotations.”*": "“使用最新的 Gemini TTS 语音模型，根据剧本角色生成多人对话音频。”",
    "Migrate my project from client.models.generate_content to the Interactions API": "把我的项目从老版 generate_content 迁移重构到新的 Interactions API",
    "\"Migrate my project from client.models.generate_content to the Interactions API\"": "“把我的项目从老版 generate_content 迁移重构到新的 Interactions API”",
    "“Migrate my project from client.models.generate_content to the Interactions API”": "“把我的项目从老版 generate_content 迁移重构到新的 Interactions API”",
    "*Migrate my project from client.models.generate_content to the Interactions API*": "“把我的项目从老版 generate_content 迁移重构到新的 Interactions API”",
    "*\"Migrate my project from client.models.generate_content to the Interactions API\"*": "“把我的项目从老版 generate_content 迁移重构到新的 Interactions API”",
    "*“Migrate my project from client.models.generate_content to the Interactions API”*": "“把我的项目从老版 generate_content 迁移重构到新的 Interactions API”",
    "Migrate src/ from client.models.generate_content to client.interactions.create.": "把 src 目录下的代码从旧版 client.models.generate_content 迁移至 client.interactions.create。",
    "\"Migrate src/ from client.models.generate_content to client.interactions.create.\"": "“把 src 目录下的代码从旧版 client.models.generate_content 迁移至 client.interactions.create。”",
    "“Migrate src/ from client.models.generate_content to client.interactions.create.”": "“把 src 目录下的代码从旧版 client.models.generate_content 迁移至 client.interactions.create。”",
    "*Migrate src/ from client.models.generate_content to client.interactions.create.*": "“把 src 目录下的代码从旧版 client.models.generate_content 迁移至 client.interactions.create。”",
    "*\"Migrate src/ from client.models.generate_content to client.interactions.create.\"*": "“把 src 目录下的代码从旧版 client.models.generate_content 迁移至 client.interactions.create。”",
    "*“Migrate src/ from client.models.generate_content to client.interactions.create.”*": "“把 src 目录下的代码从旧版 client.models.generate_content 迁移至 client.interactions.create。”",
    "Audit this project for modern web best practices and modernization opportunities": "帮我体检这个前端项目，看看哪些地方可以按照现代 Web 标准进行重构优化",
    "\"Audit this project for modern web best practices and modernization opportunities\"": "“帮我体检这个前端项目，看看哪些地方可以按照现代 Web 标准进行重构优化”",
    "“Audit this project for modern web best practices and modernization opportunities”": "“帮我体检这个前端项目，看看哪些地方可以按照现代 Web 标准进行重构优化”",
    "*Audit this project for modern web best practices and modernization opportunities*": "“帮我体检这个前端项目，看看哪些地方可以按照现代 Web 标准进行重构优化”",
    "*\"Audit this project for modern web best practices and modernization opportunities\"*": "“帮我体检这个前端项目，看看哪些地方可以按照现代 Web 标准进行重构优化”",
    "*“Audit this project for modern web best practices and modernization opportunities”*": "“帮我体检这个前端项目，看看哪些地方可以按照现代 Web 标准进行重构优化”",
    "What is the recommended modern way to implement responsive dialogs and popovers?": "在当今现代 Web 标准下，实现响应式弹窗和气泡浮层的最佳推荐方案是什么？",
    "\"What is the recommended modern way to implement responsive dialogs and popovers?\"": "“在当今现代 Web 标准下，实现响应式弹窗和气泡浮层的最佳推荐方案是什么？”",
    "“What is the recommended modern way to implement responsive dialogs and popovers?”": "“在当今现代 Web 标准下，实现响应式弹窗和气泡浮层的最佳推荐方案是什么？”",
    "*What is the recommended modern way to implement responsive dialogs and popovers?*": "“在当今现代 Web 标准下，实现响应式弹窗和气泡浮层的最佳推荐方案是什么？”",
    "*\"What is the recommended modern way to implement responsive dialogs and popovers?\"*": "“在当今现代 Web 标准下，实现响应式弹窗和气泡浮层的最佳推荐方案是什么？”",
    "*“What is the recommended modern way to implement responsive dialogs and popovers?”*": "“在当今现代 Web 标准下，实现响应式弹窗和气泡浮层的最佳推荐方案是什么？”",
    "Build a Chrome Extension with a side panel using Manifest V3 best practices": "遵循 Manifest V3 最新规范，帮我做一个带侧边栏面板的 Chrome 浏览器扩展",
    "\"Build a Chrome Extension with a side panel using Manifest V3 best practices\"": "“遵循 Manifest V3 最新规范，帮我做一个带侧边栏面板的 Chrome 浏览器扩展”",
    "“Build a Chrome Extension with a side panel using Manifest V3 best practices”": "“遵循 Manifest V3 最新规范，帮我做一个带侧边栏面板的 Chrome 浏览器扩展”",
    "*Build a Chrome Extension with a side panel using Manifest V3 best practices*": "“遵循 Manifest V3 最新规范，帮我做一个带侧边栏面板的 Chrome 浏览器扩展”",
    "*\"Build a Chrome Extension with a side panel using Manifest V3 best practices\"*": "“遵循 Manifest V3 最新规范，帮我做一个带侧边栏面板的 Chrome 浏览器扩展”",
    "*“Build a Chrome Extension with a side panel using Manifest V3 best practices”*": "“遵循 Manifest V3 最新规范，帮我做一个带侧边栏面板的 Chrome 浏览器扩展”",
    "Build a responsive Flutter layout that adapts across mobile, tablet, and desktop form factors": "用 Flutter 写一套能自适应手机、平板和电脑屏幕的响应式界面布局",
    "\"Build a responsive Flutter layout that adapts across mobile, tablet, and desktop form factors\"": "“用 Flutter 写一套能自适应手机、平板和电脑屏幕的响应式界面布局”",
    "“Build a responsive Flutter layout that adapts across mobile, tablet, and desktop form factors”": "“用 Flutter 写一套能自适应手机、平板和电脑屏幕的响应式界面布局”",
    "*Build a responsive Flutter layout that adapts across mobile, tablet, and desktop form factors*": "“用 Flutter 写一套能自适应手机、平板和电脑屏幕的响应式界面布局”",
    "*\"Build a responsive Flutter layout that adapts across mobile, tablet, and desktop form factors\"*": "“用 Flutter 写一套能自适应手机、平板和电脑屏幕的响应式界面布局”",
    "*“Build a responsive Flutter layout that adapts across mobile, tablet, and desktop form factors”*": "“用 Flutter 写一套能自适应手机、平板和电脑屏幕的响应式界面布局”",
    "Write a widget test using WidgetTester to verify UI rendering and user interactions": "使用 WidgetTester 编写组件测试，验证界面渲染和点击交互是否正常",
    "\"Write a widget test using WidgetTester to verify UI rendering and user interactions\"": "“使用 WidgetTester 编写组件测试，验证界面渲染和点击交互是否正常”",
    "“Write a widget test using WidgetTester to verify UI rendering and user interactions”": "“使用 WidgetTester 编写组件测试，验证界面渲染和点击交互是否正常”",
    "*Write a widget test using WidgetTester to verify UI rendering and user interactions*": "“使用 WidgetTester 编写组件测试，验证界面渲染和点击交互是否正常”",
    "*\"Write a widget test using WidgetTester to verify UI rendering and user interactions\"*": "“使用 WidgetTester 编写组件测试，验证界面渲染和点击交互是否正常”",
    "*“Write a widget test using WidgetTester to verify UI rendering and user interactions”*": "“使用 WidgetTester 编写组件测试，验证界面渲染和点击交互是否正常”",
    "Audit my app for accessibility": "对我的应用进行无障碍辅助功能体检，确保残障人士也能顺畅使用",
    "\"Audit my app for accessibility\"": "“对我的应用进行无障碍辅助功能体检，确保残障人士也能顺畅使用”",
    "“Audit my app for accessibility”": "“对我的应用进行无障碍辅助功能体检，确保残障人士也能顺畅使用”",
    "*Audit my app for accessibility*": "“对我的应用进行无障碍辅助功能体检，确保残障人士也能顺畅使用”",
    "*\"Audit my app for accessibility\"*": "“对我的应用进行无障碍辅助功能体检，确保残障人士也能顺畅使用”",
    "*“Audit my app for accessibility”*": "“对我的应用进行无障碍辅助功能体检，确保残障人士也能顺畅使用”",
    "Diagnose and fix layout overflows or constraint issues in this Flutter widget": "帮我排查并解决这个 Flutter 组件里的界面溢出或尺寸约束报错",
    "\"Diagnose and fix layout overflows or constraint issues in this Flutter widget\"": "“帮我排查并解决这个 Flutter 组件里的界面溢出或尺寸约束报错”",
    "“Diagnose and fix layout overflows or constraint issues in this Flutter widget”": "“帮我排查并解决这个 Flutter 组件里的界面溢出或尺寸约束报错”",
    "*Diagnose and fix layout overflows or constraint issues in this Flutter widget*": "“帮我排查并解决这个 Flutter 组件里的界面溢出或尺寸约束报错”",
    "*\"Diagnose and fix layout overflows or constraint issues in this Flutter widget\"*": "“帮我排查并解决这个 Flutter 组件里的界面溢出或尺寸约束报错”",
    "*“Diagnose and fix layout overflows or constraint issues in this Flutter widget”*": "“帮我排查并解决这个 Flutter 组件里的界面溢出或尺寸约束报错”",
    "Comprehensive guide and reference for the Antigravity Customization System. Use to explain how customizations work, their loading priority, discovery mechanisms, and to guide the creation of skills, rules, plugins, hooks, and MCP servers.": "Antigravity 定制与扩展全能指南。详细说明技能（Skills）、规则（Rules）、插件（Plugins）、钩子（Hooks）和 MCP 服务的加载优先级与制作方法。",
    "Provides a comprehensive guide, quick reference, and sitemap for Google Antigravity (AGY), including the Antigravity CLI (agy), Antigravity 2.0, Antigravity IDE, Python SDK, slash commands, keybindings, and customizations (skills, rules, MCP, sidecars). Activate this skill when the user asks questions about how to use, configure, or customize Antigravity, AGY, the agy CLI, the Antigravity IDE, or Antigravity 2.0.": "Antigravity 平台总览与操作速查。涵盖 CLI 终端工具、IDE 界面、Python SDK、快捷键和快捷斜杠命令的完整使用说明。",
    "Interactive guide to design and create a scheduled background automation. Use this skill when the user wants to create an automated or recurring scheduled task (e.g. \"summarize my emails every morning\", \"every Monday send me a to-do list\"). Also triggered by the /automation slash command.": "自动化后台任务定制向导。一步步带你创建定时执行的后台自动化脚本（例如每天早晨汇总邮件、每周一定时整理待办事项）。",
    "How to render rich interactive HTML widgets inline in the chat or as standalone artifacts. Use this skill when you want to show the user diagrams, data visualizations, interactive controls, educational walkthroughs, or any rich visual content beyond plain text and markdown.": "生成式富交互组件渲染。教你在对话中内嵌精美的交互式图表、可视化仪表盘、操作控件或分步引导卡片。",
    "Automatically migrate legacy workflows to modern skills across global and workspace configurations. Scans for existing workflows, creates target SKILL.md files, and safely archives old workflow files.": "老旧工作流一键迁移工具。自动扫描历史工作流并升级成现代的 Skill 技能规范，安全归档老旧脚本。",
    "Guidelines for interacting with GitHub and request permissions from the user when commands fail due to restrictions in the agent environment.": "GitHub 权限合规交互指导。在智能体操作 GitHub 遇到权限受限或报错时，指导你如何安全向用户申请授权并完成操作。",
    "How to manage and create plugins — namespaced bundles of skills, agents, rules, MCP servers and hooks that install, enable and disable as a single unit. Use this skill when the user wants to enable, disable, install or uninstall a plugin, when they want to create a new plugin, or when a new customization should be packaged into a plugin rather than left loose. Also triggered by the /plugin slash command. Don't use for the underlying customization system itself — discovery roots, loading priority, or authoring a standalone skill, agent, rule, hook or MCP server outside a plugin; see the customizations guide skill for those.": "插件管理与打包制作专家。指导你如何安装、启用、卸载插件，或者把自制的技能、规则与 MCP 服务一键打包成独立插件。",
    "Discover UI plugin panels relevant to the current task and surface a one-click pill in chat to open (toggle) them in the side pane. Use when a running UI plugin's panel would help with what the user is doing, or right after the user enables a new UI plugin pane and a shortcut to open it is handy.": "侧边栏 UI 插件快速导航。在任务需要时自动在聊天窗口显示快捷按钮，点击即可一键呼出对应插件的专属侧边面板。",
    "Provides instructions for installing and using the `android` CLI. The `android` command-line tool is a critical tool for Android development and helps you create new Android projects, run Android apps on devices, manage and interact with Android virtual devices (including screenshots and UI inspection), manage Android SDK components, look up official Android documentation, and discover and install official Android skills.": "用于安装和操作 Android CLI 命令行工具。它是在 Antigravity 中进行 Android 原生开发的核心枢纽，能帮你一键脚手架创建新安卓项目、将应用推送到真机运行、管理与控制安卓虚拟设备（支持截图和 UI 树检查）、下载配置 SDK 组件、查阅官方开发文档，以及自动安装官方安卓技能。",
    "Uses Chrome DevTools MCP for accessibility (a11y) debugging and auditing based on web.dev guidelines. Use when testing semantic HTML, ARIA labels, focus states, keyboard navigation, tap targets, and color contrast.": "无障碍（A11y）辅助功能体检。帮你检查网页语义化标签、读屏软件适配、键盘焦点导航、高对比度和按钮点击区域，确保网站符合无障碍开发规范。",
    "Uses Chrome DevTools via MCP for efficient debugging, troubleshooting and browser automation. Use when debugging web pages, automating browser interactions, analyzing performance, or inspecting network requests. This skill does not apply to `--slim` mode (MCP configuration).": "使用 Chrome 开发者工具进行自动化与深度调试。直接帮你抓取页面日志、分析网络请求、排查 DOM 和 CSS 样式，还能在浏览器里模拟操作。",
    "Guides debugging and optimizing Largest Contentful Paint (LCP) using Chrome DevTools MCP tools. Use this skill whenever the user asks about LCP performance, slow page loads, Core Web Vitals optimization, or wants to understand why their page's main content takes too long to appear. Also use when the user mentions \"largest contentful paint\", \"page load speed\", \"CWV\", or wants to improve how fast their hero image or main content renders.": "最大内容绘制（LCP）加载性能专项调优。精准找出网页首屏大图、核心文案加载缓慢的原因，教你如何压缩资源和优化关键渲染路径。",
    "Diagnoses and resolves memory leaks in JavaScript/Node.js applications. Use when a user reports high memory usage, OOM errors, or wants to analyze heapsnapshots or run memory leak detection tools like memlab.": "JavaScript/Node.js 内存泄漏排查。帮你分析堆内存快照（Heap Snapshot），找出未释放的闭包、事件监听和游离 DOM，防止页面崩溃卡顿。",
    "Uses Chrome DevTools MCP and documentation to troubleshoot connection and target issues. Trigger this skill when list_pages, new_page, or navigate_page fail, or when the server initialization fails.": "Chrome 开发者工具连接故障排查。当浏览器插件连不上、标签页打不开或目标页面报错时，帮你定位底层连接原因。",
    "**STOP AND VERIFY**: Before running any command or tool that results in irreversible data loss, you MUST obtain explicit user consent. When in doubt, ask. It is better to wait for confirmation than to accidentally delete production data or critical project assets. Use this for: - SQL: DROP TABLE/VIEW/SCHEMA/DATABASE, TRUNCATE, or broad DELETE (missing WHERE or using 1=1). - Cloud Storage: gsutil rm or gcloud storage rm targeting production data or critical buckets. - Infrastructure: gcloud projects delete, deleting Spanner/BigQuery/Dataproc resources, deleting secrets, or KMS key destruction.": "数据防误删与灾难级防护拦截卫士。在执行任何可能导致不可逆数据丢失的高危操作前（如 DROP 数据库/表、无 WHERE 的危险 DELETE/TRUNCATE、批量删除云存储桶、销毁 Spanner/BigQuery 集群或删除加密密钥），必须强制向用户发起弹窗核对，坚决杜绝线上数据误删惨剧。",
    "Leverages BigQuery's built-in machine learning and GenAI capabilities for advanced data analytics. Use when you need to write SQL queries that perform time-series forecasting, detect outliers, find key drivers, or leverage generative AI capabilities in BigQuery.": "用于调用 BigQuery 原生内置的机器学习与生成式 AI 能力。当你想在 SQL 里直接做时序数据预测、异常值检测、核心影响因子归因，或者直接在数据库内调用大模型处理海量文本时使用此技能。",
    "Generates Python code using BigQuery DataFrames (BigFrames). Use by default for any Python data task involving BigQuery, including data processing, analysis, and machine learning. Don't use for SQL-first workflows or the google-cloud-bigquery client library — use bigquery-basics.": "用于编写基于 BigQuery DataFrames (BigFrames) 的 Python 数据处理代码。如果你想用类似 Pandas / Scikit-learn 的习惯去分析和处理海量 BigQuery 数据，同时享受云端分布式算力加速，就默认使用此技能。",
    "Discovers and inspects BigQuery Data Transfer Service (DTS) configurations. Use this to identify existing ingestion pipelines and extract datasource or transfer config metadata for data pipelines. Use when a user asks for ingestion scenarios while building or managing data pipelines or when a user asks to \"ingest\" or \"add\" data that may already be managed by a DTS transfer.": "用于发现并排查 BigQuery 数据传输服务 (DTS) 的任务配置。能帮你摸清已有的定时数据同步流水线，提取数据源与传输元数据。当需要把外部数据（如 S3、Campaign Manager、YouTube 等）定时拉取到 BigQuery 时调用此技能。",
    "Provides an end-to-end journey for authoring a BigQuery property graph from your tables or from a model document/diagram (an ER diagram, an ontology, a semantic model): dataset discovery, candidate relationships verified against the data, a readable plan, and `CREATE PROPERTY GRAPH` DDL with schema best practices and semantic measures/dimensions, plus an opt-in verification suite for the landed graph. Use when creating or replacing a property graph, authoring a graph from a dataset or a document, or verifying relationships or suspicious edge counts. Don't use for querying an existing graph, for non-BigQuery graph databases, or for drawing/rendering diagrams.": "用于在 BigQuery 中从零建模并构建属性图（Property Graph）。能根据现有数据表或 ER 图/本体模型，自动推导实体关联、生成规范的 CREATE PROPERTY GRAPH DDL 建模语句并进行数据校验。当你需要把扁平的关系表重构为图数据库结构时使用。",
    "Provides guidelines and best practices for querying BigQuery property graphs and semantic graphs: native GQL (Graph Query Language) pattern matching, multi-hop and variable-length paths, aggregation, top-N, path extraction, output formatting (graph visualization with TO_JSON vs tabular), GRAPH_TABLE relational SQL integration, and semantic graph querying via the GRAPH_EXPAND TVF with starting-node view selection and AGG() measures. Also covers hybrid semantic search, combining `VECTOR_SEARCH` candidate generation with graph traversal when a node carries an embedding-backed property. Use when querying graph topology, node/edge connections, paths, or semantic measures over an existing BigQuery graph. Don't use for Cypher or non-BigQuery graph databases, or for creating/modifying a graph schema.": "用于编写 BigQuery 属性图的高级查询（GQL）。精通多跳关系匹配、变长路径探索、GRAPH_TABLE 关系融合查询，以及结合向量检索（VECTOR_SEARCH）做图谱拓扑与语义混合检索。当需要查询现成图模型中的复杂关联和拓扑网络时使用。",
    "Provides BigQuery SQL query optimization techniques, execution best practices, and performance tuning rules for high-efficiency querying. Use when optimizing BigQuery SQL queries, reducing query costs, or designing performant SQL transformations.": "专治 BigQuery 慢查询与账单爆炸的 SQL 性能调优专家。能帮你重构低效 SQL、指导分区与聚簇索引设计、减少查询扫描字节数并大幅压缩云端查询费用。",
    "Assists in provisioning instances/tables, designing performant schemas, and querying data in Bigtable. Use when designing Bigtable row keys, configuring column families, writing SQL queries or client library code (Java, Go, Python) for Bigtable, or diagnosing performance/hotspotting issues. Also use when provisioning Bigtable clusters using gcloud or cbt CLIs. Don't use for generic Cloud SQL administration.": "Google Cloud Bigtable 分布式 NoSQL 数据库运维与开发助手。指导设计高并发、防热点的 Row Key 结构、配置列族、编写各语言（Java/Go/Python）客户端读写代码，并排查读写热点与性能瓶颈。",
    "Build modern data apps, dashboards, and interactive reports using either React + Vite or Streamlit. Includes optional Gemini Data Analytics chat integration for an AI powered \"chat with your data\" experience.  Relevant when any of the following conditions are true: 1. User explicitly requests to build a data dashboard, data application, or visualization UI, and the UI pulls data from a GCP database (defaulting to BigQuery unless otherwise specified). 2. You need to generate a frontend web application to interact with, query, and visualize data from GCP data sources. 3. User wants to build a \"chat with your data\" experience or integrate the Gemini Data Analytics chat API into a web interface.  Do NOT use when any of the following conditions are true: 1. The request is for building backend-only services. 2. The request is for simple CLI scripts or command-line applications. 3. The web application is not data-centric or does not involve visualizing/querying data from GCP sources.": "快速搭建现代数据看板与交互式数据应用。支持采用 React + Vite 或 Streamlit 框架，直连 BigQuery 等云端数据库进行可视化展示，并能集成 Gemini 实现“与你的数据对话”的 AI 交互体验。",
    "Build modern data apps, dashboards, and interactive reports using either React + Vite or Streamlit. Includes optional Gemini Data Analytics chat integration for an AI powered \"chat with your data\" experience. Relevant when any of the following conditions are true: 1. User explicitly requests to build a data dashboard, data application, or visualization UI, and the UI pulls data from a GCP database (defaulting to BigQuery unless otherwise specified). 2. You need to generate a frontend web application to interact with, query, and visualize data from GCP data sources. 3. User wants to build a \"chat with your data\" experience or integrate the Gemini Data Analytics chat API into a web interface. Do NOT use when any of the following conditions are true: 1. The request is for building backend-only services. 2. The request is for simple CLI scripts or command-line applications. 3. The web application is not data-centric or does not involve visualizing/querying data from GCP sources.": "快速搭建现代数据看板与交互式数据应用。支持采用 React + Vite 或 Streamlit 框架，直连 BigQuery 等云端数据库进行可视化展示，并能集成 Gemini 实现“与你的数据对话”的 AI 交互体验。",
    "Configures (or reconfigures) the Google Cloud Data Agent Kit (DAK) plugin by checking gcloud and ADC credentials, collecting the GCP project ID, region, and services, and running its bundled `dak-setup` script. Use this proactively and without waiting to be asked whenever a SessionStart hook or any other system/context message reports that the Data Agent Kit plugin is not configured, is missing configuration, or needs to be reconfigured. Also use it whenever the user mentions setting up, configuring, reconfiguring, or changing the project, region, or service integrations for the Data Agent Kit or DAK plugin — even if they phrase it casually, like \"dak isn't working\" or \"I want to enable more GCP service integrations\".": "Google Cloud 数据智能体套件（DAK）的初始化与环境配置工具。负责校验本地 gcloud 登录凭据、关联 GCP 项目 ID 和目标区域，自动化开通关联服务，确保数据工程相关功能正常运行。",
    "Automated data quality and transformation capabilities for Dataform/dbt/BigQuery pipelines. Processes data sourced from BigQuery or Cloud Storage (GCS), applying best practices for data ingestion, movement, schema mapping, and comprehensive data cleaning.": "自动化数据质量监控与全量数据清洗工具。支持对来自 GCS 或 BigQuery 的原始数据做缺失值填补、异常值剔除、格式规范化及模式映射，大幅节省数据预处理的人工精力。",
    "Expertise in generating clean, correct, and efficient Dataform pipeline code for BigQuery ELT. Use this when creating or modifying Dataform pipelines, actions, or source declarations, when Dataform, SQLX, or BigQuery are mentioned in a transformation, when data needs to be ingested from GCS into BigQuery via Dataform, or when setting up a new Dataform project or configuring workflow_settings.yaml.": "专精于编写 BigQuery 原生 Dataform (SQLX) 数据管道。负责生成规范的声明式 ELT 代码、配置表依赖关系、定义数据源与单元测试，帮助规范化管理数仓血缘关系。",
    "Expert guidance for creating, modifying, and optimizing dbt pipelines for BigQuery. Use this skill whenever user asks for generating or modifying a dbt model or project. Activate this skill when the user - Creates, modifies, or troubleshoots **dbt models or pipelines** - Needs to **optimize SQL** within a dbt project - Is **setting up a new dbt project** or configuring existing one": "专为 BigQuery 深度定制的 dbt 工程化开发指南。负责创建、修改和调优 dbt 数据模型、宏定义及测试套件，帮助在云端建立模块化、高可维护性的数仓转换层。",
    "Finds and inspects data assets within Google Cloud. Relevant when any of the following conditions are true: 1. The user request involves finding, exploring, or inspecting data assets in Google Cloud, such as: - BigQuery datasets, tables, or views - BigLake catalog or tables - Spanner instances, databases or tables - etc. 2. You need to retrieve the schema, metadata, or governance policies for a GCP data asset. 3. You have a keyword or topic (e.g., \"sales data\") but lack the specific table or resource ID. 4. You are attempting to find data using `bq ls`, as this skill offers a superior approach. Don't use when: - Assets are outside Google Cloud": "用于在 Google Cloud 全局全景检索与探查数据资产。只需提供业务关键词（如“订单销售额”），即可跨项目摸清对应的数据集、BigQuery 表结构、视图、BigLake 目录或 Spanner 数据库。",
    "Enforces resource attribution for CLI commands. Use this skill whenever you are running `bq` or `gcloud` commands via `run_command`. It ensures mandatory labeling for supported `bq` operations while avoiding invalid flags on read-only commands.": "命令行资源归属与财务标签强制卫士。在执行 bq 或 gcloud 命令时，自动为作业注入团队与环境标签，防止资源账单混乱，确保每笔开销都有据可查。",
    "Sets up Google Cloud Lakehouse federated catalogs to remote Iceberg REST Catalogs. Currently supported catalogs: Databricks Unity, AWS Glue. Supported clouds hosting those catalogs: GCP, AWS. The primary use case is connecting to remote data to query it from GCP engines (BigQuery, Spark). Examples of when to use this: \"federate my lakehouse catalog to databricks\", \"query data in databricks\", \"query data in s3\", \"connect to aws glue\". Do NOT use for direct remote database SQL execution (e.g., Databricks SQL) or managing remote clusters and infrastructure (e.g., Databricks clusters, AWS Glue jobs).": "配置湖仓一体（Lakehouse）联邦目录。支持把外部的 Databricks Unity Catalog 或 AWS Glue (Iceberg REST) 挂载到 BigQuery 中，实现跨云跨湖直接执行 SQL 联邦分析。",
    "'Provides expert guidance for troubleshooting Cloud Composer (Apache Airflow) and Orchestration pipelines. Use this skill when the user asks to generate Root Cause Analysis (RCA), troubleshoot or fix a failed pipeline, DAG in Composer environment and generate RCA report.  '": "专用于 Cloud Composer (托管 Apache Airflow) 调度报错与死锁的深度排查。快速分析任务失败日志、生成根因分析（RCA）报告并给出确切修复方案。",
    "'Provides expert guidance for troubleshooting Cloud Composer (Apache Airflow) and Orchestration pipelines. Use this skill when the user asks to generate Root Cause Analysis (RCA), troubleshoot or fix a failed pipeline, DAG in Composer environment and generate RCA report. '": "专用于 Cloud Composer (托管 Apache Airflow) 调度报错与死锁的深度排查。快速分析任务失败日志、生成根因分析（RCA）报告并给出确切修复方案。",
    "Provides expert guidance for troubleshooting Cloud Composer (Apache Airflow) and Orchestration pipelines. Use this skill when the user asks to generate Root Cause Analysis (RCA), troubleshoot or fix a failed pipeline, DAG in Composer environment and generate RCA report.": "专用于 Cloud Composer (托管 Apache Airflow) 调度报错与死锁的深度排查。快速分析任务失败日志、生成根因分析（RCA）报告并给出确切修复方案。",
    "'Primary entry point for building, managing, and orchestrating data pipelines on Google Cloud. Guides users to the appropriate skill for dbt, Dataflow (Apache Beam), Dataform, Spark (Dataproc Serverless), BigQuery Data Transfer Service (DTS) or orchestration pipeline using Cloud Composer. Clarify requirements and resolve ambiguity for creating, updating and running data pipelines.  '": "Google Cloud 全栈数据流水线架构总入口。根据业务诉求，引导你选择最合适的技术路线（dbt、Dataflow、Dataform、Spark 或 Composer 编排），规避架构选型弯路。",
    "'Primary entry point for building, managing, and orchestrating data pipelines on Google Cloud. Guides users to the appropriate skill for dbt, Dataflow (Apache Beam), Dataform, Spark (Dataproc Serverless), BigQuery Data Transfer Service (DTS) or orchestration pipeline using Cloud Composer. Clarify requirements and resolve ambiguity for creating, updating and running data pipelines. '": "Google Cloud 全栈数据流水线架构总入口。根据业务诉求，引导你选择最合适的技术路线（dbt、Dataflow、Dataform、Spark 或 Composer 编排），规避架构选型弯路。",
    "Primary entry point for building, managing, and orchestrating data pipelines on Google Cloud. Guides users to the appropriate skill for dbt, Dataflow (Apache Beam), Dataform, Spark (Dataproc Serverless), BigQuery Data Transfer Service (DTS) or orchestration pipeline using Cloud Composer. Clarify requirements and resolve ambiguity for creating, updating and running data pipelines.": "Google Cloud 全栈数据流水线架构总入口。根据业务诉求，引导你选择最合适的技术路线（dbt、Dataflow、Dataform、Spark 或 Composer 编排），规避架构选型弯路。",
    "Guides writing, packaging, executing, and troubleshooting Apache Beam pipelines on Dataflow. Use when creating new pipelines, configuring Flex Templates, or analyzing performance of Dataflow jobs. Capabilities include Java/Python/Go setup, Cloud Build integration, and deep diagnostic analysis of job health and autoscaling.  Use when: - Creating an Apache Beam Dataflow pipeline. - Creating a Google Dataflow Flex Template. - Using an existing Google Dataflow Template. - Debugging Dataflow pipeline - Troubleshooting Dataflow pipeline - Analyzing Performance of Dataflow pipeline.  Key capabilities: Java/Python/Go project setup, Flex Templates (with Cloud Build), and diagnostics for streaming job health, bottlenecks, and autoscaling.  Do NOT use for: - General GCP resource management unrelated to Dataflow. - Issues with other GCP services (e.g., GCE, GCS, BigQuery) unless directly impacting Dataflow pipeline execution. - Pipeline technologies other than Apache Beam on Dataflow.": "指导开发、打包、部署并排查基于 Apache Beam 的 Dataflow 流批一体计算流水线。涵盖 Flex 模板制作、自动扩缩容调优及流式作业反压瓶颈分析。",
    "Guides writing, packaging, executing, and troubleshooting Apache Beam pipelines on Dataflow. Use when creating new pipelines, configuring Flex Templates, or analyzing performance of Dataflow jobs. Capabilities include Java/Python/Go setup, Cloud Build integration, and deep diagnostic analysis of job health and autoscaling. Use when: - Creating an Apache Beam Dataflow pipeline. - Creating a Google Dataflow Flex Template. - Using an existing Google Dataflow Template. - Debugging Dataflow pipeline - Troubleshooting Dataflow pipeline - Analyzing Performance of Dataflow pipeline. Key capabilities: Java/Python/Go project setup, Flex Templates (with Cloud Build), and diagnostics for streaming job health, bottlenecks, and autoscaling. Do NOT use for: - General GCP resource management unrelated to Dataflow. - Issues with other GCP services (e.g., GCE, GCS, BigQuery) unless directly impacting Dataflow pipeline execution. - Pipeline technologies other than Apache Beam on Dataflow.": "指导开发、打包、部署并排查基于 Apache Beam 的 Dataflow 流批一体计算流水线。涵盖 Flex 模板制作、自动扩缩容调优及流式作业反压瓶颈分析。",
    "Guides the authoring and validation of Apache Airflow DAGs for Managed Service for Apache Airflow (MSAA; formerly Cloud Composer). Covers environment context discovery, Airflow 2 vs 3 compatibility, authoring best practices, and local/remote validation processes. Use when creating or extending an Airflow DAG. Don't use when authoring Python code unrelated to Airflow DAGs.": "专用于为 Cloud Composer (MSAA) 编写和本地校验 Apache Airflow DAG 调度工作流。保障 Airflow 2 与 3 兼容性，确保调度依赖无循环并符合官方最佳实践。",
    "Provides guidance for migrating Apache Airflow DAGs in Managed Service for Apache Airflow (MSAA; formerly Cloud Composer). Covers migration to Airflow 2.11.1 (MSAA Gen 2 and 3) and Airflow 3 (MSAA Gen 3), including environment inspection, GCS download/upload and scanning patterns for breaking changes.": "用于平滑升级 Cloud Composer 中的 Airflow DAG。排查破坏性变更（Breaking Changes），指导无缝迁移至 Airflow 2.11 或 Airflow 3 新架构。",
    "'Provides recommendations and best practices for creating, configuring, tuning and optimizing Managed Service for Apache Airflow (MSAA, Cloud Composer) environments. Use when the user asks for guidance, recommendations, or best practices on configuring Cloud Composer, scaling Airflow environments, preventing workload restarts, or analyzing system health.'": "Cloud Composer 集群性能与成本优化指南。提供关于环境容量规划、Worker 资源配比、防任务意外重启以及系统健康度监控的最佳实践。",
    "Provides recommendations and best practices for creating, configuring, tuning and optimizing Managed Service for Apache Airflow (MSAA, Cloud Composer) environments. Use when the user asks for guidance, recommendations, or best practices on configuring Cloud Composer, scaling Airflow environments, preventing workload restarts, or analyzing system health.": "Cloud Composer 集群性能与成本优化指南。提供关于环境容量规划、Worker 资源配比、防任务意外重启以及系统健康度监控的最佳实践。",
    "Upgrades GCP Spark/Dataproc jobs to newer versions by analyzing, remediating, and testing job on target image version. Use when: - Upgrading Spark/Dataproc versions (major, minor, or sub-minor). Example prompt: \"Upgrade Dataproc job [job_id] in project [project_id], region [region] to target image version [target_version]. Temporary staging: [gcs_staging_path], Target GCS bucket: [gcs_target_path]\" Don't use when: - Writing new Spark code. - Migrating non-Spark workloads (e.g., Hive/Flink to Spark). Limitation: This skill does not support data/result validation currently.": "用于将旧版 Dataproc / Spark 作业安全升级到新版运行时镜像。自动排查废弃 API、兼容新版本依赖并完成适配验证。",
    "This skill helps the agent generate or update orchestration pipeline definitions for Google Cloud Composer to initialize orchestration pipeline or update the orchestration definition for orchestration of various data pipelines, like dbt pipelines, notebooks, Spark jobs, Dataform, Python scripts or inline BigQuery SQL queries. This skill also helps deploy and trigger orchestration pipelines.": "用于为 Cloud Composer 快速生成或更新综合调度定义。把分散的 dbt、Jupyter 笔记本、Spark 离线批处理、Dataform 和原生 SQL 串联成一条完整的自动化生产链。",
    "Automates declarative resource creation and provisioning for data pipelines, supporting BigQuery, Dataform, Dataproc, BigQuery Data Transfer Service (DTS), and other resources. It manages environment-specific configurations (dev, staging, prod) through a deployment.yaml file. Use when: - Modifying or creating deployment.yaml for deployment settings. - Resolving environment-specific variables (e.g., Project IDs, Regions) for deployment. - Provisioning supported infrastructure like BigQuery datasets/tables, Dataform resources, or DTS resources via deployment.yaml. Do not use when: - Resources already exist. - Managing resources not supported by `gcloud beta orchestration-pipelines resource-types list`. - Managing general cloud infrastructure (VMs, networks, Kubernetes, IAM policies), which are better suited for Terraform. - Infrastructure spans multiple cloud providers (AWS, Azure, etc.). - Already uses Terraform for the target resources.": "声明式数据管道基础设施部署工具。通过 deployment.yaml 统一管理开发、测试、生产环境的数据集、表结构及 DTS 配置，实现环境快速同步。",
    "Develops, optimizes and runs PySpark/Spark code on Managed Spark (Dataproc clusters and Serverless) on Google Cloud. Use when: - Authoring or running Spark/PySpark notebooks (any kernel), incl. data analysis, reports and visualizations. - Writing Spark ETL pipelines or preparing workloads for production. - Training or running inference with ML models on Spark. - Optimizing PySpark or Spark SQL for performance, memory, or OOM risks. - Managing Spark clusters, jobs, batches, and interactive sessions. Don't use when: - Writing generic Python that doesn't use Spark. - Performing simple SQL queries that can be done directly in BigQuery. - Troubleshooting failed Spark workloads (use @skill:gcp-spark-troubleshooting).": "用于在 Google Cloud (Dataproc 集群或 Serverless) 上开发、调优与运行 PySpark / Spark 作业。优化内存配置、杜绝 OOM 崩溃并提升海量批处理速度。",
    "\"Provides expert guidance for troubleshooting Google Cloud Spark and Dataproc workloads (Dataproc Serverless batches and standard Dataproc clusters), and inspecting, streaming, searching, tailing, or summarizing Spark driver outputs and event logs in Cloud Storage. Use when the user asks to debug, troubleshoot, diagnose, or perform Root Cause Analysis (RCA) on failed Spark jobs, PySpark batches, or Spark event logs.\"": "专治 Dataproc 和 Spark 各种报错、任务卡死与内存溢出。直连 GCS 提取 Driver 日志与 EventLog，极速定位卡点并输出根因排查报告。",
    "Provides expert guidance for troubleshooting Google Cloud Spark and Dataproc workloads (Dataproc Serverless batches and standard Dataproc clusters), and inspecting, streaming, searching, tailing, or summarizing Spark driver outputs and event logs in Cloud Storage. Use when the user asks to debug, troubleshoot, diagnose, or perform Root Cause Analysis (RCA) on failed Spark jobs, PySpark batches, or Spark event logs.": "专治 Dataproc 和 Spark 各种报错、任务卡死与内存溢出。直连 GCS 提取 Driver 日志与 EventLog，极速定位卡点并输出根因排查报告。",
    "Assesses the security posture of Google Cloud Storage (GCS) buckets and projects. Grounds every finding in gathered telemetry, evaluates buckets against Google security best practices (public access, IAM over-granting, CMEK, VPC Service Controls, audit logging), and correlates signals to flag toxic combinations of individually low-risk settings, with actionable remediation. Use whenever a user asks for a security scan, audit, review, vulnerability check, or compliance assessment (including SAIF) — or simply asks whether their buckets, project, or data are secure, exposed, public, or misconfigured, who can access their data, or wants storage hardened or locked down, e.g. before a launch. Don't use for diagnosing a specific access failure or 403, managing or configuring storage, investigating a live outage, or non-GCS resources (Compute Engine, GKE, etc.).": "Google Cloud 云存储（GCS）安全合规扫描专家。全盘检查存储桶是否存在公开暴露、权限滥用、未开启加密（CMEK）或软删除未配置等安全隐患，防止数据泄露。",
    "Mandatory Step 0 pre-flight execution order and authentication verification for Google Cloud Platform (GCP), Application Default Credentials (ADC), gcloud CLI, Spark, Dataproc, BigQuery, GCS, and notebook runtimes. Use whenever interacting with GCP resources, running Spark/PySpark pipelines, BigQuery queries, GCS paths (gs://), or creating/running notebooks.": "Google Cloud 环境凭据与权限预检卫士。在调用任何云端服务前自动核查 gcloud 登录状态、ADC 默认凭据与项目鉴权，避免因权限缺失引发的执行中断。",
    "Stores, retrieves, and manages data as objects in Cloud Storage (Google Cloud Storage, or GCS) buckets. Use when you need to interact with Cloud Storage — set up a Storage MCP server (remote or local Toolbox), create or configure buckets, upload, download, stream, or transfer data, organize objects with folders, generate signed URLs, control access (IAM, ACLs, public access prevention), set storage classes (Standard, Nearline, Coldline, Archive), manage lifecycle and cost, protect data (versioning, CMEK, retention, Bucket Lock, holds, soft delete), host static websites, trigger Pub/Sub notifications, mount buckets (gcsfuse), or optimize performance. Covers gcloud storage / gsutil, JSON/XML APIs, client libraries, Terraform, and Cloud Storage MCP servers. Don't use for non-Storage MCP servers, block storage (Persistent Disk), BigQuery, or databases (Cloud SQL, Spanner, Bigtable, Firestore).": "Google Cloud 云存储（GCS）基础运维与操作大全。涵盖创建存储桶、数据极速上传/下载、生命周期流转、访问权限控制（IAM/ACL）及防误删配置。",
    "Creates Cloud Storage (Google Cloud Storage, or GCS) buckets. Analyzes the workload (sensitive data, media hosting, ingestion, web hosting, archiving, backup, logging, analytics, AI/ML, or general-purpose), validates project-level security settings, and designs a secure-by-default, cost-effective configuration (location, storage class, uniform bucket-level access, public access prevention, soft delete, lifecycle) before creating it. Use whenever a user wants to create, make, set up, provision, or spin up a bucket, or needs object storage for an app, service, pipeline, or dataset — even a \"simple\" or \"default\" bucket, or when bucket creation is one step in a larger workflow. Outputs or executes the creation via gcloud, the JSON/REST API, Terraform, or SDK client libraries (C++, Java, Python, Go). Don't use for anything other than creating new buckets — for uploads, downloads, access changes, or reconfiguring existing buckets, use google-cloud-storage-basics.": "专精于 GCS 存储桶架构规划与开通。根据实际业务类型（日志存储、媒体归档、AI 训练或网站托管），设计出兼顾安全与最低成本的存储配置。",
    "Mounts Cloud Storage buckets as a POSIX file system with Cloud Storage FUSE (gcsfuse). Use when you need to interact with gcsfuse — decide whether FUSE, native gs:// reads, or Filestore/Managed Lustre fits a workload, deploy tuned mounts on GKE, Compute Engine, or Cloud Run, enable and size the file, stat, and list caches, tune mount flags or config-file settings, apply workload profiles, keep ML checkpointing safe (rename atomicity, hierarchical namespace, close-time finalization, concurrent writers), or diagnose slow training, low throughput, or GCS bill spikes on existing mounts with gcsfuse metrics. Covers mount semantics, the gcsfuse CLI and config file, the GKE gcsfuse CSI driver (Workload Identity principal:// bindings, profile StorageClasses, sidecar sizing), and Cloud Run volume mounts. Don't use for bucket administration or data management without a mount (google-cloud-storage-basics) or for fully POSIX-compliant shared file systems (Filestore, Managed Lustre).": "用于将 GCS 存储桶通过 gcsfuse 挂载为本地 POSIX 文件系统。重点指导在 GKE、容器及深度学习训练场景下的缓存调优与吞吐量最大化。",
    "Ensures proper Python dependency management, avoiding global `pip install` and adhering to project-specific tooling.  Use this skill if any of the following are true: 1. Attempting to run `pip install {package_name}`. 2. Python packages or dependencies need to be added or modified. 3. Initiating a new Python project. 4. Installing missing packages inside a notebook or Python project. 5. Generating Python code that includes `import` statements for third-party libraries. 6. Before executing Python scripts via the terminal to ensure the correct virtual environment is active.": "Python 依赖环境规范管理专家。坚决避免全局 pip install 污染宿主，严格使用项目虚拟环境、uv 或 poetry 规范管理各类依赖包。",
    "Ensures proper Python dependency management, avoiding global `pip install` and adhering to project-specific tooling. Use this skill if any of the following are true: 1. Attempting to run `pip install {package_name}`. 2. Python packages or dependencies need to be added or modified. 3. Initiating a new Python project. 4. Installing missing packages inside a notebook or Python project. 5. Generating Python code that includes `import` statements for third-party libraries. 6. Before executing Python scripts via the terminal to ensure the correct virtual environment is active.": "Python 依赖环境规范管理专家。坚决避免全局 pip install 污染宿主，严格使用项目虚拟环境、uv 或 poetry 规范管理各类依赖包。",
    "CRITICAL RULE: You MUST use this skill whenever the task involves any machine learning tasks or data analysis. Use this skill if the user's prompt or requirements mention any of the following: * Clustering * Classification * Regression * Time series forecasting * Statistical testing * Model comparison * ML * Data analysis  SQL/BigQuery ML HANDOFF: If the user requires a SQL solution, use this skill to dictate the ANALYSIS STEPS (e.g., markdown analysis cells, visualization logic), but defer to `bigquery` for all SQL syntax.": "机器学习与专业数据分析工程化红线规范。涵盖特征工程、聚类分类、时序预测、严谨统计检验以及防止数据穿越的最佳实践指南。",
    "CRITICAL RULE: You MUST use this skill whenever the task involves any machine learning tasks or data analysis. Use this skill if the user's prompt or requirements mention any of the following: * Clustering * Classification * Regression * Time series forecasting * Statistical testing * Model comparison * ML * Data analysis SQL/BigQuery ML HANDOFF: If the user requires a SQL solution, use this skill to dictate the ANALYSIS STEPS (e.g., markdown analysis cells, visualization logic), but defer to `bigquery` for all SQL syntax.": "机器学习与专业数据分析工程化红线规范。涵盖特征工程、聚类分类、时序预测、严谨统计检验以及防止数据穿越的最佳实践指南。",
    "This skill guides the use of Jupyter notebooks for data analysis, exploration, and visualization, particularly with BigQuery. It outlines best practices for notebook execution and validation (supporting both cell-by-cell execution and full notebook generation depending on tool availability), library installation, and structuring notebooks for clarity. It also covers specific rules for data cleaning, plotting, and integrating with BigQuery SQL and machine learning workflows. Relevant when any of the following conditions are true: 1. The user request involves a data analysis, data exploration, data visualization, or data insights task that requires multiple steps, queries, or visualizations to answer. 2. The user explicitly requests a notebook (.ipynb). 3. You are creating, editing, or executing cells in a Jupyter notebook. 4. You need to query BigQuery from within a notebook. DO NOT use the Python BigQuery client library; instead, you MUST use the `%%bqsql` magics explained in this skill.": "Jupyter 交互式数据分析笔记本制作规范。指导单元格逐步验证、利用 %%bqsql 魔法命令直连 BigQuery，并输出条理清晰的可视化图表。",
    "Mandatory Step 0 pre-flight check for regional Google Cloud MCP servers (e.g. Dataproc) before using MCP tools or falling back to gcloud/bq CLI. Use whenever interacting with Dataproc clusters, Spark batches, jobs, sessions, or regional GCP resources. Fixes regional MCP servers whose endpoint URL still has an unreplaced $GCP_REGION / ${REGION} placeholder across Claude Code, Codex, and Antigravity. Trigger: an expected mcp__*_{service}_* tool is missing entirely (not just failing), or a call to one fails/hangs on a malformed host. Check via ToolSearch/deferred-tools listing before falling back to gcloud/bq CLI. Asks the user for a region, patches the live MCP config file(s), and tells the user how to restart without losing session context.": "Google Cloud 区域级 MCP 服务配置修复助手。自动检测并替换本地配置中遗漏的 $GCP_REGION 占位符，修复 MCP 插件连接挂死或找不到工具的问题。",
    "Guides the process of analyzing, mapping, and documenting transformations between source and target schemas for any database, data warehouse, or data platform. Focuses exclusively on creating a high-fidelity mapping plan (Mapping Manifesto). Used when initiating an ETL, ELT, or data integration task with schema mapping specification for multiple tables (i.e. more than 3 tables) before writing code. Do NOT use this skill for basic SQL generation without mapping requirements, or when the user already has a complete mapping specification.": "异构数据库与数仓迁移的模式映射（Schema Mapping）专家。在正式写代码前，先梳理出高质量的字段级映射清单与类型转换方案。",
    "Skill for converting an installed Firebase Extension (or extension source) into a standalone Cloud Functions for Firebase codebase or publishable npm package, including V1 to V2 trigger upgrades, lifecycle hooks, and declarative security": "将已安装的 Firebase Extension 扩展转换为独立的 Cloud Functions 代码库或 npm 包，完成 V1 到 V2 触发器升级。",
    "Official skill for integrating Firebase AI Logic (Gemini API) into web applications. Covers setup, multimodal inference, structured output, and security.": "在 Web 应用中接入 Firebase AI Logic（Gemini 模型），包含环境配置、多模态调用和结构化输出。",
    "Deploys and manages full-stack web applications (Next.js, Angular) with Server-Side Rendering (SSR) using Firebase App Hosting. Use when deploying Next.js/Angular apps, configuring apphosting.yaml or firebase.json apphosting blocks, managing secrets, setting up GitHub CI/CD, or configuring Blaze billing requirements. Don't use for classic static web hosting, Auth, Firestore, Crashlytics, or Xcode.": "使用 Firebase App Hosting 部署全栈 SSR 应用（Next.js、Angular），配置 CI/CD 与环境变量。",
    "Guide for setting up and using Firebase Authentication. Use this skill when the user's app requires user sign-in, user management, or secure data access using auth rules.": "Firebase 用户认证配置。搞定用户注册登录、第三方账号绑定以及安全访问规则。",
    "Provides foundational Firebase CLI setup, CLI installation, version checks (`firebase-tools@latest --version`), CLI login (including --no-localhost), project creation, project selection (`firebase use`), and app config file downloads (`google-services.json`, `GoogleService-Info.plist`). Use ONLY for CLI login, project creation/switching, or downloading app config files. Don't use for Firebase Hosting deploy, Firestore, Auth, App Hosting, Data Connect, Crashlytics, or Remote Config.": "Firebase 基础命令行入门。指导安装 CLI、登录账号、创建并切换云项目、下载项目配置文件。",
    "Comprehensive guide for Firebase Crashlytics, including provisioning and SDK usage. Use this skill when the user needs help setting up Crashlytics, adding crash reporting, or using the Crashlytics SDK in their application.": "Firebase Crashlytics 崩溃监控上报。指导移动端和 Web 接入 SDK、采集异常日志并分析崩溃堆栈。",
    "Builds and deploys Firebase SQL Connect (aka Firebase Data Connect) backends with PostgreSQL securely. Use when designing schemas with tables and relations, writing authorized queries and mutations, configuring real-time data updates, or generating type-safe SDKs. Use when you need a relational database with Firebase, or when the user mentions SQL Connect or Data Connect.": "使用 PostgreSQL 构建安全高效的 Firebase SQL Connect 关系型数据库后端与 GraphQL 接口。",
    "Sets up, manages, queries, and configures Cloud Firestore databases (Standard/Enterprise edition), including data modeling, security rules, indexes, and SDK integrations (Web, Python, iOS, Android, Flutter). Use when creating/listing Firestore databases, defining data models/indexes, writing SDK queries, or integrating Firestore SDKs. For authoring or modifying Firestore Security Rules (firestore.rules), delegate to the firestore-rules-author subagent if subagent delegation is available, or use firestore-rules-creation otherwise. Don't use for Firebase Hosting, Data Connect, Auth, Storage/GCS, Crashlytics, Functions, or BigQuery.": "Cloud Firestore 数据库全套指南。包含数据建模、索引设计、安全规则与多端 SDK（Web/移动端）集成。",
    "Deploys and configures classic Firebase Hosting for static websites, single-page apps (SPAs), and microservices. Use when deploying static sites/SPAs, setting up custom domains, configuring firebase.json hosting settings (redirects, rewrites, headers, multi-site), or managing preview channels. Don't use for Firebase App Hosting (Next.js/SSR), Auth, Firestore queries/rules, Data Connect, or Crashlytics.": "使用传统 Firebase Hosting 部署静态网站、单页应用（SPA）与微服务，配置自定义域名与重定向。",
    "Manages Firebase Remote Config templates, feature flags, loading strategies, and SDKs (Android, iOS). Use when downloading/deploying remoteconfig JSON templates, managing version history/feature flags, setting in-app defaults, fetchAndActivate(), real-time listeners, or SDK setup. Don't use for Firebase Hosting, Auth, Firestore, Data Connect, Crashlytics, or App Hosting.": "Firebase 远程配置管理。在线动态修改应用配置、下发功能开关（Feature Flags）与灰度测试。",
    "Audits Firebase (Firestore, Cloud Storage) security rules for vulnerabilities, privilege escalation, role bypasses, create vs update inconsistencies, resource exhaustion, type safety, size limits, and hasOnly ownership checks. Use when auditing/reviewing rules, running red-team rule assessments, or scoring against auditor checklists. Don't use for Firebase CLI (login, deploy), Auth, Crashlytics, Remote Config, or database queries.": "Firebase 安全规则漏洞审查。自动排查越权、越级访问、未校验所有权等安全隐患。",
    "Designs, authors, refactors, and hardens production-grade Cloud Firestore Security Rules (firestore.rules). IMPORTANT: If subagent delegation AND the firestore-rules-author subagent are available in your environment, delegate authoring firestore.rules to the firestore-rules-author subagent. If subagent delegation is unavailable (e.g. not enabled in the IDE), firestore-rules-author is not installed, or you are running inside firestore-rules-author, follow this skill directly.": "编写与重构生产级 Cloud Firestore 安全规则，保护数据库免受恶意读写。",
    "Safely modifies Xcode projects (.pbxproj) to add Swift Packages and link files. Use this skill whenever an iOS project needs dependencies installed (e.g. Firebase, Alamofire).": "安全修改 iOS Xcode 项目文件（.pbxproj），配置 Swift Package 依赖包和库链接。",
    "Write and organize unit tests for functions, methods, and classes using `package:test`. Use when creating new logic or fixing bugs to ensure code remains correct and regression-free.": "使用 package:test 编写和规范组织 Dart 单元测试。为业务函数、数据模型与方法补全测试用例，保障代码防回归与高质量交付。",
    "Architectural patterns, entrypoint structure, exit codes, stream routing, and subprocess spawning for Dart command-line interface (CLI) applications. Use when building CLI tools, console utilities, scripts, argument parsing with `package:args` (ArgParser or CommandRunner), handling exit codes, configuring executables in pubspec.yaml, spawning Dart subprocesses, or compiling native CLI binaries. Don't use for Flutter UI widgets, web applications, or standalone HTTP backend servers.": "指导开发高性能 Dart 命令行工具（CLI）。涵盖参数解析（package:args）、退出状态码管理、流式管道重定向以及编译为原生二进制文件。",
    "Collect coverage using the coverage packge and create an LCOV report": "使用 coverage 工具包统计 Dart 测试覆盖率并生成标准 LCOV 审计报告，助你全面排查未覆盖的代码分支。",
    "Uses get_runtime_errors and lsp to fetch an active stack trace, locate the failing line, apply a fix, and verify resolution via hot_reload.": "Dart 运行时崩溃与报错快速修复器。提取真实堆栈信息、精准定位报错行数、提交针对性修复并借助热重载验证故障是否解除。",
    "Define and generate mock objects for external dependencies using `package:mockito` and `build_runner`. Use when unit testing classes that depend on complex external services like APIs or databases.": "使用 package:mockito 和 build_runner 为外部复杂依赖（如网络接口、数据库）自动生成 Mock 模拟对象，隔离环境进行单元测试。",
    "Replace the usage of `expect` and similar functions from `package:matcher` to `package:checks` equivalents.": "将旧版 package:matcher 断言代码平滑重构升级为现代更安全、更易读的 package:checks 现代断言链。",
    "Workflow for fixing package version conflicts. Use this when `pub get` fails due to incompatible package versions.": "专治 pub get 依赖版本冲突（Dependency Hell）。排查版本不兼容瓶颈并给出合理的依赖降级或锁定升级方案。",
    "Execute `dart analyze` to identify warnings and errors, and use `dart fix --apply` to automatically resolve mechanical lint issues. Use during development to ensure code quality and before committing changes.": "运行 dart analyze 静态代码质量审查，并调用 dart fix --apply 一键自动修复规范警告与格式坏味道。",
    "\"Guides agents in compiling and packaging C/C++ source code into dynamic or static libraries (Code Assets) using Dart's Native Assets hook system (via hook/build.dart and hook/link.dart utilizing package:hooks and package:native_toolchain_c). Use when a user asks to: 'setup native assets', 'compile C/C++ source code', 'bundle dynamic libraries', 'build native C code', 'link native assets', 'implement build.dart or link.dart hooks', or 'integrate C/C++ interop in Dart/Flutter'. Helps agents avoid manual toolchain orchestration and configures secure hash-validated binary downloads or advanced linker tree-shaking with package:record_use mapping.\"": "使用 Dart 原生资产机制（Native Assets）编译并打包 C/C++ 底层动态链接库，打通 Dart/Flutter 与底层的极致跨语言互操作。",
    "Guides agents in compiling and packaging C/C++ source code into dynamic or static libraries (Code Assets) using Dart's Native Assets hook system (via hook/build.dart and hook/link.dart utilizing package:hooks and package:native_toolchain_c). Use when a user asks to: 'setup native assets', 'compile C/C++ source code', 'bundle dynamic libraries', 'build native C code', 'link native assets', 'implement build.dart or link.dart hooks', or 'integrate C/C++ interop in Dart/Flutter'. Helps agents avoid manual toolchain orchestration and configures secure hash-validated binary downloads or advanced linker tree-shaking with package:record_use mapping.": "使用 Dart 原生资产机制（Native Assets）编译并打包 C/C++ 底层动态链接库，打通 Dart/Flutter 与底层的极致跨语言互操作。",
    "\"How to inject external code examples into Dartdoc using the {@example} directive, and how to filter those files using #hide, #region, and #endregion tags.\"": "指导在 Dartdoc API 文档中通过 {@example} 指令动态嵌入外部代码示例，确保官方文档示例代码永远与最新实现保持同步。",
    "How to inject external code examples into Dartdoc using the {@example} directive, and how to filter those files using #hide, #region, and #endregion tags.": "指导在 Dartdoc API 文档中通过 {@example} 指令动态嵌入外部代码示例，确保官方文档示例代码永远与最新实现保持同步。",
    "Guide agents to use `package:ffigen` to automatically generate FFI bindings instead of writing them manually. Use this skill when a task involves writing new FFI bindings, extending C/Objective-C/Swift integrations, or replacing hand-crafted `dart:ffi` setups.": "使用 package:ffigen 自动化根据 C 头文件直接生成 Dart FFI 绑定代码，彻底告别繁琐易错的手工绑定编写。",
    "Cross-platform file and directory path manipulation, segment splitting, extension extraction, and context conversion using `package:path` and `package:file`. Use when writing, inspecting, joining, splitting, or refactoring file paths, directory names, or extensions, or replacing raw string path operations (`.split('/')`, `'$dir/$file'`, `.endsWith('.ext')`, `.replaceAll('\\\\', '/')`). Don't use for HTTP network URI routing, database query strings, or non-path string processing.": "规范使用 package:path 跨平台处理文件路径。杜绝手写字符串斜杠拼接导致的 Windows/Linux 跨平台路径解析报错。",
    "Applies Dart 3 pattern matching, switch expressions, and destructuring idiomatically to validate data schemas, handle algebraic data types, and decompose control flow. Use when refactoring complex if-else chains, parsing polymorphic JSON or API responses, destructuring Lists, URI/path segments, String.split() tokens, Records, or Maps, or enforcing exhaustiveness on sealed classes. Don't use for simple boolean conditions, single-variable type promotion (use `is`), or basic collection filtering.": "全面应用 Dart 3 现代模式匹配、解构赋值与 switch 表达式。将冗长的 if-else 链重构为优雅、穷尽覆盖的类型安全代码。",
    "Help users write syntactically and semantically correct primary constructors in Dart, and migrate/use the new constructor syntax, empty-body semicolon syntax, in-body initializer list syntax, and abbreviated concise constructor syntax.": "指导采用 Dart 最新主构造函数（Primary Constructor）简写语法，精简类定义冗余样板代码。",
    "\"Rules and formatting guidelines for writing Dart /// API documentation and doc comments. Use when documenting Dart code, writing doc comments for any Dart declaration (libraries, classes, methods, variables, etc.), or when instructed to follow the Effective Dart documentation guidelines.\"": "遵循 Effective Dart 官方标准编写规范的 /// API 文档注释，帮助团队产出清晰专业的技术文档。",
    "Rules and formatting guidelines for writing Dart /// API documentation and doc comments. Use when documenting Dart code, writing doc comments for any Dart declaration (libraries, classes, methods, variables, etc.), or when instructed to follow the Effective Dart documentation guidelines.": "遵循 Effective Dart 官方标准编写规范的 /// API 文档注释，帮助团队产出清晰专业的技术文档。",
    "Configures Flutter Driver for app interaction and converts MCP actions into permanent integration tests. Use when adding integration testing to a project, exploring UI components via MCP, or automating user flows with the integration_test package.": "配置 Flutter Driver 与 integration_test，将人工界面操作转化为长期可维护的自动化端到端（E2E）集成测试。",
    "Adds interactive widget previews to the project using the previews.dart system. Use when creating new UI components or updating existing screens to ensure consistent design and interactive testing.": "利用 previews.dart 为项目组件添加交互式实时预览画布，便于独立设计和自测单体 Widget 组件。",
    "Implement a component-level test using `WidgetTester` to verify UI rendering and user interactions (tapping, scrolling, entering text). Use when validating that a specific widget displays correct data and responds to events as expected.": "使用 WidgetTester 编写组件级测试，模拟点击、滚动、文本输入，验证 UI 渲染与状态交互逻辑是否完全符合预期。",
    "Architects a Flutter application using the recommended layered approach (UI, Logic, Data). Use when structuring a new project or refactoring for scalability.": "指导采用 Flutter 官方推荐的分层架构（UI 展现层、业务逻辑层、数据层），重构臃肿代码，保证大型项目易扩展好维护。",
    "Use `LayoutBuilder`, `MediaQuery`, or `Expanded/Flexible` to create a layout that adapts to different screen sizes. Use when you need the UI to look good on both mobile and tablet/desktop form factors.": "利用 LayoutBuilder 与 MediaQuery 打造自适应响应式布局，保证应用在手机、折叠屏、平板和电脑桌面各种屏幕下完美呈现。",
    "Fixes Flutter layout errors (overflows, unbounded constraints) using Dart and Flutter MCP tools. Use when addressing \"RenderFlex overflowed\", \"Vertical viewport was given unbounded height\", or similar layout issues.": "专治 Flutter 布局黄黑相间溢出报错（RenderFlex overflowed）与无限高度约束死锁，迅速排查并修复布局越界问题。",
    "Create model classes with `fromJson` and `toJson` methods using `dart:convert`. Use when manually mapping JSON keys to class properties for simple data structures.": "手写或快速生成标准的 fromJson 与 toJson 序列化方法，打通数据模型与后端 RESTful JSON 接口的交互转换。",
    "Configure `MaterialApp.router` using a package like `go_router` for advanced URL-based navigation. Use when developing web applications or mobile apps that require specific deep linking and browser history support.": "配置以 go_router 为核心的声明式路由系统，支持 Web 浏览器地址栏同步、原生深度链接（Deep Linking）与路由守卫拦截。",
    "Add `flutter_localizations` and `intl` dependencies, enable \"generate true\" in `pubspec.yaml`, and create an `l10n.yaml` configuration file. Use when initializing localization support for a new Flutter project.": "为 Flutter 应用快速配置官方国际化（l10n）多语言多地区支持，自动生成类型安全的本地化资源访问代码。",
    "Use the `http` package to execute GET, POST, PUT, or DELETE requests. Use when you need to fetch from or send data to a REST API.": "使用官方 http 工具包规范处理 GET/POST/PUT/DELETE 网络请求、统一注入请求头与妥善处理超时异常。",
    "Read, create, and manage Google Calendar events. Use when the user shares a calendar.google.com URL, asks what is on their schedule, wants an event found, created, updated, deleted, or moved, wants to RSVP, wants free/busy or scheduling conflicts checked before proposing a time, wants focus time or an out-of-office block created, wants an event quick-added from a phrase or imported from an ICS file, or wants to know where someone is working from and which timezone they are in. Don't use for Gmail, Chat, or Tasks.": "用于读取、创建和管理 Google 日历日程。当需要查看日程安排、查找/新建/修改/删除/挪动日程、回复邀请确认、约时间前排查忙闲冲突、设置专注时间或请假外出状态、通过自然语言一句话快速加日程、导入 ICS 日历文件，或者查询同事办公地点与所在时区时使用此技能。不要用于 Gmail 邮件、Chat 聊天或任务待办。",
    "Read, create, edit, and manage Google Docs. Use when the user shares a docs.google.com URL, asks to summarize or extract content from a doc, wants a doc drafted, edited, formatted, or commented on, wants tables, images, or smart chips inserted, wants markdown imported or synchronized with a doc, or wants a doc exported. Requires a known document ID — to find documents, use the gdrive skill from the Google Drive plugin; if it isn't installed, ask the user for the doc link. Don't use for Google Sheets, Slides, or Drive file management.": "Google 文档智能助手。在线阅读、撰写、排版和批注 Google Docs，支持一键把 Markdown 导入文档或导出为常用格式。",
    "Browse, search, and manage Google Drive files and folders. Use when the user shares a drive.google.com URL, asks what is in a folder, wants a file found, downloaded, uploaded, updated in place, moved, copied, or renamed, wants a Google file exported to PDF, Markdown, or CSV, wants comments read or added, wants sharing and permissions checked or changed, or wants Drive activity watched. Don't use for editing the contents of a Doc, Sheet, or Slides deck.": "Google 云端硬盘管理工具。直接帮你搜索网盘里的文件、上传本地资料、下载网盘文档、生成分享链接以及管理权限。",
    "Use this skill when writing code that calls the Gemini API for text generation, multi-turn chat, multimodal understanding, image generation, video generation, speech generation (TTS), voice design, voice replication, streaming responses, background research tasks, function calling, structured output, or migrating from the old generateContent API. Covers SDK usage and best practices for Gemini models and agents in Python and TypeScript.": "调用官方 Gemini 模型的全能开发助手。无论是写文本、多轮对话、流式输出、调用外部函数、返回 JSON 结构化数据，还是生成图片、语音合成以及从旧版 SDK 迁移代码，全都能搞定。",
    "Use this skill when building real-time, bidirectional streaming applications with the Gemini Live API, or migrating legacy Live models (2.0/2.5/3.1) to Gemini 3.8 Live. Covers WebSocket-based audio/video/text streaming, voice activity detection (VAD), background reasoning (extended thinking), asynchronous function calling, session management, ephemeral tokens, live transcription, and live translation. SDKs covered - google-genai (Python), @google/genai (JavaScript/TypeScript).": "实时双向语音视频交互开发。基于 WebSocket 与 Gemini Live 接口，专门用来做低延迟的语音对话、实时画面解析、即时同声传译和语音智能体。",
    "Use this skill for generative video editing, text-to-video, image-referenced video generation, first-frame-to-video, first-and-last-frame transitions, and video extensions using Gemini Omni 1.1 Flash (gemini-omni-1.1-flash) via the official google-genai SDK. Includes workflows for pre-processing/optimizing high-resolution or long source videos with ffmpeg, stripping audio for full sound regeneration, and handling turn-by-turn video editing and parallel execution.": "用 Gemini Omni Flash 模型生成和精修视频。支持文本生成视频、首尾关键帧过渡平滑补全、以图生视频以及对现有视频画面进行延伸扩展。",
    "\"Design, implement, and debug autonomous AI agents and multi-agent systems using the Google Antigravity (AGY) SDK. ACTIVATE this skill when the user wants to create, configure, or orchestrate Google Antigravity agents.\"": "Google Antigravity 官方 Python SDK 专属开发指南。指导你使用官方 SDK 设计、搭建、调试和编排自主智能体（AI Agent）及多智能体协作系统。",
    "Design, implement, and debug autonomous AI agents and multi-agent systems using the Google Antigravity (AGY) SDK. ACTIVATE this skill when the user wants to create, configure, or orchestrate Google Antigravity agents.": "Google Antigravity 官方 Python SDK 专属开发指南。指导你使用官方 SDK 设计、搭建、调试和编排自主智能体（AI Agent）及多智能体协作系统。",
    "Google platform decision and setup guidance, loaded on demand from Google's skill catalog. Use when a developer is choosing or setting up part of their stack, such as where to run a service, a database, storage, messaging, authentication, analytics, ads, or AI model serving, and a Google product is a reasonable candidate - whether or not a vendor is named - or when a request names a Google product or API. Brings in the matching Google skill so the answer can weigh Google options, their trade-offs, and when they are not the right fit. Skip when the stack is already settled on another provider and no Google product is named, or the task involves no platform choice.": "Google 云平台技能智能路由。当你在开发中需要用到 Google Cloud、Firebase 或 Gemini 时，自动按需检索并加载最匹配的官方技能。",
    "Provides safety-critical validation, guardrails, and data reduction for gcloud CLI operations across Google Cloud Platform (GCP) services and infrastructure. Use when planning, generating, constructing, proposing, describing, or executing any gcloud CLI commands - including when answering questions about gcloud syntax, or formatting flags. Don't use when writing Google Cloud client library code or raw REST/gRPC API requests.": "Google Cloud CLI（gcloud 命令）安全执行卫士。在执行云端命令前自动做安全校验、参数防错和输出精简，防止误删或误操作云上资源。",
    "Provides expert guidance on Identity and Access Management (IAM) and authenticating and authorizing to Google Cloud services and APIs, covering human users, service identities, Application Default Credentials (ADC), and best practices for secure access.": "Google 云权限与认证专家。帮你搞定 IAM 权限分配、服务账号密钥配置、本地开发默认凭据（ADC）和安全登录流程。",
    "Guides a developer's first steps on Google Cloud, covering account creation, billing setup, project management, and deploying a first resource. Use when a new developer wants to initialize their first Google Cloud project, configure billing, and verify deployment. Don't use for enterprise organization setup (use Google Cloud Setup guided flow for that instead). Don't use for complex multi-project architectures.": "Google Cloud 新人起步向导。带你一步步创建首个云项目、配置结算账户、开通所需 API 并成功部署第一批云端服务。",
    "Searches, retrieves, and synthesizes official Google developer documentation across Google Cloud, AI/Gemini, Android, Chrome, Web, Flutter, Go, Firebase, and other Google developer platforms. Integrates with the Developer Knowledge MCP server (search_documents, get_documents, answer_query) or the Developer Knowledge REST API fallback. Use when searching for gcloud CLI commands, API syntax, IAM permissions, official documentation, architectural comparisons, or product choice overviews. Don't use for local filesystem lookups or non-Google documentation.": "Google 官方全平台开发者文档检索。直接查询 Google Cloud、Gemini、Android、Firebase、Flutter 等官方最新权威技术文档和代码范例。",
    "A collection of skills for architecting and implementing production-ready code using Google Maps Platform APIs and SDKs for any map, place, address, geocoding, routing/ETA (including eco-friendly routing), nearby search, 3D / Street View / static map, marker clustering, custom styling, drawing, geofencing, heatmap, or environmental (air-quality / pollen / solar / weather) feature — across Web, Android, iOS, and Web Services APIs. For prototyping, use the public Maps Demo Key — no billing setup and no Cloud project required, covering a growing set of the most popular Google Maps Platform APIs. For production, the skill prompts you to create and restrict your own key. All non-trivial code is grounded in freshly retrieved docs via the Google Maps Platform Code Assist service (no reliance on training-data memory).": "全套 Google 地图平台（Google Maps Platform）开发专家技能库。涵盖地图渲染、地点搜索、地址正反地理编码、路线规划/导航与预估到达时间、3D 街景、热力图、标记聚合，以及空气质量/花粉/太阳能等环境 API，横跨 Web、Android、iOS 和后端服务调用。",
    "Read, write, format, and manage Google Sheets. Use when the user shares a sheets.google.com or docs.google.com/spreadsheets URL, asks to read or summarize spreadsheet data, wants cells written, formatted, sorted, merged, or validated, wants rows/columns inserted or deleted, wants charts, pivot tables, or tables added, wants CSV imported, or wants a spreadsheet created, copied, shared, or exported. Don't use for Google Docs, Slides, or Drive file management.": "用于读取、编写、格式化与管理 Google 表格。当需要读取或提炼表格数据、单元格填值与样式设置、排序、合并单元格、数据校验、增删行列、生成图表与数据透视表、导入 CSV 数据，或者新建、复制、分享与导出表格时使用此技能。不要用于 Google 文档、幻灯片或云端硬盘常规文件管理。",
    "Read, create, and edit Google Slides presentations. Use when creating presentations, when the user shares a slides.google.com URL, asks to summarize or extract content from a deck, wants slides drafted or updated, or wants a presentation exported. Don't use for Google Docs, Sheets, or Drive file management.": "用于读取、创建与编辑 Google 幻灯片演示文稿。当需要制作 PPT 演示文稿、提炼或提取幻灯片核心内容、起草或更新幻灯片页面、或者导出演示文稿时使用此技能。不要用于 Google 文档、表格或云端硬盘常规文件管理。",
    "Build and publish Chrome Extensions using Manifest V3 best practices. Use this skill whenever the user asks to create, modify, debug, or understand Chrome browser extensions, add-ons, or anything involving the Chrome Extensions API. Trigger on mentions of: 'Chrome extension', 'browser extension', 'manifest.json', 'content script', 'service worker' (in browser context), 'popup' (in browser extension context), 'side panel', 'chrome.* API', 'declarativeNetRequest', 'omnibox', 'context menu' (in extension context), 'userScripts', 'user script', 'script manager', or any request to build functionality that integrates with the Chrome browser UI. Also trigger for publishing to the Chrome Web Store: 'publish extension', preparing an extension for publishing, responding to a review rejection, writing permission justifications, or drafting a privacy policy.": "全面遵循 Manifest V3 最佳实践开发和发布 Chrome 浏览器扩展。涵盖 Content Scripts、Service Worker 后台脚本、Popup 弹窗、侧边栏面板开发，以及打包上架 Chrome 应用商店审查全流程。",
    "Search tool for modern web development best practices. MANDATORY: Execute FIRST for all HTML/CSS and clientside JS tasks. Do NOT skip — web APIs evolve rapidly and training weights contain obsolete patterns.  Trigger immediately for: - UI/Layout: Modals, dialogs, popovers, Glassmorphism/backdrop-filters, anchor positioning, container queries, `:has()`, `:user-valid`. - Scroll/Motion: View Transitions, Scroll-driven animations, scroll parallax/reveals. - Performance: CWV (LCP, INP), content-visibility, Fetch Priority, image optimization. - System/APIs: Local filesystem access, WebUSB, WebSockets sync, WebAssembly widgets. - Frameworks: Adapting layout/styles in React, Vue, Angular. - General Frontend: Forms, autofill, advanced inputs, custom scrollbars, modern component states, etc.  DO NOT trigger for: - Backend: Database SQL, ORMs, Express API routes. - Pipelines: CI/CD deployment, Docker, Actions. - Generic: Local scripts (Python/Go tools), ESLint, Git.": "现代前端 Web 开发标准与最佳实践检索雷达。针对最新 HTML5、现代 CSS 特性（如 :has()、容器查询、视图过渡 View Transitions）以及前沿 Web API 提供避坑指引，坚决摒弃过时写法。",
    "Search tool for modern web development best practices. MANDATORY: Execute FIRST for all HTML/CSS and clientside JS tasks. Do NOT skip — web APIs evolve rapidly and training weights contain obsolete patterns. Trigger immediately for: - UI/Layout: Modals, dialogs, popovers, Glassmorphism/backdrop-filters, anchor positioning, container queries, `:has()`, `:user-valid`. - Scroll/Motion: View Transitions, Scroll-driven animations, scroll parallax/reveals. - Performance: CWV (LCP, INP), content-visibility, Fetch Priority, image optimization. - System/APIs: Local filesystem access, WebUSB, WebSockets sync, WebAssembly widgets. - Frameworks: Adapting layout/styles in React, Vue, Angular. - General Frontend: Forms, autofill, advanced inputs, custom scrollbars, modern component states, etc. DO NOT trigger for: - Backend: Database SQL, ORMs, Express API routes. - Pipelines: CI/CD deployment, Docker, Actions. - Generic: Local scripts (Python/Go tools), ESLint, Git.": "现代前端 Web 开发标准与最佳实践检索雷达。针对最新 HTML5、现代 CSS 特性（如 :has()、容器查询、视图过渡 View Transitions）以及前沿 Web API 提供避坑指引，坚决摒弃过时写法。",
    "Retrieve and analyze AlphaFold predicted structures for a protein. Use when the user provides a specific UniProt Accession ID and wants structural confidence metrics (pLDDT), domain boundary analysis, or disorder assessment. Do not use if the user only has a protein name, gene name, or amino acid sequence — ask for a UniProt ID first.": "查询并分析 AlphaFold 蛋白质预测结构，获取 pLDDT 置信度评分与结构域划分。",
    "Constructs deep-links and URLs for the AlphaGenome Atlas website. Supports generating single-variant exploration links (1-based chr:pos:ref>alt), genomic locus views (1-based closed chr:start-end), candidate summary tables, and AlphaGenome reference vs. alternate predictions. Use whenever visualizing, exploring, charting, or linking genetic variants and genomic loci on the AlphaGenome Atlas, or when asked to inspect, view, or link predictions for a genomic variant.": "生成 AlphaGenome Atlas 网站的单突变探查直达链接与基因位点可视化视图。",
    "Analyzes genetic variant effects on gene expression (RNA-seq), chromatin accessibility (DNASE), histone marks (ChIP), and transcription factors using the AlphaGenome API. Use when the user asks about non-coding variant effects, pathogenicity, clinical significance, disease associations, functional effects, gene expression changes, splicing disruption, or regulatory effects in promoters and enhancers. Also use for resolving biological terms to tissue/cell-type ontologies (UBERON/CL) or analyzing variants in chr:pos:ref>alt format.": "使用 AlphaGenome 分析基因突变对基因表达、染色质可及性及转录因子的生物学影响。",
    "Score, annotate, and analyze the functional impact of genetic variants using AlphaGenome Variant Impact (AVI) scores. Query variants in chr:pos:ref>alt format, annotate VCF/tabular callsets, perform saturation mutagenesis window scans (1-based closed chr:start-end), and extract GENCODE v46 GTF gene/exon/junction coordinates all via the AlphaGenome Atlas API.": "计算并评估基因突变的功能影响打分（AVI 评分），快速注释 VCF 突变集合。",
    "Interactive 3D biomolecular structure viewer via Mol*. Renders 3D molecular structures from local workspace files (.cif, .mmcif, .pdb) or conversation artifacts, and manages user 3D annotations and highlighted residues. Use when the user asks to visualise a protein or nucleic acid, display a 3D structure, or asks about 3D biomolecular structure annotations and highlighted residues.": "基于 Mol* 的交互式 3D 生物大分子结构查看器，在线展示蛋白质与核酸的立体模型与关键残基。",
    "Query the ChEMBL database for bioactive molecules, drug targets, bioactivity data, approved drugs, and chemical structures. Use when the user asks about compounds, targets, IC50/Ki values, drug mechanisms, or structure searches.": "查询 ChEMBL 生物活性分子数据库，检索药物靶点、IC50/Ki 活性数据与化合物分子式。",
    "Query ClinicalTrials.gov via APIv2. Use when you want to search for trials by condition, drug, location, status, or phase; retrieve trial details by NCT ID; check eligibility/inclusion criteria; count trials across conditions or time periods; identify a sponsor's trial portfolio; find recruiting trials for patient matching.": "查询全球临床试验数据库（ClinicalTrials.gov），检索在研药物、招募状态与入排标准。",
    "Use when needing clinical significance, pathogenicity classifications (e.g., Pathogenic, Benign, VUS), clinical evidence rationales, or finding \"hard positive\" benchmark controls for human genomic variants.": "查询 ClinVar 人类基因变异临床数据库，查看致病性分级与临床诊断证据。",
    "Instructions for handling API keys and credentials safely, verifying their presence, and prompting the user to add them if missing using a safe protocol.": "API 密钥与凭据安全指引。安全检查并引导配置所需的接口密钥，防止凭据泄露。",
    "Use when you want to look up, map, and search for short genetic variants (SNPs, indels) in NCBI's dbSNP database. Resolves between rsIDs, genomic coordinates in VCF format, and HGVS strings. For an rsID, returns variant type, gene associations, clinical significance, allele frequencies, and genomic coordinates (GRCh38).": "查询 NCBI dbSNP 基因变异数据库，检索 SNP 单核苷酸多态性位点与等位基因频率。",
    "Query and search the EMBL-EBI Ontology Lookup Service (OLS) for biomedical ontology terms, definitions, and hierarchies across 250+ ontologies (e.g., GO, DOID, HP). Use when the user asks to search for terms, retrieve details, navigate hierarchies (parents, children, ancestors), look up properties and individuals, get autocomplete suggestions, or access ontology metadata and statistics.": "检索 EMBL-EBI 本体查找服务，查询 250+ 生物医学分类词库（GO、DOID 等）。",
    "Query the ENCODE Registry of cis-Regulatory Elements (cCREs) via the SCREEN GraphQL API, or make custom queries to the ENCODE Portal REST API for experiments and files (ChIP-seq peaks, etc.). Use when you want to query regulatory annotations or raw experimental data across human cell types.": "查询 ENCODE 顺式调控元件库（cCREs），检索启动子、增强子与表观遗传实验数据。",
    "Query the Ensembl database to resolve gene, transcript, and protein IDs, fetch genomic or protein sequences, retrieve gene structures (exons), and get variant consequence and effect predictions (VEP). Use this skill as a primary ID translator, genomic sequence database and variant effect prediction tool.": "查询 Ensembl 基因组数据库，快速解析基因/转录本/蛋白编号并获取变异效应预测。",
    "Performs 3D structural searches of proteins against various databases (PDB, AlphaFold, CATH, MGnify, etc.) using the Foldseek API. Use ONLY when the user provides a physical 3D coordinate file (.cif, .mmcif, or .pdb) and wants to find structurally similar proteins. Do NOT use if the user only provides a protein sequence, gene name, or UniProt ID.": "使用 Foldseek 算法通过 3D 空间结构比对寻找同源相似蛋白质。",
    "Query the Genome Aggregation Database (gnomAD). Use when determining the rarity or allele frequency of specific genetic variants, retrieving gene constraint metrics (pLI, LOEUF) to assess loss-of-function intolerance, finding variants in a genomic region or gene, or querying structural variants. Don't use for analyzing individual patient genomes, tracking somatic mutations in cancer (use COSMIC), or requesting raw sequencing reads (use ENA).": "查询全球基因组汇总数据库（gnomAD），分析人群等位基因突变频率与基因功能丧失耐受度。",
    "Use when you want to retrieve quantitative RNA expression data and variant eQTL information from the GTEx (Genotype-Tissue Expression) Project across 54 non-diseased tissue sites.": "查询 GTEx 人体组织表达数据库，获取 54 种正常人体组织的 RNA 定量表达水平与 eQTL 数据。",
    "Use when you want to retrieve semi-quantitative protein expression and spatial localisation data from the Human Protein Atlas (HPA).": "查询人类蛋白质图谱（HPA），查看蛋白质在人体各组织器官和细胞中的分布与表达情况。",
    "Identify domains, families, and sites in proteins; find all proteins in a family or sharing a domain; explore species distribution for a domain; annotate genomes with protein families and GO terms. InterPro combines 14 databases (e.g., Pfam, CDD) into one searchable resource. InterPro-N significantly expands annotation and sequence coverage with deep learning. Includes domain architecture (IDA) search.": "查询 InterPro 蛋白质结构域家族数据库，识别蛋白功能保守结构域与活性位点。",
    "Query the JASPAR database for Transcription Factor (TF) binding profiles. Use when retrieving Position Frequency Matrices (PFMs) or Position Weight Matrices (PWMs) for specific TFs, resolving gene symbols to JASPAR Matrix IDs, or getting TF metadata. Supports multiple output formats (MEME, TRANSFAC, PFM, JASPAR, YAML).": "查询 JASPAR 转录因子结合基序库，获取结合位点权重矩阵与分析模型。",
    "Search for scientific papers, preprints, and publications on arXiv. Extract metadata, abstracts, and download full-text PDFs or HTML versions of papers. Use when the user asks to find research papers, literature, or specific arXiv IDs.": "检索 arXiv 科学论文与学术预印本，提取摘要并直接下载 PDF 全文。",
    "Browse, filter, and download life sciences, biology, and medical preprints from bioRxiv and medRxiv. Supports fetching paper metadata by DOI, and browsing by date range with category and keyword filters. Keyword filtering is local, so date ranges MUST be narrow (1-4 weeks) with a category to prevent timeouts.": "浏览并检索 bioRxiv 和 medRxiv 生物医学预印本，按日期和主题筛选下载最新研究。",
    "Search Europe PMC for scientific literature and download open-access full texts and PDFs. Retrieve full-text XML/plain text by PMCID, get citation lists and bibliography.": "检索 Europe PMC 开放获取文献库，免费下载科研论文 XML/PDF 原文与引用清单。",
    "Query the OpenAlex scholarly database for research papers, authors, institutions, topics, sources, publishers, funders, geo-locations, and keywords. Use when searching academic papers, resolving DOIs, downloading open-access PDFs, finding an author's publications, aggregating bibliometric data (citation counts, h-index, impact factor), exploring the research taxonomies, or performing DOI lookups.": "检索 OpenAlex 全球学术大数据平台，分析学者学术产出、机构分布与论文引用指标。",
    "Retrieve protein and nucleotide sequences from NCBI databases using E-utilities. Supports direct accession lookup, CDS translation, gene+organism search, locus lookup, PubMed-linked sequences, patent protein extraction, and organism+length fallback search. Use when you need to fetch biological sequences by accession, gene name, locus tag, PubMed ID, or patent number.": "从 NCBI 官方数据库抓取核酸（DNA/RNA）和蛋白质序列，支持编号直接调取与注释解析。",
    "Query, search, and download data from the openFDA API for drugs, devices, foods, tobacco, cosmetics, animal and veterinary products, substances, and transparency data. Use for FDA adverse events, recalls, labeling, approvals, shortages, 510(k) clearances, NDC lookups, and any FDA safety or regulatory data query across all 28 API endpoints.": "查询美国 FDA 官方公开数据库，涵盖药物不良反应、召回事件、说明书审批与器械认证。",
    "Query Open Targets Platform for target-disease associations, drug target discovery, tractability/safety data, genetics/omics evidence, known drugs, for therapeutic target identification.": "查询 Open Targets 药物靶点与疾病关联平台，辅助药物靶点发现与成药性评估。",
    "Use when you want to search for or download experimentally-determined 3D structures for biomolecules (proteins, nucleic acids, bound ligands). Supports searching by sequence similarity, structure similarity, chemical and other attributes. Also use to get metadata about biomolecular structure experiments.": "检索并下载 Protein Data Bank (PDB) 官方通过实验测定的生物大分子 3D 立体三维结构。",
    "Ancient text restoration, attribution, dating, contextualization, and embedding via Aeneas (Latin) / Ithaca (Ancient Greek). Use when asked to \"restore\", \"attribute\", \"date\", \"contextualize\", \"find parallels\", \"where was it written\", \"when was it written\", \"embed\", or \"analyze\" an ancient text, inscription, or epigraphic document, or when the user mentions \"Aeneas\", or \"Ithaca\".": "使用 Aeneas/Ithaca AI 模型对拉丁文和古希腊残损古代铭文石刻进行文字修复、断代与背景溯源。",
    "Performs multiple sequence alignment of proteins with EBI Clustal Omega. Use when you need to align multiple sequences to assess similarity, domain conservation, or key residue conservation. Supports up to 4000 sequences and a maximum file size of 4 MB. Do not use to search for homologous proteins in a database (use MMseqs2, BLAST), align non-protein sequences (DNA, RNA), perform structural alignment (use Foldseek, PyMOL), or if you only have a single sequence.": "使用 Clustal Omega 对多条蛋白质序列进行多序列对齐（MSA），比对序列相似性与保守残基。",
    "Searches for homologous protein sequences using MMseqs2 (fast, default) or BLAST (comprehensive, fallback). Trigger this whenever the user provides a protein sequence or FASTA file and asks to find homologues, sequence matches, or wants to infer protein function based on sequence similarity, but not when the user wants to infer protein function based on structural similarity.": "使用 MMseqs2 或 BLAST 算法对蛋白质序列进行同源检索比对，推测潜在蛋白质功能。",
    "Query PubChem, search by name/CID/SMILES, retrieve properties, similarity/substructure searches, bioactivity, for cheminformatics. Use when a user asks about a specific chemical, drug, or molecule.": "查询 PubChem 化学物质数据库，支持按分子名、CID 或 SMILES 检索化合物性质与结构。",
    "Search PubMed for scientific literature, including published clinical trials. Fetch abstracts and full text. Link published research to biological databases (gene, protein, nucleotide, PubChem) to discover associations between papers and specific compounds or genes. Verify medical spelling, match raw citations, and cache result sets for bulk processing. Interfaces NCBI E-utilities and PMC BioC APIs.": "检索 PubMed 医学期刊文献库，提取医学临床试验论文摘要，关联基因与化合物数据。",
    "Visualize, analyze, and render protein and molecular structures using PyMOL. Use when the user wants to create images of protein structures, perform structural alignments or superposition, measure distances or contacts, highlight binding sites or active site residues, color by B-factor/pLDDT, or analyze protein-ligand interactions. Do not use for docking, molecular dynamics, or sequence-only analysis.": "使用 PyMOL 进行蛋白质与分子结构的三维立体可视化渲染、结构对齐与结合位点标记。",
    "Query the QuickGO and Evidence & Conclusion Ontology (ECO) REST API. Use this when you need to map genes to biological processes, molecular functions, or cellular components, find genes associated with a specific pathway/GO term, or explore the Gene Ontology hierarchy. Do not use for querying drug targets (use OpenTargets) or mechanistic signaling pathway diagrams (use KEGG).": "查询 QuickGO 基因本体学（GO）数据库，映射基因的生物学过程、分子功能与细胞组分。",
    "Query the Reactome database (Analysis and Content Services). Use when the user asks about pathway analysis, gene list enrichment, retrieving results by token, finding unmapped or not-found identifiers, mapping identifiers, reaction participants (inputs, outputs), pathway hierarchy (including top-level pathways), diagram export, cross-reference mapping, or searching the knowledgebase.": "查询 Reactome 生物学通路数据库，进行基因富集分析并导出细胞信号传导通路图谱。",
    "Query the STRING database for protein-protein interactions (PPIs), functional enrichment, and homology. Use when the user asks about interactions between specific proteins, interaction evidence, confidence scores, protein interaction partners, or pathway enrichments.": "查询 STRING 蛋白质相互作用网络数据库（PPI），分析蛋白互作证据与功能聚类。",
    "Fetch Evolutionary Conservation scores (phyloP, phastCons) and Transcription Factor Binding Sites (TFBS) from the UCSC Genome Browser. Use when analyzing whether genomic variants or regions are evolutionarily conserved, functionally important, or bounded by TF regulators across major projects (ENCODE, JASPAR, ReMap).": "从 UCSC 基因组浏览器获取进化保守性打分（phyloP/phastCons）及转录因子结合位点。",
    "Queries the UniBind database for experimentally validated transcription factor (TF) binding sites. Use when retrieving direct TF-DNA interaction datasets, downloading binding site coordinates (BED/FASTA) for local analysis, or listing available datasets by species, cell line, or TF name. Don't use to query specific intervals, locations, genes, motif models or expression data.": "查询 UniBind 经实验验证的转录因子结合位点数据集，获取精确基因组坐标（BED/FASTA）。",
    "Access protein metadata, function, taxonomy, and sequences across UniProtKB, UniParc, and UniRef. Use when searching for proteins, mapping identifiers, or retrieving functional annotations and publications. Don't use for sequence alignment, protein folding, or sequence similarity search (use specialized skills for those tasks).": "查询 UniProt 全球蛋白质权威数据库，检索蛋白功能、分类、序列与文献注释。",
    "Checks whether the uv Python package manager is installed and installs it if missing. Ensures uv is on PATH. Use when another skill requires uv as a prerequisite.": "Python 超快速包管理工具 uv 检测与自动安装，确保依赖环境准备就绪。",
    "Distills a completed user workflow or interaction into a reusable agent skill. Use when the user asks to turn their workflow, interaction, or multi-step process into a skill, or when they say \"make this a skill\", \"create a skill from what we just did\", \"package this workflow\" or similar. Do not use for creating skills from scratch without an existing workflow (use a generic skill-creator for that).": "将对话中完成的复杂操作流程一键提炼并封装为可复用的自定义智能体技能。",
    "How to manage and create plugins — namespaced bundles of skills, agents, rules, MCP servers, hooks and sidecars that install, enable and disable as a single unit. Use this skill when the user wants to enable, disable, install or uninstall a plugin, when they want to create a new plugin, or when a new customization should be packaged into a plugin rather than left loose. Also triggered by the /plugin slash command. Don't use for the underlying customization system itself — discovery roots, loading priority, or authoring a standalone skill, agent, rule, hook or MCP server outside a plugin; see the customizations guide skill (jetski-customizations or agy-customizations, whichever is available) for those.": "插件管理与打包制作专家。指导你如何安装、启用、卸载插件，或者把自制的技能、规则与 MCP 服务一键打包成独立插件。",
    "Build, package, run, and debug UI extensions for Antigravity: interactive web panels that render in the side pane, served by a Node.js sidecar using the built-in Sidecar SDK.": "用于为 Antigravity 构建、打包、运行与调试 UI 扩展：在侧边栏渲染交互式 Web 面板，并通过内置 Sidecar SDK 由 Node.js 伴随进程提供服务。",
    "A collection of extensions (e.g. skills) for scientific research tasks, spanning genomics, structural biology, cheminformatics, scientific literature, and more.": "专为科研任务打造的精选扩展技能集，覆盖基因组学、结构生物学、化学信息学、学术文献分析等众多领域。",
    "Each extension provides structured instructions, scripts, and resources that extend Antigravity's capabilities for specialized scientific tasks.": "每个扩展均包含标准的操作指引、运行脚本与权威资源，极大拓宽 Antigravity 在专业科研攻坚中的自动化能力。",
    "We use the `uv` package manager to handle dependencies. The first time you trigger an extension in the Science Plugin, the agent will ask for approval to install `uv`, and then proceed to respond to your scientific query / task. We recommend restarting Antigravity after this first time installation.": "我们采用 uv 高速包管理器来统一管理环境依赖。首次在科学套件中调用扩展时，智能体会主动申请安装 uv，安装完毕后即可正常处理科研任务。首次安装完成后建议重启一次客户端。",
    "Some skills, such as AlphaGenome and OpenAlex, require an API key to function. Others, such as ClinVar, benefit from an API key to unlock higher rate limits but are still functional without one. The agent should prompt you to obtain the API key and guide you through writing in the correct location. However, if you would rather do this yourself, you can run a command like this in your terminal:": "部分技能（如 AlphaGenome 和 OpenAlex）需要配置 API 密钥才能工作；其他技能（如 ClinVar）虽无需密钥即可运行，但配置密钥能解锁更高的访问频次。智能体会主动指引你获取密钥并填入对应位置。如果你想手动配置，也可以直接在终端中运行类似命令：",
    "If you want to customize an existing extension or create a new extension of your own, you should **not** modify the files inside the Science Plugin installation directory, as your changes will be overwritten whenever the Science Plugin is updated. Instead, place your custom or modified extensions elsewhere, e.g. skills can be placed in your personal skills directory:": "如果你想定制现有扩展或创建自己的新扩展，切记不要直接修改科学插件安装目录内的文件，否则插件更新时修改会被直接覆盖。建议将自定义或修改后的扩展保存在个人扩展目录中，例如个人技能目录：",
    "You can find examples of Science Plugin use cases, including demos, at [antigravity.google/use-cases/science](https://antigravity.google/use-cases/science).": "你可以访问官方网站查看科学插件的真实应用演示与案例解析：https://antigravity.google/use-cases/science",
    "Copyright 2026 Google LLC": "版权所有 2026 Google LLC",
    "All software is licensed under the Apache License, Version 2.0 (Apache 2.0); you may not use this file except in compliance with the Apache 2.0 license. You may obtain a copy of the Apache 2.0 license at: https://www.apache.org/licenses/LICENSE-2.0": "所有软件代码均采用 Apache 2.0 开源许可证授权；遵守该许可证方可使用本项目文件。获取完整许可证副本请访问：https://www.apache.org/licenses/LICENSE-2.0",
    "As set out in the attached file ‘[Skill Licences and Terms of Use](SKILL_LICENSES.md)’ certain third party data sources referenced within individual Skill files have their own applicable licenses and/or terms of use. See the ‘[Skill Licences and Terms of Use](SKILL_LICENSES.md)’ file for more information. You are responsible for ensuring that your use of individual Skill files complies with any such applicable licenses/ terms of use.": "正如附件【技能许可证与使用条款】中所述，各独立技能文件中引用的部分第三方数据源拥有其自有的独立许可协议或使用条款。详情请参阅【技能许可证与使用条款】文件。你有责任确保在使用各技能文件时遵守其对应的许可与使用条款。",
    "All other materials are licensed under the Creative Commons Attribution 4.0 International License (CC-BY). You may obtain a copy of the CC-BY license at: https://creativecommons.org/licenses/by/4.0/legalcode": "所有其他文档与材料均采用知识共享署名 4.0 国际通用许可证（CC-BY 4.0）授权。获取该许可证副本请访问：https://creativecommons.org/licenses/by/4.0/legalcode",
    "Unless required by applicable law or agreed to in writing, all software and materials distributed here under the Apache 2.0 or CC-BY licenses are distributed on an \"AS IS\" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the licenses for the specific language governing permissions and limitations under those licenses.": "除非适用法律要求或经书面同意，根据 Apache 2.0 或 CC-BY 许可证分发的所有软件与材料均按“现状”（AS IS）提供，不附带任何明示或默示的保证或条件。有关许可证项下具体权限及限制的规定，请参阅对应许可证正文。",
    "Equip your agent with current SDK patterns, model identifiers, and live documentation lookup for building applications with the [Gemini API](https://aistudio.google.com/docs).": "为你的智能体配置最新的 SDK 开发范式、模型标识符及实时权威文档检索能力，以构建基于 Gemini API 的智能应用。",
    "1. **API key**: Set the `GEMINI_API_KEY` environment variable with a key from [Google AI Studio](https://aistudio.google.com/apikey). 2. **SDK installation**: - **Python**: `pip install -U google-genai` - **JavaScript / TypeScript**: `npm install @google/genai`": "1. **API 密钥**: 请在系统环境变量中配置 GEMINI_API_KEY，密钥可前往 Google AI Studio 免费获取。 2. **SDK 依赖安装**: - **Python**: pip install -U google-genai - **JavaScript / TypeScript**: npm install @google/genai",
    "- [Gemini API Documentation in Google AI Studio](https://aistudio.google.com/docs) - [Interactions API Guide](https://aistudio.google.com/docs/interactions) - [GitHub Repository (`google-gemini/gemini-skills`)](https://github.com/google-gemini/gemini-skills)": "- Google AI Studio 中的 Gemini API 官方文档 - Interactions API 开发者指南 - GitHub 开源仓库 (google-gemini/gemini-skills)",
    "The `google-cloud-developer` plugin equips Antigravity with foundational skills, safety guardrails, and live documentation grounding for building on Google Cloud.": "google-cloud-developer 插件为 Antigravity 注入基础技能、安全防护卫士以及官方权威文档检索能力，助力在 Google Cloud 上高效开发。",
    "This plugin bundles curated Agent Skills, routing rules, and configuration for the **Developer Knowledge MCP server** into a single portable package.": "本插件将精选的智能体技能、路由规则以及 Developer Knowledge MCP 服务配置整合为一个开箱即用的完整扩展包。",
    "- **[gcloud](./skills/gcloud)**: Safety-critical validation, best practices, and execution guardrails for `gcloud` CLI commands. - **[google-cloud-recipe-auth](./skills/google-cloud-recipe-auth)**: Authentication workflows, credential selection, and service identity best practices. - **[google-cloud-recipe-onboarding](./skills/google-cloud-recipe-onboarding)**: First-project onboarding, account setup, and billing configuration. - **[finding-google-skills](./skills/finding-google-skills)**: Discovery and on-demand installation of specialized skills from the Google Agent Skills repo. - **[retrieving-developer-knowledge](./skills/retrieving-developer-knowledge)**: Grounded retrieval of official Google documentation.": "- gcloud: 针对 gcloud 命令行指令的安全校验、最佳实践和防错执行保护。 - google-cloud-recipe-auth: 身份认证工作流、凭据选择指南与服务账号最佳实践。 - google-cloud-recipe-onboarding: 新手首次创建项目指引、云账号设置与结算账单绑定。 - finding-google-skills: 按需自动发现并安装 Google 官方智能体技能库中的专用技能。 - retrieving-developer-knowledge: 精准检索 Google 官方最新权威技术文档。",
    "- **[google-cloud-discovery.md](./rules/google-cloud-discovery.md)**: Always-on routing map that guides the agent to discover and suggest deeper product-specific skills (such as `gke-*`, `agent-platform-*`, `google-cloud-waf-*`, and `<product>-basics`) when a task requires specialized domain knowledge beyond the foundational bundle.": "- google-cloud-discovery.md: 常驻路由规则：当任务超出基础包范围时，智能引导智能体发现并建议更专业的专属技能（如 gke-*、agent-platform-*、google-cloud-waf-* 等）。",
    "To see how this plugin works, consider a situation where you're bootstrapping a new project as part of working on a script. With the `google-cloud-developer` plugin installed, you can prompt your agent:": "要了解本插件如何运作，设想你在编写脚本时需要从零初始化一个新项目。安装 google-cloud-developer 插件后，你可以向智能体提问：",
    "> *I'm brand new to this platform, and I need to get an account and a first > project with billing set up. Then, I need my local machine authenticated so a > script that I'm writing can call the APIs as a service identity instead of as > me.*": "“我是这个云平台的新手，需要创建账号并配置好首个绑定了结算账单的项目。之后，我需要为本地电脑配置认证，以便我编写的脚本能以服务账号而非我个人身份来调用 API。”",
    "1. **Environment awareness**: The agent silently runs background checks against your live environment for prerequisites like CLI availability and potential existing projects or organizations.": "1. **环境感知**: 智能体会静默检查你当前的真实运行环境，确认 CLI 命令行工具是否可用，并探查可能已存在的云项目或组织架构。",
    "2. **Review**: The agent considers IAM best practices to avoid risks that might be assumed as part of the prompt, like accidental key leaks or git commits.": "2. **安全审查**: 智能体遵循 IAM 权限最佳实践，主动规避提示词中可能引入的安全风险（如密钥意外泄露或被误提交到 git）。",
    "3. **Interaction with guardrails**: The agent outlines a workflow roadmap and offers to act on those steps before modifying any resources.": "3. **带安全防护的交互**: 智能体会先梳理出清晰的操作路线图，在对任何云端资源进行修改前，先征得你的确认与授权。",
    "Equip your agent with direct access to Google's official developer documentation and knowledge base. Search documentation, retrieve full reference pages, and get grounded answers across Google's developer ecosystem.": "让你的智能体直连 Google 官方开发者文档与知识库。全面支持检索文档、调阅完整参考手册，并在整个 Google 开发者生态中获得准确权威的解答。",
    "The **Google Developer Knowledge** plugin connects your coding agent to the official [Google Developer Knowledge API][dk-docs] and Model Context Protocol (MCP) server. Instead of relying on model training cutoffs or unverified web search results, your agent can directly query authoritative documentation across:": "Google Developer Knowledge 插件将你的智能体直连至官方知识库 API 与 MCP 协议服务。不再受限于大模型训练知识截止日期或不准确的网页搜索，智能体可直接查询官方权威文档：",
    "- **Google Cloud & Apigee** (`cloud.google.com`, `docs.cloud.google.com`, `docs.apigee.com`) - **Google AI, Gemini & ML** (`ai.google.dev`, `adk.dev`, `genkit.dev`, `antigravity.google`, `geminicli.com`, `www.tensorflow.org`) - **Android** (`developer.android.com`) - **Firebase** (`firebase.google.com`) - **Flutter & Dart** (`docs.flutter.dev`, `dart.dev`) - **Chrome & Web** (`developer.chrome.com`, `web.dev`) - **Google Developers, Workspace & Home** (`developers.google.com`, `knowledge.workspace.google.com`, `developers.home.google.com`) - **Go, Google Maps Platform & Fuchsia** (`go.dev`, `mapsplatform.google.com`, `fuchsia.dev`)": "- Google Cloud 与 Apigee - Google AI、Gemini 与机器学习 - Android 移动开发 - Firebase 全栈开发 - Flutter 与 Dart 跨端开发 - Chrome 浏览器与现代 Web - Google 开发者、Workspace 与智能家居 - Go 语言、Google 地图平台与 Fuchsia",
    "Enable the API on your Google Cloud project using the [Google Cloud Console][dk-console] or the `gcloud` CLI:": "在 Google Cloud 控制台或通过 gcloud 命令行在你的云项目中开通该 API：",
    "Choose one of the following authentication methods:": "请选择以下任一身份认证方式：",
    "Ensure your account has the **Service Usage Consumer** (`roles/serviceusage.serviceUsageConsumer`) IAM role on `YOUR_PROJECT_ID`.": "请确保你的账号在 YOUR_PROJECT_ID 项目中拥有服务使用方角色（roles/serviceusage.serviceUsageConsumer）。",
    "Alternatively, create an API key in the [Google Cloud Console Credentials page][gcp-credentials] (restricted to the **Developer Knowledge API**) and export it in your environment for the skill's REST API fallback:": "或者，在 Google Cloud 控制台凭据页面创建 API 密钥（限定用于 Developer Knowledge API），并在系统环境中导出，作为技能在 REST API 回退时的凭据：",
    "To authenticate the remote MCP server directly with an API key instead of ADC, configure the `X-Goog-Api-Key` header in your MCP server configuration:": "若想直接使用 API 密钥而非 ADC 默认凭据认证远程 MCP 服务，请在 MCP 服务配置中添加 X-Goog-Api-Key 请求头：",
    "Connects to `https://developerknowledge.googleapis.com/mcp` and provides tools for documentation retrieval:": "连接至官方 MCP 服务地址并提供以下文档检索工具：",
    "- **`answer_query`**: Ask natural-language technical questions and receive synthesized answers grounded in official Google documentation with source citations. - **`search_documents`**: Search across official Google developer documentation for matching pages and snippets. - **`get_documents`**: Fetch the full Markdown content of one or more documentation pages by document name (accepts up to 20 document names in a single call).": "- answer_query: 用自然语言提问技术问题，获取基于官方技术文档并附带引用来源的权威综合解答。 - search_documents: 在 Google 官方技术文档中全盘检索匹配的页面与代码片段。 - get_documents: 按文档名称获取一个或多个页面的完整 Markdown 正文（单次最高支持 20 篇文档）。",
    "Provides structured workflows and domain filter guidance so the agent selects the best query strategy, scopes searches to the right Google product domains, verifies version-sensitive API details, and falls back cleanly when needed.": "提供结构化的查询策略与领域过滤指引，确保智能体精准框定搜索范围、核对版本敏感信息并在需要时平滑回退。",
    "- [Google Developer Knowledge Documentation][dk-docs] - [Developer Knowledge MCP Server Guide][dk-mcp]": "- Google Developer Knowledge 官方文档 - Developer Knowledge MCP 服务指南",
    "[dk-docs]: https://developers.google.com/knowledge [dk-mcp]: https://developers.google.com/knowledge/mcp [dk-console]: https://console.cloud.google.com/apis/library/developerknowledge.googleapis.com [gcp-credentials]: https://console.cloud.google.com/apis/credentials": "[dk-docs]: https://developers.google.com/knowledge [dk-mcp]: https://developers.google.com/knowledge/mcp [dk-console]: https://console.cloud.google.com/apis/library/developerknowledge.googleapis.com [gcp-credentials]: https://console.cloud.google.com/apis/credentials",
    "Read and write your Google Docs. Summarize any doc from its link, draft proposals and announcements in a new doc, and reply to and resolve open comments.": "在线阅读与编写 Google 办公文档。支持通过文档链接快速提炼总结要点、起草新文档，以及针对批注内容进行在线回复与协同解决。",
    "Find and organize your Google Drive. Search across your files, tidy up folders, share them with the right people, and download or export them as PDF, CSV, or Markdown.": "全景检索并智能整理 Google 云端硬盘。跨文件极速搜索、规范归类文件夹，安全共享并快速导出为 PDF、CSV 或 Markdown。",
    "Some skills, such as AlphaGenome and OpenAlex, require an API key to function. Others, such as ClinVar, benefit from an API key to unlock higher rate limits but are still functional without one. The agent should prompt you to obtain the API key and guide you through writing in the correct location. However, if you would rather do this yourself, you can run a command like this in your terminal: `echo \"ALPHAGENOME_API_KEY=your_actual_api_key\" >> ~/.env`": "部分技能（如 AlphaGenome 和 OpenAlex）需要配置 API 密钥才能工作；其他技能（如 ClinVar）虽无需密钥即可运行，但配置密钥能解锁更高的访问频次。智能体会主动指引你获取密钥并填入对应位置。如果你想手动配置，也可以直接在终端中运行配置命令：echo \"ALPHAGENOME_API_KEY=your_actual_api_key\" >> ~/.env",
    "| Skill | Description | | :--- | :--- | | `gemini-api-dev` | Build applications with the [Interactions API](https://aistudio.google.com/docs/interactions). Covers text generation, stateful multi-turn chat, streaming, function calling, structured output, image generation, speech generation (TTS), Voice Design, Voice Replication, managed agents, Deep Research, and migrations from `generateContent`. | | `gemini-live-api-dev` | Build low-latency, bidirectional voice and video applications over WebSockets with the [Gemini Live API](https://aistudio.google.com/docs/live). Covers real-time audio/video streaming, background reasoning (extended thinking), asynchronous non-blocking tool calls, real-time transcription, live speech translation, and session management. | | `gemini-omni-flash-api` | Generate and edit videos with Gemini Omni Flash using the Interactions API, including text-to-video, first-and-last-frame transitions, reference-guided generation, and video extensions. |": "包含技能列表：gemini-api-dev、gemini-live-api-dev、gemini-omni-flash-api",
    "- **`gemini-api-docs`** (`https://gemini-api-docs-mcp.dev`): Provides `gemini_search_docs` and `gemini_get_doc` so your agent can search and read official Gemini API documentation directly without manual URL fetching.": "gemini-api-docs (https://gemini-api-docs-mcp.dev): 提供官方文档检索工具，让智能体可以直接查阅 Gemini API 权威文档，无需手动翻网页。",
    "- *\"Build a stateful multi-turn chat script using the Interactions API and the latest models.\"* - *\"Create a real-time voice agent using the Gemini Live API and non-blocking function calling.\"* - *\"Generate multi-speaker dialogue audio using the latest Gemini TTS models and `speech_metadata` annotations.\"* - *\"Migrate `src/` from `client.models.generate_content` to `client.interactions.create`.\"*": "示例提示词模版：构建带状态多轮对话、创建实时语音智能体、生成多人语音对话、从旧版接口迁移重构。",
    "- **[Developer Knowledge MCP server](https://developers.google.com/knowledge/mcp)**: Provides AI agents with up-to-date grounding in official Google developer documentation over streamable HTTP.": "- Developer Knowledge MCP 协议服务: 通过流式 HTTP 协议为 AI 智能体提供最新的 Google 官方技术文档检索能力。",
    "Using the Google Developer Knowledge API and MCP server requires a Google Cloud project with the **Developer Knowledge API** (`developerknowledge.googleapis.com`) enabled. You can authenticate using either **Application Default Credentials (ADC)** or an **API key**.": "使用本知识库需在 Google Cloud 项目中开通 Developer Knowledge API (developerknowledge.googleapis.com)。你可以选择通过本地默认凭据（ADC）或 API 密钥进行认证。",
    "The bundled `google-developer-knowledge` MCP server configuration uses local Google Cloud Application Default Credentials (`google_credentials`) automatically:": "内置的 google-developer-knowledge MCP 服务配置会自动使用本地 Google Cloud 默认应用凭据 (google_credentials)：",
    "- *\"Look up the exact `gcloud` CLI command and IAM roles needed to deploy a Cloud Run service with Secret Manager.\"* - *\"Search official Google documentation for how to implement structured outputs with the Gemini API.\"* - *\"Compare Cloud Run, GKE Autopilot, and App Engine based on official Google Cloud architecture guides.\"* - *\"What are the latest Compose navigation best practices according to official Android developer docs?\"*": "示例提示词模版：查询 gcloud 部署 Cloud Run 命令、检索结构化输出实现方案、对比架构选型、查阅 Compose 最佳实践。",
    "Run your Google Calendar. Find a time that works for everyone, send invites, block focus time, and get briefed on your day with any conflicts flagged.": "全方位掌控你的 Google 日历。一键找到大家都有空的开会时间、发送邀请函、预留专注工作时间，并在每天开始前为你梳理日程与冲突提醒。",
    "Read, write, and format your Google Sheets. Fill in formulas, sort and clean columns, import CSVs, build charts and pivot tables, and export the result.": "自由读取、写入与排版你的 Google 表格。自动填充公式、清洗与排序数据列、导入 CSV、生成精美图表和数据透视表，并导出计算结果。",
    "Build and polish your Google Slides. Turn notes into a deck, add slides, images, and speaker notes, and export the result to PDF or PowerPoint.": "打造并润色你的 Google 幻灯片演示文稿。将散乱的随记直接转化成 PPT 幻灯片，自动添加页面、配图与演讲者备注，并支持导出为 PDF 或 PowerPoint。",
    "The official plugin for Dart and Flutter maintained by the Flutter team.": "由 Flutter 官方团队亲自维护的 Dart 与 Flutter 开发插件。",
    "This plugin is designed to extend AI agent capabilities for Flutter development. It bundles together skills, MCP server configuration, and rules to provide tailored workflows and instructions for to provide tailored instructions to agents for common Dart and Flutter development workflows. By giving the agent domain expertise, you drastically reduce mistakes and ensure agents reliably complete tasks following best practices.": "本插件专为拓展 AI 智能体在 Flutter 开发中的专业能力而设计。它整合了专业技能、MCP 服务配置与开发规则，为常见的 Dart 与 Flutter 工作流提供量身定制的专家指导。通过赋予智能体垂直领域的专业知识，大幅减少代码低级错误，确保智能体严格遵循最佳实践交付代码。",
    "Available Skills": "包含技能清单",
    "Data Agent Kit is a **free** plugin that connects your coding agent to 15+ Google Data Cloud services, including BigQuery, Cloud Storage, Spanner, AlloyDB, Managed Service for Apache Spark, and Knowledge Catalog.": "Data Agent Kit 是一款免费扩展插件，能让你的智能体直连 15+ 项 Google 数据云服务，包括 BigQuery、Cloud Storage、Spanner、AlloyDB、Apache Spark 托管服务以及 Knowledge Catalog。",
    "Spend your time on insights, not boilerplate. Describe a data task in plain language, and watch your agent handle the heavy lifting for you: writing SQL queries, building notebooks, generating pipeline code, setting up ML workflows, and more.": "把时间花在核心业务洞察上，告别繁琐样板代码。用通俗大白话描述数据任务，智能体就能为你搞定重活累活：编写 SQL 查询、构建分析笔记本、生成数据管道代码、搭建机器学习工作流等。",
    "Provide any prompt to your agent and it will walk you through configuring Data Agent Kit.": "向智能体发送任意数据相关提示词，它都会主动引导你完成 Data Agent Kit 的初始化配置。",
    "Restart your agent when prompted to complete the setup.": "收到提示后重启智能体即可完成全部配置。",
    "If you see `could not find default credentials` or other auth errors, ensure you are logged into gcloud.": "如果遇到找不到默认凭据（could not find default credentials）或其他认证报错，请确认已在本地登录 gcloud。",
    "Exit your agent, run `gcloud auth login` followed by `gcloud auth application-default login`, then restart your agent.": "退出智能体，依次运行 gcloud auth login 和 gcloud auth application-default login，然后重启智能体即可。",
    "**Android CLI** is the official command-line interface that standardizes core Android development competencies for agent-first workflows. It gives coding agents and developers an entry point to the official tools, skills, and documentation needed to build for Android efficiently.": "Android CLI 是官方推出的命令行开发工具链，专为智能体优先的高效工作流而打造。它为智能体和开发者提供了统一的官方工具、技能和文档入口，助你极速进行 Android 原生开发。",
    "Whether you are scaffolding a new app, launching virtual devices, running fast incremental builds, inspecting live device layouts, or evaluating user journeys, the Android CLI streamlines development directly from your workspace.": "无论你是要初始化新建应用、启动安卓虚拟机、执行快速增量编译、实时检查真机 UI 布局树，还是运行用户旅程自动化测试，Android CLI 都能直接在工作区中让开发流程顺畅无阻。",
    "Once enabled, try asking your agent:": "启用插件后，你可以向智能体提问：",
    "If the `android` tool is not already in your `PATH`, install it using the platform-specific installer:": "如果 android 命令行工具尚未加入系统环境变量 PATH，请使用对应操作系统的安装脚本进行安装：",
    "[Modern Web Guidance](https://developer.chrome.com/docs/modern-web-guidance) is a set of skills that embed web platform expertise, best practices, and browser compatibility data directly into your coding agents. It helps to steer your coding agents away from legacy patterns, and instead toward solutions that harness the power and capabilities of the modern web platform.": "Modern Web Guidance 是一套将现代 Web 前端专业经验、最佳实践和浏览器兼容性数据深度融入智能体的技能体系。它能纠正智能体使用过时写法的毛病，引导其采用现代 Web 平台原生的高效能力。",
    "*Supported by the Google Chrome team, the Microsoft Edge team, and the web development community.*": "*由 Google Chrome 团队、Microsoft Edge 团队以及 Web 开发者开源社区共同支持维护。*",
    "Coding agents often default to older patterns because LLM training data contains vast amounts of legacy code. This often leads to solutions that use outdated APIs, unnecessary external dependencies, or patterns that don't take advantage of modern web standards.": "AI 智能体常常倾向于输出过时的老旧代码，这是因为大模型训练集中充斥着海量的陈旧实现。这往往导致生成的代码使用废弃 API、引入不必要的第三方包，或者完全忽视现代 Web 平台现成的原生标准。",
    "**Modern Web Guidance bridges this gap.** Our skill's CLI returns targeted, expert-curated guidelines directly into your agent's context window, ensuring the code it generates adheres to the latest web standards and best practices.": "Modern Web Guidance 彻底填补了这一鸿沟。它能将专家精心梳理的标准规范直接注入智能体的上下文窗口中，确保生成的代码始终严谨遵循最新的 Web 标准与前沿最佳实践。",
    ", and then proceed to respond to your scientific query / task. We recommend restarting Antigravity after this first time installation.": "，安装完毕后即可正常处理科研任务。首次安装完成后建议重启一次客户端。",
    "’ file for more information. You are responsible for ensuring that your use of individual Skill files complies with any such applicable licenses/ terms of use.": "’ 文件。你有责任确保在使用各技能文件时遵守其对应的许可与使用条款。",
    "’ certain third party data sources referenced within individual Skill files have their own applicable licenses and/or terms of use. See the ‘": "’ 中所述，各独立技能文件中引用的部分第三方数据源拥有其自有的独立许可协议或使用条款。详情请参阅 ‘",
    "As set out in the attached file ‘": "正如附件 ‘",
    "Equip your agent with current SDK patterns, model identifiers, and live documentation lookup for building applications with the": "为你的智能体配置最新的 SDK 开发范式、模型标识符及实时权威文档检索能力，以构建基于 ",
    "so your agent can search and read official Gemini API documentation directly without manual URL fetching.": "，让智能体可以直接查阅 Gemini API 权威文档，无需手动翻网页。",
    "1. **API key**: Set the": "1. **API 密钥**: 请在系统环境变量中配置 ",
    "environment variable with a key from": " 环境变量，密钥可前往 ",
    ". 2. **SDK installation**: - **Python**:": "。 2. **SDK 依赖安装**: - **Python 环境**:",
    "- **JavaScript / TypeScript**:": "- **JavaScript / TypeScript 环境**:",
    "annotations.\"* - *\"Migrate": "注解。” - “把 ",
    "Gemini API Documentation in Google AI Studio": "Google AI Studio 中的 Gemini API 官方文档",
    "Interactions API Guide": "Interactions API 开发者指南",
    "GitHub Repository (`google-gemini/gemini-skills`)": "GitHub 开源仓库 (google-gemini/gemini-skills)",
    "plugin equips Antigravity with foundational skills, safety guardrails, and live documentation grounding for building on Google Cloud.": " 插件为 Antigravity 注入基础技能、安全防护卫士以及官方权威文档检索能力，助力在 Google Cloud 上高效开发。",
    "**: Safety-critical validation, best practices, and execution guardrails for": "**: 针对 gcloud 命令行指令的安全校验、最佳实践和防错执行保护：",
    "CLI commands. - **": " 命令行指令。 - **",
    "**: Authentication workflows, credential selection, and service identity best practices. - **": "**: 身份认证工作流、凭据选择指南与服务账号最佳实践。 - **",
    "**: First-project onboarding, account setup, and billing configuration. - **": "**: 新手首次创建项目指引、云账号设置与结算账单绑定。 - **",
    "**: Discovery and on-demand installation of specialized skills from the Google Agent Skills repo. - **": "**: 按需自动发现并安装 Google 官方智能体技能库中的专用技能。 - **",
    "**: Grounded retrieval of official Google documentation.": "**: 精准检索 Google 官方最新权威技术文档。",
    "**: Provides AI agents with up-to-date grounding in official Google developer documentation over streamable HTTP.": "**: 通过流式 HTTP 协议为 AI 智能体提供最新的 Google 官方技术文档检索能力。",
    ") when a task requires specialized domain knowledge beyond the foundational bundle.": "）当任务超出基础包范围时，智能引导智能体发现并建议更专业的专属技能。",
    "plugin installed, you can prompt your agent:": " 插件后，你可以向智能体提问：",
    "Using the Google Developer Knowledge API and MCP server requires a Google Cloud project with the **Developer Knowledge API** (": "使用本知识库需在 Google Cloud 项目中开通 Developer Knowledge API (",
    ") automatically:": ") 凭据自动认证：",
    "header in your MCP server configuration:": " 请求头：",
    "Google Developer Knowledge Documentation": "Google Developer Knowledge 官方文档",
    "Developer Knowledge MCP Server Guide": "Developer Knowledge MCP 服务指南",
    "Skill Licences and Terms of Use": "技能许可证与使用条款",
    ": Set the": "：请配置",
    ": Set the ": "：请配置 ",
    "Set the": "请配置",
    "): Provides": ")：提供",
    "): Provides ": ")：提供 ",
    "firestore-rules-author": "Cloud Firestore 安全规则（firestore.rules）专属编写智能体。当任务涉及创建、编写或修改 Firestore 安全规则时，智能体会委托该专属子智能体来完成规则设计与加固，确保数据访问严谨安全。",
    "MANDATORY specialist subagent for Cloud Firestore Security Rules (firestore.rules). Whenever your task requires creating, authoring, or modifying Firestore Security Rules (firestore.rules), you MUST delegate rules authoring to this subagent rather than writing firestore.rules directly in the main agent.": "Cloud Firestore 安全规则（firestore.rules）专属编写智能体。当任务涉及创建、编写或修改 Firestore 安全规则时，智能体会委托该专属子智能体来完成规则设计与加固，确保数据访问严谨安全。",
    "Routing map for the Google Cloud skill catalog.": "Google Cloud 官方技能目录常驻路由图。当任务需要深入特定云产品时，引导智能体自动匹配并建议对应的专属云技能。",
    "google-cloud-discovery.md": "Google Cloud 技能目录路由规则",
    "Audits Flutter code for accessibility (a11y). Invoke this agent when you need to review an application, pull request, or specific widget for accessibility issues and WCAG compliance.": "用于审查 Flutter 代码的无障碍访问（a11y）合规性。当需要对应用、PR 或特定组件进行无障碍体验排查及 WCAG 规范审查时调用此智能体。",
    "Proactively connect to running Dart/Flutter apps and trigger hot reload or hot restart upon editing .dart files under lib/.": "主动连接正在运行的 Dart/Flutter 应用，在编辑 lib/ 目录下的 .dart 代码文件时自动触发热重载或热重启。",
    "Science Visualization Priority Rules": "科学可视化优先级规则",
    "For any science visualization task, prefer the interactive sidecar viewers (e.g. Biomolecular Structure Viewer) over static image generation, Generative UI, or text-based representations. The sidecars provide an interactive experience that the user can explore directly.": "对于任何科学可视化任务，优先使用交互式侧边栏查看器（例如生物分子结构查看器），而不是静态图像生成、Generative UI 或纯文本展示。侧边栏能提供用户可直接探索的交互式体验。",

    // --- Onboarding / 欢迎页（2.32.1 新增） ---
    "One last thing before getting started...": "开始前的最后几件事…",
    "A few things to know, and a couple settings to review.": "几件需要了解的事，以及几项需要确认的设置。",
    "Optimized for you": "为你优化",
    "Customize your experience across the agent, plugins, and product from the settings and marketplace. We won’t show you ads or let advertisers influence what Antigravity says.": "在设置和市场里，自定义你在智能体、插件和产品上的体验。我们不会向你展示广告，也不会让广告主影响 Antigravity 的回答。",
    "Built to help, not hurt": "为帮助而生，而非造成伤害",
    "Automated safeguards help to protect your conversations from insecure or unsafe content. That being said, users should be aware of potential agentic risks, including data exfiltration.": "自动化防护机制会保护你的对话，使其免受不安全内容的侵扰。话虽如此，用户仍应留意潜在的智能体风险，包括数据外泄。",
    "You are in control": "掌控权在你手里",
    "Antigravity’s agents are powerful and will help you get a lot done better and faster than before, but still make sure to verify the actions taken by the agent.": "Antigravity 的智能体很强大，能帮你比以往更快更好地完成大量工作，但仍请务必核实智能体执行的每一个动作。",
    "Help us improve Antigravity.": "帮助我们改进 Antigravity。",
    "Allow Google to collect and use your Interactions data, subject to the Google Antigravity Terms of Service and Google Privacy Policy. You can control this from your settings at any point.": "允许 Google 收集并使用你的交互数据，须遵守《Google Antigravity 服务条款》和《Google 隐私权政策》。你随时可以在设置中更改此项。",
    "Stay up to date.": "保持关注更新。",
    "Sign up for newsletters, tips and tricks, and other notifications about Antigravity.": "订阅简报、技巧提示，以及关于 Antigravity 的其他通知。",
    "Continue": "继续",

    // --- 2.34.0 设置页新增 ---
    "Input Box": "输入框",
    "Interface Layout": "界面布局",
    "Knowledge Work": "知识工作",
    "Software Engineering": "软件工程",
    "Change": "更改",
    "Side Question Selection": "侧边提问",
    "Press Enter to send, Shift+Enter for a new line.": "按 Enter 发送，Shift+Enter 换行。",
    "Executor Model": "执行模型",
    "Orchestrator Model": "编排模型",
    "Orchestrator Settings": "编排设置",
    "Press Ctrl+Enter to send, Enter for a new line.": "按 Ctrl+Enter 发送，Enter 换行。",
    "The voice used in Voice mode. Powered by Gemini Live.": "语音模式使用的音色，由 Gemini Live 提供支持。",
    "Choose which key sends a message in the chat composer.": "选择在聊天输入框中用哪个键发送消息。",
    "Simplified interface for research, writing, and everyday tasks.": "面向调研、写作与日常事务的简洁界面。",
    "Full interface for coding, developer tools, and managing agents.": "面向编码、开发者工具与智能体管理的完整界面。",
    "Remote Agents Data": "远程智能体数据",
    "Delete All Remote Agents Data": "删除全部远程智能体数据",
    "Permanently delete your remote conversations, projects, scheduled tasks, connected plugins and settings. Data in the desktop app and your Google account are not affected.": "永久删除你的远程会话、项目、定时任务、已连接插件与设置。桌面应用和 Google 账号中的数据不受影响。",
    "Delete All Data": "删除全部数据",
    "Configure what the agent can do in local and remote conversations.": "配置智能体在本地与远程会话中能做什么。",
    "This computer": "本机",
    "Remote": "远程",
    "Controls permissions for remote conversations.": "控制远程会话的权限。",
    "Advanced": "高级",
    "How loud Antigravity's voice is.": "Antigravity 语音的音量大小。",
    "Code Preview": "代码预览",
    "Chat Layout": "聊天布局",
    "Accessibility": "无障碍",
    "Screen Reader Mode": "屏幕阅读器模式",
    "Optimize the interface and terminal output for screen readers.": "为屏幕阅读器优化界面与终端输出。",
    "Choose the models Orchestrator uses. A larger, smarter orchestrator model with a faster, cheaper executor gives high quality for fewer tokens.": "选择编排模型所调用的模型。更大、更聪明的编排模型搭配更快、更省的执行模型，能用更少的 token 获得更高质量。",
    "Plans the work, makes design decisions, and reviews the result. Pick a top-tier model. You can also pick one per conversation from the Orchestrator row in the model menu.": "负责规划工作、做设计决策并审阅结果。建议选顶级模型。你也可以在模型菜单的「编排」一行中，为每个会话单独指定。",
    "Carries out the plan: searches, edits, builds, and tests. Pick a faster, cheaper model.": "负责执行计划：搜索、编辑、构建与测试。建议选更快、更省的模型。",
    "Configure built-in browser, link opening, and browser subagent preferences.": "配置内置浏览器、链接打开方式与浏览器子代理的偏好。",
    "Configure allowed and denied URLs for the browser subagent. It runs in the built-in browser, so no separate browser install is needed.": "配置浏览器子代理允许与禁止访问的网址。它运行在内置浏览器中，无需另外安装浏览器。",
    "Browser Actuation Permissions": "浏览器操作权限",
    "Execute URLs": "可执行网址",
    "Allow/deny agent browser actuation access to specific URLs.": "允许或禁止智能体对特定网址执行浏览器操作。",
    "Download files": "下载文件",
    "Allow/deny agent browser file downloads from specific sites.": "允许或禁止智能体从特定站点下载文件。",
    "See Activity": "查看明细",
    "Get More AI Credits": "获取更多 AI 点数"
};

// 全量通用的提示词映射表
var ALL_PROMPTS_MAP = {
    "Create a PySpark notebook to train a distributed Random Forest model on the BigQuery table my_transactions": "帮我在 BigQuery 的 my_transactions 表上创建一个 PySpark 脚本，训练一个分布式随机森林模型",
    "Find datasets about customer orders in Knowledge Catalog and show their lineage": "在知识目录里帮我查找所有客户订单的数据集，并展示数据流向血缘图",
    "My last Dataflow job failed. Find the root cause in the logs and propose a fix": "我刚才跑的 Dataflow 任务报错失败了，请在日志里查出原因并告诉我怎么修复",
    "Book 30 minutes with Priya and Sam next week": "帮我下周约一个和 Priya、Sam 的 30 分钟会议",
    "What's on my calendar today? Flag any conflicts": "看看我今天日程都有什么安排，如果有时间冲突请标出来",
    "Block focus time before Friday's launch review": "在周五的产品发布会之前，帮我锁下一段免打扰的专注工作时间",
    "Summarize this design doc and list the open questions": "提炼这份设计文档的核心内容，并列出目前悬而未决的问题",
    "Draft a launch announcement in a new doc from my notes": "根据我的备忘草稿，在新文档里起草一份产品上线发布公告",
    "Reply to the open comments on my doc and resolve them": "帮我回复文档里的所有未决批注，并把它们标记为已解决",
    "Find last quarter's budget and share it with Alex": "帮我找到上个季度的预算表格，并把它共享给 Alex",
    "Move this week's design exports into the Launch folder": "把本周导出的所有设计文件归档移动到 Launch 文件夹中",
    "Download the Q3 report as a PDF": "把第三季度报告导出并下载成 PDF 格式",
    "Find the trends and outliers in this sales sheet": "分析这份销售数据表，帮我找出整体发展趋势和明显的异常数据",
    "Build a monthly budget tracker with formulas and a chart": "帮我建一个带自动计算公式和图表的月度预算记账表",
    "Import this CSV and turn it into a pivot table by region": "导入这个 CSV 数据文件，并按照地区维度自动生成数据透视表",
    "Turn my project notes into a 10-slide pitch deck": "把我的项目大纲整理成一份 10 页的精美商业路演 PPT",
    "Add a summary slide and speaker notes to my review deck": "在我的评审 PPT 里加一页总结概括，并为每一页补上演讲者备忘词",
    "Export the final deck as a PDF": "将做好的最终定稿 PPT 导出为 PDF 格式",
    "Create a new Android project called MyFirstApp using the empty-activity template": "用 empty-activity 模板帮我新建一个名为 MyFirstApp 的安卓工程",
    "Run my app on a Samsung Galaxy Ultra device.": "把写好的 App 编译安装并运行在三星手机上",
    "Test my app and make sure that it's ready to publish to Google Play.": "帮我对 App 进行全方位自动化测试，确保达到 Google Play 商店的上架标准",
    "Set up Firebase in my app and connect it to a Firebase project": "在我的应用里初始化配置 Firebase，并连上对应的云端项目",
    "Add Firebase Authentication with Google sign-in to my app": "给我的应用集成 Firebase 用户系统，并加上 Google 账号一键登录功能",
    "Write and audit Firestore security rules for my data model": "针对我的业务数据结构，编写并体检审计 Firestore 数据库的安全访问规则",
    "Add a Gemini-powered feature to my app with Firebase AI Logic": "借助 Firebase AI Logic 为我的应用接入 Gemini 驱动的 AI 智能特性",
    "Deploy my web app with Firebase App Hosting": "使用 Firebase App Hosting 把我的网页应用一键发布部署上线",
    "Look up the exact gcloud CLI command and IAM roles needed to deploy a Cloud Run service with Secret Manager": "帮我查一下通过 Secret Manager 部署 Cloud Run 服务所需的准确 gcloud 命令和对应权限角色",
    "Look up the exact `gcloud` CLI command and IAM roles needed to deploy a Cloud Run service with Secret Manager.": "帮我查一下通过 Secret Manager 部署 Cloud Run 服务所需的准确 gcloud 命令和对应权限角色。",
    "Search official Google documentation for how to implement structured outputs with the Gemini API": "检索 Google 官方文档，看看用 Gemini API 做结构化输出的标准写法是什么",
    "Search official Google documentation for how to implement structured outputs with the Gemini API.": "检索 Google 官方文档，看看用 Gemini API 做结构化输出的标准写法是什么。",
    "Compare Cloud Run, GKE Autopilot, and App Engine based on official Google Cloud architecture guides": "根据官方架构手册，详细对比一下 Cloud Run、GKE Autopilot 和 App Engine 的优劣与选型建议",
    "Compare Cloud Run, GKE Autopilot, and App Engine based on official Google Cloud architecture guides.": "根据官方架构手册，详细对比一下 Cloud Run、GKE Autopilot 和 App Engine 的优劣与选型建议。",
    "What are the latest Compose navigation best practices according to official Android developer docs?": "查阅官方 Android 文档，目前 Jetpack Compose 导航的最佳实践是什么？",
    "Help me set up a new Google Cloud project, link billing, and configure local authentication.": "带我新建一个 Google Cloud 项目、绑定好结算账单，并配好电脑本地的身份凭据",
    "Configure Application Default Credentials (ADC) and IAM permissions for my local development environment.": "为我本地开发环境配好 ADC 认证凭据和必要的 IAM 访问权限",
    "Search official Google Cloud documentation using Developer Knowledge and validate my gcloud CLI commands.": "使用知识库查阅官方权威文档，并帮我审查要跑的 gcloud 命令行指令是否合规安全",
    "Build a stateful multi-turn chat script using the Interactions API and the latest models": "使用最新的模型和 Interactions API 写一个带多轮记忆的聊天脚本",
    "Build a stateful multi-turn chat script using the Interactions API and the latest models.": "使用最新的模型和 Interactions API 写一个带多轮记忆的聊天脚本。",
    "Create a real-time voice agent using the Gemini Live API and non-blocking function calling": "使用 Gemini Live API 和异步非阻塞工具调用，做一个低延迟的实时语音对话助手",
    "Create a real-time voice agent using the Gemini Live API and non-blocking function calling.": "使用 Gemini Live API 和异步非阻塞工具调用，做一个低延迟的实时语音对话助手。",
    "Generate multi-speaker dialogue audio using the latest Gemini TTS models and speech_metadata annotations.": "使用最新的 Gemini TTS 语音模型，根据剧本角色生成多人对话音频。",
    "Migrate my project from client.models.generate_content to the Interactions API": "把我的项目从老版 generate_content 迁移重构到新的 Interactions API",
    "Migrate src/ from client.models.generate_content to client.interactions.create.": "把 src 目录下的代码从旧版 client.models.generate_content 迁移至 client.interactions.create。",
    "Audit this project for modern web best practices and modernization opportunities": "帮我体检这个前端项目，看看哪些地方可以按照现代 Web 标准进行重构优化",
    "What is the recommended modern way to implement responsive dialogs and popovers?": "在当今现代 Web 标准下，实现响应式弹窗和气泡浮层的最佳推荐方案是什么？",
    "Build a Chrome Extension with a side panel using Manifest V3 best practices": "遵循 Manifest V3 最新规范，帮我做一个带侧边栏面板的 Chrome 浏览器扩展",
    "Build a responsive Flutter layout that adapts across mobile, tablet, and desktop form factors": "用 Flutter 写一套能自适应手机、平板和电脑屏幕的响应式界面布局",
    "Write a widget test using WidgetTester to verify UI rendering and user interactions": "使用 WidgetTester 编写组件测试，验证界面渲染和点击交互是否正常",
    "Audit my app for accessibility": "对我的应用进行无障碍辅助功能体检，确保残障人士也能顺畅使用",
    "Diagnose and fix layout overflows or constraint issues in this Flutter widget": "帮我排查并解决这个 Flutter 组件里的界面溢出或尺寸约束报错"
};

// 全量 148 技能大白话说明映射表 (保留英文名字，大白话功能梗概)
var ALL_148_SKILLS_PLAIN = {
    "a11y-debugging": "无障碍（A11y）辅助功能体检。帮你检查网页语义化标签、读屏软件适配、键盘焦点导航、高对比度和按钮点击区域，确保网站符合无障碍开发规范。",
    "chrome-devtools": "使用 Chrome 开发者工具进行自动化与深度调试。直接帮你抓取页面日志、分析网络请求、排查 DOM 和 CSS 样式，还能在浏览器里模拟操作。",
    "debug-optimize-lcp": "最大内容绘制（LCP）加载性能专项调优。精准找出网页首屏大图、核心文案加载缓慢的原因，教你如何压缩资源和优化关键渲染路径。",
    "memory-leak-debugging": "JavaScript/Node.js 内存泄漏排查。帮你分析堆内存快照（Heap Snapshot），找出未释放的闭包、事件监听和游离 DOM，防止页面崩溃卡顿。",
    "troubleshooting": "Chrome 开发者工具连接故障排查。当浏览器插件连不上、标签页打不开或目标页面报错时，帮你定位底层连接原因。",
    "gdrive": "Google 云端硬盘管理工具。直接帮你搜索网盘里的文件、上传本地资料、下载网盘文档、生成分享链接以及管理权限。",
    "gdocs": "Google 文档智能助手。在线阅读、撰写、排版和批注 Google Docs，支持一键把 Markdown 导入文档或导出为常用格式。",
    "gemini-api-dev": "调用官方 Gemini 模型的全能开发助手。无论是写文本、多轮对话、流式输出、调用外部函数、返回 JSON 结构化数据，还是生成图片、语音合成以及从旧版 SDK 迁移代码，全都能搞定。",
    "gemini-live-api-dev": "实时双向语音视频交互开发。基于 WebSocket 与 Gemini Live 接口，专门用来做低延迟的语音对话、实时画面解析、即时同声传译和语音智能体。",
    "gemini-omni-flash-api": "用 Gemini Omni Flash 模型生成和精修视频。支持文本生成视频、首尾关键帧过渡平滑补全、以图生视频以及对现有视频画面进行延伸扩展。",
    "finding-google-skills": "Google 云平台技能智能路由。当你在开发中需要用到 Google Cloud、Firebase 或 Gemini 时，自动按需检索并加载最匹配的官方技能。",
    "gcloud": "Google Cloud CLI（gcloud 命令）安全执行卫士。在执行云端命令前自动做安全校验、参数防错和输出精简，防止误删或误操作云上资源。",
    "google-cloud-recipe-auth": "Google 云权限与认证专家。帮你搞定 IAM 权限分配、服务账号密钥配置、本地开发默认凭据（ADC）和安全登录流程。",
    "google-cloud-recipe-onboarding": "Google Cloud 新人起步向导。带你一步步创建首个云项目、配置结算账户、开通所需 API 并成功部署第一批云端服务。",
    "retrieving-developer-knowledge": "Google 官方全平台开发者文档检索。直接查询 Google Cloud、Gemini、Android、Firebase、Flutter 等官方最新权威技术文档和代码范例。",
    "agy-customizations": "Antigravity 定制与扩展全能指南。详细说明技能（Skills）、规则（Rules）、插件（Plugins）、钩子（Hooks）和 MCP 服务的加载优先级与制作方法。",
    "antigravity-guide": "Antigravity 平台总览与操作速查。涵盖 CLI 终端工具、IDE 界面、Python SDK、快捷键和快捷斜杠命令的完整使用说明。",
    "automation": "自动化后台任务定制向导。一步步带你创建定时执行的后台自动化脚本（例如每天早晨汇总邮件、每周一定时整理待办事项）。",
    "generative_ui": "生成式富交互组件渲染。教你在对话中内嵌精美的交互式图表、可视化仪表盘、操作控件或分步引导卡片。",
    "migrate-workflows": "老旧工作流一键迁移工具。自动扫描历史工作流并升级成现代的 Skill 技能规范，安全归档老旧脚本。",
    "permissioned-github": "GitHub 权限合规交互指导。在智能体操作 GitHub 遇到权限受限或报错时，指导你如何安全向用户申请授权并完成操作。",
    "plugin": "插件管理与打包制作专家。指导你如何安装、启用、卸载插件，或者把自制的技能、规则与 MCP 服务一键打包成独立插件。",
    "ui-plugin-navigation": "侧边栏 UI 插件快速导航。在任务需要时自动在聊天窗口显示快捷按钮，点击即可一键呼出对应插件的专属侧边面板。",
    "extension-to-functions-codebase": "将已安装的 Firebase Extension 扩展转换为独立的 Cloud Functions 代码库或 npm 包，完成 V1 到 V2 触发器升级。",
    "firebase-ai-logic-basics": "在 Web 应用中接入 Firebase AI Logic（Gemini 模型），包含环境配置、多模态调用和结构化输出。",
    "firebase-app-hosting-basics": "使用 Firebase App Hosting 部署全栈 SSR 应用（Next.js、Angular），配置 CI/CD 与环境变量。",
    "firebase-auth-basics": "Firebase 用户认证配置。搞定用户注册登录、第三方账号绑定以及安全访问规则。",
    "firebase-basics": "Firebase 基础命令行入门。指导安装 CLI、登录账号、创建并切换云项目、下载项目配置文件。",
    "firebase-crashlytics": "Firebase Crashlytics 崩溃监控上报。指导移动端和 Web 接入 SDK、采集异常日志并分析崩溃堆栈。",
    "firebase-data-connect": "使用 PostgreSQL 构建安全高效的 Firebase SQL Connect 关系型数据库后端与 GraphQL 接口。",
    "firebase-firestore": "Cloud Firestore 数据库全套指南。包含数据建模、索引设计、安全规则与多端 SDK（Web/移动端）集成。",
    "firebase-hosting-basics": "使用传统 Firebase Hosting 部署静态网站、单页应用（SPA）与微服务，配置自定义域名与重定向。",
    "firebase-remote-config-basics": "Firebase 远程配置管理。在线动态修改应用配置、下发功能开关（Feature Flags）与灰度测试。",
    "firebase-security-rules-auditor": "Firebase 安全规则漏洞审查。自动排查越权、越级访问、未校验所有权等安全隐患。",
    "firestore-rules-creation": "编写与重构生产级 Cloud Firestore 安全规则，保护数据库免受恶意读写。",
    "xcode-project-setup": "安全修改 iOS Xcode 项目文件（.pbxproj），配置 Swift Package 依赖包和库链接。",
    "google-antigravity-sdk": "Google Antigravity 官方 Python SDK 专属开发指南。指导你使用官方 SDK 设计、搭建、调试和编排自主智能体（AI Agent）及多智能体协作系统。",
    "alphafold-database-fetch-and-analyze": "查询并分析 AlphaFold 蛋白质预测结构，获取 pLDDT 置信度评分与结构域划分。",
    "alphagenome-atlas-website-links": "生成 AlphaGenome Atlas 网站的单突变探查直达链接与基因位点可视化视图。",
    "alphagenome-single-variant-analysis": "使用 AlphaGenome 分析基因突变对基因表达、染色质可及性及转录因子的生物学影响。",
    "alphagenome-variant-impact-score": "计算并评估基因突变的功能影响打分（AVI 评分），快速注释 VCF 突变集合。",
    "biomolecular-structure-viewer": "基于 Mol* 的交互式 3D 生物大分子结构查看器，在线展示蛋白质与核酸的立体模型与关键残基。",
    "chembl-database": "查询 ChEMBL 生物活性分子数据库，检索药物靶点、IC50/Ki 活性数据与化合物分子式。",
    "clinical-trials-database": "查询全球临床试验数据库（ClinicalTrials.gov），检索在研药物、招募状态与入排标准。",
    "clinvar-database": "查询 ClinVar 人类基因变异临床数据库，查看致病性分级与临床诊断证据。",
    "credentials": "API 密钥与凭据安全指引。安全检查并引导配置所需的接口密钥，防止凭据泄露。",
    "dbsnp-database": "查询 NCBI dbSNP 基因变异数据库，检索 SNP 单核苷酸多态性位点与等位基因频率。",
    "embl-ebi-ols": "检索 EMBL-EBI 本体查找服务，查询 250+ 生物医学分类词库（GO、DOID 等）。",
    "encode-ccres-database": "查询 ENCODE 顺式调控元件库（cCREs），检索启动子、增强子与表观遗传实验数据。",
    "ensembl-database": "查询 Ensembl 基因组数据库，快速解析基因/转录本/蛋白编号并获取变异效应预测。",
    "foldseek-structural-search": "使用 Foldseek 算法通过 3D 空间结构比对寻找同源相似蛋白质。",
    "gnomad-database": "查询全球基因组汇总数据库（gnomAD），分析人群等位基因突变频率与基因功能丧失耐受度。",
    "gtex-database": "查询 GTEx 人体组织表达数据库，获取 54 种正常人体组织的 RNA 定量表达水平与 eQTL 数据。",
    "human-protein-atlas-database": "查询人类蛋白质图谱（HPA），查看蛋白质在人体各组织器官和细胞中的分布与表达情况。",
    "interpro-database": "查询 InterPro 蛋白质结构域家族数据库，识别蛋白功能保守结构域与活性位点。",
    "jaspar-database": "查询 JASPAR 转录因子结合基序库，获取结合位点权重矩阵与分析模型。",
    "literature-search-arxiv": "检索 arXiv 科学论文与学术预印本，提取摘要并直接下载 PDF 全文。",
    "literature-search-biorxiv": "浏览并检索 bioRxiv 和 medRxiv 生物医学预印本，按日期和主题筛选下载最新研究。",
    "literature-search-europepmc": "检索 Europe PMC 开放获取文献库，免费下载科研论文 XML/PDF 原文与引用清单。",
    "literature-search-openalex": "检索 OpenAlex 全球学术大数据平台，分析学者学术产出、机构分布与论文引用指标。",
    "ncbi-sequence-fetch": "从 NCBI 官方数据库抓取核酸（DNA/RNA）和蛋白质序列，支持编号直接调取与注释解析。",
    "openfda-database": "查询美国 FDA 官方公开数据库，涵盖药物不良反应、召回事件、说明书审批与器械认证。",
    "opentargets-database": "查询 Open Targets 药物靶点与疾病关联平台，辅助药物靶点发现与成药性评估。",
    "pdb-database": "检索并下载 Protein Data Bank (PDB) 官方通过实验测定的生物大分子 3D 立体三维结构。",
    "predictingthepast": "使用 Aeneas/Ithaca AI 模型对拉丁文和古希腊残损古代铭文石刻进行文字修复、断代与背景溯源。",
    "protein-sequence-msa": "使用 Clustal Omega 对多条蛋白质序列进行多序列对齐（MSA），比对序列相似性与保守残基。",
    "protein-sequence-similarity-search": "使用 MMseqs2 或 BLAST 算法对蛋白质序列进行同源检索比对，推测潜在蛋白质功能。",
    "pubchem-database": "查询 PubChem 化学物质数据库，支持按分子名、CID 或 SMILES 检索化合物性质与结构。",
    "pubmed-database": "检索 PubMed 医学期刊文献库，提取医学临床试验论文摘要，关联基因与化合物数据。",
    "pymol": "使用 PyMOL 进行蛋白质与分子结构的三维立体可视化渲染、结构对齐与结合位点标记。",
    "quickgo-database": "查询 QuickGO 基因本体学（GO）数据库，映射基因的生物学过程、分子功能与细胞组分。",
    "reactome-database": "查询 Reactome 生物学通路数据库，进行基因富集分析并导出细胞信号传导通路图谱。",
    "string-database": "查询 STRING 蛋白质相互作用网络数据库（PPI），分析蛋白互作证据与功能聚类。",
    "ucsc-conservation-and-tfbs": "从 UCSC 基因组浏览器获取进化保守性打分（phyloP/phastCons）及转录因子结合位点。",
    "unibind-database": "查询 UniBind 经实验验证的转录因子结合位点数据集，获取精确基因组坐标（BED/FASTA）。",
    "uniprot-database": "查询 UniProt 全球蛋白质权威数据库，检索蛋白功能、分类、序列与文献注释。",
    "uv": "Python 超快速包管理工具 uv 检测与自动安装，确保依赖环境准备就绪。",
    "workflow-skill-creator": "将对话中完成的复杂操作流程一键提炼并封装为可复用的自定义智能体技能。",
    "android-cli": "用于安装和操作 Android CLI 命令行工具。它是在 Antigravity 中进行 Android 原生开发的核心枢纽，能帮你一键脚手架创建新安卓项目、将应用推送到真机运行、管理与控制安卓虚拟设备（支持截图和 UI 树检查）、下载配置 SDK 组件、查阅官方开发文档，以及自动安装官方安卓技能。",
    "accidental-data-loss-prevention": "数据防误删与灾难级防护拦截卫士。在执行任何可能导致不可逆数据丢失的高危操作前（如 DROP 数据库/表、无 WHERE 的危险 DELETE/TRUNCATE、批量删除云存储桶、销毁 Spanner/BigQuery 集群或删除加密密钥），必须强制向用户发起弹窗核对，坚决杜绝线上数据误删惨剧。",
    "bigquery-ai-ml": "用于调用 BigQuery 原生内置的机器学习与生成式 AI 能力。当你想在 SQL 里直接做时序数据预测、异常值检测、核心影响因子归因，或者直接在数据库内调用大模型处理海量文本时使用此技能。",
    "bigquery-bigframes": "用于编写基于 BigQuery DataFrames (BigFrames) 的 Python 数据处理代码。如果你想用类似 Pandas / Scikit-learn 的习惯去分析和处理海量 BigQuery 数据，同时享受云端分布式算力加速，就默认使用此技能。",
    "bigquery-data-transfer-service": "用于发现并排查 BigQuery 数据传输服务 (DTS) 的任务配置。能帮你摸清已有的定时数据同步流水线，提取数据源与传输元数据。当需要把外部数据（如 S3、Campaign Manager、YouTube 等）定时拉取到 BigQuery 时调用此技能。",
    "bigquery-graph-author": "用于在 BigQuery 中从零建模并构建属性图（Property Graph）。能根据现有数据表或 ER 图/本体模型，自动推导实体关联、生成规范的 CREATE PROPERTY GRAPH DDL 建模语句并进行数据校验。当你需要把扁平的关系表重构为图数据库结构时使用。",
    "bigquery-graph-query": "用于编写 BigQuery 属性图的高级查询（GQL）。精通多跳关系匹配、变长路径探索、GRAPH_TABLE 关系融合查询，以及结合向量检索（VECTOR_SEARCH）做图谱拓扑与语义混合检索。当需要查询现成图模型中的复杂关联和拓扑网络时使用。",
    "bigquery-sql": "专治 BigQuery 慢查询与账单爆炸的 SQL 性能调优专家。能帮你重构低效 SQL、指导分区与聚簇索引设计、减少查询扫描字节数并大幅压缩云端查询费用。",
    "bigtable-basics": "Google Cloud Bigtable 分布式 NoSQL 数据库运维与开发助手。指导设计高并发、防热点的 Row Key 结构、配置列族、编写各语言（Java/Go/Python）客户端读写代码，并排查读写热点与性能瓶颈。",
    "building-data-apps": "快速搭建现代数据看板与交互式数据应用。支持采用 React + Vite 或 Streamlit 框架，直连 BigQuery 等云端数据库进行可视化展示，并能集成 Gemini 实现“与你的数据对话”的 AI 交互体验。",
    "dak-setup": "Google Cloud 数据智能体套件（DAK）的初始化与环境配置工具。负责校验本地 gcloud 登录凭据、关联 GCP 项目 ID 和目标区域，自动化开通关联服务，确保数据工程相关功能正常运行。",
    "data-autocleaning": "自动化数据质量监控与全量数据清洗工具。支持对来自 GCS 或 BigQuery 的原始数据做缺失值填补、异常值剔除、格式规范化及模式映射，大幅节省数据预处理的人工精力。",
    "dataform-bigquery": "专精于编写 BigQuery 原生 Dataform (SQLX) 数据管道。负责生成规范的声明式 ELT 代码、配置表依赖关系、定义数据源与单元测试，帮助规范化管理数仓血缘关系。",
    "dbt-bigquery": "专为 BigQuery 深度定制的 dbt 工程化开发指南。负责创建、修改和调优 dbt 数据模型、宏定义及测试套件，帮助在云端建立模块化、高可维护性的数仓转换层。",
    "discovering-gcp-data-assets": "用于在 Google Cloud 全局全景检索与探查数据资产。只需提供业务关键词（如“订单销售额”），即可跨项目摸清对应的数据集、BigQuery 表结构、视图、BigLake 目录或 Spanner 数据库。",
    "enforcing-resource-attribution": "命令行资源归属与财务标签强制卫士。在执行 bq 或 gcloud 命令时，自动为作业注入团队与环境标签，防止资源账单混乱，确保每笔开销都有据可查。",
    "federate-lakehouse-catalog": "配置湖仓一体（Lakehouse）联邦目录。支持把外部的 Databricks Unity Catalog 或 AWS Glue (Iceberg REST) 挂载到 BigQuery 中，实现跨云跨湖直接执行 SQL 联邦分析。",
    "gcp-composer-troubleshooting": "专用于 Cloud Composer (托管 Apache Airflow) 调度报错与死锁的深度排查。快速分析任务失败日志、生成根因分析（RCA）报告并给出确切修复方案。",
    "gcp-data-pipelines": "Google Cloud 全栈数据流水线架构总入口。根据业务诉求，引导你选择最合适的技术路线（dbt、Dataflow、Dataform、Spark 或 Composer 编排），规避架构选型弯路。",
    "gcp-dataflow": "指导开发、打包、部署并排查基于 Apache Beam 的 Dataflow 流批一体计算流水线。涵盖 Flex 模板制作、自动扩缩容调优及流式作业反压瓶颈分析。",
    "gcp-managed-airflow-dag-authoring": "专用于为 Cloud Composer (MSAA) 编写和本地校验 Apache Airflow DAG 调度工作流。保障 Airflow 2 与 3 兼容性，确保调度依赖无循环并符合官方最佳实践。",
    "gcp-managed-airflow-migrations": "用于平滑升级 Cloud Composer 中的 Airflow DAG。排查破坏性变更（Breaking Changes），指导无缝迁移至 Airflow 2.11 或 Airflow 3 新架构。",
    "gcp-managed-airflow-recommendations": "Cloud Composer 集群性能与成本优化指南。提供关于环境容量规划、Worker 资源配比、防任务意外重启以及系统健康度监控的最佳实践。",
    "gcp-managed-spark-upgrades": "用于将旧版 Dataproc / Spark 作业安全升级到新版运行时镜像。自动排查废弃 API、兼容新版本依赖并完成适配验证。",
    "gcp-pipeline-orchestration": "用于为 Cloud Composer 快速生成或更新综合调度定义。把分散的 dbt、Jupyter 笔记本、Spark 离线批处理、Dataform 和原生 SQL 串联成一条完整的自动化生产链。",
    "gcp-pipeline-resource-provisioning": "声明式数据管道基础设施部署工具。通过 deployment.yaml 统一管理开发、测试、生产环境的数据集、表结构及 DTS 配置，实现环境快速同步。",
    "gcp-spark": "用于在 Google Cloud (Dataproc 集群或 Serverless) 上开发、调优与运行 PySpark / Spark 作业。优化内存配置、杜绝 OOM 崩溃并提升海量批处理速度。",
    "gcp-spark-troubleshooting": "专治 Dataproc 和 Spark 各种报错、任务卡死与内存溢出。直连 GCS 提取 Driver 日志与 EventLog，极速定位卡点并输出根因排查报告。",
    "gcs-security-assessment": "Google Cloud 云存储（GCS）安全合规扫描专家。全盘检查存储桶是否存在公开暴露、权限滥用、未开启加密（CMEK）或软删除未配置等安全隐患，防止数据泄露。",
    "google-cloud-auth-verification": "Google Cloud 环境凭据与权限预检卫士。在调用任何云端服务前自动核查 gcloud 登录状态、ADC 默认凭据与项目鉴权，避免因权限缺失引发的执行中断。",
    "google-cloud-storage-basics": "Google Cloud 云存储（GCS）基础运维与操作大全。涵盖创建存储桶、数据极速上传/下载、生命周期流转、访问权限控制（IAM/ACL）及防误删配置。",
    "google-cloud-storage-bucket-architect": "专精于 GCS 存储桶架构规划与开通。根据实际业务类型（日志存储、媒体归档、AI 训练或网站托管），设计出兼顾安全与最低成本的存储配置。",
    "google-cloud-storage-fuse": "用于将 GCS 存储桶通过 gcsfuse 挂载为本地 POSIX 文件系统。重点指导在 GKE、容器及深度学习训练场景下的缓存调优与吞吐量最大化。",
    "managing-python-dependencies": "Python 依赖环境规范管理专家。坚决避免全局 pip install 污染宿主，严格使用项目虚拟环境、uv 或 poetry 规范管理各类依赖包。",
    "ml-best-practices": "机器学习与专业数据分析工程化红线规范。涵盖特征工程、聚类分类、时序预测、严谨统计检验以及防止数据穿越的最佳实践指南。",
    "notebook-guidance": "Jupyter 交互式数据分析笔记本制作规范。指导单元格逐步验证、利用 %%bqsql 魔法命令直连 BigQuery，并输出条理清晰的可视化图表。",
    "resolving-mcp-region-configs": "Google Cloud 区域级 MCP 服务配置修复助手。自动检测并替换本地配置中遗漏的 $GCP_REGION 占位符，修复 MCP 插件连接挂死或找不到工具的问题。",
    "schema-mapping": "异构数据库与数仓迁移的模式映射（Schema Mapping）专家。在正式写代码前，先梳理出高质量的字段级映射清单与类型转换方案。",
    "dart-add-unit-test": "使用 package:test 编写和规范组织 Dart 单元测试。为业务函数、数据模型与方法补全测试用例，保障代码防回归与高质量交付。",
    "dart-build-cli-app": "指导开发高性能 Dart 命令行工具（CLI）。涵盖参数解析（package:args）、退出状态码管理、流式管道重定向以及编译为原生二进制文件。",
    "dart-collect-coverage": "使用 coverage 工具包统计 Dart 测试覆盖率并生成标准 LCOV 审计报告，助你全面排查未覆盖的代码分支。",
    "dart-fix-runtime-errors": "Dart 运行时崩溃与报错快速修复器。提取真实堆栈信息、精准定位报错行数、提交针对性修复并借助热重载验证故障是否解除。",
    "dart-generate-test-mocks": "使用 package:mockito 和 build_runner 为外部复杂依赖（如网络接口、数据库）自动生成 Mock 模拟对象，隔离环境进行单元测试。",
    "dart-migrate-to-checks-package": "将旧版 package:matcher 断言代码平滑重构升级为现代更安全、更易读的 package:checks 现代断言链。",
    "dart-resolve-package-conflicts": "专治 pub get 依赖版本冲突（Dependency Hell）。排查版本不兼容瓶颈并给出合理的依赖降级或锁定升级方案。",
    "dart-run-static-analysis": "运行 dart analyze 静态代码质量审查，并调用 dart fix --apply 一键自动修复规范警告与格式坏味道。",
    "dart-setup-ffi-assets": "使用 Dart 原生资产机制（Native Assets）编译并打包 C/C++ 底层动态链接库，打通 Dart/Flutter 与底层的极致跨语言互操作。",
    "dart-use-doc-examples": "指导在 Dartdoc API 文档中通过 {@example} 指令动态嵌入外部代码示例，确保官方文档示例代码永远与最新实现保持同步。",
    "dart-use-ffigen": "使用 package:ffigen 自动化根据 C 头文件直接生成 Dart FFI 绑定代码，彻底告别繁琐易错的手工绑定编写。",
    "dart-use-path-package": "规范使用 package:path 跨平台处理文件路径。杜绝手写字符串斜杠拼接导致的 Windows/Linux 跨平台路径解析报错。",
    "dart-use-pattern-matching": "全面应用 Dart 3 现代模式匹配、解构赋值与 switch 表达式。将冗长的 if-else 链重构为优雅、穷尽覆盖的类型安全代码。",
    "dart-use-primary-constructors": "指导采用 Dart 最新主构造函数（Primary Constructor）简写语法，精简类定义冗余样板代码。",
    "dart-write-documentation": "遵循 Effective Dart 官方标准编写规范的 /// API 文档注释，帮助团队产出清晰专业的技术文档。",
    "flutter-add-integration-test": "配置 Flutter Driver 与 integration_test，将人工界面操作转化为长期可维护的自动化端到端（E2E）集成测试。",
    "flutter-add-widget-preview": "利用 previews.dart 为项目组件添加交互式实时预览画布，便于独立设计和自测单体 Widget 组件。",
    "flutter-add-widget-test": "使用 WidgetTester 编写组件级测试，模拟点击、滚动、文本输入，验证 UI 渲染与状态交互逻辑是否完全符合预期。",
    "flutter-apply-architecture-best-practices": "指导采用 Flutter 官方推荐的分层架构（UI 展现层、业务逻辑层、数据层），重构臃肿代码，保证大型项目易扩展好维护。",
    "flutter-build-responsive-layout": "利用 LayoutBuilder 与 MediaQuery 打造自适应响应式布局，保证应用在手机、折叠屏、平板和电脑桌面各种屏幕下完美呈现。",
    "flutter-fix-layout-issues": "专治 Flutter 布局黄黑相间溢出报错（RenderFlex overflowed）与无限高度约束死锁，迅速排查并修复布局越界问题。",
    "flutter-implement-json-serialization": "手写或快速生成标准的 fromJson 与 toJson 序列化方法，打通数据模型与后端 RESTful JSON 接口的交互转换。",
    "flutter-setup-declarative-routing": "配置以 go_router 为核心的声明式路由系统，支持 Web 浏览器地址栏同步、原生深度链接（Deep Linking）与路由守卫拦截。",
    "flutter-setup-localization": "为 Flutter 应用快速配置官方国际化（l10n）多语言多地区支持，自动生成类型安全的本地化资源访问代码。",
    "flutter-use-http-package": "使用官方 http 工具包规范处理 GET/POST/PUT/DELETE 网络请求、统一注入请求头与妥善处理超时异常。",
    "gcalendar": "用于读取、创建和管理 Google 日历日程。当需要查看日程安排、查找/新建/修改/删除/挪动日程、回复邀请确认、约时间前排查忙闲冲突、设置专注时间或请假外出状态、通过自然语言一句话快速加日程、导入 ICS 日历文件，或者查询同事办公地点与所在时区时使用此技能。不要用于 Gmail 邮件、Chat 聊天或任务待办。",
    "google-maps-platform": "全套 Google 地图平台（Google Maps Platform）开发专家技能库。涵盖地图渲染、地点搜索、地址正反地理编码、路线规划/导航与预估到达时间、3D 街景、热力图、标记聚合，以及空气质量/花粉/太阳能等环境 API，横跨 Web、Android、iOS 和后端服务调用。",
    "gsheets": "用于读取、编写、格式化与管理 Google 表格。当需要读取或提炼表格数据、单元格填值与样式设置、排序、合并单元格、数据校验、增删行列、生成图表与数据透视表、导入 CSV 数据，或者新建、复制、分享与导出表格时使用此技能。不要用于 Google 文档、幻灯片或云端硬盘常规文件管理。",
    "gslides": "用于读取、创建与编辑 Google 幻灯片演示文稿。当需要制作 PPT 演示文稿、提炼或提取幻灯片核心内容、起草或更新幻灯片页面、或者导出演示文稿时使用此技能。不要用于 Google 文档、表格或云端硬盘常规文件管理。",
    "chrome-extensions": "全面遵循 Manifest V3 最佳实践开发和发布 Chrome 浏览器扩展。涵盖 Content Scripts、Service Worker 后台脚本、Popup 弹窗、侧边栏面板开发，以及打包上架 Chrome 应用商店审查全流程。",
    "modern-web-guidance": "现代前端 Web 开发标准与最佳实践检索雷达。针对最新 HTML5、现代 CSS 特性（如 :has()、容器查询、视图过渡 View Transitions）以及前沿 Web API 提供避坑指引，坚决摒弃过时写法。",
    "ui-extension": "用于为 Antigravity 构建、打包、运行与调试 UI 扩展：在侧边栏渲染交互式 Web 面板，并通过内置 Sidecar SDK 由 Node.js 伴随进程提供服务。"
};

// 148 技能特征指纹库
var SKILL_SIGNATURES = {
    "agy-customizations": "Comprehensive guide and reference for th",
    "antigravity-guide": "Provides a comprehensive guide, quick re",
    "automation": "Interactive guide to design and create a",
    "generative_ui": "How to render rich interactive HTML widg",
    "migrate-workflows": "Automatically migrate legacy workflows t",
    "permissioned-github": "Guidelines for interacting with GitHub a",
    "plugin": "How to manage and create plugins — names",
    "ui-plugin-navigation": "Discover UI plugin panels relevant to th",
    "android-cli": "Provides instructions for installing and",
    "a11y-debugging": "Uses Chrome DevTools MCP for accessibili",
    "chrome-devtools": "Uses Chrome DevTools via MCP for efficie",
    "debug-optimize-lcp": "Guides debugging and optimizing Largest ",
    "memory-leak-debugging": "Diagnoses and resolves memory leaks in J",
    "troubleshooting": "Uses Chrome DevTools MCP and documentati",
    "accidental-data-loss-prevention": "**STOP AND VERIFY**: Before running any ",
    "bigquery-ai-ml": "Leverages BigQuerys built-in machine le",
    "bigquery-bigframes": "Generates Python code using BigQuery Dat",
    "bigquery-data-transfer-service": "Discovers and inspects BigQuery Data Tra",
    "bigquery-graph-author": "Provides an end-to-end journey for autho",
    "bigquery-graph-query": "Provides guidelines and best practices f",
    "bigquery-sql": "Provides BigQuery SQL query optimization",
    "bigtable-basics": "Assists in provisioning instances/tables",
    "building-data-apps": "Build modern data apps, dashboards, and ",
    "dak-setup": "Configures (or reconfigures) the Google ",
    "data-autocleaning": "Automated data quality and transformatio",
    "dataform-bigquery": "Expertise in generating clean, correct, ",
    "dbt-bigquery": "Expert guidance for creating, modifying,",
    "discovering-gcp-data-assets": "Finds and inspects data assets within Go",
    "enforcing-resource-attribution": "Enforces resource attribution for CLI co",
    "federate-lakehouse-catalog": "Sets up Google Cloud Lakehouse federated",
    "gcp-composer-troubleshooting": "Provides expert guidance for troubleshoo",
    "gcp-data-pipelines": "Primary entry point for building, managi",
    "gcp-dataflow": "Guides writing, packaging, executing, an",
    "gcp-managed-airflow-dag-authoring": "Guides the authoring and validation of A",
    "gcp-managed-airflow-migrations": "Provides guidance for migrating Apache A",
    "gcp-managed-airflow-recommendations": "Provides recommendations and best practi",
    "gcp-managed-spark-upgrades": "Upgrades GCP Spark/Dataproc jobs to newe",
    "gcp-pipeline-orchestration": "This skill helps the agent generate or u",
    "gcp-pipeline-resource-provisioning": "Automates declarative resource creation ",
    "gcp-spark": "Develops, optimizes and runs PySpark/Spa",
    "gcp-spark-troubleshooting": "Provides expert guidance for troubleshoo",
    "gcs-security-assessment": "Assesses the security posture of Google ",
    "google-cloud-auth-verification": "Mandatory Step 0 pre-flight execution or",
    "google-cloud-storage-basics": "Stores, retrieves, and manages data as o",
    "google-cloud-storage-bucket-architect": "Creates Cloud Storage (Google Cloud Stor",
    "google-cloud-storage-fuse": "Mounts Cloud Storage buckets as a POSIX ",
    "managing-python-dependencies": "Ensures proper Python dependency managem",
    "ml-best-practices": "CRITICAL RULE: You MUST use this skill w",
    "notebook-guidance": "This skill guides the use of Jupyter not",
    "resolving-mcp-region-configs": "Mandatory Step 0 pre-flight check for re",
    "schema-mapping": "Guides the process of analyzing, mapping",
    "extension-to-functions-codebase": "Skill for converting an installed Fireba",
    "firebase-ai-logic-basics": "Official skill for integrating Firebase ",
    "firebase-app-hosting-basics": "Deploys and manages full-stack web appli",
    "firebase-auth-basics": "Guide for setting up and using Firebase ",
    "firebase-basics": "Provides foundational Firebase CLI setup",
    "firebase-crashlytics": "Comprehensive guide for Firebase Crashly",
    "firebase-data-connect": "Builds and deploys Firebase SQL Connect ",
    "firebase-firestore": "Sets up, manages, queries, and configure",
    "firebase-hosting-basics": "Deploys and configures classic Firebase ",
    "firebase-remote-config-basics": "Manages Firebase Remote Config templates",
    "firebase-security-rules-auditor": "Audits Firebase (Firestore, Cloud Storag",
    "firestore-rules-creation": "Designs, authors, refactors, and hardens",
    "xcode-project-setup": "Safely modifies Xcode projects (.pbxproj",
    "dart-add-unit-test": "Write and organize unit tests for functi",
    "dart-build-cli-app": "Architectural patterns, entrypoint struc",
    "dart-collect-coverage": "Collect coverage using the coverage pack",
    "dart-fix-runtime-errors": "Uses get_runtime_errors and lsp to fetch",
    "dart-generate-test-mocks": "Define and generate mock objects for ext",
    "dart-migrate-to-checks-package": "Replace the usage of expect and simila",
    "dart-resolve-package-conflicts": "Workflow for fixing package version conf",
    "dart-run-static-analysis": "Execute dart analyze to identify warni",
    "dart-setup-ffi-assets": "Guides agents in compiling and packaging",
    "dart-use-doc-examples": "How to inject external code examples int",
    "dart-use-ffigen": "Guide agents to use package:ffigen to ",
    "dart-use-path-package": "Cross-platform file and directory path m",
    "dart-use-pattern-matching": "Applies Dart 3 pattern matching, switch ",
    "dart-use-primary-constructors": "Help users write syntactically and seman",
    "dart-write-documentation": "Rules and formatting guidelines for writ",
    "flutter-add-integration-test": "Configures Flutter Driver for app intera",
    "flutter-add-widget-preview": "Adds interactive widget previews to the ",
    "flutter-add-widget-test": "Implement a component-level test using ",
    "flutter-apply-architecture-best-practices": "Architects a Flutter application using t",
    "flutter-build-responsive-layout": "Use LayoutBuilder, MediaQuery, or E",
    "flutter-fix-layout-issues": "Fixes Flutter layout errors (overflows, ",
    "flutter-implement-json-serialization": "Create model classes with fromJson and",
    "flutter-setup-declarative-routing": "Configure MaterialApp.router using a p",
    "flutter-setup-localization": "Add flutter_localizations and intl d",
    "flutter-use-http-package": "Use the http package to execute GET, P",
    "gcalendar": "Read, create, and manage Google Calendar",
    "gdocs": "Read, create, edit, and manage Google Do",
    "gdrive": "Browse, search, and manage Google Drive ",
    "gemini-api-dev": "Use this skill when writing code that ca",
    "gemini-live-api-dev": "Use this skill when building real-time, ",
    "gemini-omni-flash-api": "Use this skill for generative video edit",
    "google-antigravity-sdk": "Design, implement, and debug autonomous ",
    "finding-google-skills": "Google platform decision and setup guida",
    "gcloud": "Provides safety-critical validation, gua",
    "google-cloud-recipe-auth": "Provides expert guidance on Identity and",
    "google-cloud-recipe-onboarding": "Guides a developers first steps on Goog",
    "retrieving-developer-knowledge": "Searches, retrieves, and synthesizes off",
    "google-maps-platform": "A collection of skills for architecting ",
    "gsheets": "Read, write, format, and manage Google S",
    "gslides": "Read, create, and edit Google Slides pre",
    "chrome-extensions": "Build and publish Chrome Extensions usin",
    "modern-web-guidance": "Search tool for modern web development b",
    "alphafold-database-fetch-and-analyze": "Retrieve and analyze AlphaFold predicted",
    "alphagenome-atlas-website-links": "Constructs deep-links and URLs for the A",
    "alphagenome-single-variant-analysis": "Analyzes genetic variant effects on gene",
    "alphagenome-variant-impact-score": "Score, annotate, and analyze the functio",
    "biomolecular-structure-viewer": "Interactive 3D biomolecular structure vi",
    "chembl-database": "Query the ChEMBL database for bioactive ",
    "clinical-trials-database": "Query ClinicalTrials.gov via APIv2. Use ",
    "clinvar-database": "Use when needing clinical significance, ",
    "credentials": "Instructions for handling API keys and c",
    "dbsnp-database": "Use when you want to look up, map, and s",
    "embl-ebi-ols": "Query and search the EMBL-EBI Ontology L",
    "encode-ccres-database": "Query the ENCODE Registry of cis-Regulat",
    "ensembl-database": "Query the Ensembl database to resolve ge",
    "foldseek-structural-search": "Performs 3D structural searches of prote",
    "gnomad-database": "Query the Genome Aggregation Database (g",
    "gtex-database": "Use when you want to retrieve quantitati",
    "human-protein-atlas-database": "Use when you want to retrieve semi-quant",
    "interpro-database": "Identify domains, families, and sites in",
    "jaspar-database": "Query the JASPAR database for Transcript",
    "literature-search-arxiv": "Search for scientific papers, preprints,",
    "literature-search-biorxiv": "Browse, filter, and download life scienc",
    "literature-search-europepmc": "Search Europe PMC for scientific literat",
    "literature-search-openalex": "Query the OpenAlex scholarly database fo",
    "ncbi-sequence-fetch": "Retrieve protein and nucleotide sequence",
    "openfda-database": "Query, search, and download data from th",
    "opentargets-database": "Query Open Targets Platform for target-d",
    "pdb-database": "Use when you want to search for or downl",
    "predictingthepast": "Ancient text restoration, attribution, d",
    "protein-sequence-msa": "Performs multiple sequence alignment of ",
    "protein-sequence-similarity-search": "Searches for homologous protein sequence",
    "pubchem-database": "Query PubChem, search by name/CID/SMILES",
    "pubmed-database": "Search PubMed for scientific literature,",
    "pymol": "Visualize, analyze, and render protein a",
    "quickgo-database": "Query the QuickGO and Evidence & Conclus",
    "reactome-database": "Query the Reactome database (Analysis an",
    "string-database": "Query the STRING database for protein-pr",
    "ucsc-conservation-and-tfbs": "Fetch Evolutionary Conservation scores (",
    "unibind-database": "Queries the UniBind database for experim",
    "uniprot-database": "Access protein metadata, function, taxon",
    "uv": "Checks whether the uv Python package man",
    "workflow-skill-creator": "Distills a completed user workflow or in",
    "ui-extension": "Build, package, run, and debug UI extens"
};

// 全量 17 插件大白话说明映射表
var ALL_17_PLUGINS_PLAIN = {
    "data-agent-kit-plugin": {
        "name": "Data Agent Kit 数据工程套件",
        "desc": "专为 Google Cloud 数据工程师打造的助手，用大白话就能自动搭建复杂数据管道、写 Spark 和 BigQuery SQL、跑 dbt 任务与编排整套数据工作流。"
    },
    "gcalendar": {
        "name": "Google 日历",
        "desc": "智能管理个人与团队日程，自动查看空闲时间、预约排期会议、发送与回复日程邀请。"
    },
    "gdocs": {
        "name": "Google 文档",
        "desc": "在线文档全能助手，支持读取链接总结正文、草拟新文档、批量修改润色及协同批注。"
    },
    "gdrive": {
        "name": "Google 云端硬盘",
        "desc": "云盘文件全景管家，飞速搜索文件、整理分类文件夹、安全上传下载及批量共享管理。"
    },
    "gsheets": {
        "name": "Google 表格",
        "desc": "电子表格数据专家，自动提取分析数据、生成带公式的分析报表、制作图表及数据透视表。"
    },
    "gslides": {
        "name": "Google 幻灯片",
        "desc": "演示文稿制作助手，自动将备忘草稿转为专业 PPT 幻灯片、编排演讲备注并导出 PDF。"
    },
    "android-cli-plugin": {
        "name": "Android 命令行工具箱",
        "desc": "Android 移动开发必备底层工具链，直接调用 adb 和 gradle 进行工程构建、真机调试与打包发布。"
    },
    "chrome-devtools-plugin": {
        "name": "Chrome 开发者工具",
        "desc": "浏览器深度调试与自动化利器，支持无头网页自动化、网络请求抓包分析、性能体检与内存排查。"
    },
    "firebase": {
        "name": "Firebase 全栈云平台",
        "desc": "现代全栈开发大本营，一键配置用户认证、云数据库规则、静态与 SSR 网页托管及接入 AI 能力。"
    },
    "google-antigravity-sdk": {
        "name": "Google Antigravity 智能体 SDK",
        "desc": "使用官方 Python SDK 开发、编排并部署自主运行的 AI 智能体与高阶桌面扩展。"
    },
    "google-developer-knowledge": {
        "name": "Google 官方开发者知识库",
        "desc": "直连 Google 官方最新技术文档，涵盖云平台、Android、Gemini、Firebase 与 Flutter 权威规范。"
    },
    "google_maps_platform": {
        "name": "Google 地图平台",
        "desc": "Google Maps 官方 API 集成套件，提供高精度地理定位、地址检索、路线规划与地图交互。"
    },
    "science": {
        "name": "Science 科学计算套件",
        "desc": "专为科研人员打造的工具箱，精选 40+ 项顶尖生物信息学、药物研发、文献检索与基因组分析专用技能。"
    },
    "gemini-api": {
        "name": "Gemini 官方 API 与模型套件",
        "desc": "为智能体接入最新 SDK 与官方文档，快速构建对话、生图、做视频、语音合成及实时双向音视频应用。"
    },
    "google-cloud-developer": {
        "name": "Google Cloud 开发者中心",
        "desc": "Google Cloud 云上开发向导，涵盖新项目开通、结算绑定、身份登录鉴权与 gcloud 命令安全体检。"
    },
    "modern-web-guidance-plugin": {
        "name": "现代 Web 前端开发权威规范",
        "desc": "紧跟当今现代 Web 最新标准，提供 HTML5、现代 CSS 布局、弹窗规范及扩展开发的权威最佳实践。"
    },
    "flutter": {
        "name": "Dart 与 Flutter 官方跨端开发套件",
        "desc": "一套代码通吃手机、电脑和网页端，提供 Flutter 组件库构建、UI 布局自适应、自动化测试与代码体检。"
    }
};

// 预编译静态条目数组，杜绝每次调用 __MGGA_LIVE_PREFIX 时重复创建 Object.entries 引发 GC 与主线程卡顿
var _MGGA_PROMPTS_ENTRIES = Object.entries(ALL_PROMPTS_MAP);
var _MGGA_SKILL_SIG_ENTRIES = Object.entries(SKILL_SIGNATURES);

// 【核心通用引擎】面向全量 17 插件与 148 技能的智能穿透拦截器
_win.__MGGA_LIVE_PREFIX = function(norm) {
    if (!norm) return null;
    if (_win.__MGGA_LIVE_DICT[norm]) return _win.__MGGA_LIVE_DICT[norm];

    // 1. 通用标点剥离（引号、点号、冒号、星号、空格、引用符）
    let stripped = norm;
    const stripChars = '"\'*_`“”‘’ .:\t\r\n>';
    while (stripped.length > 0 && stripChars.indexOf(stripped[0]) !== -1) {
        stripped = stripped.slice(1);
    }
    while (stripped.length > 0 && stripChars.indexOf(stripped[stripped.length - 1]) !== -1) {
        stripped = stripped.slice(0, -1);
    }

    if (_win.__MGGA_LIVE_DICT[stripped]) {
        return (norm.startsWith('"') || norm.startsWith('“') || norm.startsWith('*')) ? '“' + _win.__MGGA_LIVE_DICT[stripped] + '”' : _win.__MGGA_LIVE_DICT[stripped];
    }

    // 2. 冒号双向容错机制（针对加粗标签剥离冒号的叶子节点）
    if (!norm.endsWith(':') && !norm.endsWith('：')) {
        const withColon = norm + ':';
        if (_win.__MGGA_LIVE_DICT[withColon]) {
            const v = _win.__MGGA_LIVE_DICT[withColon];
            return (v.endsWith(':') || v.endsWith('：')) ? v.slice(0, -1).trim() : v;
        }
    }
    if (norm.endsWith(':') || norm.endsWith('：')) {
        const withoutColon = norm.slice(0, -1).trim();
        if (_win.__MGGA_LIVE_DICT[withoutColon]) {
            return _win.__MGGA_LIVE_DICT[withoutColon] + '：';
        }
    }

    // 动态规则：兼容 React 拆分文本节点导致的 "No 自动化 yet" / "No automations yet"
    if (/^No\s+(?:automations|自动化)\s+yet$/i.test(stripped)) {
        return '暂无自动化任务';
    }

    // 快速短路：小于 20 字符的短文本或已含中文字符的正文，绝不可能是长篇英文插件许可证/提示词/技能描述，直接跳过 O(N) 扫描
    if (stripped.length < 20 || /[\u4e00-\u9fa5]/.test(stripped)) {
        if (norm === 'Build applications with the' || norm === 'Build applications with the ') return '';
        if (norm === ': Set the' || norm === ': Set the ' || norm.startsWith(': Set the')) return '：请在系统环境变量中配置 ';
        return null;
    }

    // 3. Science 科学插件许可证与全条款精准叶子穿透 (杜绝套娃重复)
    if (norm.includes('Copyright 2026 Google LLC')) {
        return '版权所有 2026 Google LLC';
    }
    if (norm.includes('All software is licensed under the Apache License') || norm.includes('Apache 2.0 license at')) {
        return '所有软件代码均采用 Apache 2.0 开源许可证授权；遵守该许可证方可使用本项目文件。获取完整许可证副本请访问：https://www.apache.org/licenses/LICENSE-2.0';
    }
    if (norm === 'Skill Licences and Terms of Use') {
        return '技能许可证与使用条款';
    }
    if (norm.startsWith('As set out in the attached file')) {
        return '正如附件 ‘';
    }
    if (norm.includes('certain third party data sources referenced within individual Skill files')) {
        return '’ 中所述，各独立技能文件中引用的部分第三方数据源拥有其自有的独立许可协议或使用条款。详情请参阅 ‘';
    }
    if (norm.includes('file for more information. You are responsible for ensuring that your use of individual Skill files')) {
        return '’ 文件。你有责任确保在使用各技能文件时遵守其对应的许可与使用条款。';
    }
    if (norm.includes('Creative Commons Attribution 4.0 International License') || norm.includes('CC-BY license at')) {
        return '所有其他文档与材料均采用知识共享署名 4.0 国际通用许可证（CC-BY 4.0）授权。获取该许可证副本请访问：https://creativecommons.org/licenses/by/4.0/legalcode';
    }
    if (norm.includes('Unless required by applicable law or agreed to in writing') || norm.includes('WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND') || norm.includes('distributed on an "AS IS" BASIS')) {
        return '除非适用法律要求或经书面同意，根据 Apache 2.0 或 CC-BY 许可证分发的所有软件与材料均按“现状”（AS IS）提供，不附带任何明示或默示的保证或条件。有关许可证项下具体权限及限制的规定，请参阅对应许可证正文。';
    }
    if (norm.includes('Science Plugin use cases, including demos')) {
        return '你可以访问官方网站查看科学插件的真实应用演示与案例解析：https://antigravity.google/use-cases/science';
    }
    if (norm.includes('package manager to handle dependencies') && norm.includes('Science Plugin')) {
        return '我们采用 uv 高速包管理器来统一管理环境依赖。首次在科学套件中调用扩展时，智能体会主动申请安装 uv，安装完毕后即可正常处理科研任务。首次安装完成后建议重启一次客户端。';
    }
    if (norm.includes('customize an existing extension or create a new extension') && norm.includes('Science Plugin installation directory')) {
        return '如果你想定制现有扩展或创建自己的新扩展，切记不要直接修改科学插件安装目录内的文件，否则插件更新时修改会被直接覆盖。建议将自定义或修改后的扩展保存在个人扩展目录中，例如个人技能目录：';
    }

    // 4. Google Cloud Developer 实战引导与安全审查穿透
    if (norm.includes('situation where you\'re bootstrapping a new project') || norm.includes('With the google-cloud-developer plugin installed')) {
        return '要了解本插件如何运作，设想你在编写脚本时需要从零初始化一个新项目。安装 google-cloud-developer 插件后，你可以向智能体提问：';
    }
    if (norm.includes('I\'m brand new to this platform') || norm.includes('call the APIs as a service identity instead of as me')) {
        return '“我是这个云平台的新手，需要创建账号并配置好首个绑定了结算账单的项目。之后，我需要为本地电脑配置认证，以便我编写的脚本能以服务账号而非我个人身份来调用 API。”';
    }
    if (norm.includes('Environment awareness') || norm.includes('silently runs background checks against your live environment')) {
        return '1. **环境感知**: 智能体会静默检查你当前的真实运行环境，确认 CLI 命令行工具是否可用，并探查可能已存在的云项目或组织架构。';
    }
    if (norm.includes('Review: The agent considers IAM best practices') || norm.includes('accidental key leaks or git commits')) {
        return '2. **安全审查**: 智能体遵循 IAM 权限最佳实践，主动规避提示词中可能引入的安全风险（如密钥意外泄露或被误提交到 git）。';
    }
    if (norm.includes('Interaction with guardrails') || norm.includes('outlines a workflow roadmap and offers to act on those steps')) {
        return '3. **带安全防护的交互**: 智能体会先梳理出清晰的操作路线图，在对任何云端资源进行修改前，先征得你的确认与授权。';
    }
    if (norm.includes('google-cloud-discovery.md') || norm.includes('Always-on routing map that guides the agent')) {
        return '常驻路由规则：当任务超出基础包范围时，智能引导智能体发现并建议更专业的专属技能（如 gke-*、agent-platform-*、google-cloud-waf-* 等）。';
    }

    // 5. Gemini API 细粒度叶子切片与无缝拼合
    if (norm === 'Build applications with the' || norm === 'Build applications with the ') {
        return '';
    }
    if (norm.includes('Covers text generation, stateful multi-turn chat') || norm.includes('migrations from generateContent')) {
        return '调用官方 Gemini 模型的全能开发助手。无论是写文本、多轮对话、流式输出、调用外部函数、返回 JSON 结构化数据，还是生成图片、语音合成以及从旧版 SDK 迁移代码，全都能搞定。';
    }
    if (norm.startsWith('Build low-latency, bidirectional voice and video applications over WebSockets with the')) {
        return '基于 WebSockets 与 ';
    }
    if (norm.includes('Covers real-time audio/video streaming, background reasoning') || norm.includes('asynchronous non-blocking tool calls, real-time transcription')) {
        return '实时双向语音视频交互开发。基于 WebSocket 与 Gemini Live 接口，专门用来做低延迟的语音对话、实时画面解析、即时同声传译和语音智能体。';
    }
    if (norm.includes('Generate and edit videos with Gemini Omni Flash') || norm.includes('first-and-last-frame transitions')) {
        return '用 Gemini Omni Flash 模型生成和精修视频。支持文本生成视频、首尾关键帧过渡平滑补全、以图生视频以及对现有视频画面进行延伸扩展。';
    }
    if (norm.includes('gemini-api-docs') || norm.includes('Provides gemini_search_docs')) {
        return 'gemini-api-docs (https://gemini-api-docs-mcp.dev): 提供官方文档检索工具，让智能体可以直接查阅 Gemini API 权威文档，无需手动翻网页。';
    }
    if (norm === ': Set the' || norm === ': Set the ' || norm.startsWith(': Set the')) {
        return '：请在系统环境变量中配置 ';
    }
    if (norm.includes('environment variable with a key from')) {
        return ' 环境变量，密钥可前往 ';
    }

    // 6. 提示词模版穿透匹配 (全部 42+ 条，使用预编译数组零 GC)
    for (let i = 0; i < _MGGA_PROMPTS_ENTRIES.length; i++) {
        const enP = _MGGA_PROMPTS_ENTRIES[i][0];
        if (norm.includes(enP) || (stripped.length > 25 && enP.includes(stripped))) {
            return '“' + _MGGA_PROMPTS_ENTRIES[i][1] + '”';
        }
    }

    // 7. 全量 148 技能特征指纹穿透匹配 (使用预编译数组零 GC)
    for (let j = 0; j < _MGGA_SKILL_SIG_ENTRIES.length; j++) {
        const signature = _MGGA_SKILL_SIG_ENTRIES[j][1];
        if (signature && signature.length >= 20 && (norm.startsWith(signature) || stripped.startsWith(signature))) {
            return ALL_148_SKILLS_PLAIN[_MGGA_SKILL_SIG_ENTRIES[j][0]];
        }
    }

    return null;
};

// [A-18] 已移除冲突官方 2.38.0 body[data-agy-theme] :root 的旧版 Liquid Glass CSS 覆盖块；仅保留热注入残余清理
(function cleanupLegacyLiquidGlass() {
    if (typeof document === 'undefined') return;
    try {
        var old = document.getElementById('mgga-macos-liquid-glass');
        if (old && old.parentNode) old.parentNode.removeChild(old);
    } catch (e) { void e; }
})();


/* ============================================================
 * MGGA 补丁 · 漏翻补全（2026-10-20）
 * 由「漏翻扫描器」定位出的漏网文案，追加到外挂字典。
 * 特性：
 *   1) 只做增量 Object.assign，不覆盖原字典任何一条
 *   2) PREFIX 钩子做链式兜底，不破坏原有 PREFIX 逻辑
 *   3) 不含任何用户项目名/会话名，避免误翻你自己的数据
 * 回滚：删掉本段即可。
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (!W.__MGGA_LIVE_DICT) W.__MGGA_LIVE_DICT = {};

    Object.assign(W.__MGGA_LIVE_DICT, {
        // --- 菜单 / 命令面板 ---
        "Command Palette": "命令面板",
        "Command palette": "命令面板",
        "Open Command Palette": "打开命令面板",
        "Docs": "文档",
        "Documentation": "文档",
        "Keyboard Shortcuts": "键盘快捷键",
        "Toggle Developer Tools": "切换开发者工具",
        "Reload Window": "重新加载窗口",
        "Quit": "退出",

        // --- 项目 ---
        "Create Project": "创建项目",
        "Create New Project": "新建项目",
        "New Project": "新建项目",
        "Project options": "项目选项",
        "Project settings": "项目设置",
        "Open Project": "打开项目",
        "Remove from Project": "从项目中移除",

        // --- 会话 ---
        "New Conversation in Project": "在项目中新建会话",
        "New Conversation": "新建会话",
        "Search Conversations": "搜索会话",
        "Archive conversation": "归档会话",
        "Archive Conversation": "归档会话",
        "Unarchive conversation": "取消归档",
        "Pin conversation": "置顶会话",
        "Unpin conversation": "取消置顶",
        "Pinned Conversations": "置顶会话",
        "Pinned Actions": "置顶操作",
        "Rename conversation": "重命名会话",
        "Delete conversation": "删除会话",
        "Duplicate conversation": "复制会话",
        "Share conversation": "分享会话",

        // --- 通用操作 ---
        "Go Back": "后退",
        "Go Forward": "前进",
        "More options": "更多选项",
        "More actions": "更多操作",
        "More actions for Gemini API": "Gemini API 的更多操作",
        "See less": "收起",
        "See more": "展开更多",
        "Show less": "收起",
        "Show more": "展开更多",
        "Display Options": "显示选项",
        "Open IDE": "打开 IDE",
        "Copy": "复制",
        "Copied": "已复制",
        "Retry": "重试",
        "Cancel": "取消",
        "Confirm": "确认",
        "Close": "关闭",
        "Refresh": "刷新",
        "Reset": "重置",
        "Loading": "加载中",
        "Loading...": "加载中...",
        "No results": "无结果",

        // --- 用量 / 统计 ---
        "Context usage": "上下文用量",
        "Context Usage": "上下文用量",
        "Token usage": "Token 用量",
        "Usage": "用量",
        "tokens": "tokens",
        "tokens used": "已用 tokens",
        "Context window": "上下文窗口",

        // --- 插件 / 技能 ---
        "Plugin details": "插件详情",
        "Plugin metadata": "插件元数据",
        "Plugin Marketplace": "插件市场",
        "Mcp Tools": "MCP 工具",
        "MCP Tools": "MCP 工具",
        "MCP Server": "MCP 服务",
        "Install Plugin": "安装插件",
        "Plugin not found": "未找到插件"
    });

    // ---- 动态文案：链式接管，不破坏原有 PREFIX ----
    var prevPrefix = W.__MGGA_LIVE_PREFIX;
    W.__MGGA_LIVE_PREFIX = function (text) {
        var r = null;
        if (typeof prevPrefix === 'function') {
            try {
                r = prevPrefix(text);
            } catch (e) {
                r = null;
            }
        }
        if (r) return r;

        var m;
        // Mcp Tools: 748 tokens
        if ((m = /^Mcp Tools:\s*([\d,]+)\s*tokens$/i.exec(text))) {
            return 'MCP 工具：' + m[1] + ' tokens';
        }
        // Skills: 563 tokens
        if ((m = /^Skills:\s*([\d,]+)\s*tokens$/i.exec(text))) {
            return '技能：' + m[1] + ' tokens';
        }
        // Show 3 breakdowns
        if ((m = /^Show (\d+) breakdowns?$/i.exec(text))) {
            return '展开 ' + m[1] + ' 项明细';
        }
        // Hide 3 breakdowns
        if ((m = /^Hide (\d+) breakdowns?$/i.exec(text))) {
            return '收起 ' + m[1] + ' 项明细';
        }
        // Opens external link: https://...
        if ((m = /^Opens external link:\s*(.+)$/i.exec(text))) {
            return '打开外部链接：' + m[1];
        }
        // Context usage: 45%
        if ((m = /^Context usage:\s*(.+)$/i.exec(text))) {
            return '上下文用量：' + m[1];
        }
        // 带省略号的通用处理
        if (/\.\.\.$/.test(text)) {
            var base = text.slice(0, -3).trim();
            if (W.__MGGA_LIVE_DICT[base]) return W.__MGGA_LIVE_DICT[base] + '...';
        }
        return null;
    };
})();


/* ============================================================
 * MGGA 补丁 · 第二轮（命令面板 / 标签页 / 快捷键）
 * 2026-10-20 21:45
 * 同样只做增量，不含任何用户项目名/会话名。
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (!W.__MGGA_LIVE_DICT) W.__MGGA_LIVE_DICT = {};

    Object.assign(W.__MGGA_LIVE_DICT, {
        // --- 命令面板本体 ---
        "Search for commands...": "搜索命令...",
        "Search for commands": "搜索命令",
        "Type a command": "输入命令",
        "No commands found": "未找到命令",

        // --- 命令项：会话 ---
        "Open Conversation History": "打开会话历史",
        "Open Conversation Picker": "打开会话选择器",
        "Select Next Conversation": "下一个会话",
        "Select Previous Conversation": "上一个会话",
        "Split Conversation Horizontally": "水平拆分会话",
        "Split Conversation Vertically": "垂直拆分会话",
        "Mark All as Read": "全部标记为已读",
        "Mark as Read": "标记为已读",
        "Mark as Unread": "标记为未读",

        // --- 命令项：项目 ---
        "Open Project Picker": "打开项目选择器",
        "Open Recent": "最近打开",
        "New Window": "新建窗口",

        // --- 命令项：标签页 ---
        "Close Tab": "关闭标签页",
        "Close All Tabs": "关闭全部标签页",
        "Close Other Tabs": "关闭其他标签页",
        "Reopen Closed Tab": "重新打开标签页",
        "New Tab": "新建标签页",
        "Next Tab": "下一个标签页",
        "Previous Tab": "上一个标签页",

        // --- 命令项：文件夹 / 树 ---
        "Collapse All Folders": "折叠全部文件夹",
        "Expand All Folders": "展开全部文件夹",
        "Collapse All": "全部折叠",
        "Expand All": "全部展开",
        "Collapse": "折叠",
        "Expand": "展开",

        // --- 命令项：快捷键 / 主题 ---
        "Open Keyboard Shortcuts": "打开键盘快捷键",
        "Keyboard Shortcuts": "键盘快捷键",
        "Toggle Between Light/Dark Themes": "切换浅色 / 深色主题",
        "Toggle Theme": "切换主题",
        "Light Theme": "浅色主题",
        "Dark Theme": "深色主题",
        "Use System Theme": "跟随系统主题",

        // --- 命令项：其他 ---
        "Download Diagnostics": "下载诊断信息",
        "File Picker": "文件选择器",
        "Scheduled Tasks": "定时任务",
        "Open Settings": "打开设置",
        "Open Preferences": "打开首选项",
        "Toggle Sidebar": "切换侧边栏",
        "Toggle sidebar": "切换侧边栏",
        "File path breadcrumbs": "文件路径导航",
        "Toggle Panel": "切换面板",
        "Toggle Full Screen": "切换全屏",
        "Zoom In": "放大",
        "Zoom Out": "缩小",
        "Actual Size": "实际大小",
        "Reset Zoom": "重置缩放",
        "Sign Out": "退出登录",
        "Sign In": "登录",
        "Export": "导出",
        "Import": "导入",
        "Find": "查找",
        "Replace": "替换",
        "Undo": "撤销",
        "Redo": "重做",
        "Cut": "剪切",
        "Paste": "粘贴",
        "Select All": "全选",
        "Delete": "删除",
        "Rename": "重命名",
        "Duplicate": "复制一份",
        "Move": "移动",
        "Edit": "编辑",
        "Save": "保存",
        "Apply": "应用",
        "Done": "完成",
        "Skip": "跳过",
        "Next": "下一步",
        "Back": "上一步",
        "Finish": "完成"
    });
})();


/* ============================================================
 * MGGA 补丁 · 第三轮（会话页实测残留，2026-10-20 22:02）
 * 依据：CDP 抓当前会话页，27 条英文中剔除用户数据后的真实 UI 文案
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (!W.__MGGA_LIVE_DICT) W.__MGGA_LIVE_DICT = {};

    Object.assign(W.__MGGA_LIVE_DICT, {
        // --- 会话页残留 ---
        "No more older messages": "没有更早的消息了",
        "No older messages": "没有更早的消息",
        "Conversation Log": "会话日志",
        "Ask anything, @ to mention, / for actions": "输入任何问题，@ 引用内容，/ 触发操作",
        "Ask anything...": "输入任何问题...",

        // --- 思考档位 ---
        "High": "高",
        "Medium": "中",
        "Low": "低",
        "Thinking": "思考中",
        "Thinking...": "思考中...",

        // --- 加载 / 分页 ---
        "Load more": "加载更多",
        "Loading more": "正在加载更多",
        "Show older": "显示更早的",
        "Retry": "重试",
        "Failed": "失败",
        "Error": "错误",
        "Warning": "警告",
        "Success": "成功",
        "Completed": "已完成",
        "In progress": "进行中",
        "Queued": "排队中",
        "Cancelled": "已取消",
        "Stopped": "已停止",
        "Running": "运行中",
        "Idle": "空闲"
    });

    // 动态时长与时间戳（链式兜底，不破坏前两轮的 PREFIX）
    var prevPrefix = W.__MGGA_LIVE_PREFIX;
    W.__MGGA_LIVE_PREFIX = function (text) {
        var r = null;
        if (typeof prevPrefix === 'function') {
            try {
                r = prevPrefix(text);
            } catch (e) {
                r = null;
            }
        }
        if (r) return r;

        var m;
        // Thought for 9s
        if ((m = /^Thought for\s+(.+)$/i.exec(text))) {
            return '思考了 ' + m[1].trim();
        }
        // Worked for 1s / 38s / 2m
        if ((m = /^Worked for\s+(.+)$/i.exec(text))) {
            return '工作了 ' + m[1].trim();
        }
        // Ran for 5s
        if ((m = /^Ran for\s+(.+)$/i.exec(text))) {
            return '运行了 ' + m[1].trim();
        }
        // 1h ago / 55m ago / 2d ago / 30s ago
        if ((m = /^(\d+)\s*(s|m|h|d)\s+ago$/i.exec(text))) {
            var unit = { s: '秒', m: '分钟', h: '小时', d: '天' }[m[2].toLowerCase()];
            return m[1] + ' ' + unit + '前';
        }
        // Just now / a moment ago
        if (/^(just now|a moment ago)$/i.test(text)) {
            return '刚刚';
        }
        // Yesterday
        if (/^yesterday$/i.test(text)) {
            return '昨天';
        }
        // X files changed / 1 file changed
        if ((m = /^(\d+)\s+files?\s+changed$/i.exec(text))) {
            return m[1] + ' 个文件变更';
        }
        // X tasks running
        if ((m = /^(\d+)\s+tasks?\s+running$/i.exec(text))) {
            return m[1] + ' 个任务正在执行';
        }
        // X tasks completed
        if ((m = /^(\d+)\s+tasks?\s+completed$/i.exec(text))) {
            return m[1] + ' 个任务已完成';
        }
        // X tasks failed
        if ((m = /^(\d+)\s+tasks?\s+failed$/i.exec(text))) {
            return m[1] + ' 个任务执行失败';
        }
        // ... finished
        if ((m = /^(.+?)\s+finished$/i.exec(text))) {
            var prefixPart = m[1].trim();
            if (/^run smoke test$/i.test(prefixPart)) return '冒烟测试已完成';
            return prefixPart + ' 已完成';
        }
        // Edited file / Edited files
        if (/^edited files?$/i.test(text)) {
            return '已编辑文件';
        }
        // 9 seconds / 2 minutes（纯时长）
        if ((m = /^(\d+)\s*(seconds?|secs?|minutes?|mins?|hours?|days?)$/i.exec(text))) {
            var u2 = /sec/i.test(m[2]) ? '秒' : /min/i.test(m[2]) ? '分钟' : /hour/i.test(m[2]) ? '小时' : '天';
            return m[1] + ' ' + u2;
        }
        return null;
    };
})();


/* ============================================================
 * MGGA 补丁 · 第四轮（输入区 aria-label，2026-10-20 22:07）
 * 说明：这批是 aria-label / title，视觉不可见，但会被
 *       屏幕阅读器朗读，补齐后无障碍朗读也是中文。
 * 刻意不包含：Gemini 3.8 Flash（模型品牌名，不翻）
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (!W.__MGGA_LIVE_DICT) W.__MGGA_LIVE_DICT = {};

    Object.assign(W.__MGGA_LIVE_DICT, {
        "Add context": "添加上下文",
        "Message input": "消息输入框",
        "Record voice memo": "录制语音备忘",
        "Select Environment": "选择环境",
        "Typeahead menu": "输入建议菜单",
        "Select a model": "选择模型",
        "Select a project": "选择项目",
        "Open settings": "打开设置",
        "Close dialog": "关闭对话框",
        "Scrollable region": "可滚动区域"
    });

    var prevPrefix = W.__MGGA_LIVE_PREFIX;
    W.__MGGA_LIVE_PREFIX = function (text) {
        var r = null;
        if (typeof prevPrefix === 'function') {
            try {
                r = prevPrefix(text);
            } catch (e) {
                r = null;
            }
        }
        if (r) return r;

        var m;
        // Select model, current: Gemini 3.8 Flash High
        if ((m = /^Select model,\s*current:\s*(.+)$/i.exec(text))) {
            return '选择模型，当前：' + m[1].trim();
        }
        // Select project, current: xxx
        if ((m = /^Select project,\s*current:\s*(.+)$/i.exec(text))) {
            return '选择项目，当前：' + m[1].trim();
        }
        // Agent permissions preset selector, current: Turbo
        if ((m = /^Agent permissions preset selector,\s*current:\s*(.+)$/i.exec(text))) {
            return '智能体权限预设选择器，当前：' + m[1].trim();
        }
        // More actions for xxx
        if ((m = /^More actions for\s+(.+)$/i.exec(text))) {
            return m[1].trim() + ' 的更多操作';
        }
        // Opens external link: url
        if ((m = /^Opens external link:\s*(.+)$/i.exec(text))) {
            return '打开外部链接：' + m[1].trim();
        }
        return null;
    };
})();


/* ============================================================
 * MGGA 补丁 · 第五轮（存量词库接入，2026-10-20 22:10）
 * 来源: data/master_dict.json 清洗后可用条目
 * 规则: 运行时判断，已存在的键一律跳过（运行时优先，绝不覆盖）
 * 已剔除: 裸ID(skill/plugin)、长句段落、markdown脏键、超长译文
 * 回滚: git revert 或删除本段
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (!W.__MGGA_LIVE_DICT) W.__MGGA_LIVE_DICT = {};
    var SRC = {
        "File": "文件",
        "View": "视图",
        "Window": "窗口",
        "Copy code": "复制代码",
        "At mention code block": "引用此代码块",
        "Environment": "运行环境",
        "Environments": "运行环境列表",
        "Current environment": "当前运行环境",
        "Plugins": "插件",
        "Type": "输入",
        "and select": "并选择",
        "to have the agent generate a plan.": "让智能体为你生成行动规划。",
        "Tokens": "Token 统计",
        "Delete plugin": "删除插件",
        "Danger Zone": "危险操作区域",
        "Delete Project": "删除当前项目",
        "Permanently delete": "永久删除",
        "Project": "当前项目",
        "Account": "账号与订阅",
        "Manage your plan, credentials, and general preferences.": "管理你的订阅方案、凭据以及常规偏好。",
        "Enable Telemetry": "启用遥测",
        "Marketing Emails": "营销邮件",
        "Receive product updates, tips, and promotions from Google Antigravity via email.": "通过电子邮件接收 Google Antigravity 的产品更新、使用技巧与优惠资讯。",
        "Your Plan:": "当前计划:",
        "Google AI Pro": "Google AI Pro 专业版",
        "You can upgrade to a Google AI Ultra plan to receive higher rate limits.": "你可以升级至 Google AI Ultra 计划以获取更高的并发与速率配额。",
        "Upgrade": "升级计划",
        "Email": "电子邮箱",
        "By using this app, you agree to its": "使用本客户端即表示你同意其",
        "Terms of Service": "服务条款",
        "Execution": "执行策略",
        "Configure agent execution, queued message delivery, and permissions.": "配置智能体执行流程、排队消息发送方式与权限策略。",
        "Queued Messages": "排队消息设置",
        "Configure when follow-up messages are sent.": "配置后续追加消息的发送时机。",
        "Queue until after the current turn.": "在当前轮次结束前保持排队。",
        "Queue": "排队等待",
        "Interrupt the agent and send immediately.": "打断智能体并立即发送。",
        "Send Immediately": "立即发送",
        "Keyboard shortcuts": "键盘快捷键",
        "Modified in": "修改于",
        "Tool Permissions": "工具执行权限",
        "Modify permissions for file, terminal, and MCP tools.": "修改文件、终端和 MCP 工具的执行权限。",
        "Network Permissions": "网络访问权限",
        "Terminal & Tooling Permissions": "终端与工具箱权限",
        "Browser": "浏览器代理",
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
        "Configure the browser subagent. It requires": "配置网页浏览器子代理。此功能需要安装",
        "to be installed.": "方可运行。",
        "Browser Javascript Execution Policy": "浏览器 JavaScript 执行策略",
        "Browser Actuation Rules": "浏览器操作规则",
        "Configure allowed and denied URLs for browser actuation.": "配置浏览器操作允许和禁止访问的目标 URL 列表。",
        "Configure the agent's visual theme and display preferences.": "配置智能体的视觉主题风格与界面显示偏好。",
        "Configure editor-specific behaviors and shortcuts.": "配置代码编辑器的专属行为与快捷键映射。",
        "Jetski Chat": "Jetski 内部协同聊天",
        "Configure a chat bot so you can use Jetski directly from Google Chat.": "配置聊天机器人，以便直接在 Google Chat 中使用 Jetski。",
        "Setup": "立即配置",
        "Bot Name": "机器人名称",
        "Enter bot name (optional)": "请输入机器人名称 (可选)",
        "Avatar URL": "头像图片链接",
        "Enter avatar URL (optional)": "请输入头像图片链接 (可选)",
        "Setup Jetski Chat": "配置 Jetski 聊天",
        "Configure default behaviors, skills, and MCP servers.": "配置默认行为规范、技能库与 MCP 服务器。",
        "Steps to reproduce the issue": "复现步骤",
        "Expected behavior": "预期行为",
        "Actual behavior": "实际行为",
        "Any error messages": "错误提示信息",
        "Any relevant information": "其他相关信息",
        "Describe the bug you encountered...": "请在此描述你遭遇的异常或缺陷...",
        "Steps to Reproduce": "复现步骤",
        "Please list the steps to reproduce the issue": "请列出复现该问题的详细步骤",
        "Attach a screenshot (optional)": "附加屏幕截图 (可选)",
        "Attach Antigravity server logs": "附加 Antigravity 服务端运行日志",
        "Send feedback as": "作为该账号发送反馈:",
        "Visit": "访问",
        "to ask for content changes for legal reasons.": "因法律事宜申请内容变更。",
        "Keyboard shortcuts for quick navigation and control.": "用于快速导航与交互控制的键盘快捷键一览。",
        "Open File Search": "打开文件搜索",
        "Focus Input": "聚焦输入框",
        "Regroup Google3 Chats": "重新汇聚 Google3 会话",
        "Google3 chats will be regrouped into their workspaces in the sidebar.": "Google3 聊天记录将重新归组到侧边栏对应的独立工作区中。",
        "This migration may mess up your settings, chats, and sidebar.": "此迁移可能会影响你的部分设置、历史会话与侧边栏布局。",
        "Follow the guide at": "请参考指引文档",
        "to back up your data and run the migration.": "以备份数据并执行迁移。",
        "For help, visit": "如需获取帮助，请访问",
        "or join the": "或加入",
        "chat space": "讨论空间",
        "uv": "Python 超快速包管理工具 uv 检测与自动安装，确保依赖环境准备就绪。",
        "Good response": "回答得好",
        "Bad response": "回答得不好",
        "Send message": "发送消息",
        "Load older messages": "加载历史消息",
        "See all": "查看全部",
        "Edited file": "已编辑文件",
        "Edited file >": "已编辑文件",
        "Explored": "已探索",
        "Explored file": "已探索相关文件",
        "Canceled": "已取消",
        "Running scan": "正在扫描",
        "No more older messages, showing 12 of 12": "已显示全部 12 条历史消息",
        "Settings": "设置",
        "General": "常规设置",
        "Models & Usage": "模型与配额用量",
        "Models": "模型管理",
        "Appearance": "外观与主题",
        "Theme": "界面主题",
        "Dark": "深色模式",
        "Light": "浅色模式",
        "System": "跟随系统",
        "Keybindings": "键盘快捷键",
        "Terminal": "终端配置",
        "MCP Servers": "MCP 协议服务",
        "Telemetry": "遥测与数据分析",
        "Privacy": "隐私设置",
        "About": "关于 Antigravity",
        "Version": "当前版本",
        "Allow Antigravity to collect anonymous usage data to help improve the product.": "允许 Antigravity 收集匿名使用数据以帮助改进产品体验。",
        "Enable telemetry": "启用匿名遥测",
        "Default Model": "默认推荐模型",
        "Choose the primary model used for new conversations.": "选择用于新建会话的核心主模型。",
        "Custom Instructions": "用户自定义提示词 / 指令",
        "Add custom instructions for the agent to follow in every conversation.": "配置全局自定义系统指令，智能体将在每一个会话中严格遵守。",
        "Workspace Directory": "默认工作区目录",
        "Select the root directory for your projects and workspaces.": "选择你的项目与工作区根存储路径。",
        "Font Size": "字体大小",
        "Line Height": "行高",
        "Editor Settings": "内置编辑器配置",
        "Zoom Level": "界面缩放级别",
        "Check for Updates": "检查客户端更新",
        "Update Available": "有可用更新",
        "Downloading Update": "正在下载更新",
        "Install Update": "安装更新",
        "Installing Update": "正在安装更新",
        "Restart to Update": "重启以更新",
        "Automatically download and install updates": "自动下载并安装最新更新",
        "Clear Cache": "清除本地运行缓存",
        "Clear all cached data and restart the application.": "清除所有本地临时缓存并重启客户端应用程序。",
        "Restart Application": "重启客户端",
        "Save Changes": "保存更改",
        "Reset to Defaults": "恢复默认设置",
        "Model Pool": "模型池配额",
        "Remaining": "剩余",
        "Reset countdown": "重置倒计时",
        "Resets in": "倒计时重置于",
        "Weekly Quota": "每周配额",
        "Rolling Quota": "周期动态配额",
        "Standard Models": "标准官方模型",
        "Advanced Models": "高阶思考模型",
        "Reasoning Effort": "思考深度等级",
        "Thinking Level": "思维推理深度",
        "Search settings...": "搜索设置项...",
        "Search keybindings...": "搜索快捷键...",
        "No settings found": "未找到匹配的设置项",
        "Pin": "置顶",
        "Unpin": "取消置顶",
        "Mark Unread": "标记为未读",
        "Mark Read": "标记为已读",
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
        "Conversation History": "会话历史",
        "Automations": "自动化",
        "Customizations": "自定义扩展",
        "Customization": "自定义扩展",
        "Marketplace": "扩展插件市场",
        "Search customizations...": "搜索自定义扩展与插件...",
        "Build with Google": "基于 Google 开发者生态构建",
        "s source. Nothing below is active until you install it.": "这是该插件源代码的预览。在完成安装前，以下所有功能均未激活。",
        "s included": "包含内容",
        "s data ecosystem.": "此插件为在 Google Cloud 上工作的数据工程师与数据库专家提供专属技能集。它扮演专家级助手，支持你在编码智能体中使用自然语言构架复杂数据管道、通过 dbt 进行数据转换、编写 Spark 与 BigQuery SQL Notebooks，并在 GCP 数据生态中编排端到端工作流。",
        "s backend, AI, and operational infrastructure.": "基于 Firebase 的全栈后端、AI 能力与运维基础设施，快速原型设计、全栈构建并运行深受用户喜爱的现代应用程序。",
        "s on my calendar today? Flag any conflicts": "今天我的日历有哪些日程？标记出所有冲突事项",
        "s launch review": "在周五的发布评审会前锁定一段专注工作时间",
        "s budget and share it with Alex": "查找上季度的预算报告并将其共享给 Alex",
        "s design exports into the Launch folder": "将本周导出的设计稿归档移动到 Launch 文件夹",
        "s ready to publish to Google Play.": "对我的应用进行全方位测试，确保符合 Google Play 上架发布标准",
        "Build applications with the": "使用",
        "Set the GEMINI_API_KEY environment variable with a key from": "请配置 GEMINI_API_KEY 环境变量，密钥请前往",
        "GitHub Repository (google-gemini/gemini-skills)": "GitHub 开源仓库 (google-gemini/gemini-skills)",
        "Read and write your Google Docs. Summarize any doc from its link, draft": "阅读与编写 Google 办公文档。支持通过文档链接总结内容、起草新文档",
        "Google Cloud Developer plugin": "Google Cloud 开发者官方插件",
        "This plugin bundles curated Agent Skills, routing rules, and configuration for": "本插件集成了专为 Google Cloud 定制的智能体技能、路由规则及最佳实践配置",
        "s Included": "包含内容",
        "First-project onboarding, account setup, and billing configuration.": "新手首个云项目上手、账号初始化及结算账号关联配置。",
        "Grounded retrieval of official Google documentation.": "基于 Google 官方权威技术文档的精准知识检索。",
        "re bootstrapping a": "想要了解本插件的工作机制，不妨设想一个从零初始化云端项目的真实场景",
        "s official developer": "为你的智能体配备直连 Google 跨平台官方开发者权威知识库的能力",
        "Using the Google Developer Knowledge API and MCP server requires a Google Cloud": "调用 Google Developer Knowledge API 与 MCP 服务需要绑定 Google Cloud 凭据",
        "Enable the API on your Google Cloud project using the": "请在你的 Google Cloud 控制台中启用对应 API 服务：",
        "The bundled `google-developer-knowledge` MCP server configuration uses local": "内置的 google-developer-knowledge MCP 服务配置优先使用本地凭据",
        "Google Cloud Application Default Credentials (`google_credentials`)": "Google Cloud 应用默认凭据 (google_credentials / ADC)",
        "Alternatively, create an API key in the": "或者，前往 Google Cloud 凭据控制台创建一个专属 API 密钥：",
        "REST API fallback:": "REST API 降级后备方案：",
        "To authenticate the remote MCP server directly with an API key instead of ADC,": "若要直接使用 API 密钥而非 ADC 凭据鉴权远程 MCP 服务，",
        "Remote MCP Server (`google-developer-knowledge`)": "远程 MCP 协议服务 (google-developer-knowledge)",
        "Agent Skill (`retrieving-developer-knowledge`)": "智能体技能 (retrieving-developer-knowledge)",
        "Open Folder": "打开文件夹",
        "Recent Projects": "最近项目",
        "Close Window": "关闭窗口",
        "Close Project": "关闭项目",
        "Close Folder": "关闭文件夹",
        "Save As...": "另存为...",
        "Save All": "全部保存",
        "Preferences": "首选项",
        "Check for Updates...": "检查更新...",
        "About Antigravity": "关于 Antigravity",
        "Release Notes": "版本说明",
        "Report Issue": "报告问题",
        "Search files...": "搜索文件...",
        "Next Aux Pane Tab": "下一个辅助面板标签",
        "Previous Aux Pane Tab": "上一个辅助面板标签",
        "Close Aux Pane Tab": "关闭辅助面板标签",
        "Toggle Aux Pane": "切换辅助面板",
        "Focus Aux Pane": "聚焦辅助面板",
        "Pin This Conversation": "置顶此会话",
        "Unpin This Conversation": "取消置顶此会话",
        "Mark This Conversation as Unread": "标记此会话为未读",
        "Mark This Conversation as Read": "标记此会话为已读",
        "Rename This Conversation": "重命名此会话",
        "Archive This Conversation": "归档此会话",
        "Unarchive This Conversation": "取消归档此会话",
        "Delete This Conversation": "删除此会话",
        "Copy Conversation Markdown": "复制会话 Markdown",
        "Copy Conversation Link": "复制会话链接",
        "Copy Conversation ID": "复制会话 ID",
        "Find in Conversation": "在会话中查找",
        "Toggle Model Selector": "切换模型选择器",
        "Toggle Voice Recording": "切换语音录制",
        "Toggle Overview Panel": "切换概览面板",
        "Toggle File Tree": "切换文件树",
        "Toggle Artifacts": "切换工件面板",
        "Toggle Browser": "切换内置浏览器",
        "Toggle Terminal": "切换终端",
        "Toggle Settings": "切换设置",
        "Quick Open": "快速打开",
        "Enter Full Screen": "进入全屏",
        "Exit Full Screen": "退出全屏",
        "Minimize": "最小化",
        "Maximize": "最大化",
        "Bring All to Front": "全部置顶",
        "Cycle Through Windows": "在窗口间轮换",
        "Reload": "重新加载",
        "Force Reload": "强制重新加载",
        "Clear Cache and Reload": "清除缓存并重新加载",
        "Sidebar": "侧边栏",
        "Customize Sections": "自定义分区",
        "Subagents": "子智能体",
        "now": "刚刚",
        "just now": "刚刚",
        "Take Over Project Understanding": "接管项目理解",
        "Stop execution": "停止执行",
        "User message": "用户消息",
        "Agent response": "智能体回复",
        "Undo to this point": "撤销到此处",
        "Scroll to Bottom": "滚动到底部",
        "Cancel (Ctrl+D)": "取消 (Ctrl+D)",
        "Close Open File": "关闭打开的文件",
        "New tab": "新建标签页",
        "File Viewer header": "文件查看器标题栏",
        "File Viewer": "文件查看器",
        "Workspace": "工作区",
        "Maximize Pane": "最大化面板",
        "Toggle Auxiliary Pane": "切换辅助面板",
        "Working": "正在运行",
        "Working...": "正在运行...",
        "Turbo": "极速 (Turbo)",
        "“Search customizations...”": "搜索自定义扩展与插件...",
        "“s source. Nothing below is active until you install it.”": "这是该插件源代码的预览。在完成安装前，以下所有功能均未激活。",
        "“JavaScript / TypeScript:”": "JavaScript / TypeScript 环境:",
        "“Google Antigravity SDK”": "Google Antigravity 智能体 SDK",
        "“Google Developer Knowledge”": "Google 官方开发者知识库",
        "“Google Cloud Developer”": "Google Cloud 开发者中心",
        "“Check availability, schedule events, and RSVP.”": "查看日程闲忙状态、智能排期日程会议并答复日程邀请。",
        "“Read, draft, and edit docs.”": "阅读、起草、润色并编辑 Google 办公文档与技术草案。",
        "“Search, upload, download, and share files.”": "搜索、上传、下载与团队共享云端硬盘文件及目录。",
        "“Read, write, and format spreadsheets.”": "读取、编写并自动化格式化电子数据报表与数据透视表。",
        "“Read, edit, and export presentations.”": "阅读、编排排版、生成与导出演示文稿幻灯片。",
        "“s backend, AI, and operational infrastructure.”": "基于 Firebase 的全栈后端、AI 能力与运维基础设施，快速原型设计、全栈构建并运行深受用户喜爱的现代应用程序。",
        "“Using the Google Antigravity Python SDK to build AI agents”": "使用 Google Antigravity Python SDK 开发、编排与构建自主 AI 智能体与高阶扩展。",
        "“Integration skill and tools for Google Maps Platform APIs”": "Google Maps 地图平台官方 API 集成工具、路线规划与高精度位置定位服务技能集。",
        "“Curated collection of agent skills for science tasks.”": "专为科学计算、学术研究工作流与复杂数学计算定制的精选智能体技能集。",
        "“Keep your coding agent up to date with the latest web best practices.”": "让智能体实时掌握现代 Web 标准体系、性能模式与前沿最佳实践。",
        "“s on my calendar today? Flag any conflicts”": "今天我的日历有哪些日程？标记出所有冲突事项",
        "“s budget and share it with Alex”": "查找上季度的预算报告并将其共享给 Alex",
        "“s design exports into the Launch folder”": "将本周导出的设计稿归档移动到 Launch 文件夹",
        "“s ready to publish to Google Play.”": "对我的应用进行全方位测试，确保符合 Google Play 上架发布标准",
        "“memory-leak-debugging”": "诊断并修复 JavaScript/Node.js 应用程序中的内存泄漏问题。用于排查内存持续暴涨、OOM 崩溃报错以及借助 HeapSnapshot 堆快照与 memlab 分析内存占用。",
        "“gemini-omni-flash-api”": "使用 Interactions API 与 Gemini Omni Flash 进行生成式视频编辑，支持文生视频、首尾帧平滑转换、参考引导生成、视频无缝延展及配合 ffmpeg 的全套音视频管线处理。",
        "“finding-google-skills”": "按需从 Google 官方技能库中检索并匹配最佳技术选型指引（计算、存储、数据库、AI 模型服务等平台架构决策）。",
        "“google-cloud-recipe-auth”": "提供 Google Cloud 身份与访问管理 (IAM) 以及向云服务进行身份验证鉴权的权威最佳实践指南（涵盖 ADC 应用默认凭据与服务账号）。",
        "“google-cloud-recipe-onboarding”": "面向 Google Cloud 新手的全流程上手指引：涵盖新项目创建、结算账号关联、凭据初始化及首个云资源的一键验证部署。",
        "“retrieving-developer-knowledge”": "全天候检索并调阅 Google Cloud、AI/Gemini、Android、Chrome、Web、Flutter、Go 与 Firebase 官方权威技术文档与 API 规范。",
        "“Build applications with the”": "使用",
        "“Set the GEMINI_API_KEY environment variable with a key from”": "请配置 GEMINI_API_KEY 环境变量，密钥请前往",
        "“Gemini API Documentation in Google AI Studio”": "Google AI Studio 中的 Gemini API 官方文档",
        "“GitHub Repository (google-gemini/gemini-skills)”": "GitHub 开源仓库 (google-gemini/gemini-skills)",
        "“Read and write your Google Docs. Summarize any doc from its link, draft”": "阅读与编写 Google 办公文档。支持通过文档链接总结内容、起草新文档",
        "“Google Cloud Developer plugin”": "Google Cloud 开发者官方插件",
        "“This plugin bundles curated Agent Skills, routing rules, and configuration for”": "本插件集成了专为 Google Cloud 定制的智能体技能、路由规则及最佳实践配置",
        "“First-project onboarding, account setup, and billing configuration.”": "新手首个云项目上手、账号初始化及结算账号关联配置。",
        "“Grounded retrieval of official Google documentation.”": "基于 Google 官方权威技术文档的精准知识检索。",
        "“Authentication & Setup”": "身份认证与环境初始化",
        "“Enable the API on your Google Cloud project using the”": "请在你的 Google Cloud 控制台中启用对应 API 服务：",
        "“Choose one of the following authentication methods:”": "请选择以下任意一种身份认证方式：",
        "“The bundled `google-developer-knowledge` MCP server configuration uses local”": "内置的 google-developer-knowledge MCP 服务配置优先使用本地凭据",
        "“Google Cloud Application Default Credentials (`google_credentials`)”": "Google Cloud 应用默认凭据 (google_credentials / ADC)",
        "“Ensure your account has the **Service Usage Consumer**”": "确保你的账号已具备 Service Usage Consumer 权限角色",
        "“Alternatively, create an API key in the”": "或者，前往 Google Cloud 凭据控制台创建一个专属 API 密钥：",
        "“To authenticate the remote MCP server directly with an API key instead of ADC,”": "若要直接使用 API 密钥而非 ADC 凭据鉴权远程 MCP 服务，",
        "“Remote MCP Server (`google-developer-knowledge`)”": "远程 MCP 协议服务 (google-developer-knowledge)",
        "“Agent Skill (`retrieving-developer-knowledge`)”": "智能体技能 (retrieving-developer-knowledge)",
        "“firebase_ai_logic_basics”": "将 Firebase AI Logic (Gemini API) 接入 Web 应用的官方技能集。涵盖环境初始化、多模态推理、结构化数据输出与安全访问控制。",
        "“firebase_app_hosting_basics”": "通过 Firebase App Hosting 部署与运维全栈 Web 应用（Next.js、Angular SSR 服务端渲染）。支持配置 apphosting.yaml、管理密钥与自动化 CI/CD。",
        "“firebase_data_connect_basics”": "基于 PostgreSQL 构建并安全部署 Firebase SQL Connect (Firebase Data Connect) 关系型数据库后端。支持 Schema 建模、类型安全 SDK 生成与实时监听。",
        "“firebase_hosting_basics”": "部署与配置经典 Firebase 静态网站托管、单页应用 (SPA) 与微服务。支持自定义域名绑定、重定向规则与灰度预览频道管理。",
        "“firebase_remote_config_basics”": "管理 Firebase Remote Config 远程配置模版、功能灰度开关 (Feature Flags) 与多端分发策略。",
        "“firebase_security_rules_auditor”": "全面审计 Firebase (Firestore, Cloud Storage) 安全规则漏洞、越权提权风险与数据所有权校验。",
        "“firestore_rules_creation”": "专业设计、编写、重构与加固生产级 Cloud Firestore 安全访问规则 (firestore.rules)。",
        "“google-antigravity-sdk”": "使用 Google Antigravity (AGY) SDK 设计、开发与调试自主 AI 智能体与多智能体系统。",
        "“Customizing or creating extensions”": "自定义或创建扩展",
        "“Licensing & Disclaimer”": "开源协议与免责声明",
        "“JavaScript / TypeScript”": "JavaScript / TypeScript 环境",
        "“Node.js (latest LTS recommended).”": "Node.js 环境（建议安装最新的 LTS 长期支持版）。",
        "“Environment awareness”": "环境感知",
        "“Environment awareness:”": "环境感知:",
        "“Interaction with guardrails”": "带安全防护的交互",
        "“Interaction with guardrails:”": "带安全防护的交互:",
        "“Device & Emulator Management”": "真机与模拟器管理",
        "“Agent Skills Management”": "智能体技能管理",
        "“UI Layout Inspection & Screen Analysis”": "UI 布局检查与屏幕分析",
        "“Official Android Knowledge Base”": "官方 Android 知识库",
        "“Search automations...”": "搜索自动化任务...",
        "“No automations configured.”": "暂无已配置的自动化任务。",
        "“No automations configured”": "暂无已配置的自动化任务",
        "“Search for commands...”": "搜索命令...",
        "“Previous Aux Pane Tab”": "上一个辅助面板标签",
        "“Pin This Conversation”": "置顶此会话",
        "“Unpin This Conversation”": "取消置顶此会话",
        "“Mark This Conversation as Unread”": "标记此会话为未读",
        "“Mark This Conversation as Read”": "标记此会话为已读",
        "“Rename This Conversation”": "重命名此会话",
        "“Archive This Conversation”": "归档此会话",
        "“Unarchive This Conversation”": "取消归档此会话",
        "“Delete This Conversation”": "删除此会话",
        "“Copy Conversation Markdown”": "复制会话 Markdown",
        "“Copy Conversation Link”": "复制会话链接",
        "“Toggle Model Selector”": "切换模型选择器",
        "“Toggle Voice Recording”": "切换语音录制",
        "“Toggle Overview Panel”": "切换概览面板",
        "“Open Conversation Picker”": "打开会话选择器",
        "“Cycle Through Windows”": "在窗口间轮换",
        "“Clear Cache and Reload”": "清除缓存并重新加载",
        "“No more older messages”": "没有更多历史消息",
        "“New Conversation in Project”": "在项目中新建会话",
        "“Take Over Project Understanding”": "接管项目理解",
        "“Toggle Auxiliary Pane”": "切换辅助面板",
        "“Ask anything, @ to mention, / for actions”": "输入任何问题，使用 @ 引用，输入 / 触发操作",
        "Projects": "项目列表",
        "Show All": "显示全部",
        "Not in Project": "未归档项目",
        "Conversations": "会话列表",
        "Shortcuts": "快捷操作",
        "Provide Feedback": "提供使用反馈",
        "Edit project name": "编辑项目名称",
        "Manage project folders, agent settings, and permissions.": "管理当前项目的本地文件夹、智能体策略与安全权限。",
        "Folders": "项目文件夹",
        "Remove resource": "移除资源",
        "Add Folder": "添加文件夹",
        "Agent Settings": "智能体策略设置",
        "Security Preset": "安全策略预设",
        "Controls the actions the agent can take.": "控制智能体在当前项目中有权执行的操作级别与敏感权限。",
        "Learn more about": "了解更多关于",
        "Turbo mode": "极速模式 (Turbo)",
        "Agent Behavior": "智能体行为规范",
        "Plan Review Policy": "规划审查策略",
        "Whether the agent asks you to review its documents.": "控制智能体在生成大纲与行动方案时是否必须由你确认后才继续。",
        "Always Proceed": "始终自动继续执行",
        "Local Permissions": "本地项目专属权限",
        "Also includes": "同时继承",
        "Global Permissions": "全局通用权限",
        "when working": "生效于",
        "in this project": "当前项目空间",
        "Learn more": "了解详情",
        "File Access Rules": "文件读写规则",
        "Configure allowed and denied paths for file reads and writes.": "配置文件读写的白名单与严格拒绝黑名单路径。",
        "Open": "打开",
        "Network Access Rules": "网络访问规则",
        "Configure allowed and denied URLs for reading.": "配置智能体允许抓取或严格禁止访问的网络网址 (URL)。",
        "Terminal Commands": "终端命令执行权限",
        "Configure allowed terminal commands.": "配置允许在终端中自动运行的命令及安全参数。",
        "Commands Outside Sandbox": "沙箱外部执行命令",
        "Configure allowed commands outside the sandbox.": "配置特许在受保护沙箱环境外部执行的高级指令。",
        "Configure external tools via Model Context Protocol.": "通过模型上下文协议 (MCP) 配置与连接外部第三方工具。",
        "Other Customizations": "其他自定义扩展",
        "Global": "全局通用",
        "Plugin:": "插件模块:",
        "Copy path": "复制路径",
        "Contrast": "色彩对比度",
        "Default": "系统默认",
        "Strong": "高对比度",
        "Preset": "预设风格",
        "Default Light": "默认浅色",
        "Background": "背景底色",
        "Foreground": "前景文字",
        "Accent": "强调主题色",
        "Chat Settings": "对话交互配置",
        "Verbose Agent Chat": "展示智能体详细思考过程",
        "Display and preserve intermediate thinking steps.": "实时展示并完整保留智能体的链式推理思考步骤。",
        "Conversation Width": "会话内容展示宽度",
        "Configure the maximum width of the conversation panel.": "调节正中对话消息面板的最大显示宽度限制。",
        "Narrow": "紧凑居中 (Narrow)",
        "Wide": "宽屏自适应 (Wide)",
        "Context Menus": "快捷右键菜单",
        "Custom Context Menus": "定制化右键菜单",
        "Replace the default browser right-click menu with quick actions.": "使用专为智能体打造的快捷操作浮层替换默认的浏览器右键菜单。",
        "Project 4K": "4K 极简纯净模式",
        "Choose the experience that fits how you work.": "挑选最契合你日常工作流与屏幕习惯的交互界面。",
        "Choose between the Default and Project 4K experience.": "在标准全能模式与 Project 4K 极简界面之间自由切换。",
        "The full developer experience.": "包含完整开发者侧边工具与调试面板的全景工作台。",
        "Project 4K interface without developer tooling.": "精简掉开发者面板、以对话和产出为核心的极简沉浸界面。",
        "Marketplace Item URL": "插件市场详情源地址",
        "Marketplace Gallery URL": "插件市场列表检索源地址",
        "Selection Actions": "划词悬浮快捷操作",
        "Show Selection Actions": "开启划词悬浮操作栏",
        "Show \"Edit\" and \"Chat\" buttons when selecting text in the editor.": "在编辑器中选中任意代码文本时，自动浮现【编辑】与【发起提问】快捷胶囊按钮。",
        "To modify editor settings, open Settings within the editor window.": "若要配置编辑器细节，请在内置编辑器窗口中打开设置。",
        "Open Editor Settings": "打开内置编辑器配置",
        "Tab": "Tab 智能补全与辅助",
        "Configure tab completion, suggestions, and navigation behavior.": "配置代码智能 Tab 补全、代码联想建议与快捷键跳转体验。",
        "Token Usage": "Token 消耗与配额概览",
        "Build With Google Plugins": "Build With Google 官方精选插件套件",
        "Browse and enable plugins from the Build With Google catalog.": "浏览、安装并一键启用来自 Google 官方生态的全部精选套件。",
        "Customize": "配置与自定义",
        "Application": "应用程序与系统设置",
        "Manage Antigravity app settings.": "管理 Antigravity 宿主客户端系统级运行行为。",
        "Prevent Sleep": "防止系统自动休眠",
        "Prevent the computer from sleeping while the app is running.": "当智能体在后台长时间运行、编译或执行任务时，阻止电脑进入睡眠模式。",
        "Keep In Menu Bar": "常驻系统任务栏与托盘",
        "Notifications": "桌面消息通知",
        "Notification Settings": "系统通知偏好",
        "Open System Preferences": "打开系统设置",
        "Advanced Settings": "高级进阶设置",
        "Feedback Type": "反馈分类类型",
        "Bug Report": "系统缺陷汇报 (Bug)",
        "Feature Request": "新功能与优化建议",
        "Auth and Billing": "账号认证与配额结算",
        "Remote Control Issue": "远程控制与环境异常",
        "General Feedback": "日常体验综合反馈",
        "Submit": "确认提交",
        "Legal Help": "合规与法律帮助",
        "Recommended": "官方推荐",
        "Navigation": "页面导航快捷键",
        "Previous Pane Tab": "切换至上一个面板标签",
        "Next Pane Tab": "切换至下一个面板标签",
        "Conversation": "对话内快捷操作",
        "Find in Pane": "在当前面板中查找",
        "Add to Chat/Quote": "引用所选内容并加入提问",
        "Layout Controls": "工作台布局快捷控制",
        "Toggle Maximize Auxiliary Pane": "切换最大化辅助信息面板",
        "Refresh quota and credits data": "刷新模型配额与积分数据",
        "Manage your model quota and credits.": "查看并管理你的账户模型配额、积分余额与自动结余规则。",
        "Plan": "当前账户订阅方案",
        "Model Credits": "AI 积分额度",
        "Enable AI Credit Overages": "允许积分超额抵扣",
        "Model Quota": "模型额度池",
        "Developer": "开发者专属工具",
        "+ New Conversation": "+ 新建会话",
        "Ran": "已执行",
        "Thought": "思考过程",
        "“Not in Project”": "未归档项目",
        "“Conversations”": "会话列表",
        "“Provide Feedback”": "提供使用反馈",
        "“Edit project name”": "编辑项目名称",
        "“Manage project folders, agent settings, and permissions.”": "管理当前项目的本地文件夹、智能体策略与安全权限。",
        "“Remove resource”": "移除资源",
        "“Agent Settings”": "智能体策略设置",
        "“Security Preset”": "安全策略预设",
        "“Controls the actions the agent can take.”": "控制智能体在当前项目中有权执行的操作级别与敏感权限。",
        "“Learn more about”": "了解更多关于",
        "“Agent Behavior”": "智能体行为规范",
        "“Plan Review Policy”": "规划审查策略",
        "“Whether the agent asks you to review its documents.”": "控制智能体在生成大纲与行动方案时是否必须由你确认后才继续。",
        "“Always Proceed”": "始终自动继续执行",
        "“Local Permissions”": "本地项目专属权限",
        "“Also includes”": "同时继承",
        "“Global Permissions”": "全局通用权限",
        "“when working”": "生效于",
        "“in this project”": "当前项目空间",
        "“File Access Rules”": "文件读写规则",
        "“Configure allowed and denied paths for file reads and writes.”": "配置文件读写的白名单与严格拒绝黑名单路径。",
        "“Network Access Rules”": "网络访问规则",
        "“Configure allowed and denied URLs for reading.”": "配置智能体允许抓取或严格禁止访问的网络网址 (URL)。",
        "“Terminal Commands”": "终端命令执行权限",
        "“Configure allowed terminal commands.”": "配置允许在终端中自动运行的命令及安全参数。",
        "“Commands Outside Sandbox”": "沙箱外部执行命令",
        "“Configure allowed commands outside the sandbox.”": "配置特许在受保护沙箱环境外部执行的高级指令。",
        "“Configure external tools via Model Context Protocol.”": "通过模型上下文协议 (MCP) 配置与连接外部第三方工具。",
        "“Other Customizations”": "其他自定义扩展",
        "“Light Theme”": "浅色界面主题",
        "“Default Light”": "默认浅色",
        "“Chat Settings”": "对话交互配置",
        "“Verbose Agent Chat”": "展示智能体详细思考过程",
        "“Display and preserve intermediate thinking steps.”": "实时展示并完整保留智能体的链式推理思考步骤。",
        "“Conversation Width”": "会话内容展示宽度",
        "“Configure the maximum width of the conversation panel.”": "调节正中对话消息面板的最大显示宽度限制。",
        "“Context Menus”": "快捷右键菜单",
        "“Custom Context Menus”": "定制化右键菜单",
        "“Replace the default browser right-click menu with quick actions.”": "使用专为智能体打造的快捷操作浮层替换默认的浏览器右键菜单。",
        "“Choose the experience that fits how you work.”": "挑选最契合你日常工作流与屏幕习惯的交互界面。",
        "“Choose between the Default and Project 4K experience.”": "在标准全能模式与 Project 4K 极简界面之间自由切换。",
        "“The full developer experience.”": "包含完整开发者侧边工具与调试面板的全景工作台。",
        "“Project 4K interface without developer tooling.”": "精简掉开发者面板、以对话和产出为核心的极简沉浸界面。",
        "“Marketplace Item URL”": "插件市场详情源地址",
        "“Marketplace Gallery URL”": "插件市场列表检索源地址",
        "“Selection Actions”": "划词悬浮快捷操作",
        "“Show Selection Actions”": "开启划词悬浮操作栏",
        "“Show \"Edit\" and \"Chat\" buttons when selecting text in the editor.”": "在编辑器中选中任意代码文本时，自动浮现【编辑】与【发起提问】快捷胶囊按钮。",
        "“To modify editor settings, open Settings within the editor window.”": "若要配置编辑器细节，请在内置编辑器窗口中打开设置。",
        "“Open Editor Settings”": "打开内置编辑器配置",
        "“Configure tab completion, suggestions, and navigation behavior.”": "配置代码智能 Tab 补全、代码联想建议与快捷键跳转体验。",
        "“Token Usage”": "Token 消耗与配额概览",
        "“Build With Google Plugins”": "Build With Google 官方精选插件套件",
        "“Browse and enable plugins from the Build With Google catalog.”": "浏览、安装并一键启用来自 Google 官方生态的全部精选套件。",
        "“Application”": "应用程序与系统设置",
        "“Manage Antigravity app settings.”": "管理 Antigravity 宿主客户端系统级运行行为。",
        "“Prevent Sleep”": "防止系统自动休眠",
        "“Prevent the computer from sleeping while the app is running.”": "当智能体在后台长时间运行、编译或执行任务时，阻止电脑进入睡眠模式。",
        "“Keep In Menu Bar”": "常驻系统任务栏与托盘",
        "“Notifications”": "桌面消息通知",
        "“Notification Settings”": "系统通知偏好",
        "“Open System Preferences”": "打开系统设置",
        "“Advanced Settings”": "高级进阶设置",
        "“Feedback Type”": "反馈分类类型",
        "“Feature Request”": "新功能与优化建议",
        "“Auth and Billing”": "账号认证与配额结算",
        "“Remote Control Issue”": "远程控制与环境异常",
        "“General Feedback”": "日常体验综合反馈",
        "“Recommended”": "官方推荐",
        "“Select Previous Conversation”": "切换至上一个会话",
        "“Select Next Conversation”": "切换至下一个会话",
        "“Previous Pane Tab”": "切换至上一个面板标签",
        "“Next Pane Tab”": "切换至下一个面板标签",
        "“Open Settings”": "打开设置面板",
        "“Conversation”": "对话内快捷操作",
        "“Find in Pane”": "在当前面板中查找",
        "“Add to Chat/Quote”": "引用所选内容并加入提问",
        "“Layout Controls”": "工作台布局快捷控制",
        "“Toggle Maximize Auxiliary Pane”": "切换最大化辅助信息面板",
        "“Refresh quota and credits data”": "刷新模型配额与积分数据",
        "“Manage your model quota and credits.”": "查看并管理你的账户模型配额、积分余额与自动结余规则。",
        "“Model Credits”": "AI 积分额度",
        "“Enable AI Credit Overages”": "允许积分超额抵扣",
        "“Model Quota”": "模型额度池",
        "“+ New Conversation”": "+ 新建会话",
        "“New Conversation”": "新建会话",
        "“Explored file”": "已探索相关文件",
    };
    var added = 0;
    for (var k in SRC) {
        if (!Object.prototype.hasOwnProperty.call(W.__MGGA_LIVE_DICT, k)) {
            W.__MGGA_LIVE_DICT[k] = SRC[k];
            added++;
        }
    }
    try { console.log('[MGGA] 第五轮存量词库接入: ' + added + ' 条'); } catch (e) {}
})();


/* ============================================================
 * MGGA 补丁 · 用户偏好（2026-10-20 22:30）
 *
 * 【反向补丁】从字典里删除条目，让界面保留英文原文。
 * 用途：用户明确要求某些词不要汉化。
 *
 * 当前保留英文的：
 *   - 思考程度档位：Low / Medium / High / Mid
 *     （用户原话：我就喜欢英文 Low、Mid、High）
 *
 * 位置要求：必须排在所有正向补丁之后，才能覆盖后续补丁加进来的翻译。
 * 回滚：删除本段即可恢复汉化。
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (!W.__MGGA_LIVE_DICT) return;

    var KEEP_EN = [
        'High', 'Medium', 'Low', 'Mid',
        'high', 'medium', 'low', 'mid',
        'HIGH', 'MEDIUM', 'LOW', 'MID'
    ];

    var removed = 0;
    for (var i = 0; i < KEEP_EN.length; i++) {
        if (Object.prototype.hasOwnProperty.call(W.__MGGA_LIVE_DICT, KEEP_EN[i])) {
            try {
                delete W.__MGGA_LIVE_DICT[KEEP_EN[i]];
                removed++;
            } catch (e) {}
        }
    }

    try {
        console.log('[MGGA] 用户偏好：思考档位保留英文，已移除 ' + removed + ' 条翻译');
    } catch (e) {}
})();


/* ============================================================
 * MGGA 补丁 · 第八轮（覆盖服务端下发的原生中文，2026-10-20 22:35）
 *
 * 背景：权限预设档位的文案是服务端自带的原生中文，
 *       内置字典的 'Turbo'->'自治' 因为没有精确匹配到
 *       '极速 (Turbo)' 这个整串，一直没生效。
 *
 * 用户要求：三个档位统一为 自治 / 默认 / 审查
 *   极速 (Turbo)  -> 自治
 *   系统默认        -> 默认
 *   审查            -> 审查（保持不变）
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (!W.__MGGA_LIVE_DICT) W.__MGGA_LIVE_DICT = {};

    Object.assign(W.__MGGA_LIVE_DICT, {
        // --- 权限预设：第三档 ---
        "极速 (Turbo)": "自治",
        "极速（Turbo）": "自治",
        "极速(Turbo)": "自治",
        "Turbo (极速)": "自治",
        "Turbo": "自治",
        "Turbo Mode": "自治",
        "Turbo mode": "自治",
        "Learn more about Turbo mode": "了解自治模式详情",

        // --- 权限预设：第四档 (Auto Preview) ---
        "Auto (Preview)": "自动 (预览)",
        "Auto(Preview)": "自动 (预览)",
        "Automatically decide if commands run.": "自动判定是否执行命令。",
        "Automatically decide if commands run": "自动判定是否执行命令",

        // --- 权限预设：第二档 ---
        "系统默认": "默认",
        "System Default": "默认",
        "Default": "默认",

        // --- 权限预设：第一档（显式固定，防止被别的补丁改掉）---
        "审查": "审查",
        "Review": "审查",
        "安全审查": "审查",
        "需人工审核": "审查",
        "Request Review": "审查",
        "Requires manual review": "审查"
    });
})();


/* ============================================================
 * MGGA 补丁 · 第十轮（文件查看器菜单与面板操作补齐，2026-10-23）
 *
 * 依据：
 *   1. 用户截图反馈的文件查看器右上角更多菜单（Copy Content / Download File / Search / Show in File Explorer）
 *   2. tools/web_main.js 文件查看器组件 (overflowActions / mainActions / Preview-Raw 切换) 全量关联文案
 *   3. CDP 真机扫描当前活动窗口发现的漏翻项（No conversations yet / Remove From Split / Copy command / 动态分页与更新时间）
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (!W.__MGGA_LIVE_DICT) W.__MGGA_LIVE_DICT = {};

    Object.assign(W.__MGGA_LIVE_DICT, {
        // --- 文件查看器 (File Viewer) 右上角菜单与工具栏 ---
        "Copy Content": "复制内容",
        "Download File": "下载文件",
        "Copy Path": "复制路径",
        "Copy path": "复制路径",
        "Copy File Path": "复制文件路径",
        "Copy File Name": "复制文件名",
        "Copy Config File Path": "复制配置文件路径",
        "Search": "搜索",
        "Show in File Explorer": "在资源管理器中显示",
        "Reveal in File Explorer": "在资源管理器中显示",
        "Reveal in Finder": "在访达中显示",
        "Show in File Manager": "在文件管理器中显示",
        "Download": "下载",
        "Export as PDF": "导出为 PDF",
        "Export Artifact": "导出工件",
        "Open in Notebook View": "在笔记本视图中打开",
        "Open in Code Search": "在代码搜索中打开",
        "Preview": "预览",
        "Raw": "原始文本",
        "Preview unavailable due to a notebook parsing error.": "因笔记本解析错误，无法预览。",

        // --- 差异对比视图 (Diff Viewer) 菜单 ---
        "View File": "查看文件",
        "View Diff": "查看差异",
        "Viewing Diff": "正在查看差异",
        "View Split Diff": "左右分栏差异",
        "View Stacked Diff": "上下单栏差异",
        "Collapse Diffs": "折叠差异",
        "Expand Diffs": "展开差异",
        "Show Whitespace Changes": "显示空白字符变更",
        "Hide Whitespace Changes": "隐藏空白字符变更",

        // --- 面板、分屏、标签页与右键菜单扩展 ---
        "Open in Antigravity IDE": "在 Antigravity IDE 中打开",
        "Open in Built-in Browser": "在内置浏览器中打开",
        "Open with External Browser": "在外部浏览器中打开",
        "Open in New Window": "在新窗口中打开",
        "Open in Preview": "在预览中打开",
        "Open in Preview Pane": "在预览面板中打开",
        "Open in Preview Tab": "在预览标签页中打开",
        "Open in side pane": "在侧边面板中打开",
        "Open preview in embedded pane": "在内嵌面板中打开预览",
        "Open Preview": "打开预览",
        "Remove From Split": "从分屏中移出",
        "Remove from Split": "从分屏中移出",
        "Equalize Split Panes": "平分分屏面板",
        "Close Tabs to the Right": "关闭右侧标签页",
        "Pin Tab": "固定标签页",
        "Unpin Tab": "取消固定标签页",
        "Go Back": "后退",
        "Go Forward": "前进",
        "Go Back in Pane": "面板内后退",
        "Go Forward in Pane": "面板内前进",
        "More Actions": "更多操作",
        "More actions": "更多操作",
        "More options": "更多选项",
        "Display Options": "显示选项",
        "Copy command": "复制命令",
        "Copy Image": "复制图片",
        "Copy image": "复制图片",
        "Copy link": "复制链接",
        "Copy debug info": "复制调试信息",
        "Copy Trajectory ID": "复制轨迹 ID",
        "Download image": "下载图片",
        "Download video": "下载视频",

        // --- 侧边栏与会话操作漏网项 ---
        "No conversations yet": "暂无会话",
        "Archive conversation": "归档会话",
        "Pin conversation": "置顶会话",
        "Unpin conversation": "取消置顶会话",
        "Delete Conversation": "删除会话",
        "Search Conversations": "搜索会话",
        "Create New Project": "新建项目",
        "Project options": "项目选项",
        "Project Settings": "项目设置",
        "Pinned Actions": "已固定操作",
        "Pinned Conversations": "已置顶会话",
        "Open IDE": "打开 IDE",
        "Toggle File Viewer": "切换文件查看器",
        "Toggle Editor": "切换编辑器",
        "Toggle Environment Selector": "切换环境选择器",
        "Toggle Project Selector": "切换项目选择器",

        // --- 步骤折叠摘要静态项 (H_b / G_b) ---
        "Exploring": "正在探索",
        "Running command": "正在执行命令",
        "Explored": "已探索",
        "Explored file": "已探索文件",
        "Explored files": "已探索多个文件",
        "Explored artifact": "已探索工件",
        "Explored artifacts": "已探索多个工件",
        "Ran command": "已执行命令",
        "Ran commands": "已执行多个命令",
        "Edited": "已编辑",
        "Edited file": "已编辑文件",
        "Edited files": "已编辑多个文件",
        "Edited artifact": "已编辑工件",
        "Edited artifacts": "已编辑多个工件"
    });

    var STEP_PART_MAP = {
        "explored": "已探索",
        "explored file": "已探索文件",
        "explored files": "已探索多个文件",
        "explored artifact": "已探索工件",
        "explored artifacts": "已探索多个工件",
        "ran command": "执行了命令",
        "ran commands": "执行了多个命令",
        "edited": "编辑了内容",
        "edited file": "编辑了文件",
        "edited files": "编辑了多个文件",
        "edited artifact": "编辑了工件",
        "edited artifacts": "编辑了多个工件"
    };

    var prevPrefix = W.__MGGA_LIVE_PREFIX;
    var prefixMemo = {};
    var prefixMemoCount = 0;
    W.__MGGA_LIVE_PREFIX = function (text) {
        if (!text || typeof text !== 'string') return null;
        if (Object.prototype.hasOwnProperty.call(prefixMemo, text)) {
            return prefixMemo[text];
        }
        var r = null;
        if (typeof prevPrefix === 'function') {
            try {
                r = prevPrefix(text);
            } catch (e) {
                r = null;
            }
        }
        if (r) {
            if (prefixMemoCount < 2500) { prefixMemo[text] = r; prefixMemoCount++; }
            return r;
        }

        // 快速跳过：含中文字符或超过 90 字符的正文/代码行绝不命中以下动态时间与步骤摘要正则
        if (text.length > 90 || /[\u4e00-\u9fa5]/.test(text)) {
            if (prefixMemoCount < 2500) { prefixMemo[text] = null; prefixMemoCount++; }
            return null;
        }

        var m;
        // 复合步骤摘要：如 "Explored file, ran command" / "Explored files, ran commands, edited file"
        if (/^(?:Explored|Ran|Edited)\b/i.test(text) && text.indexOf(',') !== -1) {
            var parts = text.split(/\s*,\s*/);
            var mapped = [];
            var allHit = true;
            for (var i = 0; i < parts.length; i++) {
                var k = parts[i].toLowerCase().trim();
                if (STEP_PART_MAP[k]) {
                    mapped.push(STEP_PART_MAP[k]);
                } else {
                    allHit = false;
                    break;
                }
            }
            if (allHit && mapped.length > 0) {
                var joined = mapped.join('，');
                if (prefixMemoCount < 2500) { prefixMemo[text] = joined; prefixMemoCount++; }
                return joined;
            }
        }
        // Load older messages, showing 72 of 3057
        if ((m = /^Load older messages,\s*showing\s*(\d+)\s*of\s*(\d+)$/i.exec(text))) {
            return '加载更早的消息（当前显示 ' + m[1] + ' / ' + m[2] + '）';
        }
        // No more older messages, showing 50 of 50
        if ((m = /^No more older messages,\s*showing\s*(\d+)\s*of\s*(\d+)$/i.exec(text))) {
            return '已显示全部 ' + m[2] + ' 条历史消息';
        }
        // Thinking for 1s
        if ((m = /^Thinking for\s+(.+)$/i.exec(text))) {
            return '思考了 ' + m[1].trim();
        }
        // Updated 0:27
        if ((m = /^Updated\s+(.+)$/i.exec(text))) {
            return '更新于 ' + m[1].trim();
        }
        // Preview unavailable — xxx
        if ((m = /^Preview unavailable\s*\u2014\s*(.+)$/i.exec(text))) {
            return '无法预览 — ' + m[1].trim();
        }
        if (prefixMemoCount < 2500) { prefixMemo[text] = null; prefixMemoCount++; }
        return null;
    };

    try {
        console.log('[MGGA] 第十轮文件查看器与面板操作补丁已加载');
    } catch (e) {}
})();

/* ============================================================
 * MGGA 补丁 · Antigravity 2.38.0 新增界面词条（A-18，2026-12-06）
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (!W.__MGGA_LIVE_DICT) W.__MGGA_LIVE_DICT = {};
    Object.assign(W.__MGGA_LIVE_DICT, {
        "Hide snow": "隐藏雪花",
        "Hide Seasonal Touches": "隐藏节日特效",
        "Seasonal touches": "节日特效",
        "Seasonal Touches": "节日特效",
        "Small holiday details through Jan 1": "持续至 1 月 1 日的节日细节",
        "Orchestrator": "编排器",
        "Orchestrator Settings": "编排器设置",
        "Turbo": "极速",
        "Turbo mode": "极速模式",
        "Turbo Mode": "极速模式",
        "Default workspace VCS": "默认工作区版本控制",
        "Hide name and email": "隐藏姓名与邮箱",
        "Same conversation each run": "每次沿用同一会话",
        "New conversation each run": "每次新建会话",
        "Enable Remote Control": "启用远程控制",
        "Download Logs for Support": "下载支持日志",
        // --- A-20 2.38.0 侧边栏与回复操作区静态词条 / aria-label ---
        "Customize Sidebar": "自定义侧边栏",
        "Fork Conversation": "分支会话",
        "Response actions": "回复操作",
        // --- A-24 2.38.0 自动化空态文案 ---
        "No automations yet": "暂无自动化任务",
        "No 自动化 yet": "暂无自动化任务",
        "Run a prompt on a schedule, like a morning summary of yesterday's changes. Runs show up here.": "按计划定时运行提示词，例如每日早报总结昨日变更。运行记录将显示在此处。",
        // --- A-25 2.38.0 远程控制设置词条 ---
        "Device name": "设备名称",
        "Scan the code to open this device in Remote Control, or": "扫码在远程控制中打开此设备，或",
        "Scan the code to open this device in Remote Control, or ": "扫码在远程控制中打开此设备，或"
    });
})();


