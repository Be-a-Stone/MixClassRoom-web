<script setup>
import FigureZoom from './FigureZoom.vue'
</script>

<template>
  <div class="teach">
    <div class="teach-fig">
      <FigureZoom
        src="./assets/graphs/fig2.png"
        alt="图2 《微电影编导》从工作任务到学习评价"
        fig-no="图 2"
        caption="《微电影编导》从工作任务到学习评价"
      />
    </div>

    <aside class="teach-side">
      <p class="teach-kicker">案例 · 《微电影编导》</p>
      <h3>为什么进门看起来像折返？</h3>
      <p>
        学生把“走进书屋”剪得像折返。教师先看机位图和两版样片，再听学生解释运动方向。
      </p>
      <p>
        若机位正确而某段素材被镜像，应调整素材处理。
      </p>
      <p>
        若学生无法判断拍摄侧，再安排轴线辨析和机位复核。
      </p>
      <p class="teach-note">
        对应图 2：课程目标分项核查、综合判定；问题图谱承担组织探究、诊断困难与安排复核，评价发现困难后更换情境复核。
      </p>
    </aside>
  </div>
</template>

<style scoped>
.teach {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(280px, 0.7fr);
  gap: 24px;
  align-items: start;
}

.teach-side {
  padding: 24px 24px 22px;
  background: #fff;
  border: 1px solid var(--line);
  border-top: 4px solid #8c416d;
  border-radius: 20px;
  box-shadow: var(--shadow);
}

.teach-kicker {
  margin: 0 0 8px;
  color: #8c416d;
  font-size: 12.5px;
  font-weight: 650;
  letter-spacing: 0.03em;
}

.teach-side h3 {
  margin: 0 0 14px;
  font-size: 19px;
  font-weight: 680;
  line-height: 1.45;
  color: var(--ink);
}

.teach-side p {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.85;
  color: #42556c;
}

.teach-side p + p {
  margin-top: 10px;
}

.teach-side .teach-note {
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px dashed #d9e0eb;
  font-size: 13px;
  line-height: 1.75;
  color: #65758a;
}

@media (max-width: 1000px) {
  .teach {
    grid-template-columns: minmax(0, 1fr);
  }
  .teach-fig {
    max-width: 820px;
  }
}

@media (max-width: 560px) {
  .teach-side {
    padding: 20px 18px 18px;
  }
}
</style>
