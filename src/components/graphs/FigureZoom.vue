<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'

defineProps({
  src: { type: String, required: true },
  alt: { type: String, required: true },
  caption: { type: String, required: true },
  figNo: { type: String, default: '' },
})

const open = ref(false)
const zoomed = ref(false)
const trigger = ref(null)
const closeBtn = ref(null)

function show() {
  zoomed.value = false
  open.value = true
}

function close() {
  open.value = false
  nextTick(() => trigger.value?.focus({ preventScroll: true }))
}

function onKey(e) {
  if (e.key === 'Escape') close()
}

watch(open, (v) => {
  if (v) {
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    nextTick(() => closeBtn.value?.focus({ preventScroll: true }))
  } else {
    window.removeEventListener('keydown', onKey)
    document.body.style.overflow = ''
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <figure class="figure">
    <button
      ref="trigger"
      class="figure-btn"
      type="button"
      :aria-label="`放大查看${figNo ? figNo + ' ' : ''}${caption}`"
      @click="show"
    >
      <img :src="src" :alt="alt" loading="lazy" decoding="async" />
      <span class="zoom-tip" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="6.5" />
          <path d="M16 16l4.5 4.5M11 8.2v5.6M8.2 11h5.6" />
        </svg>
        点击放大
      </span>
    </button>
    <figcaption>
      <span v-if="figNo" class="fig-no">{{ figNo }}</span>
      <span>{{ caption }}</span>
    </figcaption>

    <Teleport to="body">
      <transition name="fade">
        <div
          v-if="open"
          class="lightbox"
          role="dialog"
          aria-modal="true"
          :aria-label="`${figNo ? figNo + ' ' : ''}${caption}`"
          @click.self="close"
        >
          <button ref="closeBtn" class="lb-close" type="button" aria-label="关闭大图" @click="close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <div class="lb-panel">
            <div class="lb-stage" :class="{ zoomed }">
              <img
                class="lb-img"
                :src="src"
                :alt="alt"
                @click="zoomed = !zoomed"
              />
            </div>
            <div class="lb-bar">
              <span class="lb-cap">{{ figNo ? figNo + '　' : '' }}{{ caption }}</span>
              <span class="lb-hint">{{ zoomed ? '点击图片还原尺寸 · Esc 关闭' : '点击图片查看原始尺寸 · Esc 关闭' }}</span>
            </div>
          </div>
        </div>
      </transition>
    </Teleport>
  </figure>
</template>

<style scoped>
.figure {
  margin: 0;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
  overflow: hidden;
}

.figure-btn {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: #fff;
  cursor: zoom-in;
}

.figure-btn:focus-visible {
  outline: 3px solid #9da4ff;
  outline-offset: -3px;
}

.figure-btn img {
  display: block;
  width: 100%;
  height: auto;
}

.zoom-tip {
  position: absolute;
  right: 12px;
  bottom: 12px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 11px;
  border-radius: 999px;
  background: rgba(24, 38, 66, 0.82);
  color: #fff;
  font-size: 12px;
  font-weight: 560;
  line-height: 1.4;
  backdrop-filter: blur(4px);
  transition: background 0.15s, transform 0.15s;
}

.zoom-tip svg {
  width: 14px;
  height: 14px;
}

.figure-btn:hover .zoom-tip,
.figure-btn:focus-visible .zoom-tip {
  background: var(--accent);
  transform: translateY(-1px);
}

figcaption {
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding: 12px 18px;
  border-top: 1px solid var(--line);
  font-size: 13.5px;
  line-height: 1.6;
  color: #465a70;
}

.fig-no {
  flex-shrink: 0;
  padding: 2px 8px;
  border-radius: 6px;
  background: var(--tint);
  color: #4b3fc5;
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 0.02em;
}

/* 放大查看 */
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(10, 17, 31, 0.84);
  backdrop-filter: blur(6px);
}

.lb-close {
  position: absolute;
  top: 16px;
  right: 18px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: rgba(15, 24, 40, 0.6);
  color: #fff;
  transition: background 0.15s;
}

.lb-close:hover {
  background: var(--accent);
}

.lb-close svg {
  width: 20px;
  height: 20px;
}

.lb-panel {
  display: flex;
  flex-direction: column;
  max-width: 96vw;
  max-height: 94vh;
  background: #fff;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.45);
}

.lb-stage {
  display: flex;
  align-items: center;
  justify-content: center;
  max-height: calc(94vh - 56px);
  padding: 12px;
  overflow: auto;
  overscroll-behavior: contain;
  background: #fff;
}

.lb-stage.zoomed {
  display: block;
}

.lb-img {
  display: block;
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: calc(94vh - 84px);
  cursor: zoom-in;
}

.lb-stage.zoomed .lb-img {
  max-width: none;
  max-height: none;
  cursor: zoom-out;
}

.lb-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
  padding: 10px 16px;
  border-top: 1px solid var(--line);
  background: #fff;
}

.lb-cap {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ink);
  line-height: 1.5;
}

.lb-hint {
  font-size: 12px;
  color: var(--muted);
}

@media (max-width: 640px) {
  .lightbox {
    padding: 10px;
  }
  .lb-panel {
    max-width: 98vw;
    max-height: 96vh;
  }
  .lb-stage {
    max-height: calc(96vh - 54px);
    padding: 8px;
  }
  .lb-img {
    max-height: calc(96vh - 80px);
  }
  .lb-close {
    top: 10px;
    right: 10px;
    width: 38px;
    height: 38px;
  }
  .lb-hint {
    display: none;
  }
}
</style>
