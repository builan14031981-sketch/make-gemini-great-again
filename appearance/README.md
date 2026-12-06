# 外观方案包（Scheme Pack）契约

> 一个 scheme = 一套「配色 + 壁纸 + 遮罩」的组合，供 外观工作室（`Ctrl+Alt+A`）里的方案画廊选用。
> 源文件是纯 JSON，放在本目录；由 `node tools/build_schemes.js` 校验并内联进 `live_patch.js`。
> **不要手改 live_patch.js 里的生成区块**，改 JSON 再跑构建。

## 1. 文件命名

`appearance/schemes/<group>-<id>.json`，group 取 `a` / `b` / `c`，id 全小写短横线。
例：`a-graphite.json`、`b-midnight.json`。

## 2. 字段

```json
{
  "id": "graphite",
  "name": "石墨灰白",
  "group": "a",
  "desc": "低饱和中性灰，长文阅读不刺眼",
  "mode": "light",
  "palette": {
    "accent": "#2f6feb",
    "bg": "#f6f7f9",
    "card": "#ffffff",
    "sidebar": "#eef1f5",
    "text": "#15181d",
    "faint": "#6b7280",
    "border": "rgba(17,24,39,0.09)"
  },
  "wall": {
    "css": "radial-gradient(...),linear-gradient(...)",
    "veil": 0.38
  },
  "swatch": ["#f6f7f9", "#eef1f5", "#2f6feb"]
}
```

| 字段 | 必填 | 说明 |
|---|---|---|
| `id` | ✅ | 唯一，`^[a-z][a-z0-9-]{2,23}$` |
| `name` | ✅ | 中文展示名，≤ 8 字 |
| `group` | ✅ | `a` 克制专业 / `b` 高对比夜间 / `c` 纸感复古 |
| `desc` | ✅ | 一句话，≤ 24 字 |
| `mode` | ✅ | `light` / `dark` / `both` —— 该方案为哪个主题设计 |
| `palette.accent` | ✅ | 强调色，必须与 `bg`/`card` 对比 ≥ 3:1 |
| `palette.bg` | ✅ | 页面底色 |
| `palette.card` | ✅ | 卡片/内容底 |
| `palette.sidebar` | ✅ | 侧栏底 |
| `palette.text` | ✅ | 正文色，与 `bg` 对比 **≥ 4.5:1** |
| `palette.faint` | ✅ | 次级文字，与 `bg` 对比 **≥ 3:1** |
| `palette.border` | ✅ | 分隔线，`rgba()` 建议 alpha 0.06–0.16 |
| `wall.css` | ✅ | 壁纸背景（`background-image` 的值），纯 CSS 渐变，禁止 url()/外链 |
| `wall.veil` | ✅ | 壁纸遮罩 0–0.95，深色方案偏高 |
| `swatch` | ✅ | 3 个色值，用于画廊小样（一般是 bg / sidebar / accent） |

## 3. 硬性校验（`build_schemes.js` 会拦）

1. JSON 合法、字段齐全、`id` 唯一。
2. 颜色只能是 `#rgb` / `#rrggbb` / `rgb()` / `rgba()`。
3. **对比度**：`text/bg ≥ 4.5`、`faint/bg ≥ 3`、`accent/bg ≥ 3`。
4. `wall.css` 里不得出现 `url(`、`http`、`@import`。
5. `name` ≤ 8 字、`desc` ≤ 24 字。

## 4. 构建

```bash
node tools/build_schemes.js          # 校验 + 生成 + 注入 live_patch.js
node tools/build_schemes.js --check  # 只校验，不写文件（CI / 子代理自查用）
```

生成区块在 `live_patch.js` 里由这对标记包住：

```
// >>> MGGA-SCHEMES-BEGIN
// >>> MGGA-SCHEMES-END
```

## 5. 设计口径（给写方案的人）

- **一个方案只解决一种情绪**，不要去凑「万能色」。
- 浅色方案：`bg` 明度 ≥ 0.94，`card` 比 `bg` 更亮或同亮但更中性；深色方案：`bg` 明度 ≤ 0.12。
- 强调色在深色底上要提亮（HSL 的 L 上调 10–15%），否则会「糊」。
- 壁纸必须是**低频、低对比**的渐变/纹理：它是背景，不是主角。禁止高饱和色块拼贴。
- 同一 group 内三套方案的色相尽量分散（例如 蓝 / 绿 / 灰），避免长得像。
