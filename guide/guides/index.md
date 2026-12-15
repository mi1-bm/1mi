---
title: ガイド一覧
layout: default
---

# ガイド一覧

{% assign guides = site.pages | where: "section", "guides" | where_exp: "p", "p.url != page.url" | sort: "order" %}
<div class="card-grid">
{% for g in guides %}
  <a class="card" href="{{ g.url | relative_url }}">
    <strong>{{ g.title }}</strong>
    <span>{{ g.description }}</span>
  </a>
{% endfor %}
</div>
