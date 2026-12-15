---
title: BPM換算ハイスピ計算機
description: 慣れたBPMとHSから、別BPMで同じ速さになるHSを計算
order: 1
scripts:
  - /assets/js/hs-calc.js
---

普段の「BPM × HS」と同じ見た目の速さにするには、何倍にすればいいかを計算します。入力値はブラウザに保存されます。

<div class="tool">
  <label for="base-bpm">基準BPM（慣れている曲のBPM）</label>
  <input id="base-bpm" type="number" inputmode="decimal" value="150" min="1">

  <label for="base-hs">基準HS（そのときの倍率）</label>
  <input id="base-hs" type="number" inputmode="decimal" value="3.0" step="0.25" min="0.01">

  <label for="target-bpm">これから遊ぶ曲のBPM</label>
  <input id="target-bpm" type="number" inputmode="decimal" value="200" min="1">

  <div class="result" id="hs-result">—</div>
</div>

計算式: `HS = 基準HS × 基準BPM ÷ 目標BPM`
