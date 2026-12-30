import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('./pages/HomePage.vue'), meta: { title: '弥帧上课 · MixClassRoom' } },
  { path: '/features', name: 'features', component: () => import('./pages/FeaturesPage.vue'), meta: { title: '功能总览 · 弥帧上课' } },
  { path: '/demo', name: 'demo', component: () => import('./pages/DemoPage.vue'), meta: { title: '功能界面演示 · 弥帧上课' } },
  { path: '/gallery', name: 'gallery', component: () => import('./pages/GalleryPage.vue'), meta: { title: '界面图册 · 弥帧上课' } },
  { path: '/classroom', name: 'classroom', component: () => import('./pages/ClassroomPage.vue'), meta: { title: '课堂控屏演示 · 弥帧上课' } },
  { path: '/graphs', name: 'graphs', component: () => import('./pages/GraphsPage.vue'), meta: { title: '课程图谱 · 弥帧上课' } },
  { path: '/about', name: 'about', component: () => import('./pages/AboutPage.vue'), meta: { title: '关于项目 · 弥帧上课' } },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: 80, behavior: 'smooth' }
    return { top: 0 }
  },
})

router.afterEach((to) => {
  if (to.meta?.title) document.title = to.meta.title
})

export default router
