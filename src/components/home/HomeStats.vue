<script setup>
import { GALLERY } from '../../services/contentApi.js'
import graphs from '../../data/graphs.js'
import featureList from '../../data/features.js'

const routeCount = 4
const chapterCount = 10
const stats = [
  { value: String(graphs.kinds.length), unit: '类', label: '课程图谱', note: '来自 examples/graphs 十类图谱关系说明' },
  { value: String(chapterCount), unit: '章', label: '全流程演示', note: '《微电影编导》90 分钟，10 章 14 分钟拟拍路线' },
  { value: String(GALLERY.length), unit: '张', label: '界面图', note: '70 张 043 多端设计图 + 8 张新增交互状态' },
  { value: String(routeCount), unit: '条', label: '试用路线', note: '教师 / 学生跟课 / 完全自学 / 课程共建' },
  { value: String(featureList.length), unit: '项', label: '功能对照', note: 'F01–F10，评审图与本地演示分开记录' },
]
</script>

<template>
  <section class="stats-band" aria-label="项目数字与看点">
    <div class="shell">
      <ul class="stats">
        <li v-for="s in stats" :key="s.label" class="stat">
          <div class="stat-num">
            <b>{{ s.value }}</b><span>{{ s.unit }}</span>
          </div>
          <div class="stat-label">{{ s.label }}</div>
          <small>{{ s.note }}</small>
        </li>
      </ul>
      <p class="caliber">
        <span class="tag ink">口径</span>
        数字均取自上游公开设计资料：043 多端评审稿、demo-v2 功能界面演示（待评审）与十类图谱关系说明；图册中的课堂联动为同页模拟，不代表真实服务已接通。
      </p>
    </div>
  </section>
</template>

<style scoped>
.stats-band {
  background: var(--paper);
  border-bottom: 1px solid var(--line);
  padding: 26px 0 18px;
}

.stats {
  list-style: none;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
}

.stat {
  padding: 14px 18px;
  border-radius: 16px;
  background: linear-gradient(180deg, #f7f8fd 0%, #f1f4f9 100%);
  border: 1px solid var(--line);
}

.stat-num {
  display: flex;
  align-items: baseline;
  gap: 3px;
  color: var(--accent);
}

.stat-num b {
  font-size: 34px;
  line-height: 1.1;
  font-weight: 760;
  letter-spacing: -0.03em;
}

.stat-num span {
  font-size: 13px;
  font-weight: 650;
  color: #6458d0;
}

.stat-label {
  margin-top: 4px;
  font-size: 14.5px;
  font-weight: 640;
  color: var(--ink);
}

.stat small {
  display: block;
  margin-top: 3px;
  font-size: 12px;
  line-height: 1.55;
  color: var(--muted);
}

.caliber {
  display: flex;
  align-items: baseline;
  gap: 9px;
  flex-wrap: wrap;
  margin-top: 16px;
  font-size: 12.5px;
  line-height: 1.65;
  color: var(--muted);
}

.caliber .tag {
  flex-shrink: 0;
}

@media (max-width: 1000px) {
  .stats {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 620px) {
  .stats {
    grid-template-columns: repeat(2, 1fr);
  }
  .stat-num b {
    font-size: 28px;
  }
}
</style>
