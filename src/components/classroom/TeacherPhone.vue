<script setup>
// 教师手机样机：5 个 tab（播放 / 揭示 / 学情 / 助教 / 指导），全部操作以 command 事件交给页面状态机。
// 对应上游 docs/ui/lesson-043/src/live.js 的 teacherPhone(l)；顶部内嵌只读公开画面回看。
import { computed } from 'vue'
import CrIcon from './CrIcon.vue'
import PublicScreen from './PublicScreen.vue'
import { film, axis, POINTS } from './art.js'
import { TABS, TAB_ICONS, METRICS, stageLabel } from './classroomState.js'

const props = defineProps({
  state: { type: Object, required: true },
})
const emit = defineEmits(['command'])

const pad = (n) => String(n).padStart(2, '0')
const pub = computed(() => props.state.pub)
const tab = computed(() => props.state.tab)
const lost = computed(() => props.state.lost)
const draft = computed(() => props.state.draft)

// 六个示意帧缩略条（i>3 为推近帧，i%2 左右互置）
const stripFrames = computed(() => Array.from({ length: 6 }, (_, i) => film(i > 3, i % 2)))
const axisSvg = computed(() => axis(false))

function cmd(action) {
  emit('command', action)
}

// 断连时按钮仍可点击，由状态机记录「模拟断连，未执行操作」并保持大屏最后一帧
const ad = computed(() => (lost.value ? 'true' : undefined))

const metrics = METRICS
</script>

<template>
  <div class="crPhoneWrap" :class="{ lost, compact: state.compact }">
    <div class="crPhone" role="group" aria-label="教师手机控屏样机">
      <!-- 状态栏 -->
      <div class="crStatus">
        <b>08:22</b>
        <span>
          <svg viewBox="0 0 64 14" width="52" height="12" fill="currentColor" aria-hidden="true">
            <path d="M0 12V9h3v3zm5 0V7h3v5zm5 0V5h3v7zm5 0V2h3v10zM22 5q7-7 15 0l-2 2q-5-5-11 0zm3 3q5-4 9 0l-2 2q-2-2-5 0zm3 3q2-2 3 0l-1.5 2z" />
            <rect x="41" y="2" rx="2" width="20" height="10" stroke="currentColor" fill="none" />
            <rect x="43" y="4" width="15" height="6" rx="1" />
            <path d="M63 5v4" stroke="currentColor" />
          </svg>
        </span>
      </div>

      <!-- 标题栏：教师 · 第 3 次课 + 连接状态 -->
      <div class="crRemoteHead">
        <div class="crHeadTitle">
          <b>教师 · 第 3 次课</b>
          <small>微电影编导 · 2401 班</small>
        </div>
        <button
          type="button"
          class="crConnected"
          :class="{ off: lost }"
          :aria-label="lost ? '重连校对' : '大屏已连接，点击可模拟断线'"
          :title="lost ? '重连校对' : '模拟断线'"
          @click="cmd('lost')"
        >
          <i></i>{{ lost ? '重连校对' : '大屏已连' }}
        </button>
      </div>

      <!-- 只读回看：公开画面 -->
      <div class="crMonitor">
        <PublicScreen :pub="pub" />
      </div>

      <!-- 隐私提示 + 收起回看 -->
      <div class="crPrivacy">
        <CrIcon name="lock" />
        <span>{{ lost ? '已断开 · 禁止投送' : '以下仅教师可见' }}</span>
        <button type="button" class="crFold" @click="cmd('fold')">
          {{ state.compact ? '展开回看' : '收起回看' }}
        </button>
      </div>

      <!-- 5 个 tab -->
      <div class="crTabs" role="tablist" aria-label="教师手机功能">
        <button
          v-for="(name, i) in TABS"
          :key="name"
          type="button"
          role="tab"
          :aria-selected="tab === i"
          :class="{ activeTab: tab === i }"
          @click="cmd('tab' + i)"
        >
          <CrIcon :name="TAB_ICONS[i]" />
          <span>{{ name }}</span>
        </button>
      </div>

      <!-- 控制区 -->
      <div class="crControlBody" :data-tab="tab">
        <!-- 0 播放 -->
        <template v-if="tab === 0">
          <div class="crCtrlHead">
            <span>案例片段</span>
            <small>02:15 – 02:48</small>
          </div>
          <div class="crMovieStrip" aria-label="六个示意帧缩略条">
            <div v-for="(svg, i) in stripFrames" :key="i" class="crStripCell" :class="{ on: pub.mode === 3 }" v-html="svg"></div>
          </div>
          <div class="crCueBar" :class="{ playing: pub.mode === 3 && pub.playing }" aria-hidden="true"></div>
          <div class="crControls">
            <button type="button" class="crIconBtn" aria-label="从头播放" :aria-disabled="ad" @click="cmd('clip0')">
              <CrIcon name="undo" />
            </button>
            <button type="button" class="crMainBtn" :aria-disabled="ad" @click="cmd('play')">
              <CrIcon :name="pub.playing ? 'pause' : 'play'" />
              <span>{{ pub.playing ? '暂停片段' : '播放片段' }}</span>
            </button>
            <button type="button" class="crIconBtn" aria-label="回到讨论" :aria-disabled="ad" @click="cmd('main')">
              <CrIcon name="screen" />
            </button>
          </div>
          <button type="button" class="crLightBtn" :aria-disabled="ad" @click="cmd('free')">
            {{ pub.free ? '恢复教师跟随' : '开放自由实践' }}
          </button>
          <button type="button" class="crLightBtn" :aria-disabled="ad" @click="cmd('broadcast')">
            {{ pub.mode === 2 ? '结束广播，恢复现场' : '发起临时广播' }}
          </button>
          <p class="crMicro">片段只切换示意帧。广播结束后恢复原环节。</p>
        </template>

        <!-- 1 揭示 -->
        <template v-else-if="tab === 1">
          <div class="crCtrlHead">
            <span>选择要点</span>
            <small>已亮 {{ pub.on.length }} / 10</small>
          </div>
          <div class="crChoiceGrid">
            <button
              v-for="(name, i) in POINTS"
              :key="name"
              type="button"
              :class="{ active: pub.on.includes(i) }"
              :aria-pressed="pub.on.includes(i)"
              :aria-disabled="ad"
              :title="pub.on.includes(i) ? '第 ' + (pub.on.indexOf(i) + 1) + ' 个亮起' : '点击公开「' + name + '」'"
              @click="cmd('point' + i)"
            >
              <small>{{ pad(i + 1) }}</small>
              <span>{{ name }}</span>
              <CrIcon v-if="pub.on.includes(i)" name="tick" />
            </button>
          </div>
          <div class="crCtrlFoot">
            <button type="button" :aria-disabled="ad" @click="cmd('undo')">
              <CrIcon name="undo" /> 撤回末条
            </button>
            <button type="button" :aria-disabled="ad" @click="cmd('clear')">全部收起</button>
            <button type="button" :aria-disabled="ad" @click="cmd('all')">全亮</button>
          </div>
        </template>

        <!-- 2 学情 -->
        <template v-else-if="tab === 2">
          <div class="crCtrlHead">
            <span>本班前测</span>
            <small>36 人 · 样例</small>
          </div>
          <div class="crBigStat">33 <small>/ 36 已作答</small></div>
          <div class="crBars">
            <div v-for="m in metrics" :key="m.label" class="crMeter" :data-tone="m.tone">
              <span>{{ m.label }}</span>
              <div><i :style="{ width: (m.value / m.max) * 100 + '%' }"></i></div>
              <b>{{ m.value }}</b>
            </div>
          </div>
          <div class="crCoach">14 人能看出换边却说不清原因。下一步可试摆机位。</div>
          <p class="crMicro">切到学情只改手机下半屏，教室大屏保持刚才的讨论要点。</p>
          <button type="button" class="crLightBtn" :aria-disabled="ad" @click="cmd('tab4')">查看小组求助　→</button>
        </template>

        <!-- 3 助教 -->
        <template v-else-if="tab === 3">
          <div class="crCtrlHead">
            <span>课堂助教</span>
            <small>教师先审阅</small>
          </div>
          <div class="crBubble mine">给大家出一道动态轴线题。</div>
          <div class="crBubble bot">
            <CrIcon name="ai" />
            <span>人物走到另一侧，原来的机位还能用吗？</span>
            <em>建议先请同伴画出新位置。</em>
          </div>

          <template v-if="pub.mode === 1">
            <button type="button" class="crMainBtn" :aria-disabled="ad" @click="cmd('main')">收回问题，回到原环节</button>
          </template>
          <template v-else-if="draft">
            <div class="crDraftHint" role="status">
              <b>预览模式</b>：确认前学生暂时看不到。投屏提示为「和同伴画出两人现在的位置，再说说你的理由。」
            </div>
            <button type="button" class="crMainBtn" :aria-disabled="ad" @click="cmd('air')">确认公开这个问题</button>
            <button type="button" class="crLightBtn" :aria-disabled="ad" @click="cmd('cancel')">取消</button>
          </template>
          <template v-else>
            <button type="button" class="crMainBtn" :aria-disabled="ad" @click="cmd('check')">预览提问</button>
            <p class="crMicro">私下讨论和未采纳建议均留在教师端。预览并确认后才会投送到大屏。</p>
          </template>
        </template>

        <!-- 4 指导 -->
        <template v-else>
          <div class="crCtrlHead">
            <span>私密求助</span>
            <small>3 组待指导</small>
          </div>
          <div class="crBubble bot">
            <b>第 3 组　·　摄影</b>
            <span>第 3 镜怎么突然换边了？</span>
          </div>
          <div class="crAxisBox" v-html="axisSvg"></div>
          <div class="crMicro" :class="{ sent: state.privateNote !== '尚未发送指导' }">{{ state.privateNote }}</div>
          <div class="crGuideActions">
            <button type="button" class="crMainBtn" :aria-disabled="ad" @click="cmd('private')">私下提示第 3 组</button>
            <button type="button" class="crLightBtn" :aria-disabled="ad" @click="cmd('broadcast')">
              {{ pub.mode === 2 ? '结束广播，恢复现场' : '去掉组名，广播共性提示' }}
            </button>
          </div>
        </template>
      </div>

      <!-- 底栏 -->
      <div class="crLiveFoot">
        <b>2401 班</b>
        <span class="crDot">·</span>
        <span>{{ stageLabel(pub) }}</span>
        <button
          type="button"
          class="crOfflineBtn"
          :class="{ on: lost }"
          @click="cmd('lost')"
        >
          {{ lost ? '重连校对' : '模拟断线' }}
        </button>
        <span class="crPageNo">04 / 09</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.crPhoneWrap {
  width: 360px;
  max-width: 100%;
  padding: 7px;
  border-radius: 40px;
  background: linear-gradient(160deg, #263445, #111a26 58%, #1c2836);
  box-shadow:
    0 0 0 2px #4a5663,
    0 26px 48px rgba(15, 30, 52, 0.22);
  box-sizing: border-box;
}

.crPhone {
  height: 786px;
  border-radius: 33px;
  overflow: hidden;
  background: #fafafd;
  color: #162332;
  display: flex;
  flex-direction: column;
  font-size: 15px;
  line-height: 1.5;
  isolation: isolate;
}

.crPhone > * {
  flex-shrink: 0;
}

.crPhone button {
  font: inherit;
  color: inherit;
  border: 0;
  background: none;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  line-height: 1.35;
  cursor: pointer;
  touch-action: manipulation;
}

.crPhone button:hover {
  filter: brightness(0.96);
}

.crPhone button:focus-visible {
  outline: 3px solid #9788ff;
  outline-offset: 2px;
}

.crPhone button[aria-disabled='true'] {
  cursor: not-allowed;
}

.crPhone b {
  font-weight: 620;
}

/* 状态栏 */
.crStatus {
  height: 28px;
  padding: 5px 24px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  line-height: 1;
  color: #fff;
  background: #152c3e;
}

.crStatus b {
  font-size: 13px;
}

.crStatus span {
  display: inline-flex;
  color: #dbe6f2;
}

/* 标题栏 */
.crRemoteHead {
  min-height: 46px;
  padding: 2px 16px 7px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  color: #fff;
  background: #152c3e;
}

.crHeadTitle {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.crHeadTitle b {
  font-size: 15px;
  letter-spacing: 0.01em;
}

.crHeadTitle small {
  color: #9fb2c6;
  font-size: 11px;
  line-height: 1.35;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.crConnected {
  color: #c3f1cf !important;
  font-size: 12.5px !important;
  min-height: 34px;
  padding: 0 4px;
  white-space: nowrap;
}

.crConnected:hover {
  color: #fff !important;
}

.crConnected i {
  width: 7px;
  height: 7px;
  border-radius: 100%;
  background: currentColor;
}

.crConnected.off {
  color: #ffd188 !important;
}

/* 回看 */
.crMonitor {
  background: #111b29;
}

.compact .crMonitor {
  display: flex;
  justify-content: center;
  padding: 6px 0;
}

.compact .crMonitor :deep(.cr-project) {
  width: 52%;
  border-radius: 8px;
  box-shadow: 0 0 0 1px #2c3c52;
}

.compact .crControlBody {
  gap: 12px;
}

.compact .crChoiceGrid button {
  min-height: 50px;
}

.lost .crMonitor {
  filter: grayscale(0.75);
}

/* 隐私条 */
.crPrivacy {
  height: 34px;
  padding: 0 14px;
  display: flex;
  align-items: center;
  gap: 6px;
  background: #eaeef4;
  color: #465873;
  font-size: 12.5px;
}

.crPrivacy > span {
  flex: 1;
}

.crFold {
  font-size: 12.5px !important;
  height: 100%;
  color: #3f5170 !important;
}

/* tabs */
.crTabs {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  height: 58px;
  gap: 2px;
  border-bottom: 1px solid #e2e5ef;
  background: #fff;
  padding: 0 6px;
}

.crTabs button {
  font-size: 12.5px;
  color: #687387;
  flex-direction: column;
  gap: 2px;
  position: relative;
  border-radius: 8px 8px 0 0;
}

.crTabs button :deep(.cr-ic) {
  font-size: 17px;
}

.crTabs .activeTab {
  font-weight: 620;
  color: #5747dd;
}

.crTabs .activeTab::after {
  content: '';
  height: 3px;
  background: #5747dd;
  position: absolute;
  inset: auto 14px 0;
  border-radius: 4px;
}

/* 控制区 */
.crControlBody {
  display: flex;
  flex-direction: column;
  gap: 9px;
  flex: 1 1 auto;
  min-height: 0;
  padding: 12px 15px 10px;
  overflow: auto;
  touch-action: pan-y;
}

.crControlBody > * {
  flex-shrink: 0;
}

.crCtrlHead {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: 650;
  margin-bottom: 1px;
}

.crCtrlHead small {
  font-weight: 450;
  color: #65738c;
}

.crMicro {
  color: #68748c;
  font-size: 12.5px;
  line-height: 1.5;
}

.crMicro.sent {
  color: #14694f;
  font-weight: 560;
}

/* 播放 tab */
.crMovieStrip {
  display: flex;
  overflow: hidden;
  border-radius: 8px;
  height: 54px;
  background: #193435;
}

.crStripCell {
  width: 25%;
  flex-shrink: 0;
  overflow: hidden;
}

.crStripCell :deep(.cr-film) {
  width: 100%;
  height: 100%;
  display: block;
  transform: scale(1.05);
}

.crCueBar {
  height: 5px;
  position: relative;
  border-radius: 8px;
  background: linear-gradient(90deg, #dce0e9 16%, #6459de 16%, #6459de 69%, #dce0e9 69%);
  margin: 8px 0 10px;
}

.crCueBar::before,
.crCueBar::after {
  content: '';
  position: absolute;
  top: -5px;
  left: 16%;
  background: #6459de;
  height: 15px;
  width: 6px;
  border-radius: 6px;
}

.crCueBar::after {
  left: 69%;
}

.crCueBar.playing {
  background: linear-gradient(90deg, #6459de 69%, #dce0e9 69%);
}

.crControls {
  display: flex;
  justify-content: space-evenly;
  align-items: center;
}

.crControls button {
  min-width: 44px;
  min-height: 44px;
}

.crIconBtn {
  color: #27364a !important;
  font-size: 19px;
  border-radius: 10px;
}

.crMainBtn {
  border-radius: 11px !important;
  font-size: 14.5px !important;
  padding: 10px 15px !important;
  min-height: 44px;
  font-weight: 560;
  background: #5747dd !important;
  color: #fff !important;
}

.crMainBtn:hover {
  background: #4737cc !important;
  filter: none !important;
}

.crLightBtn {
  border-radius: 11px !important;
  font-size: 14.5px !important;
  padding: 10px 15px !important;
  min-height: 42px;
  font-weight: 560;
  color: #4b41ae !important;
  background: #e9e7ff !important;
  width: 100%;
}

.crLightBtn:hover {
  background: #dedbff !important;
  filter: none !important;
}

/* 揭示 tab */
.crChoiceGrid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 7px;
}

.crChoiceGrid button {
  background: #fff;
  border: 1px solid #dfe3e9;
  min-height: 44px;
  justify-content: flex-start;
  padding: 0 10px;
  border-radius: 11px;
  gap: 8px;
  font-size: 14.5px;
  color: #1f2e42;
}

.crChoiceGrid button small {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  font-weight: 500;
  color: #738098;
}

.crChoiceGrid button.active {
  color: #4e42c5;
  border-color: #9a90fc;
  background: #ebe9ff;
  font-weight: 600;
}

.crChoiceGrid button :deep(.cr-ic) {
  margin-left: auto;
  width: 16px;
  height: 16px;
}

.crCtrlFoot {
  display: flex;
  gap: 6px;
  margin-top: auto;
  padding-top: 4px;
}

.crCtrlFoot button {
  background: #fff;
  border: 1px solid #dfe3e9;
  min-height: 42px;
  justify-content: center;
  flex: 1;
  font-size: 13.5px;
  border-radius: 11px;
  color: #1f2e42;
  padding: 0 6px;
  white-space: nowrap;
}

/* 学情 tab */
.crBigStat {
  font-weight: 700;
  font-size: 34px;
  line-height: 1.1;
  color: #162332;
}

.crBigStat small {
  font-size: 14px;
  font-weight: 500;
  color: #5f6e85;
}

.crBars {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.crMeter {
  display: flex;
  gap: 10px;
  align-items: center;
  font-size: 13.5px;
  color: #2b3b50;
}

.crMeter span {
  width: 76px;
  flex-shrink: 0;
}

.crMeter div {
  height: 8px;
  background: #e4e7ef;
  border-radius: 8px;
  flex: 1;
  overflow: hidden;
}

.crMeter i {
  height: 100%;
  display: block;
  background: #6b62dd;
  border-radius: 8px;
}

.crMeter[data-tone='amber'] i {
  background: #dc914b;
}

.crMeter[data-tone='teal'] i {
  background: #408e85;
}

.crMeter[data-tone='grey'] i {
  background: #98a3b6;
}

.crMeter b {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-weight: 600;
  font-size: 13.5px;
  width: 24px;
  text-align: right;
}

.crCoach {
  color: #195c53;
  padding: 12px 14px;
  background: #e1f2eb;
  border-radius: 13px;
  font-size: 13.5px;
  line-height: 1.6;
}

/* 助教 / 指导 tab */
.crBubble {
  border-radius: 15px 15px 15px 3px;
  padding: 11px 13px;
  width: 94%;
  font-size: 14px;
  line-height: 1.6;
  box-sizing: border-box;
}

.crBubble.mine {
  background: #ebeaff;
  color: #392d8a;
  border-radius: 15px 15px 3px 15px;
  align-self: flex-end;
}

.crBubble.bot {
  background: #fff;
  border: 1px solid #e1e6ef;
  display: block;
}

.crBubble.bot :deep(.cr-ic) {
  color: #5747dd;
  margin-right: 4px;
}

.crBubble.bot em {
  display: block;
  margin-top: 6px;
  color: #68748c;
  font-size: 13px;
  font-style: normal;
}

.crDraftHint {
  padding: 10px 12px;
  border-radius: 11px;
  background: #fff2da;
  color: #774813;
  font-size: 12.5px;
  line-height: 1.55;
}

.crAxisBox {
  border-radius: 11px;
  overflow: hidden;
  background: #192638;
  line-height: 0;
}

.crAxisBox :deep(.cr-axis) {
  width: 100%;
  height: auto;
  max-height: 118px;
  display: block;
}

.crGuideActions {
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-top: auto;
  padding-top: 4px;
}

/* 底栏 */
.crLiveFoot {
  display: flex;
  align-items: center;
  gap: 7px;
  color: #616d85;
  background: #edf0f5;
  min-height: 42px;
  padding: 0 14px;
  font-size: 12.5px;
}

.crLiveFoot .crDot {
  opacity: 0.6;
}

.crOfflineBtn {
  margin-left: auto;
  font-size: 12px !important;
  color: #4b5e78 !important;
  padding: 5px 9px !important;
  border-radius: 8px;
  background: #dfe5ee !important;
  min-height: 28px;
  white-space: nowrap;
}

.crOfflineBtn.on {
  color: #7a4a10 !important;
  background: #ffe3b8 !important;
  font-weight: 600;
}

.crPageNo {
  margin-left: 8px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12.5px;
}

/* 断连时控制区变淡，操作仍会记录「模拟断连，未执行操作」 */
.lost .crControlBody {
  opacity: 0.62;
}

@media (max-width: 980px) {
  .crPhoneWrap {
    width: min(100%, 390px);
    margin-inline: auto;
  }

  .crPhone {
    height: auto;
  }

  .crControlBody {
    overflow: visible;
  }
}
</style>
