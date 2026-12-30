// 课堂控屏演示状态机：移植上游 docs/ui/lesson-043/src/live.js 的 live 状态与 command(a) 语义。
// 公开投影只读 pub，手机的 tab、教师提示、私信、AI 草稿等私有字段从不进入 publicFrame。
import { POINTS } from './art.js'

export const TABS = ['播放', '揭示', '学情', '助教', '指导']
export const TAB_ICONS = ['play', 'layers', 'stats', 'ai', 'chat']
export const POINT_COUNT = POINTS.length

export const RESET_NOTE = '已复位。点 07 人物视线，再点 02 轴线规则。'
export const INITIAL_NOTE = '先点 07 人物视线，再点 02 轴线规则。'

const STORAGE_KEY = 'classroom-live-v1'

export function initialState() {
  return {
    pub: { mode: 0, on: [], playing: false, free: false },
    tab: 1,
    compact: false,
    lost: false,
    draft: false,
    af: 0,
    privateNote: '尚未发送指导',
    last: INITIAL_NOTE,
  }
}

export function cloneState(s) {
  return {
    pub: { mode: s.pub.mode, on: [...s.pub.on], playing: s.pub.playing, free: s.pub.free },
    tab: s.tab,
    compact: !!s.compact,
    lost: s.lost,
    draft: s.draft,
    af: s.af,
    privateNote: s.privateNote,
    last: s.last,
  }
}

export function loadState() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return initialState()
    const s = JSON.parse(raw)
    if (!s || !s.pub || !Array.isArray(s.pub.on)) return initialState()
    return cloneState({ ...initialState(), ...s, pub: { ...initialState().pub, ...s.pub } })
  } catch {
    return initialState()
  }
}

export function saveState(s) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(s))
  } catch {
    /* 忽略存储限制 */
  }
}

export function clearState() {
  try {
    sessionStorage.removeItem(STORAGE_KEY)
  } catch {
    /* 忽略存储限制 */
  }
}

/**
 * 执行一个操作（与上游 command(a) 对齐），返回新的状态对象并写入 s.last 说明。
 * @param {object} s 当前状态（会被克隆，不原地修改入参）
 * @param {string} a 操作名：reset / tab0..4 / lost / private / check / cancel / air / main /
 *                   free / broadcast / clip0 / play / point0..9 / clear / undo / all
 * @returns {{ state: object, changed: boolean }}
 */
export function applyCommand(prev, a) {
  const l = cloneState(prev)
  const p = l.pub
  let changed = true

  if (a === 'reset') {
    const fresh = initialState()
    fresh.last = RESET_NOTE
    return { state: fresh, changed: true }
  } else if (a.startsWith('tab')) {
    l.tab = Number(a.slice(3))
    l.last = '下半屏切到「' + TABS[l.tab] + '」，大屏保持不变。'
  } else if (a === 'fold') {
    // 与上游一致：收起回看属于本地显示，不受断连限制
    l.compact = !l.compact
    l.last = l.compact ? '回看已缩小，给下方操作更多空间。' : '恢复完整的 16:9 画面。'
  } else if (a === 'lost') {
    l.lost = !l.lost
    l.last = l.lost
      ? '模拟断连，保留最后一帧，点击手机顶部重连。'
      : '已校对当前环节，不重放断连时的指令。'
  } else if (l.lost) {
    // 断连期间：大屏保留最后一帧，所有操作不生效。
    l.last = '模拟断连，未执行操作。点击手机顶部「重连校对」。'
    changed = false
  } else if (a === 'private') {
    l.privateNote = '仅本组收到「检查 C 机位在哪一侧」'
    l.last = '仅第 3 组收到提示。教师统计和私信不会进入大屏。'
  } else if (a === 'check' || a === 'cancel') {
    l.draft = a === 'check'
    l.last = l.draft ? '确认前请核对题面，学生暂时看不到。' : '已取消，公开页面不变。'
  } else if (a === 'air' && l.draft) {
    p.mode = 1
    l.draft = false
    l.last = '投送成功。公开屏只展示已确认的问题与作答提示。'
  } else if (a === 'air') {
    // 未预览就直接投送：不生效，保持原画面。
    l.last = '请先预览提问并确认，再公开投送。'
    changed = false
  } else if (a === 'main') {
    p.mode = 0
    p.playing = false
    l.last = '已恢复教学画面。'
  } else if (a === 'free') {
    p.free = !p.free
    p.mode = 0
    p.playing = false
    l.last = p.free ? '学生进入实践，原先的要点继续保留。' : '回到教师讲解。'
  } else if (a === 'broadcast') {
    if (p.mode === 2) {
      p.mode = l.af
      l.last = '广播已结束，恢复原环节。'
    } else {
      l.af = p.mode
      p.mode = 2
      l.last = '临时集合。各组草稿保留，不显示求助者。'
    }
  } else if (a === 'clip0' || a === 'play') {
    p.mode = 3
    p.playing = a === 'play' && !p.playing
    l.last = '播放控件演示，切换两张分镜示意帧，未生成媒体。'
  } else if (a.startsWith('point')) {
    p.mode = 0
    p.free = false
    p.playing = false
    const i = Number(a.slice(5))
    const has = p.on.includes(i)
    p.on = has ? p.on.filter((x) => x !== i) : [...p.on, i]
    l.last = (has ? '已收起「' : '已公开「') + POINTS[i] + '」。点选顺序决定展示顺序。'
  } else if (a === 'clear') {
    p.mode = 0
    p.free = false
    p.playing = false
    p.on = []
    l.last = '所有要点已收起。'
  } else if (a === 'undo') {
    p.mode = 0
    p.free = false
    p.playing = false
    p.on = p.on.slice(0, -1)
    l.last = '已撤回最后一个要点。'
  } else if (a === 'all') {
    p.mode = 0
    p.free = false
    p.playing = false
    p.on = [...new Set(p.on.concat(POINTS.map((_, i) => i)))]
    l.last = '已补全剩余要点，原先的顺序保留。'
  } else {
    // 未知操作：不改画面，仅记录。
    l.last = '未识别的操作，公开画面保持不变。'
    changed = false
  }
  return { state: l, changed }
}

/** 阶段文字：跟随讲解 / 自由实践 / 广播中 */
export function stageLabel(pub) {
  if (pub.mode === 2) return '广播中'
  if (pub.mode === 0 && pub.free) return '自由实践'
  return '跟随讲解'
}

/** 一句话说明大屏当前显示内容（用于图注与三端说明）。 */
export function screenCaption(pub) {
  if (pub.mode === 1) return '公开提问：只展示已确认的题面与作答提示'
  if (pub.mode === 2) return '临时广播：全班短暂集合，练习草稿留在原位'
  if (pub.mode === 3) return pub.playing ? '片段放映：示意帧 02' : '片段暂停：示意帧 01'
  if (pub.free) return '小组实践：公开实践要求，保留独立求助空间'
  if (pub.on.length) return '讨论要点：按学生发言顺序逐条点亮'
  return '课堂开题：先让学生观察，还没有任何要点'
}

/** 学情面板的样例数据（取自上游 live.js）。 */
export const METRICS = [
  { label: '能解释原因', value: 12, max: 36, tone: 'amber' },
  { label: '能判断现象', value: 14, max: 36, tone: 'teal' },
  { label: '还需引导', value: 7, max: 36, tone: 'violet' },
  { label: '暂未作答', value: 3, max: 36, tone: 'grey' },
]
