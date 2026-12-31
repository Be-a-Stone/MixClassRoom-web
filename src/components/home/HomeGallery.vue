<script setup>
import { computed } from 'vue'
import { GALLERY, galleryImageUrl, CHAPTERS } from '../../services/contentApi.js'

// 代表图：覆盖教师电脑 / 教师手机 / 三端对照 / 大屏 / 学生电脑 / 学生手机 / 新增交互
const PICKS = ['D01', 'M04-03', 'S01', 'B02', 'D05', 'N01', 'M07-01', 'D08']

const picks = computed(() =>
  PICKS.map((code) => {
    const g = GALLERY.find((item) => item.code === code)
    if (!g) return null
    // M 为教师/学生手机、N 为新增手机交互图，均为竖屏；D / S / B / P 为横屏
    const isPortrait = /^[MN]/.test(g.code)
    return {
      ...g,
      src: galleryImageUrl(g),
      chapterName: CHAPTERS[g.chapter - 1]?.name || '',
      portrait: isPortrait,
    }
  }).filter(Boolean),
)
</script>

<template>
  <section class="home-section" aria-labelledby="home-gallery-title">
    <div class="shell">
      <header class="section-head">
        <div>
          <span class="eyebrow">界面先看 · 选自 78 张界面图册</span>
          <h2 id="home-gallery-title">同一堂课，老师和学生各看什么？</h2>
          <p>
            70 张 043 多端设计图与 8 张新增交互状态，按 10 章教学流程重排。点任意一张，进入对应章节的界面图册。
          </p>
        </div>
        <router-link to="/gallery" class="btn soft more-btn">查看全部 78 张界面 →</router-link>
      </header>

      <div class="pic-grid">
        <router-link
          v-for="p in picks"
          :key="p.code"
          :to="`/gallery?chapter=${p.chapter}`"
          class="pic-card"
          :class="{ portrait: p.portrait }"
        >
          <span class="pic-frame">
            <img :src="p.src" :alt="`${p.code} ${p.title}`" loading="lazy" />
            <span class="pic-auto" aria-hidden="true">{{ p.code }}</span>
          </span>
          <span class="pic-meta">
            <span class="pic-code">{{ p.code }} <em>/ {{ p.device }}</em></span>
            <strong>{{ p.title }}</strong>
            <small>第 {{ p.chapter }} 章 · {{ p.chapterName }}</small>
          </span>
        </router-link>
      </div>
    </div>
  </section>
</template>

<style scoped>
.home-section {
  padding: 92px 0;
}

.section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 36px;
  margin-bottom: 36px;
}

.eyebrow {
  display: inline-block;
  color: var(--accent);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  margin-bottom: 12px;
}

.section-head h2 {
  margin-bottom: 14px;
  text-wrap: balance;
}

.section-head p {
  color: var(--muted-2);
  font-size: 15px;
  line-height: 1.85;
  max-width: 720px;
}

.more-btn {
  flex-shrink: 0;
}

.pic-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
}

.pic-card {
  display: flex;
  flex-direction: column;
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 16px;
  overflow: hidden;
  transition: transform 0.16s ease, box-shadow 0.16s ease, border-color 0.16s ease;
}

.pic-card:hover {
  transform: translateY(-3px);
  border-color: #8177e9;
  box-shadow: 0 14px 34px rgba(20, 36, 56, 0.11);
}

.pic-frame {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #e7edf5;
  height: 200px;
  padding: 12px;
  overflow: hidden;
}

.pic-frame img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  border-radius: 7px;
  box-shadow: 0 4px 12px rgba(15, 34, 52, 0.16);
  transition: transform 0.25s ease;
}

.pic-card:hover .pic-frame img {
  transform: scale(1.03);
}

.pic-card.portrait .pic-frame img {
  max-width: 76%;
}

.pic-auto {
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 3px 8px;
  border-radius: 7px;
  background: rgba(15, 38, 61, 0.86);
  color: #e4f6ef;
  font-size: 11.5px;
  font-weight: 620;
  letter-spacing: 0.02em;
}

.pic-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 12px 14px 14px;
}

.pic-code {
  font-size: 12px;
  font-weight: 650;
  color: #5a4ac5;
}

.pic-code em {
  font-style: normal;
  font-weight: 500;
  color: #7d8ba0;
}

.pic-meta strong {
  font-size: 15px;
  font-weight: 650;
  line-height: 1.45;
  color: var(--ink);
}

.pic-meta small {
  font-size: 12px;
  color: var(--muted);
  margin-top: 1px;
}

@media (max-width: 1080px) {
  .pic-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 760px) {
  .pic-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }
  .section-head {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  .home-section {
    padding: 64px 0;
  }
  .pic-frame {
    height: 150px;
    padding: 8px;
  }
  .pic-meta {
    padding: 10px 11px 12px;
  }
  .pic-meta strong {
    font-size: 14px;
  }
}

@media (max-width: 420px) {
  .pic-frame {
    height: 128px;
  }
}
</style>
