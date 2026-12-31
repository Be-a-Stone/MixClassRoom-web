<script setup>
import { computed, nextTick, onMounted, ref } from 'vue'
import graphs from '../data/graphs.js'
import upstream from '../data/upstream.json'
import { getGraphs, getRelations } from '../services/contentApi.js'
import ChainFigure from '../components/graphs/ChainFigure.vue'
import KindGrid from '../components/graphs/KindGrid.vue'
import TeachingExample from '../components/graphs/TeachingExample.vue'
import ReadingCards from '../components/graphs/ReadingCards.vue'
import RelationsTable from '../components/graphs/RelationsTable.vue'
import CourseTable from '../components/graphs/CourseTable.vue'

const page = ref(graphs)
const relations = ref(upstream.relations || [])

const introLines = computed(() =>
  String(page.value.intro || '')
    .split(/\n+/)
    .map((s) => s.trim())
    .filter(Boolean),
)

const toc = [
  { id: 'overview', label: '工作链与专业链' },
  { id: 'kinds', label: '十类图谱' },
  { id: 'teaching', label: '教学实施' },
  { id: 'reading', label: '关系记录' },
  { id: 'relations', label: '关系清单' },
  { id: 'courses', label: '课程分工' },
]

function navOffset() {
  const hdr = document.querySelector('.site-header')
  return (hdr?.getBoundingClientRect().height || 66) + 14
}

function scrollTo(id) {
  nextTick(() => {
    const el = document.getElementById(id)
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - navOffset()
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
  })
}

onMounted(async () => {
  try {
    const [g, r] = await Promise.all([getGraphs(), getRelations()])
    if (g?.ok && g.data?.kinds) page.value = g.data
    if (r?.ok && Array.isArray(r.data)) relations.value = r.data
  } catch {
    /* 接口异常时保留随项目打包的静态内容 */
  }
})
</script>

<template>
  <main class="graphs-page">
    <!-- 页头 -->
    <section class="page-head">
      <div class="shell head-grid">
        <div class="head-main">
          <p class="eyebrow">十类图谱</p>
          <h1>{{ page.title }}</h1>
          <p class="subtitle">{{ page.subtitle }}</p>
          <div class="intro">
            <p v-for="(line, i) in introLines" :key="i">{{ line }}</p>
          </div>
          <div class="head-actions">
            <router-link class="btn primary" to="/demo">
              看功能演示
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12h13M12.5 6.5 18 12l-5.5 5.5" />
              </svg>
            </router-link>
            <router-link class="btn" to="/gallery">界面图册</router-link>
          </div>
        </div>

        <aside class="head-card" aria-label="阅读导航">
          <p class="hc-title">本页内容</p>
          <nav class="toc" aria-label="页内目录">
            <a v-for="(t, i) in toc" :key="t.id" :href="`#/graphs`" @click.prevent="scrollTo(t.id)">
              <span class="toc-no">{{ String(i + 1).padStart(2, '0') }}</span>
              <span>{{ t.label }}</span>
            </a>
          </nav>
          <p class="hc-meta">10 类图谱 · {{ relations.length }} 条关系记录</p>
        </aside>
      </div>
    </section>

    <!-- 一 工作链与专业链汇入课程能力图谱 -->
    <section id="overview" class="section shell">
      <header class="sec-head">
        <p class="sec-kicker"><span>01</span>总览</p>
        <h2>工作链与专业链汇入课程能力图谱</h2>
      </header>
      <ChainFigure :chains="page.chains" />
    </section>

    <!-- 十类图谱卡片 -->
    <section id="kinds" class="section shell">
      <header class="sec-head">
        <p class="sec-kicker"><span>02</span>十类图谱</p>
        <h2>十个图谱，各司其职</h2>
        <p class="sec-desc">按分组查看每类图谱的角色：工作链与专业链向上游提供依据，课程图谱分解四类目标，问题图谱在实施与评价环节组织探究与复核。</p>
      </header>
      <KindGrid :kinds="page.kinds" />
    </section>

    <!-- 二 教学实施 -->
    <section id="teaching" class="section shell">
      <header class="sec-head">
        <p class="sec-kicker"><span>03</span>教学实施</p>
        <h2>从一个教学片段看图谱怎样用起来</h2>
      </header>
      <TeachingExample />
    </section>

    <!-- 三 关系记录 -->
    <section id="reading" class="section shell">
      <header class="sec-head">
        <p class="sec-kicker"><span>04</span>关系记录</p>
        <h2>怎样读一张关系图</h2>
        <p class="sec-desc">箭头、基数与口径共同描述一条设计关系；正式落地时，每条关系另设稳定的实例 ID。</p>
      </header>
      <ReadingCards :items="page.howToRead" />
    </section>

    <!-- 四 逐条连线说明 -->
    <section id="relations" class="section shell">
      <header class="sec-head">
        <p class="sec-kicker"><span>05</span>关系清单</p>
        <h2>逐条连线说明</h2>
        <p class="sec-desc">共 {{ relations.length }} 条关系：A 编号对应图 1 总览，B 编号对应图 2《微电影编导》案例。支持按编号、方向、属性或例子搜索，并按口径筛选。</p>
      </header>
      <RelationsTable :relations="relations" />
    </section>

    <!-- 五 课程分工 -->
    <section id="courses" class="section shell">
      <header class="sec-head">
        <p class="sec-kicker"><span>06</span>课程分工</p>
        <h2>传播与策划专业的课程分工示例</h2>
        <p class="sec-desc">同一项镜头叙事能力可由多门课分阶段培养。课程顺序与判据以教研组审定为准。</p>
      </header>
      <CourseTable :courses="page.courses" />
    </section>

    <!-- 页尾提示 -->
    <section class="shell tail">
      <div class="tail-card">
        <p class="tail-main">
          <strong>{{ page.subtitle }}</strong>
        </p>
        <p>
          图谱的分层、箭头、数量关系与案例是本项目的设计，未经学校审定。本页仅作设计说明与浏览演示，不向任何后端发送数据；图谱的浏览与正式的跨课程读写和权限系统分开验收。
        </p>
        <div class="tail-links">
          <router-link class="btn soft" to="/demo">看功能演示</router-link>
          <router-link class="btn ghost" to="/gallery">界面图册</router-link>
          <a class="btn ghost" href="#/graphs" @click.prevent="scrollTo('overview')">回到总览</a>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.graphs-page {
  padding-bottom: 92px;
}

/* 页头 */
.head-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 268px;
  gap: 34px;
  align-items: start;
}

.head-main {
  min-width: 0;
}

.head-main h1 {
  font-size: clamp(38px,4vw,54px);
}

.page-head .eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 4px 11px;
  border-radius: 999px;
  background: var(--tint);
  color: #4e42c3;
  font-size: 12.5px;
}

.page-head .eyebrow::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
}

.subtitle {
  margin: 0 0 14px !important;
  color: #3f5470 !important;
  font-size: 16.5px !important;
  font-weight: 600;
}

.intro {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 820px;
}

.intro p {
  color: #465a70;
  font-size: 15.5px;
  line-height: 1.85;
  max-width: none;
}

.head-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;
}

.head-actions svg {
  width: 16px;
  height: 16px;
}

.head-card {
  padding: 18px 16px 16px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 18px;
  box-shadow: var(--shadow);
  position: sticky;
  top: calc(var(--nav-h) + 16px);
}

.hc-title {
  margin: 0 0 10px;
  padding: 0 8px;
  color: #7a889c;
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 0.08em;
}

.toc {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.toc a {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 9px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 550;
  color: #344960;
  transition: background 0.13s, color 0.13s;
}

.toc a:hover {
  background: #f0f1fb;
  color: #4838cc;
}

.toc-no {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  font-weight: 700;
  color: #8e9bb0;
}

.toc a:hover .toc-no {
  color: var(--accent);
}

.hc-meta {
  margin: 12px 0 0;
  padding: 10px 8px 0;
  border-top: 1px solid #edf0f6;
  font-size: 12.5px;
  color: #6a7a8e;
}

/* 区块 */
.section {
  padding-top: 72px;
  scroll-margin-top: calc(var(--nav-h) + 20px);
}

.sec-head {
  margin-bottom: 28px;
}

.sec-kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 10px !important;
  color: var(--accent);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
}

.sec-kicker span {
  display: inline-grid;
  place-items: center;
  padding: 2px 7px;
  border-radius: 6px;
  background: var(--tint);
  color: var(--accent);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.sec-head h2 {
  margin: 0;
  color: var(--ink);
}

.sec-desc {
  max-width: 860px;
  margin: 8px 0 0 !important;
  color: #566a80;
  font-size: 14.5px;
  line-height: 1.75;
}

/* 页尾 */
.tail {
  padding-top: 40px;
}

.tail-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 36px;
  border-radius: 22px;
  background: var(--tint);
  color: var(--ink);
}

.tail-main {
  margin: 0 !important;
  color: var(--ink);
  font-size: 20px;
}

.tail-main strong {
  font-weight: 680;
}

.tail-card p {
  margin: 0;
  max-width: 980px;
  font-size: 14px;
  line-height: 1.85;
  color: var(--muted-2);
}

.tail-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 6px;
}

.tail-links .btn.ghost {
  color: var(--accent-deep);
}

.tail-links .btn.ghost:hover {
  background: rgba(255,255,255,.75);
  color: var(--accent-deep);
}

@media (max-width: 1000px) {
  .head-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
  }
  .head-card {
    position: static;
    padding: 14px 12px;
  }
  .toc {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 4px;
  }
  .toc a {
    padding: 6px 10px;
    font-size: 13px;
    background: #f6f7fb;
  }
  .hc-title {
    margin-bottom: 8px;
  }
  .hc-meta {
    margin-top: 10px;
    padding-top: 8px;
  }
}

@media (max-width: 640px) {
  .section {
    padding-top: 48px;
  }
  .tail-card {
    padding: 18px 16px;
  }
  .head-actions .btn {
    flex: 1 1 auto;
  }
  .head-main h1 {
    font-size: 34px;
  }
}
</style>
