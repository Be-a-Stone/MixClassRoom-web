<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const open = ref(false)
const nav = [
  { to: '/', label: '首页' },
  { to: '/features', label: '功能总览' },
  { to: '/demo', label: '功能演示' },
  { to: '/gallery', label: '界面图册' },
  { to: '/classroom', label: '课堂控屏' },
  { to: '/graphs', label: '课程图谱' },
  { to: '/about', label: '关于项目' },
]
watch(() => route.fullPath, () => { open.value = false })
</script>

<template>
  <header class="site-header">
    <div class="shell bar">
      <router-link to="/" class="brand" aria-label="弥帧上课首页">
        <span class="mark" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="brand-name">弥帧上课<small>MixClassRoom</small></span>
      </router-link>
      <nav class="desktop-nav" aria-label="主导航">
        <router-link v-for="item in nav" :key="item.to" :to="item.to" class="nav-link" :class="{ active: route.path === item.to }">{{ item.label }}</router-link>
      </nav>
      <a class="github" href="https://github.com/ben6byte/MixClassRoom" target="_blank" rel="noopener noreferrer" aria-label="在 GitHub 查看 MixClassRoom">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5A3.9 3.9 0 0 1 6.7 8.7a3.6 3.6 0 0 1 .1-2.7s.8-.3 2.8 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z"/></svg>
        <span>开源项目</span>
      </a>
      <button class="menu-btn" type="button" aria-controls="mobile-navigation" :aria-expanded="open" :aria-label="open ? '关闭菜单' : '打开菜单'" @click="open = !open"><span></span><span></span><span></span></button>
    </div>
    <transition name="fade">
      <nav v-if="open" id="mobile-navigation" class="mobile-nav shell" aria-label="移动导航">
        <router-link v-for="item in nav" :key="item.to" :to="item.to" class="mobile-link" :class="{ active: route.path === item.to }">{{ item.label }}<span aria-hidden="true">↗</span></router-link>
        <a class="mobile-github" href="https://github.com/ben6byte/MixClassRoom" target="_blank" rel="noopener noreferrer">在 GitHub 查看开源项目 ↗</a>
      </nav>
    </transition>
  </header>
</template>

<style scoped>
.site-header { position: sticky; top: 0; z-index: 50; background: rgba(255,255,255,.88); backdrop-filter: blur(18px); border-bottom: 1px solid rgba(229,232,241,.8); }
.bar { display: flex; align-items: center; gap: 20px; min-height: var(--nav-h); }
.brand { display: inline-flex; align-items: center; gap: 10px; flex-shrink: 0; }
.mark { display: flex; align-items: flex-end; justify-content: center; gap: 3px; width: 34px; height: 36px; padding: 8px; border-radius: 10px; background: var(--accent); transform: skewX(-7deg); }
.mark i { display: block; width: 3px; height: 13px; background: #fff; border-radius: 2px; }
.mark i:nth-child(2) { height: 9px; }.mark i:last-child { height: 17px; }
.brand-name { display: flex; flex-direction: column; font-size: 18px; font-weight: 750; line-height: 1.3; letter-spacing: -.025em; }
.brand-name small { color: var(--muted); font-size: 9px; font-weight: 550; letter-spacing: .035em; }
.desktop-nav { display: flex; justify-content: center; align-items: center; gap: 2px; margin-left: auto; }
.nav-link { padding: 8px 10px; font-size: 13px; font-weight: 550; color: #525e76; white-space: nowrap; border-radius: 8px; transition: color .15s, background .15s; }
.nav-link:hover { color: var(--accent); background: var(--bg-2); }
.nav-link.active { color: var(--accent); font-weight: 700; }
.github { display: inline-flex; align-items: center; gap: 7px; padding: 7px 12px; border-left: 1px solid var(--line); color: var(--muted-2); font-size: 12px; white-space: nowrap; }
.github svg { width: 20px; height: 20px; fill: currentColor; }.github:hover { color: var(--accent); }
.menu-btn { display: none; position: relative; width: 42px; height: 42px; margin-left: auto; border: 0; border-radius: 10px; background: transparent; }
.menu-btn span { position: absolute; left: 10px; width: 22px; height: 1.5px; border-radius: 2px; background: var(--ink); transition: transform .2s, opacity .2s, top .2s; }
.menu-btn span:nth-child(1) { top: 13px; }.menu-btn span:nth-child(2) { top: 20px; }.menu-btn span:nth-child(3) { top: 27px; }
.menu-btn[aria-expanded='true'] span:nth-child(1) { top: 20px; transform: rotate(45deg); }.menu-btn[aria-expanded='true'] span:nth-child(2) { opacity: 0; }.menu-btn[aria-expanded='true'] span:nth-child(3) { top: 20px; transform: rotate(-45deg); }
.mobile-nav { display: none; padding-top: 8px; padding-bottom: 20px; }
.mobile-link { display: flex; justify-content: space-between; align-items: center; min-height: 46px; padding: 10px 6px; border-bottom: 1px solid var(--line); font-size: 16px; color: var(--muted-2); }
.mobile-link.active { color: var(--accent); font-weight: 700; }.mobile-github { display: block; margin-top: 18px; font-size: 13px; color: var(--accent); }
@media (max-width: 1150px) { .desktop-nav { display: none; }.github { margin-left: auto; border: 0; }.menu-btn { display: block; margin-left: 0; }.mobile-nav { display: block; } }
@media (max-width: 560px) { .github span { display: none; }.github { padding: 8px; }.bar { gap: 8px; } }
</style>
