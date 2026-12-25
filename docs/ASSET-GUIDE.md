# 素材文件与替换指南

## 1. 目录结构

```text
public/
  assets/
    brand/
      logo-light.png          # 暗底用的米白色 Logo（小程序/界面）
      logo-dark.png           # 纸面用的深褐色 Logo
      logo-gold.png           # 信笺与浅金装饰用 Logo
      logo-ochre.png          # 预留的赭色版本
      og-image.jpg            # 社交分享图 1200×630
      app-icon-192.png
      app-icon-512.png
      apple-touch-icon.png
    patterns/
      pattern-01.svg          # 玉琮式方圆几何线稿
      pattern-02.svg          # 方园/对角构造
      pattern-03.svg          # 水波与稻穗抽象线条
    textures/
      earth.webp              # 夯土/土壤颗粒
      paper.webp              # 暖色纤维纸张
      grain.jpg               # 低透明度胶片颗粒
    artifacts/
      yucong/
        artifact.webp          # 玉琮实物主图（透明背景）
        detail-01.webp         # 上部射口与纹饰带局部
        detail-02.webp         # 神人兽面纹局部
        digital-human.mp4      # 数字人讲解视频（H.264，704×1248）
        poster.webp            # 视频封面 704×1248
        subtitle.vtt           # 中文字幕（当前未配置）
        character.webp         # IP 头像/角色备选素材（可选）
      taogui/artifact.svg      # 原创造型示意
      qibei/artifact.svg
      caihu/artifact.svg
      taoding/artifact.svg
  favicon.svg
  favicon.png
  site.webmanifest
  _redirects
  404.html                     # 构建时由 scripts/copy-404.mjs 生成
```

> 站点只引用 `public/assets` 中的资源。原始文件（含 docx 与用户原图）保存在 `docs/source/`，不会直接进入页面。

> **2026 视觉重构说明**：`paper.webp` 与 `earth.webp` 已替换为更自然的手工纸纤维与夯土分层纹理，文件名与引用路径不变；`app-icon-*.png`、`apple-touch-icon.png`、`favicon.*` 与 `og-image.jpg` 已按新色系重绘或重生成；三份几何纹样 SVG 的主色更新为 `#B2996C`。

## 2. 品牌 Logo

当前 Logo 是项目方提供的透明 PNG 书法字标。公共素材使用同一张透明图的四个重着色版本：

- 生成方式：保留原始 Alpha 通道，将 RGB 替换为品牌色后裁去透明边。
- 当前色值：米白 `#E9DEC8`、墨褐 `#2B251D`、暗金 `#B2996C`、赭石 `#8D7048`。
- 用法：暗底 `brand--light`，纸面 `brand--dark`，金笺/海报 `brand--gold`，赭色预留 `brand--ochre`。
- 替换方式：放入新的 PNG，在 `src/components/Brand.tsx` 的 `variantFile` 中更新对应文件名；或直接覆盖同名文件。
- 如果后续提供官方 SVG：在 `Brand` 中改为引用新路径，并保持现有 CSS 高度与 `aria-label` 即可。
- 原始文件：`docs/source/logo-original.png`。

## 3. 五件文物的素材

### 3.1 主视觉

| 文物 | 字段 | 当前文件 | 状态 |
| --- | --- | --- | --- |
| 玉琮 | `visual.src` | `assets/artifacts/yucong/artifact.webp` | 项目方实物图；750×773；透明背景；已裁透明边、转 WebP |
| 陶袋足鬶 | `visual.src` | `assets/artifacts/taogui/artifact.svg` | 原创矢量造型示意 |
| 嵌玉漆杯 | `visual.src` | `assets/artifacts/qibei/artifact.svg` | 原创矢量造型示意 |
| 彩绘贯耳壶 | `visual.src` | `assets/artifacts/caihu/artifact.svg` | 原创矢量造型示意 |
| 鱼鳍形足陶鼎 | `visual.src` | `assets/artifacts/taoding/artifact.svg` | 原创矢量造型示意 |

替换为真实图像时：

1. 推荐透明背景 PNG 或 WebP，长边约 1800–2600px，主体占画面 80% 左右。
2. 保留透明边距，让 CSS 的呼吸动效与阴影有空间；不要在图内预加文字、水印、边框。
3. 低饱和处理：不要过亮或高饱和；玉石表面保留时间侵蚀、土沁与裂纹的真实细节。
4. 放入 `public/assets/artifacts/<slug>/` 并在 JSON 中更新 `visual.src`、`kind: "photograph"`、`status: "provided"`、`note` 与 `alt`。
5. 删除或替换 `visual.note` 中的「待实物图像替换」提示；首页与档案页会自动不再显示「造型示意」。
6. 如首页主视觉为其他文物，建议同时在该文物 JSON 中设置 `heroLine` 与 `tagline`。

### 3.2 局部图

- 用于「纹饰之美」与图片查看器。当前玉琮使用两张由实物图裁切的局部：
  - `detail-01.webp`（670×270）：上射口与横向纹饰带。
  - `detail-02.webp`（560×485）：中央神人兽面纹。
- 放入新局部的路径与题注应添加到 `sections[].details[]`，每个条目包含：
  - `src`、`title`、`caption`、`alt`。
- 图像查看器支持 100%–400% 缩放、双指缩放、拖动与双指/按钮控制。

### 3.3 数字人视频

当前玉琮视频：

- 文件：`public/assets/artifacts/yucong/digital-human.mp4`
- 当前正式视频：1440×1920（3:4），约 45.4 秒，H.264 + AAC，约 75MB。
- 封面：`poster.webp`（1080×1440）；当前未配置 `subtitle.vtt`。
- 原始文件为 2160×2880 HEVC，约 166MB；上线版本已转码为 H.264 并启用 fast-start，原始素材保留在项目方。

替换步骤：

1. 建议输出浏览器通用的 **MP4（H.264 / yuv420p / AAC）**；9:16、3:4、1:1、16:9 均可，播放器会识别比例与 `contain` 完整显示。
2. 用项目提供的封面替换 `poster.webp`（建议与原视频同比例，WebP 或 JPG）。
3. 如项目方提供字幕，再替换 `subtitle.vtt`（UTF-8，`.vtt` 文件，`WEBVTT` 头，时间格式 `00:00:00.000 --> 00:00:04.200`）；当前未配置字幕。
4. 在 `ip.video` 中更新 `src`、`poster`、`aspectRatio`、`duration`、`captionNote`；字幕为可选字段。
5. 若其他文物尚未提供视频，保持 `ip.status: "pending"` 并且不配置 `ip.video`；IP 模块会自动降级为带说明的占位卡，不会出现空播放器或播放失败图标。
6. 当前没有演示字幕；未来正式字幕请以项目方最终审定版本为准。

视频播放器特性：

- 无自动播放、无自动有声；
- 支持自定义播放/暂停、进度、静音、字幕开关、全屏、系统原生播放控件回退与失败重试；
- 切换故事页 Tab 时自动暂停，回到 IP Tab 保留播放位置；
- 角色完整显示，不裁切头部和身体；
- 支持 9:16 / 3:4 / 1:1 / 16:9 视频比例。

### 3.4 IP 形象和海报

- 当前没有独立的高清 IP 立绘；`character.webp` 是从视频封面裁出的头像，数据中作为 `ip.portrait` 预留。
- 视频封面 `poster.webp` 由项目方视频截帧生成。
- 若未来提供独立 IP 立绘：放入 `assets/artifacts/<slug>/character.webp`，在 `ip.portrait` 中引用；并在需要的位置（例如系列抽屉、记忆页顶部）增加渲染。当前组件没有强依赖该字段。

### 3.5 档案局部图、视频封面与字幕

- 需要与主视觉保持同一套色彩与真实性，不做夸张调色。
- 所有档案图像都必须允许被档案页的「点击查看细节」打开。
- 图像和视频必须为项目方提供或明确取得授权；不要从其他博物馆网站抓取同类型器物图片来冒充当前文物。

## 4. 纹样与纹理

- 当前 `pattern-01/02/03.svg` 是原创几何线条，不是任何考古纹样的复原；重构后页面层只用于首页展柜与记忆空状态，信笺画布内保留极低透明度底纹；界面不宣称其为出土纹样。
- 若项目方后续提供良渚文化系列纹样：
  1. 放入 `public/assets/patterns/`，建议使用透明背景 SVG。
  2. 在文物 JSON 的 `visual.pattern` 中替换。
  3. 保持低透明度使用（常规 8%–18%），不要覆盖正文和视频。
- 纹理为程序生成 PNG/WebP，避免明显重复平铺。替换时保持文件体积轻量；首页颗粒建议低于 50KB。

## 5. 文本与字幕

- 字幕文件：当前未配置；未来可用 `public/assets/artifacts/yucong/subtitle.vtt`（UTF-8）。
- 讲解文字（`ip.transcript`）在 `src/data/artifacts/yucong.json` 中，按空行拆分段落。
- 文字稿必须与视频口播、正式档案保持一致；示例字幕与演示文字稿应在发布前替换/校对。
- 档案文字不得更改事实：年代、尺寸、重量、出土地点、收藏单位、纹饰名称。
- 如未来提供英文版本，可新增字段或新增并行的 `*.en.json`；当前界面语言为中文，英文仅作为博物馆气质与档案编号的视觉节奏。

## 6. 压缩与性能

- 主图保持 WebP（alpha 透明时使用 WebP with alpha）；不要在浏览器加载 5 个文物视频。
- 首页只加载当前文物的主图、纹样与纹理；故事页的视频按需加载。
- 参考当前体积：
  - 玉琮主图 208K；局部图 88K + 136K；
  - 数字人视频约 3MB；
  - 纸张纹理 48K、夯土 18K、颗粒 25K；
  - 应用图标 68K、社交分享图 130K；整套 `public/assets` 约 3.3MB。
- 可根据网络环境进一步生成 960/1600 宽的多尺寸 `<picture>`，或改成 AVIF/WebP 条件提供；如果将来接入 CDN，请在加载器层替换 URL。

## 7. 替换后检查

- 首页、故事页、档案页、我的记忆、系列抽屉、信笺印章都引用同一份规范；
- 使用 360×800、375×812、390×844、430×932、768×1024、1024×768、1440×900 检查是否出现横向溢出；
- 新主图透明背景是否有白边、黑边或残影；
- 视频是否在 iOS/Android Safari 中内联播放（`playsInline`）；
- 档案图像是否仍可点击放大；
- 素材替换不需要改组件代码；如果必须改组件，请优先考虑把变化收敛到数据与 CSS token。
