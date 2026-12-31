<script setup>
// 总览对话框（对应上游 #outline）与贡献规则弹窗
import { ref, watch, nextTick } from 'vue'
import { LANES, OUTLINE_JUMPS, TIMING, POLICY, CONSTRAINTS, PRIVACY_POINTS } from './demoData.js'

const props = defineProps({
  open: { type: Boolean, default: false },
  mode: { type: String, default: 'outline' }, // 'outline' | 'rules'
})
const emit = defineEmits(['close', 'jump'])

const dialogEl = ref(null)

watch(
  () => props.open,
  async (v) => {
    if (!dialogEl.value) return
    if (v) {
      await nextTick()
      if (!dialogEl.value.open) dialogEl.value.showModal()
    } else if (dialogEl.value.open) {
      dialogEl.value.close()
    }
  },
)

function onBackdrop(e) {
  // 点击遮罩（dialog 自身而非内容）时关闭
  if (e.target === dialogEl.value) emit('close')
}
</script>

<template>
  <dialog
    ref="dialogEl"
    class="dlg"
    :class="mode"
    :aria-labelledby="mode === 'outline' ? 'overview-name' : 'rules-name'"
    @cancel.prevent="emit('close')"
    @click="onBackdrop"
  >
    <template v-if="mode === 'outline'">
      <div class="between">
        <b id="overview-name">演示路线　 /　微电影编导</b>
        <button type="button" class="dlg-close" aria-label="关闭总览" @click="emit('close')">关闭</button>
      </div>
      <h2>一堂课，怎样留下一个好案例？</h2>
      <p>王老师用一段 33 秒的书店对话教摆机。李晨先发现换边，后来修正机位。经学生授权、教师批准，这份错例能被下一班用上。</p>
      <div class="jump-lanes">
        <button
          v-for="(desc, i) in OUTLINE_JUMPS"
          :key="LANES[i + 1].name"
          type="button"
          @click="emit('jump', i + 1)"
        >{{ LANES[i + 1].name }} ↗<span>{{ desc }}</span></button>
      </div>
      <h2>第 3 次课　/　90 分钟</h2>
      <p>两节课连上。前测提前，示范让出 5 分钟给实践。下方是课堂用时。</p>
      <div class="show-timing">
        <div v-for="t in TIMING" :key="t.name">
          <time>{{ t.time }}</time>
          <b>{{ t.name }}</b>
          <span>{{ t.note }}</span>
        </div>
      </div>
      <p class="foot-note">
        本页面为离线演示。手动选章可直接查看各阶段的虚构情境，入班和授权判断只用于演示。试填的内容只在当前页面中保留，打印使用固定样例。
      </p>
    </template>

    <template v-else>
      <div class="between">
        <b id="rules-name">贡献规则　 /　产品约束与隐私要点</b>
        <button type="button" class="dlg-close" aria-label="关闭贡献规则" @click="emit('close')">关闭</button>
      </div>
      <h2>需要团队共同遵守的产品约束</h2>
      <ol class="rule-list">
        <li v-for="(c, i) in CONSTRAINTS" :key="i">{{ c }}</li>
      </ol>
      <h2>隐私与授权要点</h2>
      <ol class="rule-list">
        <li v-for="(p, i) in PRIVACY_POINTS" :key="i">{{ p }}</li>
      </ol>
      <details v-for="r in POLICY" :key="r.q" class="policy">
        <summary>{{ r.q }}</summary>
        <ol>
          <li v-for="(a, i) in r.a" :key="i">{{ a }}</li>
        </ol>
      </details>
      <p class="foot-note">
        以上内容取自上游 docs/product/FEATURES.md 与 docs/product/demo-v2/README.md，未作增补。
      </p>
    </template>
  </dialog>
</template>

<style scoped>
.dlg {
  width: min(92vw, 760px);
  padding: 24px 30px 20px;
  border: none;
  border-radius: 21px;
  color: #213451;
  max-height: 85dvh;
  line-height: 1.65;
  overflow: auto;
  box-shadow: 0 24px 80px #10243240;
}
.dlg::backdrop {
  background: #10243280;
}
.dlg.rules {
  width: min(92vw, 820px);
}
.between {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.between b {
  font-size: 14px;
  color: #534dcf;
}
.dlg-close {
  font-size: 14px;
  border: none;
  border-radius: 999px;
  padding: 9px 14px;
  background: #e9eef4;
  font-weight: 570;
  cursor: pointer;
}
.dlg-close:hover {
  background: #dde4ec;
}
.dlg-close:focus-visible,
.jump-lanes button:focus-visible,
.policy summary:focus-visible {
  outline: 3px solid #867afb;
  outline-offset: 2px;
}
.dlg h2 {
  margin-top: 16px;
  font-size: 23px;
  text-wrap: balance;
}
.dlg h2:first-of-type {
  margin-top: 16px;
}
.dlg p {
  margin: 9px 0 18px;
  color: #52647a;
}
.foot-note {
  font-size: 13px;
  margin-bottom: 0 !important;
}
.jump-lanes {
  display: grid;
  gap: 6px;
}
.jump-lanes button {
  text-align: left;
  display: grid;
  grid-template-columns: 108px 1fr;
  align-items: baseline;
  gap: 10px;
  border: none;
  border-radius: 12px;
  padding: 12px 15px;
  background: var(--tint);
  color: #383294;
  font-size: 14px;
  font-weight: 570;
  cursor: pointer;
}
.jump-lanes button:hover {
  background: #e2e0fe;
}
.jump-lanes span {
  color: #384765;
  font-size: 14px;
  font-weight: 450;
}
.show-timing > div {
  display: grid;
  grid-template-columns: 72px 93px 1fr;
  font-size: 14px;
  padding: 10px 0;
  border-top: 1px solid #e5eaf1;
}
.show-timing b {
  color: #5346bf;
  font-weight: 600;
}
.show-timing time {
  font-variant-numeric: tabular-nums;
  color: #5a6781;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 13px;
}
.rule-list {
  margin: 8px 0 14px;
  padding-left: 22px;
  color: #32465c;
  font-size: 14px;
}
.rule-list li {
  margin: 7px 0;
}
.policy {
  border-radius: 12px;
  background: #f5f6fb;
  margin: 8px 0;
  padding: 12px 16px;
  font-size: 14px;
}
.policy summary {
  font-weight: 620;
  cursor: pointer;
}
.policy ol {
  margin: 6px 0 2px;
  padding-left: 22px;
  color: #42566c;
}
.policy li {
  margin: 6px 0;
}

@media (max-width: 735px) {
  .dlg {
    padding: 16px;
  }
  .dlg h2 {
    font-size: 20px;
  }
  .show-timing > div {
    grid-template-columns: 65px 1fr;
  }
  .show-timing span {
    grid-column: 2;
  }
  .jump-lanes button {
    display: block;
  }
  .jump-lanes span {
    display: block;
    margin-top: 4px;
  }
}
</style>
