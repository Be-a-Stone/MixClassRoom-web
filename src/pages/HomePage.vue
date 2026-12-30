<script setup>
import HomeHero from '../components/home/HomeHero.vue'
import HomeStats from '../components/home/HomeStats.vue'
import HomeRoutes from '../components/home/HomeRoutes.vue'
import HomeGraphs from '../components/home/HomeGraphs.vue'
import HomeChapters from '../components/home/HomeChapters.vue'
import HomeFeatures from '../components/home/HomeFeatures.vue'
import HomeGallery from '../components/home/HomeGallery.vue'
import HomeDemos from '../components/home/HomeDemos.vue'
import HomeCta from '../components/home/HomeCta.vue'
</script>

<template>
  <main class="home-page">
    <HomeHero hero-code="S01" />
    <HomeStats />
    <HomeRoutes />
    <HomeGraphs />
    <HomeChapters />
    <HomeFeatures />
    <HomeGallery />
    <HomeDemos />
    <HomeCta />
  </main>
</template>

<style scoped>
.home-page {
  background: var(--bg);
}
</style>
