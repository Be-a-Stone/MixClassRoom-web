// 「弥帧上课 · 功能界面演示」静态数据与状态机
// 依据上游 docs/product/demo-v2/index.html（lanes / initial / clickAction / timing / rules）
// 与 docs/product/demo-v2/README.md、docs/product/FEATURES.md。

export const two = (n) => ('0' + n).slice(-2)

// 角色路线（lanes）：每项列出该路线包含的章节下标（0 起步）
export const LANES = [
  { name: '全流程', chapters: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
  { name: '教师', chapters: [0, 1, 2, 3, 4, 5, 6, 7, 9] },
  { name: '学生跟课', chapters: [2, 3, 4, 5, 6, 7, 9] },
  { name: '完全自学', chapters: [8, 9] },
  { name: '知识共建', chapters: [9] },
]

// 总览对话框：四条路线的跳转说明（取自上游 index.html jumpLanes）
export const OUTLINE_JUMPS = [
  '建课程 → 导自己的资源 → 开班 → 备授课 → 作业与复盘',
  '自主选课或教师导入 → 预习 → 跟课实践 → 口述与返修',
  '自己定目标 → 练习 → 建个人知识库 → 选择是否分享',
  '选定快照 → 教师审核 → 系统入库 → 记录贡献与采用',
]

// 第 3 次课 90 分钟课堂用时（取自上游 index.html 的 timing）
export const TIMING = [
  { time: '00–05', name: '导入', note: '放两段书店对话。请学生先找出哪一处看着别扭。' },
  { time: '05–13', name: '看图前测', note: '每人先独立判断，再说明理由。没有作答的 3 人单列。' },
  { time: '13–15', name: '明确目标', note: '要交四镜分镜。两人不移动时，切镜应保持空间连续。' },
  { time: '15–30', name: '讨论换边', note: '学生先提视线，老师先亮 07，再亮 02。追问谁动了位置。' },
  { time: '30–40', name: '定轴示范', note: '在俯视图上连两人，选定拍摄侧。播放原片中的 33 秒。' },
  { time: '40–60', name: '摆机实践', note: '两人组队分工，移动第三台摄影机。组内互查，必要时私下求助。' },
  { time: '60–75', name: '交流修正', note: '对照第 2、3 镜，解释是误切还是有意处理。提交小组四镜分镜。' },
  { time: '75–85', name: '个人后测', note: '口述收获和疑问，AI 回答后换咖啡馆独立验证。疑问可延续到课后。' },
  { time: '85–90', name: '总结与作业', note: '请学生讲清自己的判断。老师点评，布置个人四镜分镜和修改理由。' },
]

// 底部「把规则说清楚」（取自上游 index.html 的 rules）
export const POLICY = [
  {
    q: '学生能把什么交给课程库？',
    a: [
      '教师在课程设置里开启贡献，约定开放对象、征集主题、可用素材和激励办法。没有课程身份或未获许可时，继续保存在个人库。',
      '学生只挑选条目和附件的一个版本，确认出处、授权、署名、课程与可见范围。投稿预览列出教师会收到的文件，同时明确不包含私人笔记、对话、其他作品和原始录音。',
      '教师第一次只看到候选快照。个人库后续编辑不自动覆盖投稿，重新提交形成新版本。跨课程复用另核对许可。',
    ],
  },
  {
    q: '教师怎样审批，系统何时纳入？',
    a: [
      'AI 先给出相似条目、疑似隐私、所需授权和建议节点。教师判断正确性、适用年级、教学价值与使用范围，可以退修、拒绝、合并或批准。',
      '通过后系统按授权保留快照，整理 Markdown、原件引用与时间码，去重后关联课程能力、知识点和技能点。正文有实质变化时交回教师复核。',
      '处理失败保留“待整理”，重试不重复建条目。入库成功只表示可供备课。对学生公开仍需教师选用、核对范围和发布。',
    ],
  },
  {
    q: '怎样激励，才不会鼓励刷量？',
    a: [
      '建议默认保留贡献记录、署名或匿名致谢、作品集证明与采用反馈。首次有效入库记一次。重复投递、重复整理、原样转载不重复记功。补正错误或补充新证据可以记录协作贡献。',
      '被教师实际引用后，学生收到“用于第几次课”的反馈。是否兑换课程积分、如何设上限、是否关联成绩由学校与教师课前公布。当前示例不改课程分数。',
      '未采用时给出具体原因与修订建议，允许申诉。既有个人资料与成绩不受影响。若要求贡献，需为不愿公开作品的学生提供等效任务。',
    ],
  },
  {
    q: '个人知识库如何长期保留？',
    a: [
      '课程内自主复习沿用教师目标，完全自学可自行选择目标、资源与节奏。个人目标和小课方案只有本人主动分享后教师才能看。',
      '离校后个人原创笔记、作品、练习历史及可带走材料可以导出。到期课程资源仅留可保留的出处与自有反思。',
      '授权撤回后，停止新增引用并核查已用位置。保留必要的历史版本记录，对受限内容执行下架或替换。学生仍管理自己的原件。',
    ],
  },
]

// 「贡献规则」弹窗：上游 docs/product/FEATURES.md「需要团队共同遵守的产品约束」选摘
export const CONSTRAINTS = [
  '课程材料、课堂活动和答案独立开放。讲解时默认跟随，进入实践时可以自由操作。原有活动、个人草稿和未解决的问题在切换时保留。',
  '课堂公开数据使用正向允许字段。真实产品要在服务端执行过滤。学生姓名、私人问题、教师备注、未开放答案、私有笔记不能进入大屏数据或公共日志。',
  '“能打开页面”“本地脚本可操作”“真实设备和服务实测”“产品通过评审”分别记录。当前没有可由这些页面推定的模型、身份、消息、微信、多人或正式知识库集成。',
]

// 「贡献规则」弹窗：上游 README「知识共建制度建议」中的隐私与授权要点
export const PRIVACY_POINTS = [
  '教师私有资源默认不可见。只有发布时获准开放的片段和学材，才出现在学生端。',
  '学生只挑选条目和附件的一个版本，确认出处、授权、署名、课程与可见范围。投稿预览列出教师会收到的文件，同时明确不包含私人笔记、对话、其他作品和原始录音。',
  '教师第一次只看到候选快照。个人库后续编辑不自动覆盖投稿，重新提交形成新版本。跨课程复用另核对许可。',
  '授权撤回后，停止新增引用并核查已用位置。保留必要的历史版本记录，对受限内容执行下架或替换。学生仍管理自己的原件。',
]

export function initialState() {
  return {
    created: false,
    standard: 0,
    source: 0,
    archive: false,
    entry: 0,
    join: 0,
    permit: true,
    studyHint: false,
    note: '',
    share: false,
    links: false,
    helped: false,
    courseChoice: 1,
    diagnose: 0,
    expert: false,
    plan: false,
    prep: 0,
    show: [],
    stats: false,
    test: 0,
    marked: 0,
    mode: 0,
    goal: '用手机拍一段三人访谈',
    learnt: 0,
    allow: true,
    credit: true,
    displayOK: true,
    showError: true,
    flow: 'private',
    version: 1,
    revised: false,
    fail: false,
    duplicate: false,
  }
}

const isTransfer = (goal) => /访谈|对话|三人/.test(goal || '')

const defaultNote = (goal) =>
  isTransfer(goal)
    ? '主对话双方发生变化时，先重新判断他们的关系线，再安排机位。'
    : '把一次尝试、得到的提示和下一次独立验证分开保存。'

// 按上游 clickAction 的 switch 逐项移植。返回操作提示（写入 aria-live）。
// 导航类动作（next / prev / toContrib / rules / down）由页面处理。
export function applyAction(s, act, arg) {
  let note = ''
  const n = typeof arg === 'number' ? arg : Number(arg)
  switch (act) {
    case 'standard':
      s.standard = n
      s.created = false
      break
    case 'create':
      s.created = true
      break
    case 'source':
      s.source = n
      s.archive = false
      break
    case 'courseChoice':
      s.courseChoice = n
      s.archive = false
      break
    case 'archive':
      s.archive = true
      break
    case 'entry':
      s.entry = n
      break
    case 'apply':
      s.join = 1
      s.allow = false
      break
    case 'cancelJoin':
      s.join = 0
      break
    case 'permit':
      s.permit = !!n
      s.allow = s.permit
      break
    case 'passJoin':
    case 'import':
      s.join = 2
      s.allow = s.permit
      note = '已归入同一教学班。换一种加入方式，仍只保留一份记录。'
      break
    case 'dedup':
      note = '校验完成。保留李晨的原有记录，无重复新增。'
      break
    case 'novice':
    case 'expert':
      s.expert = act === 'expert'
      s.diagnose = 1
      break
    case 'diagnosed':
      s.diagnose = 2
      break
    case 'plan':
      s.plan = true
      break
    case 'adjust':
      s.prep = 1
      break
    case 'revert':
      s.prep = 0
      break
    case 'pub':
      s.prep = 2
      break
    case 'question':
      s.prep = 3
      break
    case 'stats':
      s.stats = n
      break
    case 'reveal':
      s.show = s.show.includes(n) ? s.show.filter((x) => x !== n) : [...s.show, n]
      break
    case 'undo':
      s.show.pop()
      break
    case 'private':
      note = '示例仅发送给第 3 组。上方公开画面没有变化。'
      break
    case 'ask':
      s.test = 1
      break
    case 'pending':
      note = '已加入待跟进问题。AI 可以继续追问，课程结束后仍保留原问题。'
      break
    case 'verify':
      s.test = 2
      break
    case 'wrong':
      s.test = 3
      s.helped = true
      break
    case 'right':
      s.test = 4
      break
    case 'review':
      s.marked = Math.min(3, s.marked + 1)
      break
    case 'route':
      s.goal = String(s.goal || '').trim() || '用手机拍一段三人访谈'
      s.learnt = 1
      break
    case 'editGoal':
      s.learnt = 0
      s.studyHint = false
      break
    case 'retryStudy':
      s.studyHint = true
      break
    case 'study':
      s.learnt = 2
      if (!s.note) s.note = defaultNote(s.goal)
      break
    case 'saveNote':
      s.note =
        String(s.note || '').trim() || '保留这次尝试，下次换一个场景独立验证。'
      s.learnt = 3
      break
    case 'links':
      s.links = !s.links
      break
    case 'share':
      s.share = true
      break
    case 'toContrib':
      s.allow = s.join === 2 && s.permit
      break
    case 'allow':
      s.allow = !!n
      s.permit = !!n
      if (n) s.join = 2
      break
    case 'credit':
      s.credit = !!n
      break
    case 'license':
      s.displayOK = !!n
      break
    case 'flipPic':
      s.showError = !s.showError
      break
    case 'duplicate':
      s.duplicate = !!n
      break
    case 'keep':
      s.share = false
      note = '已保留在个人库，没有投稿，也没有发给老师。'
      break
    case 'offer':
      if (s.allow && s.flow === 'private') s.flow = 'submitted'
      break
    case 'approve':
      if (s.flow === 'submitted') s.flow = 'approved'
      break
    case 'reject':
    case 'return':
      s.flow = act
      break
    case 'amend':
      s.version++
      s.revised = true
      s.flow = 'submitted'
      break
    case 'fail':
      s.fail = true
      break
    case 'store':
      if (s.flow === 'approved') {
        s.fail = false
        s.flow = 'stored'
      }
      break
    case 'later':
      note = '已留在备课库，学生端仍不可见。'
      break
    case 'use':
      if (s.displayOK && s.flow === 'stored') s.flow = 'used'
      break
    case 'withdraw':
      s.flow = 'private'
      s.showError = true
      s.version = 1
      s.duplicate = false
      s.revised = false
      s.fail = false
      break
    default:
      break
  }
  return note
}

const FLOW_WHO = {
  private: '学生　/　个人知识库',
  submitted: '教师　/　审批收件箱',
  return: '学生　/　退回补充',
  approved: '系统　/　待整理',
  stored: '教师　/　课程知识库',
  used: '学生　/　贡献记录',
  reject: '学生　/　个人知识库',
}

const MARKED_WHO = [
  '教师　/　作品复核',
  '学生　/　我的返修',
  '教师　/　评价确认',
  '教师　/　下一次课',
]

// 手机样机顶部标题（对应上游 renderDevice 的 who）
export function deviceWho(chapter, s) {
  switch (chapter) {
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
      return MARKED_WHO[s.marked] || MARKED_WHO[0]
    case 8:
      return '学生　/　个人学习台'
    default:
      return FLOW_WHO[s.flow] || FLOW_WHO.private
  }
}
