<script setup>
import { computed } from 'vue'
import { GALLERY, galleryImageUrl } from '../../services/contentApi.js'
const props = defineProps({ heroCode: { type: String, default: 'S01' } })
const hero = computed(() => GALLERY.find((g) => g.code === props.heroCode))
const heroSrc = computed(() => (hero.value ? galleryImageUrl(hero.value) : ''))
</script>

<template>
  <section class="hero" aria-labelledby="home-hero-title">
    <div class="hero-orbit" aria-hidden="true"></div>
    <div class="shell hero-inner">
      <div class="hero-copy">
        <span class="hero-tag"><i aria-hidden="true"></i>开源的 AI 辅助教学平台<span>OPEN SOURCE</span></span>
        <h1 id="home-hero-title">让教与学，<br />在每一帧中<span>发生连接。</span></h1>
        <p class="hero-sub">弥帧上课 · MixClassRoom</p>
        <p class="hero-desc">10 类图谱辅助快速建立课程，连接教师备课、课堂教学与学生自学。<br class="desktop-break" />从一段教学片段出发，让知识被理解、被实践，也被继续创造。</p>
        <div class="hero-actions"><router-link to="/demo" class="btn primary">开始体验教学全流程<span aria-hidden="true">→</span></router-link><router-link to="/classroom" class="btn">探索课堂控屏<span aria-hidden="true">↗</span></router-link></div>
        <div class="hero-trust"><span><i aria-hidden="true">✓</i>无需注册</span><span><i aria-hidden="true">✓</i>浏览器直接体验</span><span><i aria-hidden="true">✓</i>虚构数据，放心探索</span></div>
      </div>
      <figure class="hero-visual">
        <div class="window-dots" aria-hidden="true"><i></i><i></i><i></i></div>
        <router-link to="/classroom" class="hero-still" aria-label="查看课堂控屏演示"><img v-if="heroSrc" :src="heroSrc" :alt="hero?.title || '教师手机、大屏与学生手机公开内容对照'" width="1920" height="1080" /></router-link>
        <figcaption><span><i aria-hidden="true"></i>同一堂课，三块屏幕，各得其所</span><router-link to="/gallery">查看 78 张产品界面<span aria-hidden="true">→</span></router-link></figcaption>
      </figure>
      <div class="hero-foot"><span>备 课</span><i></i><span>上 课</span><i></i><span>自 学</span><i></i><span>共 建</span></div>
    </div>
  </section>
</template>

<style scoped>
.hero { position: relative; overflow: hidden; padding: 78px 0 0; background: #fff; }
.hero-orbit { position: absolute; width: 1000px; height: 600px; top: -320px; left: 50%; transform: translateX(-50%); background: radial-gradient(ellipse, rgba(111,90,230,.09), transparent 68%); pointer-events: none; }
.hero-inner { position: relative; }
.hero-copy { max-width: 830px; margin: auto; text-align: center; }
.hero-tag { display: inline-flex; align-items: center; gap: 8px; padding: 6px 8px 6px 12px; border: 1px solid #e1dcf8; border-radius: 999px; color: var(--accent-deep); background: #faf9ff; font-size: 12px; font-weight: 600; }.hero-tag i { width: 5px; height: 5px; border-radius: 50%; background: var(--accent); }.hero-tag > span { padding: 2px 7px; border-radius: 999px; background: #eeebff; font-size: 9px; letter-spacing: .07em; }
.hero h1 { margin: 28px 0 16px; font-size: clamp(48px,5.6vw,76px); font-weight: 720; line-height: 1.2; letter-spacing: -.055em; }.hero h1 > span { color: var(--accent); }
.hero-sub { color: var(--ink); font-size: 17px; font-weight: 600; letter-spacing: .015em; }.hero-desc { margin-top: 18px; color: var(--muted-2); font-size: 16px; line-height: 1.9; }
.hero-actions { display: flex; justify-content: center; gap: 12px; margin-top: 30px; }.hero-actions .btn { min-height: 50px; padding: 13px 26px; font-size: 15px; }.hero-actions .btn span { margin-left: 9px; font-size: 17px; }
.hero-trust { display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 22px; margin-top: 22px; color: var(--muted); font-size: 11.5px; }.hero-trust span { display: flex; align-items: center; gap: 5px; }.hero-trust i { color: #46836d; font-size: 11px; font-style: normal; }
.hero-visual { position: relative; max-width: 1120px; margin: 58px auto 0; border: 1px solid #dedbea; border-radius: 18px; background: #fff; box-shadow: 0 28px 90px rgba(55,43,131,.13), 0 4px 15px rgba(55,43,131,.04); }
.window-dots { display: flex; align-items: center; gap: 6px; height: 32px; padding: 0 14px; border-bottom: 1px solid #e9e7f1; }.window-dots i { width: 6px; height: 6px; border-radius: 50%; background: #d5d0e4; }.window-dots i:first-child { background: #b2a8d7; }
.hero-still { display: block; aspect-ratio: 16 / 9; overflow: hidden; background: #152c3e; }.hero-still img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s ease; }.hero-still:hover img { transform: scale(1.012); }
.hero-visual figcaption { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 20px; font-size: 12px; color: var(--muted-2); }.hero-visual figcaption > span { display: flex; align-items: center; gap: 7px; }.hero-visual figcaption i { width: 6px; height: 6px; background: #66b394; border-radius: 50%; }.hero-visual figcaption a { color: var(--accent); font-weight: 600; }.hero-visual figcaption a span { margin-left: 7px; }
.hero-foot { display: flex; align-items: center; justify-content: center; gap: 22px; margin: 44px 0 0; padding-bottom: 42px; color: #9591a9; font-size: 10px; font-weight: 650; letter-spacing: .22em; }.hero-foot i { width: 40px; height: 1px; background: #dedbe9; }
@media (max-width: 700px) { .hero { padding-top: 48px; }.hero h1 { font-size: clamp(34px,9.4vw,52px); letter-spacing: -.05em; }.hero-desc { font-size: 14px; }.desktop-break { display: none; }.hero-actions { flex-direction: column; max-width: 360px; margin-inline: auto; }.hero-actions .btn { width: 100%; }.hero-trust { gap: 8px 15px; font-size: 10px; }.hero-visual { margin-top: 38px; border-radius: 12px; }.window-dots { height: 23px; padding-left: 10px; }.window-dots i { width: 4px; height: 4px; }.hero-visual figcaption { padding: 11px 12px; font-size: 10px; flex-wrap: wrap; }.hero-visual figcaption a { white-space: nowrap; }.hero-foot { margin-top: 28px; padding-bottom: 30px; gap: 14px; font-size: 9px; }.hero-foot i { width: 20px; } }
</style>
