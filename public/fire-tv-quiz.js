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

  ['fq1', 'fq2', 'fq3', 'fq4'].forEach(function (name) {
    var inputs = document.querySelectorAll('input[name="' + name + '"]');
    inputs.forEach(function (inp) {
      inp.addEventListener('change', function () {
        inputs.forEach(function (i) { i.closest('label').classList.remove('on'); });
        inp.closest('label').classList.add('on');
      });
    });
  });

  var MODELS = {
    hd: { name: 'Fire TV Stick HD', price: '3,980円', img: '/images/amazon-firetv-hd.webp', url: 'https://www.amazon.co.jp/dp/B0G3YCRJKX/ref=cm_sw_r_as_gl_apa_gl_i_dl_4G60YFT0QQP99B7MQRG1?linkCode=ml1&tag=workbenchnote-22&linkId=fe48a9fc0d0ecfb0f8a0f6c4f9f388a0', anchor: '#model-hd' },
    k4: { name: 'Fire TV Stick 4K', price: '5,980円', img: '/images/amazon-firetv-4k.webp', url: 'https://www.amazon.co.jp/dp/B0GSHC4PWG/ref=cm_sw_r_as_gl_apa_gl_i_dl_37ZBEC3EGSXT2GB56SCW?linkCode=ml1&tag=workbenchnote-22&linkId=3c135351e4b42b47c0b6767a703d5f6f', anchor: '#model-k4' },
    plus: { name: 'Fire TV Stick 4K Plus', price: '6,980円', img: '/images/amazon-firetv-4k-plus.webp', url: 'https://www.amazon.co.jp/dp/B0G2TQZMY1/ref=cm_sw_r_as_gl_apa_gl_i_dl_YGG8CSVTJEN1N6F8FG6A?linkCode=ml1&tag=workbenchnote-22&linkId=19e8fbd937334177554d5db21be280dd', anchor: '#model-plus' },
    max: { name: 'Fire TV Stick 4K Max', price: '8,980円', img: '/images/amazon-firetv-4k-max.webp', url: 'https://www.amazon.co.jp/dp/B0G2TXBSWJ/ref=cm_sw_r_as_gl_apa_gl_i_dl_TH4YKE1BQZCCPMTXGKPP?linkCode=ml1&tag=workbenchnote-22&linkId=4cfae882a7886f5b0517ba8ffdc5b041', anchor: '#model-max' },
    cube: { name: 'Fire TV Cube', price: '18,980円', img: '/images/amazon-firetv-cube.webp', url: 'https://www.amazon.co.jp/dp/B0C7K814LB/ref=cm_sw_r_as_gl_apa_gl_i_dl_EPA7WJG9EHKAKW9SW78B?linkCode=ml1&tag=workbenchnote-22&linkId=ea383dc8e41ad147162af78ad1761a49', anchor: '#model-cube' }
  };
  var ORDER = ['hd', 'k4', 'plus', 'max', 'cube'];
  var SCORE = {
    fq1: {
      tv4k: { hd: -99, k4: 2, plus: 2, max: 2, cube: 2 },
      tvfhd: { hd: 3, k4: 1, plus: 1, max: 1, cube: 0 }
    },
    fq2: {
      dv: { hd: -99, k4: -99, plus: 3, max: 3, cube: 3 },
      std: { hd: 2, k4: 2, plus: 1, max: 1, cube: 0 }
    },
    fq3: {
      hf: { hd: 0, k4: 0, plus: 0, max: 0, cube: 7 },
      rc: { hd: 1, k4: 1, plus: 1, max: 1, cube: 0 }
    },
    fq4: {
      fast: { hd: 0, k4: 0, plus: 1, max: 3, cube: 3 },
      std2: { hd: 1, k4: 1, plus: 1, max: 0, cube: 0 }
    }
  };

  function reasons(key, a) {
    var r = [];
    if (a.fq1 === 'tvfhd' && key === 'hd') r.push('フルHDテレビなら、1080p出力のHDモデルで十分です');
    if (a.fq1 === 'tv4k' && key !== 'hd') r.push('4Kテレビに合わせて、4K出力のモデルから選んでいます');
    if (a.fq2 === 'dv' && key === 'plus') r.push('Dolby VisionとAtmosに対応する機種の中で、一番価格が抑えられています');
    if (a.fq2 === 'dv' && (key === 'max' || key === 'cube')) r.push('Dolby VisionとAtmosのデコードに対応しています');
    if (a.fq2 === 'std' && key === 'k4') r.push('画質と音質が標準でよければ、テレビから給電できる新しいモデルで十分です');
    if (a.fq2 === 'std' && key === 'hd') r.push('画質と音質が標準でよければ、最安のモデルで十分です');
    if (a.fq3 === 'hf' && key === 'cube') r.push('マイクとスピーカーを内蔵し、リモコンなしで操作できるのはCubeだけです');
    if (a.fq4 === 'fast' && key === 'max') r.push('スティック型で一番速いCPUと、16GBの容量があります');
    if (a.fq4 === 'fast' && key === 'cube') r.push('8コアのCPUと16GBで、シリーズで一番速い構成です');
    if (r.length < 2) {
      var extra = {
        hd: 'テレビのUSB端子から給電できて、電源アダプタが要りません',
        k4: 'カスタムボタン付きの新しいリモコンが付属します',
        plus: 'メモリ2GBとFire OSで、アプリの対応が広いモデルです',
        max: 'Wi-Fi 6Eとアンビエント表示に対応しています',
        cube: '有線LANのポートとHDMI入力を内蔵しています'
      };
      r.push(extra[key]);
    }
    return r.slice(0, 3);
  }

  function btn(url, label, bg, color) {
    return '<a href="' + url + '" target="_blank" rel="sponsored noopener" style="display:inline-block;background:' + bg + ';color:' + color + ';font-weight:bold;text-decoration:none;border-radius:8px;padding:10px 18px;margin:0 8px 8px 0;">' + label + '</a>';
  }

  document.getElementById('firetv-quiz-btn').addEventListener('click', function () {
    function val(name) {
      var el = document.querySelector('input[name="' + name + '"]:checked');
      return el ? el.value : null;
    }
    var a = { fq1: val('fq1'), fq2: val('fq2'), fq3: val('fq3'), fq4: val('fq4') };
    var box = document.getElementById('firetv-quiz-result');
    box.style.display = 'block';
    if (!a.fq1 || !a.fq2 || !a.fq3 || !a.fq4) {
      box.innerHTML = '<p style="margin:0;">すべての質問に答えてください。</p>';
      return;
    }
    var totals = {};
    ORDER.forEach(function (k) { totals[k] = 0; });
    ['fq1', 'fq2', 'fq3', 'fq4'].forEach(function (q) {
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
