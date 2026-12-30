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
      <router-link to="/" class="brand" aria-label="弥帧上课 首页">
        <i class="mark" aria-hidden="true"><em></em></i>
        <span>弥帧上课</span>
        <small class="brand-sub">MixClassRoom</small>
      </router-link>
      <nav class="desktop-nav" aria-label="主导航">
        <router-link
          v-for="item in nav"
          :key="item.to"
          :to="item.to"
          class="nav-link"
          :class="{ active: route.path === item.to }"
        >{{ item.label }}</router-link>
      </nav>
      <button class="menu-btn" type="button" :aria-expanded="open" aria-label="菜单" @click="open = !open">
        <span></span><span></span><span></span>
      </button>
    </div>
    <transition name="fade">
      <nav v-if="open" class="mobile-nav" aria-label="移动导航">
        <router-link
          v-for="item in nav"
          :key="item.to"
          :to="item.to"
          class="mobile-link"
          :class="{ active: route.path === item.to }"
        >{{ item.label }}</router-link>
      </nav>
    </transition>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: saturate(1.2) blur(10px);
  border-bottom: 1px solid var(--line);
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  min-height: var(--nav-h);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 20px;
  font-weight: 730;
  letter-spacing: -0.5px;
  white-space: nowrap;
}

.mark {
  position: relative;
  display: inline-block;
  width: 32px;
  height: 30px;
  border-radius: 9px;
  background: linear-gradient(145deg, #826aff, #4a3ddd);
  transform: skewX(-6deg);
  box-shadow: 0 4px 8px #4533be22;
}

.mark::before,
.mark::after,
.mark em {
  position: absolute;
  content: '';
  width: 3px;
  bottom: 7px;
  height: 14px;
  left: 8px;
  border-radius: 4px;
  background: #fff;
}

.mark::after {
  left: 21px;
  height: 17px;
}

.mark em {
  left: 14.5px;
  height: 10px;
}

.brand-sub {
  font-size: 12px;
  font-weight: 500;
  color: var(--muted);
  letter-spacing: 0.01em;
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: 2px;
}

.nav-link {
  padding: 8px 13px;
  border-radius: 9px;
  font-size: 14px;
  font-weight: 550;
  color: #4a5c72;
  transition: background 0.15s, color 0.15s;
  white-space: nowrap;
}

.nav-link:hover {
  background: #eef0f8;
  color: var(--accent);
}

.nav-link.active {
  background: var(--tint);
  color: #4e42c3;
  font-weight: 650;
}

.menu-btn {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  width: 40px;
  height: 40px;
  padding: 0 9px;
  border-radius: 9px;
  border: 1px solid var(--line);
  background: #fff;
}

.menu-btn span {
  display: block;
  height: 2px;
  border-radius: 2px;
  background: var(--ink);
}

.mobile-nav {
  display: none;
  padding: 8px 4% 14px;
  border-top: 1px solid var(--line);
  background: #fff;
}

.mobile-link {
  display: block;
  padding: 11px 12px;
  border-radius: 9px;
  font-size: 15px;
  font-weight: 550;
  color: #384d62;
}

.mobile-link.active {
  background: var(--tint);
  color: #4e42c3;
}

@media (max-width: 980px) {
  .desktop-nav {
    display: none;
  }
  .menu-btn {
    display: flex;
  }
  .mobile-nav {
    display: block;
  }
  .brand-sub {
    display: none;
  }
}
</style>
