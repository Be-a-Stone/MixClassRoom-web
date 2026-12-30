<template>
  <section class="home-cta" aria-labelledby="home-cta-title">
    <div class="shell cta-inner">
      <div class="cta-copy">
        <span class="cta-eyebrow">弥帧上课 · MixClassRoom</span>
        <h2 id="home-cta-title">从老师带来的原片，到学生贡献的错例</h2>
        <p>
          跟着王老师开课，再和李晨一起摆机、返修，把这次经验留下来。故事结束时，下一班的学生正在看李晨同意分享的错例。
        </p>
        <div class="cta-actions">
          <router-link to="/demo" class="btn mint">从建课走到知识共建 →</router-link>
          <router-link to="/classroom" class="btn cta-ghost">体验手机控屏 ↗</router-link>
        </div>
      </div>
      <div class="cta-side">
        <span class="tag cta-tag">10 章 · 14 分钟</span>
        <strong>00:00 建课 → 12:25 知识共建</strong>
        <small>《微电影编导》2401 班 · 虚构示例</small>
        <router-link to="/gallery" class="cta-side-link">先看 78 张界面 →</router-link>
      </div>
    </div>
  </section>
</template>

<style scoped>
.home-cta {
  margin-top: 56px;
  padding: 46px 0;
  background: linear-gradient(135deg, #152c3e 0%, #182243 100%);
  color: #fff;
  position: relative;
  overflow: hidden;
}

.home-cta::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(560px 280px at 92% 10%, rgba(95, 85, 239, 0.28), transparent 70%),
    radial-gradient(420px 240px at 0% 100%, rgba(178, 239, 212, 0.12), transparent 70%);
  pointer-events: none;
}

.cta-inner {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 36px;
  flex-wrap: wrap;
}

.cta-copy {
  max-width: 640px;
}

.cta-eyebrow {
  font-size: 12.5px;
  font-weight: 620;
  color: #b2efd4;
  letter-spacing: 0.03em;
}

.home-cta h2 {
  margin: 8px 0 10px;
  font-size: clamp(24px, 2.6vw, 36px);
  letter-spacing: -0.03em;
}

.home-cta p {
  color: #b7cadb;
  font-size: 14.5px;
  line-height: 1.75;
}

.cta-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 22px;
}

.cta-actions .btn {
  min-height: 44px;
  padding: 10px 20px;
  font-size: 14.5px;
}

.cta-ghost {
  background: #2a4256;
  color: #fff;
  border-color: rgba(255, 255, 255, 0.08);
}

.cta-ghost:hover {
  background: #33506a;
  color: #fff;
}

.cta-side {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  padding: 20px 24px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.14);
  min-width: 250px;
}

.cta-tag {
  background: rgba(178, 239, 212, 0.16);
  color: #b2efd4;
  margin-bottom: 4px;
}

.cta-side strong {
  font-size: 15px;
  line-height: 1.5;
}

.cta-side small {
  color: #93a9be;
  font-size: 12.5px;
}

.cta-side-link {
  margin-top: 8px;
  font-size: 13.5px;
  font-weight: 620;
  color: #b2efd4;
}

.cta-side-link:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

@media (max-width: 700px) {
  .home-cta {
    margin-top: 38px;
    padding: 34px 0;
  }
  .cta-inner {
    flex-direction: column;
    align-items: stretch;
  }
  .cta-actions .btn {
    flex: 1 1 100%;
  }
}
</style>
