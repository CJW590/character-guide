# PVE 角色图鉴

移动端优先的静态角色资料图鉴，纯 HTML / CSS / JavaScript，无框架、无构建步骤。

## 预览

直接双击 `index.html` 即可，或起一个静态服务：

```bash
python -m http.server 8080
```

## 结构

```
index.html    页面骨架与弹窗 DOM
styles.css    移动端优先样式，响应式卡片网格
app.js        角色数据（JSON 数组）+ 渲染 + 手势引擎
images/       头像（1:1）与详情长图（竖图）
```

## 功能

- 响应式网格：`auto-fill` + `minmax`，手机 2 列、宽屏自动增列
- 点击卡片弹出全屏详情，长图可上下拖动浏览
- 双指捏合缩放（1x–5x）、双击 1x↔2.5x、桌面滚轮缩放
- 关闭方式：右上角 X、点击遮罩/空白、Esc
- 深链接：`index.html#nyx` 直接打开对应角色
- 图片缺失时自动降级为同色系占位块

## 替换图片

按同名覆盖即可，无需改代码：

| 文件 | 建议尺寸 |
|---|---|
| `images/avatar1.jpg` ～ `avatar3.jpg` | 1:1（如 600×600） |
| `images/detail1.jpg` ～ `detail3.jpg` | 竖长图（如 900×2600） |

## 图片加载优化

详情长图体积直接影响手机首屏速度，页面按以下顺序取图：

1. 若存在同名 `.webp`（如 `images/detail1.webp`）且浏览器支持 → 优先加载，体积通常只有 JPEG 的 1/5
2. 否则回退到 `.jpg`
3. 都缺失 → 显示占位图，不白屏

换图时建议同时提供 `.jpg` 与 `.webp`；只给 `.jpg` 也能正常工作，只是加载稍慢。

角色数据集中在 `app.js` 顶部的 `CHARACTERS` 数组。
