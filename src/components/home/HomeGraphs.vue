<script setup>
import graphs from '../../data/graphs.js'

// 按「工作链 / 专业链 / 知识 / 课程 / 实施」分值展示，顺序与 graphs.kinds 一致
const groups = [
  { name: '工作链', cls: 'work' },
  { name: '专业链', cls: 'major' },
  { name: '知识', cls: 'know' },
  { name: '课程', cls: 'course' },
  { name: '实施', cls: 'impl' },
]

function kindsOf(group) {
  return graphs.kinds.filter((k) => k.group === group)
}
</script>

<template>
  <section class="home-section graphs-sec" aria-labelledby="home-graphs-title">
    <div class="shell">
      <header class="section-head">
        <div>
          <span class="eyebrow">十类图谱 · 选自 examples/graphs</span>
          <h2 id="home-graphs-title">十类图谱，把课程依据连成一条链</h2>
          <p>{{ graphs.intro }}</p>
        </div>
        <router-link to="/graphs" class="btn soft more-btn">查看图谱与关系清单 →</router-link>
      </header>

      <div class="graph-board">
        <div class="chains" aria-label="三条链路">
          <div v-for="c in graphs.chains" :key="c.title" class="chain">
            <b>{{ c.title }}</b>
            <span>{{ c.body }}</span>
          </div>
        </div>

        <div class="kinds">
          <div v-for="g in groups" :key="g.name" class="kind-group" :class="g.cls">
            <div class="kg-head">
              <span class="kg-dot" aria-hidden="true"></span>
              <span class="kg-name">{{ g.name }}</span>
              <small>{{ kindsOf(g.name).length }} 类</small>
            </div>
            <ul>
              <li v-for="k in kindsOf(g.name)" :key="k.id">
                <router-link to="/graphs" class="kind-item">
                  <b>{{ k.name }}</b>
                  <span>{{ k.role }}</span>
                </router-link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <p class="graph-foot">
        <span class="tag ink">口径</span>
        十类图谱取自《课程能力图谱修订版 · 传播与策划专业》。状态中的「沿用 / 细化 / 建议」描述设计依据，不表示系统已经上线；图谱的浏览与正式的跨课程读写和权限系统分开验收。
        <router-link to="/graphs">沿箭头读关系 →</router-link>
      </p>
    </div>
  </section>
</template>

<style scoped>
.home-section {
  padding: 54px 0 8px;
}

.graphs-sec {
  margin-top: 40px;
  padding: 46px 0 40px;
  background:
    radial-gradient(700px 300px at 92% 0%, rgba(95, 85, 239, 0.07), transparent 70%),
    var(--bg-2);
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 22px;
}

.eyebrow {
  display: inline-block;
  color: var(--accent);
  font-size: 12.5px;
  font-weight: 680;
  letter-spacing: 0.02em;
  margin-bottom: 6px;
}

.section-head h2 {
  margin-bottom: 8px;
}

.section-head p {
  color: #465a70;
  font-size: 14.5px;
  line-height: 1.7;
  max-width: 720px;
}

.more-btn {
  flex-shrink: 0;
}

.graph-board {
  display: grid;
  gap: 16px;
}

.chains {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.chain {
  padding: 13px 16px;
  border-radius: 14px;
  background: #fff;
  border: 1px solid var(--line);
}

.chain b {
  display: inline-block;
  font-size: 12px;
  font-weight: 680;
  color: #4e42c3;
  background: var(--tint);
  border-radius: 6px;
  padding: 2px 8px;
  margin-bottom: 6px;
}

.chain span {
  display: block;
  font-size: 13px;
  line-height: 1.65;
  color: #3c5268;
}

.kinds {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
}

.kind-group {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 14px 12px;
  position: relative;
  overflow: hidden;
}

.kind-group::before {
  content: '';
  position: absolute;
  inset: 0 0 auto 0;
  height: 3px;
  background: var(--gc, var(--accent));
}

.kg-head {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 2px 4px 9px;
  border-bottom: 1px dashed var(--line);
  margin-bottom: 8px;
}

.kg-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--gc, var(--accent));
}

.kg-name {
  font-size: 14px;
  font-weight: 680;
}

.kg-head small {
  margin-left: auto;
  font-size: 11.5px;
  color: var(--muted);
}

.kind-group ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.kind-item {
  display: block;
  padding: 8px 9px;
  border-radius: 10px;
  background: #f5f7fb;
  transition: background 0.14s, box-shadow 0.14s;
}

.kind-item:hover {
  background: var(--gc-soft, #ecebff);
  box-shadow: inset 0 0 0 1px var(--gc-line, #c9c6f5);
}

.kind-item b {
  display: block;
  font-size: 13.5px;
  font-weight: 650;
  color: #1c2e48;
  margin-bottom: 2px;
}

.kind-item span {
  display: block;
  font-size: 12px;
  line-height: 1.6;
  color: #57697e;
}

.kind-group.work {
  --gc: #5f55ef;
  --gc-soft: #ecebff;
  --gc-line: #c9c6f5;
}

.kind-group.major {
  --gc: #3b7fc4;
  --gc-soft: #e3eefb;
  --gc-line: #bcd6f0;
}

.kind-group.know {
  --gc: #2c9a76;
  --gc-soft: #def5e9;
  --gc-line: #a9e3cb;
}

.kind-group.course {
  --gc: #8b5cd6;
  --gc-soft: #f0e9fc;
  --gc-line: #d6c2f3;
}

.kind-group.impl {
  --gc: #d9972e;
  --gc-soft: #fff2da;
  --gc-line: #f0d59c;
}

.graph-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 8px;
  margin-top: 16px;
  font-size: 12.5px;
  line-height: 1.65;
  color: var(--muted);
}

.graph-foot a {
  color: var(--accent);
  font-weight: 620;
  white-space: nowrap;
}

.graph-foot a:hover {
  text-decoration: underline;
}

@media (max-width: 1100px) {
  .kinds {
    grid-template-columns: repeat(3, 1fr);
  }
  .chains {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 700px) {
  .section-head {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  .kinds {
    grid-template-columns: repeat(2, 1fr);
  }
  .graphs-sec {
    padding: 34px 0 30px;
    margin-top: 30px;
  }
}

@media (max-width: 480px) {
  .kinds {
    grid-template-columns: 1fr;
  }
}
</style>
