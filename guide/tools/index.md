---
title: ツール（自作）
layout: default
---

# ツール（自作）

{% assign tools = site.pages | where: "section", "tools" | where_exp: "p", "p.url != page.url" | sort: "order" %}
<div class="card-grid">
{% for t in tools %}
  <a class="card" href="{{ t.url | relative_url }}">
    <strong>{{ t.title }}</strong>
    <span>{{ t.description }}</span>
  </a>
{% endfor %}
</div>
