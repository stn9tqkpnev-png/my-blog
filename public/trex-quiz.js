(function () {
  var css = '.tq-pill{display:block;border:2px solid #d8cfc0;border-radius:999px;padding:10px 18px;margin:8px 0;cursor:pointer;background:#ffffff}' +
    '.tq-pill input{position:absolute;opacity:0;pointer-events:none}' +
    '.tq-pill.on{border-color:#E8480C;background:#FFF1E6;font-weight:bold}' +
    '.tq-flex{display:flex;gap:14px;align-items:flex-start}' +
    '.tq-flex img{width:96px;height:auto;border-radius:8px}' +
    '@media (max-width:560px){.tq-flex{flex-direction:column}}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  ['tq1', 'tq2', 'tq3', 'tq4'].forEach(function (name) {
    var inputs = document.querySelectorAll('input[name="' + name + '"]');
    inputs.forEach(function (inp) {
      inp.addEventListener('change', function () {
        inputs.forEach(function (i) { i.closest('label').classList.remove('on'); });
        inp.closest('label').classList.add('on');
      });
    });
  });

  var MODELS = {
    trex3: { name: 'Amazfit T-Rex 3', price: '30,318円', img: '/images/amazon-trex3.avif', url: 'https://link.amazon/B0eCn4zla', anchor: '#model-trex3', nav: false, call: false, scuba: false },
    pro44: { name: 'Amazfit T-Rex 3 Pro 44mm', price: '41,781円から', img: '/images/amazon-trex3-pro44.webp?v=2', url: 'https://www.amazon.co.jp/dp/B0FMYH43V6/ref=cm_sw_r_as_gl_apa_gl_i_dl_H3VGPABB1W78V6KFCKF3?linkCode=ml1&tag=workbenchnote-22&linkId=423a6b2484bbeb9c136e00eac0da70cf', anchor: '#model-pro44', nav: true, call: true, scuba: true },
    pro48: { name: 'Amazfit T-Rex 3 Pro 48mm', price: '45,518円', img: '/images/amazon-trex3-pro48.webp?v=2', url: 'https://www.amazon.co.jp/dp/B0G1MMBVXG/ref=cm_sw_r_as_gl_apa_gl_i_dl_H4PF51SH4PF9HYC0DDAZ?linkCode=ml1&tag=workbenchnote-22&linkId=a89840f6cba77ff71bf6494b96f1a12d', anchor: '#model-pro48', nav: true, call: true, scuba: true },
    ultra2: { name: 'Amazfit T-Rex Ultra 2', price: '68,318円', img: '/images/amazon-trex-ultra2.webp?v=2', url: 'https://www.amazon.co.jp/dp/B0GGBPLR2B/ref=cm_sw_r_as_gl_apa_gl_i_dl_7X11DACZQ6TQNEQKVY5C?linkCode=ml1&tag=workbenchnote-22&linkId=d107a026a2922769d068734d796bd5b2', anchor: '#model-ultra2', nav: true, call: true, scuba: true },
    dual: { name: 'Amazfit T-Rex Dual Solar', price: '98,818円', img: '/images/amazon-trex-dual-solar.webp?v=2', url: 'https://www.amazon.co.jp/dp/B0HJSPH4L7/ref=cm_sw_r_as_gl_apa_gl_i_dl_C3TWKVXTC12HWF2VVH2X?linkCode=ml1&tag=workbenchnote-22&linkId=13b72c9749d3752da90cd2b441a46277', anchor: '#model-dual', nav: true, call: true, scuba: true }
  };
  var ORDER = ['trex3', 'pro44', 'pro48', 'ultra2', 'dual'];
  var SCORE = {
    tq1: {
      daily: { trex3: 3, pro44: 2, pro48: 2, ultra2: 1, dual: 0 },
      mountain: { trex3: 1, pro44: 2, pro48: 3, ultra2: 2, dual: 1 },
      ultra: { trex3: 1, pro44: 0, pro48: 1, ultra2: 4, dual: 2 },
      offgrid: { trex3: 0, pro44: 0, pro48: 0, ultra2: 2, dual: 5 }
    },
    tq2: {
      small: { trex3: 1, pro44: 5, pro48: 0, ultra2: -4, dual: -4 },
      standard: { trex3: 2, pro44: 1, pro48: 2, ultra2: 1, dual: 1 },
      large: { trex3: 1, pro44: -1, pro48: 1, ultra2: 2, dual: 2 }
    },
    tq3: {
      both: { trex3: -2, pro44: 2, pro48: 3, ultra2: 2, dual: 2 },
      either: { trex3: 0, pro44: 1, pro48: 2, ultra2: 1, dual: 1 },
      none: { trex3: 3, pro44: 0, pro48: 0, ultra2: 0, dual: 0 }
    },
    tq4: {
      scuba: { trex3: -99, pro44: 2, pro48: 2, ultra2: 2, dual: 2 },
      free: { trex3: 1, pro44: 1, pro48: 1, ultra2: 1, dual: 2 },
      none: { trex3: 0, pro44: 0, pro48: 0, ultra2: 0, dual: 0 }
    }
  };

  function reasons(key, a) {
    var m = MODELS[key];
    var r = [];
    if (a.tq1 === 'offgrid' && key === 'dual') r.push('充電できない環境では、太陽光で持ち時間が延びることが決め手になります');
    if (a.tq1 === 'ultra' && key === 'ultra2') r.push('長い活動では、通常使用30日・GPS50時間の持ちが効きます');
    if (a.tq1 === 'ultra' && key === 'dual') r.push('太陽光が当たれば、長い活動でも持ち時間を延ばせます');
    if (a.tq1 === 'mountain' && m.nav) r.push('登山・トレイルでは、時計の上でルートを作れる本格的な地図ナビが役立ちます');
    if (a.tq1 === 'daily' && key === 'trex3') r.push('日常中心なら、共通の機能が全部入ったこのモデルで十分です');
    if (a.tq2 === 'small' && key === 'pro44') r.push('44.8mm・46.8gで、シリーズで一番小さく軽いモデルです');
    if (a.tq3 === 'both' && m.call) r.push('時計での通話と懐中電灯の両方が付いています');
    if (a.tq3 === 'none' && key === 'trex3') r.push('通話と懐中電灯が不要なら、その分価格が抑えられたモデルで十分です');
    if (a.tq4 === 'scuba' && m.scuba) r.push('スクーバダイビングにも対応しています');
    if (a.tq4 === 'free' && key === 'dual') r.push('フリーダイビングは50mまで対応しています');
    if (r.length < 2) {
      var extra = {
        trex3: '電池は通常使用で最大27日と、価格の割に長く持ちます',
        pro44: 'Proの機能が一通り入った小型モデルです',
        pro48: '機能のバランスが取れた中心のモデルです',
        ultra2: 'バッテリー容量870mAhは5モデルで最大です',
        dual: '表と裏の両面にソーラーパネルがあります'
      };
      r.push(extra[key]);
    }
    return r.slice(0, 3);
  }

  function btn(url, label, bg, color) {
    return '<a href="' + url + '" target="_blank" rel="sponsored noopener" style="display:inline-block;background:' + bg + ';color:' + color + ';font-weight:bold;text-decoration:none;border-radius:8px;padding:10px 18px;margin:0 8px 8px 0;">' + label + '</a>';
  }

  document.getElementById('trex-quiz-btn').addEventListener('click', function () {
    function val(name) {
      var el = document.querySelector('input[name="' + name + '"]:checked');
      return el ? el.value : null;
    }
    var a = { tq1: val('tq1'), tq2: val('tq2'), tq3: val('tq3'), tq4: val('tq4') };
    var box = document.getElementById('trex-quiz-result');
    box.style.display = 'block';
    if (!a.tq1 || !a.tq2 || !a.tq3 || !a.tq4) {
      box.innerHTML = '<p style="margin:0;">すべての質問に答えてください。</p>';
      return;
    }
    var totals = {};
    ORDER.forEach(function (k) { totals[k] = 0; });
    ['tq1', 'tq2', 'tq3', 'tq4'].forEach(function (q) {
      var row = SCORE[q][a[q]];
      ORDER.forEach(function (k) { totals[k] += row[k]; });
    });
    var ranked = ORDER.slice().sort(function (x, y) { return totals[y] - totals[x]; });
    var w = MODELS[ranked[0]];
    var s = MODELS[ranked[1]];
    var rs = reasons(ranked[0], a);
    var html = '<p style="margin:0 0 10px;">候補は <strong>' + w.name + '</strong> です（セール価格 ' + w.price + '）</p>';
    html += '<div class="tq-flex"><img src="' + w.img + '" alt="' + w.name + '" /><div>';
    rs.forEach(function (line) { html += '<p style="margin:0 0 6px;">・' + line + '</p>'; });
    html += '<p style="margin:10px 0 0;">' + btn(w.url, 'Amazonで詳細を見る ▶', '#FFC400', '#14213D') +
      '<a href="' + w.anchor + '" style="display:inline-block;background:#14213D;color:#ffffff;font-weight:bold;text-decoration:none;border-radius:8px;padding:10px 18px;margin:0 0 8px 0;">このモデルの説明を見る</a></p>';
    html += '</div></div>';
    html += '<p style="margin:16px 0 0;padding-top:12px;border-top:1px solid #d8cfc0;">次点は <strong>' + s.name + '</strong>（セール価格 ' + s.price + '）です。 ' + btn(s.url, 'Amazonで詳細を見る ▶', '#FFC400', '#14213D') + '</p>';
    html += '<p style="margin:8px 0 0;font-size:13px;">価格は2026年11月29日に確認したものです。</p>';
    box.innerHTML = html;
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
})();
