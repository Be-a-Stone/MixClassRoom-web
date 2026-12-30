<script setup>
const year = 2026
const links = [
  { to: '/features', label: '功能总览' },
  { to: '/demo', label: '功能演示' },
  { to: '/gallery', label: '界面图册' },
  { to: '/classroom', label: '课堂控屏' },
  { to: '/graphs', label: '课程图谱' },
  { to: '/about', label: '关于项目' },
]
</script>

<template>
  <footer class="site-footer">
    <div class="shell inner">
      <div class="brand-col">
        <strong>弥帧上课 · MixClassRoom</strong>
        <p>通用的 AI 辅助教学平台。10 图谱辅助快速建立课程，教师备课、上课、学生自学一体化。</p>
      </div>
      <div class="links">
        <router-link v-for="l in links" :key="l.to" :to="l.to">{{ l.label }}</router-link>
      </div>
    </div>
    <div class="shell legal">
      <small>页面使用虚构身份和预设数据，仅作产品演示；操作不会发给其他人，刷新即复位。</small>
      <small>© {{ year }} MixClassRoom · Web 宣传端</small>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: auto;
  background: #152c3e;
  color: #dbe6f0;
  padding: 36px 0 22px;
}

.inner {
  display: flex;
  justify-content: space-between;
  gap: 28px;
  flex-wrap: wrap;
}

.brand-col {
  max-width: 440px;
}

.brand-col strong {
  display: block;
  color: #fff;
  font-size: 17px;
  font-weight: 680;
  margin-bottom: 6px;
}

.brand-col p {
  font-size: 14px;
  line-height: 1.7;
  color: #a9bdd0;
}

.links {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 6px 18px;
}

.links a {
  font-size: 14px;
  color: #c7d7e6;
  padding: 4px 0;
}

.links a:hover {
  color: #fff;
}

.legal {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid #2a4055;
}

.legal small {
  color: #8fa6bb;
  font-size: 12.5px;
}
</style>
