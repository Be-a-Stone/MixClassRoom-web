<script setup>
defineProps({
  card: { type: Object, required: true },
})
</script>

<template>
  <article class="feature card">
    <router-link
      v-if="card.cover"
      class="shot"
      :to="card.galleryTo"
      :aria-label="`查看 ${card.id} ${card.name} 的代表界面 ${card.cover.code} ${card.cover.title}，前往界面图册`"
    >
      <img
        :src="card.cover.src"
        :alt="`${card.cover.code} ${card.cover.device} · ${card.cover.title}`"
        loading="lazy"
        decoding="async"
      />
      <span class="shot-chip">
        <span class="mono">{{ card.cover.code }}</span>
        <span class="shot-chip-text">{{ card.cover.device }} · {{ card.cover.title }}</span>
      </span>
    </router-link>

    <div class="feature-body">
      <div class="feature-title">
        <span class="tag">{{ card.id }}</span>
        <h3>{{ card.name }}</h3>
      </div>

      <p class="refs">
        <span class="refs-label">图号</span>
        <span>{{ card.refs }}</span>
      </p>

      <p class="summary">{{ card.summary }}</p>
      <p class="detail">{{ card.detail }}</p>

      <div class="feature-actions">
        <router-link class="btn primary" :to="card.entry.to">{{ card.entry.label }}</router-link>
        <router-link v-if="card.cover" class="btn" :to="card.galleryTo">查看界面</router-link>
      </div>
    </div>
  </article>
</template>

<style scoped>
.feature {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
}

.feature:hover {
  border-color: #cfd5f3;
  box-shadow: 0 12px 34px #14243814;
  transform: translateY(-2px);
}

.shot {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 232px;
  padding: 16px 18px 38px;
  background:
    radial-gradient(120% 90% at 12% 0%, #ffffff 0%, transparent 55%),
    linear-gradient(160deg, #eef1fa 0%, #e7ebf7 58%, #edf3f0 100%);
  border-bottom: 1px solid var(--line);
  overflow: hidden;
}

.shot img {
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 10px 24px #14243824;
  transition: transform 0.22s ease;
}

.shot:hover img {
  transform: translateY(-2px) scale(1.015);
}

.shot-chip {
  position: absolute;
  left: 14px;
  bottom: 11px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: calc(100% - 28px);
  padding: 2px 9px;
  border: 1px solid var(--line);
  border-radius: 7px;
  background: #ffffffe6;
  color: #4a5a70;
  font-size: 12px;
  line-height: 1.6;
  white-space: nowrap;
  overflow: hidden;
}

.shot-chip .mono {
  flex: none;
  color: var(--accent);
  font-weight: 650;
}

.shot-chip-text {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.feature-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 8px;
  padding: 18px 20px 20px;
}

.feature-title {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 10px;
}

.feature-title h3 {
  font-size: 18px;
  letter-spacing: -0.01em;
}

.refs {
  display: flex;
  align-items: baseline;
  gap: 8px;
  color: #5c6a7d;
  font-size: 13px;
  line-height: 1.55;
}

.refs-label {
  flex: none;
  padding: 1px 6px;
  border-radius: 5px;
  background: #eef0f8;
  color: #5c6a7d;
  font-size: 11px;
  font-weight: 650;
  letter-spacing: 0.04em;
}

.summary {
  color: var(--ink);
  font-size: 15px;
  font-weight: 560;
  line-height: 1.6;
}

.detail {
  color: var(--muted-2);
  font-size: 13.5px;
  line-height: 1.7;
}

.feature-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: auto;
  padding-top: 10px;
}

.feature-actions .btn {
  flex: 1 1 140px;
}

@media (max-width: 900px) {
  .shot {
    height: 210px;
  }
}

@media (max-width: 560px) {
  .shot {
    height: 190px;
    padding: 12px 14px 36px;
  }

  .feature-body {
    padding: 16px 16px 18px;
  }
}
</style>
