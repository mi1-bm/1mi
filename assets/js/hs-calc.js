// BPM換算ハイスピ計算機
// 体感速度 ∝ BPM × HS なので、基準(BPM₀, HS₀)と同じ速さにするには HS = HS₀ × BPM₀ / BPM
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var ids = ['base-bpm', 'base-hs', 'target-bpm'];

  function calc() {
    var b0 = parseFloat($('base-bpm').value);
    var h0 = parseFloat($('base-hs').value);
    var b1 = parseFloat($('target-bpm').value);
    var out = $('hs-result');
    if (!(b0 > 0 && h0 > 0 && b1 > 0)) { out.textContent = '数値を入力してください'; return; }
    var hs = h0 * b0 / b1;
    out.textContent = 'HS ' + hs.toFixed(2) + ' 倍';
    try { localStorage.setItem('hs-calc', JSON.stringify({ b0: b0, h0: h0 })); } catch (e) {}
  }

  try {
    var saved = JSON.parse(localStorage.getItem('hs-calc') || 'null');
    if (saved) { $('base-bpm').value = saved.b0; $('base-hs').value = saved.h0; }
  } catch (e) {}

  ids.forEach(function (id) { $(id).addEventListener('input', calc); });
  calc();
})();
