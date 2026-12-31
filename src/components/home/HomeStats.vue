<script setup>
import { GALLERY } from '../../services/contentApi.js'
import graphs from '../../data/graphs.js'
import featureList from '../../data/features.js'
const stats = [
  { value: String(graphs.kinds.length), unit: '类', label: '课程图谱', note: '连接岗位、课程与学习证据' },
  { value: '10', unit: '章', label: '全流程演示', note: '从建课到知识共建' },
  { value: String(GALLERY.length), unit: '张', label: '真实产品界面', note: '多端场景完整呈现' },
  { value: '4', unit: '条', label: '学习体验路线', note: '教师、跟课、自学与共建' },
  { value: String(featureList.length), unit: '项', label: '核心功能对照', note: '每项功能都有据可查' },
]
</script>
<template>
  <section class="stats-band" aria-label="项目数字与看点"><div class="shell"><ul class="stats"><li v-for="s in stats" :key="s.label"><div class="stat-num"><b>{{ s.value }}</b><span>{{ s.unit }}</span></div><div class="stat-label">{{ s.label }}</div><small>{{ s.note }}</small></li></ul><p class="caliber">开放设计资料 · 纯前端交互 · 所有内容均可自由探索</p></div></section>
</template>
<style scoped>
.stats-band { padding: 0 0 68px; background: #fff; border-bottom: 1px solid var(--line); }
.stats { list-style: none; padding: 30px 0 0; display: grid; grid-template-columns: repeat(5,1fr); border-top: 1px solid var(--line); }
.stats li { text-align: center; padding: 0 16px; }.stats li + li { border-left: 1px solid var(--line); }
.stat-num { display: flex; justify-content: center; align-items: baseline; gap: 4px; color: var(--ink); }.stat-num b { font-size: 36px; line-height: 1.2; font-weight: 680; letter-spacing: -.05em; }.stat-num span { color: var(--accent); font-size: 12px; font-weight: 650; }
.stat-label { margin-top: 7px; font-size: 13px; font-weight: 650; }.stats small { display: block; margin-top: 3px; color: var(--muted); font-size: 10.5px; }
.caliber { margin-top: 30px; text-align: center; color: var(--muted); font-size: 10px; letter-spacing: .07em; }
@media (max-width: 900px) { .stats { grid-template-columns: repeat(3,1fr); gap: 28px 0; }.stats li:nth-child(4) { border-left: 0; }.stats small { font-size: 10px; } }
@media (max-width: 560px) { .stats-band { padding-bottom: 44px; }.stats { grid-template-columns: repeat(2,1fr); gap: 24px 0; padding-top: 26px; }.stats li { padding: 0 8px; }.stats li:nth-child(3),.stats li:nth-child(5) { border-left: 0; }.stats li:last-child { grid-column: 1 / -1; border: 0; }.stat-num b { font-size: 32px; }.caliber { margin-top: 24px; font-size: 9px; } }
</style>
