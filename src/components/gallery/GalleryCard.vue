<script setup>
import { computed } from 'vue'
import { isNewCode, isWide, kindOf } from './galleryKinds.js'

const props = defineProps({
  item: { type: Object, required: true },
  eager: { type: Boolean, default: false },
})

defineEmits(['open'])

const kind = computed(() => kindOf(props.item.code))
const wide = computed(() => isWide(props.item.code))
const isNew = computed(() => isNewCode(props.item.code))
</script>

<template>
  <button
    type="button"
    class="cell"
    :class="[`kind-${kind}`, { wide }]"
    :aria-label="`放大查看 ${item.code} ${item.title}`"
    @click="$emit('open')"
  >
    <span class="frame">
      <img :src="item.src" :alt="item.title" :loading="eager ? 'eager' : 'lazy'" decoding="async" />
    </span>
    <span class="desc">
      <span class="meta">
        <span class="badge">{{ item.code }}</span>
        <span class="device">{{ item.device }}</span>
        <span v-if="isNew" class="new-tag">新增</span>
      </span>
      <b>{{ item.title }}</b>
      <p>{{ item.desc }}</p>
    </span>
  </button>
</template>

<style scoped>
.cell {
  /* 编号首字母 / 设备的色系 */
  --c-bg: #eae8ff;
  --c-ink: #493eb5;
  --c-line: #8177e9;
  display: flex;
  flex-direction: column;
  text-align: left;
  padding: 0;
  background: var(--paper);
  border: 1px solid #e1e7ed;
  border-radius: 15px;
  overflow: hidden;
  transition: box-shadow 0.15s, border-color 0.15s, transform 0.15s;
}

.cell.kind-d {
  --c-bg: #e3ecff;
  --c-ink: #1d4c9e;
}

.cell.kind-m {
  --c-bg: #e2f4f0;
  --c-ink: #0b6458;
}

.cell.kind-p {
  --c-bg: #fdf0dc;
  --c-ink: #80510f;
}

.cell.kind-s {
  --c-bg: #f1e4fb;
  --c-ink: #6a2ba3;
}

.cell.kind-b {
  --c-bg: #e4eaf1;
  --c-ink: #3f5870;
}

.cell.kind-n {
  --c-bg: #ffe6dc;
  --c-ink: #a33d18;
  --c-line: #e0794f;
}

.cell:hover {
  box-shadow: 0 8px 22px #12243a14;
  border-color: var(--c-line);
  transform: translateY(-1px);
}

.frame {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f2f3f8;
  height: 260px;
  max-height: 420px;
  padding: 18px;
  overflow: hidden;
}

.frame img {
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: 7px;
  box-shadow: 0 4px 10px #0f223416;
  background: #fff;
}

.desc {
  display: block;
  padding: 14px 17px 16px;
}

.meta {
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
}

.badge {
  display: inline-flex;
  align-items: center;
  border-radius: 6px;
  padding: 2px 7px;
  background: var(--c-bg);
  color: var(--c-ink);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.01em;
  line-height: 1.5;
}

.device {
  font-size: 12px;
  font-weight: 570;
  color: #5a4ac5;
}

.new-tag {
  border-radius: 5px;
  padding: 1px 5px;
  background: var(--c-bg);
  color: var(--c-ink);
  font-size: 11px;
  font-weight: 650;
}

.desc b {
  display: block;
  margin: 5px 0 5px;
  font-size: 17px;
  font-weight: 660;
  line-height: 1.47;
  color: var(--ink);
}

.desc p {
  font-size: 14px;
  line-height: 1.6;
  color: #4b6177;
}

@media (max-width: 1000px) {
  .frame {
    height: 210px;
    padding: 10px;
  }
}

@media (max-width: 610px) {
  .frame {
    height: 190px;
    padding: 7px;
  }

  .desc {
    padding: 11px;
  }

  .desc b {
    font-size: 15px;
  }

  .desc p {
    font-size: 12.5px;
    line-height: 1.55;
  }

  .badge {
    font-size: 11px;
    padding: 1px 5px;
  }

  .device {
    font-size: 11px;
  }
}
</style>
