# Make Gemini Great Again (MGGA) — 让 Gemini 再次伟大

> Modular Simplified Chinese localization, Appearance Studio, and productivity enhancement suite for the **Google Antigravity Desktop** client on Windows.
>
> 面向 Windows 版 **Google Antigravity 桌面端**的模块化全量简体中文汉化、外观工作室与效率增强套件。

[![CI](https://github.com/builan14031981-sketch/make-gemini-great-again/actions/workflows/ci.yml/badge.svg)](https://github.com/builan14031981-sketch/make-gemini-great-again/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/builan14031981-sketch/make-gemini-great-again?style=flat-square&color=2563EB)](https://github.com/builan14031981-sketch/make-gemini-great-again/releases)
[![Antigravity](https://img.shields.io/badge/Antigravity-v2.38.0-4285F4?style=flat-square&logo=google&logoColor=white)](https://github.com/builan14031981-sketch/make-gemini-great-again)
[![License](https://img.shields.io/badge/License-MIT-22C55E?style=flat-square)](./LICENSE)
[![Platform](https://img.shields.io/badge/Platform-Windows-0078D6?style=flat-square&logo=windows&logoColor=white)](https://github.com/builan14031981-sketch/make-gemini-great-again)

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
      <img src="assets/default-wallpaper.jpg" alt="仓库内置默认展示壁纸" width="440" />
      <br />
      <sub>内置默认壁纸 <a href="./assets/default-wallpaper.jpg"><code>assets/default-wallpaper.jpg</code></a>（可在外观工作室一键导入）</sub>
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
- **Node.js 18+**（用于 `node patch.js` 离线补丁、预演与还原）
- **Node.js 22+**（仅在运行 `node tools/live_inject.js` 实时热注入时需要，依赖原生内置 `WebSocket`）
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
npm run patch:dry

# 2. 执行离线封包补丁（自动为原版 app.asar 创建无损备份）
npm run patch

# 3. 运行时热注入（已开启远程调试端口时免重启即时生效，需 Node.js 22+）
node tools/live_inject.js

# 4. 随时一键还原官方原版 app.asar
npm run restore
```

> 修改 `src/modules/` 源码后，运行 `npm run build` 重新拼接构建 `live_patch.js`，再执行离线封包或热注入。

---

## 安装后怎么用 / Post-Install Usage

完成 `npm run patch` 并重启 Antigravity 客户端后，界面会自动切为简体中文，核心入口位置如下：

- **打开「外观工作室」**：点击主窗口**右侧边缘的悬浮药丸按钮**即可展开面板；支持多壁纸画廊导入/切换、透明度与模糊度微调，按 `Esc` 或点击面板右上角 `✕` 可随时收起，点击「恢复原生」可一键清零所有样式且保留已上传的壁纸画廊。
- **使用「侧栏批量管理」**：在左侧会话列表栏顶部开启多选模式，或直接**右键点击会话条目**唤出批量操作菜单，支持框选/多选后一键批量归档或删除。
- **自定义客户端安装路径（`MGGA_RES_DIR`）**：如果你的 Antigravity 安装在非默认目录，执行补丁前在 PowerShell 指定 `resources` 目录即可：
  ```powershell
  $env:MGGA_RES_DIR = "D:\CustomPath\Antigravity\resources"
  npm run patch
  ```

---

## 版本兼容性 / Version Compatibility

| Antigravity 版本 | 状态 | 说明 |
| :--- | :---: | :--- |
| **v2.38.0** | ✅ 完全适配 | 同步新增词条、适配 `body[data-agy-theme]`、冬季飘雪图层与自绘窗口控制按钮 |
| **v2.34.0** | ✅ 已验证 | 全量汉化、外观工作室、侧栏批量管理与多分屏守护均正常 |

如官方发布了更新版本且遇到漏翻或样式异常，欢迎通过 [新版本兼容上报模板](https://github.com/builan14031981-sketch/make-gemini-great-again/issues/new?template=new_version.yml) 反馈。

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
        └── appearance_review_repro.js    # 离线 DOM / 样式 / 状态机回归测试套件（499 项断言）
```

### 本地验证

```powershell
# 校验模块构建产物一致性与语法
npm run check

# 运行外观工作室与核心回归测试（离线，无需启动客户端）
npm test
```

---

## 踩坑与排雷实录 / Engineering War Stories & Troubleshooting

记录开发与多版本适配过程中踩过的真实深坑与落地解法，方便二次开发或排查类似 Electron 客户端定制问题：

1. **`window.electronNative` 冻结导致暗色标题栏变白块**
   - **现象**：Electron 通过 `contextBridge` 暴露的 `window.electronNative` 处于只读冻结状态，无法靠 monkey-patch 拦截；宿主 React 在切换主题时会异步覆写原生 `titleBarOverlay`，导致暗色模式下右上角窗口控制区变成刺眼白块。
   - **解法**：放弃劫持原生对象，改在主题变更后执行主动 120ms 防抖重同步（debounced resync）夺回标题栏配色；针对 `v2.38.0` 新增的自绘窗口按钮（`custom-window-controls`），检测到节点存在后自动优雅空操作（no-op）。

2. **`v2.38.0` DOM 改版双连误伤（顶栏遮挡 + 虚拟滚动侧栏）**
   - **现象**：升级 `v2.38.0` 后，原本用于修补外框圆角的 `24px` `box-shadow` 意外命中内部 `y=70` 的面板容器，直接遮住顶部标题行；同时侧边栏会话列表改为 `position: absolute` 虚拟滚动行，旧选择器误伤了条目定位与层级。
   - **解法**：收紧样式作用域，对非透明容器统一追加 `:not(.mgga-surface-opaque)` 排除，并用 `[style*="position: sticky"]` 精准限定吸附头部，彻底隔离内部面板与虚拟化绝对定位行。

3. **浅色宿主 + 暗色壁纸的双重可读性陷阱**
   - **现象**：在浅色宿主主题上叠加暗色壁纸时，亮度采样会自动将文字切为浅白（`#F2F4F8`），但同时触发两处隐蔽碰撞：① 悬浮弹窗仍维持浅色磨砂底，出现“白字配白底”菜单；② `:root[data-mgga-dark="0"]` 继续强制将输入框光标 `caret-color` 锁死为纯黑 `#000000`，在暗色壁纸上完全看不见光标。
   - **解法**：以 `data-mgga-light-text="1"` 作为统一状态信号，联动将悬浮菜单切换为深色磨砂玻璃底，同时为输入区注入 `#ffffff` 纯白光标与高辨识度 `:focus-within` 发光聚焦边框。

4. **`Ctrl+Alt+A` 快捷键撞车系统截图 & 滑块拖完抢焦点**
   - **现象**：早期快捷键 `Ctrl+Alt+A` 与 Windows 端微信/QQ 默认截图热键直接冲突；此外外观工作室里的 `<input type="range">` 滑块在拖动松手后仍保持焦点，导致后续键盘交互误调数值。
   - **解法**：彻底移除 `Ctrl+Alt+A` 绑定；新增 `blurRangeOnRelease()` 在滑块释放后自动失焦，把键盘焦点干净还给主界面。

5. **透明模式下侧栏悬停操作图标与长标题撞字**
   - **现象**：开启壁纸透明后，为去除色块移除了侧边栏条目右侧的不透明遮挡底条，原本用 `position: absolute` 覆盖在右侧的悬停按钮立刻与长会话标题重叠撞字。
   - **解法**：将悬停操作区重构为非重叠 Flex 流式布局，让标题容器自动收缩省略，实测达成 `0px` 文字重叠与 `0px` 行高抖动。

6. **Chromium 保留端口卡死启动 & 官方自动更新覆写补丁**
   - **现象**：调试端口若落入 Chromium 内置禁止的保留端口（`6000`、`6665–6669`、`10080`），客户端会在启动阶段直接挂起；同时官方静默更新会覆写 `app.asar`，使补丁失效。
   - **解法**：维护 `BLOCKED_PORTS` 端口黑名单在启动前自动避让高危端口；结合 `.pending_repack` 标记与更新守护脚本，检测到官方覆盖后自动触发增量重打包自愈。

---

## 参与贡献 / Contributing

欢迎提交漏翻词条、壁纸配色方案、Bug 修复或新版本适配！

- 阅读 [CONTRIBUTING.md](./CONTRIBUTING.md) 了解 60 秒快速补充汉化词条与 PR 提交流程。
- 发现 Bug、漏翻词条或官方新版本变动，请前往 [Issues](https://github.com/builan14031981-sketch/make-gemini-great-again/issues/new/choose) 选择对应表单提交。
- 分享壁纸搭配、外观参数预设或日常使用交流，欢迎移步 [Discussions](https://github.com/builan14031981-sketch/make-gemini-great-again/discussions)。

---

## 免责声明 / Disclaimer

- 本项目为社区开源的客户端界面汉化与外观体验增强工具，与 Google 或 Antigravity 官方无任何隶属关系。
- 执行 `npm run patch` 时会自动备份原版 `app.asar`，任何时候均可通过 `npm run restore` 无损还原至官方初始状态。
- 本项目仅在本地修改客户端前端渲染与界面文案，不收集、不上传任何用户账号、对话记录或本地隐私数据。

## License

本项目采用 [MIT License](./LICENSE) 开源。
