<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { pad2 } from './galleryKinds.js'

const props = defineProps({
  open: { type: Boolean, default: false },
  item: { type: Object, default: null },
  index: { type: Number, default: 0 },
  total: { type: Number, default: 0 },
})

const emit = defineEmits(['close', 'prev', 'next'])

const panel = ref(null)
const closeBtn = ref(null)
let lastFocus = null
let prevOverflow = ''
let locked = false

function lockScroll() {
  if (locked) return
  prevOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  locked = true
}

function unlockScroll() {
  if (!locked) return
  document.body.style.overflow = prevOverflow
  locked = false
}

function prev() {
  emit('prev')
}

function next() {
  emit('next')
}

function close() {
  emit('close')
}

function onKey(e) {
  if (!props.open) return
  if (e.key === 'Escape') {
    e.preventDefault()
    close()
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    prev()
  } else if (e.key === 'ArrowRight') {
    e.preventDefault()
    next()
  } else if (e.key === 'Tab') {
    // 焦点留在灯箱内循环
    const focusables = panel.value?.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')
    if (!focusables?.length) return
    const list = [...focusables]
    const first = list[0]
    const last = list[list.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }
}

watch(
  () => props.open,
  async (isOpen) => {
    if (isOpen) {
      lastFocus = document.activeElement
      lockScroll()
      window.addEventListener('keydown', onKey)
      await nextTick()
      closeBtn.value?.focus()
    } else {
      window.removeEventListener('keydown', onKey)
      unlockScroll()
      if (lastFocus && typeof lastFocus.focus === 'function') {
        lastFocus.focus()
        lastFocus = null
      }
    }
  },
)

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  unlockScroll()
})
</script>

<template>
  <Teleport to="body">
    <transition name="lb">
      <div
        v-if="open && item"
        class="lb-backdrop"
        role="presentation"
        @click.self="close"
      >
        <div
          ref="panel"
          class="lb-panel"
          role="dialog"
          aria-modal="true"
          :aria-label="`查看大图：${item.code} ${item.title}`"
        >
          <div class="lb-head">
            <div class="lb-title">
              <span class="lb-code">{{ item.code }}</span>
              <span class="lb-device">{{ item.device }}</span>
              <b>{{ item.title }}</b>
            </div>
            <div class="lb-head-actions">
              <a class="btn lb-btn" :href="item.src" target="_blank" rel="noopener">打开原图 ↗</a>
              <button ref="closeBtn" type="button" class="btn lb-btn" @click="close">关闭</button>
            </div>
          </div>

          <div class="lb-stage" @click.self="close">
            <img :key="item.code" :src="item.src" :alt="item.title" class="lb-img" />
            <button type="button" class="lb-arrow left" aria-label="上一张" @click="prev">‹</button>
            <button type="button" class="lb-arrow right" aria-label="下一张" @click="next">›</button>
          </div>

          <p class="lb-desc">{{ item.desc }}</p>

          <div class="lb-foot">
            <button type="button" class="btn lb-btn" @click="prev">← 上一张</button>
            <div class="lb-meta">
              <small>第 {{ pad2(item.chapter) }} 章 · {{ item.chapterName }}</small>
              <span class="lb-count" aria-live="polite">{{ index + 1 }} / {{ total }}</span>
            </div>
            <router-link
              class="btn primary lb-btn lb-demo"
              :to="{ path: '/demo', query: { chapter: item.chapter } }"
            >试走本章 →</router-link>
            <button type="button" class="btn lb-btn" @click="next">下一张 →</button>
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<style scoped>
.lb-backdrop {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: rgba(7, 17, 28, 0.86);
  backdrop-filter: blur(3px);
}

.lb-panel {
  width: min(100%, 1440px);
  height: min(96vh, 96dvh);
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px 22px;
  background: #142437;
  color: #f2f7fb;
  border-radius: 15px;
  box-shadow: 0 24px 70px #00000066;
}

.lb-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  flex-shrink: 0;
}

.lb-title {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  min-width: 0;
}

.lb-code {
  border-radius: 6px;
  padding: 2px 7px;
  background: #2d4258;
  color: #cfe6ff;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 13px;
  font-weight: 700;
}

.lb-device {
  font-size: 13px;
  color: #9fc0d8;
}

.lb-title b {
  font-size: 18px;
  font-weight: 660;
}

.lb-head-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.lb-btn {
  background: #2d4258;
  border-color: transparent;
  color: #fff;
  min-height: 36px;
  padding: 7px 13px;
  font-size: 13.5px;
}

.lb-btn:hover {
  background: #3a5570;
  color: #fff;
}

.lb-btn.primary {
  background: var(--accent-2);
  color: #fff;
}

.lb-btn.primary:hover {
  background: #7068f5;
}

.lb-stage {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lb-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 9px;
  animation: lb-in 0.16s ease;
}

@keyframes lb-in {
  from {
    opacity: 0.35;
  }
  to {
    opacity: 1;
  }
}

.lb-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 56px;
  border: none;
  border-radius: 10px;
  background: #0c1a29b8;
  color: #fff;
  font-size: 30px;
  line-height: 1;
  opacity: 0.75;
  transition: background 0.13s, opacity 0.13s;
}

.lb-arrow:hover {
  background: #2d4258;
  opacity: 1;
}

.lb-arrow.left {
  left: 6px;
}

.lb-arrow.right {
  right: 6px;
}

.lb-desc {
  flex-shrink: 0;
  color: #d9e8f4;
  font-size: 14.5px;
  text-align: center;
}

.lb-foot {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.lb-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
}

.lb-meta small {
  color: #a9c2d6;
  font-size: 13px;
}

.lb-count {
  font-size: 13.5px;
  color: #e4f0fa;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
}

.lb-enter-active,
.lb-leave-active {
  transition: opacity 0.16s ease;
}

.lb-enter-active .lb-panel,
.lb-leave-active .lb-panel {
  transition: transform 0.16s ease;
}

.lb-enter-from,
.lb-leave-to {
  opacity: 0;
}

.lb-enter-from .lb-panel,
.lb-leave-to .lb-panel {
  transform: translateY(8px) scale(0.985);
}

@media (max-width: 720px) {
  .lb-backdrop {
    padding: 0;
  }

  .lb-panel {
    width: 100%;
    height: 100dvh;
    border-radius: 0;
    padding: 12px 14px;
    gap: 10px;
  }

  .lb-title b {
    font-size: 16px;
  }

  .lb-head-actions .lb-btn:first-child {
    display: none;
  }

  .lb-arrow {
    width: 34px;
    height: 46px;
    font-size: 24px;
  }

  .lb-desc {
    font-size: 13px;
    text-align: left;
  }

  .lb-foot {
    justify-content: center;
  }

  .lb-meta {
    order: -1;
    width: 100%;
  }

  .lb-demo {
    order: 1;
  }
}
</style>
