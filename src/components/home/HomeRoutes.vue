<script setup>
// 四条路线，整理自上游 docs/product/demo-v2/README.md「先看四条路线」
const routes = [
  {
    key: 'teacher',
    no: '01',
    role: '教师',
    tone: 'violet',
    entry: '新建课程 → 导入自己的教材和片段 → 形成课程标准、大纲和本体课 → 开班 → 看学情 → 备课发布 → 手机控屏、指导 → 批改 → 复盘',
    gains: '本班实施课、课次快照、学生作品证据、下一课修改建议',
    to: '/demo?chapter=1',
    cta: '从第 1 章建课开始',
    icon: '师',
  },
  {
    key: 'student',
    no: '02',
    role: '学生跟课',
    tone: 'mint',
    entry: '选课申请或教师名单导入 → 完成课前问卷、诊断和预习 → 课堂跟随、组队实践 → 口述后测 → 独立作业和返修',
    gains: '课程目标下的个人学习记录、作品版本和自己的知识笔记',
    to: '/demo?chapter=3',
    cta: '看第 3 章加入班级',
    icon: '课',
  },
  {
    key: 'self',
    no: '03',
    role: '完全自学',
    tone: 'amber',
    entry: '无需班级 → 自定三人访谈任务 → 导入自己的材料 → 确认学习路线 → 练习、反馈、换场景检验 → 建个人库',
    gains: '可继续扩展的个人知识库、作品集与小课框架。分享范围由本人选择',
    to: '/demo?chapter=9',
    cta: '看第 9 章完全自学',
    icon: '学',
  },
  {
    key: 'cocreate',
    no: '04',
    role: '课程共建',
    tone: 'blue',
    entry: '课程开放投稿 → 学生选择一个快照及用途 → 教师审核 → 系统整理挂接 → 入库记贡献 → 教师另行选用发布',
    gains: '可追溯的授课案例，投稿人收到采纳、署名和实际使用反馈',
    to: '/demo?chapter=10',
    cta: '看第 10 章知识共建',
    icon: '共',
  },
]
</script>

<template>
  <section class="home-section" aria-labelledby="home-routes-title">
    <div class="shell">
      <header class="section-head">
        <div>
          <span class="eyebrow">四条路线 · FOUR WAYS TO LEARN</span>
          <h2 id="home-routes-title">每一种角色，都有自己的学习路径</h2>
          <p>同一部《微电影编导》里的王老师和李晨，可以先从任意一条路线进入。每条路线都写清楚入口与动作，以及最后能拿到什么。</p>
        </div>
        <router-link to="/demo" class="btn soft more-btn">按 10 章走完全流程 →</router-link>
      </header>

      <div class="route-grid">
        <article v-for="r in routes" :key="r.key" class="card route-card" :class="r.tone">
          <div class="route-top">
            <span class="route-icon" aria-hidden="true">{{ r.icon }}</span>
            <div>
              <small class="route-no">{{ r.no }}</small>
              <h3>{{ r.role }}</h3>
            </div>
          </div>
          <div class="route-block">
            <b>入口与动作</b>
            <p>{{ r.entry }}</p>
          </div>
          <div class="route-block gain">
            <b>最后拿到什么</b>
            <p>{{ r.gains }}</p>
          </div>
          <router-link :to="r.to" class="route-link">{{ r.cta }} →</router-link>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.home-section {
  padding: 92px 0;
}

.section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 36px;
  margin-bottom: 42px;
}

.eyebrow {
  display: inline-block;
  color: var(--accent);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  margin-bottom: 12px;
  text-transform: uppercase;
}

.section-head h2 {
  margin-bottom: 14px;
  text-wrap: balance;
}

.section-head p {
  color: var(--muted-2);
  font-size: 15px;
  line-height: 1.85;
  max-width: 640px;
}

.more-btn {
  flex-shrink: 0;
}

.route-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.route-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 26px 24px 22px;
  position: relative;
  overflow: hidden;
  transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
}

.route-card::before {
  content: '';
  position: absolute;
  inset: 0 0 auto 0;
  height: 3px;
  background: var(--rc, var(--accent));
  opacity: .65;
}

.route-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow);
  border-color: #d2ccef;
}

.route-card.violet {
  --rc: #5f55ef;
  --rbg: #ecebff;
  --rink: #4638bf;
}

.route-card.mint {
  --rc: #2c9a76;
  --rbg: #def5e9;
  --rink: #075f43;
}

.route-card.amber {
  --rc: #d9972e;
  --rbg: #fff2da;
  --rink: #774813;
}

.route-card.blue {
  --rc: #3b7fc4;
  --rbg: #e3eefb;
  --rink: #1d5387;
}

.route-top {
  display: flex;
  align-items: center;
  gap: 12px;
}

.route-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 13px;
  background: var(--rbg);
  color: var(--rink);
  font-size: 18px;
  font-weight: 650;
  flex-shrink: 0;
}

.route-no {
  display: block;
  font-size: 11.5px;
  font-weight: 650;
  color: var(--rc);
  letter-spacing: 0.04em;
  line-height: 1.2;
}

.route-top h3 {
  font-size: 18px;
  margin-top: 1px;
}

.route-block {
  padding: 10px 12px;
  border-radius: 11px;
  background: #f6f8fb;
}

.route-block b {
  display: block;
  font-size: 12px;
  font-weight: 680;
  color: #5d6d82;
  margin-bottom: 4px;
  letter-spacing: 0.02em;
}

.route-block p {
  font-size: 13.2px;
  line-height: 1.68;
  color: #334a60;
}

.route-block.gain {
  background: var(--rbg);
}

.route-block.gain b {
  color: var(--rink);
}

.route-block.gain p {
  color: #24384c;
}

.route-link {
  margin-top: auto;
  font-size: 13.5px;
  font-weight: 630;
  color: var(--accent);
  padding-top: 2px;
}

.route-link:hover {
  color: var(--accent-deep);
  text-decoration: underline;
  text-underline-offset: 3px;
}

@media (max-width: 1100px) {
  .route-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 700px) {
  .home-section {
    padding: 64px 0;
  }
  .section-head {
    flex-direction: column;
    align-items: flex-start;
    gap: 18px;
    margin-bottom: 28px;
  }
  .route-grid {
    grid-template-columns: 1fr;
  }
}
</style>
