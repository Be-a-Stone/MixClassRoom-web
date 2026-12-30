<script setup>
import FigureZoom from './FigureZoom.vue'

defineProps({
  chains: { type: Array, required: true },
})

const TONES = ['green', 'violet', 'plum']

function tokens(body) {
  return String(body || '')
    .split('→')
    .map((s) => s.trim())
    .filter(Boolean)
}
</script>

<template>
  <div class="chain-layout">
    <div class="chain-fig">
      <FigureZoom
        src="./assets/graphs/fig1.png"
        alt="图1 以课程能力图谱为核心的工作链与专业链"
        fig-no="图 1"
        caption="以课程能力图谱为核心的工作链与专业链"
      />
    </div>

    <div class="chain-side">
      <p class="chain-lead">
        课程能力图谱确定每门课的学习成果、水平和证据，衔接工作链与专业链；问题图谱放在实施与评价环节，用于提出问题、验证原因和复核学习困难。
      </p>
      <ol class="chain-list">
        <li
          v-for="(chain, i) in chains"
          :key="chain.title"
          class="chain-card"
          :class="`tone-${TONES[i] || 'violet'}`"
        >
          <div class="chain-top">
            <span class="chain-index" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
            <h3>{{ chain.title }}</h3>
          </div>
          <p class="flow">
            <template v-for="(t, ti) in tokens(chain.body)" :key="ti">
              <span v-if="ti" class="flow-arrow" aria-hidden="true">→</span>
              <span class="flow-node">{{ t }}</span>
            </template>
          </p>
          <p class="chain-note">{{ chain.note }}</p>
        </li>
      </ol>
    </div>
  </div>
</template>

<style scoped>
.chain-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  gap: 26px;
  align-items: start;
}

.chain-side {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.chain-lead {
  margin: 0;
  padding: 2px 0 2px 14px;
  border-left: 3px solid var(--accent);
  font-size: 14px;
  line-height: 1.75;
  color: #465a70;
}

.chain-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.chain-card {
  --tone: #5747dd;
  --tone-bg: #ecebff;
  --tone-ink: #4539be;
  padding: 16px 18px 17px;
  background: #fff;
  border: 1px solid var(--line);
  border-left: 4px solid var(--tone);
  border-radius: 16px;
  box-shadow: 0 3px 16px rgba(20, 36, 56, 0.04);
}

.chain-card.tone-green {
  --tone: #0f7a5c;
  --tone-bg: #e1f3eb;
  --tone-ink: #0a5942;
}

.chain-card.tone-violet {
  --tone: #5747dd;
  --tone-bg: #ecebff;
  --tone-ink: #4539be;
}

.chain-card.tone-plum {
  --tone: #8c416d;
  --tone-bg: #f7e8f1;
  --tone-ink: #73325a;
}

.chain-top {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 10px;
}

.chain-index {
  display: inline-grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: var(--tone-bg);
  color: var(--tone-ink);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.chain-top h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 680;
  color: var(--ink);
}

.flow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px 3px;
  margin: 0;
}

.flow-node {
  display: inline-block;
  padding: 3px 9px;
  border-radius: 8px;
  background: var(--tone-bg);
  color: var(--tone-ink);
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.55;
}

.flow-arrow {
  color: var(--tone);
  font-size: 12.5px;
  font-weight: 700;
  line-height: 1;
  margin: 0 2px;
}

.chain-note {
  margin: 10px 0 0;
  font-size: 13px;
  line-height: 1.7;
  color: #5c6d82;
}

@media (max-width: 1000px) {
  .chain-layout {
    grid-template-columns: minmax(0, 1fr);
  }
  .chain-fig {
    max-width: 760px;
  }
}

@media (max-width: 560px) {
  .chain-card {
    padding: 14px 14px 15px;
  }
}
</style>
