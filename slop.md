---
layout: page
title: "Slop"
description: "사이트 주인이 직접 쓴 글 모음."
lang: ko
permalink: /slop/
---

# Slop

이 페이지에는 AI 뉴스 다이제스트(bait)와 달리, 주인이 직접 쓴 글만 모아둡니다.

{% for post in site.posts %}
{% if post.category == "slop" %}
## [{{ post.title }}]({{ post.url | relative_url }})

{{ post.excerpt }}
{% endif %}
{% endfor %}
