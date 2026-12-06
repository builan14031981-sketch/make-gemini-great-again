# Make Gemini Great Again (MGGA) — 让 Gemini 再次伟大

> Modular Simplified Chinese localization, Appearance Studio, and productivity enhancement suite for the **Google Antigravity Desktop** client on Windows.
>
> 面向 Windows 版 **Google Antigravity 桌面端**的模块化全量简体中文汉化、外观工作室与效率增强套件。

[![Antigravity](https://img.shields.io/badge/Antigravity-v2.38.0-4285F4?style=flat-square&logo=google&logoColor=white)](https://github.com/builan14031981-sketch/make-gemini-great-again)
[![Platform](https://img.shields.io/badge/Platform-Windows-0078D6?style=flat-square&logo=windows&logoColor=white)](https://github.com/builan14031981-sketch/make-gemini-great-again)
[![License](https://img.shields.io/badge/License-MIT-22C55E?style=flat-square)](./LICENSE)
[![Tests](https://img.shields.io/badge/Tests-495%2F495%20Passing-16A34A?style=flat-square)](./tools/verify/appearance_review_repro.js)
[![Architecture](https://img.shields.io/badge/Architecture-6%20Modular%20Patches-8B5CF6?style=flat-square)](./src/modules)

---

## 视觉预览 / Visual Showcase

<table>
  <tr>
    <td align="center" width="38%">
      <img src="assets/screenshots/appearance-studio.png" alt="外观工作室面板" width="280" />
      <br />
      <b>外观工作室（Appearance Studio）</b>
      <br />
      <sub>多壁纸画廊管理 · 透明度 / 模糊 / 亮度 / 对比度实时调节 · 质感滤镜</sub>
    </td>
    <td align="center" width="62%">
      <img src="assets/screenshots/dark-frosted-menu.png" alt="暗色磨砂弹窗与中文模型菜单" width="520" />
      <br />
      <b>暗色壁纸自适应深色磨砂菜单 &amp; v2.38.0 全量汉化</b>
      <br />
      <sub>模型选择器、编排器、用量明细、极速模式与「隐藏雪花」原生协同</sub>
      <br /><br />
      <img src="assets/default-wallpaper.jpg" alt="内置默认动漫壁纸" width="520" />
      <br />
      <b>仓库内置默认展示壁纸</b>
      <br />
      <sub>原图已随仓库打包在 <a href="./assets/default-wallpaper.jpg"><code>assets/default-wallpaper.jpg</code></a>，可在外观工作室一键导入使用</sub>
    </td>
  </tr>
</table>

---

## 核心特性 / Core Features

### 1. 全量简体中文汉化
- 覆盖主界面导航、对话区、设置面板、右键菜单、动态状态提示与插件侧栏。
- 完整同步 **Antigravity v2.38.0** 新增词条，包括 `编排器（Orchestrator）`、`极速模式（Turbo mode）`、`隐藏雪花（Hide snow）`、`节日特效（Seasonal touches）` 等高频入口。
- 结合静态词典与增量 DOM 观察器，按需扫描动态挂载节点，避免整树重复遍历拖慢流式输出。

### 2. 外观工作室（Appearance Studio）
- **多壁纸本地画廊**：支持单张/批量添加本地图片、缩略图网格一键切换、单张删除与原子落盘持久化（数据独立存放在 `%APPDATA%\Antigravity\mgga-appearance\`）。仓库已附带默认展示壁纸 [`assets/default-wallpaper.jpg`](./assets/default-wallpaper.jpg)。
- **精细化实时视觉控制**：提供表面透明度、背景模糊、背景亮度（30%–200%）、背景对比度（50%–200%）、全屏磨砂、文字防糊投影与多款背景质感滤镜。
- **智能可读性自适应**：基于 16×16 网格亮度采样自动切换黑白文字色；在暗色壁纸场景下，模型选择器、用量明细等悬浮弹窗自动切换为高对比深色磨砂样式，不刺眼、不发灰。
- **v2.38.0 原生深度兼容**：与官方 `body[data-agy-theme]` 主题变量、冬季飘雪图层（`holiday-snow-overlay`）及自绘窗口控制按钮（`custom-window-controls`）无缝协同。

### 3. 效率与稳健性增强
- **多分屏防解散守护**：保持多会话分屏布局稳定，防止误触发或状态刷新导致分屏意外折叠。
- **侧栏批量管理**：支持会话列表多选、一键批量归档与批量删除，长会话标题悬停时采用 Flex 让位布局，不与操作按钮撞字。
- **安全与更新自愈**：高危端口监听拦截、官方客户端自动更新后触发增量重打包与启动恢复，日常使用免反复手动打补丁。

---

## 快速开始 / Quick Start

### 环境要求
- Windows 10 / 11
- Node.js 18+
- 已安装 Google Antigravity 桌面客户端（适配至 `v2.38.0`）

### 安装依赖

```powershell
git clone https://github.com/builan14031981-sketch/make-gemini-great-again.git
cd make-gemini-great-again
npm install
```

### 常用命令

```powershell
# 1. 预演检查（仅校验目标 app.asar 与补丁兼容性，不修改任何磁盘文件）
node patch.js --dry-run

# 2. 执行离线封包补丁（自动为原版 app.asar 创建无损备份）
node patch.js

# 3. 运行时热注入（已开启远程调试端口时免重启即时生效）
node tools/live_inject.js

# 4. 随时一键还原官方原版 app.asar
node patch.js --restore
```

> 修改 `src/modules/` 源码后，运行 `node tools/build_live_patch.js` 重新拼接构建 `live_patch.js`，再执行离线封包或热注入。

---

## 模块化架构 / Modular Architecture

```text
make-gemini-great-again/
├── patch.js                              # 一键补丁与还原入口（支持 --dry-run / --restore）
├── compiler.js                           # 词典与补丁编译辅助
├── i18n_engine.js                        # 汉化引擎核心逻辑
├── live_patch.js                         # 由 6 个模块构建生成的单文件运行时补丁产物
├── watchdog.ps1                          # 更新守护与自动重打包脚本
├── src/modules/                          # 6 大核心功能模块源码
│   ├── 01_i18n_and_dict.js               #   全量词典与 v2.38.0 新增词条
│   ├── 02_split_and_updater.js           #   多分屏守护、窗口按钮放行与更新协同
│   ├── 03_batch_hub.js                   #   侧栏批量多选、归档与删除中心
│   ├── 04_i18n_hooks_and_skins.js        #   DOM 汉化挂钩与共享设计变量桥接
│   ├── 05_appearance_studio.js           #   外观工作室、多壁纸画廊、亮度采样与暗色磨砂
│   ├── 06_i18n_rescan.js                 #   动态节点增量复扫
│   └── manifest.json                     #   模块加载顺序清单
├── appearance/                           # 配色与质感预设方案（schemes/*.json）
├── data/                                 # 结构化汉化语料与界面词库
├── assets/                               # 默认展示壁纸与说明截图
│   ├── default-wallpaper.jpg
│   └── screenshots/
└── tools/
    ├── build_live_patch.js               # 模块拼接构建与一致性校验（--check）
    ├── patch_asar.js                     # app.asar 解包、主进程/预加载注入与封包器
    ├── live_inject.js                    # 运行态 CDP 热注入脚本
    ├── relaunch_after_update.js          # 客户端更新后自动重打包恢复器
    ├── export_conversation.js            # 会话记录导出工具
    ├── scan_exe.js                       # 客户端安装路径与版本扫描
    └── verify/
        └── appearance_review_repro.js    # 495 项离线 DOM/样式/状态机回归测试套件
```

### 本地验证

```powershell
# 校验模块构建产物一致性
node tools/build_live_patch.js --check

# 语法校验
node --check live_patch.js

# 运行外观工作室与核心回归测试（495 项断言）
node tools/verify/appearance_review_repro.js
```

---

## 免责声明 / Disclaimer

- 本项目为社区开源的客户端界面汉化与外观体验增强工具，与 Google 或 Antigravity 官方无任何隶属关系。
- 执行 `node patch.js` 时会自动备份原版 `app.asar`，任何时候均可通过 `node patch.js --restore` 无损还原至官方初始状态。
- 本项目仅在本地修改客户端前端渲染与界面文案，不收集、不上传任何用户账号、对话记录或本地隐私数据。

## License

本项目采用 [MIT License](./LICENSE) 开源。
