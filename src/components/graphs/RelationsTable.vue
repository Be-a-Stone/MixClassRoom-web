<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  relations: { type: Array, required: true },
})

const STATUS_ORDER = ['沿用', '细化', '建议']
const STATUS_CLASS = { 沿用: 'ok', 细化: 'accent', 建议: 'warn' }

const keyword = ref('')
const status = ref('全部')

const statusCounts = computed(() => {
  const map = {}
  STATUS_ORDER.forEach((s) => {
    map[s] = props.relations.filter((r) => r.status === s).length
  })
  return map
})

const statusTabs = computed(() => [
  { name: '全部', count: props.relations.length },
  ...STATUS_ORDER.map((s) => ({ name: s, count: statusCounts.value[s] || 0 })),
])

const filtered = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  return props.relations.filter((r) => {
    if (status.value !== '全部' && r.status !== status.value) return false
    if (!q) return true
    const hay = `${r.id} ${r.dir} ${r.verb} ${r.card} ${r.example} ${r.status}`.toLowerCase()
    return hay.includes(q)
  })
})

const isFiltering = computed(() => keyword.value.trim() !== '' || status.value !== '全部')

function reset() {
  keyword.value = ''
  status.value = '全部'
}

function tagClass(s) {
  return STATUS_CLASS[s] || 'ink'
}

function parts(dir) {
  return String(dir || '')
    .split('→')
    .map((s) => s.trim())
}
</script>

<template>
  <div class="rel-box card">
    <div class="rel-tools">
      <label class="search">
        <span class="sr-only">搜索关系</span>
        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" />
          <path d="M16 16l4.5 4.5" />
        </svg>
        <input
          v-model="keyword"
          type="search"
          placeholder="搜索编号、方向、属性或例子，如：轴线、课程标准"
          autocomplete="off"
          spellcheck="false"
        />
        <button v-if="keyword" class="clear-btn" type="button" aria-label="清空搜索" @click="keyword = ''">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </label>

      <div class="status-tabs" role="group" aria-label="按口径筛选">
        <button
          v-for="t in statusTabs"
          :key="t.name"
          type="button"
          class="st-pill"
          :class="[t.name === '沿用' ? 'p-ok' : t.name === '细化' ? 'p-accent' : t.name === '建议' ? 'p-warn' : 'p-all', { on: status === t.name }]"
          :aria-pressed="status === t.name"
          @click="status = t.name"
        >
          {{ t.name }}
          <span class="st-count">{{ t.count }}</span>
        </button>
      </div>

      <span class="count" aria-live="polite">
        共 <b>{{ filtered.length }}</b> 条
        <template v-if="isFiltering"> / {{ relations.length }}</template>
      </span>
    </div>

    <p class="legend-line">
      1:N 一对多　·　M:N 多对多　·　箭头从起点沿关系属性读向目标；口径分<strong>沿用</strong>、<strong>细化</strong>、<strong>建议</strong>，均描述设计依据，不表示系统已上线。
    </p>

    <!-- 桌面：表格 -->
    <div v-if="filtered.length" class="table-wrap">
      <table class="rel-table">
        <caption class="sr-only">十类图谱关系清单，共 {{ filtered.length }} 条</caption>
        <thead>
          <tr>
            <th scope="col" class="c-id">编号</th>
            <th scope="col" class="c-dir">方块方向</th>
            <th scope="col" class="c-verb">关系属性</th>
            <th scope="col" class="c-card">基数</th>
            <th scope="col" class="c-status">口径</th>
            <th scope="col" class="c-ex">例子与适用条件</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in filtered" :key="r.id">
            <td class="c-id">
              <span class="id-badge mono">{{ r.id }}</span>
              <small class="id-src">{{ r.id.startsWith('A') ? '图 1' : '图 2' }}</small>
            </td>
            <td class="c-dir">
              <span class="dir-line">
                <span>{{ parts(r.dir)[0] }}</span>
                <span class="dir-arrow" aria-label="指向">→</span>
                <span>{{ parts(r.dir)[1] }}</span>
              </span>
            </td>
            <td class="c-verb"><strong>{{ r.verb }}</strong></td>
            <td class="c-card"><span class="card-badge mono">{{ r.card }}</span></td>
            <td class="c-status"><span class="tag" :class="tagClass(r.status)">{{ r.status }}</span></td>
            <td class="c-ex">{{ r.example }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 移动端：卡片列表 -->
    <ul v-if="filtered.length" class="rel-cards">
      <li v-for="r in filtered" :key="r.id" class="rel-card">
        <div class="rc-head">
          <span class="id-badge mono">{{ r.id }}</span>
          <span class="card-badge mono">{{ r.card }}</span>
          <span class="tag" :class="tagClass(r.status)">{{ r.status }}</span>
        </div>
        <p class="rc-dir">
          <span>{{ parts(r.dir)[0] }}</span>
          <span class="dir-arrow" aria-hidden="true">→</span>
          <span>{{ parts(r.dir)[1] }}</span>
        </p>
        <p class="rc-verb">{{ r.verb }}</p>
        <p class="rc-ex">{{ r.example }}</p>
      </li>
    </ul>

    <div v-if="!filtered.length" class="empty">
      <span class="empty-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="6.5" />
          <path d="M16 16l4.5 4.5M8.5 11h5" />
        </svg>
      </span>
      <p>没有找到相符的关系，请调整关键词或口径筛选。</p>
      <button class="btn soft" type="button" @click="reset">清除筛选</button>
    </div>
  </div>
</template>

<style scoped>
.rel-box {
  padding: 20px 22px 22px;
}

.rel-tools {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px 12px;
}

.search {
  position: relative;
  display: flex;
  align-items: center;
  flex: 1 1 280px;
  max-width: 420px;
  min-width: 0;
}

.search-icon {
  position: absolute;
  left: 12px;
  width: 17px;
  height: 17px;
  color: #8795a8;
  pointer-events: none;
}

.search input {
  width: 100%;
  height: 42px;
  padding: 0 38px 0 38px;
  border: 1px solid var(--line);
  border-radius: 11px;
  background: #f8f9fc;
  font-size: 14px;
  color: var(--ink);
  transition: border-color 0.14s, background 0.14s, box-shadow 0.14s;
  -webkit-appearance: none;
  appearance: none;
}

.search input::-webkit-search-cancel-button {
  display: none;
}

.search input::placeholder {
  color: #8b98aa;
}

.search input:focus {
  outline: none;
  border-color: #8f86f0;
  background: #fff;
  box-shadow: 0 0 0 3px rgba(87, 71, 221, 0.13);
}

.search input:focus-visible {
  outline: none;
}

.clear-btn {
  position: absolute;
  right: 7px;
  display: inline-grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #7c8a9c;
}

.clear-btn:hover {
  background: #eceff5;
  color: var(--ink);
}

.clear-btn svg {
  width: 14px;
  height: 14px;
}

.status-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.st-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 12px;
  border-radius: 10px;
  border: 1px solid var(--line);
  background: #fff;
  color: #44586e;
  font-size: 13px;
  font-weight: 580;
  line-height: 1;
  transition: background 0.13s, color 0.13s, border-color 0.13s;
}

.st-pill:hover {
  background: #f3f4fb;
  border-color: #ccd3e2;
}

.st-count {
  display: inline-grid;
  place-items: center;
  min-width: 20px;
  height: 18px;
  padding: 0 5px;
  border-radius: 999px;
  background: #eef1f6;
  color: #5c6c80;
  font-size: 11px;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
}

.st-pill.on {
  background: var(--ink);
  border-color: var(--ink);
  color: #fff;
}

.st-pill.on .st-count {
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
}

.count {
  margin-left: auto;
  font-size: 13px;
  color: #5b6c80;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.count b {
  color: var(--ink);
  font-size: 15px;
  font-weight: 700;
}

.legend-line {
  margin: 12px 0 14px;
  font-size: 12.5px;
  line-height: 1.7;
  color: #73818f;
}

.legend-line strong {
  color: #4f5f73;
  font-weight: 620;
}

/* 表格 */
.table-wrap {
  max-height: min(76vh, 860px);
  position: relative;
  overflow: auto;
  border: 1px solid var(--line);
  border-radius: 14px;
  scrollbar-width: thin;
  -webkit-overflow-scrolling: touch;
}

.rel-table {
  width: 100%;
  min-width: 880px;
  border-collapse: separate;
  border-spacing: 0;
  text-align: left;
  font-size: 13.5px;
}

.rel-table thead th {
  position: sticky;
  top: 0;
  z-index: 5;
  padding: 11px 14px;
  background: #f1f4f9;
  border-bottom: 1px solid var(--line);
  color: #3e5268;
  font-size: 12.5px;
  font-weight: 660;
  letter-spacing: 0.02em;
  white-space: nowrap;
}

.rel-table tbody td {
  padding: 12px 14px;
  border-bottom: 1px solid #edf0f6;
  vertical-align: top;
  line-height: 1.65;
  color: #344960;
}

.rel-table tbody tr:last-child td {
  border-bottom: 0;
}

.rel-table tbody tr {
  transition: background 0.1s;
}

.rel-table tbody tr:hover td {
  background: #fafbff;
}

.c-id {
  width: 92px;
  white-space: nowrap;
}

.id-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 3px 8px;
  border-radius: 7px;
  background: #eef0f7;
  color: #2f3f5c;
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.id-src {
  display: block;
  margin-top: 5px;
  font-size: 11.5px;
  color: #8996a8;
  text-align: center;
}

.c-dir {
  width: 25%;
  min-width: 190px;
}

.dir-line {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 3px 5px;
  font-weight: 570;
  color: #223650;
}

.dir-arrow {
  color: var(--accent);
  font-weight: 700;
}

.c-verb {
  width: 128px;
  min-width: 110px;
}

.c-verb strong {
  font-weight: 620;
  color: #273b55;
}

.c-card {
  width: 66px;
  white-space: nowrap;
}

.card-badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 7px;
  border-radius: 6px;
  border: 1px solid #d8dfea;
  background: #fff;
  color: #44586e;
  font-size: 12px;
  font-weight: 650;
}

.c-status {
  width: 76px;
  white-space: nowrap;
}

.tag.accent {
  background: #eae8ff;
  color: #493eb5;
}

.c-ex {
  color: #4e6076;
  font-size: 13px;
  line-height: 1.72;
}

/* 移动端卡片 */
.rel-cards {
  display: none;
  list-style: none;
  margin: 0;
  padding: 0;
  flex-direction: column;
  gap: 10px;
}

.rel-card {
  padding: 14px 14px 13px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: #fff;
}

.rc-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
  margin-bottom: 10px;
}

.rc-head .tag {
  margin-left: auto;
}

.rc-dir {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 3px 6px;
  margin: 0 0 6px !important;
  font-size: 14.5px;
  font-weight: 620;
  line-height: 1.55;
  color: #223650;
}

.rc-verb {
  margin: 0 0 8px !important;
  font-size: 13px;
  font-weight: 600;
  color: var(--accent-deep);
}

.rc-ex {
  margin: 0 !important;
  padding-top: 8px;
  border-top: 1px dashed #e2e7f0;
  font-size: 13px;
  line-height: 1.74;
  color: #4f6177;
}

/* 空状态 */
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 44px 16px 42px;
  border: 1px dashed #d5dce8;
  border-radius: 14px;
  text-align: center;
}

.empty-icon {
  display: inline-grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: #eef0f8;
  color: #6c7c93;
}

.empty-icon svg {
  width: 22px;
  height: 22px;
}

.empty p {
  margin: 0;
  font-size: 14px;
  color: #5b6d82;
}

@media (max-width: 760px) {
  .rel-box {
    padding: 16px 14px 18px;
  }
  .table-wrap {
    display: none;
  }
  .rel-cards {
    display: flex;
  }
  .search {
    flex-basis: 100%;
    max-width: none;
  }
  .status-tabs {
    flex: 1 1 auto;
  }
  .count {
    margin-left: 0;
  }
  .legend-line {
    margin-top: 10px;
  }
  .st-pill {
    height: 34px;
    padding: 0 10px;
  }
}
</style>
