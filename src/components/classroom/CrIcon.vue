<script setup>
// 线性图标：路径取自上游 art.js 的 paths，与课堂控屏样机保持一致。
import { computed } from 'vue'
import { ICON_PATHS } from './art.js'

const props = defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: null },
})
const d = computed(() => ICON_PATHS[props.name] || '')
const sw = computed(() => (props.name === 'dot' ? 3.8 : 1.8))
const style = computed(() => (props.size ? { width: props.size + 'px', height: props.size + 'px' } : null))
</script>

<template>
  <svg
    class="cr-ic"
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="sw"
    stroke-linecap="round"
    stroke-linejoin="round"
    :style="style"
  >
    <path :d="d" />
  </svg>
</template>

<style scoped>
.cr-ic {
  width: 1.24em;
  height: 1.24em;
  flex: none;
  display: inline-block;
  vertical-align: -0.23em;
}
</style>
