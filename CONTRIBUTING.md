# 参与贡献 / Contributing to MGGA

感谢你为 **Make Gemini Great Again (MGGA)** 贡献代码、汉化词条或新版本适配！无论你是补充一条漏翻文案，还是修复一处样式细节，我们都非常欢迎。

Thank you for contributing to **Make Gemini Great Again (MGGA)**! Whether it's a single missing Chinese translation, a UI tweak, or a new Antigravity version fix, every PR helps.

---

## 核心铁律 / Golden Rule

**只修改 `src/modules/*.js`，绝对不要手改生成的 `live_patch.js`！**

`live_patch.js` 是由 `tools/build_live_patch.js` 按 `src/modules/manifest.json` 顺序拼接生成的构建产物。直接手改 `live_patch.js` 会导致 CI 中的 `npm run check` 字节一致性校验直接失败。

Always edit files under `src/modules/*.js` and rebuild `live_patch.js` via `npm run build`. Never hand-edit `live_patch.js`.

---

## 60 秒补充一条漏翻词条 / Add a Translation in 60 Seconds

1. **判断词条类型**：
   - **固定静态文案**（按钮名、菜单项、设置项标题、弹窗说明等）：打开 [`src/modules/01_i18n_and_dict.js`](./src/modules/01_i18n_and_dict.js)，在静态词典对象中按 `"English Exact Text": "简体中文译文"` 格式添加。
   - **带动态数字/变量的句式**（如 `3 files changed`、`Updated 5m ago`、`2/5 tasks`）：打开 [`src/modules/04_i18n_hooks_and_skins.js`](./src/modules/04_i18n_hooks_and_skins.js)，在正则替换规则表中补充对应的 `RegExp` 匹配与替换函数。
2. **重新构建产物**：
   ```powershell
   npm run build
   ```
3. **运行本地检查与离线回归测试**：
   ```powershell
   npm run check
   npm test
   ```
4. 提交包含 `src/modules/...` 与同步更新后的 `live_patch.js` 的 Pull Request。

---

## 提交 PR 前的必跑清单 / Pre-PR Checklist

在发起 Pull Request 前，请确保以下命令在本地全部以退出码 `0` 通过（CI 也会自动运行相同校验）：

```powershell
npm run build && npm run check && npm test
```

- `npm run build`：按 `src/modules/manifest.json` 拼接并语法校验 `live_patch.js`。
- `npm run check`：校验 `src/modules/*.js` 与 `live_patch.js` SHA-256 字节一致，并执行 `node --check live_patch.js`。
- `npm test`：运行 `tools/verify/appearance_review_repro.js` 离线回归测试套件（495 项断言，无需启动 Antigravity 客户端）。

---

## 反馈渠道 / Feedback & Community

- **只报漏翻不写代码？** 直接在 [Issues](https://github.com/builan14031981-sketch/make-gemini-great-again/issues/new?template=i18n_missing.yml) 填写「漏翻词条补充」表单。
- **官方发了新版本？** 使用 [新版本兼容上报](https://github.com/builan14031981-sketch/make-gemini-great-again/issues/new?template=new_version.yml) 贴上 `npm run patch:dry` 的输出。
- **分享壁纸与外观参数 / 日常交流**：欢迎来 [Discussions](https://github.com/builan14031981-sketch/make-gemini-great-again/discussions) 发帖！
