<script setup>
// 对应上游 README「本机体验」表格，在本宣传端落为可直接访问的页面
const demos = [
  {
    to: '/demo',
    icon: '演',
    tone: 'violet',
    title: '功能演示',
    sub: '10 章 · 14 分钟路线',
    desc: '从建课、选课和课前任务到完全自学、个人建库与投稿。按角色对照每章教师、学生、AI 与结果。',
    action: '进入功能演示 →',
  },
  {
    to: '/gallery',
    icon: '图',
    tone: 'blue',
    title: '界面图册',
    sub: '78 张 · 按章节筛选',
    desc: '70 张多端设计图与 8 张新增交互状态，可按章节和角色查找，点击放大、左右键切图。',
    action: '打开界面图册 →',
  },
  {
    to: '/classroom',
    icon: '控',
    tone: 'mint',
    title: '课堂控屏',
    sub: '教师手机 + 公开大屏',
    desc: '先点 07 再点 02，切到学情时大屏保持原样。对照 16:9 回看与公开画面，体验模拟断线恢复。',
    action: '体验课堂控屏 →',
  },
  {
    to: '/graphs',
    icon: '谱',
    tone: 'amber',
    title: '课程图谱',
    sub: '10 类图谱 · 49 条关系',
    desc: '从岗位与能力追溯课程依据。行业、岗位、专业、能力、知识、课程能力、技能、素质、思政、问题十类关系。',
    action: '查看课程图谱 →',
  },
]
</script>

<template>
  <section class="home-section demo-sec" aria-labelledby="home-demos-title">
    <div class="shell">
      <header class="section-head">
        <div>
          <span class="eyebrow">本机可体验的演示 · 对应上游「本机体验」</span>
          <h2 id="home-demos-title">这个宣传端里就能点开看</h2>
          <p>
            上游仓库用 <code>python3 tools/preview.py</code> 启动本机导航页；本宣传端把这些入口落到可访问的页面。所有页面均为纯前端静态交互演示，使用虚构身份和预设数据。
          </p>
        </div>
      </header>

      <div class="demo-grid">
        <router-link v-for="d in demos" :key="d.to" :to="d.to" class="demo-card" :class="d.tone">
          <div class="demo-top">
            <span class="demo-icon" aria-hidden="true">{{ d.icon }}</span>
            <small>{{ d.sub }}</small>
          </div>
          <h3>{{ d.title }}</h3>
          <p>{{ d.desc }}</p>
          <span class="demo-action">{{ d.action }}</span>
        </router-link>
      </div>
    </div>
  </section>
</template>

<style scoped>
.home-section {
  padding: 0 0 92px;
}

.section-head {
  margin-bottom: 36px;
}

.eyebrow {
  display: inline-block;
  color: var(--accent);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  margin-bottom: 12px;
}

.section-head h2 {
  margin-bottom: 14px;
  text-wrap: balance;
}

.section-head p {
  color: var(--muted-2);
  font-size: 15px;
  line-height: 1.85;
  max-width: 760px;
}

.section-head code {
  padding: 1px 6px;
  border-radius: 5px;
  background: #eceff6;
  font-size: 12.5px;
  color: #3d4f66;
}

.demo-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
}

.demo-card {
  display: flex;
  flex-direction: column;
  padding: 20px 20px 18px;
  border-radius: 18px;
  background: var(--paper);
  border: 1px solid var(--line);
  transition: transform 0.16s ease, box-shadow 0.16s ease, border-color 0.16s ease;
}

.demo-card:hover {
  transform: translateY(-3px);
  border-color: #8177e9;
  box-shadow: 0 14px 34px rgba(20, 36, 56, 0.1);
}

.demo-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 14px;
}

.demo-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 13px;
  font-size: 18px;
  font-weight: 720;
  background: var(--dbg, #ecebff);
  color: var(--dink, #4638bf);
}

.demo-top small {
  font-size: 12px;
  color: var(--muted);
  text-align: right;
  line-height: 1.4;
}

.demo-card h3 {
  font-size: 19px;
  margin-bottom: 6px;
}

.demo-card p {
  font-size: 13.4px;
  line-height: 1.7;
  color: #4a6076;
  flex: 1;
}

.demo-action {
  margin-top: 14px;
  font-size: 13.5px;
  font-weight: 640;
  color: var(--dink, var(--accent));
}

.demo-card.violet {
  --dbg: #ecebff;
  --dink: #4638bf;
}

.demo-card.blue {
  --dbg: #e3eefb;
  --dink: #1d5387;
}

.demo-card.mint {
  --dbg: #def5e9;
  --dink: #075f43;
}

.demo-card.amber {
  --dbg: #fff2da;
  --dink: #774813;
}

@media (max-width: 1000px) {
  .demo-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .home-section {
    padding-bottom: 64px;
  }
  .demo-grid {
    grid-template-columns: 1fr;
  }
}
</style>
