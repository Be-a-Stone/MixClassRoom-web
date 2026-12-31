<script setup>
const year = 2026
const product = [
  { to: '/features', label: '功能总览' },
  { to: '/demo', label: '功能演示' },
  { to: '/classroom', label: '课堂控屏' },
]
const resources = [
  { to: '/gallery', label: '界面图册' },
  { to: '/graphs', label: '课程图谱' },
  { to: '/about', label: '关于项目' },
]
</script>

<template>
  <footer class="site-footer">
    <div class="shell inner">
      <div class="brand-col">
        <router-link class="footer-brand" to="/">弥帧上课<span>MixClassRoom</span></router-link>
        <p>让每一份教学经验，<br />都成为下一次学习的起点。</p>
        <a href="https://github.com/ben6byte/MixClassRoom" target="_blank" rel="noopener noreferrer" class="repo">ben6byte/MixClassRoom ↗</a>
      </div>
      <div class="link-col"><strong>产品体验</strong><router-link v-for="l in product" :key="l.to" :to="l.to">{{ l.label }}</router-link></div>
      <div class="link-col"><strong>设计资料</strong><router-link v-for="l in resources" :key="l.to" :to="l.to">{{ l.label }}</router-link></div>
      <div class="note-col"><strong>关于本网站</strong><p>开源项目的 Web 宣传端。所有演示使用虚构身份与预设数据，不连接真实设备或教学服务。</p></div>
    </div>
    <div class="shell legal"><small>© {{ year }} MixClassRoom · 开放、共享、持续生长</small><small>Vue 3 · Vite · 纯前端静态演示</small></div>
  </footer>
</template>

<style scoped>
.site-footer { margin-top: auto; background: #f7f8fc; border-top: 1px solid var(--line); padding: 64px 0 24px; }
.inner { display: grid; grid-template-columns: 1.6fr .75fr .75fr 1fr; gap: 48px; }
.footer-brand { display: flex; align-items: baseline; gap: 9px; font-size: 21px; font-weight: 750; letter-spacing: -.03em; }.footer-brand span { color: var(--muted); font-size: 11px; font-weight: 500; letter-spacing: 0; }
.brand-col p { margin-top: 16px; font-size: 14px; line-height: 1.9; color: var(--muted-2); }.repo { display: inline-block; margin-top: 20px; color: var(--accent); font-size: 12px; font-family: ui-monospace, monospace; }.repo:hover { text-decoration: underline; }
.link-col { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; }.link-col strong,.note-col strong { margin-bottom: 6px; color: var(--ink); font-size: 13px; font-weight: 700; }.link-col a { color: var(--muted-2); font-size: 13px; }.link-col a:hover { color: var(--accent); }.note-col p { color: var(--muted); font-size: 12.5px; line-height: 1.85; }
.legal { display: flex; justify-content: space-between; gap: 12px; margin-top: 48px; padding-top: 20px; border-top: 1px solid var(--line); }.legal small { color: var(--muted); font-size: 11.5px; }
@media (max-width: 900px) { .inner { grid-template-columns: 1.4fr 1fr 1fr; gap: 32px; }.note-col { grid-column: 1 / -1; max-width: 520px; } }
@media (max-width: 560px) { .site-footer { padding-top: 44px; }.inner { grid-template-columns: 1fr 1fr; gap: 32px 20px; }.brand-col,.note-col { grid-column: 1 / -1; }.brand-col p br { display: none; }.legal { flex-direction: column; margin-top: 32px; } }
</style>
