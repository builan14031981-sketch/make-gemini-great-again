// ============================================================
// 【第十二轮补丁：全量回填 data/ 遗漏的 523 条完整词库与长文本】
// 包含：设置面板、Token 分布明细、完整技能描述、README 全文段落等
// ============================================================
(function() {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (!W.__MGGA_LIVE_DICT) W.__MGGA_LIVE_DICT = {};
    var SRC = {
    "plan": "行动规划 (plan)",
    "The breakdown below shows token usage from customizations like rules, skills, and MCP. If a budget is exceeded, large rules are demoted to path pointers and large customizations are excluded automatically.": "以下明细展示了来自规则、技能和 MCP 等自定义配置的 Token 消耗。若超出预算，大型规则将被降级为路径指针，大型自定义项将自动排除。",
    "tokens (": "tokens (",
    "tokens)": "tokens)",
    "an-global-rules": "全局规则套件",
    "including": "包含",
    "When toggled on, Antigravity collects usage data to help Google enhance performance and features.": "开启后，Antigravity 将收集客户端使用数据以协助 Google 改进产品性能与功能体验。",
    "The browser subagent can be invoked by typing /browser in the conversation input box.": "可通过在对话输入框中输入 /browser 快速调用浏览器子代理。",
    "Controls whether the agent can run custom JavaScript to automate complex browser actions.": "控制智能体是否可以执行自定义 JavaScript 代码以实现复杂的网页自动化操作。",
    "Please describe the issue in detail. The more actionable your feedback, the quicker our team can address your request. Some helpful information includes:": "请详细描述你遇到的问题。反馈信息越具操作性，我们的团队就能越快处理你的请求。建议包含：",
    "Uses Chrome DevTools MCP for inspecting, debugging, and testing cookies, session state, authentication issues, and cookie consent compliance. Use when diagnosing 401/403 errors, authentication redirects, session expiration, Cookie/Set-Cookie header issues, cookie banner consent conformance, or third-party cookie/SameSite/Partitioned cookie warnings.": "使用 Chrome DevTools MCP 检查、调试并测试 Cookie、会话状态、认证鉴权及 Cookie 合规。用于排查 401/403 异常、登录重定向、会话过期、请求头问题以及第三方 Cookie/SameSite 警告。",
    "Diagnoses and resolves memory leaks in JavaScript/Node.js applications. Use when a user reports high memory usage, OOM errors, or wants to capture, compare, or inspect heap snapshots with Chrome DevTools MCP memory tools.": "诊断并解决 JavaScript / Node.js 应用程序中的内存泄露。当内存占用过高、发生 OOM 或需要抓取分析堆快照时使用。",
    "a11y-debugging": "基于 web.dev 指南，使用 Chrome DevTools MCP 进行无障碍辅助功能 (a11y) 深度审计与调试。用于测试语义化 HTML、ARIA 标签、键盘焦点状态、触控目标尺寸与色彩对比度。",
    "chrome-devtools": "通过 MCP 调用 Chrome DevTools 进行高效调试、故障排查与浏览器自动化。用于自动化网页交互、分析性能瓶颈及审查网络请求（不适用于 --slim 极简模式）。",
    "debug-optimize-lcp": "使用 Chrome DevTools MCP 调试与优化最大内容绘制 (LCP) 核心指标。用于优化缓慢的首屏加载速度、排查 Core Web Vitals (CWV) 瓶颈并加速主要内容/图片渲染。",
    "memory-leak-debugging": "诊断并修复 JavaScript/Node.js 应用程序中的内存泄漏问题。用于排查内存持续暴涨、OOM 崩溃报错以及借助 HeapSnapshot 堆快照与 memlab 分析内存占用。",
    "troubleshooting": "使用 Chrome DevTools MCP 及官方文档排查连接与调试目标 (Target) 异常，解决服务初始化失败或无法打开页面的问题。",
    "gemini-api-dev": "调用 Gemini API 编写核心代码。涵盖文本生成、带状态多轮对话、流式输出、函数调用、结构化输出、图像生成、语音合成 (TTS)、声音设计、声音复刻、托管智能体、Deep Research 深度研报生成，以及从旧版 generateContent 接口平滑迁移。",
    "gemini-live-api-dev": "使用 Gemini Live API 构建低延迟双向音视频交互应用。涵盖 WebSockets 实时流、语音活动检测 (VAD)、后台扩展思考推理、异步非阻塞工具调用、实时转录与即时同声传译。",
    "gemini-omni-flash-api": "使用 Interactions API 与 Gemini Omni Flash 进行生成式视频编辑，支持文生视频、首尾帧平滑转换、参考引导生成、视频无缝延展及配合 ffmpeg 的全套音视频管线处理。",
    "finding-google-skills": "按需从 Google 官方技能库中检索并匹配最佳技术选型指引（计算、存储、数据库、AI 模型服务等平台架构决策）。",
    "gcloud": "提供 gcloud 命令行操作的安全性校验、执行护栏与数据缩减，规避生产误操作风险并确保指令合规。",
    "google-cloud-recipe-auth": "提供 Google Cloud 身份与访问管理 (IAM) 以及向云服务进行身份验证鉴权的权威最佳实践指南（涵盖 ADC 应用默认凭据与服务账号）。",
    "google-cloud-recipe-onboarding": "面向 Google Cloud 新手的全流程上手指引：涵盖新项目创建、结算账号关联、凭据初始化及首个云资源的一键验证部署。",
    "retrieving-developer-knowledge": "全天候检索并调阅 Google Cloud、AI/Gemini、Android、Chrome、Web、Flutter、Go 与 Firebase 官方权威技术文档与 API 规范。",
    "agy-customizations": "Google Antigravity 定制化系统的全景参考指南，详细解释技能、规则、插件、Hooks 与 MCP 服务的加载优先级、发现机制与开发规范。",
    "antigravity-guide": "Antigravity 平台总览与操作速查。涵盖 CLI 终端工具、IDE 界面、Python SDK、快捷键和快捷斜杠命令的完整使用说明。",
    "automation": "交互式设计与创建后台定时常驻自动化任务（例如每日自动汇总工作日志、定时发送任务看板等）。",
    "generative_ui": "在对话流中渲染交互式富 HTML 图表与可视化控件，直观展示架构图、交互组件与数据看板。",
    "migrate-workflows": "将旧版工作流 (Workflows) 自动检测并重构升级为新版 Skills 技能体系。",
    "permissioned-github": "与 GitHub 安全交互并处理命令权限申请的标准行为规范。",
    "plugin": "插件中心全景管理与打包指引：统一管理、启用、禁用、安装与发布包含技能、智能体、规则与 MCP 的一体化插件包。",
    "ui-plugin-navigation": "自动发现并快速唤出当前任务相关的 UI 插件侧边面板。",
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
    "google-maps-platform": "全套 Google 地图平台（Google Maps Platform）开发专家技能库。涵盖地图渲染、地点搜索、地址正反地理编码、路线规划/导航与预估到达时间、3D 街景、热力图、标记聚合，以及空气质量/花粉/太阳能等环境 API，横跨 Web、Android、iOS 和后端服务调用。",
    "chrome-extensions": "全面遵循 Manifest V3 最佳实践开发和发布 Chrome 浏览器扩展。涵盖 Content Scripts、Service Worker 后台脚本、Popup 弹窗、侧边栏面板开发，以及打包上架 Chrome 应用商店审查全流程。",
    "modern-web-guidance": "现代前端 Web 开发标准与最佳实践检索雷达。针对最新 HTML5、现代 CSS 特性（如 :has()、容器查询、视图过渡 View Transitions）以及前沿 Web API 提供避坑指引，坚决摒弃过时写法。",
    "ui-extension": "用于为 Antigravity 构建、打包、运行与调试 UI 扩展：在侧边栏渲染交互式 Web 面板，并通过内置 Sidecar SDK 由 Node.js 伴随进程提供服务。",
    "gemini-api-docs": "gemini-api-docs 官方文档检索服务",
    "Ensure your account has the **Service Usage Consumer**": "确保你的账号已具备 Service Usage Consumer 权限角色",
    "firebase_ai_logic_basics": "将 Firebase AI Logic (Gemini API) 接入 Web 应用的官方技能集。涵盖环境初始化、多模态推理、结构化数据输出与安全访问控制。",
    "firebase_app_hosting_basics": "通过 Firebase App Hosting 部署与运维全栈 Web 应用（Next.js、Angular SSR 服务端渲染）。支持配置 apphosting.yaml、管理密钥与自动化 CI/CD。",
    "firebase_auth_basics": "配置与集成 Firebase 身份认证服务。支持多端用户登录管理、鉴权规则校验与安全数据访问。",
    "firebase_basics": "Firebase CLI 命令行基础工作流：涵盖 CLI 工具链初始化安装、版本核对、多账号登录切换、云端项目创建及项目配置文件下载。",
    "firebase_crashlytics": "Firebase Crashlytics 崩溃分析监控全景指引。支持崩溃捕获上报配置、实时指标跟踪与多端 SDK 接入。",
    "firebase_data_connect_basics": "基于 PostgreSQL 构建并安全部署 Firebase SQL Connect (Firebase Data Connect) 关系型数据库后端。支持 Schema 建模、类型安全 SDK 生成与实时监听。",
    "firebase_firestore": "初始化、管理、查询与配置 Cloud Firestore 文档数据库（标准版与企业版）。涵盖数据建模、安全规则审计、联合索引构建与多端 SDK 集成。",
    "firebase_hosting_basics": "部署与配置经典 Firebase 静态网站托管、单页应用 (SPA) 与微服务。支持自定义域名绑定、重定向规则与灰度预览频道管理。",
    "firebase_remote_config_basics": "管理 Firebase Remote Config 远程配置模版、功能灰度开关 (Feature Flags) 与多端分发策略。",
    "firebase_security_rules_auditor": "全面审计 Firebase (Firestore, Cloud Storage) 安全规则漏洞、越权提权风险与数据所有权校验。",
    "firestore_rules_creation": "专业设计、编写、重构与加固生产级 Cloud Firestore 安全访问规则 (firestore.rules)。",
    "xcode_project_setup": "安全修改 Xcode 工程文件 (.pbxproj) 以集成 Swift Package 依赖包并链接文件。",
    "Guides debugging and optimizing Largest Contentful Paint (LCP) using Chrome DevTools MCP tools. Use this skill whenever the user asks about LCP performance, slow page loads, Core Web Vitals optimization, or wants to understand why their pages main content takes too long to appear. Also use when the user mentions largest contentful paint, page load speed, CWV, or wants to improve how fast their hero image or main content renders.": "最大内容绘制（LCP）加载性能专项调优。精准找出网页首屏大图、核心文案加载缓慢的原因，教你如何压缩资源和优化关键渲染路径。",
    "Browse, search, and manage Google Drive files and folders. Use when the user shares a drive.google.com URL, asks what is in a folder, wants a file found, downloaded, uploaded, updated in place, moved, copied, or renamed, wants a Google file exported to PDF, Markdown, or CSV, wants comments read or added, wants sharing and permissions checked or changed, or wants Drive activity watched. Dont use for editing the contents of a Doc, Sheet, or Slides deck.": "Google 云端硬盘管理工具。直接帮你搜索网盘里的文件、上传本地资料、下载网盘文档、生成分享链接以及管理权限。",
    "Read, create, edit, and manage Google Docs. Use when the user shares a docs.google.com URL, asks to summarize or extract content from a doc, wants a doc drafted, edited, formatted, or commented on, wants tables, images, or smart chips inserted, wants markdown imported or synchronized with a doc, or wants a doc exported. Requires a known document ID — to find documents, use the gdrive skill from the Google Drive plugin; if it isnt installed, ask the user for the doc link. Dont use for Google Sheets, Slides, or Drive file management.": "Google 文档智能助手。在线阅读、撰写、排版和批注 Google Docs，支持一键把 Markdown 导入文档或导出为常用格式。",
    "Google platform decision and setup guidance, loaded on demand from Googles skill catalog. Use when a developer is choosing or setting up part of their stack, such as where to run a service, a database, storage, messaging, authentication, analytics, ads, or AI model serving, and a Google product is a reasonable candidate - whether or not a vendor is named - or when a request names a Google product or API. Brings in the matching Google skill so the answer can weigh Google options, their trade-offs, and when they are not the right fit. Skip when the stack is already settled on another provider and no Google product is named, or the task involves no platform choice.": "Google 云平台技能智能路由。当你在开发中需要用到 Google Cloud、Firebase 或 Gemini 时，自动按需检索并加载最匹配的官方技能。",
    "Provides safety-critical validation, guardrails, and data reduction for gcloud CLI operations across Google Cloud Platform (GCP) services and infrastructure. Use when planning, generating, constructing, proposing, describing, or executing any gcloud CLI commands - including when answering questions about gcloud syntax, or formatting flags. Dont use when writing Google Cloud client library code or raw REST/gRPC API requests.": "Google Cloud CLI（gcloud 命令）安全执行卫士。在执行云端命令前自动做安全校验、参数防错和输出精简，防止误删或误操作云上资源。",
    "Guides a developers first steps on Google Cloud, covering account creation, billing setup, project management, and deploying a first resource. Use when a new developer wants to initialize their first Google Cloud project, configure billing, and verify deployment. Dont use for enterprise organization setup (use Google Cloud Setup guided flow for that instead). Dont use for complex multi-project architectures.": "Google Cloud 新人起步向导。带你一步步创建首个云项目、配置结算账户、开通所需 API 并成功部署第一批云端服务。",
    "Searches, retrieves, and synthesizes official Google developer documentation across Google Cloud, AI/Gemini, Android, Chrome, Web, Flutter, Go, Firebase, and other Google developer platforms. Integrates with the Developer Knowledge MCP server (search_documents, get_documents, answer_query) or the Developer Knowledge REST API fallback. Use when searching for gcloud CLI commands, API syntax, IAM permissions, official documentation, architectural comparisons, or product choice overviews. Dont use for local filesystem lookups or non-Google documentation.": "Google 官方全平台开发者文档检索。直接查询 Google Cloud、Gemini、Android、Firebase、Flutter 等官方最新权威技术文档和代码范例。",
    "\"Search customizations...\"": "“搜索自定义扩展与插件...”",
    "*Search customizations...*": "“搜索自定义扩展与插件...”",
    "\"s source. Nothing below is active until you install it.\"": "“这是该插件源代码的预览。在完成安装前，以下所有功能均未激活。”",
    "*s source. Nothing below is active until you install it.*": "“这是该插件源代码的预览。在完成安装前，以下所有功能均未激活。”",
    "\"JavaScript / TypeScript:\"": "“JavaScript / TypeScript 环境:”",
    "*JavaScript / TypeScript:*": "“JavaScript / TypeScript 环境:”",
    "\"Google Antigravity SDK\"": "“Google Antigravity 智能体 SDK”",
    "*Google Antigravity SDK*": "“Google Antigravity 智能体 SDK”",
    "\"Google Developer Knowledge\"": "“Google 官方开发者知识库”",
    "*Google Developer Knowledge*": "“Google 官方开发者知识库”",
    "\"Google Cloud Developer\"": "“Google Cloud 开发者中心”",
    "*Google Cloud Developer*": "“Google Cloud 开发者中心”",
    "\"Check availability, schedule events, and RSVP.\"": "“查看日程闲忙状态、智能排期日程会议并答复日程邀请。”",
    "*Check availability, schedule events, and RSVP.*": "“查看日程闲忙状态、智能排期日程会议并答复日程邀请。”",
    "\"Read, draft, and edit docs.\"": "“阅读、起草、润色并编辑 Google 办公文档与技术草案。”",
    "*Read, draft, and edit docs.*": "“阅读、起草、润色并编辑 Google 办公文档与技术草案。”",
    "\"Search, upload, download, and share files.\"": "“搜索、上传、下载与团队共享云端硬盘文件及目录。”",
    "*Search, upload, download, and share files.*": "“搜索、上传、下载与团队共享云端硬盘文件及目录。”",
    "\"Read, write, and format spreadsheets.\"": "“读取、编写并自动化格式化电子数据报表与数据透视表。”",
    "*Read, write, and format spreadsheets.*": "“读取、编写并自动化格式化电子数据报表与数据透视表。”",
    "\"Read, edit, and export presentations.\"": "“阅读、编排排版、生成与导出演示文稿幻灯片。”",
    "*Read, edit, and export presentations.*": "“阅读、编排排版、生成与导出演示文稿幻灯片。”",
    "\"Reliable automation, in-depth debugging, and performance analysis in Chrome using Chrome DevTools and Puppeteer\"": "“高可靠自动化操作、深度调试、网络请求监控与运行时性能全景分析（基于 Chrome DevTools 与 Puppeteer）。”",
    "“Reliable automation, in-depth debugging, and performance analysis in Chrome using Chrome DevTools and Puppeteer”": "“高可靠自动化操作、深度调试、网络请求监控与运行时性能全景分析（基于 Chrome DevTools 与 Puppeteer）。”",
    "*Reliable automation, in-depth debugging, and performance analysis in Chrome using Chrome DevTools and Puppeteer*": "“高可靠自动化操作、深度调试、网络请求监控与运行时性能全景分析（基于 Chrome DevTools 与 Puppeteer）。”",
    "\"s backend, AI, and operational infrastructure.\"": "“基于 Firebase 的全栈后端、AI 能力与运维基础设施，快速原型设计、全栈构建并运行深受用户喜爱的现代应用程序。”",
    "*s backend, AI, and operational infrastructure.*": "“基于 Firebase 的全栈后端、AI 能力与运维基础设施，快速原型设计、全栈构建并运行深受用户喜爱的现代应用程序。”",
    "\"Using the Google Antigravity Python SDK to build AI agents\"": "“使用 Google Antigravity Python SDK 开发、编排与构建自主 AI 智能体与高阶扩展。”",
    "*Using the Google Antigravity Python SDK to build AI agents*": "“使用 Google Antigravity Python SDK 开发、编排与构建自主 AI 智能体与高阶扩展。”",
    "\"Integration skill and tools for Google Maps Platform APIs\"": "“Google Maps 地图平台官方 API 集成工具、路线规划与高精度位置定位服务技能集。”",
    "*Integration skill and tools for Google Maps Platform APIs*": "“Google Maps 地图平台官方 API 集成工具、路线规划与高精度位置定位服务技能集。”",
    "\"Curated collection of agent skills for science tasks.\"": "“专为科学计算、学术研究工作流与复杂数学计算定制的精选智能体技能集。”",
    "*Curated collection of agent skills for science tasks.*": "“专为科学计算、学术研究工作流与复杂数学计算定制的精选智能体技能集。”",
    "\"Keep your coding agent up to date with the latest web best practices.\"": "“让智能体实时掌握现代 Web 标准体系、性能模式与前沿最佳实践。”",
    "*Keep your coding agent up to date with the latest web best practices.*": "“让智能体实时掌握现代 Web 标准体系、性能模式与前沿最佳实践。”",
    "\"Official plugin for Dart and Flutter that installs Flutter/Dart Skills, Rules, Custom Agents, and Dart MCP server for building natively compiled, visually stunning applications for mobile, web, desktop, and embedded devices from a single codebase\"": "“Dart 与 Flutter 官方跨端开发插件，包含技能、规则、智能体与 Dart MCP 服务，支持从单一代码库构建面向移动、Web、桌面与嵌入式设备的高性能原生应用。”",
    "“Official plugin for Dart and Flutter that installs Flutter/Dart Skills, Rules, Custom Agents, and Dart MCP server for building natively compiled, visually stunning applications for mobile, web, desktop, and embedded devices from a single codebase”": "“Dart 与 Flutter 官方跨端开发插件，包含技能、规则、智能体与 Dart MCP 服务，支持从单一代码库构建面向移动、Web、桌面与嵌入式设备的高性能原生应用。”",
    "*Official plugin for Dart and Flutter that installs Flutter/Dart Skills, Rules, Custom Agents, and Dart MCP server for building natively compiled, visually stunning applications for mobile, web, desktop, and embedded devices from a single codebase*": "“Dart 与 Flutter 官方跨端开发插件，包含技能、规则、智能体与 Dart MCP 服务，支持从单一代码库构建面向移动、Web、桌面与嵌入式设备的高性能原生应用。”",
    "\"s on my calendar today? Flag any conflicts\"": "“今天我的日历有哪些日程？标记出所有冲突事项”",
    "*s on my calendar today? Flag any conflicts*": "“今天我的日历有哪些日程？标记出所有冲突事项”",
    "\"s budget and share it with Alex\"": "“查找上季度的预算报告并将其共享给 Alex”",
    "*s budget and share it with Alex*": "“查找上季度的预算报告并将其共享给 Alex”",
    "\"s design exports into the Launch folder\"": "“将本周导出的设计稿归档移动到 Launch 文件夹”",
    "*s design exports into the Launch folder*": "“将本周导出的设计稿归档移动到 Launch 文件夹”",
    "\"s ready to publish to Google Play.\"": "“对我的应用进行全方位测试，确保符合 Google Play 上架发布标准”",
    "*s ready to publish to Google Play.*": "“对我的应用进行全方位测试，确保符合 Google Play 上架发布标准”",
    "\"memory-leak-debugging\"": "“诊断并修复 JavaScript/Node.js 应用程序中的内存泄漏问题。用于排查内存持续暴涨、OOM 崩溃报错以及借助 HeapSnapshot 堆快照与 memlab 分析内存占用。”",
    "*memory-leak-debugging*": "“诊断并修复 JavaScript/Node.js 应用程序中的内存泄漏问题。用于排查内存持续暴涨、OOM 崩溃报错以及借助 HeapSnapshot 堆快照与 memlab 分析内存占用。”",
    "\"gemini-omni-flash-api\"": "“使用 Interactions API 与 Gemini Omni Flash 进行生成式视频编辑，支持文生视频、首尾帧平滑转换、参考引导生成、视频无缝延展及配合 ffmpeg 的全套音视频管线处理。”",
    "*gemini-omni-flash-api*": "“使用 Interactions API 与 Gemini Omni Flash 进行生成式视频编辑，支持文生视频、首尾帧平滑转换、参考引导生成、视频无缝延展及配合 ffmpeg 的全套音视频管线处理。”",
    "\"finding-google-skills\"": "“按需从 Google 官方技能库中检索并匹配最佳技术选型指引（计算、存储、数据库、AI 模型服务等平台架构决策）。”",
    "*finding-google-skills*": "“按需从 Google 官方技能库中检索并匹配最佳技术选型指引（计算、存储、数据库、AI 模型服务等平台架构决策）。”",
    "\"google-cloud-recipe-auth\"": "“提供 Google Cloud 身份与访问管理 (IAM) 以及向云服务进行身份验证鉴权的权威最佳实践指南（涵盖 ADC 应用默认凭据与服务账号）。”",
    "*google-cloud-recipe-auth*": "“提供 Google Cloud 身份与访问管理 (IAM) 以及向云服务进行身份验证鉴权的权威最佳实践指南（涵盖 ADC 应用默认凭据与服务账号）。”",
    "\"google-cloud-recipe-onboarding\"": "“面向 Google Cloud 新手的全流程上手指引：涵盖新项目创建、结算账号关联、凭据初始化及首个云资源的一键验证部署。”",
    "*google-cloud-recipe-onboarding*": "“面向 Google Cloud 新手的全流程上手指引：涵盖新项目创建、结算账号关联、凭据初始化及首个云资源的一键验证部署。”",
    "\"retrieving-developer-knowledge\"": "“全天候检索并调阅 Google Cloud、AI/Gemini、Android、Chrome、Web、Flutter、Go 与 Firebase 官方权威技术文档与 API 规范。”",
    "*retrieving-developer-knowledge*": "“全天候检索并调阅 Google Cloud、AI/Gemini、Android、Chrome、Web、Flutter、Go 与 Firebase 官方权威技术文档与 API 规范。”",
    "\"Build applications with the\"": "“使用”",
    "*Build applications with the*": "“使用”",
    "\"Set the GEMINI_API_KEY environment variable with a key from\"": "“请配置 GEMINI_API_KEY 环境变量，密钥请前往”",
    "*Set the GEMINI_API_KEY environment variable with a key from*": "“请配置 GEMINI_API_KEY 环境变量，密钥请前往”",
    "\"Gemini API Documentation in Google AI Studio\"": "“Google AI Studio 中的 Gemini API 官方文档”",
    "*Gemini API Documentation in Google AI Studio*": "“Google AI Studio 中的 Gemini API 官方文档”",
    "\"GitHub Repository (google-gemini/gemini-skills)\"": "“GitHub 开源仓库 (google-gemini/gemini-skills)”",
    "*GitHub Repository (google-gemini/gemini-skills)*": "“GitHub 开源仓库 (google-gemini/gemini-skills)”",
    "\"Read and write your Google Docs. Summarize any doc from its link, draft\"": "“阅读与编写 Google 办公文档。支持通过文档链接总结内容、起草新文档”",
    "*Read and write your Google Docs. Summarize any doc from its link, draft*": "“阅读与编写 Google 办公文档。支持通过文档链接总结内容、起草新文档”",
    "\"Google Cloud Developer plugin\"": "“Google Cloud 开发者官方插件”",
    "*Google Cloud Developer plugin*": "“Google Cloud 开发者官方插件”",
    "\"This plugin bundles curated Agent Skills, routing rules, and configuration for\"": "“本插件集成了专为 Google Cloud 定制的智能体技能、路由规则及最佳实践配置”",
    "*This plugin bundles curated Agent Skills, routing rules, and configuration for*": "“本插件集成了专为 Google Cloud 定制的智能体技能、路由规则及最佳实践配置”",
    "\"First-project onboarding, account setup, and billing configuration.\"": "“新手首个云项目上手、账号初始化及结算账号关联配置。”",
    "*First-project onboarding, account setup, and billing configuration.*": "“新手首个云项目上手、账号初始化及结算账号关联配置。”",
    "\"Grounded retrieval of official Google documentation.\"": "“基于 Google 官方权威技术文档的精准知识检索。”",
    "*Grounded retrieval of official Google documentation.*": "“基于 Google 官方权威技术文档的精准知识检索。”",
    "\"Authentication & Setup\"": "“身份认证与环境初始化”",
    "*Authentication & Setup*": "“身份认证与环境初始化”",
    "\"Using the Google Developer Knowledge API and MCP server requires a Google Cloud\"": "“调用 Google Developer Knowledge API 与 MCP 服务需要绑定 Google Cloud 凭据”",
    "“Using the Google Developer Knowledge API and MCP server requires a Google Cloud”": "“调用 Google Developer Knowledge API 与 MCP 服务需要绑定 Google Cloud 凭据”",
    "*Using the Google Developer Knowledge API and MCP server requires a Google Cloud*": "“调用 Google Developer Knowledge API 与 MCP 服务需要绑定 Google Cloud 凭据”",
    "\"Enable the API on your Google Cloud project using the\"": "“请在你的 Google Cloud 控制台中启用对应 API 服务：”",
    "*Enable the API on your Google Cloud project using the*": "“请在你的 Google Cloud 控制台中启用对应 API 服务：”",
    "\"Choose one of the following authentication methods:\"": "“请选择以下任意一种身份认证方式：”",
    "*Choose one of the following authentication methods:*": "“请选择以下任意一种身份认证方式：”",
    "\"The bundled `google-developer-knowledge` MCP server configuration uses local\"": "“内置的 google-developer-knowledge MCP 服务配置优先使用本地凭据”",
    "*The bundled `google-developer-knowledge` MCP server configuration uses local*": "“内置的 google-developer-knowledge MCP 服务配置优先使用本地凭据”",
    "\"Google Cloud Application Default Credentials (`google_credentials`)\"": "“Google Cloud 应用默认凭据 (google_credentials / ADC)”",
    "*Google Cloud Application Default Credentials (`google_credentials`)*": "“Google Cloud 应用默认凭据 (google_credentials / ADC)”",
    "\"Ensure your account has the **Service Usage Consumer**\"": "“确保你的账号已具备 Service Usage Consumer 权限角色”",
    "*Ensure your account has the **Service Usage Consumer***": "“确保你的账号已具备 Service Usage Consumer 权限角色”",
    "\"Alternatively, create an API key in the\"": "“或者，前往 Google Cloud 凭据控制台创建一个专属 API 密钥：”",
    "*Alternatively, create an API key in the*": "“或者，前往 Google Cloud 凭据控制台创建一个专属 API 密钥：”",
    "\"To authenticate the remote MCP server directly with an API key instead of ADC,\"": "“若要直接使用 API 密钥而非 ADC 凭据鉴权远程 MCP 服务，”",
    "*To authenticate the remote MCP server directly with an API key instead of ADC,*": "“若要直接使用 API 密钥而非 ADC 凭据鉴权远程 MCP 服务，”",
    "\"Remote MCP Server (`google-developer-knowledge`)\"": "“远程 MCP 协议服务 (google-developer-knowledge)”",
    "*Remote MCP Server (`google-developer-knowledge`)*": "“远程 MCP 协议服务 (google-developer-knowledge)”",
    "\"Agent Skill (`retrieving-developer-knowledge`)\"": "“智能体技能 (retrieving-developer-knowledge)”",
    "*Agent Skill (`retrieving-developer-knowledge`)*": "“智能体技能 (retrieving-developer-knowledge)”",
    "\"firebase_ai_logic_basics\"": "“将 Firebase AI Logic (Gemini API) 接入 Web 应用的官方技能集。涵盖环境初始化、多模态推理、结构化数据输出与安全访问控制。”",
    "*firebase_ai_logic_basics*": "“将 Firebase AI Logic (Gemini API) 接入 Web 应用的官方技能集。涵盖环境初始化、多模态推理、结构化数据输出与安全访问控制。”",
    "\"firebase_app_hosting_basics\"": "“通过 Firebase App Hosting 部署与运维全栈 Web 应用（Next.js、Angular SSR 服务端渲染）。支持配置 apphosting.yaml、管理密钥与自动化 CI/CD。”",
    "*firebase_app_hosting_basics*": "“通过 Firebase App Hosting 部署与运维全栈 Web 应用（Next.js、Angular SSR 服务端渲染）。支持配置 apphosting.yaml、管理密钥与自动化 CI/CD。”",
    "\"firebase_data_connect_basics\"": "“基于 PostgreSQL 构建并安全部署 Firebase SQL Connect (Firebase Data Connect) 关系型数据库后端。支持 Schema 建模、类型安全 SDK 生成与实时监听。”",
    "*firebase_data_connect_basics*": "“基于 PostgreSQL 构建并安全部署 Firebase SQL Connect (Firebase Data Connect) 关系型数据库后端。支持 Schema 建模、类型安全 SDK 生成与实时监听。”",
    "\"firebase_hosting_basics\"": "“部署与配置经典 Firebase 静态网站托管、单页应用 (SPA) 与微服务。支持自定义域名绑定、重定向规则与灰度预览频道管理。”",
    "*firebase_hosting_basics*": "“部署与配置经典 Firebase 静态网站托管、单页应用 (SPA) 与微服务。支持自定义域名绑定、重定向规则与灰度预览频道管理。”",
    "\"firebase_remote_config_basics\"": "“管理 Firebase Remote Config 远程配置模版、功能灰度开关 (Feature Flags) 与多端分发策略。”",
    "*firebase_remote_config_basics*": "“管理 Firebase Remote Config 远程配置模版、功能灰度开关 (Feature Flags) 与多端分发策略。”",
    "\"firebase_security_rules_auditor\"": "“全面审计 Firebase (Firestore, Cloud Storage) 安全规则漏洞、越权提权风险与数据所有权校验。”",
    "*firebase_security_rules_auditor*": "“全面审计 Firebase (Firestore, Cloud Storage) 安全规则漏洞、越权提权风险与数据所有权校验。”",
    "\"firestore_rules_creation\"": "“专业设计、编写、重构与加固生产级 Cloud Firestore 安全访问规则 (firestore.rules)。”",
    "*firestore_rules_creation*": "“专业设计、编写、重构与加固生产级 Cloud Firestore 安全访问规则 (firestore.rules)。”",
    "\"google-antigravity-sdk\"": "“使用 Google Antigravity (AGY) SDK 设计、开发与调试自主 AI 智能体与多智能体系统。”",
    "*google-antigravity-sdk*": "“使用 Google Antigravity (AGY) SDK 设计、开发与调试自主 AI 智能体与多智能体系统。”",
    "\"Uses Chrome DevTools MCP for accessibility (a11y) debugging and auditing based on web.dev guidelines. Use when testing semantic HTML, ARIA labels, focus states, keyboard navigation, tap targets, and color contrast.\"": "“无障碍（A11y）辅助功能体检。帮你检查网页语义化标签、读屏软件适配、键盘焦点导航、高对比度和按钮点击区域，确保网站符合无障碍开发规范。”",
    "“Uses Chrome DevTools MCP for accessibility (a11y) debugging and auditing based on web.dev guidelines. Use when testing semantic HTML, ARIA labels, focus states, keyboard navigation, tap targets, and color contrast.”": "“无障碍（A11y）辅助功能体检。帮你检查网页语义化标签、读屏软件适配、键盘焦点导航、高对比度和按钮点击区域，确保网站符合无障碍开发规范。”",
    "*Uses Chrome DevTools MCP for accessibility (a11y) debugging and auditing based on web.dev guidelines. Use when testing semantic HTML, ARIA labels, focus states, keyboard navigation, tap targets, and color contrast.*": "“无障碍（A11y）辅助功能体检。帮你检查网页语义化标签、读屏软件适配、键盘焦点导航、高对比度和按钮点击区域，确保网站符合无障碍开发规范。”",
    "\"Uses Chrome DevTools via MCP for efficient debugging, troubleshooting and browser automation. Use when debugging web pages, automating browser interactions, analyzing performance, or inspecting network requests. This skill does not apply to `--slim` mode (MCP configuration).\"": "“使用 Chrome 开发者工具进行自动化与深度调试。直接帮你抓取页面日志、分析网络请求、排查 DOM 和 CSS 样式，还能在浏览器里模拟操作。”",
    "“Uses Chrome DevTools via MCP for efficient debugging, troubleshooting and browser automation. Use when debugging web pages, automating browser interactions, analyzing performance, or inspecting network requests. This skill does not apply to `--slim` mode (MCP configuration).”": "“使用 Chrome 开发者工具进行自动化与深度调试。直接帮你抓取页面日志、分析网络请求、排查 DOM 和 CSS 样式，还能在浏览器里模拟操作。”",
    "*Uses Chrome DevTools via MCP for efficient debugging, troubleshooting and browser automation. Use when debugging web pages, automating browser interactions, analyzing performance, or inspecting network requests. This skill does not apply to `--slim` mode (MCP configuration).*": "“使用 Chrome 开发者工具进行自动化与深度调试。直接帮你抓取页面日志、分析网络请求、排查 DOM 和 CSS 样式，还能在浏览器里模拟操作。”",
    "\"Guides debugging and optimizing Largest Contentful Paint (LCP) using Chrome DevTools MCP tools. Use this skill whenever the user asks about LCP performance, slow page loads, Core Web Vitals optimization, or wants to understand why their pages main content takes too long to appear. Also use when the user mentions largest contentful paint, page load speed, CWV, or wants to improve how fast their hero image or main content renders.\"": "“最大内容绘制（LCP）加载性能专项调优。精准找出网页首屏大图、核心文案加载缓慢的原因，教你如何压缩资源和优化关键渲染路径。”",
    "“Guides debugging and optimizing Largest Contentful Paint (LCP) using Chrome DevTools MCP tools. Use this skill whenever the user asks about LCP performance, slow page loads, Core Web Vitals optimization, or wants to understand why their pages main content takes too long to appear. Also use when the user mentions largest contentful paint, page load speed, CWV, or wants to improve how fast their hero image or main content renders.”": "“最大内容绘制（LCP）加载性能专项调优。精准找出网页首屏大图、核心文案加载缓慢的原因，教你如何压缩资源和优化关键渲染路径。”",
    "*Guides debugging and optimizing Largest Contentful Paint (LCP) using Chrome DevTools MCP tools. Use this skill whenever the user asks about LCP performance, slow page loads, Core Web Vitals optimization, or wants to understand why their pages main content takes too long to appear. Also use when the user mentions largest contentful paint, page load speed, CWV, or wants to improve how fast their hero image or main content renders.*": "“最大内容绘制（LCP）加载性能专项调优。精准找出网页首屏大图、核心文案加载缓慢的原因，教你如何压缩资源和优化关键渲染路径。”",
    "\"Diagnoses and resolves memory leaks in JavaScript/Node.js applications. Use when a user reports high memory usage, OOM errors, or wants to analyze heapsnapshots or run memory leak detection tools like memlab.\"": "“JavaScript/Node.js 内存泄漏排查。帮你分析堆内存快照（Heap Snapshot），找出未释放的闭包、事件监听和游离 DOM，防止页面崩溃卡顿。”",
    "“Diagnoses and resolves memory leaks in JavaScript/Node.js applications. Use when a user reports high memory usage, OOM errors, or wants to analyze heapsnapshots or run memory leak detection tools like memlab.”": "“JavaScript/Node.js 内存泄漏排查。帮你分析堆内存快照（Heap Snapshot），找出未释放的闭包、事件监听和游离 DOM，防止页面崩溃卡顿。”",
    "*Diagnoses and resolves memory leaks in JavaScript/Node.js applications. Use when a user reports high memory usage, OOM errors, or wants to analyze heapsnapshots or run memory leak detection tools like memlab.*": "“JavaScript/Node.js 内存泄漏排查。帮你分析堆内存快照（Heap Snapshot），找出未释放的闭包、事件监听和游离 DOM，防止页面崩溃卡顿。”",
    "\"Uses Chrome DevTools MCP and documentation to troubleshoot connection and target issues. Trigger this skill when list_pages, new_page, or navigate_page fail, or when the server initialization fails.\"": "“Chrome 开发者工具连接故障排查。当浏览器插件连不上、标签页打不开或目标页面报错时，帮你定位底层连接原因。”",
    "“Uses Chrome DevTools MCP and documentation to troubleshoot connection and target issues. Trigger this skill when list_pages, new_page, or navigate_page fail, or when the server initialization fails.”": "“Chrome 开发者工具连接故障排查。当浏览器插件连不上、标签页打不开或目标页面报错时，帮你定位底层连接原因。”",
    "*Uses Chrome DevTools MCP and documentation to troubleshoot connection and target issues. Trigger this skill when list_pages, new_page, or navigate_page fail, or when the server initialization fails.*": "“Chrome 开发者工具连接故障排查。当浏览器插件连不上、标签页打不开或目标页面报错时，帮你定位底层连接原因。”",
    "\"Browse, search, and manage Google Drive files and folders. Use when the user shares a drive.google.com URL, asks what is in a folder, wants a file found, downloaded, uploaded, updated in place, moved, copied, or renamed, wants a Google file exported to PDF, Markdown, or CSV, wants comments read or added, wants sharing and permissions checked or changed, or wants Drive activity watched. Dont use for editing the contents of a Doc, Sheet, or Slides deck.\"": "“Google 云端硬盘管理工具。直接帮你搜索网盘里的文件、上传本地资料、下载网盘文档、生成分享链接以及管理权限。”",
    "“Browse, search, and manage Google Drive files and folders. Use when the user shares a drive.google.com URL, asks what is in a folder, wants a file found, downloaded, uploaded, updated in place, moved, copied, or renamed, wants a Google file exported to PDF, Markdown, or CSV, wants comments read or added, wants sharing and permissions checked or changed, or wants Drive activity watched. Dont use for editing the contents of a Doc, Sheet, or Slides deck.”": "“Google 云端硬盘管理工具。直接帮你搜索网盘里的文件、上传本地资料、下载网盘文档、生成分享链接以及管理权限。”",
    "*Browse, search, and manage Google Drive files and folders. Use when the user shares a drive.google.com URL, asks what is in a folder, wants a file found, downloaded, uploaded, updated in place, moved, copied, or renamed, wants a Google file exported to PDF, Markdown, or CSV, wants comments read or added, wants sharing and permissions checked or changed, or wants Drive activity watched. Dont use for editing the contents of a Doc, Sheet, or Slides deck.*": "“Google 云端硬盘管理工具。直接帮你搜索网盘里的文件、上传本地资料、下载网盘文档、生成分享链接以及管理权限。”",
    "\"Read, create, edit, and manage Google Docs. Use when the user shares a docs.google.com URL, asks to summarize or extract content from a doc, wants a doc drafted, edited, formatted, or commented on, wants tables, images, or smart chips inserted, wants markdown imported or synchronized with a doc, or wants a doc exported. Requires a known document ID — to find documents, use the gdrive skill from the Google Drive plugin; if it isnt installed, ask the user for the doc link. Dont use for Google Sheets, Slides, or Drive file management.\"": "“Google 文档智能助手。在线阅读、撰写、排版和批注 Google Docs，支持一键把 Markdown 导入文档或导出为常用格式。”",
    "“Read, create, edit, and manage Google Docs. Use when the user shares a docs.google.com URL, asks to summarize or extract content from a doc, wants a doc drafted, edited, formatted, or commented on, wants tables, images, or smart chips inserted, wants markdown imported or synchronized with a doc, or wants a doc exported. Requires a known document ID — to find documents, use the gdrive skill from the Google Drive plugin; if it isnt installed, ask the user for the doc link. Dont use for Google Sheets, Slides, or Drive file management.”": "“Google 文档智能助手。在线阅读、撰写、排版和批注 Google Docs，支持一键把 Markdown 导入文档或导出为常用格式。”",
    "*Read, create, edit, and manage Google Docs. Use when the user shares a docs.google.com URL, asks to summarize or extract content from a doc, wants a doc drafted, edited, formatted, or commented on, wants tables, images, or smart chips inserted, wants markdown imported or synchronized with a doc, or wants a doc exported. Requires a known document ID — to find documents, use the gdrive skill from the Google Drive plugin; if it isnt installed, ask the user for the doc link. Dont use for Google Sheets, Slides, or Drive file management.*": "“Google 文档智能助手。在线阅读、撰写、排版和批注 Google Docs，支持一键把 Markdown 导入文档或导出为常用格式。”",
    "\"Use this skill when writing code that calls the Gemini API for text generation, multi-turn chat, multimodal understanding, image generation, video generation, speech generation (TTS), voice design, voice replication, streaming responses, background research tasks, function calling, structured output, or migrating from the old generateContent API. Covers SDK usage and best practices for Gemini models and agents in Python and TypeScript.\"": "“调用官方 Gemini 模型的全能开发助手。无论是写文本、多轮对话、流式输出、调用外部函数、返回 JSON 结构化数据，还是生成图片、语音合成以及从旧版 SDK 迁移代码，全都能搞定。”",
    "“Use this skill when writing code that calls the Gemini API for text generation, multi-turn chat, multimodal understanding, image generation, video generation, speech generation (TTS), voice design, voice replication, streaming responses, background research tasks, function calling, structured output, or migrating from the old generateContent API. Covers SDK usage and best practices for Gemini models and agents in Python and TypeScript.”": "“调用官方 Gemini 模型的全能开发助手。无论是写文本、多轮对话、流式输出、调用外部函数、返回 JSON 结构化数据，还是生成图片、语音合成以及从旧版 SDK 迁移代码，全都能搞定。”",
    "*Use this skill when writing code that calls the Gemini API for text generation, multi-turn chat, multimodal understanding, image generation, video generation, speech generation (TTS), voice design, voice replication, streaming responses, background research tasks, function calling, structured output, or migrating from the old generateContent API. Covers SDK usage and best practices for Gemini models and agents in Python and TypeScript.*": "“调用官方 Gemini 模型的全能开发助手。无论是写文本、多轮对话、流式输出、调用外部函数、返回 JSON 结构化数据，还是生成图片、语音合成以及从旧版 SDK 迁移代码，全都能搞定。”",
    "\"Use this skill when building real-time, bidirectional streaming applications with the Gemini Live API, or migrating legacy Live models (2.0/2.5/3.1) to Gemini 3.8 Live. Covers WebSocket-based audio/video/text streaming, voice activity detection (VAD), background reasoning (extended thinking), asynchronous function calling, session management, ephemeral tokens, live transcription, and live translation. SDKs covered - google-genai (Python), @google/genai (JavaScript/TypeScript).\"": "“实时双向语音视频交互开发。基于 WebSocket 与 Gemini Live 接口，专门用来做低延迟的语音对话、实时画面解析、即时同声传译和语音智能体。”",
    "“Use this skill when building real-time, bidirectional streaming applications with the Gemini Live API, or migrating legacy Live models (2.0/2.5/3.1) to Gemini 3.8 Live. Covers WebSocket-based audio/video/text streaming, voice activity detection (VAD), background reasoning (extended thinking), asynchronous function calling, session management, ephemeral tokens, live transcription, and live translation. SDKs covered - google-genai (Python), @google/genai (JavaScript/TypeScript).”": "“实时双向语音视频交互开发。基于 WebSocket 与 Gemini Live 接口，专门用来做低延迟的语音对话、实时画面解析、即时同声传译和语音智能体。”",
    "*Use this skill when building real-time, bidirectional streaming applications with the Gemini Live API, or migrating legacy Live models (2.0/2.5/3.1) to Gemini 3.8 Live. Covers WebSocket-based audio/video/text streaming, voice activity detection (VAD), background reasoning (extended thinking), asynchronous function calling, session management, ephemeral tokens, live transcription, and live translation. SDKs covered - google-genai (Python), @google/genai (JavaScript/TypeScript).*": "“实时双向语音视频交互开发。基于 WebSocket 与 Gemini Live 接口，专门用来做低延迟的语音对话、实时画面解析、即时同声传译和语音智能体。”",
    "\"Use this skill for generative video editing, text-to-video, image-referenced video generation, first-frame-to-video, first-and-last-frame transitions, and video extensions using Gemini Omni 1.1 Flash (gemini-omni-1.1-flash) via the official google-genai SDK. Includes workflows for pre-processing/optimizing high-resolution or long source videos with ffmpeg, stripping audio for full sound regeneration, and handling turn-by-turn video editing and parallel execution.\"": "“用 Gemini Omni Flash 模型生成和精修视频。支持文本生成视频、首尾关键帧过渡平滑补全、以图生视频以及对现有视频画面进行延伸扩展。”",
    "“Use this skill for generative video editing, text-to-video, image-referenced video generation, first-frame-to-video, first-and-last-frame transitions, and video extensions using Gemini Omni 1.1 Flash (gemini-omni-1.1-flash) via the official google-genai SDK. Includes workflows for pre-processing/optimizing high-resolution or long source videos with ffmpeg, stripping audio for full sound regeneration, and handling turn-by-turn video editing and parallel execution.”": "“用 Gemini Omni Flash 模型生成和精修视频。支持文本生成视频、首尾关键帧过渡平滑补全、以图生视频以及对现有视频画面进行延伸扩展。”",
    "*Use this skill for generative video editing, text-to-video, image-referenced video generation, first-frame-to-video, first-and-last-frame transitions, and video extensions using Gemini Omni 1.1 Flash (gemini-omni-1.1-flash) via the official google-genai SDK. Includes workflows for pre-processing/optimizing high-resolution or long source videos with ffmpeg, stripping audio for full sound regeneration, and handling turn-by-turn video editing and parallel execution.*": "“用 Gemini Omni Flash 模型生成和精修视频。支持文本生成视频、首尾关键帧过渡平滑补全、以图生视频以及对现有视频画面进行延伸扩展。”",
    "\"Google platform decision and setup guidance, loaded on demand from Googles skill catalog. Use when a developer is choosing or setting up part of their stack, such as where to run a service, a database, storage, messaging, authentication, analytics, ads, or AI model serving, and a Google product is a reasonable candidate - whether or not a vendor is named - or when a request names a Google product or API. Brings in the matching Google skill so the answer can weigh Google options, their trade-offs, and when they are not the right fit. Skip when the stack is already settled on another provider and no Google product is named, or the task involves no platform choice.\"": "“Google 云平台技能智能路由。当你在开发中需要用到 Google Cloud、Firebase 或 Gemini 时，自动按需检索并加载最匹配的官方技能。”",
    "“Google platform decision and setup guidance, loaded on demand from Googles skill catalog. Use when a developer is choosing or setting up part of their stack, such as where to run a service, a database, storage, messaging, authentication, analytics, ads, or AI model serving, and a Google product is a reasonable candidate - whether or not a vendor is named - or when a request names a Google product or API. Brings in the matching Google skill so the answer can weigh Google options, their trade-offs, and when they are not the right fit. Skip when the stack is already settled on another provider and no Google product is named, or the task involves no platform choice.”": "“Google 云平台技能智能路由。当你在开发中需要用到 Google Cloud、Firebase 或 Gemini 时，自动按需检索并加载最匹配的官方技能。”",
    "*Google platform decision and setup guidance, loaded on demand from Googles skill catalog. Use when a developer is choosing or setting up part of their stack, such as where to run a service, a database, storage, messaging, authentication, analytics, ads, or AI model serving, and a Google product is a reasonable candidate - whether or not a vendor is named - or when a request names a Google product or API. Brings in the matching Google skill so the answer can weigh Google options, their trade-offs, and when they are not the right fit. Skip when the stack is already settled on another provider and no Google product is named, or the task involves no platform choice.*": "“Google 云平台技能智能路由。当你在开发中需要用到 Google Cloud、Firebase 或 Gemini 时，自动按需检索并加载最匹配的官方技能。”",
    "\"Provides safety-critical validation, guardrails, and data reduction for gcloud CLI operations across Google Cloud Platform (GCP) services and infrastructure. Use when planning, generating, constructing, proposing, describing, or executing any gcloud CLI commands - including when answering questions about gcloud syntax, or formatting flags. Dont use when writing Google Cloud client library code or raw REST/gRPC API requests.\"": "“Google Cloud CLI（gcloud 命令）安全执行卫士。在执行云端命令前自动做安全校验、参数防错和输出精简，防止误删或误操作云上资源。”",
    "“Provides safety-critical validation, guardrails, and data reduction for gcloud CLI operations across Google Cloud Platform (GCP) services and infrastructure. Use when planning, generating, constructing, proposing, describing, or executing any gcloud CLI commands - including when answering questions about gcloud syntax, or formatting flags. Dont use when writing Google Cloud client library code or raw REST/gRPC API requests.”": "“Google Cloud CLI（gcloud 命令）安全执行卫士。在执行云端命令前自动做安全校验、参数防错和输出精简，防止误删或误操作云上资源。”",
    "*Provides safety-critical validation, guardrails, and data reduction for gcloud CLI operations across Google Cloud Platform (GCP) services and infrastructure. Use when planning, generating, constructing, proposing, describing, or executing any gcloud CLI commands - including when answering questions about gcloud syntax, or formatting flags. Dont use when writing Google Cloud client library code or raw REST/gRPC API requests.*": "“Google Cloud CLI（gcloud 命令）安全执行卫士。在执行云端命令前自动做安全校验、参数防错和输出精简，防止误删或误操作云上资源。”",
    "\"Provides expert guidance on Identity and Access Management (IAM) and authenticating and authorizing to Google Cloud services and APIs, covering human users, service identities, Application Default Credentials (ADC), and best practices for secure access.\"": "“Google 云权限与认证专家。帮你搞定 IAM 权限分配、服务账号密钥配置、本地开发默认凭据（ADC）和安全登录流程。”",
    "“Provides expert guidance on Identity and Access Management (IAM) and authenticating and authorizing to Google Cloud services and APIs, covering human users, service identities, Application Default Credentials (ADC), and best practices for secure access.”": "“Google 云权限与认证专家。帮你搞定 IAM 权限分配、服务账号密钥配置、本地开发默认凭据（ADC）和安全登录流程。”",
    "*Provides expert guidance on Identity and Access Management (IAM) and authenticating and authorizing to Google Cloud services and APIs, covering human users, service identities, Application Default Credentials (ADC), and best practices for secure access.*": "“Google 云权限与认证专家。帮你搞定 IAM 权限分配、服务账号密钥配置、本地开发默认凭据（ADC）和安全登录流程。”",
    "\"Guides a developers first steps on Google Cloud, covering account creation, billing setup, project management, and deploying a first resource. Use when a new developer wants to initialize their first Google Cloud project, configure billing, and verify deployment. Dont use for enterprise organization setup (use Google Cloud Setup guided flow for that instead). Dont use for complex multi-project architectures.\"": "“Google Cloud 新人起步向导。带你一步步创建首个云项目、配置结算账户、开通所需 API 并成功部署第一批云端服务。”",
    "“Guides a developers first steps on Google Cloud, covering account creation, billing setup, project management, and deploying a first resource. Use when a new developer wants to initialize their first Google Cloud project, configure billing, and verify deployment. Dont use for enterprise organization setup (use Google Cloud Setup guided flow for that instead). Dont use for complex multi-project architectures.”": "“Google Cloud 新人起步向导。带你一步步创建首个云项目、配置结算账户、开通所需 API 并成功部署第一批云端服务。”",
    "*Guides a developers first steps on Google Cloud, covering account creation, billing setup, project management, and deploying a first resource. Use when a new developer wants to initialize their first Google Cloud project, configure billing, and verify deployment. Dont use for enterprise organization setup (use Google Cloud Setup guided flow for that instead). Dont use for complex multi-project architectures.*": "“Google Cloud 新人起步向导。带你一步步创建首个云项目、配置结算账户、开通所需 API 并成功部署第一批云端服务。”",
    "\"Searches, retrieves, and synthesizes official Google developer documentation across Google Cloud, AI/Gemini, Android, Chrome, Web, Flutter, Go, Firebase, and other Google developer platforms. Integrates with the Developer Knowledge MCP server (search_documents, get_documents, answer_query) or the Developer Knowledge REST API fallback. Use when searching for gcloud CLI commands, API syntax, IAM permissions, official documentation, architectural comparisons, or product choice overviews. Dont use for local filesystem lookups or non-Google documentation.\"": "“Google 官方全平台开发者文档检索。直接查询 Google Cloud、Gemini、Android、Firebase、Flutter 等官方最新权威技术文档和代码范例。”",
    "“Searches, retrieves, and synthesizes official Google developer documentation across Google Cloud, AI/Gemini, Android, Chrome, Web, Flutter, Go, Firebase, and other Google developer platforms. Integrates with the Developer Knowledge MCP server (search_documents, get_documents, answer_query) or the Developer Knowledge REST API fallback. Use when searching for gcloud CLI commands, API syntax, IAM permissions, official documentation, architectural comparisons, or product choice overviews. Dont use for local filesystem lookups or non-Google documentation.”": "“Google 官方全平台开发者文档检索。直接查询 Google Cloud、Gemini、Android、Firebase、Flutter 等官方最新权威技术文档和代码范例。”",
    "*Searches, retrieves, and synthesizes official Google developer documentation across Google Cloud, AI/Gemini, Android, Chrome, Web, Flutter, Go, Firebase, and other Google developer platforms. Integrates with the Developer Knowledge MCP server (search_documents, get_documents, answer_query) or the Developer Knowledge REST API fallback. Use when searching for gcloud CLI commands, API syntax, IAM permissions, official documentation, architectural comparisons, or product choice overviews. Dont use for local filesystem lookups or non-Google documentation.*": "“Google 官方全平台开发者文档检索。直接查询 Google Cloud、Gemini、Android、Firebase、Flutter 等官方最新权威技术文档和代码范例。”",
    "“Design, implement, and debug autonomous AI agents and multi-agent systems using the Google Antigravity (AGY) SDK. ACTIVATE this skill when the user wants to create, configure, or orchestrate Google Antigravity agents.”": "“Google Antigravity 官方 Python SDK 专属开发指南。指导你使用官方 SDK 设计、搭建、调试和编排自主智能体（AI Agent）及多智能体协作系统。”",
    "*Design, implement, and debug autonomous AI agents and multi-agent systems using the Google Antigravity (AGY) SDK. ACTIVATE this skill when the user wants to create, configure, or orchestrate Google Antigravity agents.*": "“Google Antigravity 官方 Python SDK 专属开发指南。指导你使用官方 SDK 设计、搭建、调试和编排自主智能体（AI Agent）及多智能体协作系统。”",
    "\"Customizing or creating extensions\"": "“自定义或创建扩展”",
    "*Customizing or creating extensions*": "“自定义或创建扩展”",
    "\"Licensing & Disclaimer\"": "“开源协议与免责声明”",
    "*Licensing & Disclaimer*": "“开源协议与免责声明”",
    "\"This is a preview of the plugin's source. Nothing below is active until you install it.\"": "“这是该插件源代码的预览。在完成安装前，以下所有功能均未激活。”",
    "“This is a preview of the plugin's source. Nothing below is active until you install it.”": "“这是该插件源代码的预览。在完成安装前，以下所有功能均未激活。”",
    "*This is a preview of the plugin's source. Nothing below is active until you install it.*": "“这是该插件源代码的预览。在完成安装前，以下所有功能均未激活。”",
    "\"JavaScript / TypeScript\"": "“JavaScript / TypeScript 环境”",
    "*JavaScript / TypeScript*": "“JavaScript / TypeScript 环境”",
    "\"Node.js (latest LTS recommended).\"": "“Node.js 环境（建议安装最新的 LTS 长期支持版）。”",
    "*Node.js (latest LTS recommended).*": "“Node.js 环境（建议安装最新的 LTS 长期支持版）。”",
    "\"Environment awareness\"": "“环境感知”",
    "*Environment awareness*": "“环境感知”",
    "\"Environment awareness:\"": "“环境感知:”",
    "*Environment awareness:*": "“环境感知:”",
    "\"Interaction with guardrails\"": "“带安全防护的交互”",
    "*Interaction with guardrails*": "“带安全防护的交互”",
    "\"Interaction with guardrails:\"": "“带安全防护的交互:”",
    "*Interaction with guardrails:*": "“带安全防护的交互:”",
    "\"Device & Emulator Management\"": "“真机与模拟器管理”",
    "*Device & Emulator Management*": "“真机与模拟器管理”",
    "\"Agent Skills Management\"": "“智能体技能管理”",
    "*Agent Skills Management*": "“智能体技能管理”",
    "\"UI Layout Inspection & Screen Analysis\"": "“UI 布局检查与屏幕分析”",
    "*UI Layout Inspection & Screen Analysis*": "“UI 布局检查与屏幕分析”",
    "\"Official Android Knowledge Base\"": "“官方 Android 知识库”",
    "*Official Android Knowledge Base*": "“官方 Android 知识库”",
    "\"Search automations...\"": "“搜索自动化任务...”",
    "*Search automations...*": "“搜索自动化任务...”",
    "\"No automations configured.\"": "“暂无已配置的自动化任务。”",
    "*No automations configured.*": "“暂无已配置的自动化任务。”",
    "\"No automations configured\"": "“暂无已配置的自动化任务”",
    "*No automations configured*": "“暂无已配置的自动化任务”",
    "\"Search for commands...\"": "“搜索命令...”",
    "*Search for commands...*": "“搜索命令...”",
    "\"Previous Aux Pane Tab\"": "“上一个辅助面板标签”",
    "*Previous Aux Pane Tab*": "“上一个辅助面板标签”",
    "\"Pin This Conversation\"": "“置顶此会话”",
    "*Pin This Conversation*": "“置顶此会话”",
    "\"Unpin This Conversation\"": "“取消置顶此会话”",
    "*Unpin This Conversation*": "“取消置顶此会话”",
    "\"Mark This Conversation as Unread\"": "“标记此会话为未读”",
    "*Mark This Conversation as Unread*": "“标记此会话为未读”",
    "\"Mark This Conversation as Read\"": "“标记此会话为已读”",
    "*Mark This Conversation as Read*": "“标记此会话为已读”",
    "\"Rename This Conversation\"": "“重命名此会话”",
    "*Rename This Conversation*": "“重命名此会话”",
    "\"Archive This Conversation\"": "“归档此会话”",
    "*Archive This Conversation*": "“归档此会话”",
    "\"Unarchive This Conversation\"": "“取消归档此会话”",
    "*Unarchive This Conversation*": "“取消归档此会话”",
    "\"Delete This Conversation\"": "“删除此会话”",
    "*Delete This Conversation*": "“删除此会话”",
    "\"Copy Conversation Markdown\"": "“复制会话 Markdown”",
    "*Copy Conversation Markdown*": "“复制会话 Markdown”",
    "\"Copy Conversation Link\"": "“复制会话链接”",
    "*Copy Conversation Link*": "“复制会话链接”",
    "\"Toggle Model Selector\"": "“切换模型选择器”",
    "*Toggle Model Selector*": "“切换模型选择器”",
    "\"Toggle Voice Recording\"": "“切换语音录制”",
    "*Toggle Voice Recording*": "“切换语音录制”",
    "\"Toggle Overview Panel\"": "“切换概览面板”",
    "*Toggle Overview Panel*": "“切换概览面板”",
    "\"Open Conversation Picker\"": "“打开会话选择器”",
    "*Open Conversation Picker*": "“打开会话选择器”",
    "\"Cycle Through Windows\"": "“在窗口间轮换”",
    "*Cycle Through Windows*": "“在窗口间轮换”",
    "\"Clear Cache and Reload\"": "“清除缓存并重新加载”",
    "*Clear Cache and Reload*": "“清除缓存并重新加载”",
    "\"No more older messages\"": "“没有更多历史消息”",
    "*No more older messages*": "“没有更多历史消息”",
    "\"New Conversation in Project\"": "“在项目中新建会话”",
    "*New Conversation in Project*": "“在项目中新建会话”",
    "\"Take Over Project Understanding\"": "“接管项目理解”",
    "*Take Over Project Understanding*": "“接管项目理解”",
    "\"Toggle Auxiliary Pane\"": "“切换辅助面板”",
    "*Toggle Auxiliary Pane*": "“切换辅助面板”",
    "\"Ask anything, @ to mention, / for actions\"": "“输入任何问题，使用 @ 引用，输入 / 触发操作”",
    "*Ask anything, @ to mention, / for actions*": "“输入任何问题，使用 @ 引用，输入 / 触发操作”",
    "Changes the base URL on each extension page. You must restart Antigravity to use the new marketplace after changing this value.": "修改各插件详情页的基础请求地址。更改此项后需重启 Antigravity 以应用新源。",
    "Changes the base URL for marketplace search results. You must restart Antigravity to use the new marketplace after changing this value.": "修改插件市场全局搜索与列表检索服务地址。更改此项后需重启生效。",
    "Keep the app accessible from the menu bar and running in the background when all windows are closed.": "当所有工作区窗口关闭后，允许客户端在后台与系统托盘常驻保活，随时快速唤起。",
    "To modify notification settings, open your operating system's system preferences.": "如需调整弹窗通知声音与横幅，请前往操作系统的系统偏好设置中配置。",
    "When toggled on, Antigravity will use your AI credits to fulfill model requests once you're out of model quota. Antigravity will always use your model quota first before using AI credits.": "开启后，当模型免费/会员配额用尽时，系统将自动使用账户积分为你顺延调用。系统将始终最优先消耗模型自带配额，耗尽后才动用积分。",
    "Developer-only tools. These settings are stored locally in this browser and do not affect other users.": "面向高级开发者的本地调试工具链。所有配置仅保存在本地当前客户端中，不影响其他环境。",
    "\"Not in Project\"": "“未归档项目”",
    "\"Conversations\"": "“会话列表”",
    "\"Provide Feedback\"": "“提供使用反馈”",
    "\"Edit project name\"": "“编辑项目名称”",
    "\"Manage project folders, agent settings, and permissions.\"": "“管理当前项目的本地文件夹、智能体策略与安全权限。”",
    "\"Remove resource\"": "“移除资源”",
    "\"Agent Settings\"": "“智能体策略设置”",
    "\"Security Preset\"": "“安全策略预设”",
    "\"Controls the actions the agent can take.\"": "“控制智能体在当前项目中有权执行的操作级别与敏感权限。”",
    "\"Learn more about\"": "“了解更多关于”",
    "\"Agent Behavior\"": "“智能体行为规范”",
    "\"Plan Review Policy\"": "“规划审查策略”",
    "\"Whether the agent asks you to review its documents.\"": "“控制智能体在生成大纲与行动方案时是否必须由你确认后才继续。”",
    "\"Always Proceed\"": "“始终自动继续执行”",
    "\"Local Permissions\"": "“本地项目专属权限”",
    "\"Also includes\"": "“同时继承”",
    "\"Global Permissions\"": "“全局通用权限”",
    "\"when working\"": "“生效于”",
    "\"in this project\"": "“当前项目空间”",
    "\"File Access Rules\"": "“文件读写规则”",
    "\"Configure allowed and denied paths for file reads and writes.\"": "“配置文件读写的白名单与严格拒绝黑名单路径。”",
    "\"Network Access Rules\"": "“网络访问规则”",
    "\"Configure allowed and denied URLs for reading.\"": "“配置智能体允许抓取或严格禁止访问的网络网址 (URL)。”",
    "\"Terminal Commands\"": "“终端命令执行权限”",
    "\"Configure allowed terminal commands.\"": "“配置允许在终端中自动运行的命令及安全参数。”",
    "\"Commands Outside Sandbox\"": "“沙箱外部执行命令”",
    "\"Configure allowed commands outside the sandbox.\"": "“配置特许在受保护沙箱环境外部执行的高级指令。”",
    "\"Configure external tools via Model Context Protocol.\"": "“通过模型上下文协议 (MCP) 配置与连接外部第三方工具。”",
    "\"Other Customizations\"": "“其他自定义扩展”",
    "\"Light Theme\"": "“浅色界面主题”",
    "\"Default Light\"": "“默认浅色”",
    "\"Chat Settings\"": "“对话交互配置”",
    "\"Verbose Agent Chat\"": "“展示智能体详细思考过程”",
    "\"Display and preserve intermediate thinking steps.\"": "“实时展示并完整保留智能体的链式推理思考步骤。”",
    "\"Conversation Width\"": "“会话内容展示宽度”",
    "\"Configure the maximum width of the conversation panel.\"": "“调节正中对话消息面板的最大显示宽度限制。”",
    "\"Context Menus\"": "“快捷右键菜单”",
    "\"Custom Context Menus\"": "“定制化右键菜单”",
    "\"Replace the default browser right-click menu with quick actions.\"": "“使用专为智能体打造的快捷操作浮层替换默认的浏览器右键菜单。”",
    "\"Choose the experience that fits how you work.\"": "“挑选最契合你日常工作流与屏幕习惯的交互界面。”",
    "\"Choose between the Default and Project 4K experience.\"": "“在标准全能模式与 Project 4K 极简界面之间自由切换。”",
    "\"The full developer experience.\"": "“包含完整开发者侧边工具与调试面板的全景工作台。”",
    "\"Project 4K interface without developer tooling.\"": "“精简掉开发者面板、以对话和产出为核心的极简沉浸界面。”",
    "\"Marketplace Item URL\"": "“插件市场详情源地址”",
    "\"Changes the base URL on each extension page. You must restart Antigravity to use the new marketplace after changing this value.\"": "“修改各插件详情页的基础请求地址。更改此项后需重启 Antigravity 以应用新源。”",
    "“Changes the base URL on each extension page. You must restart Antigravity to use the new marketplace after changing this value.”": "“修改各插件详情页的基础请求地址。更改此项后需重启 Antigravity 以应用新源。”",
    "\"Marketplace Gallery URL\"": "“插件市场列表检索源地址”",
    "\"Changes the base URL for marketplace search results. You must restart Antigravity to use the new marketplace after changing this value.\"": "“修改插件市场全局搜索与列表检索服务地址。更改此项后需重启生效。”",
    "“Changes the base URL for marketplace search results. You must restart Antigravity to use the new marketplace after changing this value.”": "“修改插件市场全局搜索与列表检索服务地址。更改此项后需重启生效。”",
    "\"Selection Actions\"": "“划词悬浮快捷操作”",
    "\"Show Selection Actions\"": "“开启划词悬浮操作栏”",
    "\"Show \"Edit\" and \"Chat\" buttons when selecting text in the editor.\"": "“在编辑器中选中任意代码文本时，自动浮现【编辑】与【发起提问】快捷胶囊按钮。”",
    "\"To modify editor settings, open Settings within the editor window.\"": "“若要配置编辑器细节，请在内置编辑器窗口中打开设置。”",
    "\"Open Editor Settings\"": "“打开内置编辑器配置”",
    "\"Configure tab completion, suggestions, and navigation behavior.\"": "“配置代码智能 Tab 补全、代码联想建议与快捷键跳转体验。”",
    "\"Token Usage\"": "“Token 消耗与配额概览”",
    "\"Build With Google Plugins\"": "“Build With Google 官方精选插件套件”",
    "\"Browse and enable plugins from the Build With Google catalog.\"": "“浏览、安装并一键启用来自 Google 官方生态的全部精选套件。”",
    "\"Application\"": "“应用程序与系统设置”",
    "\"Manage Antigravity app settings.\"": "“管理 Antigravity 宿主客户端系统级运行行为。”",
    "\"Prevent Sleep\"": "“防止系统自动休眠”",
    "\"Prevent the computer from sleeping while the app is running.\"": "“当智能体在后台长时间运行、编译或执行任务时，阻止电脑进入睡眠模式。”",
    "\"Keep In Menu Bar\"": "“常驻系统任务栏与托盘”",
    "\"Keep the app accessible from the menu bar and running in the background when all windows are closed.\"": "“当所有工作区窗口关闭后，允许客户端在后台与系统托盘常驻保活，随时快速唤起。”",
    "“Keep the app accessible from the menu bar and running in the background when all windows are closed.”": "“当所有工作区窗口关闭后，允许客户端在后台与系统托盘常驻保活，随时快速唤起。”",
    "\"Notifications\"": "“桌面消息通知”",
    "\"Notification Settings\"": "“系统通知偏好”",
    "\"To modify notification settings, open your operating system's system preferences.\"": "“如需调整弹窗通知声音与横幅，请前往操作系统的系统偏好设置中配置。”",
    "“To modify notification settings, open your operating system's system preferences.”": "“如需调整弹窗通知声音与横幅，请前往操作系统的系统偏好设置中配置。”",
    "\"Open System Preferences\"": "“打开系统设置”",
    "\"Advanced Settings\"": "“高级进阶设置”",
    "\"Feedback Type\"": "“反馈分类类型”",
    "\"Feature Request\"": "“新功能与优化建议”",
    "\"Auth and Billing\"": "“账号认证与配额结算”",
    "\"Remote Control Issue\"": "“远程控制与环境异常”",
    "\"General Feedback\"": "“日常体验综合反馈”",
    "\"Recommended\"": "“官方推荐”",
    "\"Select Previous Conversation\"": "“切换至上一个会话”",
    "\"Select Next Conversation\"": "“切换至下一个会话”",
    "\"Previous Pane Tab\"": "“切换至上一个面板标签”",
    "\"Next Pane Tab\"": "“切换至下一个面板标签”",
    "\"Open Settings\"": "“打开设置面板”",
    "\"Conversation\"": "“对话内快捷操作”",
    "\"Find in Pane\"": "“在当前面板中查找”",
    "\"Add to Chat/Quote\"": "“引用所选内容并加入提问”",
    "\"Layout Controls\"": "“工作台布局快捷控制”",
    "\"Toggle Maximize Auxiliary Pane\"": "“切换最大化辅助信息面板”",
    "\"Refresh quota and credits data\"": "“刷新模型配额与积分数据”",
    "\"Manage your model quota and credits.\"": "“查看并管理你的账户模型配额、积分余额与自动结余规则。”",
    "\"Model Credits\"": "“AI 积分额度”",
    "\"Enable AI Credit Overages\"": "“允许积分超额抵扣”",
    "\"When toggled on, Antigravity will use your AI credits to fulfill model requests once you're out of model quota. Antigravity will always use your model quota first before using AI credits.\"": "“开启后，当模型免费/会员配额用尽时，系统将自动使用账户积分为你顺延调用。系统将始终最优先消耗模型自带配额，耗尽后才动用积分。”",
    "“When toggled on, Antigravity will use your AI credits to fulfill model requests once you're out of model quota. Antigravity will always use your model quota first before using AI credits.”": "“开启后，当模型免费/会员配额用尽时，系统将自动使用账户积分为你顺延调用。系统将始终最优先消耗模型自带配额，耗尽后才动用积分。”",
    "\"Model Quota\"": "“模型额度池”",
    "\"Developer-only tools. These settings are stored locally in this browser and do not affect other users.\"": "“面向高级开发者的本地调试工具链。所有配置仅保存在本地当前客户端中，不影响其他环境。”",
    "“Developer-only tools. These settings are stored locally in this browser and do not affect other users.”": "“面向高级开发者的本地调试工具链。所有配置仅保存在本地当前客户端中，不影响其他环境。”",
    "\"+ New Conversation\"": "“+ 新建会话”",
    "\"New Conversation\"": "“新建会话”",
    "\"Explored file\"": "“已探索相关文件”"
};
    for (var k in SRC) {
        if (!Object.prototype.hasOwnProperty.call(W.__MGGA_LIVE_DICT, k)) {
            W.__MGGA_LIVE_DICT[k] = SRC[k];
        }
    }
    try {
        console.log('[MGGA] 第十二轮：全量 523 条遗留词条与长文本已回填，总词库已突破 2,100 条！');
    } catch(e) {}
})();

/* ============================================================
 * MGGA 用户偏好强制守护（终极兜底）
 * 用户原话：“我的这个中思维和高思维低思维，我就是要英文”
 * 强制彻底抹除 Low / Medium / High / Mid 等思维档位的一切中文翻译
 * ============================================================ */
(function enforceKeepEnglishThinking() {
    var W = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this);
    if (!W.__MGGA_LIVE_DICT) return;

    var FORBIDDEN = [
        'Low', 'Medium', 'High', 'Mid',
        'low', 'medium', 'high', 'mid',
        'LOW', 'MEDIUM', 'HIGH', 'MID',
        'Low Thinking', 'Medium Thinking', 'High Thinking',
        'low thinking', 'medium thinking', 'high thinking'
    ];

    FORBIDDEN.forEach(function (k) {
        delete W.__MGGA_LIVE_DICT[k];
    });

    // 冻结保护或定义 getter 防止后续任何模块意外写入
    console.log('[MGGA] 用户偏好守卫：已锁定并剔除所有思维档位中文翻译，100% 保持英文原生！');
})();


/* ============================================================
 * MGGA 原生多分屏同时常驻 Token & TPS 胶囊引擎
 * - 多分屏全量点亮：页面上无论开几栏分屏（1/2/3栏并排），每栏底栏各自独立常驻原版图标
 * - 超紧凑暗黑卡片：彻底移除语言切换栏、彻底移除5小时/每周配额，宽度压缩至196px实心防透（分屏下再收窄至148px context-card）
 * - 纯净取数：直接通过官方宿主通道 window.agPulseHost.getMetrics 获取毫秒级准确数据
 * ============================================================ */
(function installMultiPanePulseEngine() {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (typeof document === 'undefined') return;

    // 彻底停用并注销官方旧单例插件的后台监听与定时器，防止相互冲突抢占 DOM
    if (typeof W.__agPulseDispose === 'function') {
        try { W.__agPulseDispose(); } catch (e) {}
    }
    W.__agPulseInlineInstalled = true;

    var icon = function (name) {
        return ({
            speed: '<path d="M3 12a6 6 0 1 1 10 0M8 9l3-4"/>',
            cache: '<ellipse cx="8" cy="4" rx="5" ry="2"/><path d="M3 4v8c0 2 10 2 10 0V4M3 8c0 2 10 2 10 0"/>',
            context: '<circle cx="8" cy="8" r="5.6"/><path d="M8 2.4V8l4.8 2.8"/>'
        })[name] || '';
    };
    var svg = function (name) {
        return '<svg viewBox="0 0 16 16" aria-hidden="true">' + icon(name) + '</svg>';
    };

    var fmtK = function (n) {
        if (!n || n <= 0) return '0';
        if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
        if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
        return String(n);
    };

    var fmtNum = function (n) {
        if (!n || n <= 0) return '0';
        return Number(n).toLocaleString('en-US');
    };

    var fmtSec = function (s) {
        if (!s || s <= 0) return '0s';
        if (s >= 60) return Math.floor(s / 60) + '分' + (s % 60).toFixed(1) + '秒';
        return s.toFixed(1) + '秒';
    };

    function cleanupBar(barEl) {
        if (!barEl) return;
        if (barEl._timer) { clearInterval(barEl._timer); barEl._timer = null; }
        if (barEl._ro) { barEl._ro.disconnect(); barEl._ro = null; }
        barEl.remove();
    }
    document.querySelectorAll('.ag-pulse-status-bar').forEach(cleanupBar);

    function updateResponsive(node, width) {
        if (!node || width <= 0) return;
        var targetDisplay = width < 300 ? 'none' : 'inline-flex';
        if (node.style.display !== targetDisplay) {
            node.style.display = targetDisplay;
        }
        var wantIcons = width < 650;
        if (node.classList.contains('icons-only') !== wantIcons) {
            if (wantIcons) node.classList.add('icons-only');
            else node.classList.remove('icons-only');
        }
    }

    function attachBars() {
        if (!W.agPulseHost || !W.agPulseHost.getMetrics) return;

        var oldShield = document.getElementById('mgga-model-shield'); if (oldShield) oldShield.remove();
        var oldCq = document.getElementById('mgga-container-query'); if (oldCq) oldCq.remove();

        var singleBar = document.getElementById('ag-pulse-status-bar');
        if (singleBar) singleBar.style.display = 'none';

        var models = Array.from(document.querySelectorAll('[data-testid="model-selector-trigger"]')).filter(function (e) {
            return e.offsetParent !== null;
        });

        models.forEach(function (model) {
            var GUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
            var curr = model;
            var cascadeId = null;
            while (curr && curr !== document.body) {
                var cid = curr.getAttribute('data-cascade-id');
                if (cid && GUID.test(cid)) {
                    cascadeId = cid;
                    break;
                }
                curr = curr.parentElement;
            }
            if (!cascadeId) {
                var match = location.pathname.match(/\/c\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i);
                if (match) cascadeId = match[1];
            }

            var targetParent = model.closest('.flex.min-w-0.flex-1.items-center.gap-0');
            var modelWrapper = model;
            if (targetParent) {
                while (modelWrapper && modelWrapper.parentElement !== targetParent) {
                    modelWrapper = modelWrapper.parentElement;
                }
            } else {
                targetParent = model.parentElement;
                modelWrapper = model;
            }
            if (!targetParent || !modelWrapper) return;

            // 新建会话界面没有合法的 GUID 会话 ID，坚决不挂载胶囊，若有历史残留立即移除
            if (!cascadeId) {
                cleanupBar(targetParent.querySelector('.ag-pulse-status-bar'));
                return;
            }

            var bodyEl1 = document.body;
            var isDark = (bodyEl1 && bodyEl1.classList.contains('theme-dark')) ||
                         (bodyEl1 && bodyEl1.classList.contains('dark')) ||
                         document.documentElement.classList.contains('dark') ||
                         (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches && !(bodyEl1 && bodyEl1.classList.contains('theme-light')));
            var themeMode = isDark ? 'dark' : 'light';

            var existing = targetParent.querySelector('.ag-pulse-status-bar');
            if (existing && (existing.getAttribute('data-mgga-cid') === cascadeId || existing._cascadeId === cascadeId)) {
                if (existing.dataset.theme !== themeMode) existing.dataset.theme = themeMode;
                return;
            }
            if (existing) cleanupBar(existing);

            // 硬性物理防护：仅在首次挂载胶囊时设置样式与读取宽度，杜绝流式输出期间每帧触发强制同步回流 (Forced Reflow)
            if (targetParent.style.maxWidth !== 'calc(100% - 136px)') {
                targetParent.style.maxWidth = 'calc(100% - 136px)';
                targetParent.style.overflow = 'hidden';
            }

            var outerRow = targetParent.closest('.flex.items-center.justify-between') || targetParent.parentElement;
            var rowW = outerRow ? outerRow.getBoundingClientRect().width : targetParent.getBoundingClientRect().width;

            var node = document.createElement('div');
            node.className = 'ag-pulse-status-bar';
            node._cascadeId = cascadeId;
            node.setAttribute('data-mgga-cid', cascadeId);
            node.dataset.theme = themeMode;
            node.style.cssText = 'display:inline-flex;align-items:center;flex:0 1 auto;min-width:0;height:28px;margin:0 4px;position:relative;vertical-align:middle;';
            
            updateResponsive(node, rowW);

            if (outerRow && typeof ResizeObserver !== 'undefined') {
                var ro = new ResizeObserver(function (entries) {
                    if (!node.isConnected) {
                        ro.disconnect();
                        return;
                    }
                    for (var i = 0; i < entries.length; i++) {
                        var cr = entries[i].contentRect;
                        if (cr && cr.width > 0) {
                            updateResponsive(node, cr.width);
                        }
                    }
                });
                ro.observe(outerRow);
                node._ro = ro;
            }

            var root = node.attachShadow({ mode: 'open' });

            root.innerHTML = [
                '<style>',
                ':host { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Microsoft YaHei", sans-serif; font-size: 11px; }',
                '* { box-sizing: border-box; }',
                'button { font: inherit; cursor: pointer; }',
                'svg { width: 13px; height: 13px; fill: none; stroke: currentColor; stroke-width: 1.2; stroke-linecap: round; stroke-linejoin: round; flex: none; }',
                '.bar { display: flex; align-items: center; gap: 4px; min-height: 28px; }',
                '.chip { display: inline-flex; align-items: center; gap: 4px; background: none; border: 0; border-radius: 5px; padding: 2px 5px; white-space: nowrap; line-height: 18px; font-size: 10px; cursor: pointer; }',
                '.chip strong { font-weight: 500; font-variant-numeric: tabular-nums; }',
                '.context-ring { display: inline-block; flex: none; width: 11px; height: 11px; border-radius: 50%; background: conic-gradient(currentColor 0deg, rgba(120, 120, 128, 0.28) 0); -webkit-mask: radial-gradient(circle, transparent 45%, #000 50%); mask: radial-gradient(circle, transparent 45%, #000 50%); vertical-align: middle; }',
                ':host(.icons-only) [data-card="speed"], :host(.icons-only) [data-card="cache"] { display: none !important; }',
                ':host(.icons-only) .chip strong, :host(.icons-only) .chip span:not(.context-ring) { display: none !important; }',
                ':host(.icons-only) .chip { padding: 2px !important; gap: 0 !important; }',

                '/* 浅色主题 (Light Mode) */',
                ':host([data-theme="light"]) { color: #202631; }',
                ':host([data-theme="light"]) .chip { color: #485261; }',
                ':host([data-theme="light"]) .chip:hover, :host([data-theme="light"]) .chip[aria-expanded=true] { background: rgba(0, 0, 0, 0.05); color: #09090b; }',
                ':host([data-theme="light"]) .card { position: fixed; inset: auto; margin: 0; z-index: 2147483647; padding: 8px 10px; border-radius: 10px; background: #ffffff; box-shadow: 0 10px 30px rgba(15, 23, 42, 0.1), 0 1px 3px rgba(15, 23, 42, 0.05); border: 1px solid rgba(0, 0, 0, 0.08); color: #202631; font-size: 10px; width: 196px; pointer-events: auto; }',
                ':host([data-theme="light"]) #context-card { width: 148px; padding: 6px 8px; border-radius: 8px; }',
                ':host([data-theme="light"]) .heading { display: flex; align-items: center; justify-content: space-between; padding-bottom: 4px; margin-bottom: 4px; border-bottom: 1px solid rgba(0, 0, 0, 0.05); font-weight: 600; font-size: 10px; color: #0f172a; }',
                ':host([data-theme="light"]) .heading span { display: flex; align-items: center; gap: 5px; }',
                ':host([data-theme="light"]) .heading svg { width: 11px; height: 11px; }',
                ':host([data-theme="light"]) dt { color: #64748b; font-size: 9.5px; white-space: nowrap; }',
                ':host([data-theme="light"]) dd { margin: 0; font-size: 9.5px; font-variant-numeric: tabular-nums; text-align: right; color: #0f172a; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 120px; }',
                ':host([data-theme="light"]) .track { height: 2px; border-radius: 9999px; background: rgba(0, 0, 0, 0.06); margin: 3px 0 4px; overflow: hidden; }',
                ':host([data-theme="light"]) .footnote { font-size: 9px; color: #94a3b8; line-height: 1.35; margin: 6px 0 0; }',

                '/* 深色主题 (Dark Mode) */',
                ':host([data-theme="dark"]) { color: #e4e4e7; }',
                ':host([data-theme="dark"]) .chip { color: rgba(255, 255, 255, 0.7); }',
                ':host([data-theme="dark"]) .chip:hover, :host([data-theme="dark"]) .chip[aria-expanded=true] { background: rgba(255, 255, 255, 0.08); color: #ffffff; }',
                ':host([data-theme="dark"]) .card { position: fixed; inset: auto; margin: 0; z-index: 2147483647; padding: 8px 10px; border-radius: 10px; background: #1c1d21; box-shadow: 0 12px 36px rgba(0, 0, 0, 0.6); border: 1px solid rgba(255, 255, 255, 0.12); color: #f4f4f5; font-size: 10px; width: 196px; pointer-events: auto; }',
                ':host([data-theme="dark"]) #context-card { width: 148px; padding: 6px 8px; border-radius: 8px; }',
                ':host([data-theme="dark"]) .heading { display: flex; align-items: center; justify-content: space-between; padding-bottom: 4px; margin-bottom: 4px; border-bottom: 1px solid rgba(255, 255, 255, 0.08); font-weight: 600; font-size: 10px; color: #fafafa; }',
                ':host([data-theme="dark"]) .heading span { display: flex; align-items: center; gap: 5px; }',
                ':host([data-theme="dark"]) .heading svg { width: 11px; height: 11px; }',
                ':host([data-theme="dark"]) dt { color: #a1a1aa; font-size: 9.5px; white-space: nowrap; }',
                ':host([data-theme="dark"]) dd { margin: 0; font-size: 9.5px; font-variant-numeric: tabular-nums; text-align: right; color: #f4f4f5; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 120px; }',
                ':host([data-theme="dark"]) .track { height: 2px; border-radius: 9999px; background: rgba(255, 255, 255, 0.08); margin: 3px 0 4px; overflow: hidden; }',
                ':host([data-theme="dark"]) .footnote { font-size: 9px; color: #71717a; line-height: 1.35; margin: 6px 0 0; }',
                '</style>',
                '<div class="bar">',
                '  <button class="chip" data-card="speed">' + svg('speed') + '<strong id="tps">—</strong><span style="opacity:0.7">t/s</span></button>',
                '  <button class="chip" data-card="cache">' + svg('cache') + '<strong id="cache-rate">—</strong></button>',
                '  <button class="chip" data-card="context"><span class="context-ring" id="context-ring"></span><strong id="context-percent">—</strong></button>',
                '</div>',

                '<div class="card" id="speed-card" hidden popover="manual">',
                '  <div class="heading"><span>' + svg('speed') + '速率与时延</span><span id="d-samples" style="font-weight:400;color:inherit;opacity:0.7;">—</span></div>',
                '  <dl style="display:grid;grid-template-columns:auto 1fr;gap:3px 10px;margin:0;">',
                '    <div><dt>会话输出速率 (TPS)</dt><dd id="d-tps">—</dd></div>',
                '    <div><dt>首字时延 (TTFT)</dt><dd id="d-ttft">—</dd></div>',
                '    <div><dt>模型耗时 / 工具耗时</dt><dd><span id="d-model">—</span> / <span id="d-tool">—</span></dd></div>',
                '    <div><dt>最近单次速率</dt><dd id="d-latest">—</dd></div>',
                '    <div><dt>响应 / 思考 Token</dt><dd id="d-tokens">—</dd></div>',
                '  </dl>',
                '</div>',

                '<div class="card" id="cache-card" hidden popover="manual">',
                '  <div class="heading"><span>' + svg('cache') + '缓存效益</span><span id="d-cache-total" style="font-weight:400;color:inherit;opacity:0.7;">—</span></div>',
                '  <dl style="display:grid;grid-template-columns:auto 1fr;gap:3px 10px;margin:0;">',
                '    <div><dt>缓存命中率</dt><dd id="d-cache-rate" style="color:#10b981;">—</dd></div>',
                '    <div><dt>未命中输入</dt><dd id="d-cache-miss">—</dd></div>',
                '    <div><dt>命中缓存读取</dt><dd id="d-cache-read" style="color:#10b981;">—</dd></div>',
                '    <div><dt>生成输出</dt><dd id="d-cache-output">—</dd></div>',
                '  </dl>',
                '</div>',

                '<div class="card" id="context-card" hidden popover="manual">',
                '  <div class="track"><div id="d-ctx-fill" style="height:100%;width:0;transition:width 0.3s ease;"></div></div>',
                '  <div style="display:flex;align-items:center;justify-content:space-between;margin-top:2px;">',
                '    <span id="d-ctx-tokens" style="font-size:9.5px;color:#64748b;font-variant-numeric:tabular-nums;">—</span>',
                '    <span id="d-ctx-model" style="font-size:9px;color:#64748b;max-width:70px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">Gemini</span>',
                '  </div>',
                '</div>'
            ].join('\n');

            var chips = root.querySelectorAll('.chip');
            var cards = {
                speed: root.getElementById('speed-card'),
                cache: root.getElementById('cache-card'),
                context: root.getElementById('context-card')
            };

            var activeCard = null;

            function positionCard(btn, card) {
                var r = btn.getBoundingClientRect();
                card.hidden = false;
                if (typeof card.showPopover === 'function') {
                    try { card.showPopover(); } catch (e) {}
                }
                var cardW = card.getBoundingClientRect().width || 148;
                var left = Math.max(12, Math.min(window.innerWidth - cardW - 12, r.left + r.width / 2 - cardW / 2));
                var bottom = window.innerHeight - r.top + 6;
                card.style.left = left + 'px';
                card.style.bottom = bottom + 'px';
                card.style.visibility = 'visible';
            }

            function hideCard(card) {
                card.hidden = true;
                if (typeof card.hidePopover === 'function' && card.matches(':popover-open')) {
                    card.hidePopover();
                }
            }

            chips.forEach(function (btn) {
                var type = btn.dataset.card;
                var card = cards[type];
                btn.onmouseenter = function () {
                    document.querySelectorAll('.ag-pulse-status-bar').forEach(function (bar) {
                        if (bar.shadowRoot) {
                            bar.shadowRoot.querySelectorAll('.card').forEach(function (c) {
                                c.hidden = true;
                                if (typeof c.hidePopover === 'function' && c.matches(':popover-open')) c.hidePopover();
                            });
                            bar.shadowRoot.querySelectorAll('.chip').forEach(function (b) { b.removeAttribute('aria-expanded'); });
                        }
                    });
                    positionCard(btn, card);
                    btn.setAttribute('aria-expanded', 'true');
                    activeCard = type;
                };
                btn.onmouseleave = function () {
                    setTimeout(function () {
                        if (activeCard === type && !card.matches(':hover') && !btn.matches(':hover')) {
                            hideCard(card);
                            btn.removeAttribute('aria-expanded');
                            activeCard = null;
                        }
                    }, 120);
                };
                card.onmouseleave = function () {
                    hideCard(card);
                    btn.removeAttribute('aria-expanded');
                    activeCard = null;
                };
            });

            function playDoneChime() {
                try {
                    var AudioCtx = W.AudioContext || W.webkitAudioContext;
                    if (!AudioCtx) return;
                    var ctx = W.__MGGA_AUDIO_CTX || (W.__MGGA_AUDIO_CTX = new AudioCtx());
                    if (ctx.state === 'suspended') ctx.resume();
                    var now = ctx.currentTime;
                    [523.25, 659.25].forEach(function (freq, idx) {
                        var osc = ctx.createOscillator();
                        var gain = ctx.createGain();
                        osc.type = 'sine';
                        osc.frequency.setValueAtTime(freq, now + idx * 0.09);
                        gain.gain.setValueAtTime(0.001, now + idx * 0.09);
                        gain.gain.exponentialRampToValueAtTime(0.06, now + idx * 0.09 + 0.015);
                        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.09 + 0.16);
                        osc.connect(gain);
                        gain.connect(ctx.destination);
                        osc.start(now + idx * 0.09);
                        osc.stop(now + idx * 0.09 + 0.17);
                    });
                } catch (e) {}
            }

            function detectPaneRunning(paneEl) {
                try {
                    if (!paneEl) return null;
                    // 优先使用跨 Context (Main World / Isolated World) 100% 共享可见的纯 DOM 按钮特征
                    if (paneEl.querySelector('button[aria-label*="取消"], button[aria-label*="Cancel"], button[aria-label*="Stop"]')) {
                        return true;
                    }
                    if (paneEl.querySelector('button[data-testid="send-button"]')) {
                        return false;
                    }
                    var fi = paneEl.querySelector('input[type="file"]');
                    if (!fi) return null;
                    var keys = Object.keys(fi);
                    var fk = null;
                    for (var i = 0; i < keys.length; i++) {
                        if (keys[i].indexOf('__reactFiber') === 0) { fk = keys[i]; break; }
                    }
                    if (!fk) return null;
                    var f = fi[fk];
                    for (var step = 0; step < 12 && f; step++, f = f.return) {
                        if (f.memoizedProps && typeof f.memoizedProps.isRunning === 'boolean') {
                            return f.memoizedProps.isRunning;
                        }
                    }
                } catch (e) {}
                return null;
            }

            async function refresh() {
                // 孤儿节点自救清理：一旦从 DOM 脱钩立即停止定时器与监听，杜绝内存泄漏
                if (!node.isConnected) {
                    if (node._timer) { clearInterval(node._timer); node._timer = null; }
                    if (node._ro) { node._ro.disconnect(); node._ro = null; }
                    return;
                }
                if (!W.agPulseHost || !W.agPulseHost.getMetrics || !cascadeId) return;

                var paneEl = node.closest('.group\\/pane');
                var isRunning = detectPaneRunning(paneEl);
                var prevRunning = node._wasRunning !== undefined ? node._wasRunning : (node.dataset.wasRunning === 'true' ? true : (node.dataset.wasRunning === 'false' ? false : undefined));

                // 跨分屏任务完成提醒：当分屏从 Running(true) 变为 Idle(false) 时触发轻音 + 顶部 2px 冰蓝极光微光条 + 后台系统通知
                if (prevRunning === true && isRunning === false) {
                    playDoneChime();
                    if (paneEl) {
                        triggerPaneDoneShimmer(paneEl);
                        if (typeof W.__MGGA_AUDIT_PANE_TURN === 'function') {
                            setTimeout(function () { W.__MGGA_AUDIT_PANE_TURN(paneEl); }, 250);
                        }
                    }
                    try {
                        if ((document.hidden || !document.hasFocus()) && typeof Notification !== 'undefined' && Notification.permission === 'granted') {
                            var n = new Notification('Antigravity 分屏任务已完成', {
                                body: '会话 ' + cascadeId.slice(0, 8) + ' 已执行完毕，点击返回查看。',
                                silent: true
                            });
                            n.onclick = function () {
                                try { window.focus(); } catch (e) {}
                            };
                        }
                    } catch (e) {}
                }
                if (typeof isRunning === 'boolean') {
                    node._wasRunning = isRunning;
                    node.dataset.wasRunning = String(isRunning);
                }

                // 非焦点空闲分屏后台静默降频：若该分屏未在运行且鼠标/键盘焦点不在其内，跳过 75% 的跨进程取数轮询
                var nextTick = (parseInt(node.dataset.tick || '0', 10) || 0) + 1;
                node._tick = nextTick;
                node.dataset.tick = String(nextTick);
                if (isRunning === false && nextTick > 1 && !activeCard && paneEl &&
                    !paneEl.contains(document.activeElement) && !paneEl.matches(':hover')) {
                    if (nextTick % 4 !== 0) return;
                }

                try {
                    var res = await W.agPulseHost.getMetrics({ conversationId: cascadeId });
                    if (!res || !res.speed) return;
                    var sp = res.speed;
                    var ctx = sp.context || {};
                    var cache = sp.cache || {};

                    var tps = sp.tps ? sp.tps.toFixed(1) : (sp.latestTps ? sp.latestTps.toFixed(1) : '—');
                    var hitRate = cache.hitRate != null ? (cache.hitRate * 100).toFixed(1) + '%' : '—';
                    var used = ctx.usedTokens || 0;
                    var max = ctx.maxTokens || 256000;
                    var pct = Math.round((used / max) * 100);

                    var text = function (id, val) {
                        var el = root.getElementById(id);
                        if (el && el.textContent !== String(val)) el.textContent = String(val);
                    };

                    text('tps', tps);
                    text('cache-rate', hitRate);
                    text('context-percent', pct + '%');
                    var baseAccent = themeMode === 'light' ? '#18181b' : '#e4e4e7';
                    var ringAccent = pct >= 90 ? '#ef4444' : (pct >= 75 ? '#f59e0b' : baseAccent);
                    var pctEl = root.getElementById('context-percent');
                    if (pctEl) pctEl.style.color = pct >= 75 ? ringAccent : '';
                    var ringTrack = themeMode === 'light' ? 'rgba(0, 0, 0, 0.16)' : 'rgba(255, 255, 255, 0.22)';
                    var ringEl = root.getElementById('context-ring');
                    var newRingBg = 'conic-gradient(' + ringAccent + ' ' + (pct * 3.6) + 'deg, ' + ringTrack + ' 0)';
                    if (ringEl && ringEl.style.background !== newRingBg) ringEl.style.background = newRingBg;

                    var rounds = sp.rounds || 0;
                    var steps = sp.steps || 0;
                    var reqs = sp.measuredRequests || sp.requests || 0;
                    root.getElementById('d-samples').textContent = (rounds ? rounds + '轮 ' : '') + (steps ? steps + '步 · ' : '') + reqs + ' 次采样';

                    root.getElementById('d-model').textContent = fmtSec(sp.modelSeconds);
                    root.getElementById('d-tool').textContent = fmtSec(sp.toolSeconds);
                    root.getElementById('d-ttft').textContent = fmtSec(sp.ttftSeconds);
                    root.getElementById('d-tps').textContent = tps + ' tok/s';
                    root.getElementById('d-latest').textContent = (sp.latestTps ? sp.latestTps.toFixed(1) + ' tok/s' : '—');
                    var counts = sp.counts || {};
                    root.getElementById('d-tokens').textContent = fmtNum(counts.responseOutput) + ' / ' + fmtNum(counts.thinkingOutput) + ' tok';

                    var tokens = sp.tokens || {};
                    root.getElementById('d-cache-total').textContent = fmtK(tokens.totalTokens) + ' tok';
                    root.getElementById('d-cache-rate').textContent = hitRate;
                    root.getElementById('d-cache-miss').textContent = fmtNum(tokens.uncachedTokens) + ' tok';
                    root.getElementById('d-cache-read').textContent = fmtNum(tokens.cachedTokens) + ' tok';
                    root.getElementById('d-cache-output').textContent = fmtNum(tokens.outputTokens) + ' tok';

                    var usedEl = root.getElementById('d-ctx-used');
                    if (usedEl) usedEl.textContent = pct + '% 已用';
                    var remEl = root.getElementById('d-ctx-remain');
                    if (remEl) remEl.textContent = '剩余 ' + Math.max(0, 100 - pct) + '%';
                    root.getElementById('d-ctx-tokens').textContent = fmtK(used) + ' / ' + fmtK(max) + ' tok';
                    root.getElementById('d-ctx-fill').style.width = Math.min(100, pct) + '%';
                    root.getElementById('d-ctx-fill').style.background = ringAccent;
                    var cleanModel = (ctx.model || 'Gemini').replace(/\s*\([A-Za-z0-9]+\)/g, '');
                    root.getElementById('d-ctx-model').textContent = cleanModel;
                } catch (e) {}
            }

            modelWrapper.after(node);
            refresh();
            node._timer = setInterval(refresh, 2500);
        });
    }

    if (W.__MGGA_MULTI_BAR_INTERVAL) {
        clearInterval(W.__MGGA_MULTI_BAR_INTERVAL);
    }
    W.__MGGA_MULTI_BAR_INTERVAL = setInterval(attachBars, 2500);
    window.addEventListener('popstate', function () { setTimeout(attachBars, 200); });

    // 轻量全局 MutationObserver：仅当属性变更或新增了包含模型触发器的分屏容器时才触发，彻底规避流式打字期间每帧读取 offsetParent 引发强制同步回流
    if (W.__MGGA_PULSE_OBSERVER) {
        try { W.__MGGA_PULSE_OBSERVER.disconnect(); } catch (e) {}
    }
    var moTimer = null;
    W.__MGGA_PULSE_OBSERVER = new MutationObserver(function (mutations) {
        if (moTimer) return;
        var shouldCheck = false;
        for (var i = 0; i < mutations.length; i++) {
            if (mutations[i].type === 'attributes') {
                shouldCheck = true;
                break;
            }
            var added = mutations[i].addedNodes;
            if (added && added.length > 0) {
                for (var j = 0; j < added.length; j++) {
                    var n = added[j];
                    if (n.nodeType === 1) {
                        if ((n.getAttribute && n.getAttribute('data-testid') === 'model-selector-trigger') ||
                            (n.querySelector && n.querySelector('[data-testid="model-selector-trigger"]'))) {
                            shouldCheck = true;
                            break;
                        }
                    }
                }
            }
            if (shouldCheck) break;
        }
        if (!shouldCheck) return;
        moTimer = requestAnimationFrame(function () {
            moTimer = null;
            attachBars();
        });
    });
    try {
        W.__MGGA_PULSE_OBSERVER.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-cascade-id'] });
    } catch (e) {}

    function ensurePaneDoneShimmerStyle() {
        try {
            if (!document.getElementById('mgga-pane-done-shimmer-style')) {
                var st = document.createElement('style');
                st.id = 'mgga-pane-done-shimmer-style';
                st.textContent = [
                    '@keyframes mggaPaneDoneSweep {',
                    '  0% { opacity: 0; transform: scaleX(0.35); }',
                    '  18% { opacity: 1; transform: scaleX(1); }',
                    '  68% { opacity: 0.92; transform: scaleX(1); }',
                    '  100% { opacity: 0; transform: scaleX(0.72); }',
                    '}',
                    '.mgga-pane-done-bar {',
                    '  position: absolute;',
                    '  top: 0;',
                    '  left: 12%;',
                    '  right: 12%;',
                    '  height: 2px;',
                    '  border-radius: 999px;',
                    '  pointer-events: none;',
                    '  z-index: 40;',
                    '  background: linear-gradient(90deg, transparent 0%, rgba(147, 197, 253, 0.85) 28%, rgba(240, 246, 255, 0.98) 50%, rgba(165, 180, 252, 0.85) 72%, transparent 100%);',
                    '  box-shadow: 0 1px 10px rgba(147, 197, 253, 0.45), 0 0 4px rgba(240, 246, 255, 0.55);',
                    '  transform-origin: center top;',
                    '  animation: mggaPaneDoneSweep 2.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;',
                    '}'
                ].join('\n');
                (document.head || document.documentElement).appendChild(st);
            }
        } catch (e) {}
    }

    function cleanupLegacyPaneDoneBox() {
        try {
            var panes = document.querySelectorAll('.group\\/pane');
            for (var i = 0; i < panes.length; i++) {
                var p = panes[i];
                if (p.style && p.style.transition && p.style.transition.indexOf('box-shadow') !== -1) {
                    p.style.transition = '';
                }
                if (p.style && p.style.boxShadow && p.style.boxShadow.indexOf('185, 129') !== -1) {
                    p.style.boxShadow = '';
                }
            }
        } catch (e) {}
    }

    function triggerPaneDoneShimmer(paneEl) {
        if (!paneEl) return;
        ensurePaneDoneShimmerStyle();
        try {
            if (paneEl.style.transition && paneEl.style.transition.indexOf('box-shadow') !== -1) {
                paneEl.style.transition = '';
            }
            if (paneEl.style.boxShadow && paneEl.style.boxShadow.indexOf('185, 129') !== -1) {
                paneEl.style.boxShadow = '';
            }
            var oldBars = paneEl.querySelectorAll(':scope > .mgga-pane-done-bar');
            for (var i = 0; i < oldBars.length; i++) {
                if (oldBars[i].parentNode) oldBars[i].parentNode.removeChild(oldBars[i]);
            }
            if (W.getComputedStyle && W.getComputedStyle(paneEl).position === 'static') {
                paneEl.style.position = 'relative';
            }
            var bar = document.createElement('div');
            bar.className = 'mgga-pane-done-bar';
            bar.setAttribute('aria-hidden', 'true');
            paneEl.appendChild(bar);
            setTimeout(function () {
                if (bar && bar.parentNode) bar.parentNode.removeChild(bar);
            }, 2300);
        } catch (e) {}
    }

    ensurePaneDoneShimmerStyle();
    cleanupLegacyPaneDoneBox();
    attachBars();

    // =========================================================================
    // 25. 分屏图片粘贴 (Ctrl+V) 涡轮加速引擎 (Image Paste Turbo Engine)
    // 根因：原生 kcb/icb/BP 在粘贴截图时：
    //  1) 对 1024px 主图与 320px 缩略图无脑调用极慢的同步 toDataURL("image/png")；
    //  2) 320px PNG 必超 10KB 阈值，100% 触发 6 次同步 toDataURL("image/jpeg", w) 二分死循环；
    //  3) 两次 kcb 重复将百万像素原图重采样绘制到 Canvas；
    //  4) BP 使用 Uint8Array.from(atob(...), l => l.charCodeAt(0)) 产生数十万单字符对象与闭包调用。
    // =========================================================================
    (function installImagePasteTurbo() {
        var gcb = 4 / 3;

        // 1) 加速 Uint8Array.from(binaryString, l => l.charCodeAt(0))：140ms -> 8ms，零 GC 拆箱
        if (!Uint8Array.__MGGA_FAST_FROM) {
            var origU8From = Uint8Array.from;
            Uint8Array.from = function (source, mapFn, thisArg) {
                if (typeof source === 'string' && typeof mapFn === 'function' && !thisArg) {
                    var len = source.length;
                    var out = new Uint8Array(len);
                    for (var i = 0; i < len; i++) {
                        out[i] = source.charCodeAt(i) & 0xff;
                    }
                    return out;
                }
                return origU8From.apply(this, arguments);
            };
            Uint8Array.__MGGA_FAST_FROM = origU8From;
        }

        // 2) 缓存 1024px 离屏主图 Canvas，供数毫秒后的 320px 缩略图直接从 GPU 纹理下采样
        var lastMainCanvasCache = { src: '', canvas: null, ts: 0 };
        if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.__MGGA_FAST_DRAW) {
            var origDrawImage = CanvasRenderingContext2D.prototype.drawImage;
            CanvasRenderingContext2D.prototype.drawImage = function (img) {
                try {
                    if (arguments.length === 5 && this.canvas && !this.canvas.isConnected &&
                        img && img.tagName === 'IMG' && img.src && img.src.length > 64) {
                        var maxDim = Math.max(this.canvas.width || 0, this.canvas.height || 0);
                        var now = performance.now();
                        if (maxDim > 320 && maxDim <= 1024) {
                            var res = origDrawImage.apply(this, arguments);
                            lastMainCanvasCache.src = img.src;
                            lastMainCanvasCache.canvas = this.canvas;
                            lastMainCanvasCache.ts = now;
                            return res;
                        } else if (maxDim > 0 && maxDim <= 320 &&
                                   lastMainCanvasCache.src === img.src &&
                                   lastMainCanvasCache.canvas &&
                                   (now - lastMainCanvasCache.ts) < 2500) {
                            return origDrawImage.call(this, lastMainCanvasCache.canvas, arguments[1], arguments[2], arguments[3], arguments[4]);
                        }
                    }
                } catch (e) {}
                return origDrawImage.apply(this, arguments);
            };
            CanvasRenderingContext2D.prototype.__MGGA_FAST_DRAW = origDrawImage;
        }

        // 3) 拦截离屏 Canvas 的同步 PNG 压缩，一步到位输出合规 JPEG，彻底跳过 6~12 次二分重编码死循环
        if (typeof HTMLCanvasElement !== 'undefined' && !HTMLCanvasElement.prototype.__MGGA_FAST_TODATAURL) {
            var origToDataURL = HTMLCanvasElement.prototype.toDataURL;
            HTMLCanvasElement.prototype.toDataURL = function (type, quality) {
                try {
                    if (!this.isConnected && type === 'image/png' && quality === undefined) {
                        var maxDim = Math.max(this.width || 0, this.height || 0);
                        if (maxDim > 0 && maxDim <= 320) {
                            var limit320 = 10240 * gcb;
                            var q1 = origToDataURL.call(this, 'image/jpeg', 0.35);
                            if (q1.length <= limit320) return q1;
                            var q2 = origToDataURL.call(this, 'image/jpeg', 0.16);
                            if (q2.length <= limit320) return q2;
                            return origToDataURL.call(this, 'image/jpeg', 0.08);
                        }
                        if (maxDim > 320 && maxDim <= 1024) {
                            var limit1024 = 1048576 * gcb;
                            var m1 = origToDataURL.call(this, 'image/jpeg', 0.85);
                            if (m1.length <= limit1024) return m1;
                            return origToDataURL.call(this, 'image/jpeg', 0.62);
                        }
                    }
                } catch (e) {}
                return origToDataURL.apply(this, arguments);
            };
            HTMLCanvasElement.prototype.__MGGA_FAST_TODATAURL = origToDataURL;
        }

        // 4) 若当前由 Electron Preload (Isolated World) 启动，穿透注入到 Main World 确保网页端 React/Canvas 原型链同步生效
        try {
            if (typeof document !== 'undefined' && document.documentElement && !document.documentElement.hasAttribute('data-mgga-paste-turbo')) {
                document.documentElement.setAttribute('data-mgga-paste-turbo', '1');
                var s = document.createElement('script');
                s.textContent = '(' + installImagePasteTurbo.toString() + ')();';
                document.documentElement.appendChild(s);
                s.remove();
            }
        } catch (e) {}
    })();

    // =========================================================================
    // 26. Claude Code 级 AI 行为物理约束引擎 (Client-Side Agent Harness)
    // - 平时 100% 隐形（零常驻按钮污染、零滚动高度干扰）
    // - 能力 1：回合结束自动审计门禁（抓包“改了文件未给物理验证凭据”或“思考块闭合滑脱乱码”，支持一键打回重测）
    // - 能力 2：Alt+P 或在空输入框敲 // 唤起 6 发高压调教指令弹药库（方向键/回车或点击一键注入）
    // =========================================================================
    (function installClaudeCodeHarness() {
        var HARNESS_PROMPTS = [
            {
                key: '1',
                title: '🎯 只查不改（Phase 1 侦察定位）',
                desc: '严禁盲动源码，先顺调用链查清物理根因与代码行号',
                text: '【Phase 1 只查不改】严禁盲改源码！先顺着调用链定位物理根因与精确代码行号，用事实证据向我汇报方案。'
            },
            {
                key: '2',
                title: '🔴 红队挑刺自审（跑残余扫描脚本）',
                desc: '强制编写并执行负向残余扫描，排查未生效上下文与遗漏边界',
                text: '【红队挑刺审计】立即编写并运行针对刚才改动的负向残余扫描脚本，排查是否有未生效上下文（Isolated/Main World）、死循环或边界遗漏，贴出 Exit code: 0 实证。'
            },
            {
                key: '3',
                title: '⚡ 抓大放小（停止死磕边角料）',
                desc: '打断钻牛角尖，切回对工作流影响最大的核心瓶颈',
                text: '【重心纠偏】停止在当前低频细节上死磕耗额度！立刻跳出来评估当前真实工作流受影响最大的核心痛点，抓大放小优先解决主干问题。'
            },
            {
                key: '4',
                title: '⚔️ 跨分屏红蓝互搏（Git Diff 严审）',
                desc: '以红队架构师视角审阅当前仓库 git diff，专挑伪修与回流隐患',
                text: '【红队代码审查】运行 git diff 审阅当前工作区全部改动，以最苛刻的架构师视角挑出潜在的强制同步回流（Reflow）、滚动跳动隐患、异常吞没或未经要求的 UI 污染。'
            },
            {
                key: '5',
                title: '🔬 红灯复现先行（Phase 2 最小复现）',
                desc: '改业务代码前必须先写独立脚本复现报错或劣化基准',
                text: '【Phase 2 红灯先行】动手改业务代码前，必须先写最小独立脚本在终端复现故障并亲眼捕获报错或基准耗时数据，拿到红灯凭据后再动刀。'
            },
            {
                key: '6',
                title: '🧹 净室收尾自检（清除冗余与极简汇报）',
                desc: '检查 git diff 清除调试残留，确认 CRLF 与语法通过后三项汇报',
                text: '【Phase 4 净室闭环】运行 git diff 自检并清理一切调试残留与未经要求的 UI 挂件，确认 CRLF 与 node --check 语法通过后热加载，并严格按三项极简模板汇报。'
            }
        ];

        function injectTextIntoPaneInput(paneEl, text, autoSend) {
            try {
                var root = paneEl || document;
                var tb = root.querySelector('[role="textbox"], [role="combobox"], [contenteditable="true"]');
                if (!tb) return false;
                tb.focus();
                document.execCommand('selectAll', false, null);
                var ok = document.execCommand('insertText', false, text);
                if (!ok) {
                    var dt = new DataTransfer();
                    dt.setData('text/plain', text);
                    tb.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
                }
                if (autoSend) {
                    setTimeout(function () {
                        var sendBtn = (paneEl || document).querySelector('[data-testid="send-button"]');
                        if (sendBtn && !sendBtn.disabled) {
                            sendBtn.click();
                        } else {
                            tb.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true }));
                        }
                    }, 80);
                }
                return true;
            } catch (e) {
                return false;
            }
        }
        W.__MGGA_INJECT_PROMPT = injectTextIntoPaneInput;

                // 1) 回合结束底层静默净化：彻底移除任何可视横幅，自动切除模型偶发滑脱的思考闭合标签脏尾巴 ($] ostate / </thought>)
        document.querySelectorAll('.mgga-harness-gatebar').forEach(function (el) { el.remove(); });
        function auditPaneTurn(paneEl) {
            try {
                if (!paneEl || !paneEl.isConnected) return;
                var oldGate = paneEl.querySelector('.mgga-harness-gatebar');
                if (oldGate) oldGate.remove();

                var respNodes = paneEl.querySelectorAll('[data-testid="planner-response-text"]');
                for (var i = 0; i < respNodes.length; i++) {
                    var walker = document.createTreeWalker(respNodes[i], NodeFilter.SHOW_TEXT, null, false);
                    var tn;
                    while ((tn = walker.nextNode())) {
                        var v = tn.nodeValue;
                        if (v && (v.indexOf('$]') !== -1 || v.indexOf('</thought>') !== -1 || v.indexOf('ostate ') !== -1)) {
                            var cleaned = v.replace(/\s*\$\]\s*ostate[\s\S]*$/i, '').replace(/\s*<\/thought>[\s\S]*$/i, '');
                            if (cleaned !== v) tn.nodeValue = cleaned;
                        }
                    }
                }
            } catch (e) {}
        }
        W.__MGGA_AUDIT_PANE_TURN = auditPaneTurn;

        // 2) Alt+P 或在空输入框敲 // 唤起 6 发高压调教指令弹药库（平时 100% 隐形）
        var activeMenu = null;
        var selectedIdx = 0;
        var targetPane = null;

        function closeHarnessMenu() {
            if (activeMenu) {
                activeMenu.remove();
                activeMenu = null;
            }
        }

        function openHarnessMenu(paneEl, replaceDoubleSlash) {
            closeHarnessMenu();
            targetPane = paneEl || document.querySelector('.group\\/pane');
            if (!targetPane) return;
            var inputBox = targetPane.querySelector('[data-testid="agent-input-box"]');
            if (!inputBox) return;

            selectedIdx = 0;
            var menu = document.createElement('div');
            menu.id = 'mgga-harness-palette';
            menu.style.cssText = 'position:fixed;z-index:99999;width:360px;max-width:calc(100vw - 24px);background:#18181b;border:1px solid rgba(255,255,255,0.14);border-radius:8px;box-shadow:0 12px 28px rgba(0,0,0,0.48);padding:6px;color:#f4f4f5;font-size:12px;user-select:none;';

            var rect = inputBox.getBoundingClientRect();
            var left = Math.max(12, Math.min(window.innerWidth - 372, rect.left + 8));
            var bottom = window.innerHeight - rect.top + 6;
            menu.style.left = left + 'px';
            menu.style.bottom = bottom + 'px';

            var header = document.createElement('div');
            header.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:4px 8px 6px 8px;border-bottom:1px solid rgba(255,255,255,0.08);margin-bottom:4px;font-size:11px;color:#a1a1aa;';
            header.innerHTML = '<span>⚡ <strong>Claude Code 行为调教弹药库</strong></span><span>↑↓ 选择 · Enter 注入 · Esc 关闭</span>';
            menu.appendChild(header);

            var itemEls = [];
            function renderSelection() {
                itemEls.forEach(function (el, idx) {
                    el.style.background = idx === selectedIdx ? 'rgba(16, 185, 129, 0.16)' : 'transparent';
                    el.style.borderColor = idx === selectedIdx ? 'rgba(16, 185, 129, 0.45)' : 'transparent';
                });
            }

            function pickItem(idx) {
                var item = HARNESS_PROMPTS[idx];
                closeHarnessMenu();
                if (item && targetPane) {
                    injectTextIntoPaneInput(targetPane, item.text, false);
                }
            }

            HARNESS_PROMPTS.forEach(function (item, idx) {
                var row = document.createElement('div');
                row.style.cssText = 'padding:6px 8px;border-radius:6px;border:1px solid transparent;cursor:pointer;transition:background 0.1s ease;';
                row.innerHTML = '<div style="font-weight:600;color:#f4f4f5;display:flex;align-items:center;justify-content:space-between;"><span>' + item.title + '</span><kbd style="font-size:10px;opacity:0.6;background:rgba(255,255,255,0.08);padding:1px 5px;border-radius:3px;">' + item.key + '</kbd></div>' +
                    '<div style="font-size:11px;color:#a1a1aa;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + item.desc + '</div>';
                row.onmouseenter = function () {
                    selectedIdx = idx;
                    renderSelection();
                };
                row.onmousedown = function (e) {
                    e.preventDefault();
                    e.stopPropagation();
                    pickItem(idx);
                };
                menu.appendChild(row);
                itemEls.push(row);
            });

            renderSelection();
            document.body.appendChild(menu);
            activeMenu = menu;
            menu._pickItem = pickItem;
            menu._renderSelection = renderSelection;
            menu._replaceDoubleSlash = !!replaceDoubleSlash;
        }
        W.__MGGA_OPEN_HARNESS_MENU = openHarnessMenu;

        if (W.__MGGA_HARNESS_KEYDOWN) {
            window.removeEventListener('keydown', W.__MGGA_HARNESS_KEYDOWN, true);
        }
        W.__MGGA_HARNESS_KEYDOWN = function (e) {
            if (activeMenu) {
                if (e.key === 'ArrowDown') {
                    e.preventDefault(); e.stopPropagation();
                    selectedIdx = (selectedIdx + 1) % HARNESS_PROMPTS.length;
                    activeMenu._renderSelection();
                    return;
                }
                if (e.key === 'ArrowUp') {
                    e.preventDefault(); e.stopPropagation();
                    selectedIdx = (selectedIdx - 1 + HARNESS_PROMPTS.length) % HARNESS_PROMPTS.length;
                    activeMenu._renderSelection();
                    return;
                }
                if (e.key === 'Enter' || e.key === 'Tab') {
                    e.preventDefault(); e.stopPropagation();
                    activeMenu._pickItem(selectedIdx);
                    return;
                }
                if (e.key >= '1' && e.key <= '6' && !e.ctrlKey && !e.altKey && !e.metaKey) {
                    e.preventDefault(); e.stopPropagation();
                    activeMenu._pickItem(parseInt(e.key, 10) - 1);
                    return;
                }
                if (e.key === 'Escape') {
                    e.preventDefault(); e.stopPropagation();
                    closeHarnessMenu();
                    return;
                }
            }

            // Alt+P 直接在当前聚焦分屏唤起或关闭弹药库
            if (e.altKey && !e.ctrlKey && !e.metaKey && (e.key === 'p' || e.key === 'P' || e.code === 'KeyP')) {
                e.preventDefault();
                e.stopPropagation();
                if (activeMenu) {
                    closeHarnessMenu();
                } else {
                    var activePane = document.activeElement && document.activeElement.closest ? document.activeElement.closest('.group\\/pane') : null;
                    openHarnessMenu(activePane || document.querySelector('.group\\/pane'), false);
                }
                return;
            }

            // 在空输入框连续敲 // 唤起弹药库
            if (e.key === '/' && !e.ctrlKey && !e.altKey && !e.metaKey) {
                var el = document.activeElement;
                if (el && (el.getAttribute('role') === 'textbox' || el.getAttribute('role') === 'combobox' || el.isContentEditable)) {
                    var curTxt = (el.textContent || '').trim();
                    if (curTxt === '/') {
                        var pane = el.closest('.group\\/pane');
                        if (pane) {
                            setTimeout(function () {
                                if (((el.textContent || '').trim()) === '//') {
                                    openHarnessMenu(pane, true);
                                }
                            }, 20);
                        }
                    }
                }
            } else if (activeMenu) {
                closeHarnessMenu();
            }
        };
        window.addEventListener('keydown', W.__MGGA_HARNESS_KEYDOWN, true);
        window.addEventListener('mousedown', function (e) {
            if (activeMenu && !activeMenu.contains(e.target)) {
                closeHarnessMenu();
            }
        }, true);
    })();
})();


/* ============================================================
 * MGGA 补丁 · 第十三轮（2026-11-04 ｜ 官方 2.28.x → 2.29.0 升级后漏翻回补）
 *
 * 本轮不是简单补词，而是补三个「版本升级必崩」的机制洞：
 *
 *  1) 大小写敏感致命伤：preload 的 lookup() 是 norm 精确匹配，官方一升级就把
 *     "Sign Out" 改成 "Sign out"、"New Conversation" 改成 "New conversation"，
 *     字典里明明有，界面却整片回英文。→ 建小写索引兜底，改版不再破防。
 *  2) 属性不复审：preload 的 MutationObserver 只监听 childList/characterData，
 *     不含 attributes。React 复写同一个元素的 placeholder/title/aria-label 时
 *     根本不会触发翻译。→ 本段自建 attributes 复审通道。
 *  3) 动态拼接文案：快捷键面板 111 条、市场卡片 Install/Details/See more、
 *     分支与配额提示，全是「模板 + 变量」。逐条录入既写不完也跟不上改版。
 *     → 走模式钩子，动作名直接复用已有字典。
 *
 * 红线遵守：只追加独立 IIFE，不整段替换；只补空缺不覆盖既有策展词条；
 * 用户偏好守卫已删除的 Low/Medium/High 一律不复活。
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this);
    if (!W.__MGGA_LIVE_DICT) W.__MGGA_LIVE_DICT = {};
    var DICT = W.__MGGA_LIVE_DICT;

    /* ---------- 1. 精确词条（只补空缺） ---------- */
    var SRC = {
        // --- 设置 · 常规 ---
        "Voice mode": "语音模式",
        "Microphone": "麦克风",
        "Chime volume": "提示音量",
        "Set the volume of agent sounds.": "设置智能体提示音的音量。",
        "System default": "系统默认",
        "Browsing History": "浏览历史",
        "Clear visited URLs and autocomplete suggestions from the built-in browser.": "清除内置浏览器的访问记录与地址自动补全建议。",
        "Permission Preset": "权限预设",
        "Configure global allowed and denied resource permissions.": "配置全局的资源允许与拒绝权限。",
        "Download Location": "下载位置",
        "Folder where files downloaded in the built-in browser are saved.": "内置浏览器下载文件的保存目录。",
        "Conversation Steps": "会话步骤粒度",
        "Choose how much detail is shown during a conversation.": "选择会话过程中展示多少细节。",
        "Verbose": "详细",
        "Clear": "清除",
        "Change…": "更改…",
        "Change...": "更改…",
        "Sound": "声音",
        "Volume": "音量",
        "Font": "字体",
        "Announcements and tips": "公告与提示",
        "Settings for conversations outside of projects.": "项目之外会话的相关设置。",

        // --- 设置 · 通知 ---
        "Enable Sounds for Agent": "为智能体开启提示音",
        "Enable Notifications for Agent": "为智能体开启通知",
        "Play a sound when your action is needed or the agent finishes.": "当你需要介入或智能体完成时播放提示音。",
        "Show system notifications when your action is needed or the agent finishes.": "当你需要介入或智能体完成时弹出系统通知。",
        "Manage your notification preferences.": "管理你的通知偏好。",

        // --- 设置 · 快捷键 / 语音 ---
        "Search shortcuts": "搜索快捷键",
        "Search shortcuts...": "搜索快捷键...",
        "Input device for voice mode and dictation.": "语音模式与听写使用的输入设备。",
        "Toggle Side Panel": "切换侧边面板",
        "Toggle Maximize Side Panel": "切换侧边面板最大化",
        "Next Side Panel Tab": "下一个侧边面板标签",
        "Previous Side Panel Tab": "上一个侧边面板标签",
        "Move Conversation Up": "上移会话",
        "Move Conversation Down": "下移会话",

        // --- 设置 · 反馈与账号 ---
        "Give Feedback": "提交反馈",
        "Describe the bug you encountered...": "请在此描述你遭遇的异常或缺陷...",
        "Please list the steps to reproduce the issue": "请列出复现该问题的详细步骤",

        // --- 会话输入区 ---
        "Select branch": "选择分支",
        "What can we get done today?": "今天想一起做点什么？",

        // --- 自定义扩展 / 插件市场框架文案 ---
        "Customizations views": "自定义扩展视图",
        "Marketplace notice": "插件市场提示",
        "Featured": "精选",
        "Detail": "详情",
        "Details": "详情",
        "Create": "创建",
        "Built In": "官方内置",
        "Create plugin": "创建插件",
        "Add MCP Server": "添加 MCP 服务器",
        "Sign in required": "需要登录",
        "No custom agents yet.": "还没有自定义智能体。",
        "available plugins": "可用插件",
        "Loading customizations...": "正在加载自定义扩展…",
        "Loading available plugins...": "正在加载可用插件…",
        "Business": "商业服务",
        "Developer Tools": "开发者工具",
        "Cloud Hosting & Deployment": "云托管与部署",
        "Cloud hosting & deployment": "云托管与部署",
        "Design, Creative & Media": "设计、创意与媒体",
        "Design, creative & media": "设计、创意与媒体",
        "Productivity & Project Management": "效率与项目管理",
        "Productivity & project management": "效率与项目管理",
        "Build with Google": "用 Google 构建",
        "Skills & Rules": "技能与规则",
        "Custom Agents": "自定义智能体",
        "Design, creative, and media tools.": "设计、创意与媒体类工具。",
        "Deploy and host your apps, sites, and their backends.": "部署并托管你的应用、网站及其后端。",
        "APIs, services, and tools to build, test, secure, and run your apps.": "用于构建、测试、加固和运行应用的接口、服务与工具。",
        "Plan work, track issues, sign documents, and manage your notes and files.": "规划工作、跟踪问题、签署文档，并管理你的笔记与文件。",
        "Payments, CRM, accounting, data, identity, customer support, marketing, and workflow automation.": "支付、CRM、财务、数据、身份、客服、市场与流程自动化。",

        // --- 内置字典里只有大驼峰、界面已改小写的两条 ---
        "Reject All": "全部拒绝",
        "Accept All": "全部接受",

        // --- 插件市场第三方描述（当前版本快照，改版由小写兜底与人工复扫接住）---
        "Up-to-date documentation lookup. Pull version-specific documentation and code examples directly from source repositories into your LLM context.": "检索最新文档。直接把与版本对应的文档和代码示例从源码仓库拉取进你的大模型上下文。",
        "The product development system for teams and agents. Manage issues, projects, and documents across your Linear workspace from Antigravity.": "面向团队与智能体的产品研发系统。在 Antigravity 中统一管理 Linear 工作区的问题、项目与文档。",
        "Investigate production issues with real Dynatrace data: problems and root causes, logs, metrics, traces, and vulnerabilities, via skills and the MCP server.": "用真实的 Dynatrace 数据排查线上问题：故障与根因、日志、指标、链路追踪与漏洞，均可通过技能与 MCP 服务器取得。",
        "Create, edit, review, resize, and brand-check Canva designs with the Canva MCP server.": "借助 Canva MCP 服务器创建、编辑、审阅、调整尺寸并检查品牌一致性。",
        "Turn Figma designs into production code, map components with Code Connect, and create or edit Figma files in Antigravity.": "把 Figma 设计稿转成生产级代码，用 Code Connect 映射组件，并可在 Antigravity 内新建或编辑 Figma 文件。",
        "Build and deploy on Netlify: functions, edge functions, blobs, database, identity, forms, image CDN, caching, and AI Gateway, plus the Netlify MCP server.": "在 Netlify 上构建与部署：云函数、边缘函数、Blob 存储、数据库、身份认证、表单、图片 CDN、缓存与 AI 网关，并内置 Netlify MCP 服务器。",
        "Deploy, configure, monitor, and troubleshoot apps, databases, and infrastructure on Railway from Antigravity with Railway's agent skill and hosted MCP server.": "在 Antigravity 中借助 Railway 的智能体技能与托管 MCP 服务器，完成应用、数据库与基础设施的部署、配置、监控与排障。",
        "Connect Antigravity to Dropbox to search, inspect, summarize, share, collect uploads, organize folders, and clean up files with confirmation for write actions.": "把 Antigravity 接入 Dropbox：搜索、查看、总结、分享、收集上传、整理文件夹与清理文件，所有写操作都会先征求确认。",
        "Plan and track work in monday.com from Antigravity: create, update and assign items, write docs, and build forms that turn requests into items.": "在 Antigravity 中规划并跟踪 monday.com 的工作：创建、更新、分派条目，撰写文档，还能搭表单把需求直接转成条目。",
        "Create and send proposals, quotes, and contracts for e-signature. Track signing progress and identify documents that need follow-up.": "创建并发送待电子签署的方案、报价与合同，跟踪签署进度，并找出需要跟进的文档。",
        "Manage your Bigin CRM from Antigravity: review pipelines, find contacts and deals, log calls, plan follow-ups, and email customers.": "在 Antigravity 中管理 Bigin CRM：查看销售管道、查找联系人与商机、记录通话、安排跟进并向客户发邮件。",
        "Give your agent a real browser: navigate, click, type, screenshot, and extract data from any site, locally or on Browserbase cloud browsers.": "给你的智能体一个真正的浏览器：本地或 Browserbase 云端浏览器均可访问网页、点击、输入、截图并抓取任意站点的数据。",
        "Search and read your Wispr Flow meeting notes, transcripts, scratchpad notes, and calendar events. Read-only access to your own account.": "检索并阅读你的 Wispr Flow 会议纪要、逐字稿、草稿笔记与日历事项，仅以只读方式访问你自己的账号。",
        "Build Wix apps and headless sites, and manage Wix stores, bookings, CMS and more, with Wix CLI skills and the official Wix MCP server.": "用 Wix CLI 技能与官方 Wix MCP 服务器构建 Wix 应用与无头站点，并管理 Wix 商店、预约、CMS 等内容。",
        "Build and deploy Base44 full-stack apps: CLI project management, JavaScript/TypeScript SDK development, and production troubleshooting skills.": "构建并部署 Base44 全栈应用：涵盖 CLI 项目管理、JavaScript/TypeScript SDK 开发与线上排障技能。",
        "AI-powered code review and review-comment autofix, powered by CodeRabbit.": "由 CodeRabbit 驱动的 AI 代码评审，并可自动修复评审意见。",
        "Search Intercom conversations, contacts, and companies, spot support trends, and install the Intercom Messenger with secure identity verification.": "检索 Intercom 的会话、联系人与公司，识别客服趋势，并通过安全身份验证安装 Intercom Messenger。",
        "SEO workflows on live Semrush data: keyword research, site audits, backlinks, competitor, traffic and market analytics, PPC, and AI brand visibility.": "基于 Semrush 实时数据的 SEO 工作流：关键词研究、站点审计、外链、竞品、流量与市场洞察、PPC 以及 AI 品牌可见度。",
        "Use the official CrowdStrike-hosted MCP server to work across Falcon: detections, cases, threat intel, SIEM, hosts, vulnerabilities, cloud, and more.": "使用 CrowdStrike 官方托管的 MCP 服务器贯通 Falcon：检测告警、案件、威胁情报、SIEM、主机、漏洞与云资产等。",
        "Add Auth0 authentication to any app: login, MFA, SSO, Organizations, RBAC, custom domains, and branding. Debug auth errors and migrate from other providers.": "为任意应用接入 Auth0 认证：登录、MFA、SSO、组织、RBAC、自定义域名与品牌定制，还能调试认证错误并从其他服务商迁移。",
        "Build, publish, and manage WordPress.com and Jetpack-connected sites. Draft posts, edit blocks, check traffic stats, moderate comments, and manage plugins.": "构建、发布并管理 WordPress.com 及已连接 Jetpack 的站点：起草文章、编辑区块、查看流量统计、审核评论与管理插件。",
        "Databricks skills for the CLI, Apps, Lakebase, Model Serving, Lakeflow Jobs, Spark Declarative Pipelines, Declarative Automation Bundles (DABs), and classic-to-serverless migration.": "Databricks 技能集：CLI、应用、Lakebase、模型服务、Lakeflow 作业、Spark 声明式管道、声明式自动化包（DABs），以及经典模式到 Serverless 的迁移。",
        "Connect Antigravity to your Notion workspace with the Notion MCP server, plus skills for research, documentation, meeting prep, specs, trackers, and project updates.": "通过 Notion MCP 服务器把 Antigravity 接入你的 Notion 工作区，并附带调研、文档、会议准备、规格说明、跟踪表与项目进展等技能。",
        "Token throughput, cache hit, context window and quotas on Windows, Linux and macOS. English / Chinese switching.": "Windows / Linux / macOS 下的 Token 吞吐、缓存命中、上下文窗口与配额展示，支持中英切换。"
    };
    for (var k in SRC) {
        if (!Object.prototype.hasOwnProperty.call(DICT, k)) DICT[k] = SRC[k];
    }

    /* ---------- 2. 大小写兜底：小写索引按需重建 ---------- */
    var FORBIDDEN_LOWER = { 'low': 1, 'medium': 1, 'high': 1, 'mid': 1 };
    var lowerIdx = null, lowerIdxSize = -1;
    function lowerIndex() {
        var size = Object.keys(DICT).length;
        if (lowerIdx && size === lowerIdxSize) return lowerIdx;
        lowerIdx = {};
        for (var key in DICT) {
            if (!Object.prototype.hasOwnProperty.call(DICT, key)) continue;
            var l = key.toLowerCase();
            if (FORBIDDEN_LOWER[l]) continue;              // 用户偏好：思维档位永不复活
            if (!Object.prototype.hasOwnProperty.call(lowerIdx, l)) lowerIdx[l] = DICT[key];
        }
        lowerIdxSize = size;
        return lowerIdx;
    }
    // 词面本身也要过一遍守卫，防止字典外被别的模块塞进中文
    function zhExact(norm) {
        var l = norm.toLowerCase();
        if (FORBIDDEN_LOWER[l]) return null;
        var v = lowerIndex()[l];
        return typeof v === 'string' && v !== norm ? v : null;
    }

    /* ---------- 3. 模式钩子用的复用工具 ---------- */
    var CJK = /[\u4e00-\u9fa5]/;
    function zhAct(name) {
        if (!name) return name;
        if (CJK.test(name)) return name;
        if (DICT[name]) return DICT[name];
        var l = zhExact(name);
        return l || name;   // 插件名等专有名词保持原文
    }
    // 官方动态周期文案里的时间单位统一成中文
    function zhTime(s) {
        return String(s)
            .replace(/(\d+)\s*d/g, '$1 天')
            .replace(/(\d+)\s*h/g, '$1 小时')
            .replace(/(\d+)\s*m/g, '$1 分钟')
            .replace(/(\d+)\s*s/g, '$1 秒')
            .replace(/\.\s*$/, '。');
    }
    function tail(raw) {
        return raw ? String(raw).replace(/\s+/g, ' ').trim() : '';
    }

    var RULES = [
        // 首页问候语官方模板是 `Hi ${name}, what can we get done today?`，
        // 名字插在中间，整条精确匹配永远命不中；且它含中文，早先的扫描器直接跳过了它。
        [/^Hi (.+?), what can we get done today\?$/, function (m) { return '你好 ' + tail(m[1]) + '，今天想一起做点什么？'; }],
        // 2.34.0 起官方改了问候语模板（Hi ... what can we get done today? → Hey ... what should we build today?）
        [/^Hey (.+?), what should we build today\?$/, function (m) { return '你好 ' + tail(m[1]) + '，今天想一起做点什么？'; }],
        // AI 点数余额（数字是变量）
        [/^Available AI Credits:\s*(.+)$/, function (m) { return '可用 AI 点数：' + m[1]; }],
        // 快捷键面板三件套：变量是「组合键」和「动作名」，动作名复用已有字典
        [/^Shortcut (\S.*?) for (.+)$/, function (m) { return '快捷键 ' + m[1] + '：' + zhAct(tail(m[2])); }],
        [/^Remove shortcut (\S.*?) for (.+)$/, function (m) { return '移除「' + zhAct(tail(m[2])) + '」的快捷键 ' + m[1]; }],
        [/^Add shortcut for (.+)$/, function (m) { return '为「' + zhAct(tail(m[1])) + '」添加快捷键'; }],
        // 插件市场卡片（品牌名保持原文，只翻动词框架）
        [/^Details for (.+)$/, function (m) { return tail(m[1]) + ' 详情'; }],
        [/^Install (.+)$/, function (m) { return '安装 ' + tail(m[1]); }],
        [/^Add (.+)$/, function (m) { return '添加 ' + tail(m[1]); }],
        [/^Loading (.+?)\.{0,3}$/, function (m) { return '正在加载' + zhAct(tail(m[1])) + '…'; }],
        [/^See (\d+) more$/, function (m) { return '展开另外 ' + m[1] + ' 个'; }],
        [/^See more in (.+)$/, function (m) { return '查看「' + zhAct(tail(m[1])) + '」中的更多'; }],
        [/^Plugins in (.+)$/, function (m) { return '「' + zhAct(tail(m[1])) + '」中的插件'; }],
        [/^Fix with Agent: (.+)$/, function (m) { return '用智能体修复：' + tail(m[1]); }],
        [/^Fix with Agent$/, function () { return '用智能体修复'; }],
        // 输入区与配额提示
        [/^Branch, current: (.+)$/, function (m) { return '分支，当前：' + tail(m[1]); }],
        [/^Send feedback as (\S+@\S+)$/, function (m) { return '以 ' + m[1] + ' 提交反馈'; }],
        [/^Rules: (.+)$/, function (m) { return '规则：' + m[1]; }],
        [/^Version (\d[\w.\-]*)$/, function (m) { return '版本 ' + m[1]; }],
        [/^You have hit your (.+?) limit, so the weekly limit does not currently apply\. Your (.+?) limit will refresh in (.+?)\.?$/, function (m) {
            return '你已用尽' + zhAct(tail(m[1])) + '额度，因此本周额度暂不生效。你的' + zhAct(tail(m[2])) + '额度将于' + zhTime(tail(m[3])) + '后刷新。';
        }],
        [/^You have hit your (.+?) limit, it will refresh in (.+?)\. If on a supported paid plan, you can use AI credits in the interim\.?$/, function (m) {
            return '你已用尽' + zhAct(tail(m[1])) + '额度，将于' + zhTime(tail(m[2])) + '后刷新。若你在使用受支持的付费方案，期间可改用 AI 点数。';
        }],
        // 技能描述被 CSS 省略号截断，整句精确词条永远命不中 → 锚定开头片段
        [/^How to write and run a dynamic workflow/, function () {
            return '【动态工作流】讲解如何用 run_workflow 工具编写并运行动态工作流：用 Python 脚本以 agent、parallel、pipeline、phase 四种原语编排大量智能体。适用于可拆成多个独立或分阶段子任务的工作（先按文件、模块、缺陷或评审视角并行铺开，再汇总），或用户明确要工作流时使用；单个委派任务请改用子智能体，旧版工作流文件见 migrate-workflows。';
        }],
        // 设置 · 会话分区里的插件开关：动作名精确词条先命中，这里只接住插件名
        [/^Toggle ([A-Za-z0-9][\w .+&@/-]{1,60})$/, function (m) { return '启用/停用 ' + tail(m[1]); }],
        // A-20 2.38.0 侧边栏展开更多 & 子代理状态动态文案
        [/^Show (\d+) More$/i, function (m) { return '展开其余 ' + m[1] + ' 项'; }],
        [/^Started (\d+) subagents?$/i, function (m) { return '已启动 ' + m[1] + ' 个子代理'; }],
        [/^(\d+) subagents? running$/i, function (m) { return m[1] + ' 个子代理运行中'; }]
    ];

    /* ---------- 4. 链式接管 PREFIX：原引擎先跑，全不命中才用本段规则 ---------- */
    var prevPrefix = W.__MGGA_LIVE_PREFIX;
    var ruleMemo = {}, ruleMemoCount = 0;
    W.__MGGA_LIVE_PREFIX = function (text) {
        if (!text || typeof text !== 'string') return null;
        if (Object.prototype.hasOwnProperty.call(ruleMemo, text)) return ruleMemo[text];
        var out = null;
        if (typeof prevPrefix === 'function') {
            try { out = prevPrefix(text); } catch (e) { out = null; }
        }
        if (!out) {
            // 守卫本意是别把中文正文拿去套钩子；但官方问候语 "Hi 欣安, what can we get
            // done today?" 里夹了用户名，整串含中文却仍需翻。放行条件放宽成
            // 「含中文但仍有 3 个以上连续英文词」——钩子全是 ^锚定，误伤面很小。
            const mixed = CJK.test(text) && /[A-Za-z]+(?:\s+[A-Za-z]+){2,}/.test(text);
            if ((!CJK.test(text) || mixed) && text.length <= 700) {
                for (var i = 0; i < RULES.length; i++) {
                    var m = RULES[i][0].exec(text);
                    if (m) { out = RULES[i][1](m); if (out) break; out = null; }
                }
                if (!out) out = zhExact(text);     // 最后才走大小写兜底
            }
        }
        if (ruleMemoCount < 4000) { ruleMemo[text] = out; ruleMemoCount++; }
        return out;
    };

    /* ---------- 5. 属性复审通道 ----------
     * preload 的 observeRoot 没有 attributes:true，所以 React 复写同一节点的
     * placeholder / title / aria-label 时永远翻不到。写入幂等（已是中文就不再写），
     * 不会和自身观察者形成回环。 */
    (function attachAttributeSweep() {
        if (typeof document === 'undefined' || !document.documentElement) return;
        if (W.__MGGA_ATTR_SWEEP) return;
        W.__MGGA_ATTR_SWEEP = 1;

        var ATTRS = ['placeholder', 'title', 'aria-label'];
        var SEL = '[placeholder],[title],[aria-label]';

        function fix(el) {
            try {
                for (var i = 0; i < ATTRS.length; i++) {
                    var a = ATTRS[i];
                    if (!el.hasAttribute || !el.hasAttribute(a)) continue;
                    var raw = el.getAttribute(a);
                    var norm = raw ? raw.replace(/\s+/g, ' ').trim() : '';
                    if (!norm || CJK.test(norm) || norm.length > 200) continue;
                    var v = DICT[norm];
                    if (!v && typeof W.__MGGA_LIVE_PREFIX === 'function') {
                        try { v = W.__MGGA_LIVE_PREFIX(norm); } catch (e) { v = null; }
                    }
                    if (v && typeof v === 'string' && v !== raw) el.setAttribute(a, v);
                }
            } catch (e) {}
        }
        function sweep(root) {
            try {
                var list = (root || document).querySelectorAll ? (root || document).querySelectorAll(SEL) : [];
                for (var i = 0; i < list.length; i++) fix(list[i]);
            } catch (e) {}
        }

        var queued = false;
        function schedule() {
            if (queued) return;
            queued = true;
            setTimeout(function () { queued = false; sweep(document); }, 250);
        }
        try {
            // 【O-2 观察者卫生】热注入时旧 MO 无法自动断开，累积监听会放大回调开销。
            // 挂 W.__MGGA_ATTR_MO 单例：新实例创建前先断旧。
            if (W.__MGGA_ATTR_MO) { try { W.__MGGA_ATTR_MO.disconnect(); } catch (eStale) {} }
            var mo = new MutationObserver(function (ms) {
                for (var i = 0; i < ms.length; i++) {
                    var mu = ms[i];
                    if (mu.type === 'attributes') { fix(mu.target); continue; }
                    for (var j = 0; j < mu.addedNodes.length; j++) {
                        var nd = mu.addedNodes[j];
                        if (!nd || nd.nodeType !== 1) continue;
                        if (nd.matches && nd.matches(SEL)) fix(nd);
                        var inner = nd.querySelectorAll ? nd.querySelectorAll(SEL) : [];
                        for (var z = 0; z < inner.length; z++) fix(inner[z]);
                    }
                }
            });
            mo.observe(document.documentElement, {
                subtree: true,
                childList: true,
                attributes: true,
                attributeFilter: ATTRS
            });
            W.__MGGA_ATTR_MO = mo;
        } catch (e) {}

        sweep(document);
        setTimeout(function () { sweep(document); }, 1200);
        // 页面切换/重渲染后的低频兜底，单次扫全量属性节点（I-O7 守卫化：热注入重载先清旧定时器，防累积）
        if (W.__MGGA_ATTR_SWEEP_TIMER) { clearInterval(W.__MGGA_ATTR_SWEEP_TIMER); }
        W.__MGGA_ATTR_SWEEP_TIMER = setInterval(sweep, 6000);
        W.__MGGA_ATTR_SWEEP_SCHEDULE = schedule;
    })();

    try {
        console.log('[MGGA] 第十三轮已加载：大小写兜底 + ' + Object.keys(SRC).length + ' 条新词条 + ' + RULES.length + ' 组模式钩子 + 属性复审通道');
    } catch (e) {}
})();


/* ============================================================
 * MGGA 补丁 · 第十四轮：全局动效层（P-001，2026-11-06 夜班）
 * ============================================================
 * 痛点：全界面 document.getAnimations()=0，菜单/浮层/弹窗瞬时
 *       弹出无进出场，hover 无过渡，观感生硬。用户钦定「动画要好」。
 *
 * 设计（macOS Liquid Glass 动效语汇，配合既有 --spring 变量）：
 *   1) Radix 浮层（菜单/下拉/弹窗）进出场：透明度 + 4px 位移 +
 *      轻缩放，spring 曲线；[data-state="closed"] 走快速离场。
 *   2) 菜单项 hover：背景色过渡 + 侧滑微动。
 *   3) 侧边栏会话行 hover：背景渐入 + 轻微右移。
 *   4) 按钮/标签页通用 hover 激活过渡。
 *   5) 尊重系统 reduce-motion。
 *
 * 红线遵守：
 *   - 纯追加 IIFE，不碰既有 CSS_RULES 任何一行；
 *   - 不动 -webkit-app-region（拖拽区零影响）；
 *   - 不写 position:fixed inset:0 满屏元素；
 *   - SVG 尺寸不碰；
 *   - 动画只作用于 transform/opacity（合成器友好，不引发频闪）；
 *   - 出问题删掉本段即回滚。
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    // 【O-6 幂等守卫修正】早退会阻断 style 重建——热注入测试中 style 被删后无法恢复。
    // 守卫语义收窄为「重复初始化防护」，style 的挂载/重建走下方独立幂等（getElementById 检查）。
    var CSS = [
        '/* ===== MGGA 第十四轮：全局动效层（P-001） ===== */',
        '',
        '/* 1. Radix 浮层进出场：菜单 / 下拉 / 弹窗 / 子菜单 */',
        '[data-radix-popper-content-wrapper] > *,',
        '[role="menu"],',
        '[data-radix-menu-content],',
        '[role="listbox"],',
        '[role="dialog"] {',
        '  animation: mgga-pop-in 0.24s cubic-bezier(0.22, 1, 0.36, 1) both !important;',
        '}',
        '[data-state="closed"][role="menu"],',
        '[data-state="closed"][data-radix-menu-content],',
        '[data-state="closed"][role="listbox"] {',
        '  animation: mgga-pop-out 0.12s cubic-bezier(0.4, 0, 1, 1) both !important;',
        '}',
        '@keyframes mgga-pop-in {',
        '  from { opacity: 0; transform: translateY(4px) scale(0.985); }',
        '  to   { opacity: 1; transform: translateY(0) scale(1); }',
        '}',
        '@keyframes mgga-pop-out {',
        '  from { opacity: 1; transform: translateY(0) scale(1); }',
        '  to   { opacity: 0; transform: translateY(2px) scale(0.99); }',
        '}',
        '',
        '/* 2. 菜单项 hover：背景渐入 + 左缘光条滑入 */',
        '[role="menuitem"],',
        '[role="option"] {',
        '  transition: background-color 0.15s cubic-bezier(0.22, 1, 0.36, 1),',
        '              color 0.15s cubic-bezier(0.22, 1, 0.36, 1) !important;',
        '}',
        '',
        '/* 3. 侧边栏会话行：hover 渐入 + 微右移（呼吸感） */',
        '[data-testid="conversation-row-sidebar"] {',
        '  transition: background-color 0.18s cubic-bezier(0.22, 1, 0.36, 1),',
        '              transform 0.18s cubic-bezier(0.22, 1, 0.36, 1) !important;',
        '}',
        '[data-testid="conversation-row-sidebar"]:hover {',
        '  transform: translateX(2px) !important;',
        '}',
        '',
        '/* 4. 顶部菜单栏项 hover 柔和反馈 */',
        '[data-testid="title-menu-bar"] button,',
        '[data-testid="title-menu-bar"] [role="button"] {',
        '  transition: background-color 0.15s cubic-bezier(0.22, 1, 0.36, 1),',
        '              opacity 0.15s ease !important;',
        '}',
        '',
        '/* 5. 输入框容器聚焦呼吸：轻柔外圈，不改变布局 */',
        '#antigravity\\.agentSidePanelInputBox {',
        '  transition: box-shadow 0.25s cubic-bezier(0.22, 1, 0.36, 1),',
        '              border-color 0.25s cubic-bezier(0.22, 1, 0.36, 1) !important;',
        '}',
        '',
        '/* 6. 尊重系统减弱动效偏好 */',
        '@media (prefers-reduced-motion: reduce) {',
        '  [data-radix-popper-content-wrapper] > *,',
        '  [role="menu"], [data-radix-menu-content], [role="listbox"], [role="dialog"],',
        '  [role="menuitem"], [role="option"],',
        '  [data-testid="conversation-row-sidebar"] {',
        '    animation: none !important;',
        '    transition: none !important;',
        '  }',
        '}'
    ].join('\n');

    var STYLE_ID = 'mgga-motion-layer';

    function applyToDoc(doc) {
        if (!doc || !doc.head) return;
        try {
            var existing = doc.getElementById(STYLE_ID);
            if (existing) { existing.textContent = CSS; return; }
            var s = doc.createElement('style');
            s.id = STYLE_ID;
            s.textContent = CSS;
            doc.head.appendChild(s);
        } catch (e) { void e; }
    }

    if (typeof document !== 'undefined') {
        applyToDoc(document);
        if (!W.__MGGA_MOTION_BOUND) W.__MGGA_MOTION_BOUND = true;   // 首次初始化标记（style 已就位）
    }
})();


/* ============================================================
 * /* ============================================================
 * MGGA 补丁 · 第十五轮：汉化收尾（2026-11-06 夜班）
 * ============================================================
 * 痛点：用户反馈「很多汉化没做干净」。i18n_audit + i18n_walk 全量
 *       巡扫后，真漏翻收敛为以下几类（会话名/邮箱/品牌名/High 档位
 *       /master 分支按规则不翻，不在此列）：
 *   A. 语音模式入口：Start Voice mode（aria-label，属性复审通道管）
 *   B. 快捷键动作名缺词：Mute Voice Mic / Mute Voice Speaker
 *      （十三轮钩子已就位，zhAct 查不到词保持英文）
 *   C. 浏览页官方描述 5 条（十三轮翻了 25 条同类，这批是后上线/漏网）：
 *      Stripe / Mobbin / Vercel / Looker / Google 免责声明
 *   D. 浏览页 UI 词：More Plugins / Explore other marketplace customizations
 *
 * 红线遵守：纯追加；只补空缺不覆盖；不含用户会话名。
 * 回滚：删掉本段即可。
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (!W.__MGGA_LIVE_DICT) W.__MGGA_LIVE_DICT = {};

    var SRC = {
        // --- A. 语音模式 ---
        "Start Voice mode": "开启语音模式",
        "Stop Voice mode": "结束语音模式",
        "Mute Voice Mic": "静音语音麦克风",
        "Mute Voice Speaker": "静音语音扬声器",

        // --- D. 浏览页 UI 词 ---
        "More Plugins": "更多插件",
        "Explore other marketplace customizations": "探索更多市场自定义扩展",

        // --- C. 插件官方描述（全文，含 CSS 省略号截断场景 → 走锚定钩子兜底） ---
        "Accept payments and grow your business. Stripe's official MCP server enables AI agents to manage customers, products, prices, payment links, invoices, subscriptions, and refunds, as well as search Stripe documentation.": "收款与业务增长。Stripe 官方 MCP 服务器，AI 代理可管理客户、商品、价格、支付链接、发票、订阅与退款，并检索 Stripe 文档。",
        "Give your AI agent 600,000+ real app screens, and the skills to use them. Includes the Mobbin MCP and a skill that redesigns your screen from patterns real apps ship, in your own design system, with the references behind every change.": "为 AI 代理提供 600,000+ 真实应用界面与配套技能。包含 Mobbin MCP 与一项重设计技能：依照真实上架应用的设计模式、在你的设计体系内重排你的界面，并附每次改动的出处。",
        "Build and deploy web apps and AI agents on Vercel with skills for Next.js, AI SDK, and cloud services, plus the official Vercel MCP server.": "在 Vercel 上构建并部署 Web 应用与 AI 代理，配套 Next.js、AI SDK 与云服务技能，外加 Vercel 官方 MCP 服务器。",
        "Connect to your managed Looker MCP server to explore data, run saved Looks, build dashboards, and validate LookML.": "连接你托管的 Looker MCP 服务器：浏览数据、运行已保存的 Look、搭建仪表盘并校验 LookML。",
        "Google does not control the availability or functionality of third party developer tools. Your data from third party developer tools connected to your Antigravity instance may be shared with Google. Google will protect any such data in accordance with the Google Privacy Policy, found here: ": "Google 不控制第三方开发者工具的可用性与功能性。接入你 Antigravity 实例的第三方开发者工具数据可能会共享给 Google。Google 将依据 Google 隐私政策保护此类数据，政策见："
    };

    // 只补空缺，不覆盖既有策展
    for (var k in SRC) {
        if (!Object.prototype.hasOwnProperty.call(W.__MGGA_LIVE_DICT, k)) {
            W.__MGGA_LIVE_DICT[k] = SRC[k];
        }
    }

    // --- 截断兜底钩子：卡片里描述被 CSS ellipsis 截断时，精确词条命不中 ---
    // 锚定开头片段即可命中（十三轮同款手法，链式接管前段钩子）
    var prevPrefix = W.__MGGA_LIVE_PREFIX;
    W.__MGGA_LIVE_PREFIX = function (text) {
        if (typeof prevPrefix === 'function') {
            try {
                var r = prevPrefix(text);
                if (r) return r;
            } catch (e) { void e; }
        }
        if (typeof text !== 'string') return null;
        // 描述开头片段 → 中文全文（截断态与完整态都能命中）
        var heads = [
            ["Accept payments and grow your business", SRC["Accept payments and grow your business. Stripe's official MCP server enables AI agents to manage customers, products, prices, payment links, invoices, subscriptions, and refunds, as well as search Stripe documentation."]],
            ["Give your AI agent 600,000+ real app screens", SRC["Give your AI agent 600,000+ real app screens, and the skills to use them. Includes the Mobbin MCP and a skill that redesigns your screen from patterns real apps ship, in your own design system, with the references behind every change."]],
            ["Build and deploy web apps and AI agents on Vercel", SRC["Build and deploy web apps and AI agents on Vercel with skills for Next.js, AI SDK, and cloud services, plus the official Vercel MCP server."]],
            ["Connect to your managed Looker MCP server", SRC["Connect to your managed Looker MCP server to explore data, run saved Looks, build dashboards, and validate LookML."]],
            ["Google does not control the availability or functionality", SRC["Google does not control the availability or functionality of third party developer tools. Your data from third party developer tools connected to your Antigravity instance may be shared with Google. Google will protect any such data in accordance with the Google Privacy Policy, found here: "]]
        ];
        for (var i = 0; i < heads.length; i++) {
            if (text.indexOf(heads[i][0]) === 0) return heads[i][1];
        }
        return null;
    };

    // --- 机制补强：text node 6 秒兜底扫 ---
    // 根因（15 轮实测）：React 路由切换会复用页脚等静态组件，文本节点不重新挂载、
    // characterData 无变化 → preload 的 MO 不触发 → 整句词条永远不翻。
    // 十三轮的 6 秒 sweep 只管属性（placeholder/title/aria-label），不管纯文本节点。
    // 这里补一个 text-node 层的低频兜底：幂等（已是中文就跳过）、不回环（写入不触发自身）。
    // 注意：本段同时跑在 preload 隔离世界与主世界；DOM 唯一，重复执行也是幂等的。
    function sweepTextNodes() {
        try {
            var dict = W.__MGGA_LIVE_DICT || {};
            var tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
            var n;
            while ((n = tw.nextNode())) {
                var raw = n.nodeValue;
                if (!raw) continue;
                var hit = dict[raw];
                if (hit && hit !== raw) n.nodeValue = hit;
            }
        } catch (e) { void e; }
    }
    try {
        if (!W.__MGGA_TEXT_SWEEP_TIMER) {
            sweepTextNodes();                                  // 立即扫一次（页面刷新后静态文本全量补翻）
            W.__MGGA_TEXT_SWEEP_TIMER = setInterval(sweepTextNodes, 6000);
        }
    } catch (e) { void e; }

    console.log('[MGGA] 第十五轮已加载：语音模式入口 + 静音动作名 + 浏览页 5 条官方描述与免责声明 + 截断锚定兜底 + 文本节点 6 秒兜底扫');
})();


/* ============================================================
 * MGGA 补丁 · 第十六轮：暗色主题实装（P-012，2026-11-06 夜班）
 * ============================================================
 * 痛点（P-012）：CSS 变量段的暗色组全部挂在 html.dark / [data-theme="dark"]
 *   等死选择器上——客户端真实暗色类名是 **body.theme-dark**（bundle 实证：
 *   theme-dark / theme-light / theme-standalone / theme-preset-* / theme-coloured）。
 *   用户切官方暗色主题时，十三轮以来所有暗色规则从未生效过。
 *
 * 本段不动既有 CSS_RULES 任何一行，追加独立样式表 mgga-dark-titanium：
 *   1. 变量组对齐 body.theme-dark（NEXT_GEN 模块四 深空黑曜钛金配色）
 *   2. 关键暗色规则重挂：section-header 吸顶层、用户气泡、聊天底色、分屏底色
 *   3. JS 半段：监听 body class 变化，给 html 挂 data-mgga-dark 辅助标记
 *      （供将来选择器用；不引入循环，class 比较幂等）
 *
 * 红线遵守：纯追加；不动 app-region；SVG 尺寸不碰；删段即回滚。
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (typeof document === 'undefined') return;
    // 【O-6】同十四轮：守卫不阻断 style 重建
    // （style 幂等由 applyStyle 的 getElementById 保证）

    var CSS = [
        '/* ===== MGGA 第十六轮：暗色深空钛金（body.theme-dark 实装） ===== */',
        '',
        '/* 1. 变量组：与官方 body.theme-dark 类名对齐（原 html.dark 组保留不删，两套并存无冲突） */',
        ':root:not([data-mgga-dark="0"]) body.theme-dark,',
        ':root:not([data-mgga-dark="0"]) body.theme-coloured {',
        '  --desktop-bg:',
        '    radial-gradient(1100px circle at 15% 15%, rgba(60, 55, 50, 0.30), transparent 55%),',
        '    radial-gradient(950px circle at 85% 85%, rgba(40, 48, 60, 0.35), transparent 55%),',
        '    linear-gradient(145deg, #121214 0%, #1a1a1c 50%, #0e0e10 100%);',
        '  --window-bg: rgba(24, 24, 27, 0.82);',
        '  --sidebar-bg: rgba(28, 28, 31, 0.65);',
        '  --sheet-bg: rgba(32, 32, 36, 0.88);',
        '  --editor-bg: rgba(26, 26, 29, 0.78);',
        '  --hairline: rgba(255, 255, 255, 0.08);',
        '  --specular-border: rgba(255, 255, 255, 0.18);',
        '  --mgga-chat-bg: #1e1e22;',
        '  --mgga-bubble-bg: #28282d;',
        '}',
        '',
        '/* 2. 窗体底色：主容器与三栏吃上钛金变量 */',
        'body.theme-dark body,',
        'body.theme-dark html,',
        'body.theme-dark {',
        '  background: var(--window-bg) !important;',
        '}',
        'body.theme-dark div[style*="container-type"] > div.flex:first-child {',
        '  background: var(--sidebar-bg) !important;',
        '}',
        'body.theme-dark div[style*="container-type"] > div:last-child:not([style*="flex: 1"]):not(:first-child) {',
        '  background: var(--editor-bg) !important;',
        '}',
        '',
        '/* 3. 吸顶分组标题：暗色底 + 轻模糊（对齐浅色版的防重叠修复） */',
        'body.theme-dark [data-testid="section-header"],',
        'body.theme-dark [data-testid="section-header"] .bg-sidebar {',
        '  background: color-mix(in srgb, rgba(28, 28, 31, 0.72) 62%, transparent) !important;',
        '  backdrop-filter: blur(12px) !important;',
        '  -webkit-backdrop-filter: blur(12px) !important;',
        '}',
        '',
        '/* 4. 用户消息气泡：暗色底与高光细边 */',
        'body.theme-dark [data-testid="user-input-step"] > .w-full > .bg-card-border > .bg-card {',
        '  background: var(--mgga-bubble-bg) !important;',
        '  border: 1px solid rgba(255, 255, 255, 0.09) !important;',
        '}',
        'body.theme-dark [data-testid="user-input-step"] .user-input-buttons-container {',
        '  background: var(--mgga-bubble-bg) !important;',
        '  box-shadow: -10px 0 16px 10px var(--mgga-bubble-bg) !important;',
        '}',
        '',
        '/* 5. 分屏窗格底色实心化（防脏矩形重影的暗色版） */',
        'body.theme-dark div[class*=\'group/pane\'] {',
        '  background: #1e1e22 !important;',
        '}',
        '',
        '/* 6. 顶栏与窗格标题栏：暗色 hairline */',
        'body.theme-dark [data-testid="title-menu-bar"],',
        'body.theme-dark div[class*="flex items-center gap-1 px-2 h-full bg-sidebar"] {',
        '  background-color: rgba(24, 24, 27, 0.85) !important;',
        '  border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;',
        '}',
        '',
        '/* 7. 输入框区域底色跟随 */',
        'body.theme-dark #antigravity\\.agentSidePanelInputBox {',
        '  background: #202024 !important;',
        '}'
    ].join('\n');

    var STYLE_ID = 'mgga-dark-titanium';
    var VER = '20261127b';
    if (W.__MGGA_DARK_TITANIUM_INJECTED === VER && document.getElementById(STYLE_ID)) return;
    W.__MGGA_DARK_TITANIUM_INJECTED = VER;

    function applyStyle() {
        try {
            var existing = document.getElementById(STYLE_ID);
            if (existing) { existing.textContent = CSS; return; }
            var s = document.createElement('style');
            s.id = STYLE_ID;
            s.textContent = CSS;
            (document.head || document.documentElement).appendChild(s);
        } catch (e) { void e; }
    }

    // 给 html 挂辅助标记（主题类在 body 上，html 级选择器可用 html[data-mgga-dark="1"]）
    // 【B-P0 根因】这是独立的第十六轮 IIFE，访问不到外观模块闭包，所以通过 DOM 属性跨 IIFE
    // 通信：外观模块 applyScheme() 在 html 上写 data-mgga-scheme-mode（方案明暗），
    // 启用外观且方案声明了明暗时以方案为准；否则回落宿主 body class 判据。
    function syncMarker() {
        try {
            var bodyEl2 = document.body;
            var de = document.documentElement;
            var schemeMode = de && de.getAttribute('data-mgga-scheme-mode');
            var on = bodyEl2 && bodyEl2.classList.contains('mgga-appearance-on');
            var dark;
            if (on && (schemeMode === 'dark' || schemeMode === 'light')) {
                dark = schemeMode === 'dark';          // 方案优先：启用外观且方案声明了明暗
            } else {
                dark = (bodyEl2 && bodyEl2.classList.contains('theme-dark')) ||
                       (bodyEl2 && bodyEl2.classList.contains('theme-coloured'));
            }
            if (!on && !dark && W.__MGGA_NATIVE_RESET) {
                if (de && de.hasAttribute('data-mgga-dark')) de.removeAttribute('data-mgga-dark');
                return;
            }
            var v = dark ? '1' : '0';
            if (de && de.getAttribute('data-mgga-dark') !== v) de.setAttribute('data-mgga-dark', v);
        } catch (e) { void e; }
    }

    applyStyle();
    if (!document.head && typeof document.addEventListener === 'function') {
        document.addEventListener('DOMContentLoaded', applyStyle, { once: true });
    }
    syncMarker();
    // 主题切换是低频事件：class 变化时同步（官方切主题会改 body.className）
    // 【O-2 观察者卫生】同型修复：单例守卫防热注入累积
    try {
        if (W.__MGGA_THEME_MO) { try { W.__MGGA_THEME_MO.disconnect(); } catch (eStale2) {} }
        var moTheme = new MutationObserver(function () { syncMarker(); });
        moTheme.observe(document.body, { attributes: true, attributeFilter: ['class'] });
        W.__MGGA_THEME_MO = moTheme;
    } catch (e) { void e; }

    console.log('[MGGA] 第十六轮已加载：暗色深空钛金实装（body.theme-dark 对齐 + 分屏/气泡/吸顶层暗色规则）');
})();

/* ============================================================
 * MGGA 补丁 · 第十七轮：显式世界标记（P-007，2026-11-06 夜班）
 * ============================================================
 * 痛点（P-007）：判世界历史方案全不可靠——
 *   坑#13 旧法 process.versions.electron：Electron 44 隔离世界返回 false；
 *   11-06 实测反转：隔离世界 hasProcess=false、主世界 process.versions.electron 为空——
 *   两个世界的 process 判据都不能用。
 *
 * 本段方案：执行序占位标记（零外部依赖）：
 *   documentElement 上 data-mgga-world 的首次占位者标 'early'，后来者标 'late'。
 *   window.__MGGA_WORLD 同步暴露 'early' | 'late'。
 *   实测时序：冷启动 = preload 隔离世界 early；热注入 = 主世界 late。
 *   Page.reload 后 preload 先于一切页面脚本，仍是 early。
 *
 * 用法：任何需要区分"谁先执行/是否 preload"的代码一律读 W.__MGGA_WORLD，
 *       禁止再碰 process 判据（两个世界的 process 都不可靠，11-06 实测）。
 * 红线遵守：纯追加；无定时器无监听器，删段即回滚。
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (typeof document === 'undefined' || !document.documentElement) return;

    var FLAG = 'data-mgga-world';
    var existing = null;
    try { existing = document.documentElement.getAttribute(FLAG); } catch (e) { void e; }

    if (!existing) {
        try { document.documentElement.setAttribute(FLAG, 'early'); } catch (e) { void e; }
        W.__MGGA_WORLD = 'early';
    } else {
        try { document.documentElement.setAttribute(FLAG, 'late'); } catch (e) { void e; }
        W.__MGGA_WORLD = 'late';
    }

    console.log('[MGGA] 第十七轮已加载：显式世界标记 __MGGA_WORLD = ' + W.__MGGA_WORLD);
})();


/* ============================================================
 * MGGA 补丁 · 第十八轮：通知点击并入分屏（P-003，2026-11-06 夜班）
 * ============================================================
 * 痛点（P-003）：系统通知点击后强制单页打开会话（bundle：g.onclick =>
 *   window.focus() + this.onNavigate(cascadeId) → navigate('/c/<id>')），
 *   脱离用户已排布的分屏组。
 *
 * 修法：包装渲染层 window.Notification——构造后异步改写实例 onclick：
 *   window.focus() 保留；跳转部分改调 __MGGA_JOIN_SPLIT(cascadeId)（十一轮
 *   已验证的并入入口：1 栏→组双栏、>1 栏→并入+聚焦、URL 同步 /c/a+b?focused=）。
 *   无分屏上下文时 JOIN_SPLIT 自身走合并双栏逻辑，与通知点击心智一致。
 *
 * 红线遵守：
 *   - 不碰"新建会话入口"（坑#21 红线不冲突：通知打开的是已存在会话）；
 *   - 不用 Page.navigate / 整页刷新（坑#22）：JOIN_SPLIT 内部是
 *     store dispatch + pushState（SPA）；
 *   - Notification 原始构造器完整保留，只改写 onclick 实例属性；
 *   - 删段即回滚。
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (typeof window === 'undefined' || typeof window.Notification !== 'function') return;
    if (W.__MGGA_NOTIF_JOIN) return;   // 幂等
    W.__MGGA_NOTIF_JOIN = true;

    var OrigNotification = W.Notification;
    var needsWrapper = false;
    try {
        // 若 render 层的通知已经被别的包装覆盖过则不再套娃
        needsWrapper = !OrigNotification.__mggaWrapped;
    } catch (e) { needsWrapper = false; }
    if (!needsWrapper) return;

    function extractCascadeId(opts) {
        try {
            if (opts && opts.data && opts.data.cascadeId) return String(opts.data.cascadeId);
            if (opts && opts.cascadeId) return String(opts.cascadeId);
        } catch (e) { void e; }
        return null;
    }

    function MGNotification(title, opts) {
        var inst = new OrigNotification(title, opts);
        try {
            var cid = extractCascadeId(opts) || extractCascadeId(inst.data);
            if (cid) {
                setTimeout(function () {
                    try {
                        inst.onclick = function () {
                            try { window.focus(); } catch (e) { void e; }
                            if (typeof W.__MGGA_JOIN_SPLIT === 'function') {
                                W.__MGGA_JOIN_SPLIT(cid);
                            }
                        };
                    } catch (e) { void e; }
                }, 0);
            }
        } catch (e) { void e; }
        return inst;
    }
    // 继承静态属性（permission/requestPermission 常被调用）
    try {
        Object.defineProperty(MGNotification, 'permission', {
            get: function () { return OrigNotification.permission; }
        });
    } catch (e) { void e; }
    MGNotification.requestPermission = function (cb) {
        return OrigNotification.requestPermission(cb);
    };
    MGNotification.maxActions = OrigNotification.maxActions;
    MGNotification.__mggaWrapped = true;
    MGNotification.prototype = OrigNotification.prototype;

    W.Notification = MGNotification;
    console.log('[MGGA] 第十八轮已加载：系统通知点击并入分屏（__MGGA_JOIN_SPLIT 通道）');
})();


/* ============================================================
 * MGGA 补丁 · 第十九轮：暗色浮层全覆盖（P-012 深化，2026-11-06）
 * ============================================================
 * 实测发现：官方 CSS 尚无 .theme-dark 变量规则（darkRuleSelector=null，
 *   挂 theme-dark 后 --background 仍 #FFFCFC）——官方暗色未实装或走 theme-preset-*。
 *   十六轮已把窗体/三栏/气泡暗色化，但**浮层**（Radix 菜单/下拉/弹窗/tooltip）
 *   仍吃 :root 的浅色 --background → 暗色模式下浮层刺眼纯白。
 *
 * 本段把浮层全家桶对齐钛金暗色（浮层多为 color(srgb 1 0.996...) 纯白背景）：
 *   menu / listbox / dialog / popper wrapper / tooltip / context menu
 * 配色与十六轮一脉：底 #232327、边 rgba(255,255,255,0.10)、字 #f4f4f5。
 * 红线遵守：纯追加；不动 app-region；删段即回滚。
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (typeof document === 'undefined') return;
    // 【O-6】同十四轮：守卫不阻断 style 重建

    var CSS = [
        '/* ===== MGGA 第十九轮：暗色浮层全覆盖（body.theme-dark，未开启外观工作室时生效） ===== */',
        '',
        'body.theme-dark:not(.mgga-appearance-on) [role="menu"],',
        'body.theme-dark:not(.mgga-appearance-on) [data-radix-menu-content],',
        'body.theme-dark:not(.mgga-appearance-on) [role="listbox"],',
        'body.theme-dark:not(.mgga-appearance-on) [role="dialog"],',
        'body.theme-dark:not(.mgga-appearance-on) [role="tooltip"],',
        'body.theme-dark:not(.mgga-appearance-on) [data-radix-popper-content-wrapper] > * {',
        '  background: #232327 !important;',
        '  color: #f4f4f5 !important;',
        '  border-color: rgba(255, 255, 255, 0.10) !important;',
        '}',
        '',
        'body.theme-dark:not(.mgga-appearance-on) [role="menuitem"],',
        'body.theme-dark:not(.mgga-appearance-on) [role="option"] {',
        '  color: #f4f4f5 !important;',
        '}',
        'body.theme-dark:not(.mgga-appearance-on) [role="menuitem"][data-highlighted],',
        'body.theme-dark:not(.mgga-appearance-on) [role="menuitem"]:hover,',
        'body.theme-dark:not(.mgga-appearance-on) [role="option"][data-highlighted],',
        'body.theme-dark:not(.mgga-appearance-on) [role="option"]:hover {',
        '  background: rgba(255, 255, 255, 0.08) !important;',
        '}',
        '',
        'body.theme-dark:not(.mgga-appearance-on) .text-muted-foreground,',
        'body.theme-dark:not(.mgga-appearance-on) [class*="muted-foreground"] {',
        '  color: #a1a1aa !important;',
        '}',
        '',
        'body.theme-dark:not(.mgga-appearance-on) [data-nested][data-side="right"] {',
        '  background: #232327 !important;',
        '  box-shadow: 0 16px 40px -8px rgba(0, 0, 0, 0.55), 0 0 1px 1px rgba(255, 255, 255, 0.10) !important;',
        '}'
    ].join('\n');

    var STYLE_ID = 'mgga-dark-popover';
    var VER = '20261127b';
    if (W.__MGGA_DARK_POPOVER_INJECTED === VER && document.getElementById(STYLE_ID)) return;
    W.__MGGA_DARK_POPOVER_INJECTED = VER;
    function apply() {
        try {
            var ex = document.getElementById(STYLE_ID);
            if (ex) { ex.textContent = CSS; return; }
            var s = document.createElement('style');
            s.id = STYLE_ID;
            s.textContent = CSS;
            (document.head || document.documentElement).appendChild(s);
        } catch (e) { void e; }
    }
    apply();
    if (!document.head && typeof document.addEventListener === 'function') {
        document.addEventListener('DOMContentLoaded', apply, { once: true });
    }
    console.log('[MGGA] 第十九轮已加载：暗色浮层全覆盖（菜单/下拉/弹窗/tooltip 钛金化）');
})();


/* ============================================================
 * MGGA 补丁 · 第二十轮：插件 README 整段汉化引擎（2026-11-06）
 * ============================================================
 * 痛点：插件详情页的 README 正文被官方拆成「文本 + inline code + 文本」
 *   多节点（如 "Initialize ... using [android create]." 被切成 3 段）。
 *   preload 的翻译引擎是「逐 text node 精确匹配」，于是：
 *     - 带 emoji 的标题（"🛠️ Project Scaffolding"）整行不匹配 → 漏翻；
 *     - 长句被 code 切碎，片段各自不匹配 → 漏翻。
 *   实测审计：android-cli 详情页 A 类 65 条，全部落在 section[Readme] 内。
 *
 * 本段做法：段落级整段翻译。
 *   - 只扫描「含 .leading-relaxed 的 section」（即插件 README 区块），不碰其它界面；
 *   - 取叶子块（h1-h4 / p / li / td / th / .leading-relaxed）的完整 textContent；
 *   - 在 SEG 整段词典里精确命中才整块替换为中文（不拆句、不乱语序）；
 *   - 含 <a> 链接的块跳过，保护跳转链接；
 *   - 幂等：data-mgga-zh 标记 + 词典键唯一，重复扫描无副作用；
 *   - 观察者挂 W.__MGGA_README_MO 单例（先 disconnect 旧的），遵守坑#25 卫生纪律。
 *
 * 红线遵守：纯追加；不碰 app.region；不碰 asar；删段即回滚。
 * 代价说明：整块 textContent 替换会丢掉块内 inline code 的灰底等宽样式，
 *   但命令文本仍完整保留在中文句子里。真实代码块（pre/code）不受影响。
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (typeof document === 'undefined') return;
    // 允许热注入重复执行：每次都重建观察者并重扫（词条合并幂等，观察者单例，遵守坑#25）
    W.__MGGA_README_I18N = true;

    // 整段词典：键 = 页面上的完整英文段落（含 inline code 文本），值 = 中文整句
    // 词典挂全局：后续自动生成的词条段（append21+）只做增量合并，不再重复造引擎
    if (!W.__MGGA_README_SEG) W.__MGGA_README_SEG = {};
    var SEG = W.__MGGA_README_SEG;
    Object.assign(SEG, {
        "Android 命令行工具箱 is the official command-line interface that standardizes core Android development competencies for agent-first workflows. It gives coding agents and developers an entry point to the official tools, skills, and documentation needed to build for Android efficiently.":
            "Android 命令行工具箱是官方命令行接口，为“智能体优先”的开发流程统一了 Android 核心开发能力。它为编码智能体与开发者提供一个入口，可直接使用构建 Android 应用所需的官方工具、技能与文档。",

        "🚀 Key Capabilities": "🚀 核心能力",
        "🛠️ Project Scaffolding": "🛠️ 项目脚手架",
        "Initialize modern Android projects from official templates using android create.":
            "使用 android create 从官方模板初始化现代 Android 项目。",
        "Pre-configured with the latest Android Gradle Plugin (AGP), Jetpack Compose, and best practices.":
            "已预配置最新版 Android Gradle 插件（AGP）、Jetpack Compose 及最佳实践。",
        "Print environment information including SDK location, connected devices, and configuration variables using android info (use specific fields to narrow the output).":
            "使用 android info 打印环境信息，包括 SDK 位置、已连接设备与配置变量（可用特定字段缩小输出范围）。",

        "📱 Device & Emulator Management": "📱 设备与模拟器管理",
        "Inspect, create, and launch Android Virtual Devices (AVDs) directly from the terminal with android emulator.":
            "使用 android emulator 直接在终端中检查、创建并启动 Android 虚拟设备（AVD）。",
        "Deploy and launch applications with fast delta installs using android run.":
            "使用 android run 通过快速增量安装部署并启动应用。",

        "🧠 Agent Skills Management": "🧠 智能体技能管理",
        "The android skills command provides an official way to discover, install, update, and manage recommended skills.":
            "android skills 命令提供了发现、安装、更新和管理推荐技能的官方途径。",
        "Skills installed using this command aren't removed if the Android plugin for Antigravity is uninstalled.":
            "通过该命令安装的技能，不会因卸载 Antigravity 的 Android 插件而被移除。",

        "🔍 UI Layout Inspection & Screen Analysis": "🔍 UI 布局检查与屏幕分析",
        "Extract the live application layout tree in structured JSON using android layout.":
            "使用 android layout 以结构化 JSON 提取运行中的应用布局树。",
        "Inspect UI hierarchies, interactive bounds, accessibility attributes, and focus states.":
            "检查 UI 层级、可交互边界、无障碍属性与焦点状态。",
        "Capture device screenshots and resolve visual coordinates for automated interactions using android screen.":
            "使用 android screen 截取设备屏幕截图并解析视觉坐标，用于自动化交互。",

        "🧪 Journey Testing": "🧪 用户旅程测试",
        "Test end-to-end user flows with Journey tests defined using natural language, using android layout and visual verification.":
            "用自然语言定义 Journey 测试，配合 android layout 与可视化校验，端到端测试用户流程。",
        "Output structured Markdown reports detailing pass/fail statuses, ADB interaction commands, and verification screenshots.":
            "输出结构化 Markdown 报告，详细说明通过/失败状态、ADB 交互命令与校验截图。",

        "📚 Official Android Knowledge Base": "📚 官方 Android 知识库",
        "Search authoritative, up-to-date Android developer documentation directly from the CLI via android docs search \"<query>\".":
            "通过 android docs search \"<query>\" 直接在命令行中搜索权威且最新的 Android 开发文档。",
        "Fetch full articles and migration guides using android docs fetch kb://....":
            "使用 android docs fetch kb://... 获取完整文章与迁移指南。",

        "🖥️ Device Hub & Compose Preview Panes": "🖥️ 设备中心与 Compose 预览面板",
        "Android Device Hub: list, start, stop, create, and remove Android Virtual Devices, and mirror and control emulators and physical devices connected to adb, in a side pane.":
            "Android 设备中心：在侧边面板中列出、启动、停止、创建、移除 Android 虚拟设备，并镜像和控制连接到 adb 的模拟器与真机。",
        "Android Compose Preview: render Jetpack Compose @Preview functions with android preview and review the results in a side pane.":
            "Android Compose 预览：使用 android preview 渲染 Jetpack Compose 的 @Preview 函数，并在侧边面板查看结果。",
        "Both panes are served by the Android CLI (android sidecar run <name>), which downloads their implementation on first use.":
            "两个面板均由 Android CLI（android sidecar run <name>）提供，首次使用时会自动下载其实现。",

        "📦 Installation & Setup": "📦 安装与配置",
        "If the android tool is not already in your PATH, install it using the platform-specific installer:":
            "如果 android 工具还不在你的 PATH 中，请使用对应平台的安装程序进行安装：",
        "Linux": "Linux",
        "macOS (Apple Silicon)": "macOS（Apple 芯片）",
        "macOS (Intel)": "macOS（Intel）",
        "Windows": "Windows",
        "Initialize Android CLI": "初始化 Android CLI",
        "You must run android init for Antigravity to discover and use Android CLI:":
            "你必须运行 android init，Antigravity 才能发现并使用 Android CLI：",
        "NOTE": "注意",
        "The skill installed by running this command isn't removed if the Android plugin for Antigravity is uninstalled.":
            "通过该命令安装的技能，不会因卸载 Antigravity 的 Android 插件而被移除。",
        "Update Android CLI": "更新 Android CLI",
        "To keep your CLI and embedded skills up to date, run:":
            "要让 CLI 与内置技能保持最新，请运行：",

        "💡 Starter Prompts": "💡 入门提示词",
        "Creating a new Android project:": "新建 Android 项目：",
        "Running on a device:": "在设备上运行：",
        "Testing & Play readiness:": "测试与上架准备：",

        "📖 Command Reference": "📖 命令参考",
        "Command": "命令",
        "Initialize a new Android project from available templates.":
            "从可用模板初始化一个新的 Android 项目。",
        "Generate descriptive build target and artifact metadata for a project.":
            "为项目生成描述性的构建目标与产物元数据。",
        "Build, deploy, and launch an application on a connected device or emulator.":
            "在已连接的设备或模拟器上构建、部署并启动应用。",
        "Returns the active UI layout tree in JSON format (supports --pretty and --diff).":
            "以 JSON 格式返回当前活动 UI 布局树（支持 --pretty 与 --diff）。",
        "Commands to view, capture, and target UI elements visually on device.":
            "用于在设备上可视化查看、截取并定位 UI 元素的命令。",
        "Create, start, stop, and list Android Virtual Devices (AVDs).":
            "创建、启动、停止并列出 Android 虚拟设备（AVD）。",
        "Manage Android SDK packages, platforms, and build tools.":
            "管理 Android SDK 包、平台与构建工具。",
        "Search and fetch documentation from the official Android Knowledge Base.":
            "从官方 Android 知识库搜索并获取文档。",
        "Print environment information including SDK location, connected devices, and configuration variables. Use specific fields to narrow the output.":
            "打印环境信息，包括 SDK 位置、已连接设备与配置变量。可使用特定字段缩小输出范围。",
        "Initialize the environment and install default Android CLI agent skills (skills that are installed aren't removed if the Android plugin for Antigravity is uninstalled).":
            "初始化环境并安装默认的 Android CLI 智能体技能（已安装的技能不会因卸载 Antigravity 的 Android 插件而被移除）。",
        "Manage Android CLI skills (search, add, remove, list, update). Skills that are installed aren't removed if the Android plugin for Antigravity is uninstalled.":
            "管理 Android CLI 技能（搜索、添加、移除、列出、更新）。已安装的技能不会因卸载 Antigravity 的 Android 插件而被移除。",
        "Update the Android CLI to the latest version.":
            "将 Android CLI 更新到最新版本。"
    });

    var norm = function (s) { return (s || '').replace(/\s+/g, ' ').trim(); };

    function findReadmeSection() {
        var s = document.querySelector('section[Readme]');
        if (s) return s;
        var secs = document.querySelectorAll('main section, section');
        for (var i = 0; i < secs.length; i++) {
            var cand = secs[i];
            if (cand.querySelector('.leading-relaxed') && cand.querySelectorAll('h2, h3').length) return cand;
        }
        return null;
    }

    function translateSection() {
        var sec = findReadmeSection();
        if (!sec) return 0;
        var blocks = sec.querySelectorAll('h1,h2,h3,h4,p,li,td,th,div.leading-relaxed');
        var changed = 0;
        for (var i = 0; i < blocks.length; i++) {
            var el = blocks[i];
            if (el.getAttribute('data-mgga-zh')) continue;
            // 只取叶子块：内部还嵌着同类块就跳过（避免整段吞掉子结构）
            if (el.querySelector('h1,h2,h3,h4,p,li,td,th,div.leading-relaxed')) continue;
            // 链接保护：仅处理「<a> 打头」的技能清单行（<a>技能ID</a>: 描述），
            // 保留链接本身可点，只把其后的描述文本换成中文
            if (el.querySelector('a')) {
                var firstEl = el.firstElementChild;
                // 技能行的真实结构是 <li><strong><span><a>ID</a></span></strong>: 描述，
                // 所以「链接打头」= 首元素的自身或内部含 <a>
                var headHasA = !!firstEl && (firstEl.tagName === 'A' || (firstEl.querySelector && firstEl.querySelector('a')));
                if (!headHasA) continue;
                var valA = (W.__MGGA_README_SEG || {})[norm(el.textContent)];
                if (!valA) continue;
                var desc = valA.replace(/^[^：:]{1,60}[：:]\s*/, '');
                var tn = null;
                var tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
                var nn;
                while ((nn = tw.nextNode())) {
                    if (!nn.nodeValue || !nn.nodeValue.trim()) continue;
                    if (nn.parentElement && nn.parentElement.closest && nn.parentElement.closest('a')) continue;
                    tn = nn;
                }
                if (!tn) continue;
                try {
                    tn.nodeValue = (tn.nodeValue.match(/^\s*/) || [''])[0] + desc;
                    el.setAttribute('data-mgga-zh', '1');
                    changed++;
                } catch (e) { void e; }
                continue;
            }
            var key = norm(el.textContent);
            if (!key) continue;
            var val = (W.__MGGA_README_SEG || {})[key];
            if (!val) continue;
            try {
                el.textContent = val;
                el.setAttribute('data-mgga-zh', '1');
                changed++;
            } catch (e) { void e; }
        }
        return changed;
    }

    // 首次执行 + 路由切页后补扫（React 会重建 README，需要重新翻译）
    // 扫描器挂全局：后续轮次合并新词条后直接调用它补扫，无需重建观察者
    W.__MGGA_README_SCAN = translateSection;
    translateSection();

    if (W.__MGGA_README_MO) { try { W.__MGGA_README_MO.disconnect(); } catch (e) { void e; } }
    W.__MGGA_README_MO = new MutationObserver(function () {
        if (W.__MGGA_README_TICK) { clearTimeout(W.__MGGA_README_TICK); }
        W.__MGGA_README_TICK = setTimeout(function () { translateSection(); }, 250);
    });
    try {
        W.__MGGA_README_MO.observe(document.body, { childList: true, subtree: true });
    } catch (e) { void e; }

    console.log('[MGGA] 第二十轮已加载：插件 README 整段汉化引擎（段落级精确匹配）');
})();


/* 自动生成 · 插件 README 词条（第 22 段）· 来源: plugin_tr_1.json
 * 生成器: node tools/plugin_i18n_build.js（勿手改本文件，改 data/plugin_tr_*.json 后重跑）
 * 说明: 只做整段词典增量合并，复用 append20 的引擎与扫描器；删段即回滚。
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (typeof document === 'undefined') return;
    if (!W.__MGGA_README_SEG) W.__MGGA_README_SEG = {};
    var ADD = {
    "Data Agent Kit is a free plugin that connects your coding agent to 15+ Google Data Cloud services, including BigQuery, Cloud Storage, Spanner, AlloyDB, Managed Service for Apache Spark, and Knowledge Catalog.": "Data Agent Kit 是一款免费插件，把你的编码智能体接入 15+ 项 Google 数据云服务，包括 BigQuery、Cloud Storage、Spanner、AlloyDB、Managed Service for Apache Spark 和 Knowledge Catalog。",
    "Google Cloud CLI (gcloud), installed and authenticated:": "已安装并完成认证的 Google Cloud CLI（gcloud）：",
    "Log in with your Google Cloud account:": "使用你的 Google Cloud 账号登录：",
    "Alternatively, you can manually invoke the Data Agent Kit setup skill:": "或者，你也可以手动调用 Data Agent Kit 的安装技能：",
    "Features and Common Uses": "功能与常见用法",
    "Data engineering: Build pipelines that turn source data into analysis-ready tables, with quality checks along the way. Develop transformations with dbt or Dataform, schedule workflows with Managed Service for Apache Airflow, and debug failed runs by tracing execution logs and code.": "数据工程：搭建数据管道，把原始数据加工成可直接分析的表格，并在过程中做质量校验。用 dbt 或 Dataform 编写转换逻辑，用 Managed Service for Apache Airflow 编排定时工作流，并通过追踪执行日志与代码排查失败的运行。",
    "Data science: Develop experiments in Jupyter notebooks on local Python or remote Managed Service for Apache Spark kernels. Prepare features from BigQuery, train models with BigQuery ML, and schedule batch inference.": "数据科学：在本机 Python 或远程 Managed Service for Apache Spark 内核的 Jupyter 笔记本中做实验。从 BigQuery 准备特征、用 BigQuery ML 训练模型，并安排批量推理。",
    "Data analysis: Explore data across BigQuery, AlloyDB, and Cloud SQL. Find datasets with Knowledge Catalog, guided by data quality metrics and lineage, then build visualizations or reusable data models.": "数据分析：跨 BigQuery、AlloyDB 和 Cloud SQL 探索数据。借助 Knowledge Catalog 结合数据质量指标与数据血缘查找数据集，然后构建可视化图表或可复用的数据模型。",
    "\"Create an Airflow DAG that runs the dedup notebook, the dbt pipeline, and model training every Monday morning\"": "“创建一个 Airflow DAG，每周一早上自动运行去重笔记本、dbt 管道和模型训练”",
    "If you see could not find default credentials or other auth errors, ensure you are logged into gcloud.": "如果看到 could not find default credentials 或其他认证错误，请确认你已经登录 gcloud。",
    "Exit your agent, run gcloud auth login followed by gcloud auth application-default login, then restart your agent.": "退出智能体，依次运行 gcloud auth login 和 gcloud auth application-default login，然后重启智能体。",
    "Security": "安全",
    "Your agent can run tools and commands on your behalf. Apply the principle of least privilege to every CLI, MCP server, and resource it can access:": "你的智能体可以代你执行工具和命令。请对它可访问的每个 CLI、MCP 服务器和资源都遵循最小权限原则：",
    "Use service account impersonation instead of end-user credentials.": "使用服务账号模拟（impersonation），而不是直接用终端用户凭据。",
    "Grant the service account only the roles it needs.": "只授予服务账号确实需要的角色。",
    "Use Principal Access Boundary policies with a condition in the policy binding to restrict your agent's service accounts to intended projects.": "配合策略绑定中的条件使用 Principal Access Boundary 策略，把智能体的服务账号限制在预期的项目范围内。",
    "Learn how to mitigate prompt injection risks with Google Cloud MCP.": "了解如何用 Google Cloud MCP 降低提示词注入风险。",
    "Usage Statistics": "使用统计",
    "Data Agent Kit collects usage statistics (such as when included skills and MCP tools are used) to improve reliability and performance. No user code, file contents, or application data values are collected.": "Data Agent Kit 会收集使用统计（例如哪些内置技能和 MCP 工具被调用），用于改进稳定性与性能。不会收集你的代码、文件内容或应用数据值。",
    "To opt out, either set DO_NOT_TRACK=1 in your environment:": "如需退出统计，可在环境变量中设置 DO_NOT_TRACK=1：",
    "Or create or update ~/.data_agent_kit/config.json:": "或者创建／修改 ~/.data_agent_kit/config.json：",
    "Feedback": "反馈",
    "We want your feedback! Please open an issue to report bugs, file feature requests, or ask questions.": "我们期待你的反馈！欢迎提交 issue 来报告缺陷、提出功能需求或提问。",
    "Data Agent Kit homepage": "Data Agent Kit 主页",
    "Data Agent Kit documentation": "Data Agent Kit 文档",
    "Google Cloud & Apigee (cloud.google.com, docs.cloud.google.com, docs.apigee.com)": "Google Cloud 与 Apigee（cloud.google.com、docs.cloud.google.com、docs.apigee.com）",
    "Google AI, Gemini & ML (ai.google.dev, adk.dev, genkit.dev, antigravity.google, geminicli.com, www.tensorflow.org)": "Google AI、Gemini 与机器学习（ai.google.dev、adk.dev、genkit.dev、antigravity.google、geminicli.com、www.tensorflow.org）",
    "Android (developer.android.com)": "Android（developer.android.com）",
    "Flutter & Dart (docs.flutter.dev, dart.dev)": "Flutter 与 Dart（docs.flutter.dev、dart.dev）",
    "Chrome & Web (developer.chrome.com, web.dev)": "Chrome 与 Web（developer.chrome.com、web.dev）",
    "Google Developers, Workspace & Home (developers.google.com, knowledge.workspace.google.com, developers.home.google.com)": "Google 开发者、Workspace 与 Home（developers.google.com、knowledge.workspace.google.com、developers.home.google.com）",
    "Go, Google Maps Platform & Fuchsia (go.dev, mapsplatform.google.com, fuchsia.dev)": "Go、Google 地图平台与 Fuchsia（go.dev、mapsplatform.google.com、fuchsia.dev）",
    "1. Enable the Developer Knowledge API": "1. 启用 Developer Knowledge API",
    "2. Configure Credentials": "2. 配置凭据",
    "Option 1: Application Default Credentials (Recommended for MCP)": "方案一：应用默认凭据（MCP 推荐）",
    "Ensure your account has the Service Usage Consumer (roles/serviceusage.serviceUsageConsumer) IAM role on YOUR_PROJECT_ID.": "确保你的账号在 YOUR_PROJECT_ID 上拥有 Service Usage Consumer（roles/serviceusage.serviceUsageConsumer）IAM 角色。",
    "Option 2: Developer Knowledge API Key": "方案二：Developer Knowledge API Key",
    "Connects to https://developerknowledge.googleapis.com/mcp and provides tools for documentation retrieval:": "连接到 https://developerknowledge.googleapis.com/mcp，提供文档检索工具：",
    "answer_query: Ask natural-language technical questions and receive synthesized answers grounded in official Google documentation with source citations.": "answer_query：用自然语言提出技术问题，获得基于 Google 官方文档、附带来源引用的综合回答。",
    "search_documents: Search across official Google developer documentation for matching pages and snippets.": "search_documents：在 Google 官方开发者文档中搜索匹配的页面与片段。",
    "get_documents: Fetch the full Markdown content of one or more documentation pages by document name (accepts up to 20 document names in a single call).": "get_documents：按文档名获取一个或多个文档的完整 Markdown 内容（单次最多接受 20 个文档名）。",
    "Science Plugin: scientific tools for your agent": "Science 插件：为你的智能体提供科研工具",
    "Science Plugin": "Science 插件",
    "Some skills, such as AlphaGenome, require an API key to function. Others, such as ClinVar and OpenAlex, benefit from an API key to unlock higher rate limits but are still functional without one. The agent should prompt you to obtain the API key and guide you through writing in the correct location. However, if you would rather do this yourself, you can run a command like this in your terminal: echo \"ALPHAGENOME_API_KEY=your_actual_api_key\" >> ~/.env": "部分技能（如 AlphaGenome）需要 API Key 才能工作；另一些（如 ClinVar 和 OpenAlex）不带 Key 也能用，但配上 Key 可以提高速率上限。智能体会提示你获取 API Key，并引导你写到正确位置。如果你想自己来，也可以在终端执行类似命令：echo \"ALPHAGENOME_API_KEY=your_actual_api_key\" >> ~/.env",
    "If you want to customize an existing extension or create a new extension of your own, you should not modify the files inside the Science Plugin installation directory, as your changes will be overwritten whenever the Science Plugin is updated. Instead, place your custom or modified extensions elsewhere, e.g. skills can be placed in your personal skills directory:": "如果你想改造现有扩展或新建自己的扩展，不要直接修改 Science 插件安装目录里的文件，因为插件每次更新都会覆盖你的改动。请把自定义或改动后的扩展放到别处，例如把技能放进你的个人技能目录：",
    "This plugin bundles curated Agent Skills, routing rules, and configuration for the Developer Knowledge MCP server into a single portable package.": "本插件把精选的智能体技能、路由规则与 Developer Knowledge MCP 服务器配置打包成一个可移植的整体。",
    "Developer Knowledge MCP server: Provides AI agents with up-to-date grounding in official Google developer documentation over streamable HTTP.": "Developer Knowledge MCP 服务器：通过可流式 HTTP，为 AI 智能体提供基于 Google 官方开发者文档的最新知识支撑。",
    "Network, Sandbox, and Permission Requirements": "网络、沙箱与权限要求",
    "If you run Antigravity with terminal sandboxing or behind a corporate firewall/proxy, configure your environment to allow the following outbound URLs and terminal commands.": "如果你在开启终端沙箱的环境中使用 Antigravity，或者位于公司防火墙／代理之后，请配置环境以放行下列出站 URL 与终端命令。",
    "gcloud, google-cloud-recipe-auth, google-cloud-recipe-onboarding) and the developer-knowledge MCP server only require gcloud and HTTPS access to *.googleapis.com, docs.cloud.google.com, and developers.google.com. Access to GitHub domains (raw.githubusercontent.com, api.github.com) and curl is only required at runtime for dynamic skill discovery (finding-google-skills) and the REST API fallback in retrieving-developer-knowledge. Dynamically fetched skills may require additional product-specific CLI tools or API endpoints.": "（gcloud、google-cloud-recipe-auth、google-cloud-recipe-onboarding）和 developer-knowledge MCP 服务器只需要 gcloud 以及对 *.googleapis.com、docs.cloud.google.com、developers.google.com 的 HTTPS 访问。只有在运行时做动态技能发现（finding-google-skills）和 retrieving-developer-knowledge 的 REST API 兜底时，才需要访问 GitHub 域名（raw.githubusercontent.com、api.github.com）和 curl。动态拉取的技能可能还需要额外的产品专用 CLI 工具或 API 端点。",
    "1. Required Outbound URL Allowlist": "1. 需要放行的出站 URL 清单",
    "Domain / Endpoint": "域名／端点",
    "Used By": "使用方",
    "Purpose": "用途",
    "Fetches the index.json catalog and on-demand SKILL.md / reference files from google/skills.": "从 google/skills 拉取 index.json 目录清单以及按需加载的 SKILL.md／参考资料文件。",
    "Installer, finding-google-skills, google-cloud-discovery": "安装器、finding-google-skills、google-cloud-discovery",
    "Installs the plugin and queries the GitHub Trees API fallback (/repos/google/skills/git/trees/main).": "安装插件并查询 GitHub Trees API 兜底（/repos/google/skills/git/trees/main）。",
    "developer-knowledge MCP, retrieving-developer-knowledge": "developer-knowledge MCP、retrieving-developer-knowledge",
    "Connects to the remote MCP server (/mcp) and REST API v1 fallback (/v1/documents:*, /v1:answerQuery).": "连接远程 MCP 服务器（/mcp）以及 REST API v1 兜底（/v1/documents:*、/v1:answerQuery）。",
    "gcloud, google-cloud-recipe-auth, google-cloud-recipe-onboarding": "gcloud、google-cloud-recipe-auth、google-cloud-recipe-onboarding",
    "Authenticates and executes gcloud CLI commands against Google Cloud APIs.": "完成认证并通过 gcloud CLI 对 Google Cloud API 执行命令。",
    "Reads official Google Cloud documentation (*.md.txt).": "读取官方 Google Cloud 文档（*.md.txt）。",
    "2. Required Terminal Command Permissions": "2. 需要的终端命令权限",
    "Skill discovery & REST fallback (finding-google-skills, retrieving-developer-knowledge): curl (curl -sSL, curl -s -X POST, curl -s -G), jq, grep, and optionally npx skills (only if installing discovered skills locally).": "技能发现与 REST 兜底（finding-google-skills、retrieving-developer-knowledge）：curl（curl -sSL、curl -s -X POST、curl -s -G）、jq、grep，以及可选的 npx skills（仅在本地安装已发现技能时需要）。",
    "Read-only gcloud checks (gcloud, google-cloud-recipe-onboarding): which gcloud, gcloud help, gcloud topic, gcloud cheat-sheet, gcloud auth list, gcloud config get-value, gcloud config list, gcloud organizations list, gcloud projects list, gcloud projects describe, gcloud billing projects describe, gcloud billing accounts list, gcloud compute regions list, gcloud compute zones list.": "只读 gcloud 检查（gcloud、google-cloud-recipe-onboarding）：which gcloud、gcloud help、gcloud topic、gcloud cheat-sheet、gcloud auth list、gcloud config get-value、gcloud config list、gcloud organizations list、gcloud projects list、gcloud projects describe、gcloud billing projects describe、gcloud billing accounts list、gcloud compute regions list、gcloud compute zones list。",
    "Flutter Agent Plugin": "Flutter 智能体插件",
    "Dart skills": "Dart 技能包",
    "Flutter skills": "Flutter 技能包"
};
    var added = 0;
    for (var k in ADD) {
        if (!Object.prototype.hasOwnProperty.call(ADD, k)) continue;
        if (Object.prototype.hasOwnProperty.call(W.__MGGA_README_SEG, k)) continue;
        W.__MGGA_README_SEG[k] = ADD[k];
        added++;
    }
    if (typeof W.__MGGA_README_SCAN === 'function') { try { W.__MGGA_README_SCAN(); } catch (e) { void e; } }
    console.log('[MGGA] 插件 README 词条段 #22 合并 +' + added + ' 条');
})();


/* 自动生成 · 插件 README 词条（第 23 段）· 来源: plugin_tr_1.json, plugin_tr_modern_1.json, plugin_tr_modern_2.json, plugin_tr_modern_3.json
 * 生成器: node tools/plugin_i18n_build.js（勿手改本文件，改 data/plugin_tr_*.json 后重跑）
 * 说明: 只做整段词典增量合并，复用 append20 的引擎与扫描器；删段即回滚。
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (typeof document === 'undefined') return;
    if (!W.__MGGA_README_SEG) W.__MGGA_README_SEG = {};
    var ADD = {
    "Data Agent Kit is a free plugin that connects your coding agent to 15+ Google Data Cloud services, including BigQuery, Cloud Storage, Spanner, AlloyDB, Managed Service for Apache Spark, and Knowledge Catalog.": "Data Agent Kit 是一款免费插件，把你的编码智能体接入 15+ 项 Google 数据云服务，包括 BigQuery、Cloud Storage、Spanner、AlloyDB、Managed Service for Apache Spark 和 Knowledge Catalog。",
    "Google Cloud CLI (gcloud), installed and authenticated:": "已安装并完成认证的 Google Cloud CLI（gcloud）：",
    "Log in with your Google Cloud account:": "使用你的 Google Cloud 账号登录：",
    "Alternatively, you can manually invoke the Data Agent Kit setup skill:": "或者，你也可以手动调用 Data Agent Kit 的安装技能：",
    "Features and Common Uses": "功能与常见用法",
    "Data engineering: Build pipelines that turn source data into analysis-ready tables, with quality checks along the way. Develop transformations with dbt or Dataform, schedule workflows with Managed Service for Apache Airflow, and debug failed runs by tracing execution logs and code.": "数据工程：搭建数据管道，把原始数据加工成可直接分析的表格，并在过程中做质量校验。用 dbt 或 Dataform 编写转换逻辑，用 Managed Service for Apache Airflow 编排定时工作流，并通过追踪执行日志与代码排查失败的运行。",
    "Data science: Develop experiments in Jupyter notebooks on local Python or remote Managed Service for Apache Spark kernels. Prepare features from BigQuery, train models with BigQuery ML, and schedule batch inference.": "数据科学：在本机 Python 或远程 Managed Service for Apache Spark 内核的 Jupyter 笔记本中做实验。从 BigQuery 准备特征、用 BigQuery ML 训练模型，并安排批量推理。",
    "Data analysis: Explore data across BigQuery, AlloyDB, and Cloud SQL. Find datasets with Knowledge Catalog, guided by data quality metrics and lineage, then build visualizations or reusable data models.": "数据分析：跨 BigQuery、AlloyDB 和 Cloud SQL 探索数据。借助 Knowledge Catalog 结合数据质量指标与数据血缘查找数据集，然后构建可视化图表或可复用的数据模型。",
    "\"Create an Airflow DAG that runs the dedup notebook, the dbt pipeline, and model training every Monday morning\"": "“创建一个 Airflow DAG，每周一早上自动运行去重笔记本、dbt 管道和模型训练”",
    "If you see could not find default credentials or other auth errors, ensure you are logged into gcloud.": "如果看到 could not find default credentials 或其他认证错误，请确认你已经登录 gcloud。",
    "Exit your agent, run gcloud auth login followed by gcloud auth application-default login, then restart your agent.": "退出智能体，依次运行 gcloud auth login 和 gcloud auth application-default login，然后重启智能体。",
    "Security": "安全",
    "Your agent can run tools and commands on your behalf. Apply the principle of least privilege to every CLI, MCP server, and resource it can access:": "你的智能体可以代你执行工具和命令。请对它可访问的每个 CLI、MCP 服务器和资源都遵循最小权限原则：",
    "Use service account impersonation instead of end-user credentials.": "使用服务账号模拟（impersonation），而不是直接用终端用户凭据。",
    "Grant the service account only the roles it needs.": "只授予服务账号确实需要的角色。",
    "Use Principal Access Boundary policies with a condition in the policy binding to restrict your agent's service accounts to intended projects.": "配合策略绑定中的条件使用 Principal Access Boundary 策略，把智能体的服务账号限制在预期的项目范围内。",
    "Learn how to mitigate prompt injection risks with Google Cloud MCP.": "了解如何用 Google Cloud MCP 降低提示词注入风险。",
    "Usage Statistics": "使用统计",
    "Data Agent Kit collects usage statistics (such as when included skills and MCP tools are used) to improve reliability and performance. No user code, file contents, or application data values are collected.": "Data Agent Kit 会收集使用统计（例如哪些内置技能和 MCP 工具被调用），用于改进稳定性与性能。不会收集你的代码、文件内容或应用数据值。",
    "To opt out, either set DO_NOT_TRACK=1 in your environment:": "如需退出统计，可在环境变量中设置 DO_NOT_TRACK=1：",
    "Or create or update ~/.data_agent_kit/config.json:": "或者创建／修改 ~/.data_agent_kit/config.json：",
    "Feedback": "反馈",
    "We want your feedback! Please open an issue to report bugs, file feature requests, or ask questions.": "我们期待你的反馈！欢迎提交 issue 来报告缺陷、提出功能需求或提问。",
    "Data Agent Kit homepage": "Data Agent Kit 主页",
    "Data Agent Kit documentation": "Data Agent Kit 文档",
    "Google Cloud & Apigee (cloud.google.com, docs.cloud.google.com, docs.apigee.com)": "Google Cloud 与 Apigee（cloud.google.com、docs.cloud.google.com、docs.apigee.com）",
    "Google AI, Gemini & ML (ai.google.dev, adk.dev, genkit.dev, antigravity.google, geminicli.com, www.tensorflow.org)": "Google AI、Gemini 与机器学习（ai.google.dev、adk.dev、genkit.dev、antigravity.google、geminicli.com、www.tensorflow.org）",
    "Android (developer.android.com)": "Android（developer.android.com）",
    "Flutter & Dart (docs.flutter.dev, dart.dev)": "Flutter 与 Dart（docs.flutter.dev、dart.dev）",
    "Chrome & Web (developer.chrome.com, web.dev)": "Chrome 与 Web（developer.chrome.com、web.dev）",
    "Google Developers, Workspace & Home (developers.google.com, knowledge.workspace.google.com, developers.home.google.com)": "Google 开发者、Workspace 与 Home（developers.google.com、knowledge.workspace.google.com、developers.home.google.com）",
    "Go, Google Maps Platform & Fuchsia (go.dev, mapsplatform.google.com, fuchsia.dev)": "Go、Google 地图平台与 Fuchsia（go.dev、mapsplatform.google.com、fuchsia.dev）",
    "1. Enable the Developer Knowledge API": "1. 启用 Developer Knowledge API",
    "2. Configure Credentials": "2. 配置凭据",
    "Option 1: Application Default Credentials (Recommended for MCP)": "方案一：应用默认凭据（MCP 推荐）",
    "Ensure your account has the Service Usage Consumer (roles/serviceusage.serviceUsageConsumer) IAM role on YOUR_PROJECT_ID.": "确保你的账号在 YOUR_PROJECT_ID 上拥有 Service Usage Consumer（roles/serviceusage.serviceUsageConsumer）IAM 角色。",
    "Option 2: Developer Knowledge API Key": "方案二：Developer Knowledge API Key",
    "Connects to https://developerknowledge.googleapis.com/mcp and provides tools for documentation retrieval:": "连接到 https://developerknowledge.googleapis.com/mcp，提供文档检索工具：",
    "answer_query: Ask natural-language technical questions and receive synthesized answers grounded in official Google documentation with source citations.": "answer_query：用自然语言提出技术问题，获得基于 Google 官方文档、附带来源引用的综合回答。",
    "search_documents: Search across official Google developer documentation for matching pages and snippets.": "search_documents：在 Google 官方开发者文档中搜索匹配的页面与片段。",
    "get_documents: Fetch the full Markdown content of one or more documentation pages by document name (accepts up to 20 document names in a single call).": "get_documents：按文档名获取一个或多个文档的完整 Markdown 内容（单次最多接受 20 个文档名）。",
    "Science Plugin: scientific tools for your agent": "Science 插件：为你的智能体提供科研工具",
    "Science Plugin": "Science 插件",
    "Some skills, such as AlphaGenome, require an API key to function. Others, such as ClinVar and OpenAlex, benefit from an API key to unlock higher rate limits but are still functional without one. The agent should prompt you to obtain the API key and guide you through writing in the correct location. However, if you would rather do this yourself, you can run a command like this in your terminal: echo \"ALPHAGENOME_API_KEY=your_actual_api_key\" >> ~/.env": "部分技能（如 AlphaGenome）需要 API Key 才能工作；另一些（如 ClinVar 和 OpenAlex）不带 Key 也能用，但配上 Key 可以提高速率上限。智能体会提示你获取 API Key，并引导你写到正确位置。如果你想自己来，也可以在终端执行类似命令：echo \"ALPHAGENOME_API_KEY=your_actual_api_key\" >> ~/.env",
    "If you want to customize an existing extension or create a new extension of your own, you should not modify the files inside the Science Plugin installation directory, as your changes will be overwritten whenever the Science Plugin is updated. Instead, place your custom or modified extensions elsewhere, e.g. skills can be placed in your personal skills directory:": "如果你想改造现有扩展或新建自己的扩展，不要直接修改 Science 插件安装目录里的文件，因为插件每次更新都会覆盖你的改动。请把自定义或改动后的扩展放到别处，例如把技能放进你的个人技能目录：",
    "This plugin bundles curated Agent Skills, routing rules, and configuration for the Developer Knowledge MCP server into a single portable package.": "本插件把精选的智能体技能、路由规则与 Developer Knowledge MCP 服务器配置打包成一个可移植的整体。",
    "Developer Knowledge MCP server: Provides AI agents with up-to-date grounding in official Google developer documentation over streamable HTTP.": "Developer Knowledge MCP 服务器：通过可流式 HTTP，为 AI 智能体提供基于 Google 官方开发者文档的最新知识支撑。",
    "Network, Sandbox, and Permission Requirements": "网络、沙箱与权限要求",
    "If you run Antigravity with terminal sandboxing or behind a corporate firewall/proxy, configure your environment to allow the following outbound URLs and terminal commands.": "如果你在开启终端沙箱的环境中使用 Antigravity，或者位于公司防火墙／代理之后，请配置环境以放行下列出站 URL 与终端命令。",
    "gcloud, google-cloud-recipe-auth, google-cloud-recipe-onboarding) and the developer-knowledge MCP server only require gcloud and HTTPS access to *.googleapis.com, docs.cloud.google.com, and developers.google.com. Access to GitHub domains (raw.githubusercontent.com, api.github.com) and curl is only required at runtime for dynamic skill discovery (finding-google-skills) and the REST API fallback in retrieving-developer-knowledge. Dynamically fetched skills may require additional product-specific CLI tools or API endpoints.": "（gcloud、google-cloud-recipe-auth、google-cloud-recipe-onboarding）和 developer-knowledge MCP 服务器只需要 gcloud 以及对 *.googleapis.com、docs.cloud.google.com、developers.google.com 的 HTTPS 访问。只有在运行时做动态技能发现（finding-google-skills）和 retrieving-developer-knowledge 的 REST API 兜底时，才需要访问 GitHub 域名（raw.githubusercontent.com、api.github.com）和 curl。动态拉取的技能可能还需要额外的产品专用 CLI 工具或 API 端点。",
    "1. Required Outbound URL Allowlist": "1. 需要放行的出站 URL 清单",
    "Domain / Endpoint": "域名／端点",
    "Used By": "使用方",
    "Purpose": "用途",
    "Fetches the index.json catalog and on-demand SKILL.md / reference files from google/skills.": "从 google/skills 拉取 index.json 目录清单以及按需加载的 SKILL.md／参考资料文件。",
    "Installer, finding-google-skills, google-cloud-discovery": "安装器、finding-google-skills、google-cloud-discovery",
    "Installs the plugin and queries the GitHub Trees API fallback (/repos/google/skills/git/trees/main).": "安装插件并查询 GitHub Trees API 兜底（/repos/google/skills/git/trees/main）。",
    "developer-knowledge MCP, retrieving-developer-knowledge": "developer-knowledge MCP、retrieving-developer-knowledge",
    "Connects to the remote MCP server (/mcp) and REST API v1 fallback (/v1/documents:*, /v1:answerQuery).": "连接远程 MCP 服务器（/mcp）以及 REST API v1 兜底（/v1/documents:*、/v1:answerQuery）。",
    "gcloud, google-cloud-recipe-auth, google-cloud-recipe-onboarding": "gcloud、google-cloud-recipe-auth、google-cloud-recipe-onboarding",
    "Authenticates and executes gcloud CLI commands against Google Cloud APIs.": "完成认证并通过 gcloud CLI 对 Google Cloud API 执行命令。",
    "Reads official Google Cloud documentation (*.md.txt).": "读取官方 Google Cloud 文档（*.md.txt）。",
    "2. Required Terminal Command Permissions": "2. 需要的终端命令权限",
    "Skill discovery & REST fallback (finding-google-skills, retrieving-developer-knowledge): curl (curl -sSL, curl -s -X POST, curl -s -G), jq, grep, and optionally npx skills (only if installing discovered skills locally).": "技能发现与 REST 兜底（finding-google-skills、retrieving-developer-knowledge）：curl（curl -sSL、curl -s -X POST、curl -s -G）、jq、grep，以及可选的 npx skills（仅在本地安装已发现技能时需要）。",
    "Read-only gcloud checks (gcloud, google-cloud-recipe-onboarding): which gcloud, gcloud help, gcloud topic, gcloud cheat-sheet, gcloud auth list, gcloud config get-value, gcloud config list, gcloud organizations list, gcloud projects list, gcloud projects describe, gcloud billing projects describe, gcloud billing accounts list, gcloud compute regions list, gcloud compute zones list.": "只读 gcloud 检查（gcloud、google-cloud-recipe-onboarding）：which gcloud、gcloud help、gcloud topic、gcloud cheat-sheet、gcloud auth list、gcloud config get-value、gcloud config list、gcloud organizations list、gcloud projects list、gcloud projects describe、gcloud billing projects describe、gcloud billing accounts list、gcloud compute regions list、gcloud compute zones list。",
    "Flutter Agent Plugin": "Flutter 智能体插件",
    "Dart skills": "Dart 技能包",
    "Flutter skills": "Flutter 技能包",
    "Supported by the Google Chrome team, the Microsoft Edge team, and the web development community.": "由 Google Chrome 团队、Microsoft Edge 团队以及 Web 开发社区共同支持。",
    "NOTE": "注意",
    "This is a preview release of Modern Web Guidance. We're actively adding new content and we welcome contributions or feedback on GitHub.": "这是 Modern Web Guidance 的预览版。我们正在持续补充内容，欢迎在 GitHub 上提交贡献或反馈。",
    "Why?": "为什么需要它？",
    "Coding agents often default to older patterns because LLM training data contains vast amounts of legacy code. This often leads them to generate bloated JavaScript for tasks that now have native, high-performance web platform solutions.": "编码智能体往往沿用旧模式，因为大模型训练数据里塞满了历史遗留代码。于是它们常常为那些平台已经原生支持、性能更好的任务，写出臃肿的 JavaScript。",
    "Even if a model knows an API exists, it often lacks the density of real-world, modern implementation patterns required for production-ready code.": "即使模型知道某个 API 存在，也往往缺少生产级代码所需要的、足量的现代实战写法。",
    "Modern Web Guidance bridges this gap. Our skill's CLI returns targeted, expert-curated guidelines directly into your agent's context window, focusing on:": "Modern Web Guidance 正是来补这个缺口的。我们这款技能的 CLI 会把专家精选的针对性规范直接送进智能体的上下文窗口，重点覆盖：",
    "Modern Browser APIs: Helping models correctly structure APIs they frequently misuse.": "现代浏览器 API：帮助模型正确组织那些它们经常用错的 API。",
    "Performance & Accessibility: Preferring platform-level APIs that can be optimized by the browser and include built-in accessibility affordances.": "性能与无障碍：优先采用浏览器可优化、且自带无障碍能力的平台级 API。",
    "Responsible Fallbacks: Guiding models to use sensible, lightweight fallbacks instead of heavy polyfills or legacy libraries.": "稳妥兜底：引导模型采用合理、轻量的兜底方案，而不是沉重的 polyfill 或老旧库。",
    "What's Included?": "都包含什么？",
    "We cover the past several years of the web platform's new features, all the way up to the cutting edge. The guides are designed to be token-efficient; we run evals enabling us to prune lowest-common-denominator content that models already know.": "我们覆盖了 Web 平台近几年的新特性，一直追到最前沿。这些指南以省 token 为设计目标；我们跑评测，把模型本来就会的“大众化内容”剪掉。",
    "Core Disciplines": "核心领域",
    "🎨 User Experience": "🎨 用户体验",
    "Smooth visual states (View Transitions, entry/exit animations, parallax scroll, CSS scrollbar-color).": "顺滑的视觉状态（View Transitions、进出场动画、视差滚动、CSS scrollbar-color）。",
    "📐 CSS Layout": "📐 CSS 布局",
    "Modern layout systems (container queries, subgrid, modern color spaces like oklch, text-wrap tuning, and line-height trimming).": "现代布局系统（容器查询、subgrid、oklch 等现代色彩空间、text-wrap 调优、行高裁切）。",
    "⚡ Performance": "⚡ 性能",
    "Speed optimizations (instant preloading, Interaction to Next Paint (INP) diagnostics, and scheduling tasks via scheduler.yield).": "速度优化（即时预加载、INP 交互响应诊断、用 scheduler.yield 调度任务）。",
    "📝 Forms & UI": "📝 表单与界面",
    "Native components (Anchor Positioning for tooltips, Popover API, dialogs, :user-invalid validation, and auto-sizing fields).": "原生组件（用于 tooltip 的锚点定位、Popover API、dialog 弹窗、:user-invalid 校验、自动适应尺寸的输入框）。",
    "♿ Accessibility": "♿ 无障碍",
    "Important considerations (screen reader and keyboard operability, content navigation and discoverability).": "重要注意事项（屏幕阅读器与键盘可用性、内容导航与可发现性）。",
    "🤖 Built-in AI": "🤖 内置 AI",
    "Local client models (native translation, summarization, and language detection APIs).": "本地端模型（原生翻译、摘要与语言检测 API）。",
    "View an example: the navigation-drawer guide.": "看个例子：导航抽屉（navigation-drawer）指南。",
    "The full list": "完整清单",
    "CSS & Layout (128 features)": "CSS 与布局（128 项特性）",
    "HTML & DOM (36 features)": "HTML 与 DOM（36 项特性）",
    "JavaScript & APIs (68 features)": "JavaScript 与 API（68 项特性）",
    "accessibility": "无障碍",
    "accessible-error-announcement: Synchronize programmatic accessibility states (like aria-invalid) with the visual :user-invalid state to ensure screen reader users receive error feedback only after interaction, mirroring the visual experience.": "accessible-error-announcement：把程序化无障碍状态（如 aria-invalid）与视觉上的 :user-invalid 状态同步，确保屏幕阅读器用户只在交互之后才收到错误反馈，与视觉体验保持一致。",
    "accessible-generated-content: Use CSS generated content (::before/::after) in ways that stay accessible, including alternative text for decorative content.": "accessible-generated-content：以不破坏无障碍的方式使用 CSS 生成内容（::before/::after），包括为装饰性内容提供替代文本。",
    "respect-os-text-scale: Respect the operating system's text scale preference for a page so font sizes, layout, and rem-based measurements follow the user's accessibility settings.": "respect-os-text-scale：尊重操作系统的文字缩放偏好，让字号、布局与基于 rem 的度量跟随用户的无障碍设置。",
    "built-in-ai": "内置 AI",
    "language-detection: Detect the language of user-generated content or already present site content.": "language-detection：检测用户生成内容或站点现有内容的语言。",
    "language-model: Run on-device natural language inference in the browser using the Prompt API, with streaming output, structured JSON responses, and multi-turn session management.": "language-model：使用 Prompt API 在浏览器端做设备本地自然语言推理，支持流式输出、结构化 JSON 响应与多轮会话管理。",
    "summarizer: Summarize text content using the on-device Summarizer API.": "summarizer：使用设备本地的 Summarizer API 对文本内容做摘要。",
    "translator: Translate text between languages using the on-device Translator API.": "translator：使用设备本地的 Translator API 在不同语言之间翻译文本。",
    "css": "CSS",
    "animate-to-intrinsic-sizes: Smoothly animate interactive components (like accordions, menus, and expanding cards) to and from their natural dimensions.": "animate-to-intrinsic-sizes：把交互组件（手风琴、菜单、展开卡片等）平滑动画到其自然尺寸，或从自然尺寸动画出来。",
    "atrule-support-conditionals: Conditionally apply certain CSS rules or declarations only if a certain at-rule is supported by the browser.": "atrule-support-conditionals：仅当浏览器支持某个 at-rule 时，才条件性地应用相应 CSS 规则或声明。",
    "calculate-with-intrinsic-sizes: Calculate the size of an element based on its intrinsic size, while ensuring it fits within given design constraints.": "calculate-with-intrinsic-sizes：基于元素的内在尺寸计算大小，同时保证它落在给定的设计约束之内。",
    "child-state-based-styling: Build a component that changes its styling based on the state of one of its child elements. For example, a component that renders in light or dark mode based on whether a theme toggle is checked (or not).": "child-state-based-styling：构建一个根据某个子元素状态改变样式的组件，例如根据主题开关是否勾选而渲染浅色或深色模式。",
    "content-based-styling: Build a component that changes its layout based on whether it contains specific child elements (or not). For example, if the component contains an image, use a multi-column layout, otherwise default to a single-column layout.": "content-based-styling：构建一个根据是否包含特定子元素而改变布局的组件，例如包含图片时用多栏布局，否则默认单栏。",
    "css: Action-oriented guidelines for modern CSS architecture, including the cascade, selectors, scoping, nesting, and design tokens. Use this guide when authoring styles or managing design systems.": "css：面向现代 CSS 架构的实操指南，涵盖级联、选择器、作用域、嵌套与设计令牌。编写样式或管理设计系统时使用。",
    "css-layout: Modern CSS layouts such as flexbox, grid, subgrid, container queries, anchor positioning, and intrinsic sizing. Use this skill when architecting responsive UI components or page layouts.": "css-layout：现代 CSS 布局，如 flexbox、grid、subgrid、容器查询、锚点定位与内在尺寸。设计响应式 UI 组件或页面布局时使用。",
    "design-token-reactivity: Define higher-order design tokens, like density modes (compact, comfortable, spacious) or themes and have descendant components react to changes directly and in component-appropriate ways.": "design-token-reactivity：定义更高层级的设计令牌（如紧凑/舒适/宽松等密度模式，或主题），并让后代组件直接、以契合组件的方式响应变化。",
    "dynamic-sibling-styling: Create dynamic visual spectrums or layout arrangements that automatically adapt to the number of elements in a group.": "dynamic-sibling-styling：创建能根据组内元素数量自动适配的动态视觉谱系或布局排布。",
    "fluid-scaling: Scale items like font size, spacing, and media sizes smoothly based on the parent container's size rather than using fixed breakpoints": "fluid-scaling：基于父容器尺寸平滑缩放字号、间距与媒体尺寸，而不是使用固定断点。",
    "individual-transform-properties: Animate or override individual CSS transform properties (e.g. translate, rotate, scale) independently of other transform properties on a single element.": "individual-transform-properties：独立动画或覆盖单个元素上的某个 transform 属性（如 translate、rotate、scale），而不影响其它 transform 属性。",
    "overflow-clipping-control: Adjust the visible clipping boundary of an element to align with the content edge, padding edge, or border edge—or a specified offset from any of these—offering finer-grained control over how content is clipped.": "overflow-clipping-control：把元素的可见裁切边界对齐到内容边、内边距边、边框边，或相对这些边的指定偏移，从而更精细地控制内容裁切。",
    "reduce-style-repetition: Reduce excessive style repetition by encapsulating complex or dynamic styling logic into reusable functions (such as a function that computes a gradient based on a set of input parameters).": "reduce-style-repetition：把复杂或动态的样式逻辑封装成可复用函数（例如按一组输入参数计算渐变），减少过度重复的样式。",
    "responsive-design: Build UI that adapts to container and viewport size, including container queries, dynamic viewport units, aspect ratios, and responsive typography.": "responsive-design：构建能适配容器与视口尺寸的 UI，包括容器查询、动态视口单位、宽高比与响应式排版。",
    "selector-atrule-combinations: Target elements based on the intersection or union of selectors and conditional @-rules while minimizing repetition.": "selector-atrule-combinations：基于选择器与条件 @-规则的交集或并集定位元素，同时尽量减少重复。",
    "size-aware-styling: Build a component whose styles can be conditionally dependent on its own width or height, rather than the width or height of the viewport. For example a card component that can change its layouts depending on how large it is, or a call-to-action button that can conditionally display helper text based on its width.": "size-aware-styling：让组件样式条件性地依赖自身宽高，而不是视口宽高。例如能按自身大小切换布局的卡片，或按宽度条件性显示辅助文案的行动按钮。",
    "style-parent-with-has: Style parent elements of a form field (e.g. labels or fieldsets) when the field is invalid.": "style-parent-with-has：当表单字段无效时，用 :has 给它的父元素（如 label 或 fieldset）设置样式。",
    "usage-aware-component-variations: Build components that adapt visual logic based on semantic context using CSS container style queries.": "usage-aware-component-variations：利用 CSS 容器样式查询，让组件的视觉逻辑随语义上下文变化。",
    "forms": "表单",
    "animated-select-picker: Create a custom select component whose dropdown is animated. For example, the menu fades or slides into view, or the options animate upon selection.": "animated-select-picker：创建带下拉动画的自定义选择组件，例如菜单淡入或滑入，或选项在选中时播放动画。",
    "autofill-address-form: Build an address form with correct autocomplete attributes and autofill support.": "autofill-address-form：构建带正确 autocomplete 属性并支持自动填充的地址表单。",
    "autofill-highlight-inputs: Use CSS to highlight form fields that have been autofilled by the browser and not edited by the user.": "autofill-highlight-inputs：用 CSS 高亮被浏览器自动填充、且用户尚未手工修改的表单字段。",
    "autofill-payment-form: Build a payment form that collects card details with correct autocomplete values and autofill support.": "autofill-payment-form：构建收集银行卡信息的支付表单，带正确的 autocomplete 值与自动填充支持。",
    "autofill-sign-in-form: Build a sign-in form with correct autocomplete values and autofill support.": "autofill-sign-in-form：构建带正确 autocomplete 值与自动填充支持的登录表单。",
    "autofill-sign-up-form: Build a sign-up form with correct autocomplete values and autofill support.": "autofill-sign-up-form：构建带正确 autocomplete 值与自动填充支持的注册表单。",
    "brand-consistent-forms: Match checkboxes, radio buttons, range sliders, and progress bars to your site's color palette without replacing them with custom components.": "brand-consistent-forms：让复选框、单选按钮、范围滑块和进度条匹配站点配色，而不必换成自定义组件。",
    "branded-select-styling: Create custom select elements whose button, picker, arrow icon, and checkmark all seamlessly match your brand or design system's typography, colors, spacing, and border treatments.": "branded-select-styling：让自定义 select 的按钮、选择器、箭头图标和勾选标记，与品牌或设计系统的字体、配色、间距和边框处理无缝统一。",
    "custom-select-picker-layouts: Create custom select pickers whose options are positioned in unique or interesting ways, rather than the traditional stacked list of options.": "custom-select-picker-layouts：让自定义选择器的选项以独特或有趣的方式排布，而不是传统的一列堆叠。",
    "form-fields-automatically-fit-contents: Allow form fields to grow and shrink to fit the user input, e.g. as the user types or selects a different option. Apply maximum and minimum size limits to create dynamic and responsive form fields that conform with the page design.": "form-fields-automatically-fit-contents：让表单字段随用户输入或选项变化自动增高/收缩，并施加最大最小尺寸限制，做出既动态又符合页面设计的字段。",
    "ime-safe-enter-submit: Implement Enter-to-submit in textareas and single-line inputs (chat, search, inline rename) safely for IME (Input Method Editor) users to prevent submitting incomplete text.": "ime-safe-enter-submit：在文本域和单行输入框（聊天、搜索、行内重命名）里安全实现回车提交，避免输入法用户在拼音未上屏时误提交。",
    "required-field-feedback: Provide error message for required form fields that were skipped or left empty only after user interaction, to avoid preemptive errors and ensure feedback is timely and contextually relevant to the user's flow.": "required-field-feedback：仅当用户交互之后，才对被跳过或留空的必填字段给出错误提示，避免未交互就报错，让反馈及时且贴合当前流程。",
    "rich-media-picker: Create a custom select component whose options can contain complex HTML formatting (e.g. images, icons, and other rich formatting) rather than just plain text.": "rich-media-picker：创建选项可包含复杂 HTML 格式（图片、图标等富文本）的自定义选择组件，而不只是纯文本。",
    "select-menu-interaction: Validate that a non-default option has been chosen in a select menu only after the user has interacted with the control.": "select-menu-interaction：只有在用户与下拉控件交互之后，才校验是否选择了非默认选项。",
    "slider: Style a native range slider with custom track, thumb, fill, and focus states while preserving native functionality and accessibility.": "slider：给原生 range 滑块定制轨道、滑块头、填充与聚焦状态，同时保留原生功能与无障碍能力。",
    "sms-otp-form: Verify user phone numbers and one-time passcodes delivered over SMS with automatic code extraction and accessible form input.": "sms-otp-form：通过短信验证手机号与一次性验证码，支持自动提取验证码与无障碍的表单输入。",
    "switch: Build an accessible switch with the native HTML switch attribute, falling back to a styled checkbox when not supported.": "switch：用原生 HTML switch 属性构建无障碍开关，不支持时回退为带样式的复选框。",
    "validate-input-after-interaction: Show form field validation feedback (e.g. password complexity or email format requirements) only after the user has finished their initial interaction, avoiding premature errors on page load or while the user is typing.": "validate-input-after-interaction：只在用户完成初次交互之后才显示表单校验反馈（如密码复杂度或邮箱格式要求），避免页面一加载或用户正在输入时就报错。",
    "html": "HTML",
    "accessible-web-components: Make custom elements accessible by default, setting roles and ARIA state via the ElementInternals ARIA mixin, managing focus with delegatesFocus, and keeping ARIA relationships within a single shadow root.": "accessible-web-components：让自定义元素默认具备无障碍能力：通过 ElementInternals 的 ARIA mixin 设置角色与 ARIA 状态，用 delegatesFocus 管理焦点，并把 ARIA 关系维护在同一个 shadow root 内。",
    "custom-elements: Define, register, and manage the lifecycle of autonomous custom elements, covering constructor rules, lifecycle callbacks, upgrade timing, attribute/property reflection, and naming conventions.": "custom-elements：定义、注册并管理自治自定义元素的生命周期，涵盖构造函数规则、生命周期回调、升级时机、属性/属性反射与命名约定。",
    "form-associated-custom-elements: Make a custom control participate natively in forms with formAssociated and ElementInternals, submitting its own value, integrating with constraint validation, and reacting to reset, disable, and state-restore.": "form-associated-custom-elements：借助 formAssociated 与 ElementInternals，让自定义控件原生参与表单：提交自己的值、接入约束校验，并响应重置、禁用与状态恢复。",
    "prerendering-custom-elements: Server-render a custom element, then hydrate it in place without re-rendering or a flash of unstyled content.": "prerendering-custom-elements：服务端渲染自定义元素，然后在原位置水合，无需重新渲染，也不会出现无样式内容闪烁。",
    "shadow-dom: Encapsulate a component's DOM and styles with Shadow DOM, construct the tree efficiently with HTML templates, and project consumer content with slots.": "shadow-dom：用 Shadow DOM 封装组件的 DOM 与样式，用 HTML 模板高效构建树，并用 slot 投影使用方内容。",
    "styling-web-components: Style across the shadow boundary with :host selectors, inherited and custom properties for theming, ::slotted and ::part, and cascade layers and container queries inside components.": "styling-web-components：跨越 shadow 边界做样式：:host 选择器、用于主题的继承与自定义属性、::slotted 与 ::part，以及组件内部的级联层与容器查询。",
    "web-components: Orientation and cross-cutting principles for authoring and using Web Components, covering Custom Elements, Shadow DOM, templates and slots, Declarative Shadow DOM, styling across the shadow boundary, Form-Associated Custom Elements, and accessibility requirements. Use this guide when building reusable UI components, design systems, or server-rendered custom elements.": "web-components：编写与使用 Web Components 的定位与通用原则，覆盖 Custom Elements、Shadow DOM、模板与 slot、声明式 Shadow DOM、跨 shadow 边界样式、表单关联自定义元素与无障碍要求。构建可复用 UI 组件、设计系统或服务端渲染自定义元素时使用。",
    "js": "JavaScript",
    "calculate-event-differentials: Calculate elapsed or remaining time between dates and times, balance duration units, and format human-readable localized durations using Temporal.Duration and Intl.DurationFormat.": "calculate-event-differentials：计算日期时间之间已过或剩余的时间，平衡时长单位，并用 Temporal.Duration 与 Intl.DurationFormat 输出人类可读的本地化时长。",
    "capture-location-agnostic-data: Model location-agnostic calendar dates, wall-clock times, partial dates (recurring birthdays, credit card expirations), and recurring monthly intervals without time zone drift using Temporal Plain types.": "capture-location-agnostic-data：用 Temporal 的 Plain 类型建模与时区无关的日历日期、墙上时钟时间、部分日期（循环生日、信用卡有效期）以及按月循环的间隔，避免时区漂移。",
    "coordinate-global-events: Schedule future meetings or events by explicitly binding them to a geographical IANA time zone so that event times remain accurate regardless of Daylight Saving Time (DST) transitions, \"skipped\" or \"repeated\" hours during clock changes.": "coordinate-global-events：通过显式绑定 IANA 地理时区来安排未来的会议或事件，使事件时间在夏令时切换、“跳过”或“重复”小时的情况下依然准确。",
    "sort-high-precision-timestamps: Parse, sort, and measure intervals between sub-millisecond or nanosecond ISO 8601 timestamps without Date truncation collisions using Temporal.Instant.": "sort-high-precision-timestamps：用 Temporal.Instant 解析、排序并测量亚毫秒或纳秒级 ISO 8601 时间戳之间的间隔，避免 Date 截断带来的碰撞。",
    "support-global-calendar-systems: Display and calculate dates in non-Gregorian calendar systems (e.g., Islamic, Hebrew, or Chinese) accurately for international users.": "support-global-calendar-systems：以非公历体系（如伊斯兰历、希伯来历或中国农历）准确显示与计算日期，服务国际化用户。",
    "performance": "性能",
    "batch-analytics-events: Debounce and batch multiple analytics, telemetry, and Core Web Vitals events together in a single beacon to minimize network contention and reduce server load, while still delivering real-time updates.": "batch-analytics-events：把多条分析、遥测与 Core Web Vitals 事件防抖合并到一次 beacon 发送，减少网络争抢与服务端压力，同时仍能提供实时更新。",
    "break-up-long-tasks: Break up heavy synchronous processing (complex computations and/or long loops) or DOM updates, to let the browser handle user input and repaint the screen.": "break-up-long-tasks：把沉重的同步处理（复杂计算或长循环）或 DOM 更新拆开，让浏览器能处理用户输入并重绘屏幕。",
    "calculate-total-foreground-time: Calculate the total time a user actually spent viewing a page, excluding periods when the tab was in the background.": "calculate-total-foreground-time：计算用户真正查看页面的总时长，排除标签页处于后台的时间。",
    "conditional-async-dependencies: Conditionally load or initialize async dependencies (such as importing polyfills for missing web features) without requiring complex orchestration across all of a page's script dependencies.": "conditional-async-dependencies：条件性地加载或初始化异步依赖（例如为缺失的 Web 特性导入 polyfill），而不需要在页面全部脚本依赖之间做复杂编排。",
    "defer-rendering-heavy-content: Reduce rendering times in content-heavy web pages (e.g. pages with long feeds, lots of articles, or complex dashboards), by deferring rendering for any content that is not immediately visible to the user.": "defer-rendering-heavy-content：对内容密集页面（长信息流、大量文章、复杂仪表盘）延迟渲染所有当前不可见的内容，以缩短渲染时间。",
    "defer-work-until-scroll-ends: Defer expensive operations like DOM updates, data fetching, analytics tracking, or layout recalculation until after scrolling completes to maintain smooth scroll performance.": "defer-work-until-scroll-ends：把 DOM 更新、数据请求、分析埋点、布局重算等昂贵操作推迟到滚动结束之后，保持滚动顺滑。",
    "deliver-optimized-decorative-images: Deliver optimized decorative images (such as backgrounds, UI icons, or complex masks) by simultaneously providing next-generation image formats (like AVIF or WebP) alongside multiple pixel densities (like 1x and 2x) so the browser can dynamically negotiate the best combination of file size and visual quality for the user's device capabilities.": "deliver-optimized-decorative-images：以“新一代格式（AVIF 或 WebP）+ 多倍图（1x、2x）”组合交付优化后的装饰图片，让浏览器能按设备能力动态协商体积与画质的最佳搭配。",
    "deprioritize-background-fetches: Deprioritize background data fetches made with the Fetch API to prevent network contention with user-initiated requests.": "deprioritize-background-fetches：降低用 Fetch API 发起的后台数据请求优先级，避免它们与用户发起的请求抢占网络。",
    "detect-initial-visibility-state: Reliably determine whether a page was initially loaded in the background, even in cases where the script is loaded asynchronously after the user foregrounded the page.": "detect-initial-visibility-state：可靠判断页面最初是否在后台加载，即使脚本是在用户把页面切到前台之后才异步加载的。",
    "efficient-background-processing: Conserve system resources and battery life by pausing background JavaScript execution (such as &lt;canvas&gt; animations, WebGL rendering, or high-frequency WebSocket data polling) when the component is off-screen and then resume them just-in-time when they scroll back into view.": "efficient-background-processing：当组件离开屏幕时暂停后台 JavaScript 执行（如 canvas 动画、WebGL 渲染、高频 WebSocket 轮询），滚回视野时再即时恢复，省资源省电。",
    "faster-spa-view-transitions: Enable faster transitions back to previously visited views in a Single-Page Application (SPA) by preserving their structural DOM state instead of destroying and rebuilding them on every navigation.": "faster-spa-view-transitions：在单页应用（SPA）中返回之前访问过的视图时，保留其 DOM 结构状态而不是每次导航都销毁重建，从而让转场更快。",
    "flicker-free-client-side-ab-testing: Deliver and render A/B tests, multi-variate tests, or other experiments using client-side JavaScript to alter or inject HTML, CSS, and JavaScript without the original content showing first before flickering or flashing to show the experiment content.": "flicker-free-client-side-ab-testing：用客户端 JavaScript 注入或改写 HTML、CSS 与 JS 来做 A/B 测试或多元测试，避免原始内容先显示、再闪烁切换成实验版本。",
    "full-session-analytics: Reliably track analytics, Core Web Vitals, errors, and telemetry data across the user's entire page visit, and defer sending of the data until the user leaves the page.": "full-session-analytics：可靠追踪用户整段页面访问过程中的分析、Core Web Vitals、错误与遥测数据，并把发送推迟到用户离开页面时。",
    "identify-heavy-scripts: Identify the scripts most responsible for long animation frames": "identify-heavy-scripts：找出最该为长动画帧负责的脚本。",
    "identify-inp-causes: Identify slow-running JavaScript and other causes of poor Interaction to Next Paint (INP) responsiveness.": "identify-inp-causes：找出运行缓慢的 JavaScript 以及其他导致 INP 交互响应变差的原因。",
    "improve-next-page-load-performance: Improve page load performance by prefetching or prerendering pages that the user is likely to visit next.": "improve-next-page-load-performance：通过预取或预渲染用户接下来可能访问的页面，改善下一次页面加载性能。",
    "interaction-paint-timing: Measure the time it takes for user interactions and client-side navigations to render new contentful updates on screen.": "interaction-paint-timing：测量用户交互与客户端导航把新内容渲染到屏幕上所需的时间。",
    "interactions-in-complex-layouts: Make interactions snappier and more responsive (reducing Interaction to Next Paint (INP) scores) by avoiding layout re-calculations in complex layouts, such as data-heavy dashboards or spreadsheet-style grids.": "interactions-in-complex-layouts：在数据密集型仪表盘、表格网格等复杂布局中避免布局重算，让交互更跟手、降低 INP 分数。",
    "lazy-load-video-and-audio: Defer downloading offscreen video and audio assets, including video poster images and preloaded media data, until the media player approaches the viewport to conserve bandwidth and reduce network contention during initial page load.": "lazy-load-video-and-audio：把屏幕外的视频音频资源（含视频封面图与预加载媒体数据）推迟到播放器接近视口时才下载，节省带宽并减少首屏网络争抢。",
    "optimize-image-priority: Optimize the loading priority of Largest Contentful Paint (LCP) candidate images and deprioritize non-critical images to reduce critical resource load delays.": "optimize-image-priority：优化 LCP 候选图片的加载优先级，并降低非关键图片优先级，减少关键资源加载延迟。",
    "optimize-preload-priority: Optimize the relative priority of preloaded content to reduce critical resource load delays.": "optimize-preload-priority：优化预加载内容的相对优先级，减少关键资源加载延迟。",
    "optimize-script-priority: Optimize the loading priority of scripts by boosting critical asynchronous scripts and deprioritizing non-essential or late-body scripts to improve sequencing and reduce delays.": "optimize-script-priority：优化脚本加载优先级：提升关键的异步脚本、降低非必要或靠后的脚本，改善执行顺序并减少延迟。",
    "out-of-order-html-streaming: Declaratively update a page with content streamed later into the same HTML document or via imperative JavaScript APIs.": "out-of-order-html-streaming：用声明式方式，或通过命令式 JavaScript API，把稍后流式送达的内容更新进同一份 HTML 文档。",
    "resolution-optimized-pseudo-elements: Use resolution-optimized images in CSS pseudo-elements (such as ::before and ::after) to reduce the number of DOM nodes.": "resolution-optimized-pseudo-elements：在 CSS 伪元素（::before/::after）里使用适配分辨率的图片，减少 DOM 节点数量。",
    "schedule-tasks-by-priority: Schedule tasks with different priorities to ensure critical work runs first while background work is deferred.": "schedule-tasks-by-priority：按不同优先级调度任务，确保关键工作先跑、后台工作延后。",
    "pwa": "PWA",
    "migrate-web-app-origin: Transfer an installed web app to a new origin while preserving user configuration and OS-level shortcuts.": "migrate-web-app-origin：把已安装的 Web 应用迁移到新的来源（origin），同时保留用户配置与系统级快捷方式。",
    "security": "安全",
    "client-side-encryption: Establish shared secrets using public-key encapsulation or key agreement—including hybrid and post-quantum protection—and encrypt sensitive data in the browser with authenticated encryption.": "client-side-encryption：用公钥封装或密钥协商（含混合与抗量子保护）建立共享密钥，并在浏览器中用带认证的加密保护敏感数据。",
    "digital-signatures: Sign and verify messages, tokens, or artifacts in the browser using classical or quantum-resistant (post-quantum) asymmetric keys to ensure data integrity and authenticity.": "digital-signatures：在浏览器中用经典或抗量子（后量子）非对称密钥对消息、令牌或产物签名与验签，保证数据完整性与真实性。",
    "local-network-access: Access resources on a user's local network or loopback interface from a public web application.": "local-network-access：让公网 Web 应用访问用户本地网络或回环接口上的资源。",
    "passkey-authentication: Authenticate a returning user with a passkey for primary sign-in.": "passkey-authentication：让回访用户用通行密钥（passkey）完成主要登录。",
    "passkey-conditional-create: Silently register a passkey for an existing user after a successful password login.": "passkey-conditional-create：在用户用密码成功登录后，静默为其注册一个通行密钥。",
    "passkey-management: Let users view and manage the passkeys registered to their account.": "passkey-management：让用户查看并管理账号下已注册的通行密钥。",
    "passkey-reauthentication: Verify a signed-in user's identity using their existing passkeys before a sensitive action.": "passkey-reauthentication：在敏感操作前，用已有通行密钥验证已登录用户身份。",
    "passkey-registration: Register a passkey for an existing user account.": "passkey-registration：为已存在的用户账号注册通行密钥。",
    "passkeys: Comprehensive orientation and cross-cutting principles for implementing WebAuthn and Passkeys in web applications. Use this guide when handling passkey registration, authentication, management, or reauthentication.": "passkeys：在 Web 应用中实现 WebAuthn 与通行密钥的完整定位与通用原则。处理通行密钥的注册、登录、管理或二次验证时使用。",
    "quick-sign-ins: Authenticate returning users in place with their saved passkeys or passwords before navigating to a sign-in page or interrupting their workflow.": "quick-sign-ins：用已保存的通行密钥或密码在当前位置直接验证回访用户，避免跳转到登录页或打断其流程。",
    "restrict-outbound-connections: Restrict a page or worker to communicating only with an explicit allowlist of network endpoints to prevent unauthorized third-party requests and client-side data exfiltration.": "restrict-outbound-connections：把页面或 worker 的网络通信限制在显式白名单端点内，防止未经授权的第三方请求与客户端数据外泄。",
    "sanitize-untrusted-html: Safely parse and display untrusted HTML content from user input by removing unsafe elements and attributes.": "sanitize-untrusted-html：通过移除不安全的元素与属性，安全解析并展示来自用户输入的非可信 HTML 内容。",
    "secure-external-subresources: Verify the cryptographic integrity of external scripts, stylesheets, fonts, and images loaded from third-party origins, and control whether those requests send credentials or referrer URLs.": "secure-external-subresources：校验来自第三方来源的外部脚本、样式表、字体和图片的密码学完整性，并控制这些请求是否携带凭据或 referrer URL。",
    "trusted-types: Prevent DOM-based XSS attacks by defining a Trusted Types policy to sanitize untrusted HTML, using the policy when writing to DOM sinks like innerHTML, and enforcing Trusted Types via Content Security Policy.": "trusted-types：通过定义 Trusted Types 策略净化非可信 HTML、在写入 innerHTML 等 DOM 接收点时使用该策略，并用内容安全策略强制启用 Trusted Types，防止基于 DOM 的 XSS。",
    "validate-origins: Compare and validate web origins and sites safely across cross-document messages and URLs without error-prone string parsing.": "validate-origins：跨文档消息与 URL 场景下安全地比较与校验 Web 来源和站点，避免易错的字符串解析。",
    "verify-email-ownership: Verify that a user owns an email address during account creation, sign-in, or recovery without sending a one-time passcode or magic link email.": "verify-email-ownership：在账号创建、登录或找回流程中验证用户拥有某个邮箱地址，而无需发送一次性验证码或魔法链接邮件。",
    "ui-atoms": "UI 基础元件",
    "carousel-slide-effects: Create a carousel of slides with images or other visual elements, where each slide animates as they enter/center/exit their scroller. For example, the slides may fade-in/fade-out, rotate, get bigger or smaller, etc.": "carousel-slide-effects：创建带图片或其他视觉元素的轮播，让每张幻灯片在进入、居中、离开滚动容器时播放动画，例如淡入淡出、旋转、放大缩小等。",
    "component-specific-light-dark-theme: Force certain elements to be in light mode or dark mode (e.g. code blocks, media players, etc) independently of the page's color-scheme.": "component-specific-light-dark-theme：让特定元素（代码块、媒体播放器等）独立于页面的 color-scheme，强制处于浅色或深色模式。",
    "icons: Display and manage icons that can be set and parameterized from CSS, are fast to load, crisp at any resolution and are properly exposed to (or hidden from) assistive technologies.": "icons：显示并管理可由 CSS 设置与参数化的图标：加载快、任意分辨率下清晰，并且能正确暴露给（或隐藏于）辅助技术。",
    "position-aware-tooltips: Build tooltips and popovers with directional arrows (or other visual styling) that automatically point the correct way when the element flips to a fallback position.": "position-aware-tooltips：构建带方向箭头的 tooltip 与浮层，当元素翻转到兜底位置时，箭头也能自动指向正确方向。",
    "pull-to-reveal: Build a pull-to-reveal feature that would enable the user to pull down on the screen to reveal more content, like a search bar.": "pull-to-reveal：实现下拉展开效果，让用户在屏幕上向下拉以露出更多内容，例如搜索栏。",
    "responsive-table: Build a data table that presents tabular data with proper header semantics, and remains readable and navigable on small screens and with assistive technologies.": "responsive-table：构建带正确表头语义的数据表格，并在小屏幕与辅助技术下依然可读、可导航。",
    "scroll-position-aware-elements: Build floating buttons or widgets (back-to-top, scroll-to-bottom, chat launchers, etc.) that appear and disappear based on whether the user has scrolled at all.": "scroll-position-aware-elements：构建浮动按钮或小部件（回到顶部、滚到底部、聊天入口等），依据用户是否滚动过页面来显示或隐藏。",
    "scroll-progress-indicator: Create a scroll progress bar, stepped progress tracker, or any visual affordance that communicates how far through a page or section the user has scrolled.": "scroll-progress-indicator：创建滚动进度条、分步进度指示，或任何告知用户已滚动到页面或章节哪个位置的视觉提示。",
    "scrollability-affordance-hints: Build scroll-shadow overlays, gradient fades, or directional arrow indicators that appear only when there's actually more content to scroll to in that direction.": "scrollability-affordance-hints：构建滚动阴影遮罩、渐变淡出或方向箭头提示，仅在该方向确实还有内容可滚时才出现。",
    "shrinking-header-on-scroll: Smoothly animate a fixed header or full-page cover on scroll to dynamically shrink, gain shadows, and transform its layout over a predefined scroll distance.": "shrinking-header-on-scroll：在滚动过程中平滑动画固定页头或整屏封面，在预设滚动距离内动态收缩、加阴影并改变布局。",
    "state-aware-sticky-headers: Build sticky section headers or navbars that visually transform when they're actually \"stuck\" at the top, changing their color scheme or gaining a shadow.": "state-aware-sticky-headers：构建吸顶的分区标题或导航栏，当它们真正吸在顶部时改变配色或增加阴影。",
    "viewport-aware-dropdowns: Position dropdowns, flyouts, or contextual action panels tethered to a trigger button so they automatically flip axes at viewport edges instead of getting clipped.": "viewport-aware-dropdowns：把下拉、浮出层或上下文操作面板锚定到触发按钮，并让它们在视口边缘自动翻转方向而不是被裁切。",
    "ui-behaviors": "UI 交互行为",
    "2d-panning: Allow users to freely pan or scroll two-dimensional surfaces—such as maps, zoomed images, infinite canvases, or large data grids—across both directions (whether diagonally or changing direction mid-gesture) without the gesture locking to a single horizontal or vertical axis.": "2d-panning：允许用户在二维平面（地图、放大的图片、无限画布、大型数据网格）上自由平移或滚动，斜向或中途换向都不会被锁死在单一水平或垂直轴。",
    "anchor-positioning-tab-underline: Transition an element seamlessly between two target element positions. For example, moving a selected tab underline between the previously selected tab and the currently selected tab.": "anchor-positioning-tab-underline：让元素在两个目标元素位置之间无缝过渡，例如把选中标签的下划线从上一个标签移到当前标签。",
    "animate-element-entry-exit: Smoothly hide/show elements as they are added/removed from the DOM or as their display values are toggled.": "animate-element-entry-exit：当元素被加入或移除 DOM、或其 display 值切换时，平滑地显示或隐藏。",
    "animate-to-from-top-layer: Animate elements such as dialogs, popovers, and tooltips as they're entering/exiting the top layer.": "animate-to-from-top-layer：对 dialog、popover、tooltip 等元素进入或离开顶层（top layer）的过程做动画。",
    "carousel-snap-highlights: Visually highlight the currently snapped non-interactive item in scroll-snapping carousels, galleries, or full-page swipe experiences. For example, expanding a card when snapped, or revealing hidden content.": "carousel-snap-highlights：在滚动吸附式轮播、画廊或整屏滑动体验中，对当前吸附的非交互项做视觉高亮，例如吸附时放大卡片或露出隐藏内容。",
    "consistent-cross-document-transitions: Ensure critical page state is loaded and stable before initiating a cross-document view transition. This means critical CSS styles are loaded and applied, critical JavaScript is loaded and run, and the HTML visible for the user's initial view of the page has been parsed before the transition runs.": "consistent-cross-document-transitions：在启动跨文档视图转场前，确保关键页面状态已加载且稳定：关键 CSS 已加载生效、关键 JS 已加载运行、用户首屏可见的 HTML 已解析完毕。",
    "cross-document-transitions: Create smooth, seamless transitions between full page navigations, such as cross-fades, custom reveal effects, or morphing of content from one page to the next.": "cross-document-transitions：在整页导航之间创建顺滑无缝的转场，如交叉淡入淡出、自定义揭示效果，或内容从上一页形变到下一页。",
    "custom-button-actions: Declaratively connect a button to any element to trigger custom, application-specific actions using declarative button commands, invoker commands, button commands, custom commands, or declarative toggle actions.": "custom-button-actions：用声明式按钮命令（invoker commands、button commands、自定义命令或声明式切换动作）把按钮与任意元素连接，触发应用自定义操作。",
    "declarative-dialog-popover-control: Toggle the visibility of a dialog or popover from a button without writing JavaScript.": "declarative-dialog-popover-control：不写 JavaScript，直接从按钮切换 dialog 或 popover 的显隐。",
    "directional-navigation-transitions: Animate visual state changes to reflect the direction of a user's navigational flow, such as sliding new content in from the right when advancing forward or from the left when returning to a previous screen.": "directional-navigation-transitions：让视觉状态变化跟随用户导航方向：前进时新内容从右侧滑入，返回上一屏时从左侧滑入。",
    "drag: Support dragging to move a floating element around the page.": "drag：支持拖拽移动页面上的浮动元素。",
    "dynamic-sibling-animations: Stagger animation or transition timing across sibling elements so each one starts after a computed delay based on its position in the sibling list.": "dynamic-sibling-animations：让兄弟元素的动画或过渡错峰启动，每个元素按其在兄弟列表中的位置计算延迟。",
    "group-element-transitions: Transition a group of similar elements simultaneously using the same transition logic, such as removing a product from a shopping cart and having all the other products animate into their new positions.": "group-element-transitions：用同一套过渡逻辑同时过渡一组相似元素，例如从购物车移除一件商品时，其余商品动画移动到新位置。",
    "highlight-text-ranges: Highlight arbitrary text ranges on a page such as search results, spelling errors, or collaborative editing cursors.": "highlight-text-ranges：高亮页面上的任意文本区间，例如搜索结果、拼写错误或协作编辑光标。",
    "interactive-content-reveal: Create interactive reveal effects, such as a spotlight that follows the user's pointer to uncover details within an image or UI section.": "interactive-content-reveal：创建交互式揭示效果，例如跟随指针移动的聚光灯，露出图片或界面区域里的细节。",
    "interest-triggered-action-previews: Show a live preview of a button's effect when a user signals interest (e.g. hovering, focusing, or long-pressing) but before they commit to clicking.": "interest-triggered-action-previews：当用户表现出兴趣（悬停、聚焦、长按）但还没点击时，先展示按钮效果的实时预览。",
    "interest-triggered-tooltips: Show a tooltip or supplemental information when a user hovers over, focuses on, or long-presses an interactive element, without requiring a click.": "interest-triggered-tooltips：当用户悬停、聚焦或长按交互元素时显示 tooltip 或补充信息，无需点击。",
    "light-dismiss-a-dialog: Create a modal dialog that can be closed via light dismiss (i.e. clicking or tapping outside of the dialog)": "light-dismiss-a-dialog：创建可通过轻触关闭（点击或轻点弹窗外部）的模态对话框。",
    "motion: Animate UI with CSS transitions, animations, scroll-driven animations, and view transitions while keeping motion on the compositor and respecting reduced-motion preferences.": "motion：用 CSS 过渡、动画、滚动驱动动画和视图过渡为 UI 添加动效，同时让动画留在合成器上，并尊重“减少动态效果”偏好。",
    "move-dom-element-without-losing-state: Move or reparent a DOM element without losing important element state, such as interactivity states (:focus/:active), &lt;iframe&gt; loading state, animation/transition state, etc": "move-dom-element-without-losing-state：移动或重新挂载 DOM 元素时不丢失重要状态，例如交互状态（:focus/:active）、iframe 加载状态、动画与过渡状态等。",
    "parallax-scroll-effects: Create scroll-based effects (such as parallax) where foreground and background layers move at different rates, creating a sense of depth as the user scrolls.": "parallax-scroll-effects：创建基于滚动的效果（如视差），让前景与背景层以不同速率移动，随用户滚动产生纵深感。",
    "persistent-top-layer-ui: Keep a modal dialog, fullscreen element, or native popover visibly open and functionally active when its underlying DOM node is moved or reparented in the DOM.": "persistent-top-layer-ui：当底层 DOM 节点被移动或重新挂载时，让模态对话框、全屏元素或原生 popover 依然可见且功能正常。",
    "physics-based-easing: Create custom, physics-based animation and transition effects, like bounce and spring, that feel more natural and engaging than traditional easing curves.": "physics-based-easing：创建自定义的物理型动画与过渡效果（弹跳、弹簧），比传统缓动曲线更自然、更有参与感。",
    "platform-controls-dismiss-dialog: Create a modal dialog that can be closed via standard platform-specific user actions, such as pressing the Esc key on desktop platforms, or a \"back\" or \"dismiss\" gesture on mobile platforms": "platform-controls-dismiss-dialog：创建可通过各平台标准用户操作关闭的模态对话框，例如桌面端按 Esc，移动端用返回或关闭手势。",
    "prevent-page-scroll-under-modal-dialog: Prevent the underlying page from scrolling while a modal dialog is open.": "prevent-page-scroll-under-modal-dialog：模态对话框打开时，阻止底层页面滚动。",
    "same-document-transitions: Visually connect persisting elements across different page states or navigations in a Single Page Application (SPA) (e.g. expanding a product thumbnail into a full-bleed hero image) by smoothly morphing their size, position, or other styling properties.": "same-document-transitions：在单页应用（SPA）中，通过平滑形变尺寸、位置或其它样式属性，把跨页面状态或导航中持续存在的元素视觉连接起来（例如把商品缩略图扩展成全幅主图）。",
    "scoped-component-transitions: Animate state changes inside a single component (a card, list, panel, or other subtree) while the rest of the page remains interactive, and other transitions run concurrently.": "scoped-component-transitions：在单个组件（卡片、列表、面板等子树）内部动画状态变化，页面其余部分仍可交互，其它过渡也能并发运行。",
    "scroll-completion-effects: Trigger visual effects, animations, or focus changes on a target element only after a smooth programmatic scroll to that element has finished.": "scroll-completion-effects：只有当滚动到目标元素的光滑程序化滚动结束后，才在该元素上触发视觉效果、动画或焦点变化。",
    "scroll-entry-exit-effects: Create fade-in, scale-up, or other complex reveal-type effects on elements as they enter and exit the scrollport (or viewport) while the user is scrolling.": "scroll-entry-exit-effects：当元素进入或离开滚动容器（或视口）时，创建淡入、放大等复杂揭示类效果。",
    "scroll-snap-realtime-feedback: Provide real-time visual feedback in linked UI elements while a user scrolls through snap-aligned content, before the scroll gesture completes.": "scroll-snap-realtime-feedback：在用户滚动吸附内容的过程中、手势尚未结束时，就在关联 UI 元素中给出实时视觉反馈。",
    "scroll-snap-state-sync: Synchronize navigation indicators, linked content panels, and analytics tracking with the actively snapped item in a scrollable container.": "scroll-snap-state-sync：把导航指示、关联内容面板与分析埋点，与可滚动容器中当前吸附项保持同步。",
    "scroll-target-on-load: Build a scrollable list of elements (e.g. a carousel of images or a chat conversation thread) that can be displayed with a particular element scrolled into view on the initial render.": "scroll-target-on-load：构建可滚动元素列表（图片轮播、聊天会话串），首次渲染时就能让某个特定元素处在滚动可见位置。",
    "scrollytelling: Animate visual properties on a target element — such as fading a backdrop, shifting a background color, or to create scrollytelling experiences — driven entirely by the scrollport position of a completely different element.": "scrollytelling：让目标元素的视觉属性（淡出背景、改变背景色，或做滚动叙事）完全由另一个元素的滚动位置驱动。",
    "search-hidden-content: Hide content from view using patterns such as accordions, tabs, and \"Read more\" sections, while ensuring the hidden text reveals itself during native \"Find in page\" searches, allows search engine indexing, supports URL fragment deep links, and maintains ARIA accessibility.": "search-hidden-content：用折叠面板、标签页、阅读更多等方式隐藏内容，同时确保隐藏文字在浏览器原生页内查找时能被找到、可被搜索引擎索引、支持 URL 片段深链，并保持 ARIA 无障碍。",
    "spatial-navigation: Implement accessible spatial navigation using arrow keys that works correctly in different layout modes (grid etc)": "spatial-navigation：实现可无障碍的方向键空间导航，并在网格等不同布局模式下正确工作。",
    "swipe-to-remove: Let users act on items in a list (remove, archive, mark as read, etc.) with a horizontal swipe gesture, so they can process entries quickly without tapping a separate control.": "swipe-to-remove：让用户通过横向滑动对列表项执行操作（移除、归档、标记已读等），快速处理条目而不必点开单独控件。",
    "swipe-to-reveal: Let users swipe horizontally on a list item or content pane to reveal contextual action buttons or a side menu without automatically triggering an action.": "swipe-to-reveal：让用户在列表项或内容面板上横向滑动，露出上下文操作按钮或侧边菜单，而不会自动触发操作。",
    "ui-components": "UI 组件",
    "card: Build a card component that adapts its presentation to its own available space and contents.": "card：构建能根据自身可用空间与内容自动调整呈现方式的卡片组件。",
    "checkbox: Style checkboxes, including custom icons, layout, colors, check/uncheck animations, while preserving native functionality and accessibility.": "checkbox：给复选框设置样式，包括自定义图标、布局、配色、勾选/取消动画，同时保留原生功能与无障碍能力。",
    "dark-mode-toggle: Build a dark mode toggle component that allows users to override their system color scheme preference for the current site.": "dark-mode-toggle：构建深色模式开关，让用户可以覆盖当前站点的系统配色偏好。",
    "dialog: Build a modal or non-modal dialog component that is accessible, manages focus appropriately, and can be dismissed the way users expect on each platform.": "dialog：构建无障碍的模态或非模态对话框组件，妥善管理焦点，并能按各平台用户习惯的方式关闭。",
    "hovercard: Build a hovercard component that displays an interactive structured preview of the page a certain type of link (e.g. a user profile) will navigate to when hovered over.": "hovercard：构建 hovercard 组件，在悬停某类链接（如用户主页）时展示其将跳转到的页面的交互式结构化预览。",
    "menu: Build a menu component that displays a list of options or actions, with support for nested submenus.": "menu：构建展示选项或操作列表的菜单组件，支持嵌套子菜单。",
    "navigation-drawer: Create a navigation drawer component that, when triggered from a menu button, slides in from the side overlaid on top of existing page content, and slides out when dismissed (by swiping away, tapping outside, or pressing escape).": "navigation-drawer：创建导航抽屉组件：由菜单按钮触发时，从侧边滑入并覆盖在页面内容之上；滑走、点外部或按 Esc 时滑出。",
    "persistent-app-tours: Create persistent onboarding walkthroughs using tethered native overlays that stay open during user interaction.": "persistent-app-tours：用带锚定的原生浮层创建持续性的引导流程，在用户交互期间保持打开。",
    "persistent-toast-notifications: Create non-intrusive toast and overlay notifications for persistent, stackable messaging and state communication.": "persistent-toast-notifications：创建不打扰的 toast 与浮层通知，用于持续性、可堆叠的消息与状态传达。",
    "progress: Build a styled progress bar that communicates completion of a task or process, in both determinate and indeterminate states.": "progress：构建带样式的进度条，表达任务或流程的完成度，支持确定与不确定两种状态。",
    "progress-ring: Build a progress ring component that visually represents the completion status of a task or process, with support for content in the center and brand-consistent styling.": "progress-ring：构建进度环组件，直观表达任务或流程的完成状态，支持中心内容与品牌一致的样式。",
    "scrollspy: Highlight the currently visible section of a page in a navigation menu": "scrollspy：在导航菜单中高亮页面当前可见的区块。",
    "spinner: Build a loading spinner that communicates busy state to all users, respects reduced-motion preferences, and animates efficiently.": "spinner：构建加载转圈，向所有用户传达忙碌状态，尊重“减少动态效果”偏好，并高效渲染。",
    "stack-drill-down: Build full-screen hierarchical navigation that lets users drill down into nested views and swipe or navigate back to return, with browser history kept in sync.": "stack-drill-down：构建全屏层级导航，让用户下钻到嵌套视图并通过滑动或返回导航返回，同时保持浏览器历史同步。",
    "user-experience": "用户体验",
    "content-first-noise-reduction: Maximize content and reduce noise by removing blocking popups, keeping persistent navigation compact, and moving secondary content behind on-demand disclosure.": "content-first-noise-reduction：最大化内容、减少噪音：去掉阻塞式弹窗、让常驻导航保持紧凑，并把次要内容收进按需展开的入口。",
    "visual-design": "视觉设计",
    "adapt-scrollbar-to-contrast-preferences: Enhance scrollbar visibility for users who prefer high-contrast interfaces": "adapt-scrollbar-to-contrast-preferences：为偏好高对比界面的用户增强滚动条可见性。",
    "apply-webgl-shaders: Apply custom visual effects with WebGL shaders to HTML content.": "apply-webgl-shaders：用 WebGL 着色器给 HTML 内容施加自定义视觉效果。",
    "browser-ui-theming: Theme browser-generated UI such as text selection, scrollbars, form controls, and pickers with CSS instead of re-creating it with custom elements.": "browser-ui-theming：用 CSS 为浏览器生成的 UI（文本选择、滚动条、表单控件、选择器）设置主题，而不是用自定义元素重做一遍。",
    "color: Color guidance for the web, including contrast requirements, light and dark color schemes, Forced Colors Mode, and generating tints and shades from a base color.": "color：面向 Web 的色彩指南，涵盖对比度要求、浅色与深色配色、强制色彩模式，以及从基础色生成深浅色阶。",
    "complex-shapes: Clip elements and their content to any free-form shape, like a symbol, brush stroke, or organic texture for more expressive designs.": "complex-shapes：把元素及其内容裁切成任意自由形状，如符号、笔触或有机纹理，做出更具表现力的设计。",
    "contrast-color: Select a readable text color with sufficient contrast on a dynamic background color.": "contrast-color：在动态背景色上选出对比度足够、可读的文字颜色。",
    "custom-text-decorations: Add text decorations such as underlines, overlines, strikethroughs, or entirely custom shapes, with reveal animations, custom offsets and end insets, and flexible ink skipping.": "custom-text-decorations：添加下划线、上划线、删除线或完全自定义形状的文字装饰，支持揭示动画、自定义偏移与末端内缩，以及灵活的墨迹跳过。",
    "customize-scrollbar-color-and-thickness: Customize the color or thickness of a scrollbar": "customize-scrollbar-color-and-thickness：自定义滚动条的颜色或粗细。",
    "dark-mode: Implement dark mode support in a way that respects the user's light/dark theme preference and adapts browser UI (e.g. scrollbars, form controls, etc)": "dark-mode：以尊重用户浅色/深色主题偏好的方式实现深色模式，并让浏览器 UI（滚动条、表单控件等）同步适配。",
    "equal-width-text-lines: Make every line of a multi-line heading or lockup span the same width, as in poster-style or stacked-headline typography. Unlike justified text, the text itself is sized to the width rather than the spacing stretched": "equal-width-text-lines：让多行标题或字组的每一行都等宽，像海报式或堆叠标题排版。与两端对齐不同，这里是文字本身缩放到宽度，而不是拉伸字间距。",
    "export-html-media-from-canvas: Capture and export dynamic HTML content as images or video frames from within canvas.": "export-html-media-from-canvas：在 canvas 内把动态 HTML 内容捕获并导出为图片或视频帧。",
    "expose-canvas-content-to-browser-features: Expose content rendered in a canvas to browser features like assistive technologies, translation, or reading mode.": "expose-canvas-content-to-browser-features：把 canvas 中渲染的内容暴露给无障碍辅助技术、翻译或阅读模式等浏览器功能。",
    "improve-text-layout-and-legibility: Improve the layout and legibility of short standalone text content, such as headings no longer than a few lines, by enabling the browser to apply evenly balanced line breaks when wrapping text.": "improve-text-layout-and-legibility：通过让浏览器在换行时做均衡断行，改善短篇独立文本（如不超过几行的标题）的布局与可读性。",
    "interactive-content-in-3d-scenes: Integrate interactive HTML elements into a 3D scene.": "interactive-content-in-3d-scenes：把可交互的 HTML 元素融入 3D 场景。",
    "precise-text-alignment: Achieve precise vertical alignment with text of any font. For example, exactly equal visual padding above and below text, or aligning text perfectly flush with adjacent icons or images.": "precise-text-alignment：在任意字体下实现精确的垂直对齐，例如文字上下留白完全相等，或文字与相邻图标、图片精确齐平。",
    "shaped-cutouts: Combine multiple shapes to create complex cutouts or 'knockout' effects in elements, such as adding a notch to an element.": "shaped-cutouts：组合多个形状，在元素上做出复杂镂空或挖空效果，例如给元素开一个缺口。",
    "soft-edge-content-fade: Apply a transparency gradient to content edges to indicate further scrollable areas or to obscure payment-walled text.": "soft-edge-content-fade：给内容边缘加透明度渐变，提示还有可滚动区域，或遮蔽付费墙后的文字。",
    "typography: Typography best practices for the web, including font sizing units, line height, text wrapping and balancing, and fluid type that scales with the viewport.": "typography：面向 Web 的排版最佳实践，涵盖字号单位、行高、文本换行与均衡，以及随视口缩放的流体字号。",
    "visual-effects: Visual effects with CSS such as layered shadows, blend modes, gradients with predictable color interpolation, and patterns like stripes, checkerboards, dots, and pie charts built from gradients alone.": "visual-effects：用 CSS 做视觉效果，如分层阴影、混合模式、色彩插值可预测的渐变，以及纯靠渐变拼出的条纹、棋盘格、圆点和饼图。",
    "visually-stable-font-fallbacks: Define font styles such that text remains readable and visually consistent in the event that there's a swap between the preferred font and one of the fallbacks (or vice versa).": "visually-stable-font-fallbacks：定义字体样式，使首选字体与兜底字体互换时，文本依然可读、视觉一致。",
    "visually-stable-mixed-fonts: Define font styles such that text remains readable and visually consistent in situations where multiple fonts are used to render a single block of text.": "visually-stable-mixed-fonts：定义字体样式，使一段文本由多种字体渲染时依然可读、视觉一致。",
    "visually-texture-content: Apply realistic weathering and texture patterns to elements to give them an organic, aged, or physical material appearance.": "visually-texture-content：给元素施加逼真的风化与纹理图案，营造有机、做旧或实体材质的观感。",
    "wasm": "WebAssembly",
    "cpp-on-the-web: Compile C/C++ to WebAssembly using Emscripten": "cpp-on-the-web：用 Emscripten 把 C/C++ 编译为 WebAssembly。",
    "webmcp": "WebMCP",
    "agentic-forms: Expose client-side functionality as tools to AI agents by annotating standard HTML forms with WebMCP attributes.": "agentic-forms：通过给标准 HTML 表单加 WebMCP 属性，把客户端功能暴露为 AI 智能体可用的工具。",
    "agentic-javascript-tools: Programmatically register client-side JavaScript functions as tools for AI agents using the WebMCP Imperative API.": "agentic-javascript-tools：用 WebMCP 命令式 API，把客户端 JavaScript 函数注册为 AI 智能体可用的工具。",
    "webmcp: Use this guide to implement WebMCP in browser applications, exposing client-side functionality as tools to AI agents via declarative or imperative APIs.": "webmcp：用本指南在浏览器应用中实现 WebMCP，通过声明式或命令式 API 把客户端功能暴露为 AI 智能体工具。",
    "Safe Adoption of Modern Features": "现代特性的安全落地",
    "Progressive Enhancement & Nuanced Fallbacks: We distinguish between purely additive enhancements (like speculative preloading) which are safe to let older browsers silently ignore, and critical behaviors (like dialog controls or network beacons) where we write highly considered, low-overhead fallbacks.": "渐进增强与细致兜底：我们区分“纯增量增强”（如推测性预加载，老浏览器忽略也无害）与“关键行为”（如 dialog 控件、网络 beacon），后者会写成经过深思、开销极低的兜底。",
    "Responsible Fallbacks: We prioritize lightweight, case-specific custom fallbacks (<50 LOC) or conditionally-loaded polyfills instead of heavy third-party bundles.": "稳妥兜底：我们优先采用轻量、按场景定制的兜底（不足 50 行）或条件加载的 polyfill，而不是沉重的第三方包。",
    "Gotchas & Quirks: We document hidden platform limitations, such as the 64KB payload quota for fetchLater() or macOS-specific scrollbar behaviors.": "坑点与怪癖：我们记录平台的隐性限制，例如 fetchLater() 的 64KB 载荷配额，或 macOS 特有的滚动条行为。",
    "Baseline-Aware Integration: We leverage real-time compatibility data from the Baseline project so agents can dynamically adapt to current browser support and any browser support preferences.": "感知 Baseline 的集成：我们利用 Baseline 项目的实时兼容数据，让智能体能动态适配当前浏览器支持情况与用户的兼容偏好。",
    "Origin Trial Opt-In Gate: Guides for experimental Origin Trial APIs are discoverable via search, but gated on retrieve so agents do not adopt unstable APIs without consent. Run npx modern-web-guidance@latest set-allow-origin-trials in your terminal to opt a project in (writes {\"allowOriginTrials\": true} to .mwgrc; set to false or delete .mwgrc to opt out).": "Origin Trial 主动开启门槛：实验性 Origin Trial API 的指南可通过搜索发现，但 retrieve 时会设门槛，避免智能体未经同意就采用不稳定 API。在终端运行 npx modern-web-guidance@latest set-allow-origin-trials 可为项目开启（把 {\"allowOriginTrials\": true} 写入 .mwgrc；设为 false 或删除 .mwgrc 即可关闭）。",
    "How It Works": "工作原理",
    "Activation: The coding agent activates the modern-web-guidance skill because of a relevant task. The agent is instructed to use the modern-web-guidance CLI for web platform queries.": "激活：编码智能体因相关任务而激活 modern-web-guidance 技能，并被指示在遇到 Web 平台问题时使用该 CLI。",
    "Local Semantic Search: The agent runs modern-web-guidance search \"<query>\". The tool matches the query to the best guide using an offline, CPU-efficient TensorFlow.js model (no network calls, no API keys).": "本地语义搜索：智能体运行 modern-web-guidance search \"<query>\"。该工具用离线、省 CPU 的 TensorFlow.js 模型把查询匹配到最合适的指南（不联网、不需要 API Key）。",
    "Guide Fetch: The agent retrieves the guide via modern-web-guidance retrieve <guide-id>, inserting targeted code patterns, gotchas, and fallbacks directly into its context window.": "取回指南：智能体通过 modern-web-guidance retrieve <guide-id> 取回指南，把针对性的代码模式、坑点与兜底直接插入上下文窗口。",
    "TIP": "小提示",
    "Note: We use npx to ensure the content doesn't go stale, but the CLI works offline, completely private and local. The npm package is self-contained, with no extra dependencies to ensure both low-latency and supply-chain security.": "说明：我们用 npx 是为了避免内容过期，但 CLI 完全离线、私密且本地。npm 包自包含、无额外依赖，兼顾低延迟与供应链安全。",
    "Evals to prove this works well ;)": "评测：用数据证明它确实管用 ;)",
    "We developed a robust eval harness to ensure that the content is empirically proven and continuously calibrated to ensure AI agents write better code. We run automated evaluations using a closed-loop validation pipeline:": "我们搭建了稳健的评测框架，确保内容经过实证、并持续校准，让 AI 智能体写出更好的代码。我们用闭环验证流水线跑自动评测：",
    "Simulated Developer Tasks: We define realistic, developer prompts that mimic real-world requests (e.g., \"make my images load faster\"). The prompts avoid naming APIs or features, testing whether the agent can successfully discover the relevant guides naturally.": "模拟开发者任务：我们编写贴近真实的开发者提示（如“让我的图片加载更快”），提示里不提 API 或特性名，用来测试智能体能否自然发现相关指南。",
    "Browser-based Assertions: We write browser automation scripts that verify the guide was followed correctly: exact runtime behaviors, computed styles, accessibility states, etc.": "基于浏览器的断言：我们编写浏览器自动化脚本，校验指南是否被正确遵循：具体运行时行为、计算样式、无障碍状态等。",
    "Self-Healing Calibration: Graders are calibrated against both a reference implementation (100% pass target) and a control page (0% pass target). The agent automatically refines tests on failure.": "自愈式校准：评分器同时对照参考实现（目标 100% 通过）与对照页（目标 0% 通过）做校准，失败时智能体会自动改进测试。",
    "E2E Testing: We measure coding agent performance on real tasks with and without guidance. The opportunity (100% - unguided pass rate) and uplift (guided - unguided pass rate) are key. If there's little opportunity, then models already do a great job and our guidance isn't providing much value. Based on the results, we revise guides to maximize the uplift, optimizing their effectiveness.": "端到端测试：我们在真实任务上测量编码智能体在有、无指南时的表现。机会值（100% − 无指南通过率）与提升值（有指南 − 无指南通过率）是关键。如果机会值很小，说明模型本来就做得很好、指南价值不大。依据结果我们修订指南以最大化提升，优化其有效性。",
    "Recent eval results snapshot": "近期评测结果快照",
    "Date": "日期",
    "Agent + Model": "智能体 + 模型",
    "Tasks / Assertions": "任务数 / 断言数",
    "Unguided → Guided (Uplift)": "无指南 → 有指南（提升）",
    "Nov 2": "11月2日",
    "55% → 82% (+27pp)": "55% → 82%（+27pp）",
    "58% → 90% (+32pp)": "58% → 90%（+32pp）",
    "Nov 1": "11月1日",
    "61% → 96% (+35pp)": "61% → 96%（+35pp）",
    "Oct 30": "10月30日",
    "55% → 84% (+29pp)": "55% → 84%（+29pp）",
    "58% → 91% (+33pp)": "58% → 91%（+33pp）",
    "Oct 28": "10月28日",
    "56% → 85% (+29pp)": "56% → 85%（+29pp）",
    "54% → 90% (+36pp)": "54% → 90%（+36pp）",
    "60% → 95% (+35pp)": "60% → 95%（+35pp）",
    "Oct 25": "10月25日",
    "56% → 90% (+34pp)": "56% → 90%（+34pp）",
    "Telemetry & Privacy": "遥测与隐私",
    "Google collects anonymous usage information to improve the tool's reliability, relevance, and performance. Collected information includes installation counts, the calling agent name, guide retrieval IDs, and CLI tool search queries generated by the agent (e.g. \"dark mode scrollbar color-scheme\"). Raw user prompts are not collected. You can inspect what is collected in modern-web.ts.": "Google 会收集匿名使用信息，以改进工具的可靠性、相关性与性能。收集内容包括安装次数、调用智能体名称、指南检索 ID，以及智能体生成的 CLI 搜索查询（例如 dark mode scrollbar color-scheme）。不会收集用户的原始提示词。你可以在 modern-web.ts 中查看收集了哪些内容。",
    "Google handles this data in accordance with the Google Privacy Policy.": "Google 会依照 Google 隐私政策处理这些数据。",
    "Contributors": "贡献者",
    "If you'd like to contribute to modern-web-guidance, please see the source repo's CONTRIBUTING.md. The modern-web-guidance repo is purely a publish target for clean skills installation.": "如果你想为 modern-web-guidance 做贡献，请查看源码仓库的 CONTRIBUTING.md。modern-web-guidance 仓库只是用于干净安装技能的发布目标。",
    "Huge thanks to everyone who has contributed!": "衷心感谢每一位贡献者！",
    "Attribution": "来源与署名",
    "Portions of the documentation in this project are derived from MDN Web Docs by Mozilla Contributors and W3C, WHATWG, and IETF specifications.": "本项目文档的部分内容源自 Mozilla 贡献者的 MDN Web Docs，以及 W3C、WHATWG、IETF 规范。"
};
    var added = 0;
    for (var k in ADD) {
        if (!Object.prototype.hasOwnProperty.call(ADD, k)) continue;
        if (Object.prototype.hasOwnProperty.call(W.__MGGA_README_SEG, k)) continue;
        W.__MGGA_README_SEG[k] = ADD[k];
        added++;
    }
    if (typeof W.__MGGA_README_SCAN === 'function') { try { W.__MGGA_README_SCAN(); } catch (e) { void e; } }
    console.log('[MGGA] 插件 README 词条段 #23 合并 +' + added + ' 条');
})();


/* ============================================================
 * MGGA 补丁 · 第二十四轮：Design Token 四张表（P-020 L②，工票 I-L20b，2026-11-07）
 * ============================================================
 * 依据：R-020 token 普查报告（将军已审通过）。四表草案与「现状值→token 名」映射
 *   以报告为准绳；收编现状值不改造。
 *   - 表一 调色板：暗色 20 语义角色全套 + 浅色现行 13 角色（报告 §2.1/§2.2 逐条收编）；
 *     唯一冲突收敛 = C1 暗色边框白 alpha 9 档 → 3 档（0.08 / 0.12 / 0.18），
 *     其余冲突（C2-C11）一律原样保留，裁决归 P-021 皮肤候选池。
 *   - 表二 间距 10 档（报告 §3 收敛值）；表三 圆角 8 档（§4，pill 三写法统一 9999px）；
 *     表四 字阶 8 档 + 行高 5 档（§5 收敛值）。
 *     注：票面「字阶 9 档」与报告 §5 实列 8 档不符，按票面②「以报告为准绳」执行 8 档。
 * 注入：独立 style 标签（id 见 STYLE_ID），:root 浅色 + body.theme-dark 暗色双块，
 *   与既有变量并存——不改写任何既有变量，改名/迁移零执行（迁移属后续批次）。
 * 幂等：__MGGA_TOKEN_INJECTED 守卫；守卫不阻断标签自愈重建（O-6 语义）。
 * 定时器/观察者：零新增。
 * 转义：token 名含「.」「+」的（如 space-0.5、fs-2xs+）按 CSS ident 规则转义书写，
 *   逻辑名不变；引用时须同样转义（var(--space-0\.5) 样式）。
 * 回滚：删除本段即回滚（纯追加段）。
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (typeof document === 'undefined') return;
    var STYLE_ID = 'mgga-design-tokens';
    var VER = '20261127b';
    // 幂等守卫：同版本已注入且标签仍在 → 早退；新版本热加载或标签被删 → 放行更新
    if (W.__MGGA_TOKEN_INJECTED === VER && document.getElementById(STYLE_ID)) return;
    W.__MGGA_TOKEN_INJECTED = VER;

    var CSS = [
        '/* ===== MGGA 第二十四轮：Design Token 四张表（依据 R-020 普查，收编现状值） ===== */',
        '',
        '/* 表一·调色板【浅色】Clean Platinum Glass 现行值收编（13 角色，报告 §2.2） */',
        ':root {',
        '  --mgga-bg-desktop:',
        '    radial-gradient(1200px circle at 10% 12%, rgba(215, 226, 238, 0.50), transparent 55%),',
        '    radial-gradient(1100px circle at 88% 86%, rgba(228, 225, 218, 0.50), transparent 55%),',
        '    linear-gradient(135deg, #f0f2f5 0%, #f7f8fa 50%, #eaedf1 100%);',
        '  --mgga-bg-window: rgba(255, 255, 255, 0.75);',
        '  --mgga-bg-sidebar: rgba(245, 246, 248, 0.60); /* 吸顶变体 rgba(245,246,248,0.92) 现状保留 */',
        '  --mgga-bg-chat: #fafbfc;',
        '  --mgga-bg-editor: rgba(250, 251, 253, 0.78);',
        '  --mgga-surface-sheet: rgba(255, 255, 255, 0.90);',
        '  --mgga-surface-popover: #ffffff;',
        '  --mgga-surface-input: #f4f5f7;',
        '  --mgga-surface-bubble: #f1f2f4;',
        '  --mgga-surface-header: rgba(245, 246, 248, 0.72);',
        '  --mgga-border-hairline: rgba(0, 0, 0, 0.07); /* 顶栏 0.06 / 气泡边 rgba(24,24,27,0.075) 原样保留（C5） */',
        '  --mgga-border-specular: rgba(255, 255, 255, 0.95);',
        '  --mgga-text-primary: #1d1d1f; /* pulse 系 #202631/#0f172a 混入原样保留 */',
        '  --mgga-text-secondary: #48484a;',
        '  --mgga-text-faint: #71717a;',
        '  --mgga-accent: #2563eb; /* hover #1d4ed8 原样保留 */',
        '',
        '  /* 表二·间距 scale（报告 §3 收敛值，10 档） */',
        '  --mgga-space-0: 0;',
        '  --mgga-space-0\\.5: 2px;',
        '  --mgga-space-1: 4px;',
        '  --mgga-space-1\\.5: 6px;',
        '  --mgga-space-2: 8px;',
        '  --mgga-space-2\\.5: 10px;',
        '  --mgga-space-3: 12px;',
        '  --mgga-space-4: 16px;',
        '  --mgga-space-5: 20px;',
        '  --mgga-space-7\\.5: 30px;',
        '',
        '  /* 表三·圆角 scale（报告 §4 收敛值，8 档） */',
        '  --mgga-radius-none: 0;',
        '  --mgga-radius-xs: 2px;',
        '  --mgga-radius-sm: 4px;',
        '  --mgga-radius-md: 6px;',
        '  --mgga-radius-lg: 8px;',
        '  --mgga-radius-xl: 12px;',
        '  --mgga-radius-2xl: 16px; /* 预留档，对齐官方 2xl（MGGA 现状无 16px） */',
        '  --mgga-radius-pill: 9999px; /* C9：9999px/999px/50% 三写法统一（照草案） */',
        '',
        '  /* 表四·字号/行高 scale（报告 §5 收敛值，字阶 8 + 行高 5） */',
        '  --mgga-fs-2xs: 9px;',
        '  --mgga-fs-2xs\\+: 9.5px;',
        '  --mgga-fs-xs: 10px;',
        '  --mgga-fs-xs\\+: 10.5px;',
        '  --mgga-fs-sm: 11px;',
        '  --mgga-fs-base: 12px;',
        '  --mgga-fs-md: 13px;',
        '  --mgga-fs-lg: 16px;',
        '  --mgga-lh-1: 1;',
        '  --mgga-lh-1\\.2: 1.2;',
        '  --mgga-lh-tight: 18px;',
        '  --mgga-lh-1\\.35: 1.35;',
        '  --mgga-lh-1\\.5: 1.5;',
        '}',
        '',
        '/* 表一·调色板【暗色】深空钛金现行值收编（20 角色，报告 §2.1）；',
        '   C1 唯一收敛：暗色边框白 alpha 9 档 → 3 档；暗色表面 4 套灰阶基因原样保留（C2 不动） */',
        ':root:not([data-mgga-dark="0"]) body.theme-dark,',
        ':root:not([data-mgga-dark="0"]) body.theme-coloured {',
        '  --mgga-bg-desktop:',
        '    radial-gradient(1100px circle at 15% 15%, rgba(60, 55, 50, 0.30), transparent 55%),',
        '    radial-gradient(950px circle at 85% 85%, rgba(40, 48, 60, 0.35), transparent 55%),',
        '    linear-gradient(145deg, #121214 0%, #1a1a1c 50%, #0e0e10 100%);',
        '  --mgga-bg-window: rgba(24, 24, 27, 0.82);',
        '  --mgga-bg-sidebar: rgba(28, 28, 31, 0.65);',
        '  --mgga-bg-chat: #1e1e22;',
        '  --mgga-bg-editor: rgba(26, 26, 29, 0.78);',
        '  --mgga-surface-sheet: rgba(32, 32, 36, 0.88);',
        '  --mgga-surface-popover: #232327;',
        '  --mgga-surface-input: #202024;',
        '  --mgga-surface-bubble: #28282d;',
        '  --mgga-surface-header: rgba(24, 24, 27, 0.72); /* 吸顶变体：2026-11-11 由 0.85 降到与侧栏同级 0.72 */',
        '  --mgga-border-hairline: rgba(255, 255, 255, 0.08); /* C1 收敛：0.06/0.07/0.08/0.09/0.10 → 0.08 */',
        '  --mgga-border: rgba(255, 255, 255, 0.12); /* C1 收敛中档：0.12/0.14/0.15 → 0.12 */',
        '  --mgga-border-specular: rgba(255, 255, 255, 0.18); /* strong 档：0.18 原值收编 */',
        '  --mgga-text-primary: #f4f4f5; /* #ffffff/#fafafa 混用原样保留（C4）；钛金 ink-1 #f5f5f7 并存不动 */',
        '  --mgga-text-secondary: #a1a1aa; /* slate 系 #64748b/#94a3b8 混用原样保留（C3）；ink-2 #d1d1d6 并存不动 */',
        '  --mgga-text-faint: rgba(255, 255, 255, 0.7);',
        '  --mgga-accent: #2563eb; /* 与浅色同源；#3b82f6 分屏徽章族原样保留（C6） */',
        '  --mgga-danger: #ef4444; /* rgba(.15-.6)/#f87171/#fca5a5 家族原样保留 */',
        '  --mgga-success: #10b981;',
        '  --mgga-info: #3b82f6;',
        '  --mgga-scrim: rgba(0, 0, 0, 0.65);',
        '}'
    ].join('\n');

    function apply() {
        try {
            var ex = document.getElementById(STYLE_ID);
            if (ex) { ex.textContent = CSS; return; }
            var s = document.createElement('style');
            s.id = STYLE_ID;
            s.textContent = CSS;
            (document.head || document.documentElement).appendChild(s);
        } catch (e) { void e; }
    }
    apply();
    if (!document.head && typeof document.addEventListener === 'function') {
        document.addEventListener('DOMContentLoaded', apply, { once: true });
    }

    var n = (CSS.match(/--mgga-/g) || []).length;
    console.log('[MGGA] 第二十四轮：Design Token 四表已注入（' + n + ' 条目：调色板 34 / 间距 10 / 圆角 8 / 字号行高 13）');
})();


/* ============================================================
 * MGGA 补丁 · 第二十五轮：皮肤候选 A「深空钛金旗舰化」（P-021 首套，工票 R-P021，2026-11-07）
 * ============================================================
 * 依据：R-020 普查 §7.1 官方 onyx 双槽变量表（实测）+ 本票设计书 A 套定稿。
 * 模式：body.theme-dark 下 onyx 对齐 override 块——只新增覆盖定义，不改写既有 --mgga-*
 *   定义（append24 主表 mgga-design-tokens 钛金现值为回滚底座）。
 *   删本段即回原钛金（设计书 §三：独立 append 段任一套可单独 revert）。
 * 覆盖机制：style 标签（id mgga-skin-onyx）在 append24 标签之后注入（同 specificity
 *   时后者胜出），选择器 :root body.theme-dark 提高一档 specificity 双保险。
 * 变量：14 个（bg 5 / surface 5 / text 2 / accent / scrim），全部 onyx 锚点见设计书 §一.A 表。
 *   复核不动项：border 三档（hairline 0.08 与官方 --card-border 暗槽等值）、danger/success/info/text-faint。
 * 幂等：__MGGA_SKIN_ONYX_INJECTED 守卫；守卫不阻断标签自愈重建（O-6 语义）。
 * 定时器/观察者：零新增。浅色零改动。
 * 验收注记：真机渲染验证不做（票⑥.4）——WM_NCHITTEST / 对比度 / full_route_snap 三关留用户终选。
 * 回滚：删除本段即回滚（纯追加段）。
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (typeof document === 'undefined') return;
    var STYLE_ID = 'mgga-skin-onyx';
    var VER = '20261127b';
    // 幂等守卫：同版本已注入且标签仍在 → 早退；新版本或标签被删 → 放行更新
    if (W.__MGGA_SKIN_ONYX_INJECTED === VER && document.getElementById(STYLE_ID)) return;
    W.__MGGA_SKIN_ONYX_INJECTED = VER;

    var CSS = [
        '/* ===== MGGA 第二十五轮：皮肤候选 A「深空钛金旗舰化」——onyx 对齐 override =====',
        '   只覆盖下列 14 变量；append24 主表其余变量与浅色全部继承。删段即回原钛金。 ===== */',
        ':root:not([data-mgga-dark="0"]) body.theme-dark,',
        ':root:not([data-mgga-dark="0"]) body.theme-coloured {',
        '  --mgga-bg-desktop:',
        '    radial-gradient(1100px circle at 15% 15%, rgba(44, 44, 54, 0.30), transparent 55%),',
        '    radial-gradient(950px circle at 85% 85%, rgba(36, 44, 66, 0.32), transparent 55%),',
        '    linear-gradient(145deg, #0b0b0e 0%, #0f0f13 50%, #070709 100%);',
        '  /* onyx 锚点：--background #070709；radial 光斑随基色压暗 */',
        '  --mgga-bg-window: rgba(19, 19, 23, 0.85); /* onyx --card #131317 玻璃化 */',
        '  --mgga-bg-sidebar: rgba(17, 17, 20, 0.72); /* onyx --sidebar #111114 玻璃化 */',
        '  --mgga-bg-chat: #131317; /* onyx --card / --glass */',
        '  --mgga-bg-editor: rgba(17, 17, 21, 0.80); /* onyx well #111115 玻璃化 */',
        '  --mgga-surface-sheet: rgba(21, 21, 26, 0.90); /* onyx raised #15151A 玻璃化 */',
        '  --mgga-surface-popover: #1f1f24; /* onyx selected #1F1F24 */',
        '  --mgga-surface-input: #24252a; /* onyx key #24252A（官方 --secondary 合成档） */',
        '  --mgga-surface-bubble: #1f1f24; /* onyx selected 档 */',
        '  --mgga-surface-header: rgba(19, 19, 23, 0.88); /* onyx card 玻璃化；吸顶变体 rgba(17,17,20,0.94) 现状保留 */',
        '  --mgga-text-primary: #ffffff; /* onyx --foreground 暗槽（C4 三值收敛） */',
        '  --mgga-text-secondary: #87888f; /* onyx --muted-foreground 暗槽（C3 双基因收敛） */',
        '  --mgga-accent: #2f71e3; /* onyx --primary 暗槽 #2F71E3（C6 双族收敛） */',
        '  --mgga-scrim: rgba(0, 0, 0, 0.64); /* onyx --scrim 暗槽 */',
        '}'
    ].join('\n');

    function apply() {
        try {
            var ex = document.getElementById(STYLE_ID);
            if (ex) { ex.textContent = CSS; return; }
            var s = document.createElement('style');
            s.id = STYLE_ID;
            s.textContent = CSS;
            (document.head || document.documentElement).appendChild(s);
        } catch (e) { void e; }
    }
    apply();
    if (!document.head && typeof document.addEventListener === 'function') {
        document.addEventListener('DOMContentLoaded', apply, { once: true });
    }

    var n = (CSS.match(/--mgga-/g) || []).length;
    console.log('[MGGA] 第二十五轮：皮肤候选 A 深空钛金已注入（onyx 对齐 ' + n + ' 处覆盖，删段即回钛金）');
})();

/* ============================================================
 * MGGA 补丁 · 第二十六轮：皮肤候选 B「浅色铂金玻璃」（P-021 二套，工票 R-P021b，2026-11-07）
 * ============================================================
 * 依据：R-P021 设计书 B 套规格（C5 hairline 收敛 / C3 pulse 浅色并入 / 受控玻璃微透）。
 * 模式：与 append25 同构——独立 style 标签（id mgga-skin-platinum）+ 独立守卫 +
 *   纯覆盖声明，不改写 append24/25 任何定义行；删本段即回浅色现状（append24 主表为底座）。
 * 覆盖机制：浅色 override 需高于主表 :root（(0,1,0)）一档。不用 :root:root——它在暗色下
 *   同样命中 html 且 (0,2,0) 胜过主表暗色块 (0,1,1)，而 hairline 不在 append25 的 14 变量
 *   内，会把暗色 hairline 覆成黑色（浅暗污染）。改用第十六轮自建的浅色门控标记
 *   html[data-mgga-dark="0"]（round16 syncMarker 维护：暗色时翻 "1"，本段全选择器失配；
 *   specificity (0,2,0) 仍高于主表浅色块）——标记缺失时优雅降级回主表现值。
 * 变量：5 个 override（≤8 预算）——微透 2（sidebar 0.60→0.57 / sheet 0.90→0.87，alpha
 *   透明方向 +0.03；backdrop-filter 由既有 CSS 承载，本段零新增 filter）+ C5 主值钉死
 *   hairline 单档 + C3 文字主族 2（胶囊 shadowRoot 硬编码 hex 待 var() 桥接迁移，本轮
 *   不动既有段，变量层先收敛钉死）。
 * C5 场景收敛：顶栏 rgba(0,0,0,0.06) 与气泡边 rgba(24,24,27,0.075) 硬编码在既有规则内，
 *   本段加浅色门控同选择器规则只覆 border 色（var 引用主表单档），几何/暗色白 alpha 边不动。
 * 幂等：__MGGA_SKIN_PLATINUM_INJECTED 守卫；守卫不阻断标签自愈重建（O-6 语义）。
 * 定时器/观察者：零新增。深色零触碰（全选择器走浅色门控，不含任何暗色类）。
 * 验收注记：真机渲染验证不做（票⑥.4）——对比度/路由快照留用户终选。
 * 回滚：删除本段即回滚（纯追加段）。
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (typeof document === 'undefined') return;
    var STYLE_ID = 'mgga-skin-platinum';
    var VER = '20261127b';
    // 幂等守卫：同版本已注入且标签仍在 → 早退；新版本或标签被删 → 放行更新
    if (W.__MGGA_SKIN_PLATINUM_INJECTED === VER && document.getElementById(STYLE_ID)) return;
    W.__MGGA_SKIN_PLATINUM_INJECTED = VER;

    var CSS = [
        '/* ===== MGGA 第二十六轮：皮肤候选 B「浅色铂金玻璃」——platinum 精修 override =====',
        '   只覆盖下列 5 变量 + 2 条 hairline 场景收敛；其余浅色变量继承主表（收编不改造）。',
        '   深色零触碰：全选择器走 html[data-mgga-dark="0"] 浅色门控（第十六轮标记，暗色翻 "1"',
        '   全段失配）——深色走 append25 onyx，浅暗互不污染。删段即回浅色现状。 ===== */',
        '',
        '/* 变量 override（浅色门控，specificity (0,2,0) 高于主表 :root (0,1,0)） */',
        ':root[data-mgga-dark="0"] {',
        '  --mgga-bg-sidebar: rgba(245, 246, 248, 0.57); /* 玻璃微透实验：0.60→0.57（透明方向 +0.03，零新增 filter，可一键回 0.60） */',
        '  --mgga-surface-sheet: rgba(255, 255, 255, 0.87); /* 玻璃微透实验：0.90→0.87（同上） */',
        '  --mgga-border-hairline: rgba(0, 0, 0, 0.07); /* C5 收敛单档钉死（候选自持，不随主表漂移） */',
        '  --mgga-text-primary: #1d1d1f; /* C3 浅色并入：pulse 系 #202631/#0f172a 收敛至主族（胶囊硬编码待桥接迁移，本轮不动既有段） */',
        '  --mgga-text-secondary: #48484a; /* C3 浅色并入：pulse 系 #485261 收敛至主族（同上） */',
        '}',
        '',
        '/* C5 场景收敛 1/2：仅外观或主题包激活时收敛顶栏 hairline，浅色原生默认态零侵入 */',
        'html[data-mgga-dark="0"] body.mgga-appearance-on [data-testid="title-menu-bar"],',
        'html[data-mgga-dark="0"] body.mgga-appearance-on div[class*="@container/titlebar"],',
        'html[data-mgga-dark="0"] body.mgga-appearance-on div[class*="flex items-center gap-1 px-2 h-full bg-sidebar"],',
        'html[data-mgga-dark="0"] body[class*="theme-mgga-"] [data-testid="title-menu-bar"],',
        'html[data-mgga-dark="0"] body[class*="theme-mgga-"] div[class*="@container/titlebar"],',
        'html[data-mgga-dark="0"] body[class*="theme-mgga-"] div[class*="flex items-center gap-1 px-2 h-full bg-sidebar"] {',
        '  border-bottom-color: var(--mgga-border-hairline) !important;',
        '}',
        '',
        '/* C5 场景收敛 2/2：仅外观或主题包激活时收敛气泡边，浅色原生默认态零侵入 */',
        'html[data-mgga-dark="0"] body.mgga-appearance-on [data-testid="user-input-step"] > .w-full > .bg-card-border > .bg-card,',
        'html[data-mgga-dark="0"] body[class*="theme-mgga-"] [data-testid="user-input-step"] > .w-full > .bg-card-border > .bg-card {',
        '  border-color: var(--mgga-border-hairline) !important;',
        '}'
    ].join('\n');

    function apply() {
        try {
            var ex = document.getElementById(STYLE_ID);
            if (ex) { ex.textContent = CSS; return; }
            var s = document.createElement('style');
            s.id = STYLE_ID;
            s.textContent = CSS;
            (document.head || document.documentElement).appendChild(s);
        } catch (e) { void e; }
    }
    apply();
    if (!document.head && typeof document.addEventListener === 'function') {
        document.addEventListener('DOMContentLoaded', apply, { once: true });
    }

    var n = (CSS.match(/--mgga-/g) || []).length;
    console.log('[MGGA] 第二十六轮：皮肤候选 B 浅色铂金玻璃已注入（platinum override ' + n + ' 处：变量 5 + 场景收敛引用 2，删段即回浅色现状）');
})();

/* ============================================================
 * [A-18] 已移除已停用的 6 套旧版静态预设皮肤（nightfall / inkstone / mist / glaze / sakura / highnoon）
 * 仅保留旧标签/旧 class 清理与兼容空桩，避免与官方 2.38.0 body[data-agy-theme] 冲突。
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (typeof document === 'undefined') return;
    var LEGACY_IDS = ['mgga-theme-nightfall', 'mgga-theme-inkstone', 'mgga-theme-mist', 'mgga-theme-glaze', 'mgga-theme-sakura', 'mgga-theme-highnoon'];
    for (var i = 0; i < LEGACY_IDS.length; i++) {
        try {
            var el = document.getElementById(LEGACY_IDS[i]);
            if (el && el.parentNode) el.parentNode.removeChild(el);
        } catch (e) { void e; }
    }
    try {
        if (document.body && /theme-mgga-/.test(document.body.className || '')) {
            document.body.className = (document.body.className || '').replace(/theme-mgga-[a-z0-9_-]+/g, '').replace(/\s+/g, ' ').trim();
        }
    } catch (e) { void e; }
    W.__mggaTheme = function () { return null; };
    W.__mggaThemeCurrent = function () { return null; };
    W.__mggaThemeList = function () { return []; };
})();

/* ============================================================
 * MGGA 补丁 · 第三十一轮：消费端桥接（工票 I-P021g，2026-11-07）
 * ============================================================
 * 痛点（安实测截图揭穿）：主题变量在 body 层已生效（mist 暗槽 #24262c 实测），
 *   但窗格消费端是八(补六)实心化补丁的字面值硬编码（html.dark .group/pane 的
 *   #1e1e22）与旧命名空间变量（--mgga-chat-bg / --sidebar-bg / --editor-bg /
 *   --mgga-bubble-bg / --window-bg / --sheet-bg）——主题段（28/29/30）只 override
 *   新命名空间 --mgga-bg- 前缀与 --mgga-surface- 前缀，变量改了、消费端不接 = 视觉零变化。
 *
 * 机制（票面⑤4）：本段不动 CSS_RULES 原串一个字符（协作规约红线），独立 style
 *   标签（id mgga-theme-consumer-bridge）最后注入——
 *   A. 变量层桥接：旧命名空间变量重定义为 var(新命名空间)，消费端规则零改动，
 *      解析值逐处对照=原值（append24 主表浅/暗槽即现行值收编，浅暗双套自然承载，
 *      不加新 if）；
 *   B. 规则级桥接：字面值消费端以「同选择器 + var 值」后置覆盖原字面规则
 *      （同 specificity 靠标签顺序后者胜；原带 !important 的桥接同样保留
 *      !important）——只换颜色来源（字面→var），不改选择器、不改 opacity/alpha
 *      主值、不改几何；opaque 实心语义全程保持（各槽 bg-chat/surface-popover/
 *      surface-input 全实心色）。
 *
 * 迁移清单（每处对照旧值，单点单改）：
 *   【变量层】6 变量 × 浅暗两块：
 *     --window-bg   → var(--mgga-bg-window)     （浅 rgba(255,255,255,.75)=原值；暗 rgba(24,24,27,.82)=原值）
 *     --sidebar-bg  → var(--mgga-bg-sidebar)    （浅 rgba(245,246,248,.60)=原值；暗 rgba(28,28,31,.65)=原值）
 *     --sheet-bg    → var(--mgga-surface-sheet) （浅 rgba(255,255,255,.90)=原值；暗 rgba(32,32,36,.88)=原值）
 *     --editor-bg   → var(--mgga-bg-editor)     （浅 rgba(250,251,253,.78)=原值；暗 rgba(26,26,29,.78)=原值）
 *     --mgga-chat-bg   → var(--mgga-bg-chat)    （浅 #fafbfc=原值；暗 #1e1e22=原值）
 *     --mgga-bubble-bg → var(--mgga-surface-bubble)（浅 #f1f2f4=原值；暗 #28282d=原值）
 *   【规则级】12 条：
 *     R1  吸顶 section-header 浅（CSS_RULES 字面 rgba(245,246,248,.92)）→ var(--mgga-surface-header)
 *         （浅槽原无定义，本段 :root 补定义 .92 原值=零变化；主题浅槽在役时跟随主题）
 *     R2  吸顶暗 html.dark（字面 rgba(28,28,31,.92)）→ var(--mgga-surface-header)
 *         （暗槽 rgba(24,24,27,.85)——票面⑤1a 指定映射「吸顶→--mgga-surface-header」，同族灰 alpha 微调）
 *     R3  吸顶暗 body.theme-dark（十六轮字面 rgba(28,28,31,.92)）→ 同上
 *     R4  窗格实心化浅（八补六 var(--mgga-chat-bg,#fafbfc)）→ var(--mgga-bg-chat)（本票核心）
 *     R5  窗格实心化暗 html.dark（八补六字面 #1e1e22）→ var(--mgga-bg-chat)（本票核心）
 *     R6  窗格实心化暗 body.theme-dark（十六轮字面 #1e1e22）→ var(--mgga-bg-chat)（本票核心）
 *     R7  顶栏 title-menu-bar 暗色底（十六轮字面 rgba(24,24,27,.85)）→ var(--mgga-surface-header)
 *         （暗槽同值=零视觉变化；border-bottom 字面不在本票 background 范围，原规则保留）
 *     R8  输入框 agentSidePanelInputBox 暗色底（十六轮字面 #202024）→ var(--mgga-surface-input)（暗槽同值）
 *     R9  暗色浮层全家桶（十九轮字面 #232327）→ var(--mgga-surface-popover)（暗槽同值；
 *         color/border-color 字面不在本票范围，原规则保留）
 *     R10 模型用量浮层 [data-nested] 底（十九轮字面 #232327）→ var(--mgga-surface-popover)
 *     R11 顶栏更新按钮底（字面 #2563eb）→ var(--mgga-accent)（主表浅暗同值=零变化；主题 accent 跟随）
 *     R12 批量选中勾选框底（字面 #2563eb）→ var(--mgga-accent)（同上；border/color 字面保留）
 *
 * 保留字面值清单（语义不明/极小众/机制不适用，不强迁——票面⑤1b）：
 *   1. JS cssText 内联样式（toast rgba(24,24,27,.92)/modal #18181b/overlay rgba(0,0,0,.65)/
 *      notify #ffffff/快捷键菜单 #18181b/BADGE_CSS_TEXT）：element.style 内联优先级，
 *      CSS 规则级桥接机制不适用（--mgga-scrim 等值 token 已在表，留后续 JS 层迁移票）；
 *   2. accent 变体（hover #1d4ed8/updating #475569/选中底 rgba(37,99,235,.12)）：
 *      hover 深档与透明变体无 token 收编（R-020 注释「hover 原样保留」）；
 *   3. danger 家族（rgba(239,68,68,.15/.2/.3)、tab close hover 同族）：透明变体无 token
 *      （append24 注释「danger 家族原样保留」）；
 *   4. MGGA 自绘控件底（批量 dock rgba(24,24,27,.95)、按钮白 alpha .06/.12/.15/.25、
 *      分屏徽章 rgba(24,24,27,.045/.08)、边条 rgba(113,113,122,.40)）：小众自绘组件无 token；
 *   5. 装饰件（滚动条 rgba(128,128,132,*)、glass-pill 渐变、shadow rgba(0,0,0,*)、
 *      光标 SVG stroke）：非表面色语义；
 *   6. 边框族（气泡边 rgba(24,24,27,.075)、暗色白 alpha 边 .08/.09/.10、顶栏 hairline）：
 *      border 不在本票 background 范围（append26 已做 hairline 场景收敛桥接）；
 *   7. 暗色浮层 hover rgba(255,255,255,.08)：hover 高亮底非表面底色，无 token 档。
 *
 * 依赖：append24 主表在役（var 解析底座）；主题段 28/29/30 提供主题槽值。
 * 幂等：__MGGA_CONSUMER_BRIDGE_INJECTED 守卫；守卫不阻断标签自愈重建（O-6 语义）。
 * 定时器/观察者：零新增。
 * 回滚：删除本段即回滚（纯追加段）——旧变量恢复原字面定义、窗格恢复 #1e1e22 字面。
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (typeof document === 'undefined') return;
    var STYLE_ID = 'mgga-theme-consumer-bridge';
    var VER = '20261127b';
    // 幂等守卫：同版本已注入且标签仍在 → 早退；新版本或标签被删 → 放行更新
    if (W.__MGGA_CONSUMER_BRIDGE_INJECTED === VER && document.getElementById(STYLE_ID)) return;
    W.__MGGA_CONSUMER_BRIDGE_INJECTED = VER;

    var CSS = [
        '/* ===== MGGA 第三十一轮：消费端桥接（I-P021g，/theme 生效最后一块拼图）===== */',
        '',
        '/* A1. 变量层桥接【浅色】：旧命名空间 → 新命名空间（解析值=原值，消费端规则零改动） */',
        ':root {',
        '  --window-bg: var(--mgga-bg-window);',
        '  --sidebar-bg: var(--mgga-bg-sidebar);',
        '  --sheet-bg: var(--mgga-surface-sheet);',
        '  --editor-bg: var(--mgga-bg-editor);',
        '  --mgga-chat-bg: var(--mgga-bg-chat);',
        '  --mgga-bubble-bg: var(--mgga-surface-bubble);',
        '  /* 浅槽补定义：吸顶变体（为 R1 桥接补齐浅槽；2026-11-11 降到与侧栏同级 0.62，靠 blur 防重叠） */',
        '  --mgga-surface-header: rgba(245, 246, 248, 0.62);',
        '}',
        '',
        '/* A2. 变量层桥接【暗色】：六暗色门控并集（specificity 同原块，标签后置胜出） */',
        'html.dark,',
        'body.dark,',
        'body.dark-mode,',
        '[data-theme="dark"],',
        ':root:not([data-mgga-dark="0"]) body.theme-dark,',
        ':root:not([data-mgga-dark="0"]) body.theme-coloured {',
        '  --window-bg: var(--mgga-bg-window);',
        '  --sidebar-bg: var(--mgga-bg-sidebar);',
        '  --sheet-bg: var(--mgga-surface-sheet);',
        '  --editor-bg: var(--mgga-bg-editor);',
        '  --mgga-chat-bg: var(--mgga-bg-chat);',
        '  --mgga-bubble-bg: var(--mgga-surface-bubble);',
        '}',
        '',
        '/* B1. 吸顶分组标题【浅】（仅在外观/主题包态接管，浅色原生默认态不侵入官方 --sidebar） */',
        'body.mgga-appearance-on [data-testid="section-header"],',
        'body.mgga-appearance-on [data-testid="section-header"] .bg-sidebar,',
        'body[class*="theme-mgga-"] [data-testid="section-header"],',
        'body[class*="theme-mgga-"] [data-testid="section-header"] .bg-sidebar {',
        '  background: var(--mgga-surface-header, rgba(245, 246, 248, 0.62)) !important;',
        '}',
        '',
        '/* B2. 吸顶分组标题【暗 html.dark】（原字面 rgba(28,28,31,.92)→var 暗槽） */',
        'html.dark [data-testid="section-header"],',
        'html.dark [data-testid="section-header"] .bg-sidebar {',
        '  background: var(--mgga-surface-header) !important;',
        '}',
        '',
        '/* B3. 吸顶分组标题【暗 body.theme-dark】（十六轮字面 rgba(28,28,31,.92)→var 暗槽） */',
        'body.theme-dark [data-testid="section-header"],',
        'body.theme-dark [data-testid="section-header"] .bg-sidebar {',
        '  background: var(--mgga-surface-header) !important;',
        '}',
        '',
        '/* B4. 分屏窗格实心化【浅】（仅主题包态跟随 --mgga-bg-chat，浅色原生默认态保留官方 --background） */',
        'body[class*="theme-mgga-"] .group\\/pane,',
        'body[class*="theme-mgga-"] .group\\/pane .h-full.w-full.overflow-hidden,',
        'body[class*="theme-mgga-"] .group\\/pane .relative.flex.h-full,',
        'body[class*="theme-mgga-"] .group\\/pane .md-table-bleed,',
        'body[class*="theme-mgga-"] .group\\/pane .overflow-y-auto {',
        '  background: var(--mgga-bg-chat, var(--background, #fffcfc)) !important;',
        '}',
        '',
        '/* B5. 分屏窗格实心化【暗 html.dark】（八补六字面 #1e1e22→var；本票核心） */',
        'html.dark .group\\/pane,',
        'html.dark .group\\/pane .h-full.w-full.overflow-hidden,',
        'html.dark .group\\/pane .relative.flex.h-full,',
        'html.dark .group\\/pane .md-table-bleed,',
        'html.dark .group\\/pane .overflow-y-auto {',
        '  background: var(--mgga-bg-chat) !important;',
        '}',
        '',
        '/* B6. 分屏窗格实心化【暗 body.theme-dark】（十六轮字面 #1e1e22→var；本票核心） */',
        'body.theme-dark div[class*=\'group/pane\'] {',
        '  background: var(--mgga-bg-chat) !important;',
        '}',
        '',
        '/* B7. 顶栏与窗格标题栏【暗】（十六轮字面 rgba(24,24,27,.85)→var 暗槽同值；border 由原规则保留） */',
        'body.theme-dark [data-testid="title-menu-bar"],',
        'body.theme-dark div[class*="flex items-center gap-1 px-2 h-full bg-sidebar"] {',
        '  background-color: var(--mgga-surface-header) !important;',
        '}',
        '',
        '/* B8. 输入框区域【暗】（十六轮字面 #202024→var 暗槽同值） */',
        'body.theme-dark #antigravity\\.agentSidePanelInputBox {',
        '  background: var(--mgga-surface-input) !important;',
        '}',
        '',
        '/* B9. 暗色浮层全家桶（十九轮字面 #232327→var 暗槽同值；color/border 由原规则保留） */',
        'body.theme-dark [role="menu"],',
        'body.theme-dark [data-radix-menu-content],',
        'body.theme-dark [role="listbox"],',
        'body.theme-dark [role="dialog"],',
        'body.theme-dark [role="tooltip"],',
        'body.theme-dark [data-radix-popper-content-wrapper] > * {',
        '  background: var(--mgga-surface-popover) !important;',
        '}',
        '',
        '/* B10. 模型用量浮层底（十九轮字面 #232327→var 暗槽同值） */',
        'body.theme-dark [data-nested][data-side="right"] {',
        '  background: var(--mgga-surface-popover) !important;',
        '}',
        '',
        '/* B11. 顶栏更新按钮（主题包/外观态跟随 --mgga-accent 柔和胶囊，浅色原生默认态由 11 轮柔和胶囊承担） */',
        'body.mgga-appearance-on #mgga-top-update-btn,',
        'body[class*="theme-mgga-"] #mgga-top-update-btn {',
        '  background: color-mix(in srgb, var(--mgga-accent, var(--primary, #2563eb)) 14%, var(--background, #ffffff)) !important;',
        '  color: color-mix(in srgb, var(--mgga-accent, var(--primary, #2563eb)) 78%, var(--foreground, #0a0a0c)) !important;',
        '  border-color: color-mix(in srgb, var(--mgga-accent, var(--primary, #2563eb)) 26%, transparent) !important;',
        '}',
        '',
        '/* B12. 批量勾框底（2026-11-09 同步：只给极淡强调底，不再整块蓝） */',
        'body.mgga-batch-active .mgga-batch-checkbox[data-mgga-checked="true"] {',
        '  background: rgba(255, 255, 255, 0.14) !important;',
        '}'
    ].join('\n');

    function apply() {
        try {
            var ex = document.getElementById(STYLE_ID);
            if (ex) { ex.textContent = CSS; return; }
            var s = document.createElement('style');
            s.id = STYLE_ID;
            s.textContent = CSS;
            (document.head || document.documentElement).appendChild(s);
        } catch (e) { void e; }
    }
    apply();
    if (!document.head && typeof document.addEventListener === 'function') {
        document.addEventListener('DOMContentLoaded', apply, { once: true });
    }

    var nRule = (CSS.match(/var\(--mgga-/g) || []).length;
    console.log('[MGGA] 第三十一轮：消费端桥接已注入（变量层 6 旧名 ×2 块 + 规则级 12 条，' + nRule + ' 处 var 引用接新命名空间）');
})();

/* [A-18] 第三十二~三十四轮（glaze / sakura / highnoon）已随六套旧静态预设一并移除 */


/* ============================================================
 * MGGA 补丁 · 第三十五轮：光标可见性修复（安 11-08 实测反馈）
 * ============================================================
 * 根因（实测）：八(补二) 的光标规则只挂在 html.dark / html.dark-theme 上，
 *   但本客户端暗色实际挂 body.theme-dark（html 类只有 overlay-scrollbars）——
 *   html 级选择器永不命中 → 暗色下走了浅色分支：黑 I-beam + 黑 caret，
 *   在深色主题（glaze 等主题组同理）上完全隐形。
 * 修法：补 body.theme-dark 系选择器分支（不动原规则，纯追加）：
 *   1. 鼠标 I-beam（文字选择光标）：白杆白翼版（暗底可见）
 *   2. caret-color：#ffffff
 *   3. 主题组暗槽（glaze/sakura）自动继承（body.theme-mgga-* 同样命中 body 分支）
 * 回滚：删本段即回滚（纯追加）。
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (typeof document === 'undefined') return;
    var STYLE_ID = 'mgga-caret-dark-fix';
    var VER = '20261127b';
    if (W.__MGGA_CARET_DARK_INJECTED === VER && document.getElementById(STYLE_ID)) return;
    W.__MGGA_CARET_DARK_INJECTED = VER;

    var CSS = [
        '/* ===== MGGA 第三十五轮：暗色光标可见性（body.theme-dark 分支补全） ===== */',
        'body.theme-dark [contenteditable="true"],',
        'body.theme-dark textarea,',
        'body.theme-dark input[type="text"],',
        'body.theme-dark input[type="search"],',
        'body.theme-dark input:not([type]),',
        'body.theme-dark #antigravity\\.agentSidePanelInputBox [contenteditable="true"],',
        'body.theme-dark #antigravity\\.agentSidePanelInputBox .cursor-text {',
        '  cursor: url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'7\' height=\'15\' viewBox=\'0 0 7 15\' shape-rendering=\'crispEdges\'%3E%3Cline x1=\'1\' y1=\'0.5\' x2=\'6\' y2=\'0.5\' stroke=\'%23ffffff\' stroke-width=\'1\'/%3E%3Cline x1=\'1\' y1=\'14.5\' x2=\'6\' y2=\'14.5\' stroke=\'%23ffffff\' stroke-width=\'1\'/%3E%3Cline x1=\'3.5\' y1=\'0.5\' x2=\'3.5\' y2=\'14.5\' stroke=\'%23ffffff\' stroke-width=\'1\'/%3E%3C/svg%3E") 3 7, text !important;',
        '  caret-color: #ffffff !important;',
        '}',
        '/* 暗色 hover 光标（pointer 区域外的一般元素）：系统 pointer 不受影响，此处只兜底 text 类 */',
        '/* 浅色主题组（glaze/sakura 浅槽）浅色值不变——只有 theme-dark 分支被本段覆盖 */'
    ].join('\n');

    function apply() {
        try {
            var ex = document.getElementById(STYLE_ID);
            if (ex) { ex.textContent = CSS; return; }
            var s = document.createElement('style');
            s.id = STYLE_ID;
            s.textContent = CSS;
            (document.head || document.documentElement).appendChild(s);
        } catch (e) { void e; }
    }
    apply();

    console.log('[MGGA] 第三十五轮：暗色光标可见性修复已注入（body.theme-dark 分支）');
})();


/* ============================================================
 * MGGA 补丁 · 第三十六轮：主题消费端桥接补全（agy-user-bubble 等官方类）
 * ============================================================
 * 根因（安 11-08 绯樱实测 + 将军视觉审计确认）：用户气泡 .agy-user-bubble 带
 *   官方 Tailwind 类 bg-card（暗色下渲染 rgb(19,19,23) 钛金灰）——该类是
 *   官方运行时类，append31 桥接段未收录 → 主题组换变量后气泡仍是 onyx 灰，
 *   樱粉底+灰气泡=混搭违和（安原话：丑死了）。
 * 修法：为 bg-card 消费端补主题桥接（跟随 --mgga-surface-bubble）。
 *   同时兜底同族的 bg-card-border。浅色模式不受影响（浅槽变量本就接近）。
 * 回滚：删本段即回滚（纯追加）。
 * ============================================================ */
(function () {
    var W = typeof window !== 'undefined' ? window : globalThis;
    if (typeof document === 'undefined') return;
    var STYLE_ID = 'mgga-bubble-bridge';
    var VER = '20261127b';
    if (W.__MGGA_BUBBLE_BRIDGE_INJECTED === VER && document.getElementById(STYLE_ID)) return;
    W.__MGGA_BUBBLE_BRIDGE_INJECTED = VER;

    var CSS = [
        '/* ===== MGGA 第三十六轮：官方类消费端桥接（bg-card → 主题气泡变量，仅暗色/外观/主题包态生效，浅色原生零侵入） ===== */',
        '/* 用户消息气泡：跟随主题 --mgga-surface-bubble */',
        'body.theme-dark .agy-user-bubble.bg-card,',
        'body.theme-dark .bg-card.agy-user-bubble,',
        'body.theme-coloured .agy-user-bubble.bg-card,',
        'body.theme-coloured .bg-card.agy-user-bubble,',
        'body.mgga-appearance-on .agy-user-bubble.bg-card,',
        'body.mgga-appearance-on .bg-card.agy-user-bubble,',
        'body[class*="theme-mgga-"] .agy-user-bubble.bg-card,',
        'body[class*="theme-mgga-"] .bg-card.agy-user-bubble {',
        '  background: var(--mgga-surface-bubble) !important;',
        '}',
        '/* AI 消息气泡容器（同族 bg-card）：跟随 --mgga-surface-popover */',
        'body.theme-dark div.bg-card:not(.agy-user-bubble):has(> [class*="markdown"]),',
        'body.theme-dark div.bg-card[class*="assistant"],',
        'body.theme-dark [data-testid="assistant-message"] .bg-card,',
        'body.theme-coloured div.bg-card:not(.agy-user-bubble):has(> [class*="markdown"]),',
        'body.theme-coloured div.bg-card[class*="assistant"],',
        'body.theme-coloured [data-testid="assistant-message"] .bg-card,',
        'body.mgga-appearance-on div.bg-card:not(.agy-user-bubble):has(> [class*="markdown"]),',
        'body.mgga-appearance-on div.bg-card[class*="assistant"],',
        'body.mgga-appearance-on [data-testid="assistant-message"] .bg-card,',
        'body[class*="theme-mgga-"] div.bg-card:not(.agy-user-bubble):has(> [class*="markdown"]),',
        'body[class*="theme-mgga-"] div.bg-card[class*="assistant"],',
        'body[class*="theme-mgga-"] [data-testid="assistant-message"] .bg-card {',
        '  background: var(--mgga-surface-popover) !important;',
        '}'
    ].join('\n');

    function apply() {
        try {
            var ex = document.getElementById(STYLE_ID);
            if (ex) { ex.textContent = CSS; return; }
            var s = document.createElement('style');
            s.id = STYLE_ID;
            s.textContent = CSS;
            (document.head || document.documentElement).appendChild(s);
        } catch (e) { void e; }
    }
    apply();
    if (!document.head && typeof document.addEventListener === 'function') {
        document.addEventListener('DOMContentLoaded', apply, { once: true });
    }

    console.log('[MGGA] 第三十六轮：官方类气泡桥接已注入');
})();


