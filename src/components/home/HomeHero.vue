<script setup>
import { computed } from 'vue'
import { GALLERY, galleryImageUrl } from '../../services/contentApi.js'

const props = defineProps({
  heroCode: { type: String, default: 'S01' },
})

const hero = computed(() => GALLERY.find((g) => g.code === props.heroCode))
const heroSrc = computed(() => (hero.value ? galleryImageUrl(hero.value) : ''))
</script>

<template>
  <section class="hero" aria-labelledby="home-hero-title">
    <div class="hero-inner shell">
      <div class="hero-copy">
        <span class="hero-tag">AI 辅助教学平台</span>
        <h1 id="home-hero-title">
          弥帧上课 <span class="dot">·</span> <span class="accent">MixClassRoom</span>
        </h1>
        <p class="hero-sub">
          通用的 AI 辅助教学平台，10 图谱辅助快速建立课程，教师备课、上课、学生自学一体化平台
        </p>
        <p class="hero-desc">
          以《微电影编导》的双人对话为例，在同一个任务里对照教师备课、学生跟课、实践、反馈和自主学习。
          从王老师带来的原片，到李晨贡献的错例——人物明明没有动，为什么切一镜就换边了？
        </p>
        <div class="hero-actions">
          <router-link to="/demo" class="btn-hero primary">从建课走到知识共建 →</router-link>
          <router-link to="/classroom" class="btn-hero">体验手机控屏 ↗</router-link>
        </div>
        <div class="hero-links">
          <router-link to="/gallery">查看 78 张界面</router-link>
          <span class="sep" aria-hidden="true">·</span>
          <router-link to="/graphs">十类图谱</router-link>
          <span class="sep" aria-hidden="true">·</span>
          <router-link to="/features">功能总览</router-link>
        </div>
      </div>

      <figure class="hero-visual">
        <router-link to="/classroom" class="hero-still" aria-label="查看课堂控屏演示">
          <img
            v-if="heroSrc"
            :src="heroSrc"
            :alt="hero?.title || '教师手机、大屏与学生手机公开内容对照'"
            width="1920"
            height="1080"
          />
          <span class="still-cta">试试手机控屏 ↗</span>
        </router-link>
        <figcaption>
          <span class="cap-mark" aria-hidden="true"></span>
          教师先点亮第 7 条，再点亮第 2 条。学生只看到已公开内容。
          <small v-if="hero">图号 {{ hero.code }} · {{ hero.device }}</small>
        </figcaption>
      </figure>
    </div>
    <div class="hero-glow" aria-hidden="true"></div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #152c3e 0%, #182243 100%);
  color: #fff;
  padding: 46px 0 54px;
}

.hero-glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(620px 320px at 88% 8%, rgba(95, 85, 239, 0.26), transparent 70%),
    radial-gradient(520px 300px at 6% 100%, rgba(178, 239, 212, 0.12), transparent 70%);
}

.hero-inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1.02fr 1.06fr;
  gap: 42px;
  align-items: center;
}

.hero-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid rgba(178, 239, 212, 0.42);
  background: rgba(178, 239, 212, 0.12);
  color: #b2efd4;
  font-size: 12.5px;
  font-weight: 620;
  letter-spacing: 0.03em;
}

.hero-tag::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #b2efd4;
}

.hero h1 {
  margin: 16px 0 14px;
  font-size: clamp(30px, 3.6vw, 48px);
  line-height: 1.22;
  letter-spacing: -0.035em;
}

.hero h1 .dot {
  color: #7f93ad;
  font-weight: 500;
}

.hero h1 .accent {
  color: #aaead7;
}

.hero-sub {
  color: #dbe7f2;
  font-size: 17px;
  font-weight: 560;
  line-height: 1.6;
  max-width: 560px;
}

.hero-desc {
  margin-top: 12px;
  color: #a9bdd0;
  font-size: 14.5px;
  line-height: 1.75;
  max-width: 560px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 24px;
}

.btn-hero {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 10px 20px;
  border-radius: 11px;
  background: #2a4256;
  color: #fff;
  font-size: 14.5px;
  font-weight: 600;
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: background 0.15s, transform 0.15s, box-shadow 0.15s;
}

.btn-hero:hover {
  background: #33506a;
  transform: translateY(-1px);
}

.btn-hero.primary {
  background: #b2efd4;
  color: #0f493e;
  border-color: transparent;
  box-shadow: 0 8px 24px rgba(15, 73, 62, 0.28);
}

.btn-hero.primary:hover {
  background: #9fe8ca;
  color: #0f493e;
}

.hero-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 18px;
  font-size: 13.5px;
}

.hero-links a {
  color: #c7d7e6;
  border-bottom: 1px dashed rgba(199, 215, 230, 0.42);
  padding-bottom: 1px;
}

.hero-links a:hover {
  color: #fff;
  border-bottom-color: #b2efd4;
}

.hero-links .sep {
  color: #5b7389;
}

.hero-visual {
  margin: 0;
}

.hero-still {
  position: relative;
  display: block;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: #0f2234;
  box-shadow: 0 24px 60px rgba(4, 12, 22, 0.45);
  aspect-ratio: 16 / 9;
}

.hero-still img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.35s ease;
}

.hero-still:hover img {
  transform: scale(1.015);
}

.still-cta {
  position: absolute;
  right: 12px;
  bottom: 12px;
  padding: 7px 13px;
  border-radius: 9px;
  background: rgba(15, 38, 61, 0.92);
  color: #e4f6ef;
  font-size: 13px;
  font-weight: 600;
  backdrop-filter: blur(4px);
}

.hero-visual figcaption {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 8px;
  margin-top: 12px;
  color: #c3d4e4;
  font-size: 13.5px;
  line-height: 1.6;
}

.hero-visual figcaption small {
  color: #8ba4ba;
  font-size: 12px;
  margin-left: auto;
}

.cap-mark {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #b2efd4;
  flex-shrink: 0;
  transform: translateY(-1px);
}

@media (max-width: 1000px) {
  .hero-inner {
    grid-template-columns: 1fr;
    gap: 26px;
  }
  .hero {
    padding: 34px 0 38px;
  }
  .hero-sub,
  .hero-desc {
    max-width: 640px;
  }
}

@media (max-width: 560px) {
  .hero h1 {
    font-size: 29px;
  }
  .hero-actions .btn-hero {
    flex: 1 1 100%;
  }
  .hero-sub {
    font-size: 15.5px;
  }
  .hero-desc {
    font-size: 14px;
  }
  .still-cta {
    font-size: 12px;
    padding: 6px 10px;
  }
}
</style>
