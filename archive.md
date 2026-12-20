---
layout: page
title: "아카이브"
description: "지금까지 발행된 AI 뉴스 다이제스트 전부를 연도·월로 정리."
lang: ko
permalink: /archive/
---

{% comment %} 발행분은 만료되지 않는다. 사이트의 모든 다이제스트를 연도 → 월로 묶어 나열한다. 슬롭(소유자 글)은 제외. {% endcomment %}
<div class="archive">
{% assign cur_year = "" %}
{% assign cur_month = "" %}
{% for post in site.posts %}
{% unless post.categories contains 'slop' %}
{% assign y = post.date | date: "%Y" %}
{% assign m = post.date | date: "%Y-%m" %}
{% if y != cur_year %}
{% if cur_year != "" %}</ul>{% endif %}
<h2 class="arch-year">{{ y }}</h2>
<ul class="arch-list">
{% assign cur_year = y %}
{% assign cur_month = "" %}
{% endif %}
{% if m != cur_month %}
<li class="arch-month">{{ post.date | date: "%-m" }}월</li>
{% assign cur_month = m %}
{% endif %}
<li class="arch-item"><a href="{{ post.url | relative_url }}"><time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%m.%d %H:%M" }}</time> {{ post.title | escape }}</a></li>
{% endunless %}
{% endfor %}
{% if cur_year != "" %}</ul>{% endif %}
</div>
