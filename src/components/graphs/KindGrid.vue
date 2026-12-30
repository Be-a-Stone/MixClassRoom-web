<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  kinds: { type: Array, required: true },
})

const GROUP_ORDER = ['工作链', '专业链', '知识', '课程', '实施']
const GROUP_SLUG = {
  工作链: 'work',
  专业链: 'major',
  知识: 'know',
  课程: 'course',
  实施: 'impl',
}

const active = ref('全部')

const groups = computed(() => {
  const found = GROUP_ORDER.filter((g) => props.kinds.some((k) => k.group === g))
  props.kinds.forEach((k) => {
    if (!found.includes(k.group)) found.push(k.group)
  })
  return found
})

const tabs = computed(() => [
  { name: '全部', count: props.kinds.length },
  ...groups.value.map((g) => ({
    name: g,
    count: props.kinds.filter((k) => k.group === g).length,
  })),
])

const items = computed(() =>
  props.kinds
    .map((k, i) => ({ ...k, no: String(i + 1).padStart(2, '0') }))
    .filter((k) => active.value === '全部' || k.group === active.value),
)

const slug = (group) => GROUP_SLUG[group] || 'know'
</script>

<template>
  <div class="kind-wrap">
    <div class="kind-filter" role="group" aria-label="按图谱分组筛选">
      <button
        v-for="t in tabs"
        :key="t.name"
        type="button"
        class="filter-pill"
        :class="{ on: active === t.name }"
        :aria-pressed="active === t.name"
        @click="active = t.name"
      >
        {{ t.name }}
        <span class="pill-count">{{ t.count }}</span>
      </button>
    </div>

    <div class="kind-grid">
      <article
        v-for="k in items"
        :key="k.id"
        class="kind-card"
        :class="`g-${slug(k.group)}`"
      >
        <div class="kind-top">
          <span class="kind-no" aria-hidden="true">{{ k.no }}</span>
          <span class="kind-group"><i aria-hidden="true"></i>{{ k.group }}</span>
        </div>
        <h3 class="kind-name">{{ k.name }}</h3>
        <p class="kind-role">{{ k.role }}</p>
      </article>
    </div>
  </div>
</template>

<style scoped>
.kind-wrap {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.kind-filter {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 13px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: #fff;
  color: #3e5268;
  font-size: 13.5px;
  font-weight: 560;
  line-height: 1.4;
  transition: background 0.14s, color 0.14s, border-color 0.14s, box-shadow 0.14s;
}

.filter-pill:hover {
  border-color: #c4c0ff;
  color: #4838cc;
  background: #f7f6ff;
}

.filter-pill.on {
  background: var(--ink);
  border-color: var(--ink);
  color: #fff;
  box-shadow: 0 5px 14px rgba(24, 38, 66, 0.18);
}

.pill-count {
  display: inline-grid;
  place-items: center;
  min-width: 21px;
  height: 19px;
  padding: 0 6px;
  border-radius: 999px;
  background: #eef1f6;
  color: #5a6c80;
  font-size: 11.5px;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
}

.filter-pill.on .pill-count {
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
}

.kind-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 14px;
}

.kind-card {
  --g: #5747dd;
  --g-bg: #ecebff;
  --g-ink: #4539be;
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 20px 18px 20px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 18px;
  box-shadow: 0 3px 16px rgba(20, 36, 56, 0.04);
  overflow: hidden;
  transition: transform 0.16s ease, box-shadow 0.16s ease, border-color 0.16s ease;
}

.kind-card::before {
  content: '';
  position: absolute;
  inset: 0 0 auto 0;
  height: 4px;
  background: var(--g);
}

.kind-card:hover {
  transform: translateY(-2px);
  border-color: #d3d9ea;
  box-shadow: 0 14px 30px rgba(20, 36, 56, 0.1);
}

.kind-card.g-work {
  --g: #0f7a5c;
  --g-bg: #e1f3eb;
  --g-ink: #0a5942;
}

.kind-card.g-major {
  --g: #274a86;
  --g-bg: #e7edf9;
  --g-ink: #1d3a6a;
}

.kind-card.g-know {
  --g: #1a5aa6;
  --g-bg: #e5f0fc;
  --g-ink: #144684;
}

.kind-card.g-course {
  --g: #a0203a;
  --g-bg: #fae8ed;
  --g-ink: #7e172c;
}

.kind-card.g-impl {
  --g: #7d3561;
  --g-bg: #f5e7f0;
  --g-ink: #642a4e;
}

.kind-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 14px;
}

.kind-no {
  display: inline-grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: linear-gradient(140deg, var(--g), var(--g-ink));
  color: #fff;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 14.5px;
  font-weight: 700;
  letter-spacing: 0.02em;
  box-shadow: 0 5px 12px rgba(20, 36, 56, 0.16);
}

.kind-group {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 9px;
  border-radius: 999px;
  background: var(--g-bg);
  color: var(--g-ink);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

.kind-group i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--g);
}

.kind-name {
  margin: 0 0 7px;
  font-size: 17px;
  font-weight: 680;
  line-height: 1.4;
  color: var(--ink);
}

.kind-role {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.7;
  color: #4c5f75;
}

@media (max-width: 1220px) {
  .kind-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 780px) {
  .kind-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .kind-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .kind-card {
    padding: 18px 16px 18px;
  }
  .kind-filter {
    flex-wrap: nowrap;
    overflow-x: auto;
    padding-bottom: 2px;
    margin-inline: -4px;
    padding-inline: 4px;
    scrollbar-width: thin;
  }
  .filter-pill {
    flex-shrink: 0;
  }
}
</style>
