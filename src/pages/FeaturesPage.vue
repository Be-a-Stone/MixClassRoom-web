<script setup>
import { computed } from 'vue'
import FeatureCard from '../components/features/FeatureCard.vue'
import featureList from '../data/features.js'
import { GALLERY, galleryImageUrl } from '../services/contentApi.js'

// 每项功能的一张代表界面：优先精确图号，缺失时按前缀匹配。
const COVER_CODES = {
  F01: ['D01'],
  F02: ['D02'],
  F03: ['D03'],
  F04: ['S01', 'M04-03'],
  F05: ['M05-04'],
  F06: ['M06-02'],
  F07: ['M07-01'],
  F08: ['M08-01'],
  F09: ['D09'],
  F10: ['D10'],
}

function findCover(codes) {
  for (const code of codes) {
    const exact = GALLERY.find((g) => g.code === code)
    if (exact) return exact
    const prefix = GALLERY.find((g) => g.code.startsWith(code))
    if (prefix) return prefix
  }
  return null
}

const cards = computed(() =>
  featureList.map((f) => {
    const coverEntry = findCover(COVER_CODES[f.id] || [f.id])
    return {
      ...f,
      cover: coverEntry
        ? {
            code: coverEntry.code,
            device: coverEntry.device,
            title: coverEntry.title,
            src: galleryImageUrl(coverEntry),
          }
        : null,
      galleryTo: coverEntry ? `/gallery?chapter=${coverEntry.chapter}` : '/gallery',
    }
  }),
)

// 来源：上游 docs/product/FEATURES.md「弥帧上课-功能界面演示 / 待评审」表
const reviews = [
  {
    codes: ['N01', 'N02'],
    label: 'N01、N02',
    steps: '学生申请、教师预览名单、合并申请、处理重名、单独开放投稿',
    verify: '按身份、班级和学期核对招生资格、名额、重复和撤销。保留已有课堂记录',
  },
  {
    codes: ['N03', 'N04'],
    label: 'N03、N04',
    steps: '课前只见预习，独立自学可自定目标、试做、保存笔记、查关联、预览单独分享的小课框架',
    verify: '跟课、课程内自主复习和个人自学的目标及可见范围分开。毕业后个人资产按权属导出',
  },
  {
    codes: ['N05', 'N06'],
    label: 'N05、N06',
    steps: '选择投稿版本、署名与用途。教师退回、拒绝、批准、合并',
    verify: '学生只授权指定内容，教师看不到整个个人库。核验来源、使用权和撤回',
  },
  {
    codes: ['N07', 'N08'],
    label: 'N07、N08',
    steps: '整理失败、重试、入库、暂不发布、按授权引用并反馈',
    verify: '经教师审核后才生成课程条目。重试不能重复记贡献。仅备课不允许对班发布。激励规则尚待确认',
  },
]

// 来源：上游 docs/product/FEATURES.md「需要团队共同遵守的产品约束」，原文摘取并精简
const constraints = [
  {
    title: '独立开放与切换保留',
    text: '课程材料、课堂活动和答案独立开放。讲解时默认跟随，进入实践时可以自由操作。原有活动、个人草稿和未解决的问题在切换时保留。',
  },
  {
    title: '备课主原型布局',
    text: '备课主原型保留左侧资源、中间编辑及常驻 AI 输入、右侧缩略流程与紧凑切换、可拖的两条分隔线。043 中的中间流程与右侧 AI 长对话是另一份待评审布局。按图号开任务，不直接覆盖现有实现。',
  },
  {
    title: '公开数据正向允许',
    text: '课堂公开数据使用正向允许字段，真实产品要在服务端执行过滤。学生姓名、私人问题、教师备注、未开放答案、私有笔记不能进入大屏数据或公共日志。',
  },
  {
    title: '验证状态分别记录',
    text: '“能打开页面”“本地脚本可操作”“真实设备和服务实测”“产品通过评审”分别记录。',
  },
  {
    title: '不推定集成范围',
    text: '当前没有可由这些页面推定的模型、身份、消息、微信、多人或正式知识库集成。',
  },
  {
    title: '示例与存储隔离',
    text: '040 截图中的附录是独立设计或隔离示例。043 评审稿的 90 分钟、36 人和 18 组用于说明流程。早期课堂与学生单页使用各自的示例编号、节奏和浏览器存储，互不读写。',
  },
]

const nextLinks = [
  { to: '/demo', title: '功能演示', desc: '十章走完开课、学情、备课、课堂、批改、自学与知识共建。', action: '打开功能演示 →' },
  { to: '/gallery', title: '界面图册', desc: '78 张评审图，按章节与设备筛选、放大查看。', action: '浏览界面图册 →' },
  { to: '/graphs', title: '课程图谱', desc: '十类图谱与关系清单，看课程、能力、问题如何相连。', action: '查看课程图谱 →' },
  { to: '/classroom', title: '课堂控屏', desc: '教师手机、Pad 与公开大屏联动，先点 07 再点 02。', action: '体验课堂控屏 →' },
]
</script>

<template>
  <main class="features-page">
    <div class="shell">
      <header class="page-head">
        <span class="eyebrow">功能总览</span>
        <h1>教师备课、上课、学生自学一体化</h1>
        <p>
          弥帧上课用 10 类图谱串联岗位、课程目标、教学问题和评价证据，覆盖开课、学情、备课、授课、批改、自学、知识复用、复盘与教务统计。
        </p>
        <p class="record-note">
          <span class="tag warn">记录口径</span>
          <span>评审图 / 本地演示 / 正式服务验证分别记录</span>
        </p>
      </header>

      <section class="section" aria-labelledby="features-list-title">
        <div class="section-head">
          <div>
            <h2 id="features-list-title">10 项功能与代表界面</h2>
            <p class="section-sub">点图或「查看界面」进入图册对应章节；卡片按钮直达该项功能的本地入口。</p>
          </div>
        </div>

        <div class="feature-grid">
          <FeatureCard v-for="card in cards" :key="card.id" :card="card" />
        </div>
      </section>

      <section class="section review-section" aria-labelledby="review-title">
        <div class="section-head review-head">
          <div>
            <span class="eyebrow">弥帧上课-功能界面演示 / 待评审</span>
            <h2 id="review-title">新增评审状态 N01–N08</h2>
            <p class="section-sub">
              以下 N 编号为新增评审状态，沿用已有 043 图号对应的课程与练习。页面使用虚构身份和预设数据，切换演示角色不会获得真实系统权限。
            </p>
          </div>
          <router-link to="/demo" class="btn primary">打开功能演示</router-link>
        </div>

        <div class="card table-card">
          <div class="table-wrap">
            <table class="review-table">
              <caption class="sr-only">新增评审状态 N01–N08 的可体验步骤与正式服务应验证内容</caption>
              <thead>
                <tr>
                  <th scope="col">界面</th>
                  <th scope="col">可体验的步骤</th>
                  <th scope="col">正式服务应验证</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in reviews" :key="row.label">
                  <th scope="row">
                    <span class="code-cell">
                      <span v-for="c in row.codes" :key="c" class="tag">{{ c }}</span>
                    </span>
                  </th>
                  <td>{{ row.steps }}</td>
                  <td>{{ row.verify }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section class="section constraints-section" aria-labelledby="constraints-title">
        <div class="section-head">
          <div>
            <span class="eyebrow">docs/product/FEATURES.md</span>
            <h2 id="constraints-title">需要团队共同遵守的产品约束</h2>
            <p class="section-sub">以下 6 条摘自上游功能对照文档 FEATURES.md，展示与后续实现均按此口径。</p>
          </div>
        </div>

        <ol class="constraint-grid">
          <li v-for="(c, i) in constraints" :key="c.title" class="constraint card">
            <span class="constraint-no" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
            <div>
              <h3>{{ c.title }}</h3>
              <p>{{ c.text }}</p>
            </div>
          </li>
        </ol>
      </section>

      <section class="section next-section" aria-labelledby="next-title">
        <div class="section-head">
          <div>
            <h2 id="next-title">继续浏览</h2>
          </div>
        </div>
        <nav class="next-grid" aria-label="相关入口">
          <router-link v-for="item in nextLinks" :key="item.to" :to="item.to" class="next-card card">
            <strong>{{ item.title }}</strong>
            <span>{{ item.desc }}</span>
            <em>{{ item.action }}</em>
          </router-link>
        </nav>
      </section>
    </div>
  </main>
</template>

<style scoped>
.features-page {
  padding-bottom: 92px;
}

.page-head {
  max-width: 980px;
  padding-bottom: 48px;
}

.record-note {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
  padding: 6px 11px 6px 7px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--paper);
  color: var(--muted-2);
  font-size: 13px;
  font-weight: 560;
  line-height: 1.5;
}

.section {
  margin-top: 64px;
}

.section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 28px;
}

.section-head h2 {
  margin-bottom: 12px;
  font-size: clamp(26px,2.6vw,34px);
}

.section-head .eyebrow {
  display: inline-block;
  margin-bottom: 8px;
  color: var(--accent);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
}

.section-sub {
  max-width: 760px;
  color: var(--muted-2);
  font-size: 15px;
  line-height: 1.8;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
}

/* 评审表 */
.review-section {
  padding-top: 64px;
  border-top: 1px solid var(--line);
}

.review-head {
  align-items: flex-end;
}

.review-head > .btn {
  flex: none;
}

.table-card {
  overflow: hidden;
}

.table-wrap {
  overflow-x: auto;
}

.review-table {
  width: 100%;
  min-width: 720px;
  border-collapse: collapse;
  font-size: 14px;
  line-height: 1.7;
  text-align: left;
}

.review-table th,
.review-table td {
  padding: 15px 18px;
  vertical-align: top;
  border-bottom: 1px solid var(--line);
}

.review-table thead th {
  background: #f5f7fb;
  color: #4a5c72;
  font-size: 12.5px;
  font-weight: 650;
  letter-spacing: 0.02em;
  white-space: nowrap;
}

.review-table tbody tr:last-child th,
.review-table tbody tr:last-child td {
  border-bottom: 0;
}

.review-table tbody tr:hover td,
.review-table tbody tr:hover th {
  background: #fafbff;
}

.review-table th:first-child,
.review-table td:first-child {
  width: 118px;
}

.review-table td:nth-child(2) {
  color: var(--ink);
}

.review-table td:nth-child(3) {
  color: var(--muted-2);
}

.code-cell {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 5px;
  font-weight: 600;
}

.code-cell .tag {
  font-variant-numeric: tabular-nums;
}

/* 产品约束 */
.constraints-section {
  padding-top: 64px;
  border-top: 1px solid var(--line);
}

.constraint-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.constraint {
  display: flex;
  gap: 14px;
  padding: 18px 20px;
  border-radius: var(--radius);
  box-shadow: none;
}

.constraint-no {
  flex: none;
  width: 30px;
  height: 30px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 9px;
  background: var(--tint);
  color: #493eb5;
  font-size: 12px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}

.constraint h3 {
  margin-bottom: 5px;
  font-size: 15px;
}

.constraint p {
  color: var(--muted-2);
  font-size: 13.5px;
  line-height: 1.75;
}

/* 继续浏览 */
.next-section {
  padding-top: 64px;
  border-top: 1px solid var(--line);
}

.next-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.next-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 18px 20px;
  border-radius: var(--radius);
  box-shadow: none;
  transition: border-color 0.16s ease, transform 0.16s ease, box-shadow 0.16s ease;
}

.next-card:hover {
  border-color: #b3aef0;
  box-shadow: 0 10px 26px rgba(20, 36, 56, 0.09);
  transform: translateY(-2px);
}

.next-card strong {
  font-size: 16px;
  font-weight: 650;
}

.next-card span {
  color: var(--muted-2);
  font-size: 13px;
  line-height: 1.65;
}

.next-card em {
  margin-top: auto;
  padding-top: 6px;
  color: var(--accent);
  font-size: 13px;
  font-style: normal;
  font-weight: 620;
}

@media (max-width: 1080px) {
  .next-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 880px) {
  .feature-grid,
  .constraint-grid {
    grid-template-columns: 1fr;
  }

  .section-head,
  .review-head {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
}

@media (max-width: 560px) {
  .features-page {
    padding-bottom: 64px;
  }

  .section {
    margin-top: 48px;
  }

  .next-grid {
    grid-template-columns: 1fr;
  }

  .review-table th,
  .review-table td {
    padding: 12px 14px;
  }

  .constraint {
    padding: 15px 16px;
  }
}
</style>
