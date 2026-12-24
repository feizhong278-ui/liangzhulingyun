# 文物内容配置说明

所有文物内容由 `src/data/artifacts/*.json` 驱动。页面、首页、IP 模块、档案与时间轴共用同一套组件；替换内容时只需改 JSON 与素材，无需重写页面。

- 数据接口：`src/types/artifact.ts`
- 完整示例：`src/data/artifacts/yucong.json`
- 其他四件：`taogui.json`、`qibei.json`、`caihu.json`、`taoding.json`
- 路由：`/artifact/yucong`、`/artifact/yucong/story`、`/artifact/yucong/memory`

## 1. 顶层字段

| 字段 | 类型 | 用途 |
| --- | --- | --- |
| `slug` | string | 路由与记忆隔离键。只使用英文小写、数字与连字符（本项目为 `yucong` 等） |
| `order` | number | 系列序号 1–5；首页、系列抽屉与信笺编号自动读取 |
| `seriesLabel` | string | 显示用系列编号，如 `NO. 01 / 05` |
| `archiveCode` | string | 档案号，如 `LZ · YC 01`；用于首页、故事页与信笺 |
| `name` | string | 文物中文名；首页、故事页主标题 |
| `officialName` | string? | 更正式的展陈名称；档案概览与信笺预览 |
| `englishName` | string | 英文名；用于标题辅助与系列抽屉 |
| `tagline` | string | 一句题签/宣传语；故事页副标题 |
| `summary` | string | 页面描述与分享摘要 |
| `contentStatus` | `complete` / `pending` | 控制是否展示完整档案；`pending` 时优雅降级 |
| `contentNotice` | string? | 待补充说明，展示在档案页的“编纂中”状态 |
| `heroLine` | string? | 档案章节副题，如「外方内圆 · 通天贯地」 |
| `visual` | object | 文物主视觉与系列辅助色，详见下文 |
| `ip` | object | 数字 IP / 讲解人，详见下文 |
| `overview` | string[]? | 文物概览段落（仅 `complete` 时展示） |
| `overviewQuote` | string? | 概览引文 |
| `highlights` | object[]? | 4 个关键数字；必须是档案中有依据的事实 |
| `basicInfo` | object[]? | 基础档案条目，`label` + `value` |
| `basicInfoNote` | string? | 基础档案脚注 |
| `sections` | object[]? | 器物之形 / 纹饰之美 / 匠作之技 / 文明之意等章节 |
| `sources` | object[]? | 资料来源与授权说明 |
| `cardAccent` | string? | 卡片/系列的辅助色（可选色） |

## 2. `visual`

```json
"visual": {
  "src": "/assets/artifacts/yucong/artifact.webp",
  "alt": "良渚文化玉琮（玉琮王）实物图像",
  "kind": "photograph",
  "status": "provided",
  "note": "项目方提供实物图像",
  "pattern": "/assets/patterns/pattern-01.svg",
  "accent": "#829184",
  "accentName": "良渚玉青"
}
```

| 字段 | 用途 |
| --- | --- |
| `src` | 主图路径。使用 `/assets/...`；构建时会自动拼上 Vite base |
| `alt` | 无障碍与 SEO 替代文本；必须真实描述图像 |
| `kind` | `photograph`（实物照片）或 `illustration`（原创示意图） |
| `status` | `provided` 或 `placeholder`；首页与档案页会显示「造型示意」提示 |
| `note` | 图像来源或待替换说明 |
| `pattern` | 原创几何纹样 SVG 路径；不要放入他人纹样 |
| `accent` / `accentName` | IP 状态点、系列识别的小面积辅助色 |

当 `status: "placeholder"` 时，页面不会隐瞒占位状态；首页与档案都会显示说明。

## 3. `ip`

```json
"ip": {
  "name": "小玉",
  "englishName": "XIAO YU",
  "gender": "男",
  "role": "良渚灵韵 · 数字讲解人",
  "status": "ready",
  "portrait": "/assets/artifacts/yucong/poster.webp",
  "quote": "你好，我是小玉。我来自五千年前的良渚……",
  "intro": "小玉是良渚灵韵的文物数字讲解人……",
  "video": {
    "src": "/assets/artifacts/yucong/digital-human.mp4",
    "poster": "/assets/artifacts/yucong/poster.webp",
    "subtitles": "/assets/artifacts/yucong/subtitle.vtt",
    "aspectRatio": "704 / 1248",
    "duration": 21.8,
    "captionNote": "示例字幕，正式发布前请按最终口播校准。"
  },
  "transcript": "文字稿……",
  "transcriptNote": "文字稿依据项目提供档案整理……"
}
```

| 字段 | 用途 |
| --- | --- |
| `status` | `ready` 表示视频/形象已接入；`pending` 展示占位卡片 |
| `name` / `englishName` | IP 名称与英文名 |
| `gender` | 人物设定；当前界面不主动展示，保留用于后续内容与适配 |
| `role` | 角色身份，如「良渚灵韵 · 数字讲解人」 |
| `portrait` | 可选的头像或海报路径（当前首页不使用头像，视频模块使用 poster） |
| `quote` | 角色第一人称引语；展示在 IP 模块与详情 |
| `intro` | 角色介绍；数字人视频下方的说明 |
| `video` | 数字人视频的路径、封面、字幕、原始比例与时长。`video` 缺失时自动降级 |
| `video.captionNote` | 字幕/口播校对说明；示例字幕会在播放条下方提示 |
| `transcript` | 「展开完整讲解文字」内容，按空行分段落 |
| `transcriptNote` | 文字稿来源与免责声明 |
| `pendingNote` | `status: pending` 时展示的待接入说明 |

**视频规则**：播放器不会裁切 9:16 / 3:4 / 1:1 / 16:9 画面，使用 `object-fit: contain` 保持完整人物；不自动播放；切换 Tab 时暂停并保留播放进度。正式素材到位后，请同时替换 `src`、`poster` 与 `subtitles`。

## 4. 档案章节

```json
"sections": [
  {
    "id": "shape",
    "number": "03",
    "kicker": "FORM",
    "title": "器物之形",
    "subtitle": "外方内圆，方圆相合",
    "paragraphs": ["段落一", "段落二"],
    "processes": ["选料", "切割", "钻孔"],
    "quote": "馆藏档案中的一句原话或经确认的引文",
    "details": [
      {
        "src": "/assets/artifacts/yucong/detail-02.webp",
        "title": "局部 · 神人兽面纹",
        "caption": "说明文字",
        "alt": "无障碍描述"
      }
    ],
    "diagram": "square-circle",
    "diagramCaption": "外方内圆 · 结构示意"
  }
]
```

| 字段 | 用途 |
| --- | --- |
| `id` | 稳定锚点与样式变体键。当前支持 `shape`、`pattern`、`craft`、`meaning`，其他 `id` 使用通用正文布局 |
| `number` | 章节编号，按档案层级填写 |
| `kicker` | 英文题眉 |
| `title` | 章节中文标题 |
| `subtitle` | 次级题注 |
| `paragraphs` | 正文段落；仅写可确认的档案事实 |
| `processes` | 工艺步骤（用于「匠作之技」） |
| `quote` | 引文或档案中的关键句，**必须来自提供的档案** |
| `details` | 局部图像及题注（用于「纹饰之美」） |
| `diagram` | 目前仅 `square-circle`；展示原创几何结构图，并标注「几何结构示意 · 非测绘复原」 |
| `diagramCaption` | 结构图题注 |

没有某类信息时，直接省略对应章节或字段；组件会自动隐藏，不会编造内容。本次四件待接入文物没有编造任何考古事实。

## 5. `basicInfo` / `highlights` / `sources`

- `basicInfo` 使用博物馆展签式定义列表展示。每个条目只包含 `label` 与 `value`。不得填入未经确认的尺寸、年代或出土地点。
- `highlights` 的四个数字必须能在档案中找到出处。玉琮示例为：1986 年、8.9 厘米、6.5 千克、8 幅神人兽面纹。
- `sources` 至少应包含「项目提供档案」「图像与影像」「参考文献」三项；无参考文献时应明确写「待补充」。
- 当前玉琮的尺寸与出土信息对应「反山遗址出土的玉琮王」，已在档案中以 `basicInfoNote` 标明。其他文物不得套用这组数据。

## 6. 当前五件文物的完成度

| 序号 | 文物 | 中文名 | IP | 主视觉 | 数字人视频 | 档案 |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | 玉琮 | 玉琮 | 小玉 | 项目方实物图 | 项目方提供（已压缩） | 项目方提供的完整文字档案 |
| 02 | 陶袋足鬶 | 陶袋足鬶 | 陶陶 | 原创造型示意 SVG | 待接入 | 编纂中，不编造 |
| 03 | 嵌玉漆杯 | 嵌玉漆杯 | 漆瑶 | 原创造型示意 SVG | 待接入 | 编纂中，不编造 |
| 04 | 彩绘贯耳壶 | 彩绘贯耳壶 | 彩壶 | 原创造型示意 SVG | 待接入 | 编纂中，不编造 |
| 05 | 鱼鳍形足陶鼎 | 鱼鳍形足陶鼎 | 鼎禾 | 原创造型示意 SVG | 待接入 | 编纂中，不编造 |

> 02–05 的英文名称为当前工作译名，正式上线前请按博物院提供的名称替换。`contentStatus: "pending"` 时，页面只展示名称、IP 设定与「档案编纂中」说明，不呈现虚构的年代、尺寸与纹饰信息。
>
> 当前 `yucong/subtitle.vtt` 为演示用的示例字幕，正式发布前必须按最终口播重新校对；档案中已注明。

## 7. 新增或替换一件文物

1. 在 `public/assets/artifacts/<slug>/` 放入主视觉、局部图、视频、封面、字幕等文件。
2. 复制一份现有 JSON 为 `src/data/artifacts/<slug>.json`，修改字段与素材路径。
3. 在 `src/data/artifacts/index.ts` 中导入并加入 `rawArtifacts` 数组。
4. 如没有真实档案，保留 `contentStatus: "pending"`，只给名称、IP 与占位视觉，不填 `overview`、`basicInfo`、`sections`、`sources`。
5. 访问 `/artifact/<slug>` 检查首页、故事页、档案页、我的记忆、系列抽屉与信笺印章是否一致。
6. 如新增 `slug`，还需更新 README 中的 NFC URL 示例与「五件文物」相关说明。

## 8. 写作约束（重要）

- 不得虚构考古事实、文物编号、年代、尺寸、出土信息、收藏单位与学术结论。
- 不得把其他博物馆的同类型器物资料直接套用到当前文物。
- 没有确切纹饰资料时隐藏「纹饰之美」；没有视频时保留 IP 占位；没有实物图像时明确标注「造型示意」。
- 说明性文字可以使用克制、诗性的表达，但应当能与档案事实区分开；例如 `tagline`、`summary` 为展示文案，`overview`、`basicInfo`、`sections` 才是档案事实层。
- 引用他人文字与图像时，应补充授权与出处；当前 `sources` 中已为正式发布预留了位置。
- 源文件（docx、原始图片）保存在 `docs/source/`，方便溯源与校对。
