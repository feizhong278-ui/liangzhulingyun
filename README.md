# 良渚灵韵 · 时光印记

**LIANGZHU · IMPRINTS OF TIME**

[![Deploy to GitHub Pages](https://github.com/feizhong278-ui/liangzhulingyun/actions/workflows/deploy.yml/badge.svg)](https://github.com/feizhong278-ui/liangzhulingyun/actions/workflows/deploy.yml)

> 一器藏千年，一念存时光。  
> 穿越五千年的文明，珍藏属于你的记忆。

良渚灵韵是一套以良渚文化为源头、以个人记忆为情感落点的数字文创网站原型。它是设计学硕士毕业设计《文化基因视角下良渚博物院文创设计研究》的数字体验部分，也是一套可以直接运行、替换内容并部署的作品级前端项目。

网站用「NFC 实体文物记忆卡 → 专属数字文物空间 → 个人记忆时间轴 → 时光信笺」串联起文物文化传播与当代个人情感。当前第一版以 **玉琮 / 小玉** 为完整样板，其余四件文物使用同一套数据驱动的设计系统与功能组件。

线上地址：**https://feizhong278-ui.github.io/liangzhulingyun/**  
当前为 GitHub Pages 静态部署版本；AI 信笺使用演示模式，个人记忆保存在本机浏览器。

> **2026 视觉重构**：首页改为「暗色夯土展柜」，故事页以局部图与深色屏幕推进到纸本档案，记忆页改为「暖纸上的私人信笺」。所有业务路由、数据结构、IndexedDB schema 与 AI 协议保持不变。设计细节见 [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md)。

![良渚灵韵首页](docs/screenshots/01-home-mobile.jpg)

## 视觉设计

- **首页 · 安静展柜**：夯土墙、局部柔光与低透明度纹样承托玉琮；标题、进入箭头和底部展签形成非对称的展陈节奏，首次打开仍保留品牌开场。
- **文物故事 · 从暗到亮**：上方是器物的局部特写与宋体展签，数字 IP 讲解收进深色屏幕；向下经过页面渐隐，进入纸本的文物文化档案。
- **我的记忆 · 纸上来信**：以旧纸纹理、方形圆环节点与一枚旋转的信笺作为情感焦点；创建入口保持开放，时光信笺邀请不再使用深色横幅。
- **图形系统**：玉琮的「外方内圆」进入入口箭头、播放钮、关闭按钮、时间轴节点、单选项、空状态、应用图标和信笺方印。
- **色彩与材质**：低饱和暗赭、墨金、烟玉与旧纸；重新生成手工纸纤维与夯土分层纹理，并以柔和接触阴影替代重投影。
- **字体**：中文层级改为汇文明朝体（一级栏目、文化引言）、思源宋体 Medium（二级栏目、文物名称）、思源宋体 Regular（档案正文）、思源黑体 Regular / Medium（导航、参数、辅助说明、功能按钮）；英文随所在角色使用思源宋体或思源黑体。

## 当前完成度

- 三个主要页面：**首页 / 文物故事 / 我的记忆**；其余功能通过 Tab、弹层、抽屉、全屏查看完成。
- **五件文物**的路由与内容配置：玉琮、陶袋足鬶、嵌玉漆杯、彩绘贯耳壶、鱼鳍形足陶鼎。
- 玉琮使用项目方提供的真实图像、档案文字、Logo 与数字人视频；其余四件为明确标注的原创示意图和「档案编纂中」状态，不编造考古事实。
- 首页具有 1.45 秒品牌开场、文物呼吸、环境光、系列抽屉与两个开放式入口。
- 故事页有 **数字 IP 讲解** 与 **文物文化档案** 两个 Tab；支持自定义视频播放器、比例自适应、字幕开关、全屏、原生控件回退、暂停保留进度。
- 玉琮档案以博物馆展签与艺术画册式排版呈现 7 个章节，含基础档案、局部图、结构示意、资料来源，支持图片缩放查看。
- 我的记忆支持文字、图片、视频记录；图片压缩、顺序调整、逐项说明、草稿自动保存、IndexedDB 持久化、编辑、删除与全面空/错误状态。
- **时光信笺**支持四种信笺类型、四种文案风格、演示模式与远程 AI 模式、用户同意后才发送、文字编辑、保存、重新生成、高清长图导出。
- 支持个人记忆 HTML 记忆册导出、完整 JSON 备份、备份导入与清空本机数据。
- 支持 NFC 卡片唯一编号查询参数、本机卡片绑定、系列抽屉与卡片状态提示。
- 全站响应式适配手机 / 平板 / 桌面，含安全区、减少动态效果偏好、低性能设备降级。

## 业务预览

设计稿可在 `docs/screenshots/` 查看（截图中的个人记忆为验收用测试数据，不会内置到项目中）：

| 页面 | 截图 |
| --- | --- |
| 首页（手机） | [01-home-mobile.jpg](docs/screenshots/01-home-mobile.jpg) |
| 故事页 · 数字人视频（桌面） | [02-story-ip-desktop.jpg](docs/screenshots/02-story-ip-desktop.jpg) |
| 档案页（桌面） | [03-archive-desktop.jpg](docs/screenshots/03-archive-desktop.jpg) |
| 我的记忆（手机） | [04-memory-mobile.jpg](docs/screenshots/04-memory-mobile.jpg) |
| 时光信笺（手机） | [05-letter-mobile.jpg](docs/screenshots/05-letter-mobile.jpg) |
| 首页（桌面） | [06-home-desktop.jpg](docs/screenshots/06-home-desktop.jpg) |
| 待接入文物的占位状态 | [07-home-placeholder-mobile.jpg](docs/screenshots/07-home-placeholder-mobile.jpg) |
| 我的记忆 · 信笺（桌面） | [08-memory-letter-desktop.jpg](docs/screenshots/08-memory-letter-desktop.jpg) |
| 故事页 · 器物开场（桌面） | [09-story-hero-desktop.jpg](docs/screenshots/09-story-hero-desktop.jpg) |

## 技术栈

- **React 19 + TypeScript 5.8 + Vite 7**
- 原生 CSS 变量设计系统（不使用 Tailwind；颜色、字号、间距、圆角、动效统一在 tokens 中管理）
- **IndexedDB**（`idb`）保存记忆、媒体、信笺和草稿
- 自托管字体：Noto Serif SC、Noto Sans SC（Fontsource 变量字体）与汇文明朝体本地子集（`src/assets/fonts/huiwen-mincho.woff`，719KB）
- Lucide 线性图标 + 原创 SVG 文化几何标记、入口图标与四件器物的造型示意
- Canvas 2D 生成 2400px 高的 3:4 可扩展信笺图片
- Node.js 服务器端 AI 代理（本地 `server/letter.mjs`、Vercel `api/letter.js`），密钥仅在服务端环境变量中

## 本地运行

环境：Node.js ≥ 20.19（已在 Node 26.12 上验证），npm。

```bash
npm install
npm run dev
```

打开：

```text
http://127.0.0.1:5173/artifact/yucong
```

常用路由：

```text
/artifact/yucong                 首页
/artifact/yucong/story           文物故事
/artifact/yucong/memory          我的记忆
/artifact/taogui                 其他四件文物同理
```

生产构建与本地预览：

```bash
npm run build
npm run preview
```

> 构建默认 base 为 `/`。如部署在 GitHub Pages 的 `/liangzhulingyun/` 子路径下，构建与预览都必须带同一个 `VITE_BASE`：
>
> ```bash
> VITE_BASE=/liangzhulingyun/ npm run build
> VITE_BASE=/liangzhulingyun/ npm run preview
> ```

### 可选：开启远程 AI 模式

默认是 **演示模式**，不会联网。需要接入 DeepSeek 时：

1. 复制 `.env.example` 为 `.env.local`，设置 `VITE_AI_MODE=remote` 与 `DEEPSEEK_API_KEY`。
2. 终端 A 运行 `npm run api`（本地 8787 端口）。
3. 终端 B 运行 `npm run dev`（Vite 将 `/api` 代理到本地 API）。
4. 细节与 Vercel 部署方式见 [docs/AI-SERVICE.md](docs/AI-SERVICE.md)。

**永远不要把 API Key 写进前端代码或 `VITE_*` 变量。**

## 项目结构

```text
.
├── public/
│   └── assets/
│       ├── brand/                 Logo、分享图、应用图标
│       ├── patterns/              原创几何纹样
│       ├── textures/              夯土、纸张、颗粒
│       └── artifacts/
│           ├── yucong/            实物图、局部图、视频、封面、字幕、头像
│           └── taogui/, qibei/, caihu/, taoding/
├── src/
│   ├── components/                视频、档案、时间轴、编辑器、信笺、备份、图片查看等
│   ├── context/                   文物上下文与系列抽屉
│   ├── data/
│   │   ├── options.ts             心情、信笺类型与风格
│   │   └── artifacts/             五件文物的 JSON 配置
│   ├── hooks/                     useObjectUrl、useDocumentMeta
│   ├── pages/                     首页、故事页、我的记忆、404
│   ├── services/                  IndexedDB、媒体处理、身份、AI 信笺
│   ├── styles/                    tokens、base、shared、页面样式
│   ├── types/                     数据接口
│   └── utils/                     日期、素材路径、信笺画布、记忆导册
├── server/                        本地 AI 代理与共享核心
├── api/letter.js                  Vercel Serverless Function
├── docs/                          设计规范、内容规范、素材、AI、NFC、验收
├── .github/workflows/deploy.yml   GitHub Pages 自动部署
├── netlify.toml                   Netlify 构建与 SPA 重写
├── vercel.json                    Vercel 构建、函数与 SPA 重写
├── scripts/copy-404.mjs           生成 GitHub Pages 404 回退
```

## 内容与素材如何替换

### 文物档案（无需改组件）

内容全部位于 `src/data/artifacts/*.json`。完整示例是 [`src/data/artifacts/yucong.json`](src/data/artifacts/yucong.json)，字段解释见 [docs/ARTIFACT-CONTENT.md](docs/ARTIFACT-CONTENT.md)。

最小推荐流程：

1. 替换 `public/assets/artifacts/<slug>/` 里的图片、视频、封面、字幕。
2. 在对应 JSON 中修改 `visual`、`ip`、`overview`、`basicInfo`、`sections`、`sources`。
3. 保留 `contentStatus: "pending"` 时页面不会展示任何虚构档案；素材齐全后再改为 `"complete"`。
4. 若从「示意」升级为「实物」：把 `visual.kind` 改为 `"photograph"`，`visual.status` 改为 `"provided"`，并更新 `alt` 与 `note`。
5. 新素材命名、压缩要求、视频规格见 [docs/ASSET-GUIDE.md](docs/ASSET-GUIDE.md)。

> 02–05 的英文名称是当前工作译名；正式发布前请以博物院提供的名称为准。所有待接入器物没有编造年代、尺寸、纹饰或学术结论。

### 视频与字幕

- 视频路径：`ip.video.src`；封面：`ip.video.poster`；字幕：`ip.video.subtitles`（可选，当前未配置）。
- 视频比例可为 9:16、3:4、1:1、16:9；`aspectRatio` 只是预占位，实际播放时会读取 `videoWidth / videoHeight`。当前小玉正式视频为 3:4、约 45 秒。
- 当前不再使用演示字幕；正式字幕待项目方提供。
- 视频播放器完整规格与替换步骤见 [docs/ASSET-GUIDE.md](docs/ASSET-GUIDE.md)。

### 个人记忆

- 全部在本机浏览器中：IndexedDB 保存媒体 Blob 与信笺，localStorage 只保存匿名本机 ID、卡片绑定和开场会话标记。
- 不使用 localStorage 存 Base64 大文件。
- 图片压缩：长边上限 2200px，缩略图 720px；单张上限 20MB，每条最多 9 张。
- 视频：单条上限 1 段、80MB、3 分钟；预先提示，保存中存储空间不足会给出明确错误。
- 导出：从记忆详情导出可打印的 `.html` 记忆册；从「整理与备份」导出完整 `.json` 备份（含图片/视频/信笺）。
- 关于本地数据丢失与备份的提醒在界面和 [docs/NFC-PRIVACY.md](docs/NFC-PRIVACY.md) 中都有说明。

## 部署方法

### GitHub Pages（已上线）

1. 本项目位于仓库 `feizhong278-ui/liangzhulingyun`，线上地址见页首。
2. 仓库 **Settings → Pages → Build and deployment** 已选择 **GitHub Actions**；在另一仓库首次部署时也需要同样设置。
3. 默认分支推到 `main`（或 `master`）后，工作流 `Deploy 良渚灵韵 to GitHub Pages` 会自动构建。
4. 工作流会将 `VITE_BASE` 设置为 `/<repository-name>/`，并自动生成 `404.html` 作为 SPA 深链回退。
5. 访问 `https://<用户名>.github.io/<repository-name>/artifact/yucong`。

> 如果使用自定义域名，或部署到 `用户名.github.io` 用户站，把工作流里的 `VITE_BASE` 改为 `/`。
>
> GitHub Pages 是纯静态托管，**远程 AI 不可用**；请使用默认演示模式，或部署到带函数能力的平台（如 Vercel）。

本项目当前已通过 GitHub Actions 发布，线上地址为 `https://feizhong278-ui.github.io/liangzhulingyun/`。推送新的提交到 `main` 会自动重新构建并发布。

替换前的旧 README 已保存为 [docs/legacy/README-original.md](docs/legacy/README-original.md)。

> GitHub Pages 对 `/artifact/...` 这类直接深链会先以 404 状态返回同内容的 `404.html`，随后应用在浏览器端完成路由；页面本身是可访问的。根路径 `/liangzhulingyun/` 返回 200。若需要全部路由返回 200，可部署到支持重写的 Vercel/Netlify，或改用哈希路由。

### Vercel（推荐用于远程 AI）

1. 导入仓库，框架选择 Vite（配置已包含 `vercel.json`）。
2. Build Command：`npm run build`，Output Directory：`dist`。
3. 设置服务端环境变量：`DEEPSEEK_API_KEY`、可选 `DEEPSEEK_MODEL`、`DEEPSEEK_BASE_URL`。
4. 将 `VITE_AI_MODE` 设为 `remote`（公开变量，不是密钥）。
5. 部署；`/api/letter` 自动作为 Serverless Function 提供。

### Netlify

- Build：`npm run build`；Publish：`dist`；`netlify.toml` 已配置 SPA 重写。
- AI 远程模式需要额外接入函数/自建 API；静态部署使用演示模式即可。

### 其他静态平台

- 可设置 `base`；当前通过 `VITE_BASE` 构建。
- 需要有 SPA 回退（`404.html` 或重写全部路径到 `index.html`）。

## 原型阶段与正式上线功能的区别

| 能力 | 当前原型 | 正式上线需要 |
| --- | --- | --- |
| 用户身份 | 本机匿名 `ownerId` | 登录/认证体系（OAuth、手机号等） |
| 个人记忆存储 | 浏览器 IndexedDB | 服务端数据库 + 私有对象存储 |
| 数据隔离 | 同一浏览器共享本机档案 | 服务端按用户授权，严格隔离 |
| 跨设备同步 | 不支持，需手动导出/导入 JSON | 云端同步 |
| NFC 卡片 | URL 查询参数 + 本机绑定显示 | 卡片注册、服务端 UID 校验/认领、权限绑定 |
| AI 信笺 | 演示模式或本地/ Vercel 代理 | 认证、限流、内容审核、计费与监控 |
| 图片/视频 | 本地处理与本地 Blob | 服务端转码、CDN、病毒扫描与配额 |
| 信笺导出 | 浏览器 Canvas 生成 2400px JPEG | 可按需增加 PDF/邮件/打印服务 |
| 数据备份 | JSON 下载、合并导入 | 定时备份、版本历史、账户级导出 |
| 统计与分析 | 无 | 合规的匿名统计（需告知用户） |
| 字幕 | 演示字幕 | 正式口播校对、多语言可选 |

**原型阶段可以可靠工作的部分**：三页导航与浏览器返回、五件文物路由、玉琮视频播放、字幕开关、档案阅读、图片缩放、记忆增删改、草稿、刷新持久化、信笺生成/保存/导出、备份导出/导入、系列抽屉、卡片查询参数。  
**正式上线前必须补齐的部分**：用户认证、服务端存储、卡片注册、访问权限、隐私合规、AI 限流与审核。

## 当前尚未接入的功能

- 用户登录、账号体系、服务端记忆库、跨设备同步。
- 实体 NFC 卡片的服务端注册、真伪校验与用户认领。
- 02–05 四件文物的真实实物图像、IP 立绘与数字人视频。
- 玉琮的最终口播字幕校对；当前为示例 VTT。
- 官方英文名称与官方英文内容版本。
- AI 对图片/视频的理解；当前明确只使用文字。
- 摄像头实时录制（当前使用系统文件选择器的 `capture` 能力，可在支持的手机上调用摄像头拍照/录像）。
- 服务端视频转码、CDN、断点上传与文件病毒扫描。
- 真实 AI 服务的限额、滥用防护、内容审核、日志脱敏与计费。
- 离线 Service Worker / PWA 缓存（当前有 manifest 与图标，但未注册 Service Worker）。
- 管理后台 / CMS：内容修改目前直接编辑 JSON 与素材文件。
- 评论、点赞、粉丝、排行榜：本项目有意不做这些社交功能。
- 多语言切换：当前界面为中文，英文只承担档案识别与版式节奏；汇文明朝体子集、思源宋体与思源黑体的回退链已配置。

## 质量验收

已在本机 Chrome 中实际运行并检查：

- 视口：**360×800、375×812、390×844、430×932、768×1024、1440×900**。
- 页面：首页（玉琮/待接入文物）、故事页两个 Tab、档案页、我的记忆、我的记忆弹层、备份与信笺。
- 横向溢出：上述页面与弹层在所有验收尺寸下均无横向溢出；2026 视觉重构后再次检查 360×800、375×812、390×844、430×932、768×1024、1024×768、1440×900。
- 首页：开场动画、跳过、同一 session 不重复、系列切换、两个入口跳转、浏览器前进/后退；2026 重构后复核开场与低性能降级。
- 视频：播放/暂停、进度、静音、全屏/原生回退代码路径、字幕开关、切换 Tab 暂停并保留播放时间。
- 档案：章节锚点、目录高亮、局部图、全屏图片查看、放大/缩小。
- 图片查看器：放大、拖动、双击、缩放限制与键盘 Esc。
- 记忆：文字+图片、图片+视频、草稿保存/恢复、保存/编辑/删除、刷新后恢复、时间轴分组与展开。
- 信笺：演示模式、远程模式（通过本地 mock AI 服务验证）、用户同意门禁、生成、编辑、保存、查看、重新生成入口、导出 JPEG。
- 备份：完整备份 JSON 导出、清空、在全新浏览器导入恢复、HTML 记忆册导出。
- 构建：`VITE_BASE=/liangzhulingyun/` 的子路径构建与深链访问；自托管字体、图片、视频路径正确。
- 视觉重构：五件文物的首页、故事页与记忆页均已截图人工复核；首页与数字 IP 屏幕采用新的展柜光色，记忆页采用纸本信笺；应用图标、纸张/夯土纹理、分享图与信笺画布同步新色系。
- 网络/控制台：无脚本错误；除视频在隐藏 Tab 时可能被浏览器取消的预加载请求外，无 4xx/5xx。

> 验收使用自动化 Playwright 流程与人工截图双轨；没有把验收用的个人测试数据写入项目初始状态。

## 设计与内容文档

- [设计规范](docs/DESIGN-SYSTEM.md)
- [文物内容配置](docs/ARTIFACT-CONTENT.md)
- [素材与替换指南](docs/ASSET-GUIDE.md)
- [AI 服务接口](docs/AI-SERVICE.md)
- [NFC 链接与隐私架构](docs/NFC-PRIVACY.md)
- [原始素材档案](docs/source/README.md)

## 素材与许可

- 玉琮图像、玉琮档案原文、品牌「良渚灵韵」Logo 与数字人视频由项目方提供；原始文件保存在 `docs/source/`，权利归项目方所有。
- 玉琮主图、局部图、封面与优化后的视频是对项目方素材的裁切、压缩与转码；未替换为其他馆藏素材。
- 其他四件文物的矢量造型、入口图标、玉琮几何标记、结构示意图、纸张/夯土/颗粒纹理均为本项目原创生成或设计，明确标注为示意，不作为考古测绘、纹样复原或实物替代。
- 字体：Noto Serif SC、Noto Sans SC（SIL Open Font License，通过 `@fontsource-variable/*` 自托管）；汇文明朝体由项目方提供，授权以项目方与字体权利人的约定为准。完整 OTF 保存在 `docs/source/fonts/`，上线使用覆盖站内文案的 1017 个汉字 + ASCII 子集，新增文案若缺少字形自动回退到思源宋体。
- 图标：Lucide（ISC License）。
- 除上述自托管字体与图标库外，页面没有引用外部网络图片、字体或第三方图像素材。
