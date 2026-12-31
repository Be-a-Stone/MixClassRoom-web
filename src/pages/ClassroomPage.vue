<script setup>
// 「弥帧上课 · 课堂控屏演示」页面：还原上游 docs/ui/lesson-043 的教师手机控屏样机。
// 左侧/中央为教室大屏（只读 state.pub），右侧为教师手机（5 个 tab），下方为学生手机小预览、
// 操作日志、操作说明与 S01–S03 / B01–B05 / P04 等参考缩略图。状态只在组件内（可 sessionStorage），可复位。
import { computed, ref } from 'vue'
import { GALLERY, galleryImageUrl } from '../services/contentApi.js'
import CrIcon from '../components/classroom/CrIcon.vue'
import PublicScreen from '../components/classroom/PublicScreen.vue'
import TeacherPhone from '../components/classroom/TeacherPhone.vue'
import {
  applyCommand,
  clearState,
  initialState,
  loadState,
  saveState,
  screenCaption,
  stageLabel,
} from '../components/classroom/classroomState.js'

const state = ref(loadState())

function command(action) {
  const res = applyCommand(state.value, action)
  state.value = res.state
  if (action === 'reset') clearState()
  saveState(res.state)
}

const pub = computed(() => state.value.pub)
const stage = computed(() => stageLabel(pub.value))
const caption = computed(() => screenCaption(pub.value))

// 学生端跟随说明（与上游 liveRender 的 response 小字一致）
const studentNote = computed(() => {
  const p = pub.value
  if (p.mode === 2) return '临时集合，保留实践草稿'
  if (p.mode === 1) return '收到课堂提问'
  if (p.free && p.mode === 0) return '自由练习，随时求助'
  return '跟随公开画面 · 默认静音'
})

// 操作说明（取自上游 demoNotes 与 README 的操作顺序）
const guides = [
  { no: '01', title: '自由揭示', desc: '点 07 人物视线，再点 02 轴线规则；学生先说到哪条，就先亮哪条。再撤回一条看顺序。' },
  { no: '02', title: '私下操作', desc: '切到学情、指导查看统计与求助，教室大屏只显示已经选择的要点。' },
  { no: '03', title: '助教参与', desc: '先预览提问，确认公开后才上屏；取消不改公开画面，公开后可以收回。' },
  { no: '04', title: '广播与断线', desc: '临时广播后恢复原环节；模拟断线保留最后一帧，重连校对不重放旧指令。' },
]

// 参考缩略图：按编号从 GALLERY 取条目与图片地址
const refGroups = [
  {
    title: '三端对照',
    note: '同一刻的教师手机、教室大屏与学生手机。先说视线，再说轴线，三块屏幕按相同顺序显示。',
    codes: ['S01', 'S02', 'S03'],
  },
  {
    title: '教室大屏',
    note: '16:9 公开画面的五种状态：课堂开题、讨论要点、助教提问、小组实践、临时广播。',
    codes: ['B01', 'B02', 'B03', 'B04', 'B05'],
  },
  {
    title: '教师端状态稿',
    note: 'Pad 授课与手机各 tab 对应的状态：片段播放、自由揭示、实时学情、AI 拟题、确认提问、现场指导、断线恢复。',
    codes: ['P04', 'M04-02', 'M04-03', 'M04-04', 'M04-05', 'M04-06', 'M04-07', 'M04-08'],
  },
].map((g) => ({
  ...g,
  items: g.codes
    .map((code) => GALLERY.find((entry) => entry.code === code))
    .filter(Boolean)
    .map((entry) => ({
      code: entry.code,
      title: entry.title,
      desc: entry.desc,
      device: entry.device,
      src: galleryImageUrl(entry),
      portrait: entry.code.startsWith('M'),
    })),
}))

const fresh = initialState()
</script>

<template>
  <main class="classroom-page">
    <!-- 页头 -->
    <header class="page-head">
      <div class="shell">
        <p class="eyebrow">第 3 次课 · 90 分钟 · 《微电影编导》转角书屋</p>
        <h1>课堂控屏演示</h1>
        <p class="lead">
          先点 07 人物视线，再点 02 轴线规则；切到学情，教室大屏只显示已经选择的要点。
        </p>
        <div class="head-actions">
          <router-link class="btn primary" to="/demo">
            全片方案
            <CrIcon name="arrow" />
          </router-link>
          <router-link class="btn" :to="{ path: '/gallery', query: { chapter: '6' } }">
            界面图册
            <CrIcon name="arrow" />
          </router-link>
          <button type="button" class="btn soft" @click="command('reset')">
            <CrIcon name="redo" />
            复位
          </button>
          <small class="head-note">本页局部联动 · 同页模拟，不连接真实设备、后端或 AI</small>
        </div>
      </div>
    </header>

    <!-- 主舞台：教室大屏 + 教师手机 -->
    <section class="shell stage-section" aria-label="课堂控屏演示舞台">
      <div class="stage">
        <!-- 左/中：教室大屏（只读 state.pub） -->
        <div class="stage-screen">
          <div class="row-head">
            <b><CrIcon name="screen" /> 教室大屏</b>
            <div class="row-meta">
              <span class="tag mint">全班可见</span>
              <span class="tag ink">16:9 · 只读公开画面</span>
            </div>
          </div>

          <div class="projector" :class="{ lost: state.lost }" aria-label="教室大屏公开画面">
            <PublicScreen :pub="pub" />
            <span v-if="state.lost" class="lost-badge"><CrIcon name="lock" /> 模拟断连 · 保留最后一帧</span>
          </div>

          <div class="screen-meta">
            <span class="tag">{{ stage }}</span>
            <span class="caption">{{ caption }}</span>
          </div>

          <!-- 操作日志（aria-live）+ 操作说明 -->
          <div class="response" role="status" aria-live="polite">
            <div class="resp-main"><CrIcon name="phone" /> {{ state.last }}</div>
            <small>学生端　/　{{ studentNote }}</small>
          </div>

          <div class="below-row">
            <!-- 学生手机小预览：与公开画面相同的内容 -->
            <figure class="student-mini" aria-label="学生手机小预览">
              <div class="mini-frame">
                <div class="mini-top">
                  <span>08:22</span>
                  <span>课堂学习</span>
                </div>
                <div class="mini-screen">
                  <PublicScreen :pub="pub" />
                </div>
                <div class="mini-foot">
                  <span class="tag mint">{{ pub.free && pub.mode === 0 ? '自由实践' : pub.mode === 2 ? '临时广播' : '跟随老师 · 静音' }}</span>
                </div>
              </div>
              <figcaption>
                <b>学生手机 · 跟随公开画面</b>
                <small>三块屏幕按相同顺序显示。学生的个人笔记与求助留在自己的手机，不进入大屏。</small>
              </figcaption>
            </figure>

            <div class="guide-col">
              <div class="guide-head">
                <b>怎么试</b>
                <small>手机在上方回看同一份公开画面；下方 5 个 tab 只改教师端。</small>
              </div>
              <ol class="guide-row">
                <li v-for="g in guides" :key="g.no">
                  <span>{{ g.no }}</span>
                  <div>
                    <b>{{ g.title }}</b>
                    <p>{{ g.desc }}</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>

        <!-- 右：教师手机样机 -->
        <aside class="stage-phone" aria-label="教师手机控屏样机">
          <div class="row-head phone-head">
            <b><CrIcon name="phone" /> 教师手机</b>
            <div class="row-meta">
              <span class="tag">私有控制</span>
              <span class="tag ink">点顶部「大屏已连」可模拟断线</span>
            </div>
          </div>
          <TeacherPhone :state="state" @command="command" />
        </aside>
      </div>
    </section>

    <!-- 参考缩略图与说明 -->
    <section class="shell refs-section" aria-labelledby="refs-title">
      <div class="refs-head">
        <div>
          <h2 id="refs-title">三端对照与教室大屏</h2>
          <p>
            以下为评审稿中的对应画面，点任意一张进入界面图册查看原图。图内按钮为设计示意；本页可操作的只有上方样机。
          </p>
        </div>
        <button type="button" class="btn soft" @click="command('reset')">
          <CrIcon name="redo" />
          复位演示
        </button>
      </div>

      <div v-for="group in refGroups" :key="group.title" class="ref-group">
        <div class="group-head">
          <h3>{{ group.title }}</h3>
          <p>{{ group.note }}</p>
        </div>
        <div class="ref-grid">
          <router-link
            v-for="item in group.items"
            :key="item.code"
            class="ref-card"
            :class="{ tall: item.portrait }"
            :to="{ path: '/gallery', query: { chapter: '6', q: item.code } }"
            :aria-label="'在界面图册查看 ' + item.code + ' ' + item.title"
          >
            <span class="ref-thumb" :class="{ contain: item.portrait }">
              <img :src="item.src" :alt="item.code + ' ' + item.title" loading="lazy" decoding="async" />
            </span>
            <span class="ref-desc">
              <span class="ref-meta">
                <span class="badge">{{ item.code }}</span>
                <span class="device">{{ item.device }}</span>
              </span>
              <b>{{ item.title }}</b>
              <small>{{ item.desc }}</small>
            </span>
          </router-link>
        </div>
      </div>

      <p class="scope-note">
        <CrIcon name="lock" />
        演示边界：公开投影只读 state.pub；手机的 tab 切换、学情统计、AI 拟题草稿、分组私信和断线状态都留在教师端。
        本页数据为虚构样例，片段只切换示意帧，未录制视频或配音；刷新或复位后回到初始状态（重置为 {{ fresh.last }}）。
      </p>
    </section>
  </main>
</template>

<style scoped>
.classroom-page {
  padding-bottom: 92px;
}

/* 页头 */
.classroom-page .page-head {
  padding-top: 64px;
  padding-bottom: 40px;
}

.classroom-page .page-head h1 {
  margin: 14px 0 16px;
}

.page-head .lead {
  color: #33485f;
  font-size: 17px;
  max-width: 820px;
}

.head-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: 18px;
}

.head-actions .btn {
  min-height: 42px;
  padding: 9px 16px;
  font-size: 14px;
}

.head-note {
  color: #5c6c82;
  margin-left: 4px;
}

/* 主舞台 */
.stage {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 380px;
  gap: 32px;
  align-items: start;
  padding: 28px;
  border: 1px solid var(--line);
  border-radius: 24px;
  background: var(--bg-2);
}

.stage-section {
  padding-top: 0;
}

.row-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 11px;
}

.row-head b {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 17px;
  font-weight: 660;
  color: var(--ink);
}

.row-head b :deep(.cr-ic) {
  color: var(--accent);
}

.row-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.projector {
  position: relative;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 16px 36px rgba(17, 35, 50, 0.18);
  background: #112332;
  line-height: 0;
}

.projector.lost {
  box-shadow: 0 0 0 3px #e9b35a, 0 16px 36px rgba(17, 35, 50, 0.16);
}

.lost-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: 9px;
  background: rgba(21, 44, 62, 0.86);
  color: #ffd188;
  font-size: 12.5px;
  line-height: 1.3;
  backdrop-filter: blur(4px);
}

.screen-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 11px;
}

.screen-meta .caption {
  color: #44586e;
  font-size: 14px;
}

/* 操作日志（aria-live） */
.response {
  margin-top: 12px;
  padding: 14px 17px;
  border-radius: 13px;
  background: #e7e7fb;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.response .resp-main {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  font-weight: 620;
  color: #403695;
  font-size: 15px;
  line-height: 1.55;
}

.response .resp-main :deep(.cr-ic) {
  margin-top: 3px;
  flex: none;
}

.response small {
  color: #455974;
  font-size: 13px;
  padding-left: 24px;
}

/* 学生手机小预览 + 操作说明 */
.below-row {
  display: grid;
  grid-template-columns: 208px minmax(0, 1fr);
  gap: 22px;
  margin-top: 16px;
  align-items: start;
}

.student-mini {
  margin: 0;
}

.mini-frame {
  width: 152px;
  margin: 0 auto;
  padding: 5px;
  border-radius: 22px;
  background: linear-gradient(160deg, #2a3748, #131d29);
  box-shadow: 0 0 0 1.5px #55616e, 0 12px 24px rgba(15, 30, 52, 0.18);
}

.mini-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 10px 5px;
  color: #dbe6f2;
  font-size: 9px;
  line-height: 1.3;
}

.mini-top span:last-child {
  font-weight: 600;
  font-size: 10px;
  color: #fff;
}

.mini-screen {
  border-radius: 9px;
  overflow: hidden;
  line-height: 0;
  background: #112332;
}

.mini-foot {
  padding: 6px 4px 3px;
  display: flex;
  justify-content: center;
}

.mini-foot .tag {
  font-size: 10px;
  padding: 3px 6px;
}

.student-mini figcaption {
  margin-top: 9px;
  text-align: center;
}

.student-mini figcaption b {
  display: block;
  font-size: 13px;
  color: #22344a;
}

.student-mini figcaption small {
  display: block;
  margin-top: 3px;
  font-size: 12px;
  line-height: 1.5;
  color: #5c6c82;
}

.guide-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 10px;
  margin-bottom: 6px;
}

.guide-head b {
  font-size: 15px;
  color: var(--ink);
}

.guide-row {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px 18px;
}

.guide-row li {
  display: flex;
  gap: 10px;
  align-items: flex-start;
}

.guide-row li > span {
  flex: none;
  min-width: 28px;
  padding: 4px 0;
  text-align: center;
  border-radius: 8px;
  background: var(--tint);
  color: var(--accent);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  font-weight: 600;
}

.guide-row b {
  display: block;
  font-size: 14px;
  color: #22344a;
  line-height: 1.45;
}

.guide-row p {
  margin-top: 2px;
  font-size: 13px;
  line-height: 1.6;
  color: #5c6c82;
}

/* 右列手机 */
.stage-phone {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stage-phone .phone-head {
  width: 100%;
}

/* 参考缩略图 */
.refs-section {
  margin-top: 72px;
  padding-top: 48px;
  border-top: 1px solid var(--line);
}

.refs-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 22px;
}

.refs-head h2 {
  font-size: 24px;
}

.refs-head p {
  margin-top: 6px;
  color: #56687d;
  font-size: 14.5px;
  max-width: 760px;
}

.ref-group + .ref-group {
  margin-top: 26px;
}

.group-head {
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}

.group-head h3 {
  font-size: 17px;
  color: var(--ink);
}

.group-head p {
  color: #5c6c82;
  font-size: 13.5px;
}

.ref-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(228px, 1fr));
  gap: 16px;
}

.ref-card {
  display: flex;
  flex-direction: column;
  background: #fff;
  border: 1px solid #e1e7ed;
  border-radius: 15px;
  overflow: hidden;
  transition: box-shadow 0.15s, border-color 0.15s, transform 0.15s;
}

.ref-card:hover {
  border-color: #c7c3f4;
  box-shadow: 0 10px 26px rgba(24, 36, 64, 0.1);
  transform: translateY(-1px);
}

.ref-thumb {
  display: block;
  aspect-ratio: 16 / 9;
  background: #112332;
  overflow: hidden;
}

.ref-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.ref-thumb.contain {
  background: #e9edf4;
}

.ref-thumb.contain img {
  object-fit: contain;
}

.ref-desc {
  display: flex;
  flex-direction: column;
  padding: 11px 13px 13px;
  gap: 3px;
}

.ref-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 2px;
}

.ref-meta .badge {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11.5px;
  font-weight: 600;
  color: #493eb5;
  background: #eae8ff;
  border-radius: 5px;
  padding: 2px 6px;
}

.ref-meta .device {
  font-size: 12px;
  color: #66758a;
}

.ref-desc b {
  font-size: 14px;
  font-weight: 620;
  color: #1c2d42;
  line-height: 1.45;
}

.ref-desc small {
  font-size: 12.5px;
  line-height: 1.55;
  color: #5c6c82;
}

.scope-note {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: 26px;
  padding: 14px 16px;
  border-radius: 13px;
  background: #eef1f6;
  color: #465a70;
  font-size: 13px;
  line-height: 1.65;
}

.scope-note :deep(.cr-ic) {
  margin-top: 3px;
  color: var(--accent);
  flex: none;
}

/* 响应式：≤980px 纵向堆叠，大屏在上、手机在下 */
@media (max-width: 980px) {
  .stage {
    grid-template-columns: 1fr;
    gap: 26px;
    padding: 20px;
  }

  .stage-phone {
    order: 2;
  }

  .below-row {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .student-mini {
    display: flex;
    gap: 14px;
    align-items: center;
    text-align: left;
  }

  .mini-frame {
    flex: none;
    margin: 0;
    width: 128px;
  }

  .student-mini figcaption {
    text-align: left;
    margin-top: 0;
  }
}

@media (max-width: 640px) {
  .stage {
    padding: 14px;
    border-radius: 18px;
  }

  .stage-phone :deep(.crPhoneWrap) {
    max-width: 100%;
  }

  .guide-row {
    grid-template-columns: 1fr;
  }

  .ref-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .head-actions .head-note {
    margin-left: 0;
  }

  .response small {
    padding-left: 0;
  }
}

@media (max-width: 420px) {
  .classroom-page .page-head {
    padding-top: 44px;
    padding-bottom: 28px;
  }

  .head-actions .btn {
    flex: 1 1 auto;
    padding-inline: 12px;
  }

  .row-head {
    gap: 8px;
  }

  .row-meta {
    gap: 5px;
  }

  .ref-grid {
    grid-template-columns: 1fr;
  }
}
</style>
