<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { CHAPTERS, getGallery } from '../services/contentApi.js'
import ChapterInfo from '../components/gallery/ChapterInfo.vue'
import GalleryFilters from '../components/gallery/GalleryFilters.vue'
import GalleryCard from '../components/gallery/GalleryCard.vue'
import ImageLightbox from '../components/gallery/ImageLightbox.vue'

const route = useRoute()
const router = useRouter()

const items = ref([])
const loading = ref(true)
const error = ref('')
const total = computed(() => items.value.length)

const chapter = ref(0)
const device = ref('')
const query = ref('')

const lightboxOpen = ref(false)
const lightboxIndex = ref(0)

function parseChapter(raw) {
  const n = Number(Array.isArray(raw) ? raw[0] : raw)
  return Number.isInteger(n) && n >= 1 && n <= CHAPTERS.length ? n : 0
}

function cleanQuery(v) {
  return typeof v === 'string' ? v.trim() : ''
}

let syncing = false

function syncFromRoute() {
  if (route.name !== 'gallery') return
  const q = route.query
  const nextChapter = parseChapter(q.chapter)
  const nextDevice = cleanQuery(q.device)
  const nextQuery = typeof q.q === 'string' ? q.q : cleanQuery(q.q)
  // 地址栏与当前状态一致时不回写，避免打断输入
  if (nextChapter === chapter.value && nextDevice === device.value && nextQuery === query.value) return
  syncing = true
  chapter.value = nextChapter
  device.value = nextDevice
  query.value = nextQuery
  syncing = false
}

function pushQuery() {
  if (syncing) return
  const next = {}
  if (chapter.value) next.chapter = String(chapter.value)
  if (device.value) next.device = device.value
  // 保留原始输入（不裁剪），避免输入空格时被回写打断
  if (query.value.trim()) next.q = query.value
  const cur = route.query
  const same =
    String(cur.chapter ?? '') === (next.chapter ?? '') &&
    String(cur.device ?? '') === (next.device ?? '') &&
    String(cur.q ?? '') === (next.q ?? '')
  if (same) return
  router.replace({ path: '/gallery', query: next })
}

watch(() => route.query, syncFromRoute, { immediate: true })
watch([chapter, device, query], () => {
  if (route.name === 'gallery') pushQuery()
})

onMounted(async () => {
  try {
    const res = await getGallery()
    if (res?.ok) {
      items.value = res.data
    } else {
      error.value = res?.error?.message || '暂时无法读取界面图册。'
    }
  } catch (e) {
    error.value = '暂时无法读取界面图册。'
  } finally {
    loading.value = false
  }
})

// 设备筛选：按数据中首次出现的顺序去重
const devices = computed(() => {
  const seen = []
  for (const g of items.value) {
    if (g.device && !seen.includes(g.device)) seen.push(g.device)
  }
  return seen
})

// 若地址栏带了数据中不存在的设备，忽略该条件
watch(devices, (list) => {
  if (device.value && list.length && !list.includes(device.value)) device.value = ''
})

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  const d = device.value
  const ch = chapter.value
  return items.value.filter((g) => {
    if (ch && g.chapter !== ch) return false
    if (d && g.device !== d) return false
    if (!q) return true
    const hay = `${g.code} ${g.device} ${g.title} ${g.desc} ${g.chapterName}`.toLowerCase()
    return hay.includes(q)
  })
})

const chapterCount = computed(() => {
  if (!chapter.value) return 0
  return items.value.filter((g) => g.chapter === chapter.value).length
})

// 章节筛选 tabs：全部章节 + 01..10 章
const chapterTabs = computed(() => [
  { value: 0, num: '', label: '全部章节' },
  ...CHAPTERS.map((c, i) => ({ value: i + 1, num: String(i + 1).padStart(2, '0'), label: c.name })),
])

const hasFilter = computed(() => chapter.value !== 0 || device.value !== '' || query.value.trim() !== '')

function clearFilters() {
  chapter.value = 0
  device.value = ''
  query.value = ''
}

const current = computed(() => filtered.value[lightboxIndex.value] || null)

// 筛选变化后，灯箱中的位置落在新结果范围内
watch(filtered, (list) => {
  if (!list.length) {
    lightboxOpen.value = false
    lightboxIndex.value = 0
  } else if (lightboxIndex.value >= list.length) {
    lightboxIndex.value = list.length - 1
  }
})

function openAt(i) {
  lightboxIndex.value = i
  lightboxOpen.value = true
}

function step(delta) {
  const n = filtered.value.length
  if (!n) return
  lightboxIndex.value = (lightboxIndex.value + delta + n) % n
}

function closeLightbox() {
  lightboxOpen.value = false
}

function onFilterUpdate(key, value) {
  if (key === 'chapter') chapter.value = value
  else if (key === 'device') device.value = value
  else if (key === 'query') query.value = value
}
</script>

<template>
  <div class="gallery-page">
    <div class="shell">
      <header class="page-head g-head">
        <div class="g-head-copy">
          <span class="eyebrow">界面图册　/　UI Gallery</span>
          <h1>弥帧上课 · 界面图册</h1>
          <p>
            <strong class="count-pill">78 张界面</strong>
            按章节和角色筛选，点击图片放大，左右键切图。既有 70 张界面与新增 8 张手机图合并为一册，演示采用虚构样例。
          </p>
        </div>
        <div class="g-head-actions">
          <a class="btn" href="./assets/review/demo-v2.pdf" target="_blank" rel="noopener">评审册 PDF ↗</a>
          <router-link class="btn" to="/demo">打开功能演示 →</router-link>
        </div>
      </header>

      <GalleryFilters
        :tabs="chapterTabs"
        :devices="devices"
        :total="total"
        :chapter="chapter"
        :device="device"
        :query="query"
        :count="filtered.length"
        :has-filter="hasFilter"
        @update:chapter="onFilterUpdate('chapter', $event)"
        @update:device="onFilterUpdate('device', $event)"
        @update:query="onFilterUpdate('query', $event)"
        @clear="clearFilters"
      />

      <ChapterInfo :chapter="chapter" :chapters="CHAPTERS" :count="chapterCount" />

      <div v-if="loading" class="state-box" role="status">正在读取界面图册…</div>

      <div v-else-if="error" class="state-box" role="alert">
        <p>{{ error }}</p>
        <button type="button" class="btn primary" @click="$router.go(0)">重新加载</button>
      </div>

      <template v-else>
        <div v-if="filtered.length" class="grid" aria-label="界面图列表">
          <GalleryCard
            v-for="(item, i) in filtered"
            :key="item.code"
            :item="item"
            :eager="i < 8"
            @open="openAt(i)"
          />
        </div>

        <div v-else class="state-box empty">
          <h3>这个组合没有匹配的图</h3>
          <p>换个章节、设备，或清空搜索词再试试。</p>
          <button type="button" class="btn primary" @click="clearFilters">清除筛选</button>
        </div>
      </template>

      <footer class="g-foot">
        这里有 70 张既有界面与 8 张新增手机图。点击图片可放大，使用左右方向键切图。演示页面各自独立，采用虚构样例。
        旧版控屏和学生练习保留当时的交互方式。本次以方案 02 的流程为准；完整账号、跨端同步、录音识别与 AI 服务待另行验证。
      </footer>
    </div>

    <ImageLightbox
      :open="lightboxOpen"
      :item="current"
      :index="lightboxIndex"
      :total="filtered.length"
      @close="closeLightbox"
      @prev="step(-1)"
      @next="step(1)"
    />
  </div>
</template>

<style scoped>
.gallery-page {
  padding-bottom: 80px;
}

.g-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px 24px;
  flex-wrap: wrap;
}

.g-head-copy {
  flex: 1 1 480px;
  min-width: 0;
}

.g-head h1 {
  margin: 8px 0 10px;
}

.count-pill {
  display: inline-block;
  margin-right: 6px;
  padding: 2px 9px;
  border-radius: 7px;
  background: #eae8ff;
  color: #493eb5;
  font-weight: 650;
  font-size: 13px;
  vertical-align: 1px;
}

.g-head-actions {
  display: flex;
  gap: 9px;
  flex-wrap: wrap;
  padding-bottom: 4px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
  align-items: stretch;
  margin-top: 28px;
}

.grid > :deep(.cell.wide) {
  grid-column: span 2;
}

.state-box {
  margin-top: 20px;
  padding: 44px 18px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  text-align: center;
  color: #61758a;
  background: var(--paper);
  border: 1px dashed #cfd8e3;
  border-radius: var(--radius);
}

.state-box h3 {
  color: var(--ink);
}

.state-box p {
  max-width: 460px;
}

.g-foot {
  margin: 34px 0 10px;
  border-top: 1px solid #dce4ec;
  padding-top: 15px;
  color: #506579;
  font-size: 14px;
}

@media (max-width: 1180px) {
  .grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 1000px) {
  .grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
  }
}

@media (max-width: 760px) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
}

@media (max-width: 610px) {
  .g-head {
    align-items: flex-start;
  }

  .g-head-actions {
    width: 100%;
  }

  .g-head-actions .btn {
    flex: 1 1 0;
    font-size: 13px;
    padding: 9px 11px;
  }

  .g-head p {
    font-size: 14px;
  }

  .grid {
    margin-top: 14px;
  }
}
</style>
