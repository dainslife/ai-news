---
layout: page
title: "AI 뉴스 다이제스트"
description: "매일 아침 자동 수집·요약되는 하루 AI 뉴스 — 모델 릴리즈 · 가격 변동 · 코딩 에이전트 생태계."
lang: ko
permalink: /
---

# AI 뉴스 다이제스트

매일 아침 9시(KST)에 자동 수집·요약되는 하루 AI 뉴스입니다. 모델 릴리즈 · 가격 변동 · 코딩 에이전트 생태계 순으로 정리합니다.

{% for post in site.posts %}
{% unless post.category == "slop" %}
## [{{ post.title }}]({{ post.url | relative_url }})

{{ post.excerpt }}
{% endunless %}
{% endfor %}
