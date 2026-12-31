<script setup>
// 「弥帧上课 · 功能界面演示」页面：还原上游 docs/product/demo-v2/index.html
// 顶部 header、角色路线 lanes、三栏布局（章节栏 / 故事面板 / 手机样机）、总览与贡献规则弹窗、复位与 ?chapter 直达。
import { computed, onMounted, reactive, ref, watch, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { CHAPTERS, getChapters } from '../services/contentApi.js'
import { LANES, applyAction, initialState, two } from '../components/demo/demoData.js'
import DemoDevice from '../components/demo/DemoDevice.vue'
import DemoOutline from '../components/demo/DemoOutline.vue'

const route = useRoute()
const router = useRouter()

const chapters = ref(CHAPTERS)
const lane = ref(0)
const pos = ref(parseChapter(route.query))
const s = reactive(initialState())
const latest = ref('')
const outlineOpen = ref(false)
const outlineMode = ref('outline')
const railEl = ref(null)
const lanesEl = ref(null)
const phoneEl = ref(null)

const list = computed(() => LANES[lane.value].chapters)
const index = computed(() => list.value[pos.value] ?? 0)
const chapter = computed(() => chapters.value[index.value] || {})
const isLast = computed(() => pos.value === list.value.length - 1)
const progress = computed(() => (100 * (pos.value + 1)) / list.value.length)

// 角色行：第 10 章为「系统整理」，第 9 章及学生跟课路线把学生置前
const roles = computed(() => {
  const d = chapter.value
  const base = [
    ['教师', d.teacher],
    ['学生', d.student],
    [index.value === 9 ? '系统整理' : 'AI 助手', d.ai],
  ]
  if (lane.value === 2 || index.value === 8 || index.value === 9) {
    base.unshift(base.splice(1, 1)[0])
  }
  return base
})

// 顶部 header 品牌图标与路线按钮沿用上游样式
function parseChapter(query) {
  const n = Number(Array.isArray(query.chapter) ? query.chapter[0] : query.chapter)
  if (Number.isInteger(n) && n >= 1 && n <= 10) return n - 1
  return 0
}

function setQuery(ch) {
  const current = parseChapter(route.query)
  if (current === ch) return
  router.replace({ query: { ...route.query, chapter: ch + 1 } }).catch(() => {})
}

function navigate(n, l = lane.value) {
  lane.value = l
  pos.value = Math.max(0, Math.min(LANES[l].chapters.length - 1, n))
  latest.value = ''
  setQuery(LANES[l].chapters[pos.value])
  nextTick(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    scrollRailIntoView()
  })
}

function scrollRailIntoView() {
  const bar = railEl.value
  if (!bar) return
  const tab = bar.querySelector('.sel')
  if (tab && bar.scrollWidth > bar.clientWidth) {
    bar.scrollLeft = tab.offsetLeft - bar.offsetLeft - 10
  }
  const lb = lanesEl.value
  if (lb) {
    const laneTab = lb.querySelector('.sel')
    if (laneTab && lb.scrollWidth > lb.clientWidth) {
      lb.scrollLeft = laneTab.offsetLeft - 24
    }
  }
}

function showOutline(mode = 'outline') {
  outlineMode.value = mode
  outlineOpen.value = true
}

function closeOutline() {
  outlineOpen.value = false
}

function jumpLane(l) {
  closeOutline()
  navigate(0, l)
}

function resetAll() {
  Object.assign(s, initialState())
  navigate(0, 0)
}

function act(name, arg) {
  switch (name) {
    case 'next':
      return navigate((pos.value + 1) % list.value.length)
    case 'prev':
      return navigate(Math.max(0, pos.value - 1))
    case 'toStudy':
      return navigate(0, 3)
    case 'toContrib':
      // 与上游一致：投稿入口只沿用已获课程身份与教师许可
      s.allow = s.join === 2 && s.permit
      return navigate(0, 4)
    case 'down':
      return phoneEl.value?.scrollIntoView({ block: 'start', behavior: 'smooth' })
    case 'rules':
      return showOutline('rules')
    default:
      break
  }
  latest.value = applyAction(s, name, arg)
  nextTick(() => {
    if (window.innerWidth <= 735) {
      const top = phoneEl.value?.getBoundingClientRect().top ?? 0
      if (top < -100) phoneEl.value?.scrollIntoView({ behavior: 'smooth' })
    }
  })
}

// 同步 ?chapter=1..10 → 章节（路由 query 变化时）
watch(
  () => route.query.chapter,
  () => {
    if (route.name !== 'demo') return
    const ch = parseChapter(route.query)
    if (LANES[lane.value].chapters[pos.value] !== ch) {
      lane.value = 0
      pos.value = ch
      latest.value = ''
      nextTick(scrollRailIntoView)
    }
  },
)

onMounted(async () => {
  // 共享数据源（与 contentApi.getChapters 相同），返回后再校准一次
  try {
    const res = await getChapters()
    if (res?.ok && Array.isArray(res.data) && res.data.length) chapters.value = res.data
  } catch {
    /* 保持静态 CHAPTERS 回退 */
  }
  const ch = parseChapter(route.query)
  if (LANES[lane.value].chapters[pos.value] !== ch) {
    lane.value = 0
    pos.value = ch
  }
  nextTick(scrollRailIntoView)
})
</script>

<template>
  <div class="demo-page">
    <header class="dp-head">
      <div class="dp-shell head-row">
        <div class="dp-intro"><span class="eyebrow">INTERACTIVE PRODUCT TOUR</span><h1>十章，走进一堂完整的课</h1><p>《微电影编导》 · 转角书屋 · 虚构教学样例</p></div>
        <div class="top-end">
          <button type="button" class="btn primary" @click="showOutline('outline')">路线总览</button>
          <button type="button" class="btn" @click="showOutline('rules')">贡献规则</button>
          <button type="button" class="btn ghost" @click="resetAll">复位</button>
        </div>
      </div>
    </header>

    <main class="dp-shell">
      <div ref="lanesEl" class="lanes" role="tablist" aria-label="按角色查看">
        <button
          v-for="(l, k) in LANES"
          :key="l.name"
          type="button"
          role="tab"
          :aria-selected="lane === k"
          :class="{ sel: lane === k }"
          @click="navigate(0, k)"
        >{{ l.name }}</button>
        <small>拟拍 14 分钟　/　10 章　/　方案评审</small>
      </div>

      <div class="grid">
        <!-- 左：章节栏 -->
        <nav ref="railEl" class="rail" aria-label="章节">
          <small class="rail-note">选择章节</small>
          <button
            v-for="(v, n) in list"
            :key="v"
            type="button"
            :aria-current="pos === n ? 'step' : undefined"
            :class="{ sel: pos === n }"
            @click="navigate(n)"
          >
            <i>{{ two(v + 1) }}</i>
            <span>{{ chapters[v]?.name }}<small>{{ chapters[v]?.time }}</small></span>
          </button>
        </nav>

        <!-- 中：故事面板 -->
        <article class="paper story">
          <div class="between">
            <span class="tag">第 {{ two(index + 1) }} 章　/　{{ chapter.name }}</span>
            <span class="time">{{ chapter.time }}</span>
          </div>
          <h1>{{ chapter.title }}</h1>
          <p class="lede">{{ chapter.lede }}</p>
          <div class="mobile-bar">
            <button type="button" class="alt" @click="act('down')">操作下方示例 ↓</button>
          </div>
          <div class="roles">
            <div v-for="([r, v], idx) in roles" :key="r" class="row">
              <b :role="idx === 0 ? 'heading' : undefined" :aria-level="idx === 0 ? 3 : undefined">{{ r }}</b>
              <p>{{ v }}</p>
            </div>
          </div>
          <div class="result">
            <b>这一段留下什么</b>
            {{ chapter.result }}
          </div>
          <div class="voice">
            <small>拟解说词</small>
            {{ chapter.quote }}
          </div>
          <footer>
            <div class="story-link">对应界面　{{ chapter.refs }}</div>
            <div class="track"><div :style="{ width: progress + '%' }"></div></div>
            <div class="between actions">
              <button v-if="pos > 0" type="button" @click="act('prev')">← 上一章</button>
              <button v-else type="button" class="alt" @click="showOutline('rules')">看贡献规则</button>
              <small>{{ pos + 1 }} / {{ list.length }}</small>
              <button v-if="isLast" type="button" class="cta" @click="navigate(0)">回到开头</button>
              <button v-else type="button" class="cta" @click="act('next')">下一章 →</button>
            </div>
          </footer>
        </article>

        <!-- 右：手机样机 -->
        <aside ref="phoneEl" class="phone">
          <DemoDevice :chapter="index" :s="s" :lane="lane" @act="act" />
          <div class="demo-foot">
            本页仅用虚构样例。操作不会发给其他人，刷新即复位。
            <div id="latest" aria-live="polite">{{ latest }}</div>
          </div>
        </aside>
      </div>
    </main>

    <DemoOutline :open="outlineOpen" :mode="outlineMode" @close="closeOutline" @jump="jumpLane" />
  </div>
</template>

<style scoped>
/* 页面取自 base.css 的令牌；上游 --blue 对应 --accent */
.demo-page {
  background: var(--bg);
  color: var(--ink);
  font-size: 15px;
  line-height: 1.65;
  min-height: 70vh;
  padding-bottom: 80px;
}

.dp-shell {
  width: min(1280px, calc(100% - 64px));
  margin-inline: auto;
}

/* 顶部 header */
.dp-head {
  background: #fff;
  padding: 56px 0 32px;
}
.head-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
}
.dp-intro .eyebrow { color: var(--accent); font-size: 10px; font-weight: 700; letter-spacing: .14em; }
.dp-intro h1 { margin: 12px 0 10px; font-size: clamp(32px,3.5vw,48px); }
.dp-intro p { color: var(--muted-2); font-size: 15px; }
.top-end {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.top-end .btn { min-height: 40px; padding: 9px 16px; font-size: 13px; }

/* 角色路线 */
.lanes {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
  padding: 0 0 32px;
  border-bottom: 1px solid var(--line);
  margin-bottom: 32px;
}
.lanes button {
  background: transparent;
  color: var(--muted-2);
  padding: 10px 18px;
  font-size: 14px;
  font-weight: 600;
  border: none;
  border-radius: 999px;
}
.lanes button:hover {
  background: var(--bg-2);
  color: var(--accent);
}
.lanes button:focus-visible {
  outline: 3px solid #9da4ff;
  outline-offset: 2px;
}
.lanes .sel {
  background: var(--tint);
  color: var(--accent-deep);
}
.lanes .sel:hover {
  background: var(--tint);
}
.lanes small {
  margin-left: auto;
  color: var(--muted);
  font-size: 13px;
}

/* 三栏布局 */
.grid {
  display: grid;
  grid-template-columns: 210px minmax(0, 1fr) minmax(340px, 384px);
  gap: 23px;
  align-items: start;
}

/* 章节栏 */
.rail {
  position: sticky;
  top: calc(var(--nav-h) + 24px);
}
.rail > .rail-note {
  display: block;
  padding: 4px 14px 12px;
  color: var(--muted);
  font-size: 13px;
}
.rail button {
  width: 100%;
  display: flex;
  gap: 14px;
  align-items: center;
  text-align: left;
  font-size: 15px;
  font-weight: 560;
  background: none;
  border: none;
  border-radius: 10px;
  padding: 11px 14px;
  margin-top: 3px;
  color: var(--ink);
}
.rail button:hover {
  background: #e9edf3;
}
.rail button:focus-visible {
  outline: 3px solid #9da4ff;
  outline-offset: -3px;
}
.rail .sel {
  background: #fff;
  box-shadow: 0 2px 8px #0929470b;
  color: var(--accent);
}
.rail .sel:hover {
  background: #fff;
}
.rail i {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 29px;
  height: 29px;
  background: #e4e9ef;
  color: #486078;
  border-radius: 9px;
  font: 600 13px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-style: normal;
}
.rail .sel i {
  background: var(--accent);
  color: #fff;
}
.rail button span {
  min-width: 0;
}
.rail button small {
  display: block;
  font: 12px/1.65 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-weight: 400;
  letter-spacing: 0.01em;
  color: var(--muted);
}

/* 故事面板 */
.paper {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 22px;
  box-shadow: var(--shadow);
  padding: clamp(26px, 2.6vw, 40px);
}
.story .between {
  display: flex;
  align-items: center;
  gap: 12px;
  justify-content: space-between;
}
.story .tag {
  font-size: 12px;
  padding: 5px 9px;
}
.story h1 {
  margin: 17px 0 11px;
  font-size: clamp(25px, 2.3vw, 37px);
  line-height: 1.32;
  letter-spacing: -0.04em;
  text-wrap: balance;
}
.lede {
  color: #485c70;
  font-size: 16px;
}
.roles {
  margin-top: 24px;
}
.row {
  display: grid;
  grid-template-columns: 78px 1fr;
  gap: 13px;
  padding: 16px 0;
  border-top: 1px solid #e7ebef;
  align-items: baseline;
}
.row b {
  font-size: 14px;
  font-weight: 620;
}
.row b[role='heading'] {
  color: var(--accent);
}
.row p {
  font-size: 15px;
  line-height: 1.72;
}
.result {
  color: #075940;
  background: #edf8f3;
  border-radius: 12px;
  padding: 14px 17px;
  font-size: 14px;
  margin-top: 4px;
}
.result b {
  display: block;
  font-size: 13px;
  margin-bottom: 3px;
  font-weight: 620;
}
.voice {
  border-left: 3px solid #9b91f5;
  padding: 0 0 0 14px;
  margin: 22px 0;
  color: #334764;
  font-size: 15px;
}
.voice small {
  display: block;
  margin-bottom: 2px;
  color: var(--muted);
  font-size: 13px;
}
.story-link {
  margin: 0 0 12px;
  font-size: 13px;
  color: var(--muted);
}
.track {
  height: 4px;
  background: #e4e8ee;
  margin: 19px 0;
  border-radius: 3px;
  overflow: hidden;
}
.track div {
  background: #6358e4;
  height: 100%;
  transition: width 0.2s ease;
}
.story .actions {
  justify-content: space-between;
  gap: 10px;
}
.story .actions > button {
  border: none;
  border-radius: 999px;
  min-height: 42px;
  padding: 10px 15px;
  background: #e9eef4;
  font-size: 14px;
  font-weight: 570;
  line-height: 1.5;
  color: var(--ink);
}
.story .actions > button:hover {
  filter: brightness(0.96);
}
.story .actions > button:focus-visible {
  outline: 3px solid #9da4ff;
  outline-offset: 2px;
}
.story .actions > .cta {
  background: var(--accent);
  color: #fff;
}
.story .actions > .alt {
  background: #eae9fe;
  color: var(--accent);
}
.story .actions small {
  color: var(--muted);
  font-size: 13px;
}
.mobile-bar {
  display: none;
}
.time {
  font: 500 13px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  color: #5b6980;
  white-space: nowrap;
}

/* 手机样机侧栏 */
.phone {
  scroll-margin-top: 12px;
}
.demo-foot {
  padding: 16px 5px 0;
  font-size: 13px;
  color: #596b80;
  line-height: 1.6;
}
.demo-foot #latest {
  color: #1d684f;
  line-height: 1.5;
  margin: 10px 0 0;
  font-size: 13px;
  min-height: 1.5em;
}

@media (max-width: 1150px) {
  .grid {
    grid-template-columns: 162px minmax(0, 1fr) minmax(324px, 350px);
    gap: 16px;
  }
  .rail button {
    padding: 11px 8px;
    gap: 8px;
    font-size: 14px;
  }
  .row {
    grid-template-columns: 62px 1fr;
    gap: 7px;
  }
  .lanes small {
    display: none;
  }
  .paper {
    padding: 21px;
  }
}

@media (max-width: 990px) {
  .dp-shell {
    width: calc(100% - 40px);
  }
  .head-row { align-items: flex-start; flex-direction: column; }
  .top-end { flex-wrap: wrap; }
  .dp-head { padding-top: 40px; }
  .grid {
    grid-template-columns: minmax(0, 1fr) minmax(316px, 41%);
    gap: 15px;
  }
  .rail {
    display: flex;
    overflow-x: auto;
    gap: 8px;
    grid-column: 1 / -1;
    position: static;
    padding: 0 0 4px;
  }
  .rail > .rail-note,
  .rail button small {
    display: none !important;
  }
  .rail button {
    width: auto;
    flex-shrink: 0;
    white-space: nowrap;
    padding: 9px 11px;
    font-size: 14px;
    margin-top: 0;
  }
  .paper {
    padding: 19px;
  }
  .lanes {
    padding: 0 0 24px;
    margin-bottom: 24px;
  }
  .lanes button {
    font-size: 14px;
    padding: 8px 12px;
  }
  .row {
    display: block;
  }
  .row p {
    margin-top: 4px;
  }
}

@media (max-width: 735px) {
  .dp-shell {
    width: calc(100% - 40px);
  }
  .dp-intro h1 { font-size: 31px; }
  .top-end { width: 100%; }
  .top-end .btn { flex: 1; padding-inline: 10px; }
  .grid {
    display: flex;
    flex-direction: column;
  }
  .grid > * {
    width: 100%;
    min-width: 0;
  }
  .lanes {
    flex-wrap: nowrap;
    overflow-x: auto;
    justify-content: space-between;
    gap: 4px;
    -webkit-overflow-scrolling: touch;
  }
  .lanes button {
    white-space: nowrap;
    flex-shrink: 0;
    font-size: 13px;
    padding: 8px 8px;
  }
  .rail {
    gap: 5px;
    scroll-snap-type: x proximity;
    -webkit-overflow-scrolling: touch;
  }
  .rail button {
    font-size: 13px;
    scroll-snap-align: start;
  }
  .rail i {
    width: 23px;
    height: 23px;
  }
  .row {
    display: grid;
    grid-template-columns: 60px 1fr;
    padding: 11px 0;
  }
  .roles {
    margin-top: 14px;
  }
  .row p {
    font-size: 14px;
    margin-top: 0;
  }
  .story h1 {
    font-size: 24px;
    margin: 12px 0 7px;
  }
  .lede {
    font-size: 14px;
  }
  .paper {
    padding: 17px;
  }
  .voice {
    margin: 16px 0;
    font-size: 14px;
  }
  .mobile-bar {
    display: flex;
    gap: 6px;
    margin-top: 15px;
  }
  .mobile-bar button {
    font-size: 13px;
    padding: 8px 11px;
    border: none;
    border-radius: 10px;
    background: #eae9fe;
    color: var(--accent);
    font-weight: 570;
  }
  .phone :deep(.demo-wrap) {
    max-width: 420px;
    margin: auto;
  }
  .demo-foot {
    text-align: center;
  }
  .story .actions > button {
    font-size: 14px;
  }
  .time {
    font-size: 12px;
  }
}

@media (max-width: 415px) {
  .top-end .btn { font-size: 12px; }
}
</style>
