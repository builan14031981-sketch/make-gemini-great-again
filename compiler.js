const fs = require('fs');
const os = require('os');
const path = require('path');

// 1. 读取唯一真实数据源 (Single Source of Truth)
const dataDir = path.join(__dirname, 'data');
const skillsPlain = JSON.parse(fs.readFileSync(path.join(dataDir, 'skills.json'), 'utf8'));
const pluginsData = JSON.parse(fs.readFileSync(path.join(dataDir, 'plugins.json'), 'utf8'));
const readmesData = JSON.parse(fs.readFileSync(path.join(dataDir, 'readmes.json'), 'utf8'));
const agentsAndRules = JSON.parse(fs.readFileSync(path.join(dataDir, 'agents_and_rules.json'), 'utf8'));
const uiLayout = JSON.parse(fs.readFileSync(path.join(dataDir, 'ui_layout.json'), 'utf8'));

const masterDict = {};

// 2. 组装 UI 按钮与基础框架
Object.assign(masterDict, uiLayout.buttons, uiLayout.layout);

// 3. 组装官方 17 个插件的描述与名称 (从 marketplace.json 读取原始物理真实键)
const marketPath = path.join(os.homedir(), '.gemini', 'antigravity', 'cache', 'marketplaces', 'antigravity-plugins-official', 'marketplace.json');
if (fs.existsSync(marketPath)) {
    const market = JSON.parse(fs.readFileSync(marketPath, 'utf8'));
    market.plugins.forEach(p => {
        const plain = pluginsData.plugins[p.name];
        if (plain) {
            masterDict[p.description] = plain.desc;
            masterDict[p.description.replace(/\s+/g, ' ').trim()] = plain.desc;
            masterDict[p.name] = plain.name;
            if (p.displayName) masterDict[p.displayName] = plain.name;
        }
    });
}

// 4. 组装 42+ 条官方提示词
for (const [enP, zhP] of Object.entries(pluginsData.prompts)) {
    masterDict[enP] = zhP;
    masterDict['"' + enP + '"'] = '“' + zhP + '”';
    masterDict['“' + enP + '”'] = '“' + zhP + '”';
    masterDict['*' + enP + '*'] = '“' + zhP + '”';
    masterDict['*"' + enP + '"*'] = '“' + zhP + '”';
    masterDict['*“' + enP + '”*'] = '“' + zhP + '”';
}

// 5. 穿透物理全盘扫描 SKILL.md，注册所有 148 个技能的物理前置描述与特征
function walkSkills(dir) {
    let files = [];
    try {
        const items = fs.readdirSync(dir);
        for (const item of items) {
            const full = path.join(dir, item);
            try {
                const st = fs.statSync(full);
                if (st.isDirectory()) files = files.concat(walkSkills(full));
                else if (item.toLowerCase() === 'skill.md') files.push(full);
            } catch (e) {}
        }
    } catch (e) {}
    return files;
}

const allSkillFiles = walkSkills(path.join(os.homedir(), '.gemini'));
const skillSignatures = {};
const registeredSkills = new Set();

allSkillFiles.forEach(s => {
    try {
        const content = fs.readFileSync(s, 'utf8');
        const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
        if (match) {
            const yaml = match[1];
            const nameMatch = yaml.match(/^name:\s*(.+)$/m);
            const name = nameMatch ? nameMatch[1].trim().replace(/^["']|["']$/g, '') : path.basename(path.dirname(s));
            
            // 健壮的多行 YAML description 解析
            const lines = yaml.split(/\r?\n/);
            let inDesc = false;
            let descLines = [];
            for (let line of lines) {
                if (/^description:\s*/.test(line)) {
                    inDesc = true;
                    let rest = line.replace(/^description:\s*/, '').trim();
                    if (rest && rest !== '>-' && rest !== '>' && rest !== '|' && rest !== '|-') descLines.push(rest);
                    continue;
                }
                if (inDesc) {
                    if (/^[a-zA-Z0-9_-]+:/.test(line)) break;
                    descLines.push(line.trim());
                }
            }
            let desc = descLines.join(' ').trim();
            if (desc && desc.length > 5) {
                const plain = skillsPlain[name];
                if (plain) {
                    masterDict[desc] = plain;
                    const norm = desc.replace(/\s+/g, ' ').trim();
                    masterDict[norm] = plain;
                    const clean1 = norm.replace(/^[>|]\s*-?\s*/, '').trim();
                    if (clean1 && clean1.length > 3) masterDict[clean1] = plain;
                    const clean2 = clean1.replace(/^["'`]|["'`]$/g, '').trim();
                    if (clean2 && clean2.length > 3) {
                        masterDict[clean2] = plain;
                        // 计算特征指纹（前 40 个字符）
                        if (!skillSignatures[name]) {
                            skillSignatures[name] = clean2.slice(0, 40).replace(/["'`]/g, '');
                        }
                    }
                    registeredSkills.add(name);
                }
            }
        }
    } catch (e) {}
});

// 6. 组装 README 段落与文本切片
Object.assign(masterDict, readmesData.paragraphs, readmesData.slices);

// 7. 扁平化组装智能体与规则
if (agentsAndRules.agents) Object.assign(masterDict, agentsAndRules.agents);
if (agentsAndRules.rules) Object.assign(masterDict, agentsAndRules.rules);
for (const [k, v] of Object.entries(agentsAndRules)) {
    if (k !== 'agents' && k !== 'rules') masterDict[k] = v;
}

console.log(`[Compiler] 主词典组装完成，总条目数: ${Object.keys(masterDict).length}`);
console.log(`[Compiler] 物理技能覆盖数: ${registeredSkills.size} / 148`);
console.log(`[Compiler] 插件覆盖数: ${Object.keys(pluginsData.plugins).length} / 17`);
console.log(`[Compiler] 提示词覆盖数: ${Object.keys(pluginsData.prompts).length}`);
console.log(`[Compiler] README 段落覆盖数: ${Object.keys(readmesData.paragraphs).length}`);

// 8. 编译最终的 live_patch.js
let outputCode = `// [MGGA 动态热重载外挂引擎 - 单一真实数据源 SSOT 全量穿透严谨编译版]
console.log('%c[MGGA] 全量 17 官方插件与 148 技能大白话引擎加载成功！词库数: ${Object.keys(masterDict).length}', 'color: #00ff00; font-weight: bold;');

const _win = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this);

_win.__MGGA_LIVE_DICT = ${JSON.stringify(masterDict, null, 4)};

// 全量通用的提示词映射表
const ALL_PROMPTS_MAP = ${JSON.stringify(pluginsData.prompts, null, 4)};

// 全量 148 技能大白话说明映射表 (保留英文名字，大白话功能梗概)
const ALL_148_SKILLS_PLAIN = ${JSON.stringify(skillsPlain, null, 4)};

// 148 技能特征指纹库
const SKILL_SIGNATURES = ${JSON.stringify(skillSignatures, null, 4)};

// 全量 17 插件大白话说明映射表
const ALL_17_PLUGINS_PLAIN = ${JSON.stringify(pluginsData.plugins, null, 4)};

// 【核心通用引擎】面向全量 17 插件与 148 技能的智能穿透拦截器
_win.__MGGA_LIVE_PREFIX = function(norm) {
    if (!norm) return null;
    if (_win.__MGGA_LIVE_DICT[norm]) return _win.__MGGA_LIVE_DICT[norm];

    // 1. 通用标点剥离（引号、点号、冒号、星号、空格、引用符）
    let stripped = norm;
    const stripChars = '"\\'*_\`“”‘’ .:\\t\\r\\n>';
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
    if (norm.includes('situation where you\\'re bootstrapping a new project') || norm.includes('With the google-cloud-developer plugin installed')) {
        return '要了解本插件如何运作，设想你在编写脚本时需要从零初始化一个新项目。安装 google-cloud-developer 插件后，你可以向智能体提问：';
    }
    if (norm.includes('I\\'m brand new to this platform') || norm.includes('call the APIs as a service identity instead of as me')) {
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

    // 6. 提示词模版穿透匹配 (全部 42+ 条)
    for (const [enP, zhP] of Object.entries(ALL_PROMPTS_MAP)) {
        if (norm.includes(enP) || (enP.includes(stripped) && stripped.length > 25)) {
            return '“' + zhP + '”';
        }
    }

    // 7. 全量 148 技能特征指纹穿透匹配 (必须是开头匹配，严禁在中途 includes 匹配破坏正常文本)
    for (const [skName, signature] of Object.entries(SKILL_SIGNATURES)) {
        if (signature && signature.length >= 20 && (norm.startsWith(signature) || stripped.startsWith(signature))) {
            return ALL_148_SKILLS_PLAIN[skName];
        }
    }

    return null;
};
`;

const rawCSS = `
/* =========================================================
   ANTIGRAVITY · macOS LIQUID GLASS (Native Windows Tailored)
   UI-only hot injection · Light / Dark · Chromium / Electron
   ========================================================= */

/* 01. Design tokens */
:root {
  color-scheme: light;

  --desktop-bg: #e8ebf1;
  --window-bg: rgba(249, 250, 253, 0.78);
  --sheet-bg: rgba(255, 255, 255, 0.66);
  --sheet-solid: #fafbfc;

  --hairline: rgba(31, 41, 55, 0.095);
  --specular-border: rgba(255, 255, 255, 0.88);

  --window-shadow:
    0 24px 70px rgba(34, 42, 58, 0.16),
    0 5px 18px rgba(34, 42, 58, 0.07),
    inset 0 1px 0 rgba(255, 255, 255, 0.72);

  --card-shadow:
    0 5px 20px rgba(35, 44, 62, 0.035),
    inset 0 1px 0 rgba(255, 255, 255, 0.66);

  --composer-bg: rgba(255, 255, 255, 0.79);
  --composer-border: rgba(255, 255, 255, 0.88);
  --composer-shadow:
    0 8px 28px rgba(35, 44, 62, 0.075),
    0 2px 6px rgba(35, 44, 62, 0.035),
    inset 0 1px 0 rgba(255, 255, 255, 0.92);

  --text-primary: #25262a;
  --text-secondary: #777b84;

  --accent: #7771e8;
  --accent-soft: rgba(119, 113, 232, 0.09);

  --glass-blur: 28px;
  --window-radius: 20px;
  --panel-radius: 14px;
  --composer-radius: 22px;

  --panel-highlight: rgba(255, 255, 255, 0.24);
  --desktop-glow:
    radial-gradient(
      ellipse at 14% 8%,
      rgba(183, 197, 231, 0.36),
      transparent 48%
    ),
    radial-gradient(
      ellipse at 88% 92%,
      rgba(204, 190, 229, 0.24),
      transparent 45%
    );
}

/* Dark appearance */
:root.dark,
html.dark,
body.dark,
.dark,
html[data-theme="dark"],
body[data-theme="dark"],
[data-theme="dark"] {
  color-scheme: dark;

  --desktop-bg: #111318;
  --window-bg: rgba(28, 30, 36, 0.84);
  --sheet-bg: rgba(35, 37, 44, 0.76);
  --sheet-solid: #24262d;

  --hairline: rgba(255, 255, 255, 0.085);
  --specular-border: rgba(255, 255, 255, 0.15);

  --window-shadow:
    0 28px 80px rgba(0, 0, 0, 0.36),
    0 6px 20px rgba(0, 0, 0, 0.20),
    inset 0 1px 0 rgba(255, 255, 255, 0.11);

  --card-shadow:
    0 5px 20px rgba(0, 0, 0, 0.10),
    inset 0 1px 0 rgba(255, 255, 255, 0.065);

  --composer-bg: rgba(42, 44, 52, 0.88);
  --composer-border: rgba(255, 255, 255, 0.15);
  --composer-shadow:
    0 10px 32px rgba(0, 0, 0, 0.23),
    inset 0 1px 0 rgba(255, 255, 255, 0.09);

  --text-primary: #ececf0;
  --text-secondary: #9b9da7;

  --accent: #a29cff;
  --accent-soft: rgba(162, 156, 255, 0.12);

  --panel-highlight: rgba(255, 255, 255, 0.035);
  --desktop-glow:
    radial-gradient(
      ellipse at 12% 8%,
      rgba(75, 82, 119, 0.19),
      transparent 48%
    ),
    radial-gradient(
      ellipse at 88% 92%,
      rgba(82, 65, 108, 0.15),
      transparent 45%
    );
}

@media (prefers-color-scheme: dark) {
  :root:not(.light):not([data-theme="light"]) {
    color-scheme: dark;

    --desktop-bg: #111318;
    --window-bg: rgba(28, 30, 36, 0.84);
    --sheet-bg: rgba(35, 37, 44, 0.76);
    --sheet-solid: #24262d;

    --hairline: rgba(255, 255, 255, 0.085);
    --specular-border: rgba(255, 255, 255, 0.15);

    --window-shadow:
      0 28px 80px rgba(0, 0, 0, 0.36),
      0 6px 20px rgba(0, 0, 0, 0.20),
      inset 0 1px 0 rgba(255, 255, 255, 0.11);

    --card-shadow:
      0 5px 20px rgba(0, 0, 0, 0.10),
      inset 0 1px 0 rgba(255, 255, 255, 0.065);

    --composer-bg: rgba(42, 44, 52, 0.88);
    --composer-border: rgba(255, 255, 255, 0.15);
    --composer-shadow:
      0 10px 32px rgba(0, 0, 0, 0.23),
      inset 0 1px 0 rgba(255, 255, 255, 0.09);

  --text-primary: #ececf0;
  --text-secondary: #9b9da7;

  --accent: #a29cff;
  --accent-soft: rgba(162, 156, 255, 0.12);

  --panel-highlight: rgba(255, 255, 255, 0.035);
  --desktop-glow:
    radial-gradient(
      ellipse at 12% 8%,
      rgba(75, 82, 119, 0.19),
      transparent 48%
    ),
    radial-gradient(
      ellipse at 88% 92%,
      rgba(82, 65, 108, 0.15),
      transparent 45%
    );
  }
}

/* 02. Base & Native Windows Window Frame Alignment */
* {
  box-sizing: border-box;
}

html,
body {
  width: 100vw !important;
  height: 100vh !important;
  margin: 0 !important;
  padding: 0 !important;
  overflow: hidden !important;
  box-sizing: border-box !important;
  background-color: var(--desktop-bg) !important;
  background-image: var(--desktop-glow) !important;
  color: var(--text-primary);
  font-family:
    -apple-system,
    BlinkMacSystemFont,
    "SF Pro Text",
    "Segoe UI",
    "PingFang SC",
    sans-serif;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

/* 03. Physical application window (Flush with Windows desktop, zero awkward gap) */
.h-screen.w-screen.flex.flex-col.bg-background.text-foreground {
  position: relative !important;
  isolation: isolate;

  width: 100vw !important;
  height: 100vh !important;
  max-width: 100vw !important;
  max-height: 100vh !important;
  margin: 0 !important;
  border: none !important;
  border-radius: 0 !important;
  overflow: hidden !important;

  background-color: var(--desktop-bg) !important;
  background-image: var(--desktop-glow) !important;
  color: var(--text-primary);
}

/* 04. Original native menubar: flush at top, preserve drag behavior & Windows buttons */
.h-screen.w-screen > div.shrink-0,
div[data-testid="title-menu-bar"],
div.h-10.border-b.border-border.flex.items-center {
  position: relative;
  z-index: 5;

  flex: 0 0 35px !important;
  height: 35px !important;
  min-height: 35px !important;

  padding-inline: 14px !important;

  background: rgba(255, 255, 255, 0.12) !important;
  border-bottom: 1px solid var(--hairline) !important;

  color: var(--text-secondary);

  -webkit-backdrop-filter: blur(20px) saturate(1.2);
  backdrop-filter: blur(20px) saturate(1.2);
  -webkit-app-region: drag !important;
}

div[data-testid="title-menu-bar"] button,
div[data-testid="title-menu-bar"] a,
div[data-testid="title-menu-bar"] [role="button"] {
  -webkit-app-region: no-drag !important;
}

/* 05. Three-column workspace layout */
div.flex-1.flex.min-h-0.relative > div[style*="container-type: size"] {
  position: relative;
  display: flex !important;
  flex: 1 1 0% !important;

  min-width: 0 !important;
  min-height: 0 !important;

  gap: 8px !important;
  padding: 0 8px 8px 8px !important;

  overflow: hidden !important;
  background: transparent !important;
}

/* Remove original 1px separators */
div[style*="container-type: size"] > div.bg-border.flex-shrink-0,
div[style*="container-type: size"] > div.bg-border {
  display: none !important;
  width: 0 !important;
  min-width: 0 !important;
  flex: 0 0 0 !important;
  border: 0 !important;
}

/* Neutralize intermediate wrappers between outer container and panels */
div.flex-1.flex.min-h-0.relative > div[style*="container-type: size"] > div:last-child {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

div.flex-1.flex.min-h-0.relative > div[style*="container-type: size"] > div:last-child div[style*="container-type: size"] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  gap: 8px !important;
}

/* Shared floating-panel material for all 3 islands */
div.flex-1.flex.min-h-0.relative > div[style*="container-type: size"] > div.flex:first-child,
div.flex-1.flex.min-h-0.relative > div[style*="container-type: size"] > div:last-child div[style*="container-type: size"] > div.flex:first-child,
div.flex-1.flex.min-h-0.relative > div[style*="container-type: size"] > div:last-child div[style*="container-type: size"] > div:last-child:not(:first-child) {
  position: relative;
  min-height: 0 !important;

  border: 1px solid var(--hairline) !important;
  border-radius: var(--panel-radius) !important;

  background-color: var(--sheet-bg) !important;
  background-image:
    linear-gradient(
      180deg,
      var(--panel-highlight),
      transparent 40%
    ) !important;

  box-shadow: var(--card-shadow);
  overflow: hidden !important;

  -webkit-backdrop-filter: blur(22px) saturate(1.2);
  backdrop-filter: blur(22px) saturate(1.2);

  transition:
    border-color 180ms ease,
    box-shadow 180ms ease;
}

/* 06. Left sidebar island */
div.flex-1.flex.min-h-0.relative > div[style*="container-type: size"] > div.flex:first-child {
  flex: 0 0 256px !important;
  width: 256px !important;
  min-width: 210px !important;
}

div.flex-1.flex.min-h-0.relative > div[style*="container-type: size"] > div.flex:first-child .bg-sidebar {
  background: transparent !important;
  color: var(--text-primary);
  border-radius: 0 !important;
  box-shadow: none !important;
}

div.flex-1.flex.min-h-0.relative > div[style*="container-type: size"] > div.flex:first-child button,
div.flex-1.flex.min-h-0.relative > div[style*="container-type: size"] > div.flex:first-child [role="button"] {
  transition:
    background-color 150ms ease,
    color 150ms ease,
    box-shadow 150ms ease;
}

div.flex-1.flex.min-h-0.relative > div[style*="container-type: size"] > div.flex:first-child button:hover,
div.flex-1.flex.min-h-0.relative > div[style*="container-type: size"] > div.flex:first-child [role="button"]:hover {
  background-color: rgba(127, 135, 153, 0.09);
}

div.flex-1.flex.min-h-0.relative > div[style*="container-type: size"] > div.flex:first-child button:focus-visible,
div.flex-1.flex.min-h-0.relative > div[style*="container-type: size"] > div.flex:first-child [role="button"]:focus-visible {
  outline: 2px solid var(--accent) !important;
  outline-offset: -2px;
}

/* 07. Center conversation island */
div.flex-1.flex.min-h-0.relative > div[style*="container-type: size"] > div:last-child div[style*="container-type: size"] > div.flex:first-child {
  flex: 1 1 0% !important;
  min-width: 300px !important;
  min-height: 0 !important;
  color: var(--text-primary);
}

div.flex-1.flex.min-h-0.relative > div[style*="container-type: size"] > div:last-child div[style*="container-type: size"] > div.flex:first-child > div:first-child {
  background: transparent !important;
  border-bottom: 1px solid var(--hairline) !important;
}

/* User sent message: transparent, zero box */
:is(
  [data-message-author-role="user"],
  [data-role="user"],
  [data-testid*="user-message"],
  .user-message,
  [class*="user-message"],
  [class*="UserMessage"],
  [class*="user-input-step"]
) {
  background: transparent !important;
  border: none !important;
  border-color: transparent !important;
  box-shadow: none !important;
  outline: none !important;
  --tw-ring-shadow: 0 0 #0000 !important;
}

:is(
  [data-message-author-role="user"],
  [data-role="user"],
  [data-testid*="user-message"],
  .user-message,
  [class*="user-message"],
  [class*="UserMessage"],
  [class*="user-input-step"]
) div,
:is(
  [data-message-author-role="user"],
  [data-role="user"],
  [data-testid*="user-message"],
  .user-message,
  [class*="user-message"],
  [class*="UserMessage"],
  [class*="user-input-step"]
) .bg-card,
:is(
  [data-message-author-role="user"],
  [data-role="user"],
  [data-testid*="user-message"],
  .user-message,
  [class*="user-message"],
  [class*="UserMessage"],
  [class*="user-input-step"]
) .bg-card-border {
  background: transparent !important;
  border: none !important;
  border-color: transparent !important;
  box-shadow: none !important;
  outline: none !important;
}

/* 08. Right workspace island */
div.flex-1.flex.min-h-0.relative > div[style*="container-type: size"] > div:last-child div[style*="container-type: size"] > div:last-child:not(:first-child) {
  min-height: 0 !important;
}

div.flex-1.flex.min-h-0.relative > div[style*="container-type: size"] > div:last-child div[style*="container-type: size"] > div:last-child:not(:first-child) > div:first-child {
  background: transparent !important;
  border-bottom: 1px solid var(--hairline) !important;
}

/* 09. Floating liquid-glass composer */
div:has(> [class*="@container/input-footer"]) {
  position: relative;
  z-index: 4;

  background: transparent !important;
  border: 0 !important;
  outline: none !important;
  box-shadow: none !important;
}

/* Suppress native 48px white gradient strip */
div.absolute.bottom-0.z-10.pointer-events-none,
div[class*="pointer-events-none"][class*="bottom-0"][class*="absolute"] {
  display: none !important;
  opacity: 0 !important;
  background: transparent !important;
}

/* Composer outer capsule */
[class*="@container/input-footer"] {
  position: relative;

  width: min(720px, calc(100% - 32px)) !important;
  max-width: 720px !important;

  margin: 8px auto 10px !important;
  padding: 10px 12px 8px !important;

  border: 1px solid var(--composer-border) !important;
  border-radius: var(--composer-radius) !important;

  background-color: var(--composer-bg) !important;
  background-image:
    linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.17),
      transparent 48%
    ) !important;

  box-shadow: var(--composer-shadow) !important;

  -webkit-backdrop-filter: blur(30px) saturate(1.4);
  backdrop-filter: blur(30px) saturate(1.4);

  transition:
    border-color 160ms ease,
    box-shadow 160ms ease,
    background-color 160ms ease;
}

/* Clean text editor inside composer */
[class*="@container/input-footer"] textarea,
[class*="@container/input-footer"] input,
[class*="@container/input-footer"] [contenteditable="true"] {
  color: var(--text-primary) !important;
  background: transparent !important;

  border: 0 !important;
  outline: none !important;
  box-shadow: none !important;

  resize: none;
  caret-color: var(--accent);
}

[class*="@container/input-footer"] div:has(> textarea),
[class*="@container/input-footer"] div:has(> [contenteditable="true"]) {
  background: transparent !important;
  border-color: transparent !important;
  box-shadow: none !important;
}

[class*="@container/input-footer"]:hover {
  border-color: rgba(140, 143, 163, 0.32) !important;
}

[class*="@container/input-footer"]:focus-within {
  border-color: color-mix(
    in srgb,
    var(--accent) 40%,
    var(--composer-border)
  ) !important;

  box-shadow:
    0 10px 32px rgba(35, 44, 62, 0.08),
    0 0 0 3px var(--accent-soft),
    inset 0 1px 0 rgba(255, 255, 255, 0.42) !important;
}

/* 10. Shared controls */
button,
[role="button"],
input,
textarea,
select {
  font-family: inherit;
  transition:
    color 140ms ease,
    background-color 140ms ease,
    border-color 140ms ease,
    box-shadow 140ms ease;
}

button {
  -webkit-tap-highlight-color: transparent;
}

button:active,
[role="button"]:active {
  transition-duration: 70ms;
}

button:focus-visible,
[role="button"]:focus-visible,
input:focus-visible,
textarea:focus-visible,
select:focus-visible {
  outline-color: var(--accent);
  outline-offset: 2px;
}

pre,
code {
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}

pre {
  border-radius: 10px;
}

/* 11. Quiet scrollbars */
* {
  scrollbar-width: thin;
  scrollbar-color: rgba(125, 130, 145, 0.30) transparent;
}

::-webkit-scrollbar {
  width: 7px;
  height: 7px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: rgba(125, 130, 145, 0.28);
  border: 2px solid transparent;
  border-radius: 999px;
  background-clip: padding-box;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(125, 130, 145, 0.48);
  background-clip: padding-box;
}

/* 12. Motion preferences */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
`;

outputCode += `
// 【macOS Liquid Glass 液态玻璃全域穿透外壳引擎】
(function setupMacOSLiquidGlass() {
    if (typeof window === 'undefined') return;

    const CSS_RULES = ${JSON.stringify(rawCSS)};
    const styleId = 'mgga-macos-liquid-glass';

    function applyToRoot(root) {
        if (!root) return;
        try {
            let existing = root.querySelector ? root.querySelector('#' + styleId) : null;
            if (existing) {
                existing.textContent = CSS_RULES;
            } else if (typeof root.appendChild === 'function') {
                const s = (root.ownerDocument || document).createElement('style');
                s.id = styleId;
                s.textContent = CSS_RULES;
                if (root.head) root.head.appendChild(s);
                else root.appendChild(s);
            }
        } catch (applyErr) {
            void applyErr;
        }
    }

    window.__MGGA_APPLY_STYLE = applyToRoot;

    if (typeof document !== 'undefined') {
        applyToRoot(document.head || document.documentElement);
        try {
            const allElements = document.querySelectorAll('*');
            for (let i = 0; i < allElements.length; i++) {
                if (allElements[i].shadowRoot) {
                    applyToRoot(allElements[i].shadowRoot);
                }
            }
        } catch (scanErr) {
            void scanErr;
        }
    }
})();
`;

const livePatchPath = path.join(__dirname, 'live_patch.js');
fs.writeFileSync(livePatchPath, outputCode, 'utf8');
console.log('[Compiler] 编译成功！live_patch.js 文件大小: ' + fs.statSync(livePatchPath).size + ' 字节');





