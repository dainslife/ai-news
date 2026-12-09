---
layout: page
description: "매일 아침 자동 수집·요약되는 하루 AI 뉴스 — 모델 릴리즈 · 가격 변동 · 코딩 에이전트 생태계."
lang: ko
permalink: /
---

{% include post-list.html filter="not-slop" %}

{% assign rank_html = site.data.rankings.table | markdownify %}
{% assign rank_rows = rank_html | split: "<tr>" | size | minus: 2 %}
{% if rank_rows > 0 %}
<div class="divider" id="rankings" role="presentation">RANKINGS</div>
<div class="rank-grid">
  <div class="rank-table">{{ rank_html }}</div>
  <aside class="rank-meta" aria-label="랭킹 데이터 기준">
    <p class="rank-k">데이터</p>
    <ul>
      <li><b class="num">{{ rank_rows }}</b><span>개 모델</span></li>
      <li><b>06:45</b><span>KST 자동 갱신</span></li>
      <li><b>↓</b><span>점수 내림 · 점수당 가격 오름</span></li>
      <li><b>±20%</b><span>OpenRouter 가격 교차검증</span></li>
    </ul>
  </aside>
</div>
{% endif %}
