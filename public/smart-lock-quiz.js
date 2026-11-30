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

  ['lq1', 'lq2', 'lq3'].forEach(function (name) {
    var inputs = document.querySelectorAll('input[name="' + name + '"]');
    inputs.forEach(function (inp) {
      inp.addEventListener('change', function () {
        inputs.forEach(function (i) { i.closest('label').classList.remove('on'); });
        inp.closest('label').classList.add('on');
      });
    });
  });

  var MODELS = {
    sesame: { name: 'SESAME 6 Pro', price: '13,134円（指紋と遠隔まで揃えた総額・公式セール）', img: '/images/amazon-sesame6pro.webp', url: 'https://www.amazon.co.jp/dp/B0C22VNG6M/ref=cm_sw_r_as_gl_apa_gl_i_dl_B241QW81FHRQ82EDAYW1?linkCode=ml1&tag=workbenchnote-22&linkId=c3ce3b9e03285b0103078ea1201d9de5', anchor: '#model-sesame' },
    sesame5: { name: 'SESAME 5', price: '13,589円（指紋と遠隔まで揃えた総額・Amazon価格）', img: '/images/sesame5.avif', url: 'https://www.amazon.co.jp/s?k=SESAME+5&tag=workbenchnote-22', anchor: '#model-sesame5' },
    switchbot: { name: 'SwitchBot ロック Pro', price: '31,980円（指紋と遠隔の公式セット）', img: '/images/amazon-switchbot-lockpro.webp', url: 'https://www.amazon.co.jp/dp/B0CK2CB93H/ref=cm_sw_r_as_gl_apa_gl_i_dl_3BM2F9Q3JWW020W3D3EK?linkCode=ml1&tag=workbenchnote-22&linkId=e3a2107f0ef80ed9b7753f6816d4fe82', anchor: '#model-switchbot' },
    sadiot: { name: 'SADIOT LOCK2', price: '16,500円（本体）', img: '/images/amazon-sadiot-lock2.webp', url: 'https://www.amazon.co.jp/dp/B0BGPP4532/ref=cm_sw_r_as_gl_apa_gl_i_T2845K1RXB3EYZVYX7M9?linkCode=ml1&tag=workbenchnote-22&linkId=234a503077cb9acc0ade195fca772c81', anchor: '#model-sadiot' },
    nature: { name: 'Nature Lock セット', price: '32,800円（セット）', img: '/images/amazon-nature-lock.webp', url: 'https://www.amazon.co.jp/dp/B0GLH1XW2B/ref=cm_sw_r_as_gl_apa_gl_i_CZ853R2035TRFH2PTE5W?linkCode=ml1&tag=workbenchnote-22&linkId=bf94e0bc2d26d132e9e430c53b6e570e', anchor: '#model-nature' },
    aqara: { name: 'Aqara スマートロック J200', price: '22,980円（キーパッドセット）', img: '/images/amazon-aqara-j200.webp', url: 'https://www.amazon.co.jp/dp/B0GGGQZHJ6/ref=cm_sw_r_as_gl_apa_gl_i_dl_65WT1775BN5RVWN2TANS?linkCode=ml1&tag=workbenchnote-22&linkId=bdf878085a17fdabc7d409aca56fe4b8', anchor: '#model-aqara' }
  };
  var ORDER = ['sesame', 'sesame5', 'switchbot', 'nature', 'sadiot', 'aqara'];
  var SCORE = {
    lq1: {
      finger: { sesame: 3, sesame5: 3, switchbot: 3, sadiot: -99, nature: -99, aqara: 3 },
      handsfree: { sesame: 2, sesame5: 2, switchbot: -1, sadiot: 2, nature: 3, aqara: 0 },
      phone: { sesame: 2, sesame5: 2, switchbot: 1, sadiot: 1, nature: 1, aqara: 1 },
      homekey: { sesame: -99, sesame5: -99, switchbot: -99, sadiot: -99, nature: -99, aqara: 6 }
    },
    lq2: {
      remote: { sesame: 1, sesame5: 1, switchbot: 1, sadiot: 1, nature: 0, aqara: 1 },
      noremote: { sesame: 0, sesame5: 0, switchbot: 0, sadiot: 1, nature: 1, aqara: 0 }
    },
    lq3: {
      price: { sesame: 3, sesame5: 2, switchbot: 0, sadiot: 1, nature: -1, aqara: 1 },
      battery: { sesame: 1, sesame5: 1, switchbot: 2, sadiot: 0, nature: 2, aqara: 1 },
      trust: { sesame: 1, sesame5: 3, switchbot: 2, sadiot: 2, nature: 1, aqara: 0 }
    }
  };

  function reasons(key, a) {
    var r = [];
    var T = {
      sesame: {
        finger: '指紋と暗証番号はタッチ2 Proで使えて、ICカードにも対応します',
        handsfree: 'スマホを持って近づくと開く、手ぶら解錠があります',
        phone: 'アプリとApple Watchで開けられます',
        remote: 'Hub3を足すと、外出先からも施錠と解錠ができます',
        price: '指紋と遠隔まで揃えて13,134円と、比べた中では一番安い構成です',
        battery: '電池は公称で500日以上持ちます',
        trust: '日本で長く売られているシリーズです',
        extra: '本体が小さく、ドアの形を選ばない作りです'
      },
      sesame5: {
        finger: '指紋と暗証番号はタッチ2 Proで使えて、ICカードにも対応します',
        handsfree: 'スマホを持って近づくと開く、手ぶら解錠があります',
        phone: 'アプリとApple Watchで開けられます',
        remote: 'Hub3を足すと、外出先からも施錠と解錠ができます',
        price: '指紋と遠隔まで揃えて13,589円と、SESAME 6 Proに次ぐ安さです',
        battery: '電池は公称で1年以上持ちます',
        trust: '2023年から売られているモデルで、筆者も3年使っています',
        extra: '比べた中で一番小さくて軽い本体です'
      },
      switchbot: {
        finger: '指紋認証パッドで、指紋と暗証番号とNFCカードが使えます',
        phone: 'アプリとウィジェット、Apple Watchに対応しています',
        remote: '公式の遠隔セットで、外出先からの操作まで揃います',
        battery: '電池は単3形が4本で、コンビニでも買えます',
        trust: 'スマートホーム機器で実績のあるメーカーです',
        extra: 'マグネットが付属して、ドアが閉まれば自動で施錠します'
      },
      sadiot: {
        handsfree: 'スマホを持って近づくと開く、ハンズフリー解錠があります',
        phone: 'アプリとApple Watchで開けられます',
        remote: 'Hubを足すと、外出先から操作できます',
        price: '本体が16,500円で、遠隔まで足しても21,450円です',
        trust: 'ミネベアミツミ製で、ALSOKでも扱われています',
        extra: 'マグネットが付属して、ドアが閉まれば0秒から1分で施錠します'
      },
      nature: {
        handsfree: '専用のNature Keyを持ち歩くだけで開きます',
        phone: 'Nature Homeアプリで開けられます',
        noremote: '開閉センサーが同梱で、遠隔なしでも一通り揃います',
        battery: '電池は4本で約2年持ちます',
        trust: 'Qrio Lockの技術を引き継いだ、国内開発・製造です',
        extra: '開閉センサーが同梱で、ドアが閉まれば自動で施錠します'
      },
      aqara: {
        finger: 'キーパッドで指紋と暗証番号、交通系ICカードが使えます',
        homekey: 'iPhoneやApple WatchをかざすHome Keyに対応しています',
        phone: 'アプリで開けられます',
        remote: 'Matter over Threadで、外出先からも操作できます',
        price: 'キーパッド付きのセットが22,980円です',
        battery: '内蔵の充電池で約10か月持ちます',
        extra: '暗証番号は期間限定やワンタイムの発行もできます'
      }
    };
    var t = T[key];
    [a.lq1, a.lq2, a.lq3].forEach(function (ans) { if (t[ans]) r.push(t[ans]); });
    if (r.length < 2) r.push(t.extra);
    return r.slice(0, 3);
  }

  function btn(url, label, bg, color) {
    return '<a href="' + url + '" target="_blank" rel="sponsored noopener" style="display:inline-block;background:' + bg + ';color:' + color + ';font-weight:bold;text-decoration:none;border-radius:8px;padding:10px 18px;margin:0 8px 8px 0;">' + label + '</a>';
  }

  document.getElementById('lock-quiz-btn').addEventListener('click', function () {
    function val(name) {
      var el = document.querySelector('input[name="' + name + '"]:checked');
      return el ? el.value : null;
    }
    var a = { lq1: val('lq1'), lq2: val('lq2'), lq3: val('lq3') };
    var box = document.getElementById('lock-quiz-result');
    box.style.display = 'block';
    if (!a.lq1 || !a.lq2 || !a.lq3) {
      box.innerHTML = '<p style="margin:0;">すべての質問に答えてください。</p>';
      return;
    }
    var totals = {};
    ORDER.forEach(function (k) { totals[k] = 0; });
    ['lq1', 'lq2', 'lq3'].forEach(function (q) {
      var row = SCORE[q][a[q]];
      ORDER.forEach(function (k) { totals[k] += row[k]; });
    });
    var ranked = ORDER.slice().sort(function (x, y) { return totals[y] - totals[x]; });
    var w = MODELS[ranked[0]];
    var s = MODELS[ranked[1]];
    var rs = reasons(ranked[0], a);
    var html = '<p style="margin:0 0 10px;">候補は <strong>' + w.name + '</strong> です（' + w.price + '）</p>';
    html += '<div class="tq-flex"><img src="' + w.img + '" alt="' + w.name + '" /><div>';
    rs.forEach(function (line) { html += '<p style="margin:0 0 6px;">・' + line + '</p>'; });
    html += '<p style="margin:10px 0 0;">' + btn(w.url, 'Amazonで詳細を見る ▶', '#FFC400', '#14213D') +
      '<a href="' + w.anchor + '" style="display:inline-block;background:#14213D;color:#ffffff;font-weight:bold;text-decoration:none;border-radius:8px;padding:10px 18px;margin:0 0 8px 0;">このモデルの説明を見る</a></p>';
    html += '</div></div>';
    html += '<p style="margin:16px 0 0;padding-top:12px;border-top:1px solid #d8cfc0;">次点は <strong>' + s.name + '</strong>（' + s.price + '）です。 ' + btn(s.url, 'Amazonで詳細を見る ▶', '#FFC400', '#14213D') + '</p>';
    html += '<p style="margin:8px 0 0;font-size:13px;">価格は2026年11月30日に確認したものです。</p>';
    box.innerHTML = html;
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
})();
