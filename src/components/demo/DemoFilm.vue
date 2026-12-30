<script setup>
import { computed, useId } from 'vue'
import { filmSvg } from './film.js'

const props = defineProps({
  flip: { type: Boolean, default: false },
  near: { type: Boolean, default: false },
})

// 渐变 id 需在每个实例内唯一；useId 在 Vue 3.5 可用，回退为 filmSvg 自增序号
let id = ''
try {
  id = 'g' + useId().replace(/[^a-zA-Z0-9]/g, '')
} catch {
  id = ''
}
const html = computed(() => filmSvg(props.flip, props.near, id || 'g0'))
</script>

<template>
  <svg
    class="film"
    viewBox="0 0 800 450"
    role="img"
    :aria-label="`书店对话分镜，橙衣人物在${flip ? '右' : '左'}`"
    v-html="html"
  />
</template>
