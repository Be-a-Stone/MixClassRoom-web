<script setup>
defineProps({
  courses: { type: Array, required: true },
})
</script>

<template>
  <div class="course-box card">
    <div class="table-wrap">
      <table class="course-table">
        <caption class="sr-only">传播与策划专业的课程分工示例</caption>
        <thead>
          <tr>
            <th scope="col" class="col-name">课程</th>
            <th scope="col" class="col-level">培养层次</th>
            <th scope="col">课程目标</th>
            <th scope="col">学习任务</th>
            <th scope="col">评价证据</th>
            <th scope="col">达成判据</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(c, i) in courses" :key="c.name">
            <td class="col-name">
              <span class="row-no" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
              <strong>{{ c.name }}</strong>
            </td>
            <td class="col-level"><span class="tag mint">{{ c.level }}</span></td>
            <td>{{ c.goal }}</td>
            <td>{{ c.task }}</td>
            <td>{{ c.evidence }}</td>
            <td>{{ c.criteria }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <ul class="course-cards">
      <li v-for="(c, i) in courses" :key="c.name" class="course-card">
        <div class="cc-head">
          <span class="row-no" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
          <strong>{{ c.name }}</strong>
          <span class="tag mint cc-level">{{ c.level }}</span>
        </div>
        <dl>
          <div class="kv"><dt>课程目标</dt><dd>{{ c.goal }}</dd></div>
          <div class="kv"><dt>学习任务</dt><dd>{{ c.task }}</dd></div>
          <div class="kv"><dt>评价证据</dt><dd>{{ c.evidence }}</dd></div>
          <div class="kv"><dt>达成判据</dt><dd>{{ c.criteria }}</dd></div>
        </dl>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.course-box {
  padding: 8px;
}

.table-wrap {
  overflow-x: auto;
  border-radius: 14px;
  scrollbar-width: thin;
}

.course-table {
  width: 100%;
  min-width: 960px;
  border-collapse: collapse;
  text-align: left;
  font-size: 13.5px;
}

.course-table thead th {
  padding: 12px 14px;
  background: #f1f4f9;
  color: #3e5268;
  font-size: 12.5px;
  font-weight: 660;
  letter-spacing: 0.02em;
  white-space: nowrap;
}

.course-table thead th:first-child {
  border-radius: 12px 0 0 12px;
}

.course-table thead th:last-child {
  border-radius: 0 12px 12px 0;
}

.course-table tbody td {
  padding: 14px;
  border-bottom: 1px solid #edf0f6;
  vertical-align: top;
  line-height: 1.7;
  color: #3d5269;
}

.course-table tbody tr:last-child td {
  border-bottom: 0;
}

.course-table tbody tr:hover td {
  background: #fafbff;
}

.col-name {
  width: 132px;
  white-space: nowrap;
}

.col-name strong {
  font-weight: 650;
  color: #223650;
}

.col-name .row-no {
  display: inline-grid;
  place-items: center;
  width: 24px;
  height: 24px;
  margin-right: 7px;
  border-radius: 7px;
  background: #eef0f7;
  color: #4d5e78;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  font-weight: 700;
  vertical-align: 1px;
}

.col-level {
  width: 104px;
  white-space: nowrap;
}

/* 移动端卡片 */
.course-cards {
  display: none;
  list-style: none;
  margin: 0;
  padding: 0;
  flex-direction: column;
  gap: 10px;
}

.course-card {
  padding: 14px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: #fff;
}

.cc-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding-bottom: 10px;
  margin-bottom: 6px;
  border-bottom: 1px dashed #e2e7f0;
}

.cc-head .row-no {
  display: inline-grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 7px;
  background: #eef0f7;
  color: #4d5e78;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  font-weight: 700;
}

.cc-head strong {
  font-size: 15px;
  font-weight: 660;
  color: #223650;
}

.cc-level {
  margin-left: auto;
}

.course-card dl {
  margin: 0;
}

.course-card .kv {
  align-items: flex-start;
  gap: 12px;
  padding: 7px 0;
  font-size: 13.5px;
  line-height: 1.7;
  border-bottom: 1px solid #f1f3f8;
}

.course-card .kv:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}

.course-card .kv dt {
  flex: 0 0 64px;
  color: #65758a;
  font-weight: 560;
}

.course-card .kv dd {
  margin: 0;
  flex: 1;
  min-width: 0;
  color: #2f4259;
  text-align: left;
}

@media (max-width: 760px) {
  .course-box {
    padding: 0;
    background: transparent;
    border: 0;
    box-shadow: none;
  }
  .table-wrap {
    display: none;
  }
  .course-cards {
    display: flex;
  }
}
</style>
