<script setup>
// 公开投影（只读 state.pub）：与上游 publicFrame(pub) 一一对应。
// mode 0 讨论（free 时切小组实践）/ 1 公开提问 / 2 临时广播 / 3 片段播放。
// 教师手机回看、教室大屏、学生手机预览复用同一组件，保证三块屏幕显示同一份公开内容。
import { computed } from 'vue'
import { film, POINTS } from './art.js'

const props = defineProps({
  pub: { type: Object, required: true },
})

const pad = (n) => String(n).padStart(2, '0')

const mode = computed(() => props.pub.mode)
const answers = computed(() =>
  props.pub.on.map((i) => ({ i, no: pad(i + 1), name: POINTS[i] })),
)
const artLeft = computed(() => film(false, 0))
const clipSvg = computed(() => film(props.pub.playing, true))
</script>

<template>
  <div class="cr-project" :data-mode="mode" :data-free="pub.free ? '1' : '0'" :aria-label="'教室大屏公开画面'">
    <div class="cr-projInner">
      <!-- 1 公开提问 -->
      <div v-if="mode === 1" class="cr-pubQuestion">
        <i>课堂提问　/　AI 助教</i>
        <h2>人物走到另一侧，<br />原来的机位还能用吗？</h2>
        <p>和同伴画出两人现在的位置，再说说你的理由。</p>
      </div>

      <!-- 2 临时广播 -->
      <div v-else-if="mode === 2" class="cr-pubQuestion">
        <i>临时广播　/　暂停实践</i>
        <h2>先找人物的新位置，<br />再画一次关系轴线。</h2>
        <p>听完提示后，回到刚才的场景继续。</p>
      </div>

      <!-- 3 片段播放 -->
      <div v-else-if="mode === 3" class="cr-clipart">
        <div class="cr-clipArt" v-html="clipSvg"></div>
        <span>书店对话　 /　 {{ pub.playing ? '片段放映 · 示意帧 02' : '暂停 · 示意帧 01' }}</span>
      </div>

      <!-- 自由实践 -->
      <div v-else-if="pub.free" class="cr-pubQuestion">
        <i>小组实践　/　两人一组</i>
        <h2>在书店摆好三个机位</h2>
        <p>交一份四镜分镜，并说明你选择拍摄侧的理由。</p>
      </div>

      <!-- 0 讨论画面 -->
      <template v-else>
        <div class="cr-publicArt" v-html="artLeft"></div>
        <div class="cr-pubWords">
          <i>微电影编导　/　转角书屋</i>
          <h2>拍对话时，<br />要注意什么？</h2>
          <div class="cr-answers" :class="{ many: answers.length > 6 }">
            <b v-for="a in answers" :key="a.i"><span>{{ a.no }}</span>{{ a.name }}</b>
            <em v-if="!answers.length">先听听大家的发现</em>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.cr-project {
  width: 100%;
  aspect-ratio: 16 / 9;
  container-type: inline-size;
  overflow: hidden;
  position: relative;
  background: #112332;
  color: #fff;
  isolation: isolate;
}

.cr-projInner {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: #112332;
}

.cr-publicArt {
  position: absolute;
  inset: 0 0 0 33%;
  overflow: hidden;
}

.cr-publicArt :deep(.cr-film) {
  height: 100%;
  width: 100%;
  display: block;
  transform: scale(1.36);
}

.cr-publicArt::after {
  position: absolute;
  content: '';
  inset: 0;
  background:
    linear-gradient(90deg, #112332 0%, #112332cb 13%, transparent 42%),
    linear-gradient(0deg, #112332 0%, transparent 48%);
}

.cr-pubWords {
  position: absolute;
  inset: 0;
  padding: 6.5cqw;
}

.cr-project i {
  font-size: 1.92cqw;
  letter-spacing: 0.07em;
  color: #baf4d3;
  font-weight: 520;
  display: block;
  font-style: normal;
}

.cr-project h2 {
  font-size: 5.35cqw;
  line-height: 1.23;
  margin: 2.2cqw 0 0;
  letter-spacing: 0.005em;
  font-weight: 650;
  color: #fff;
}

.cr-answers {
  position: absolute;
  bottom: 6.5cqw;
  left: 6.5cqw;
  right: 5.5cqw;
  display: flex;
  flex-wrap: wrap;
  gap: 1.1cqw;
  line-height: 1.3;
  font-size: 2.25cqw;
}

.cr-answers b {
  background: #d5fbd8;
  color: #133934;
  padding: 1.1cqw 1.55cqw;
  border-radius: 1cqw;
  white-space: nowrap;
  font-weight: 650;
}

.cr-answers b span {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 1.75cqw;
  margin-right: 0.8cqw;
  opacity: 0.66;
}

.cr-answers.many {
  font-size: 2.08cqw;
}

.cr-answers em {
  color: #d8dee6;
  font-style: normal;
}

.cr-pubQuestion {
  height: 100%;
  padding: 9cqw 7cqw;
  background: radial-gradient(ellipse at top right, #254e58, transparent 65%);
  box-sizing: border-box;
}

.cr-pubQuestion p {
  font-size: 2.65cqw;
  line-height: 1.5;
  margin-top: 4.2cqw;
  color: #c2d5df;
}

.cr-clipart {
  position: absolute;
  inset: 0;
}

.cr-clipArt {
  position: absolute;
  inset: 0;
}

.cr-clipArt :deep(.cr-film) {
  width: 100%;
  height: 100%;
  display: block;
}

.cr-clipart span {
  bottom: 0;
  left: 0;
  position: absolute;
  font-size: 2cqw;
  padding: 4cqw;
  background: linear-gradient(transparent, #162332);
  width: 100%;
  color: #fff;
  box-sizing: border-box;
}
</style>
