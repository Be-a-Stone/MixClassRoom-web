<script setup>
import { computed } from 'vue'
import { pad2 } from './galleryKinds.js'

const props = defineProps({
  chapter: { type: Number, default: 0 },
  chapters: { type: Array, default: () => [] },
  count: { type: Number, default: 0 },
})

const info = computed(() => (props.chapter ? props.chapters[props.chapter - 1] || null : null))
</script>

<template>
  <section class="chapter-info" aria-live="polite">
    <div v-if="info" class="ci-copy">
      <small>第 {{ pad2(chapter) }} 章　/　{{ info.time }}</small>
      <h2>{{ info.title }}</h2>
      <p>{{ info.lede }}</p>
    </div>
    <div v-else class="ci-copy">
      <small>界面索引　/　10 个章节</small>
      <h2>按教学流程找画面</h2>
      <p>点选章节可查看该章的界面截图并进入对应的交互演示，也可以直接查看这次新增的选课、个人建库和投稿界面。</p>
    </div>
    <div class="ci-actions">
      <template v-if="info">
        <span class="tag">本章 {{ count }} 张</span>
        <router-link class="btn primary" :to="{ path: '/demo', query: { chapter } }">试走本章 →</router-link>
      </template>
      <template v-else>
        <router-link class="btn" to="/features">功能总览</router-link>
        <router-link class="btn primary" to="/demo">打开功能演示 →</router-link>
      </template>
    </div>
  </section>
</template>

<style scoped>
.chapter-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px 24px;
  flex-wrap: wrap;
  background: var(--paper);
  border: 1px solid #e0e6ee;
  border-radius: 16px;
  padding: 18px 23px;
  box-shadow: var(--shadow);
}

.ci-copy {
  flex: 1 1 420px;
  min-width: 0;
}

.ci-copy small {
  display: block;
  margin-bottom: 4px;
  color: #6458d0;
  font-weight: 630;
}

.ci-copy h2 {
  font-size: 22px;
  line-height: 1.5;
  letter-spacing: -0.03em;
}

.ci-copy p {
  margin-top: 5px;
  max-width: 760px;
  color: #485d71;
}

.ci-actions {
  display: flex;
  align-items: center;
  gap: 9px;
  flex-wrap: wrap;
}

@media (max-width: 610px) {
  .chapter-info {
    padding: 16px;
  }

  .ci-copy h2 {
    font-size: 19px;
  }

  .ci-copy p {
    font-size: 14px;
  }
}
</style>
