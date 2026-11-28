document.getElementById('trex-quiz-btn').addEventListener('click', function () {
  function val(name) {
    var el = document.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : null;
  }
  var q1 = val('tq1'), q2 = val('tq2'), q3 = val('tq3'), q4 = val('tq4');
  var box = document.getElementById('trex-quiz-result');
  box.style.display = 'block';
  if (!q1 || !q2 || !q3 || !q4) {
    box.innerHTML = '<p style="margin: 0;">すべての質問に答えてください。</p>';
    return;
  }
  var models = {
    trex3: { name: 'Amazfit T-Rex 3', reason: '価格と電池の持ちで選ぶならこのモデルです。通話と懐中電灯は付いていません。', url: 'https://link.amazon/B0eCn4zla' },
    pro44: { name: 'Amazfit T-Rex 3 Pro 44mm', reason: '小さい方がいいなら、シリーズで唯一の44mmです。Proの機能は一通り入っています。', url: 'https://www.amazon.co.jp/dp/B0FMYH43V6/ref=cm_sw_r_as_gl_apa_gl_i_dl_H3VGPABB1W78V6KFCKF3?linkCode=ml1&tag=workbenchnote-22&linkId=423a6b2484bbeb9c136e00eac0da70cf' },
    pro48: { name: 'Amazfit T-Rex 3 Pro 48mm', reason: '通話、懐中電灯、本格的な地図ナビまで一通りそろったモデルです。', url: 'https://www.amazon.co.jp/dp/B0G1MMBVXG/ref=cm_sw_r_as_gl_apa_gl_i_dl_H4PF51SH4PF9HYC0DDAZ?linkCode=ml1&tag=workbenchnote-22&linkId=a89840f6cba77ff71bf6494b96f1a12d' },
    ultra2: { name: 'Amazfit T-Rex Ultra 2', reason: '電池の持ちが5モデルで一番長く、長い活動に向きます。', url: 'https://www.amazon.co.jp/dp/B0GGBPLR2B/ref=cm_sw_r_as_gl_apa_gl_i_dl_7X11DACZQ6TQNEQKVY5C?linkCode=ml1&tag=workbenchnote-22&linkId=d107a026a2922769d068734d796bd5b2' },
    dual: { name: 'Amazfit T-Rex Dual Solar', reason: '充電できない環境では、太陽光で延びるこのモデルが候補になります。', url: 'https://www.amazon.co.jp/dp/B0HJSPH4L7/ref=cm_sw_r_as_gl_apa_gl_i_dl_C3TWKVXTC12HWF2VVH2X?linkCode=ml1&tag=workbenchnote-22&linkId=13b72c9749d3752da90cd2b441a46277' }
  };
  var key;
  if (q1 === 'offgrid') key = 'dual';
  else if (q2 === 'small') key = 'pro44';
  else if (q1 === 'ultra') key = 'ultra2';
  else if (q3 === 'none') key = 'trex3';
  else if (q4 === 'scuba') key = 'pro48';
  else if (q1 === 'daily' && q3 === 'either') key = 'trex3';
  else key = 'pro48';
  var m = models[key];
  box.innerHTML = '<p style="margin: 0 0 8px;">候補は <strong>' + m.name + '</strong> です。</p>' +
    '<p style="margin: 0 0 14px;">' + m.reason + '</p>' +
    '<a href="' + m.url + '" target="_blank" rel="sponsored noopener" style="display: inline-block; background: #FFC400; color: #14213D; font-weight: bold; text-decoration: none; border-radius: 8px; padding: 10px 20px;">Amazonで詳細を見る ▶</a>';
});
