# 弥帧上课 · MixClassRoom Web 宣传端

基于开源项目 **MixClassRoom（弥帧上课）** 的 Web 宣传端。MixClassRoom 是「通用的 AI 辅助教学平台，10 图谱辅助快速建立课程，教师备课、上课、学生自学一体化平台」。

> **来源说明**：目标仓库 [`Be-a-Stone/MixClassRoom-web`](https://github.com/Be-a-Stone/MixClassRoom-web) 在创建时为空仓库（无分支与文件），仓库描述为「开源项目 MixClassRoom 的 web 宣传端」。本项目以上游主仓库 [`ben6byte/MixClassRoom`](https://github.com/ben6byte/MixClassRoom) 中公开的产品设计、功能清单、界面图册与交互评审稿为依据实现，未引入上游未涉及的功能。

## 技术选型

| 项 | 选择 | 理由 |
| --- | --- | --- |
| 框架 | Vue 3（`<script setup>` 组合式 API） | 上游主仓库前端同为 Vue/React 生态；宣传端以展示和状态演示为主，组件化便于拆分 6 个页面 |
| 构建 | Vite 6 | 零配置、启动快；静态资源直接放 `public/`，构建产物为纯静态文件，可直接托管 |
| 路由 | vue-router 4（hash 路由） | 纯静态托管无需服务端重写；`#/gallery?chapter=3` 这类直达链接与上游 `?chapter=` 约定一致 |
| 样式 | 原生 CSS + 设计令牌（`src/styles/base.css`） | 令牌值直接取自上游 `ui.css` / `demo-v2` / `gallery.html`（主色 `#5747dd`、深色 `#152c3e`、浅底 `#f4f6fa` 等），不引入额外 UI 库 |
| 图形 | 内联 SVG 矢量（书店对话两帧、机位轴线图） | 移植自上游 `docs/ui/lesson-043/src/art.js` 的 `film()` / `axis()`，保证控屏演示与评审稿一致 |
| 数据 | 随包打包的静态 JSON / ES 模块 | 演示数据来自上游公开设计资料（78 张界面图索引、10 章流程、49 条图谱关系、10 项功能），无后端、无真实模型调用 |
| 接口约定 | `src/services/contentApi.js` + `storage.js` | 与上游 `prototype/js/services/mockApi.js` 一致：请求返回 `{ ok: true, data }` 或 `{ ok: false, error: { type, message } }`，演示交互可落到 `localStorage` |

## 如何启动项目

环境要求：Node.js ≥ 18（开发时使用 v22.19.0）与 npm。

```sh
# 1. 安装依赖
npm install

# 2. 启动开发服务器（默认 http://127.0.0.1:5173）
npm run dev

# 3. 构建静态产物到 dist/
npm run build

# 4. 本地预览构建产物
npm run preview

# 5. 静态自检（数据完整性、素材存在性、页面关键内容）
npm run check

# 6. 浏览器冒烟（需先 build；使用本机 Edge/Chrome 无头模式逐路由检查渲染）
npm run smoke
```

> 构建产物使用相对路径（`base: './'`）与 hash 路由，`dist/` 可直接部署到任意静态站点或子路径下。

## 页面与已实现功能清单

| 路由 | 页面 | 已实现内容（对应上游设计依据） |
| --- | --- | --- |
| `#/` | 首页 | 宣传首屏（定位、两个主 CTA、主视觉图与图注）、数据看点、**四条路线**（教师 / 学生跟课 / 完全自学 / 课程共建）、**十类图谱**、**十章教学流程**时间线、功能总览摘要、代表界面预览、演示入口、底部 CTA |
| `#/features` | 功能总览 | F01–F10 十项功能卡片（编号、相关图号、摘要、说明、代表界面图与入口）、新增评审状态 N01–N08 对照表、需要团队共同遵守的 6 条产品约束 |
| `#/demo` | 功能界面演示 | 还原 `demo-v2` 离线交互页：5 条角色路线（全流程 / 教师 / 学生跟课 / 完全自学 / 知识共建）、10 章章节栏（序号、名称、时间）、故事面板（角色行、结果框、拟解说词、对应界面）、右侧手机样机逐章交互示例（建课、导入资源、加入班级 N01/N02、学情诊断、备课与课前 N03、课堂联动、后测与课后、批改与复盘、完全自学 N04、知识共建 N05–N08）、总览对话框（四条路线跳转 + 第 3 次课 90 分钟时间表）、复位、`?chapter=1..10` 直达 |
| `#/gallery` | 界面图册 | 78 张界面图（70 张 043 评审图 + 8 张 N 系列新增图）、章节筛选（01–10 章，支持 `?chapter=N`）、设备筛选、关键词搜索、图号徽章、灯箱大图（← → Esc 切图、计数、试走本章跳 /demo）、空状态与响应式网格 |
| `#/classroom` | 课堂控屏 | 还原 `lesson-043` 控屏样机：16:9 教室大屏公开画面（讨论要点 / 公开提问 / 临时广播 / 片段播放 / 小组实践）、教师手机 5 个 tab（播放 · 揭示 · 学情 · 助教 · 指导）、10 个要点按点击顺序揭示（先 07 人物视线再 02 轴线规则）、学情与助教草案不影响大屏、助教确认后公开投送、分组私信、临时广播与恢复原环节、断线保留最后一帧与重连校对、操作日志、三端对照/大屏缩略图、复位 |
| `#/graphs` | 课程图谱 | 十类图谱关系说明（工作链 / 专业链 / 知识 / 课程 / 实施 分组）、fig1/fig2 配图、三条链（工作链 / 课程链 / 诊断链）、读图说明 4 条、49 条关系清单（搜索 + 口径筛选 沿用/细化/建议）、传播与策划专业课程分工示例表 |
| `#/about` | 关于项目 | 项目定位、设计依据与来源、已实现内容、技术选型、当前边界与尚未覆盖部分、上游与目标仓库链接 |

## 目录结构

```
├─ index.html
├─ package.json / vite.config.js
├─ scripts/check.mjs          静态自检脚本
├─ public/assets/
│  ├─ ui/lesson-043/          70 张 043 评审界面图（上游原图）
│  ├─ ui/demo-v2/             8 张 N01–N08 新增界面图（上游原图）
│  ├─ graphs/                 fig1.png / fig2.png（十类图谱关系图）
│  ├─ review/                 demo-v2.pdf / review-043.pdf（评审册）
│  └─ kickoff-home.png
└─ src/
   ├─ main.js / App.vue / router.js
   ├─ styles/base.css          设计令牌与通用类
   ├─ data/                    upstream.json / features.js / graphs.js
   ├─ services/                contentApi.js（静态内容接口）/ storage.js（本机存储与 {ok,data} 约定）
   ├─ components/              SiteHeader / SiteFooter 与各页面子组件（demo/ gallery/ classroom/ graphs/ home/）
   └─ pages/                   HomePage / FeaturesPage / DemoPage / GalleryPage / ClassroomPage / GraphsPage / AboutPage
```

## 尚未覆盖 / 需要确认的部分

- **目标仓库为空**：`Be-a-Stone/MixClassRoom-web` 没有任何既有页面、设计稿或接口约定，页面结构与交互依据全部取自上游 `ben6byte/MixClassRoom`。如后续该仓库补充了自有设计，应以新设计为准再对齐。
- **仅 Web 宣传端**：README 中提及的本机体验入口（`prototype/` 教师工作台三栏备课与插件宿主、`examples/student/` 学生端、`examples/lesson/` 课堂小样、`examples/kickoff/` 教学工作和云站、`examples/graphs/` 十图交互、`docs/ui/lesson-043` 全片方案与界面图册导出）属于上游开发/联调内容，**未在宣传端实现**，仅以界面图与演示形式在 `/gallery`、`/demo`、`/classroom` 中呈现。
- **无真实后端**：所有交互均为前端模拟状态（虚构师生、预设数据、规则问答），不调用真实模型、微信/视频号导入、校园身份、语音识别或外部教学系统；不包含上游联测站的邀请码登录与 SQLite 同步。
- **演示状态边界**：`demo-v2` 的 PRINT 评审册导出、`lesson-043` 的 PDF/分镜导出与批注保存未实现；`/demo`、`/classroom` 的交互状态只保存在当前页面（`/classroom` 可复位），不会跨设备同步。
- **素材来源**：界面图与评审册 PDF 为上游仓库公开设计图（虚构身份与样例数据），版权归上游项目所有；若对外正式发布，建议先确认上游授权与素材使用范围。
- **尚未确认**：产品名称是否沿用「弥帧上课 / MixClassRoom」、是否需要接入真实后端或轻量统计、是否部署到 GitHub Pages 等具体托管环境（当前构建已按静态相对路径准备好）。
