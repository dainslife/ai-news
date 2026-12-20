---
layout: page
wide: true
description: "매일 아침 자동 수집·요약되는 하루 AI 뉴스 — 모델 릴리즈 · 가격 변동 · 코딩 에이전트 생태계."
lang: ko
permalink: /
---

<div class="home-grid">
  <div class="home-main">
    {% include post-list.html filter="not-slop" limit=6 %}

    <p class="list-more"><a href="{{ '/archive/' | relative_url }}">아카이브 전체 →</a> <span aria-hidden="true">·</span> <a href="{{ '/tags/' | relative_url }}">태그로 보기 →</a></p>

    {% include make-module.html %}
  </div>

  {% assign rank_html = site.data.rankings.table | markdownify %}
  {% assign rank_html = rank_html | replace: "혼합가격($/M)", "혼합 $/M" | replace: "점수당 가격($/점)", "점수당 $/점" %}
  {% assign rank_rows = rank_html | split: "<tr>" | size | minus: 2 %}
  {% if rank_rows > 0 %}
  <aside class="rank-rail" id="rankings" aria-labelledby="rankings-h">
    <div class="rank-head">
      <h2 class="rank-h" id="rankings-h">RANKINGS</h2>
      <p class="rank-sub"><b class="num">{{ rank_rows }}</b>개 모델 · {{ site.data.rankings.updated | slice: 5, 5 }} 기준</p>
    </div>
    <div class="rank-table">{{ rank_html }}</div>
    <p class="rank-foot">점수 내림 · 점수당 가격 오름 · 06:45 갱신 · OpenRouter 가격 교차검증 ±20%</p>
  </aside>
  {% endif %}
</div>
