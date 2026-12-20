---
layout: page
title: "태그"
description: "다이제스트를 주제·회사별로 묶어 보기."
lang: ko
permalink: /tags/
---

{% comment %} 태그는 scripts/build-tags.mjs가 본문 키워드로 계산해 _data/tags.yml · tags/*.md 에 쓴다. 손으로 고치지 않는다. {% endcomment %}
<ul class="tag-index">
{% for t in site.data.tags %}
{% assign slug = t[0] %}
{% assign info = t[1] %}
<li><a href="{{ '/tag/' | append: slug | append: '/' | relative_url }}">#{{ info.label }}</a><span>{{ info.count }}</span></li>
{% endfor %}
</ul>
<p class="tag-note">태그는 다이제스트 본문의 키워드(회사·주제)로 자동 계산됩니다.</p>
