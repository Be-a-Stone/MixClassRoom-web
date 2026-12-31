<script setup>
defineProps({
  tabs: { type: Array, default: () => [] },
  devices: { type: Array, default: () => [] },
  total: { type: Number, default: 0 },
  chapter: { type: Number, default: 0 },
  device: { type: String, default: '' },
  query: { type: String, default: '' },
  count: { type: Number, default: 0 },
  hasFilter: { type: Boolean, default: false },
})

const emit = defineEmits(['update:chapter', 'update:device', 'update:query', 'clear'])

function pickChapter(value) {
  emit('update:chapter', value)
}

function pickDevice(value) {
  emit('update:device', value)
}

function onQuery(e) {
  emit('update:query', e.target.value)
}
</script>

<template>
  <nav class="chapter-tabs" aria-label="按演示章节查看">
    <button
      v-for="tab in tabs"
      :key="tab.value"
      type="button"
      class="chapter-tab"
      :class="{ on: chapter === tab.value }"
      :aria-pressed="chapter === tab.value"
      @click="pickChapter(tab.value)"
    >
      <span v-if="tab.num" class="tab-num">{{ tab.num }}</span>{{ tab.label }}
    </button>
  </nav>

  <div class="filters">
    <div class="device-row" role="group" aria-label="按设备筛选">
      <button
        type="button"
        class="chip"
        :class="{ on: device === '' }"
        :aria-pressed="device === ''"
        @click="pickDevice('')"
      >全部设备</button>
      <button
        v-for="d in devices"
        :key="d"
        type="button"
        class="chip"
        :class="{ on: device === d }"
        :aria-pressed="device === d"
        @click="pickDevice(d)"
      >{{ d }}</button>
    </div>

    <div class="tool-row">
      <label class="search">
        <span class="sr-only">搜索界面</span>
        <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
          <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.8" />
          <path d="m13 13 4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
        </svg>
        <input
          type="search"
          :value="query"
          placeholder="搜图号、标题或描述，如 M04、课堂、投稿"
          aria-label="搜索界面"
          @input="onQuery"
        />
      </label>
      <span class="total" role="status" aria-live="polite">共 {{ count }} 张<template v-if="hasFilter"> / {{ total }}</template></span>
      <button v-if="hasFilter" type="button" class="btn ghost clear-btn" @click="emit('clear')">清除筛选</button>
    </div>
  </div>
</template>

<style scoped>
.chapter-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 8px 0 20px;
  padding: 6px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--bg-2);
}

.chapter-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 10px 12px;
  border: none;
  border-radius: 10px;
  background: transparent;
  color: #45596c;
  font-size: 14px;
  font-weight: 560;
  white-space: nowrap;
  transition: background 0.13s, color 0.13s;
}

.chapter-tab:hover {
  background: #e5e9f2;
}

.chapter-tab .tab-num {
  opacity: 0.74;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.chapter-tab.on,
.chapter-tab.on:hover {
  background: var(--accent);
  color: #fff;
  box-shadow: 0 3px 8px rgba(87,71,215,.15);
}

.filters {
  margin: 18px 0 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.device-row {
  display: flex;
  gap: 7px;
  flex-wrap: wrap;
}

.chip {
  padding: 8px 12px;
  border: 1px solid transparent;
  border-radius: 999px;
  background: #e6ebf2;
  color: #3d5266;
  font-size: 13px;
  font-weight: 560;
  white-space: nowrap;
  transition: background 0.13s, color 0.13s;
}

.chip:hover {
  background: #dbe2ec;
}

.chip.on,
.chip.on:hover {
  background: #5747dd;
  color: #fff;
}

.tool-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.search {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: 0 1 340px;
  min-width: 0;
  border: 1px solid #d9e0e7;
  border-radius: 10px;
  background: var(--paper);
  padding: 0 12px;
  color: #7a8899;
  transition: border-color 0.13s, box-shadow 0.13s;
}

.search:focus-within {
  border-color: #8177e9;
  box-shadow: 0 0 0 3px #8177e933;
}

.search input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  padding: 9px 0;
  color: var(--ink);
  font-size: 14px;
}

.search input:focus-visible {
  outline: none;
}

.search svg {
  flex-shrink: 0;
}

.total {
  font-size: 14px;
  color: #576980;
  font-variant-numeric: tabular-nums;
}

.clear-btn {
  min-height: 34px;
  padding: 6px 12px;
  font-size: 13px;
  color: #493eb5;
}

@media (max-width: 1000px) {
  .chapter-tabs {
    flex-wrap: nowrap;
    overflow-x: auto;
    padding: 4px 0;
    margin: 18px 0 14px;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: thin;
  }

  .device-row {
    flex-wrap: nowrap;
    overflow-x: auto;
    padding-bottom: 4px;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: thin;
  }

  .search {
    flex: 1 1 100%;
  }
}

@media (max-width: 610px) {
  .chapter-tabs {
    margin: 13px 0 10px;
  }

  .chapter-tab {
    padding: 9px 10px;
    font-size: 13px;
  }

  .chip {
    padding: 7px 11px;
    font-size: 12.5px;
  }
}
</style>
