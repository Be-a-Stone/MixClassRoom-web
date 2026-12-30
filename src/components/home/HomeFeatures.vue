<script setup>
import featureList from '../../data/features.js'

function clip(text, max = 52) {
  if (!text) return ''
  return text.length > max ? text.slice(0, max).trimEnd() + '…' : text
}
</script>

<template>
  <section class="home-section feat-sec" aria-labelledby="home-features-title">
    <div class="shell">
      <header class="section-head">
        <div>
          <span class="eyebrow">功能总览 · 选自 docs/product/FEATURES.md</span>
          <h2 id="home-features-title">10 项功能，对应界面图与验收口径</h2>
          <p>评审图表示期望效果，本地演示表示可以复现的动作。每项功能都标注对应图号与下一步可以进入的界面。</p>
        </div>
        <router-link to="/features" class="btn soft more-btn">查看完整功能总览 →</router-link>
      </header>

      <div class="feat-grid">
        <article v-for="f in featureList" :key="f.id" class="feat-card">
          <div class="feat-head">
            <span class="tag">{{ f.id }}</span>
            <h3>{{ f.name }}</h3>
          </div>
          <p class="feat-summary">{{ clip(f.summary, 48) }}</p>
          <div class="feat-foot">
            <small class="feat-refs">{{ f.refs }}</small>
            <div class="feat-links">
              <router-link :to="f.entry.to">{{ f.entry.label }} →</router-link>
              <router-link to="/features" class="secondary">总览</router-link>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.home-section {
  padding: 54px 0 8px;
}

.feat-sec {
  margin-top: 40px;
  padding: 46px 0 40px;
  background: var(--bg-2);
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 24px;
}

.eyebrow {
  display: inline-block;
  color: var(--accent);
  font-size: 12.5px;
  font-weight: 680;
  letter-spacing: 0.02em;
  margin-bottom: 6px;
}

.section-head h2 {
  margin-bottom: 8px;
}

.section-head p {
  color: #465a70;
  font-size: 14.5px;
  line-height: 1.7;
  max-width: 720px;
}

.more-btn {
  flex-shrink: 0;
}

.feat-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 13px;
}

.feat-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 16px 13px;
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 16px;
  transition: border-color 0.15s, box-shadow 0.15s, transform 0.15s;
}

.feat-card:hover {
  border-color: #b3aef0;
  box-shadow: 0 10px 26px rgba(20, 36, 56, 0.09);
  transform: translateY(-2px);
}

.feat-head {
  display: flex;
  align-items: center;
  gap: 8px;
}

.feat-head .tag {
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
}

.feat-head h3 {
  font-size: 15px;
  line-height: 1.4;
}

.feat-summary {
  font-size: 13px;
  line-height: 1.68;
  color: #42586e;
  flex: 1;
}

.feat-foot {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 9px;
  border-top: 1px dashed var(--line);
}

.feat-refs {
  display: block;
  font-size: 11.5px;
  color: #7a8ba0;
  line-height: 1.45;
}

.feat-links {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12.8px;
  font-weight: 620;
}

.feat-links a {
  color: var(--accent);
}

.feat-links a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.feat-links .secondary {
  color: var(--muted);
  font-weight: 560;
}

@media (max-width: 1180px) {
  .feat-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 760px) {
  .feat-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .section-head {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  .feat-sec {
    padding: 34px 0 30px;
    margin-top: 30px;
  }
}

@media (max-width: 480px) {
  .feat-grid {
    grid-template-columns: 1fr;
  }
}
</style>
