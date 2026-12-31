<script setup>
const UPSTREAM_REPO = 'https://github.com/ben6byte/MixClassRoom'
const TARGET_REPO = 'https://github.com/Be-a-Stone/MixClassRoom-web'

const sources = [
  {
    doc: 'README.md · 当前边界',
    from: 'ben6byte/MixClassRoom',
    use: '项目定位、四条路线、十章流程、本机体验表与边界口径。本宣传端文案尽量沿用原文。',
  },
  {
    doc: 'docs/product/FEATURES.md',
    from: '功能、证据与边界',
    use: 'F01–F10 功能对照与 Y 编号、验收口径；功能总览与首页功能卡片据此整理。',
  },
  {
    doc: 'docs/product/demo-v2/',
    from: '弥帧上课-功能界面演示（待评审）',
    use: '四条路线表、10 章拟拍时间表、拟解说、78 张图册（70 张既有 + 8 张新增 N 编号）。',
  },
  {
    doc: 'docs/ui/lesson-043/',
    from: '043 ·《微电影编导》多端评审稿',
    use: '70 张多端设计图与课堂控屏的 16:9 回看、自由揭示、私密统计、AI 拟题等交互脚本。',
  },
  {
    doc: 'docs/ui/system-040/screens.md',
    from: '040 · 截图 040',
    use: '早期实际原型截图与功能清单，用于说明历史沿革；与 043 布局、示例数值可能不同。',
  },
  {
    doc: 'examples/graphs/README.md',
    from: '十类图谱关系说明',
    use: '行业、岗位、专业、能力、知识、课程能力、技能、素质、思政、问题十类图谱定义与三条链路。',
  },
  {
    doc: 'prototype/ · examples/kickoff/',
    from: '教师工作台与团队入口',
    use: '教师工作台、三栏备课、发布检查与受邀联测的说明；宣传端只引用其设计口径，不复刻完整功能。',
  },
]

const pages = [
  { to: '/', name: '首页', route: '/', desc: '宣传主页：Hero 主视觉、数字看点、四条路线、十类图谱、十章教学流程、功能与界面先看、本机演示入口。' },
  { to: '/features', name: '功能总览', route: '/features', desc: '10 项功能 F01–F10 卡片，含对应图号、入口与验收口径。' },
  { to: '/demo', name: '功能演示', route: '/demo', desc: '按 10 章切换的交互演示，对照每章教师、学生、AI 与结果，按角色推进。' },
  { to: '/gallery', name: '界面图册', route: '/gallery', desc: '78 张界面图，按章节与角色筛选、搜索，点击放大与左右键切图。' },
  { to: '/classroom', name: '课堂控屏', route: '/classroom', desc: '教师手机与公开大屏并排的控屏演示：自由揭示、学情、私信、临时广播与断线恢复。' },
  { to: '/graphs', name: '课程图谱', route: '/graphs', desc: '十类图谱与关系清单，沿箭头读动词、理解基数与状态口径。' },
  { to: '/about', name: '关于项目', route: '/about', desc: '本页：项目定位、设计依据、已实现内容、技术选型与边界。' },
]

const tech = [
  { k: '框架', v: 'Vue 3（<script setup> 单文件组件）' },
  { k: '构建', v: 'Vite 6，静态资源随项目打包' },
  { k: '路由', v: 'vue-router 4，hash 路由（#/path），便于静态托管' },
  { k: '样式', v: '原生 CSS 设计令牌（base.css 中的 --ink / --accent / --mint 等）与 scoped 样式，无 UI 组件库' },
  { k: '示意', v: 'SVG 矢量示意与本地 PNG 界面图，无外部字体或 CDN 依赖' },
  { k: '数据', v: '随包静态数据（features.js / graphs.js / upstream.json），经 contentApi 以 mockRequest 返回' },
  { k: '后端', v: '无后端、无模型调用、无真实账号；演示状态只保存在当前浏览器，刷新即复位' },
]

const boundaries = [
  '「能打开页面」「本地脚本可操作」「真实设备和服务实测」「产品通过评审」分别记录，互不推定。',
  '没有真实模型、微信、视频号导入、校园身份、正式语音识别与外部教学系统接入；正式教学资料、真实学生数据、正式知识库或视频成片均不在此。',
  'demo 与评审图使用虚构身份（王老师、李晨等）与预设数据；图册中的课堂联动为同页模拟，真实手机配对、控制权切换、重连与投屏需联机验收。',
  '完整教师工作台、备课桌面、学生端、教务后台等未在宣传端实现；教务后台在上游为设计稿。',
  '043 属于待评审的产品设计，040 记录了较早的实际原型，二者可能使用不同布局与示例数值；设计建议、学生助手和作品评价在上游使用本机规则。',
  '本宣传端仅包含宣传展示与前端交互演示，不提供真实班级、通知、评分或数据持久化。',
]
</script>

<template>
  <main class="about-page">
    <header class="page-head">
      <div class="shell">
        <span class="eyebrow">关于项目</span>
        <h1>弥帧上课（MixClassRoom）Web 宣传端</h1>
        <p>
          开源项目 MixClassRoom 的 web 宣传端：把上游的界面评审稿、功能演示方案与十类图谱整理成可直接浏览的静态宣传页面。
        </p>
        <div class="head-tags">
          <span class="tag">宣传展示</span>
          <span class="tag mint">前端交互演示</span>
          <span class="tag warn">虚构数据 · 无后端</span>
        </div>
      </div>
    </header>

    <div class="shell body">
      <!-- 01 项目定位 -->
      <section class="card block" aria-labelledby="about-pos">
        <div class="block-head">
          <span class="num">01</span>
          <h2 id="about-pos">项目定位</h2>
        </div>
        <blockquote class="quote">
          “通用的 AI 辅助教学平台，10 图谱辅助快速建立课程，教师备课、上课、学生自学一体化平台。”
          <cite>—— 上游 README.md</cite>
        </blockquote>
        <p>
          以《微电影编导》的双人对话为例，在同一个任务里对照教师备课、学生跟课、实践、反馈和自主学习。上游仓库收录可运行的本地演示、界面评审稿与开发协作规则；本仓库定位为
          <b>「开源项目 MixClassRoom 的 web 宣传端」</b>，仅包含宣传展示与前端交互演示，使用虚构数据，没有后端。
        </p>
        <ul class="inline-facts">
          <li><span>产品名</span><b>弥帧上课 · MixClassRoom</b></li>
          <li><span>仓库定位</span><b>开源项目 MixClassRoom 的 web 宣传端</b></li>
          <li><span>目标仓库</span><b>Be-a-Stone/MixClassRoom-web（空仓库起步）</b></li>
          <li><span>数据口径</span><b>虚构身份与预设数据，沿用上游公开设计资料</b></li>
        </ul>
      </section>

      <!-- 02 设计依据与来源 -->
      <section class="card block" aria-labelledby="about-src">
        <div class="block-head">
          <span class="num">02</span>
          <h2 id="about-src">设计依据与来源</h2>
        </div>
        <p>
          当前上游仓库 <b>MixClassRoom-web</b> 为空，本项目依据其上游设计资料
          <a :href="UPSTREAM_REPO" target="_blank" rel="noopener noreferrer">ben6byte/MixClassRoom</a>
          实现。下列文档与图片均来自上游公开仓库，本宣传端只作整理、引用与展示。
        </p>
        <div class="table-wrap">
          <table class="src-table">
            <thead>
              <tr>
                <th scope="col">资料</th>
                <th scope="col">出处</th>
                <th scope="col">在本宣传端的使用</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="s in sources" :key="s.doc">
                <td><code>{{ s.doc }}</code></td>
                <td>{{ s.from }}</td>
                <td>{{ s.use }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="note">
          <span class="tag ink">资料使用范围</span>
          文案与数据仅摘录上游公开设计资料（README、FEATURES、demo-v2、lesson-043、system-040、examples/graphs、prototype 说明），不引入外部或真实教学数据。图片归属上游 MixClassRoom
          项目：78 张界面图由 043 多端评审稿的 70 张设计图与 demo-v2 新增的 8 张 N 编号图组成，首页与各页仅作宣传展示。
        </p>
      </section>

      <!-- 03 已实现内容 -->
      <section class="card block" aria-labelledby="about-done">
        <div class="block-head">
          <span class="num">03</span>
          <h2 id="about-done">已实现内容</h2>
        </div>
        <p>本宣传端提供以下页面，均使用 hash 路由，可直接静态托管：</p>
        <div class="page-grid">
          <router-link v-for="p in pages" :key="p.to" :to="p.to" class="page-item">
            <span class="page-route mono">{{ p.route }}</span>
            <strong>{{ p.name }}</strong>
            <small>{{ p.desc }}</small>
          </router-link>
        </div>
      </section>

      <!-- 04 技术选型 -->
      <section class="card block" aria-labelledby="about-tech">
        <div class="block-head">
          <span class="num">04</span>
          <h2 id="about-tech">技术选型</h2>
        </div>
        <dl class="tech-list">
          <div v-for="t in tech" :key="t.k" class="tech-row">
            <dt>{{ t.k }}</dt>
            <dd>{{ t.v }}</dd>
          </div>
        </dl>
      </section>

      <!-- 05 当前边界与尚未覆盖 -->
      <section class="card block warn-block" aria-labelledby="about-bound">
        <div class="block-head">
          <span class="num">05</span>
          <h2 id="about-bound">当前边界与尚未覆盖</h2>
        </div>
        <ul class="bound-list">
          <li v-for="(b, i) in boundaries" :key="i">{{ b }}</li>
        </ul>
        <p class="note">
          <span class="tag warn">口径</span>
          “本宣传端可打开、可点按”不等于上游产品已通过评审或真实服务已接通；两者分别记录。
        </p>
      </section>

      <!-- 06 来源链接 -->
      <section class="card block links-block" aria-labelledby="about-links">
        <div class="block-head">
          <span class="num">06</span>
          <h2 id="about-links">来源链接</h2>
        </div>
        <div class="link-cards">
          <a :href="UPSTREAM_REPO" target="_blank" rel="noopener noreferrer" class="link-card">
            <small>上游设计仓库</small>
            <strong>ben6byte/MixClassRoom ↗</strong>
            <span>github.com/ben6byte/MixClassRoom</span>
          </a>
          <a :href="TARGET_REPO" target="_blank" rel="noopener noreferrer" class="link-card">
            <small>目标仓库</small>
            <strong>Be-a-Stone/MixClassRoom-web ↗</strong>
            <span>github.com/Be-a-Stone/MixClassRoom-web</span>
          </a>
        </div>
        <p class="note">
          <span class="tag ink">说明</span>
          两份仓库均以公开链接给出；本宣传端不收集、不上传任何用户数据。
        </p>
      </section>
    </div>
  </main>
</template>

<style scoped>
.about-page {
  background: var(--bg);
}

.head-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

.body {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding-bottom: 92px;
}

.block {
  padding: 36px 40px;
}

.block-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}

.num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: var(--tint);
  color: var(--accent);
  font-size: 12.5px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
}

.block-head h2 {
  font-size: clamp(19px, 1.8vw, 24px);
}

.block > p {
  color: #3f546a;
  font-size: 14.5px;
  line-height: 1.8;
}

.block > p + p {
  margin-top: 10px;
}

.block b {
  color: var(--ink);
}

.quote {
  margin: 0 0 14px;
  padding: 14px 18px;
  border-left: 3px solid var(--accent);
  border-radius: 0 12px 12px 0;
  background: #f5f4ff;
  font-size: 16px;
  font-weight: 560;
  line-height: 1.7;
  color: #2c2a66;
}

.quote cite {
  display: block;
  margin-top: 6px;
  font-size: 12.5px;
  font-style: normal;
  color: #6d6a9e;
}

.inline-facts {
  list-style: none;
  padding: 0;
  margin: 16px 0 0;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px 18px;
}

.inline-facts li {
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding: 10px 13px;
  border-radius: 11px;
  background: #f6f8fb;
  border: 1px solid var(--line);
}

.inline-facts span {
  font-size: 11.5px;
  color: var(--muted);
  font-weight: 600;
  letter-spacing: 0.02em;
}

.inline-facts b {
  font-size: 13.8px;
  font-weight: 620;
  color: var(--ink);
  line-height: 1.5;
}

.table-wrap {
  overflow-x: auto;
  margin: 14px 0;
  border: 1px solid var(--line);
  border-radius: 14px;
}

.src-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13.2px;
  line-height: 1.65;
  min-width: 640px;
}

.src-table th {
  text-align: left;
  padding: 10px 14px;
  background: #f1f4f9;
  color: #4f6278;
  font-size: 12px;
  font-weight: 680;
  letter-spacing: 0.02em;
  border-bottom: 1px solid var(--line);
}

.src-table td {
  padding: 10px 14px;
  vertical-align: top;
  color: #33495f;
  border-bottom: 1px solid var(--line);
}

.src-table tr:last-child td {
  border-bottom: none;
}

.src-table td:first-child {
  white-space: nowrap;
}

.src-table code {
  padding: 2px 6px;
  border-radius: 5px;
  background: #eceff6;
  font-size: 12px;
  color: #3b3a7a;
}

.src-table td:nth-child(2) {
  color: #56697e;
  white-space: nowrap;
}

.note {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 8px;
  padding: 11px 14px;
  border-radius: 12px;
  background: #f6f8fb;
  font-size: 12.8px;
  line-height: 1.7;
  color: #56697e;
}

.note .tag {
  flex-shrink: 0;
}

.page-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-top: 12px;
}

.page-item {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 13px 15px;
  border-radius: 13px;
  border: 1px solid var(--line);
  background: #fbfcfe;
  transition: border-color 0.15s, box-shadow 0.15s, transform 0.15s;
}

.page-item:hover {
  border-color: #8177e9;
  box-shadow: 0 8px 22px rgba(20, 36, 56, 0.08);
  transform: translateY(-1px);
}

.page-route {
  font-size: 11.5px;
  color: var(--accent);
  font-weight: 600;
}

.page-item strong {
  font-size: 15px;
  font-weight: 650;
  color: var(--ink);
}

.page-item small {
  font-size: 12.5px;
  line-height: 1.65;
  color: #56697e;
}

.tech-list {
  margin: 0;
  display: grid;
  gap: 0;
  border: 1px solid var(--line);
  border-radius: 14px;
  overflow: hidden;
}

.tech-row {
  display: grid;
  grid-template-columns: 110px 1fr;
  gap: 14px;
  padding: 11px 15px;
  border-bottom: 1px solid var(--line);
  font-size: 13.5px;
  line-height: 1.7;
}

.tech-row:last-child {
  border-bottom: none;
}

.tech-row:nth-child(odd) {
  background: #fafbfd;
}

.tech-row dt {
  color: #4f6278;
  font-weight: 650;
  font-size: 12.8px;
}

.tech-row dd {
  margin: 0;
  color: #2f465c;
}

.warn-block {
  border-color: #f0dfc2;
  background: linear-gradient(180deg, #fffdf9 0%, #fff 70%);
}

.warn-block .num {
  background: #774813;
  color: #ffe9c4;
}

.bound-list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 8px;
}

.bound-list li {
  position: relative;
  padding: 10px 14px 10px 34px;
  border-radius: 11px;
  background: #fff8ec;
  border: 1px solid #f2e3c8;
  font-size: 13.5px;
  line-height: 1.72;
  color: #5a452a;
}

.bound-list li::before {
  content: '';
  position: absolute;
  left: 15px;
  top: 19px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #d9972e;
}

.bound-list + .note {
  margin-top: 12px;
}

.link-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 12px;
}

.link-card {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 16px 18px;
  border-radius: 14px;
  border: 1px solid var(--line);
  background: #f8f9fd;
  transition: border-color 0.15s, box-shadow 0.15s, transform 0.15s;
}

.link-card:hover {
  border-color: #8177e9;
  box-shadow: 0 10px 26px rgba(20, 36, 56, 0.09);
  transform: translateY(-2px);
}

.link-card small {
  font-size: 11.5px;
  color: var(--muted);
  font-weight: 600;
  letter-spacing: 0.02em;
}

.link-card strong {
  font-size: 16px;
  font-weight: 680;
  color: var(--accent);
  word-break: break-word;
}

.link-card span {
  font-size: 12.5px;
  color: #5c6f84;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  word-break: break-all;
}

@media (max-width: 760px) {
  .block {
    padding: 20px 18px 18px;
  }
  .inline-facts,
  .page-grid,
  .link-cards {
    grid-template-columns: 1fr;
  }
  .tech-row {
    grid-template-columns: 1fr;
    gap: 2px;
  }
}
</style>
