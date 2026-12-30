<script setup>
defineProps({
  items: { type: Array, required: true },
})
</script>

<template>
  <div class="read-grid">
    <article
      v-for="(item, i) in items"
      :key="item.title"
      class="read-card"
      :class="`r-${i % 4}`"
    >
      <div class="read-head">
        <span class="read-icon" aria-hidden="true">
          <svg
            v-if="i % 4 === 0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.9"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M4.5 12h14" />
            <path d="M13 6.2 18.8 12 13 17.8" />
          </svg>
          <svg
            v-else-if="i % 4 === 1"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.9"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M9.2 4.5 7.2 19.5M16.8 4.5l-2 15M4.2 9h16.6M3.2 15h16.6" />
          </svg>
          <svg
            v-else-if="i % 4 === 2"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.9"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M3.8 11.4V4.8a1 1 0 0 1 1-1h6.6l8.9 8.9a1.3 1.3 0 0 1 0 1.9l-5.7 5.7a1.3 1.3 0 0 1-1.9 0z" />
            <circle cx="8.1" cy="8.1" r="1.4" />
          </svg>
          <svg
            v-else
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.9"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M4 6.2h11M4 11.2h8M4 16.2h5.5" />
            <path d="m14.2 18.4 4.4-4.4 2 2-4.4 4.4-2.6.6z" />
          </svg>
        </span>
        <span class="read-no">读法 {{ String(i + 1).padStart(2, '0') }}</span>
      </div>
      <h3>{{ item.title }}</h3>
      <p>{{ item.body }}</p>
    </article>
  </div>
</template>

<style scoped>
.read-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.read-card {
  --tone: #5747dd;
  --tone-bg: #ecebff;
  --tone-ink: #4539be;
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 22px 20px 22px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 18px;
  box-shadow: 0 3px 16px rgba(20, 36, 56, 0.04);
}

.read-card.r-1 {
  --tone: #0f7a5c;
  --tone-bg: #e1f3eb;
  --tone-ink: #0a5942;
}

.read-card.r-2 {
  --tone: #b4731a;
  --tone-bg: #fff2da;
  --tone-ink: #7c4c12;
}

.read-card.r-3 {
  --tone: #34546e;
  --tone-bg: #e6eef5;
  --tone-ink: #284558;
}

.read-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.read-icon {
  display: inline-grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 11px;
  background: var(--tone-bg);
  color: var(--tone);
  flex-shrink: 0;
}

.read-icon svg {
  width: 20px;
  height: 20px;
}

.read-no {
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 0.06em;
  color: var(--tone-ink);
}

.read-card h3 {
  margin: 0 0 8px;
  font-size: 17px;
  font-weight: 680;
  color: var(--ink);
}

.read-card p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.8;
  color: #4c5f75;
}

@media (max-width: 1120px) {
  .read-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .read-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .read-card {
    padding: 18px 16px;
  }
}
</style>
