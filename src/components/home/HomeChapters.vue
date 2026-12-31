<script setup>
import { CHAPTERS } from '../../services/contentApi.js'

const chapters = CHAPTERS.map((c, i) => ({
  n: i + 1,
  name: c.name,
  time: c.time,
  title: c.title,
  lede: c.lede,
  refs: c.refs,
}))
</script>

<template>
  <section class="home-section" aria-labelledby="home-chapters-title">
    <div class="shell">
      <header class="section-head">
        <div>
          <span class="eyebrow">十章教学流程 · 选自 demo-v2 拟拍时间表</span>
          <h2 id="home-chapters-title">从建课到知识共建，10 章走完一堂 90 分钟的课</h2>
          <p>
            以《微电影编导》2401 班为线索：王老师有一段自己拍的书店对话，李晨发现人物突然换边，几次摆机后能解释并修正这个错误。故事结束时，下一班的学生正在看李晨同意分享的错例。
          </p>
        </div>
        <router-link to="/demo" class="btn soft more-btn">打开 10 章交互演示 →</router-link>
      </header>

      <ol class="timeline" aria-label="十章教学流程">
        <li v-for="c in chapters" :key="c.n" class="tl-item">
          <router-link :to="`/demo?chapter=${c.n}`" class="tl-link">
            <span class="tl-dot" aria-hidden="true">{{ String(c.n).padStart(2, '0') }}</span>
            <span class="tl-body">
              <span class="tl-meta">
                <b class="tl-name">{{ c.name }}</b>
                <span class="tl-time">{{ c.time }}</span>
              </span>
              <strong class="tl-title">{{ c.title }}</strong>
              <span class="tl-lede">{{ c.lede }}</span>
              <span class="tl-refs">{{ c.refs }}</span>
            </span>
            <span class="tl-go" aria-hidden="true">试走本章 ↗</span>
          </router-link>
        </li>
      </ol>

      <p class="tl-foot">
        <span class="tag ink">口径</span>
        以上为 demo-v2 评审方案（待评审）的 10 章拟拍路线，总时长 14 分钟；时间码为片中时间，不是课堂用时。页面使用虚构身份和预设数据。
      </p>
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
  max-width: 720px;
}

.more-btn {
  flex-shrink: 0;
}

.timeline {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px 18px;
  position: relative;
}

.tl-item {
  position: relative;
}

.tl-link {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  height: 100%;
  padding: 22px;
  border-radius: 16px;
  background: var(--paper);
  border: 1px solid var(--line);
  transition: border-color 0.18s, box-shadow 0.18s, transform 0.18s;
  position: relative;
}

.tl-link:hover {
  border-color: #b3aef0;
  box-shadow: 0 10px 26px rgba(20, 36, 56, 0.09);
  transform: translateY(-2px);
}

.tl-dot {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: var(--tint);
  color: var(--accent);
  font-size: 13px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
  margin-top: 1px;
}

.tl-body {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
  padding-right: 60px;
}

.tl-meta {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 9px;
}

.tl-name {
  font-size: 13px;
  font-weight: 680;
  color: #4e42c3;
}

.tl-time {
  font-size: 11.5px;
  color: var(--muted);
  font-variant-numeric: tabular-nums;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

.tl-title {
  font-size: 15px;
  font-weight: 650;
  line-height: 1.5;
  color: var(--ink);
}

.tl-lede {
  font-size: 12.8px;
  line-height: 1.65;
  color: #56697e;
}

.tl-refs {
  margin-top: 2px;
  font-size: 11.5px;
  color: #7a8ba0;
  line-height: 1.5;
}

.tl-go {
  position: absolute;
  top: 14px;
  right: 13px;
  font-size: 12px;
  font-weight: 620;
  color: #a3a0d6;
  white-space: nowrap;
}

.tl-link:hover .tl-go {
  color: var(--accent);
}

.tl-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 8px;
  margin-top: 16px;
  font-size: 12.5px;
  line-height: 1.65;
  color: var(--muted);
}

@media (max-width: 900px) {
  .timeline {
    grid-template-columns: 1fr;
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
  .tl-body {
    padding-right: 0;
  }
  .tl-go {
    position: static;
    align-self: flex-end;
    margin-left: auto;
    display: none;
  }
  .tl-link {
    gap: 10px;
  }
}
</style>
