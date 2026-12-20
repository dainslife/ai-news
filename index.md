---
layout: page
description: "매일 아침 자동 수집·요약되는 하루 AI 뉴스 — 모델 릴리즈 · 가격 변동 · 코딩 에이전트 생태계."
lang: ko
permalink: /
---

{% include post-list.html filter="not-slop" limit=6 %}

<p class="list-more"><a href="{{ '/archive/' | relative_url }}">아카이브 전체 →</a> <span aria-hidden="true">·</span> <a href="{{ '/tags/' | relative_url }}">태그로 보기 →</a></p>

{% include make-module.html %}

{% assign rank_html = site.data.rankings.table | markdownify %}
{% assign rank_rows = rank_html | split: "<tr>" | size | minus: 2 %}
{% if rank_rows > 0 %}
<h2 class="divider" id="rankings">RANKINGS</h2>
<div class="rank-grid" role="region" aria-labelledby="rankings" tabindex="0">
  <div class="rank-table">{{ rank_html }}</div>
  <aside class="rank-meta" aria-label="랭킹 데이터 기준">
    <p class="rank-k">데이터</p>
    <ul>
      <li><b class="num">{{ rank_rows }}</b><span>개 모델</span></li>
      <li><b>{{ site.data.rankings.updated | slice: 5, 5 }}</b><span>기준일 · 06:45 갱신</span></li>
      <li><b>↓</b><span>점수 내림 · 점수당 가격 오름</span></li>
      <li><b>±20%</b><span>OpenRouter 가격 교차검증</span></li>
    </ul>
  </aside>
</div>
{% endif %}
