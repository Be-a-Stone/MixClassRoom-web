<script setup>
// 右侧手机样机中的交互示例：逐章移植上游 docs/product/demo-v2/index.html 的 renderDevice / personal / contribute。
// 状态由父组件持有（s），本组件只派发动作（act）。
import { computed } from 'vue'
import DemoFilm from './DemoFilm.vue'
import { two } from './demoData.js'

const props = defineProps({
  chapter: { type: Number, required: true },
  s: { type: Object, required: true },
  lane: { type: Number, default: 0 },
})
const emit = defineEmits(['act'])

const act = (name, arg) => emit('act', name, arg)

const isTransfer = computed(() => /访谈|对话|三人/.test(props.s.goal || ''))

// 带 02 / 03 两帧的翻转对照画面
const pairOk = computed(() => {
  if (props.chapter === 3) return false
  if (props.chapter === 7) return props.s.marked >= 2
  if (props.chapter === 9) return !props.s.showError
  return false
})

const snapShot = computed(() => {
  const s = props.s
  return {
    credit: s.credit ? '李晨' : '匿名',
    display: s.displayOK ? '备课与教学展示' : '仅供备课',
  }
})

const receipt = computed(() =>
  props.s.duplicate ? '原条目补充了新证据 · 1 条协作记录' : '已采纳 · 1 条有效贡献记录',
)

const studyPlan = computed(() =>
  isTransfer.value
    ? [
        ['① 找出主要对话双方', '3 分钟'],
        ['② 第三人加入，试摆机位', '8 分钟'],
        ['③ 换个位置，独立解释', '4 分钟'],
      ]
    : [
        ['① 标记已有经验', '3 分钟'],
        ['② 对照一个示例试做', '8 分钟'],
        ['③ 换一个情境独立复核', '4 分钟'],
      ],
)

const REVEAL_POINTS = { 7: '人物视线', 2: '轴线规则' }
const showLabels = computed(() => props.s.show.map((n) => `${two(n)} ${REVEAL_POINTS[n]}`))

const FLOW_WHO = {
  private: '学生　/　个人知识库',
  submitted: '教师　/　审批收件箱',
  return: '学生　/　退回补充',
  approved: '系统　/　待整理',
  stored: '教师　/　课程知识库',
  used: '学生　/　贡献记录',
  reject: '学生　/　个人知识库',
}

const who = computed(() => {
  const s = props.s
  switch (props.chapter) {
    case 0:
      return '教师　/　新建课程'
    case 1:
      return '教师　/　课程知识库'
    case 2:
      return s.entry ? '教师　/　名单校对' : '学生　/　选课中心'
    case 3:
      return s.diagnose === 2 ? '教师　/　班级计划' : '学生　/　学情问卷'
    case 4:
      return s.prep > 1 ? '学生　/　课前任务' : '教师　/　备课对话'
    case 5:
      return '教师手机　/　公开回看'
    case 6:
      return '学生　/　个人后测'
    case 7:
      return ['教师　/　作品复核', '学生　/　我的返修', '教师　/　评价确认', '教师　/　下一次课'][s.marked]
    case 8:
      return '学生　/　个人学习台'
    default:
      return FLOW_WHO[s.flow]
  }
})

function onGoalInput(e) {
  props.s.goal = e.target.value
}
function onNoteInput(e) {
  props.s.note = e.target.value
}
</script>

<template>
  <div class="demo-wrap">
    <div class="demo-head">
      <b>{{ who }}</b>
      <small><i aria-hidden="true"></i>交互示例</small>
    </div>
    <div class="device">
    <!-- 01 建课 -->
    <template v-if="chapter === 0">
      <div class="film">
        <DemoFilm />
        <div class="overlay"><span>项目一　·　转角书屋</span></div>
      </div>
      <h2>微电影编导</h2>
      <div class="mini-card">
        <div class="kv"><span>专业</span><b>影视编导 · 二年级</b></div>
        <div class="kv"><span>课程安排</span><b>16 周 × 4 学时</b></div>
        <div class="kv"><span>教学组织</span><b>基础原理 ＋ 项目</b></div>
      </div>
      <b>课程标准从哪里来？</b>
      <div class="switches" role="group" aria-label="课程标准来源">
        <button
          v-for="(o, i) in ['已有标准', '导入参考', '能力图谱']"
          :key="o"
          type="button"
          :aria-pressed="s.standard === i"
          :class="{ sel: s.standard === i }"
          @click="act('standard', i)"
        >{{ o }}</button>
      </div>
      <div class="hint">
        {{ ['先核对现行学校版本和适用专业。', '保留参考来源，起草本课程版本。', '从岗位任务找出课程要负责的能力。'][s.standard] }}
      </div>
      <template v-if="s.created">
        <div class="hint ok-hint">课程已建 · 本体课草稿 64 学时</div>
        <div class="actions">
          <button type="button" class="cta" @click="act('next')">整理课程资源 →</button>
        </div>
      </template>
      <div v-else class="actions">
        <button type="button" class="cta" @click="act('create')">确认建课</button>
      </div>
    </template>

    <!-- 02 导入资源 -->
    <template v-else-if="chapter === 1">
      <span class="tag">原件和引用分开</span>
      <h2>收进自己的案例库</h2>
      <div class="switches" role="group" aria-label="资源来源">
        <button
          v-for="(o, i) in ['本地上传', '分享链接', '录音转写']"
          :key="o"
          type="button"
          :aria-pressed="s.source === i"
          :class="{ sel: s.source === i }"
          @click="act('source', i)"
        >{{ o }}</button>
      </div>

      <template v-if="s.source === 0">
        <div class="film">
          <DemoFilm />
          <div class="overlay"><span>自摄 · 02:15 – 02:48</span></div>
        </div>
        <div class="mini-card">
          <div class="kv"><span>教材</span><b>视听语言 · 第 3 章</b></div>
          <div class="kv"><span>原片</span><b>书店对话.mp4 · 08:36</b></div>
          <div class="kv"><span>选用</span><b>第 02 → 03 镜 · 33 秒</b></div>
        </div>
      </template>
      <div v-else-if="s.source === 1" class="mini-card">
        <b>微信分享链接</b>
        <p>可按获得授权的目录勾选同来源内容。只有链接时先收进收件箱，不标记原片已保存。</p>
        <div class="hint notice">当前仅有链接，等待补充源文件。</div>
      </div>
      <div v-else class="mini-card">
        <b>老师的讲解 · 00:18</b>
        <p>“想一想，从球场另一边看比赛，进攻方向还是原来那一侧吗？”</p>
        <div class="hint notice">录制需授权。保留原声，校对转写。</div>
      </div>

      <template v-if="s.source !== 1">
        <b>引用到哪里？</b>
        <div class="switches" role="group" aria-label="引用到课程">
          <button
            v-for="(o, i) in ['微电影编导', '同时引用到视听语言']"
            :key="o"
            type="button"
            :aria-pressed="s.courseChoice === i"
            :class="{ sel: s.courseChoice === i }"
            @click="act('courseChoice', i)"
          >{{ o }}</button>
        </div>
      </template>

      <template v-if="s.archive">
        <div class="hint ok-hint">
          {{
            s.source === 1
              ? '已存链接 · 待补原件，不进入发布材料。'
              : '已关联原件与提取稿 · ' + (s.courseChoice ? '2 门课引用同一份资料。' : '已引用到微电影编导。')
          }}
        </div>
        <div class="actions">
          <button type="button" class="cta" @click="act('next')">去开设教学班 →</button>
        </div>
      </template>
      <div v-else class="actions">
        <button type="button" class="cta" @click="act('archive')">
          {{ s.source === 1 ? '仅保存来源' : '确认原件与知识点' }}
        </button>
      </div>
      <p class="mini">知识点 · 轴线规则、视线匹配　/　技能点 · 定轴摆机</p>
    </template>

    <!-- 03 加入班级 -->
    <template v-else-if="chapter === 2">
      <span class="tag">{{ s.entry ? 'N02　教师导入' : 'N01　自主选课' }}</span>
      <h2>微电影编导 · 2401 班</h2>
      <small>秋季学期　/　影视编导 · 二年级</small>
      <div class="switches" role="group" aria-label="加入方式">
        <button
          v-for="(o, i) in ['学生选课', '教师导入']"
          :key="o"
          type="button"
          :aria-pressed="s.entry === i"
          :class="{ sel: s.entry === i }"
          @click="act('entry', i)"
        >{{ o }}</button>
      </div>

      <template v-if="s.entry">
        <div class="mini-card">
          <b>导入预览　/　示例 3 行</b>
          <div class="kv">
            <span>李晨 · 240101</span>
            <b>{{ s.join === 2 ? '已在班，不新建' : s.join === 1 ? '与申请合并' : '匹配成功' }}</b>
          </div>
          <div class="kv"><span>李晨 · 240101</span><b>重复，跳过</b></div>
          <div class="kv"><span>同名无学号</span><b>待人工核对</b></div>
        </div>
        <p>只确认校验通过的行，重复项不会生成第二份档案。</p>
        <b>本班投稿权限</b>
        <div class="switches" role="group" aria-label="本班投稿权限">
          <button
            v-for="(o, i) in ['暂不开放', '允许自愿投稿']"
            :key="o"
            type="button"
            :aria-pressed="+s.permit === i"
            :class="{ sel: +s.permit === i }"
            @click="act('permit', i)"
          >{{ o }}</button>
        </div>
        <div class="actions">
          <button v-if="s.join === 2" type="button" class="alt" @click="act('dedup')">重新核对名单</button>
          <button v-else type="button" class="cta" @click="act('import')">确认导入有效记录</button>
        </div>
      </template>

      <template v-else>
        <div class="film">
          <DemoFilm />
          <div class="overlay"><span>任课教师 · 王老师</span></div>
        </div>
        <p>从课程大厅、课程码或扫码加入。请确认学期和班级，避免加错课。</p>
        <div v-if="!s.join" class="actions">
          <button type="button" class="cta" @click="act('apply')">提交选课申请</button>
        </div>
        <template v-else-if="s.join === 1">
          <div class="hint notice">等待老师审批，暂不开放材料。</div>
          <div class="actions">
            <button type="button" class="cta" @click="act('passJoin')">切到教师 · 通过申请</button>
            <button type="button" @click="act('cancelJoin')">撤回申请</button>
          </div>
        </template>
        <div v-else class="hint ok-hint">我的课程　/　已加入 2401 班</div>
      </template>

      <div class="mini-card">
        <div class="kv"><span>李晨的成员记录</span><b>{{ s.join === 2 ? '1 份' : '0 份' }}</b></div>
        <div class="kv"><span>已发布学材</span><b>{{ s.join === 2 ? '按发布范围开放' : '未开放' }}</b></div>
        <div class="kv"><span>课程库投稿</span><b>{{ s.join === 2 && s.permit ? '已单独开放 · 自愿' : '需另行授权' }}</b></div>
      </div>
      <div v-if="s.join === 2" class="actions">
        <button type="button" class="cta" @click="act('next')">进入班级诊断 →</button>
      </div>
    </template>

    <!-- 04 学情诊断 -->
    <template v-else-if="chapter === 3">
      <span class="tag">问卷与能力证据分开</span>
      <h2>你知道什么是轴线吗？</h2>

      <div v-if="!s.diagnose" class="mini-card">
        <p>看不懂术语也可以继续作答。</p>
        <div class="actions">
          <button type="button" class="cta" @click="act('novice')">看不懂这个词</button>
          <button type="button" @click="act('expert')">理解，也尝试拍过</button>
        </div>
      </div>

      <template v-else-if="s.diagnose === 1">
        <div class="pair">
          <div class="film">
            <DemoFilm />
            <div class="overlay"><span>02</span></div>
          </div>
          <div class="film">
            <DemoFilm :flip="!pairOk" />
            <div class="overlay"><span>03</span></div>
          </div>
        </div>
        <div class="hint notice">
          {{ s.expert ? '进阶任务 · 设计一次有意换边的过渡镜头。' : '先看图 · 两个人没有动，橙衣人物的位置变了吗？' }}
        </div>
        <div class="actions">
          <button type="button" class="cta" @click="act('diagnosed')">提交示例作答，查看班级反馈</button>
        </div>
      </template>

      <template v-else>
        <div class="mini-card">
          <b>上次作业 · 9 人需要多练</b>
          <p>看得出方向突变，独立摆机时仍摆错了位置。</p>
          <div class="kv"><span>景别基础</span><b>{{ s.plan ? '2 学时' : '4 → 2 学时' }}</b></div>
          <div class="kv"><span>轴线与机位</span><b>{{ s.plan ? '6 学时' : '4 → 6 学时' }}</b></div>
          <div class="kv"><span>其余项目</span><b>56 学时</b></div>
          <div class="kv"><span>合计</span><b>64 学时</b></div>
        </div>
        <template v-if="s.plan">
          <div class="hint ok-hint">已保存 2401 班实施课，本体课保持不变。</div>
          <div class="actions">
            <button type="button" class="cta" @click="act('next')">备第 3 次课 →</button>
          </div>
        </template>
        <div v-else class="actions">
          <button type="button" class="cta" @click="act('plan')">确认本班调整</button>
        </div>
      </template>
      <p class="mini">同时了解专业基础、学习困难、设备条件和 AI 使用经验。</p>
    </template>

    <!-- 05 备课与课前 -->
    <template v-else-if="chapter === 4">
      <span class="tag">第 3 次课　/　90 分钟</span>
      <template v-if="s.prep <= 1">
        <h2>“给学生多五分钟摆机。”</h2>
        <div class="mini-card">
          <div class="kv"><span>示范讲解</span><b>{{ s.prep ? '10 分钟' : '15 分钟' }}</b></div>
          <div class="kv"><span>实践练习</span><b>{{ s.prep ? '20 分钟' : '15 分钟' }}</b></div>
          <div class="kv"><span>其余环节</span><b>60 分钟</b></div>
        </div>
        <div class="hint ok-hint">保留你常用的错例导入，先做前测，再明确目标。</div>
        <div class="mini-card">
          <div class="kv"><span>可提前阅读</span><b>案例与观察题</b></div>
          <div class="kv"><span>等课堂开放</span><b>摆机练习</b></div>
          <div class="kv"><span>教师提示</span><b>保持私密</b></div>
        </div>
        <div v-if="s.prep" class="actions">
          <button type="button" class="cta" @click="act('pub')">确认发布，切到学生端</button>
          <button type="button" @click="act('revert')">撤销调整</button>
        </div>
        <div v-else class="actions">
          <button type="button" class="cta" @click="act('adjust')">采用 AI 建议</button>
        </div>
      </template>
      <template v-else>
        <h2>N03　哪里看起来不对？</h2>
        <div class="pair">
          <div class="film">
            <DemoFilm />
            <div class="overlay"><span>02</span></div>
          </div>
          <div class="film">
            <DemoFilm :flip="!pairOk" />
            <div class="overlay"><span>03</span></div>
          </div>
        </div>
        <p>李晨，先看这两镜。你不用记住术语，告诉我看到了什么就好。</p>
        <div class="mini-card">
          <div class="kv"><span>课前观察</span><b>已开放</b></div>
          <div class="kv"><span>课堂练习</span><b>未开放</b></div>
          <div class="kv"><span>答案</span><b>未开放</b></div>
        </div>
        <div v-if="s.prep === 2" class="actions">
          <button type="button" class="cta" @click="act('question')">提交疑问 · 人怎么换边了？</button>
        </div>
        <template v-else>
          <div class="hint ok-hint">已送入本次课的疑问清单，课堂版本仍为 V2。</div>
          <div class="actions">
            <button type="button" class="cta" @click="act('next')">去课堂 →</button>
          </div>
        </template>
      </template>
    </template>

    <!-- 06 课堂联动 -->
    <template v-else-if="chapter === 5">
      <div class="film">
        <DemoFilm />
        <div class="overlay">
          <template v-if="showLabels.length">
            <span v-for="l in showLabels" :key="l" class="chip">{{ l }}</span>
          </template>
          <span v-else>先听听大家的发现</span>
        </div>
      </div>
      <p class="mini">上方 16:9 为大屏　·　下方仅教师可见</p>
      <div class="switches" role="group" aria-label="教师手机视图">
        <button
          v-for="(o, i) in ['自由揭示', '学情与求助']"
          :key="o"
          type="button"
          :aria-pressed="+s.stats === i"
          :class="{ sel: +s.stats === i }"
          @click="act('stats', i)"
        >{{ o }}</button>
      </div>
      <template v-if="s.stats">
        <div class="mini-card">
          <b>前测 33 / 36 人作答</b>
          <div class="kv"><span>能说明原因</span><b>12 人</b></div>
          <div class="kv"><span>只能判断现象</span><b>14 人</b></div>
          <div class="kv"><span>还需引导</span><b>7 人</b></div>
          <div class="kv"><span>尚未作答</span><b>3 人</b></div>
          <hr />
          <b>第 3 组私信</b>
          <p>老师，我们第三镜为什么换边了？</p>
        </div>
        <div class="actions">
          <button type="button" class="cta" @click="act('private')">私下回复这一组</button>
        </div>
      </template>
      <template v-else>
        <div class="mini-card">
          <b>学生先说哪条，就先点哪条</b>
          <div class="actions">
            <button
              v-for="n in [7, 2]"
              :key="n"
              type="button"
              :aria-pressed="s.show.includes(n)"
              :class="{ sel: s.show.includes(n) }"
              @click="act('reveal', n)"
            >{{ two(n) }} {{ REVEAL_POINTS[n] }}</button>
          </div>
          <div class="actions">
            <button type="button" @click="act('undo')">撤回末条</button>
          </div>
        </div>
      </template>
      <p class="mini">切到学情与求助，公开回看保持不变。学生实践时可到自己的手机或电脑摆机。</p>
      <div class="actions">
        <button type="button" class="cta" @click="act('next')">进入个人后测 →</button>
      </div>
    </template>

    <!-- 07 后测与课后 -->
    <template v-else-if="chapter === 6">
      <span class="tag">口述总结 · 使用示例文字</span>
      <h2>我会了什么，还有哪里不懂？</h2>
      <div class="mini-card">“我会把机位放在同一侧了。要是人物走到对面呢？”</div>
      <div v-if="!s.test" class="actions">
        <button type="button" class="cta" @click="act('ask')">发送示例口述</button>
      </div>
      <template v-else>
        <div class="hint ok-hint">先交代人物走动。等他停下，重新确定两人的连线和拍摄侧。</div>
        <div v-if="s.test === 1" class="actions">
          <button type="button" class="cta" @click="act('verify')">我明白了，换一个场景试试</button>
          <button type="button" @click="act('pending')">还想追问，留给老师</button>
        </div>
        <template v-else-if="s.test === 2 || s.test === 3">
          <div class="mini-card">
            <b>咖啡馆 · 人物换座后怎么拍？</b>
            <div class="actions">
              <button type="button" @click="act('wrong')">仍用原轴线</button>
              <button type="button" class="cta" @click="act('right')">重新确定人物关系线</button>
            </div>
            <div v-if="s.test === 3" class="hint notice">座位变了，原来的连线还成立吗？</div>
          </div>
        </template>
        <div v-else class="hint ok-hint">
          {{ s.helped ? '提示后修正。另换一题，独立验证仍待完成。' : '本题独立作答正确。个人作业另交。' }}
        </div>
        <div class="actions">
          <button type="button" class="cta" @click="act('next')">提交课后分镜 V1 →</button>
        </div>
      </template>
    </template>

    <!-- 08 批改与复盘 -->
    <template v-else-if="chapter === 7">
      <span class="tag">李晨 · 个人分镜 V{{ s.marked >= 2 ? '2' : '1' }}</span>
      <h2>第 2 镜 → 第 3 镜</h2>
      <div class="pair">
        <div class="film">
          <DemoFilm />
          <div class="overlay"><span>02</span></div>
        </div>
        <div class="film">
          <DemoFilm :flip="!pairOk" />
          <div class="overlay"><span>03</span></div>
        </div>
      </div>

      <div v-if="s.marked === 0" class="mini-card">
        AI 初评发现了方向变化，创作意图还需要本人说明。
        <div class="actions">
          <button type="button" class="cta" @click="act('review')">教师批注 · 你是故意换边的吗？</button>
        </div>
      </div>
      <div v-else-if="s.marked === 1" class="mini-card">
        我把第三镜的机位移回同一侧。两人都没移动，观众能认清他们的位置。
        <div class="actions">
          <button type="button" class="cta" @click="act('review')">修正机位，提交 V2</button>
        </div>
      </div>
      <template v-else-if="s.marked === 2">
        <div class="hint ok-hint">修正后左右关系连续。原件 V1、修改说明及新版本分别保留。</div>
        <div class="mini-card">
          <div class="kv"><span>静态对话</span><b>已有作品证据</b></div>
          <div class="kv"><span>动态走位</span><b>仍需练习</b></div>
        </div>
        <div class="actions">
          <button type="button" class="cta" @click="act('review')">确认评价，查看复盘</button>
        </div>
      </template>
      <template v-else>
        <div class="mini-card">
          将教师授权的 18 秒球场比喻加入自学讲解候选，下一课增加动态走位练习。
        </div>
        <div class="hint ok-hint">复盘只更新新草稿，已上课堂不变。</div>
        <div class="actions">
          <button
            type="button"
            class="cta"
            @click="act(lane === 1 || lane === 2 ? 'toContrib' : 'toStudy')"
          >{{ lane === 1 || lane === 2 ? '查看学生贡献 →' : '转入完全自学 →' }}</button>
        </div>
      </template>
    </template>

    <!-- 09 完全自学 -->
    <template v-else-if="chapter === 8">
      <span class="tag">N04　独立自学 · 无需加入班级</span>
      <template v-if="!s.learnt">
        <h2>我想自己学一件事</h2>
        <label>我的目标<input :value="s.goal" maxlength="48" @input="onGoalInput" /></label>
        <div class="mini-card">
          <div class="kv"><span>已有经验</span><b>拍过两人对话</b></div>
          <div class="kv"><span>今天可用</span><b>15 分钟 · 手机</b></div>
          <div class="kv"><span>自有资料</span><b>试拍片段与笔记</b></div>
        </div>
        <div class="hint ok-hint">在这里自己定目标，只对本人可见。跟课仍沿用教师设定的目标。</div>
        <div class="actions">
          <button type="button" class="cta" @click="act('route')">导入示例资料，生成路线</button>
        </div>
      </template>

      <template v-else-if="s.learnt === 1">
        <h2>{{ s.goal }}</h2>
        <div class="mini-card">
          <b>我的 15 分钟计划</b>
          <hr />
          <template v-for="[label, mins] in studyPlan" :key="label">
            {{ label }}　{{ mins }}<br />
          </template>
        </div>
        <div class="mini-card">
          {{
            isTransfer
              ? '甲和乙正在说话，丙在旁边听。确定拍摄侧之前，你会先做什么？'
              : '换一个任务后，你用什么判断自己学会了？'
          }}
        </div>
        <div class="actions">
          <button type="button" @click="act('retryStudy')">{{ isTransfer ? '先看相机的型号' : '能复述刚才的提示' }}</button>
          <button type="button" class="cta" @click="act('study')">{{ isTransfer ? '先画甲和乙的关系线' : '撤掉提示，独立完成新任务' }}</button>
          <button type="button" @click="act('editGoal')">修改目标</button>
        </div>
        <div v-if="s.studyHint" class="hint notice">
          {{ isTransfer ? '想一想，观众首先要看清哪两个人的关系？' : '再试一次，找一条不依赖提示的证据。' }}
        </div>
      </template>

      <template v-else-if="s.learnt === 2">
        <h2>把这次练习存回自己的库</h2>
        <div class="mini-card">
          <div class="kv"><span>刚才的判断</span><b>{{ s.studyHint ? '提示后答对' : '首次答对' }}</b></div>
          <div class="kv"><span>还需独立练习</span><b>{{ isTransfer ? '第三人接话后转场' : '第二个情境' }}</b></div>
          <div class="kv"><span>关联节点</span><b>{{ isTransfer ? '轴线规则' : '独立验证' }}</b></div>
        </div>
        <label>我想记住的事
          <textarea :value="s.note" rows="3" maxlength="200" @input="onNoteInput"></textarea>
        </label>
        <div class="actions">
          <button type="button" class="cta" @click="act('saveNote')">建立个人知识库，保存笔记</button>
        </div>
      </template>

      <template v-else>
        <h2>我的知识库 · 私有</h2>
        <div class="mini-card">
          <b>{{ s.goal }}</b>
          <p>{{ s.note }}</p>
          <div class="kv"><span>已收录</span><b>试拍片段、笔记、练习记录</b></div>
          <div class="kv"><span>下一次验证</span><b>{{ isTransfer ? '丙接话时的机位' : '换任务独立完成' }}</b></div>
          <div class="actions">
            <button type="button" class="alt" @click="act('links')">
              查看「{{ isTransfer ? '轴线规则' : '独立验证' }}」反向链接
            </button>
          </div>
        </div>
        <div v-if="s.links" class="hint ok-hint">
          {{
            isTransfer
              ? '同一知识点下有两条记录。双人对话错例来自个人返修，三人访谈笔记来自本次自学。'
              : '这个节点已关联本次练习和反思。'
          }}
        </div>
        <div class="actions">
          <button type="button" @click="act('keep')">只留在个人库</button>
          <button type="button" class="alt" @click="act('share')">预览分享框架</button>
        </div>
        <div v-if="s.share" class="hint ok-hint">预览仅含目标和计划，素材、笔记与聊天均未选入。此处不实际发送。</div>
        <div class="actions">
          <button type="button" class="cta" @click="act('toContrib')">另选双人对话错例，试试投稿 →</button>
        </div>
      </template>
    </template>

    <!-- 10 知识共建 -->
    <template v-else>
      <template v-if="s.flow === 'private'">
        <span class="tag">N05　只选一份快照</span>
        <h2>贡献给《微电影编导》</h2>
        <div class="mini">切换演示身份 · 实际权限由教师配置</div>
        <div class="switches" role="group" aria-label="投稿权限">
          <button
            v-for="(o, i) in ['未获许可', '已入班且获准']"
            :key="o"
            type="button"
            :aria-pressed="+s.allow === i"
            :class="{ sel: +s.allow === i }"
            @click="act('allow', i)"
          >{{ o }}</button>
        </div>
        <template v-if="s.allow">
          <div class="mini-card">
            <b>双人对话为什么突然换边？</b>
            <div class="pair">
              <div class="film">
                <DemoFilm />
                <div class="overlay"><span>02</span></div>
              </div>
              <div class="film">
                <DemoFilm :flip="!pairOk" />
                <div class="overlay"><span>03</span></div>
              </div>
            </div>
            <div class="actions">
              <button type="button" class="alt" @click="act('flipPic')">
                {{ s.showError ? '看修正后' : '看原错例' }}
              </button>
            </div>
            <div class="kv"><span>学生投稿</span><b>版本 {{ s.version }}</b></div>
            <div class="kv"><span>附件</span><b>自绘机位图 · 1 张</b></div>
            <div class="kv"><span>署名</span><b>{{ snapShot.credit }}</b></div>
            <div class="kv"><span>用途</span><b>{{ snapShot.display }}</b></div>
          </div>
          <div class="switches" role="group" aria-label="署名方式">
            <button
              v-for="(o, i) in ['匿名', '署名']"
              :key="o"
              type="button"
              :aria-pressed="+s.credit === i"
              :class="{ sel: +s.credit === i }"
              @click="act('credit', i)"
            >{{ o }}</button>
          </div>
          <div class="switches" role="group" aria-label="可见范围">
            <button
              v-for="(o, i) in ['仅供备课', '允许课堂展示']"
              :key="o"
              type="button"
              :aria-pressed="+s.displayOK === i"
              :class="{ sel: +s.displayOK === i }"
              @click="act('license', i)"
            >{{ o }}</button>
          </div>
          <p class="mini">只提交自写说明与自绘图。三人访谈素材、私人笔记、原始录音和其他课程不在范围内。</p>
          <div class="actions">
            <button type="button" class="cta" @click="act('offer')">确认授权，提交给老师</button>
            <button type="button" @click="act('keep')">保留私有</button>
          </div>
        </template>
        <template v-else>
          <div class="hint notice">
            当前未入班或未开通投稿。个人学习和知识库正常保留。若需投稿，先取得课程身份与教师许可。
          </div>
          <div class="actions">
            <button type="button" class="alt" @click="act('allow', 1)">演示已获许可的班级</button>
          </div>
        </template>
      </template>

      <template v-else-if="s.flow === 'submitted'">
        <span class="tag">N06　待教师审核</span>
        <div class="mini-card">
          <b>双人对话为什么突然换边？</b>
          <div class="pair">
            <div class="film">
              <DemoFilm />
              <div class="overlay"><span>02</span></div>
            </div>
            <div class="film">
              <DemoFilm :flip="!pairOk" />
              <div class="overlay"><span>03</span></div>
            </div>
          </div>
          <div class="actions">
            <button type="button" class="alt" @click="act('flipPic')">
              {{ s.showError ? '看修正后' : '看原错例' }}
            </button>
          </div>
          <div class="kv"><span>学生投稿</span><b>版本 {{ s.version }}</b></div>
          <div class="kv"><span>附件</span><b>自绘机位图 · 1 张</b></div>
          <div class="kv"><span>署名</span><b>{{ snapShot.credit }}</b></div>
          <div class="kv"><span>用途</span><b>{{ snapShot.display }}</b></div>
        </div>
        <div class="hint" :class="s.revised ? 'ok-hint' : 'hint'">
          {{ s.revised ? '已补来源说明和原始图，教师可核对。' : 'AI 提醒 · 核对图示权属、画面隐私和教学用途。' }}
        </div>
        <div class="switches" role="group" aria-label="审批结果">
          <button
            v-for="(o, i) in ['新增条目', '已有相似案例']"
            :key="o"
            type="button"
            :aria-pressed="+s.duplicate === i"
            :class="{ sel: +s.duplicate === i }"
            @click="act('duplicate', i)"
          >{{ o }}</button>
        </div>
        <div class="actions">
          <button type="button" class="cta" @click="act('approve')">
            {{ s.duplicate ? '核对完成，批准合并新证据' : '核对完成，批准入库' }}
          </button>
          <button type="button" @click="act('return')">退回补充</button>
          <button type="button" class="danger" @click="act('reject')">不采纳</button>
        </div>
        <p class="mini">审批前课程库不变。教师只能审阅获准快照。</p>
      </template>

      <template v-else-if="s.flow === 'return'">
        <span class="tag">退修　/　不计入课程库</span>
        <h2>请补充机位图出处</h2>
        <div class="mini-card">请说明机位图由谁制作，并确认可否用于课堂展示。</div>
        <div class="actions">
          <button type="button" class="cta" @click="act('amend')">补充原创声明，提交新版本</button>
          <button type="button" @click="act('withdraw')">停止投稿，保留个人版</button>
        </div>
      </template>

      <template v-else-if="s.flow === 'reject'">
        <span class="tag">本次未采用</span>
        <h2>个人原件仍然保留</h2>
        <div class="mini-card">
          教师反馈 · 现有案例已包含此解释。如有新的证据或不同处理方法，欢迎补充。
        </div>
        <div class="actions">
          <button type="button" class="cta" @click="act('withdraw')">重新选择</button>
        </div>
      </template>

      <template v-else-if="s.flow === 'approved'">
        <span class="tag">N07　已批准 · 尚未入库</span>
        <h2>系统按批准范围整理</h2>
        <div class="mini-card">
          <div class="kv"><span>处理方式</span><b>{{ s.duplicate ? '合并证据，保留来源' : '新增错例与修正对照' }}</b></div>
          <div class="kv"><span>内容</span><b>授权快照 ＋ Markdown</b></div>
          <div class="kv"><span>知识</span><b>轴线规则、视线匹配</b></div>
          <div class="kv"><span>技能</span><b>选择机位、修正分镜</b></div>
          <div class="kv"><span>可见范围</span><b>课程教师备课</b></div>
          <div class="kv"><span>贡献记录</span><b>尚未生成</b></div>
        </div>
        <div v-if="s.fail" class="hint notice">
          整理失败 · 原快照保留。重新处理同一份投稿，不重复入库。
        </div>
        <div class="actions">
          <button type="button" class="cta" @click="act('store')">
            {{ s.fail ? '重试本次整理' : '模拟整理完成' }}
          </button>
          <button v-if="!s.fail" type="button" @click="act('fail')">模拟处理失败</button>
        </div>
      </template>

      <template v-else-if="s.flow === 'stored'">
        <span class="tag mint">N08　课程库可检索</span>
        <h2>搜索“换边”</h2>
        <div class="mini-card">
          <b>双人对话为什么突然换边？</b>
          <div class="pair">
            <div class="film">
              <DemoFilm />
              <div class="overlay"><span>02</span></div>
            </div>
            <div class="film">
              <DemoFilm :flip="!pairOk" />
              <div class="overlay"><span>03</span></div>
            </div>
          </div>
          <div class="actions">
            <button type="button" class="alt" @click="act('flipPic')">
              {{ s.showError ? '看修正后' : '看原错例' }}
            </button>
          </div>
          <div class="kv"><span>学生投稿</span><b>版本 {{ s.version }}</b></div>
          <div class="kv"><span>附件</span><b>自绘机位图 · 1 张</b></div>
          <div class="kv"><span>署名</span><b>{{ snapShot.credit }}</b></div>
          <div class="kv"><span>用途</span><b>{{ snapShot.display }}</b></div>
        </div>
        <div class="hint ok-hint">{{ receipt }}</div>
        <div class="mini-card">
          <div class="kv"><span>已可用于</span><b>教师备课</b></div>
          <div class="kv"><span>下一班学生</span><b>暂不可见</b></div>
        </div>
        <template v-if="s.displayOK">
          <div class="actions">
            <button type="button" class="cta" @click="act('use')">核对范围，发布给下一班</button>
            <button type="button" @click="act('later')">暂不发布</button>
          </div>
        </template>
        <template v-else>
          <div class="hint notice">作者仅授权备课。课堂展示需先取得新授权。</div>
          <div class="actions">
            <button type="button" class="cta" @click="act('withdraw')">重新演示其他授权</button>
          </div>
        </template>
      </template>

      <template v-else>
        <span class="tag mint">N08　已被教学引用</span>
        <h2>你的案例进入了下一班课堂</h2>
        <div class="mini-card">
          <div class="kv"><span>引用位置</span><b>第 3 次课 · 对照案例</b></div>
          <div class="kv"><span>本次署名</span><b>{{ snapShot.credit }}</b></div>
          <div class="kv"><span>采纳／协作记录</span><b>1 条</b></div>
          <div class="kv"><span>实际教学引用</span><b>1 次</b></div>
          <div class="kv"><span>课程成绩</span><b>没有改变</b></div>
        </div>
        <div class="hint ok-hint">学生收到采用反馈。只有获准的案例出现在课堂，个人库仍为私有。</div>
        <div class="actions">
          <button type="button" class="cta" @click="act('withdraw')">重试其他审批分支</button>
          <button type="button" @click="act('rules')">查看激励规则</button>
        </div>
      </template>
    </template>
    </div>
  </div>
</template>

<style scoped>
/* 手机样机内的全部样式（对应上游 .device 规则） */
.device :deep(h2) {
  font-size: 21px;
  line-height: 1.42;
  margin: 9px 0;
  text-wrap: balance;
}
.device :deep(p) {
  font-size: 14px;
  color: #455970;
  margin: 8px 0 13px;
}
.device :deep(hr) {
  margin: 10px 0;
  border: none;
  border-top: 1px solid #e7ebef;
}
.device :deep(small) {
  color: var(--muted);
  font-size: 13px;
}
.device :deep(b) {
  font-weight: 620;
}
.device :deep(input) {
  padding: 11px 12px;
  width: 100%;
  margin: 8px 0 0;
  background: #fff;
  border: 1px solid #ccd7e3;
  border-radius: 10px;
  font-size: 16px;
}
.device :deep(textarea) {
  width: 100%;
  border: 1px solid #ced6df;
  resize: vertical;
  border-radius: 11px;
  padding: 12px;
  font: inherit;
  color: inherit;
  margin-top: 6px;
}
.device :deep(label) {
  display: block;
  font-size: 14px;
}
.device :deep(button) {
  font-size: 14px;
  flex: auto;
  min-height: 40px;
  border: none;
  border-radius: 10px;
  padding: 10px 15px;
  background: #e9eef4;
  font-weight: 570;
  line-height: 1.5;
  transition: filter 0.12s, background 0.12s;
}
.device :deep(button:hover) {
  filter: brightness(0.96);
}
.device :deep(button:focus-visible),
.device :deep(input:focus-visible),
.device :deep(textarea:focus-visible) {
  outline: 3px solid #867afb;
  outline-offset: 2px;
}
.device :deep(button.sel),
.device :deep(.cta) {
  color: #fff;
  background: var(--accent);
}
.device :deep(.alt) {
  color: var(--muted-2);
  background: #eae9fe;
  color: #4e42c3;
}
.device :deep(.danger) {
  color: #943719;
  background: #fceae2;
}
.device :deep(.actions) {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 14px;
}
.device :deep(.actions button:only-child) {
  width: 100%;
}
.device :deep(.actions .cta) {
  flex: 1 1 100%;
}
.device :deep(.switches) {
  display: flex;
  gap: 3px;
  border-radius: 10px;
  padding: 4px;
  background: #e5e9f1;
  margin: 13px 0;
  flex-wrap: wrap;
}
.device :deep(.switches button) {
  padding: 8px 6px;
  background: transparent;
  font-size: 13px;
  min-height: 38px;
}
.device :deep(.switches .sel) {
  background: #fff;
  color: var(--accent);
  box-shadow: 0 1px 5px #20305210;
}
.device :deep(.tag) {
  display: inline-block;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  background: #eae8ff;
  color: #493eb5;
  padding: 5px 9px;
}
.device :deep(.tag.mint) {
  background: var(--mint);
  color: var(--mint-ink);
}
.device :deep(.hint) {
  font-size: 13px;
  margin: 10px 0;
  color: var(--muted);
  line-height: 1.6;
}
.device :deep(.hint.ok-hint) {
  background: var(--mint);
  color: var(--mint-ink);
  margin: 12px 0 4px;
  font-size: 14px;
}
.device :deep(.hint.notice) {
  background: var(--warn-bg);
  color: var(--warn-ink);
  margin: 12px 0 4px;
  font-size: 14px;
}
.device :deep(.mini) {
  font-size: 12px;
  color: #53627a;
  margin: 9px 0;
  line-height: 1.55;
}
.device :deep(.mini-card) {
  padding: 13px 14px;
  border: 1px solid var(--line);
  background: #fff;
  border-radius: 12px;
  margin: 12px 0;
  font-size: 14px;
}
.device :deep(.mini-card p) {
  margin: 5px 0;
}
.device :deep(.mini-card .actions) {
  margin-top: 10px;
  gap: 6px;
}
.device :deep(.mini-card .actions button) {
  padding: 8px 10px;
}
.device :deep(.mini-card small) {
  display: block;
  margin-top: 6px;
}
.device :deep(.film) {
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  position: relative;
  background: #112334;
  border-radius: 12px;
  margin: 0;
}
.device :deep(.film > svg) {
  width: 100%;
  height: 100%;
  display: block;
}
.device :deep(.film .overlay) {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  background: linear-gradient(transparent, #081b2cba);
  padding: 40px 10px 10px;
  display: flex;
  gap: 5px;
  font-size: 12px;
  flex-wrap: wrap;
}
.device :deep(.film .overlay span) {
  color: #fff;
  background: #172534a6;
  padding: 4px 8px;
  border-radius: 6px;
}
.device :deep(.film .overlay .chip) {
  color: #0e4934;
  background: #d7f7df;
  font-weight: 600;
}
.device :deep(.pair) {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  margin: 12px 0;
}
.device :deep(.pair .film) {
  margin: 0;
}
.device :deep(.pair .overlay) {
  padding: 8px 4px 4px;
}
.device :deep(.pair .overlay span) {
  padding: 2px 6px;
}

/* 样机深色外壳与头部（对应上游 .demoWrap / .demoHead） */
.demo-wrap {
  border-radius: 25px;
  background: var(--ink-deep);
  color: #fff;
  overflow: hidden;
  border: 6px solid var(--ink-deep);
  box-shadow: 0 14px 32px #18273b14;
}
.device {
  background: #f5f6fb;
  color: var(--ink);
  padding: 18px 15px;
  border-radius: 18px;
  min-height: 470px;
  overflow-wrap: anywhere;
}
.demo-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px 15px;
  color: #fff;
}
.demo-head b {
  font-size: 16px;
  font-weight: 660;
}
.demo-head small {
  color: #b6cadb;
  font-size: 13px;
  white-space: nowrap;
}
.demo-head i {
  height: 7px;
  width: 7px;
  border-radius: 50%;
  display: inline-block;
  background: #9bedca;
  margin-right: 5px;
}

@media (max-width: 735px) {
  .device {
    min-height: 0;
  }
  .device :deep(button) {
    min-height: 42px;
  }
  .device :deep(.switches button) {
    min-height: 38px;
  }
}
</style>
