/* 優心手札｜主題抽屜（只有老師帳號會載入）：把主題開放給一個班或幾位同學、看誰寫了、看回答 */
window.YOUXIN_DRAWER = function (box, API, el) {
  var Y = window.YOUXIN, ST = [], LOG = [], OLD = '後端還沒更新：請到 Cloudflare 的 Workers「iso」貼上最新的 iso/worker.js，這裡才能開放主題。';
  function T(id) { return Y.topics.filter(function (t) { return t.id === id; })[0] || { title: id }; }
  function day(t) { var d = new Date(t); return (d.getMonth() + 1) + '/' + d.getDate(); }
  function btn(t, f, c) { var b = el('button', c || '', t); b.type = 'button'; b.onclick = f; return b; }
  function toggles(opts) {   // [{v,t}] 可複選
    var w = el('div', 'chips'), on = {};
    opts.forEach(function (o) { var c = btn(o.t, function () { if (on[o.v]) delete on[o.v]; else on[o.v] = 1; c.classList.toggle('on', !!on[o.v]); }, 'chip'); w.appendChild(c); });
    return { box: w, get: function () { return Object.keys(on); } };
  }
  function need(t) { return window[t.global] ? Promise.resolve() : new Promise(function (r) { var s = document.createElement('script'); s.src = t.src; s.onload = s.onerror = r; document.body.appendChild(s); }); }

  var logBox = el('section', 'card stack'), sec = el('section', 'stack'); sec.style.gap = '14px';
  var hd = el('div'); hd.appendChild(el('h2', null, '主題抽屜'));
  hd.appendChild(el('p', 'small muted', '不綁學期。需要談的時候再開放，那張紙會貼上學生的牆，並標上日期。'));
  sec.appendChild(hd); var grid = el('div', 'drawer'); sec.appendChild(grid); box.appendChild(sec); box.appendChild(logBox);

  var gridS = el('div', 'drawer'), hs = el('div'); hs.appendChild(el('h2', null, '故事')); hs.appendChild(el('p', 'small muted', '數學家遇到為難的事。講到停下來的地方，先讓學生寫，再看後來。約 15 分鐘，可以當主題的開場。'));
  sec.appendChild(hs); sec.appendChild(gridS);
  Y.topics.forEach(function (t) {
    var c = el('article', 'card dcard' + (t.ev ? ' ev' : ''));
    c.appendChild(el('h3', null, t.title)); c.appendChild(el('p', 'when', t.when)); c.appendChild(el('p', 'small muted', t.note));
    var r = el('div', 'row'), pn = el('div', 'stack'); pn.hidden = true; pn.style.gap = '10px';
    r.appendChild(btn('開放', function () { pn.hidden = !pn.hidden; if (!pn.hidden) panel(t, pn); }, 'primary'));
    var a = el('a', 'btn', t.ev ? '先看題目' : '投影頁'); a.href = t.ev ? t.href + '&try' : t.href.replace(/[?&]s$/, ''); a.target = '_blank'; a.rel = 'noopener'; r.appendChild(a);
    c.appendChild(r); c.appendChild(pn); (t.story ? gridS : grid).appendChild(c);
  });

  function panel(t, pn) {
    pn.textContent = '';
    var cls = []; ST.forEach(function (s) { if (cls.indexOf(s.cls) < 0) cls.push(s.cls); });
    var pc = toggles(cls.map(function (x) { return { v: x, t: x + ' 班' }; })), pp = toggles(ST.map(function (s) { return { v: s.email, t: s.cls + '-' + s.seat + ' ' + s.name }; }));
    function classes() { pn.appendChild(el('b', null, '整個班')); pn.appendChild(pc.box); }
    function people() { pn.appendChild(el('b', null, '指定同學')); pn.appendChild(pp.box); }
    if (!ST.length) pn.appendChild(el('p', 'small muted', '還沒有學生進過優心手札。'));
    else if (t.ev) { people(); classes(); } else { classes(); people(); }
    pn.appendChild(el('p', 'small muted', '名單是進過優心手札的學生。找不到的人，請他先從一線數光點進優心手札一次。'));
    var l = el('label', 'f', '自己的備註（學生看不到；不要寫名字）'), memo = el('input'); memo.type = 'text'; memo.maxLength = 60; memo.placeholder = '例如：拿平板時的拍照'; l.style.flex = 'none'; l.appendChild(memo); pn.appendChild(l);
    var m = el('span', 'small'), go = btn('貼到他們的牆上', function () {
      go.disabled = true; m.textContent = '開放中…';
      API.call({ action: 'openAdd', topic: t.id, cls: pc.get(), people: pp.get(), memo: memo.value.trim() }).then(function (r) {
        if (!r.ok) throw new Error(r.error); LOG = r.list; drawLog(); pn.hidden = true; logBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }).catch(function (e) { m.textContent = e.message; }).then(function () { go.disabled = false; });
    }, 'primary');
    var r = el('div', 'row'); r.appendChild(go); r.appendChild(m); pn.appendChild(r);
  }

  function targets(o) { return ST.filter(function (s) { return o.cls ? s.cls === o.cls : o.people.indexOf(s.email) >= 0; }); }
  function drawLog() {
    logBox.textContent = ''; logBox.appendChild(el('h2', null, '開放過的'));
    if (!LOG.length) logBox.appendChild(el('p', 'small muted', '還沒有開放過主題。'));
    LOG.forEach(function (o) {
      var t = T(o.topic), tg = targets(o), done = tg.filter(function (s) { return o.wrote.indexOf(s.email) >= 0; });
      var d = el('div', 'lrow'), tx = el('div'), who = o.cls ? o.cls + ' 班' : tg.map(function (s) { return s.name; }).join('、') || o.people.length + ' 位';
      tx.appendChild(el('b', null, day(o.time) + '　' + t.title)); tx.appendChild(el('span', 'small muted', who + (o.memo ? '｜' + o.memo : '') + '｜寫了 ' + done.length + '／' + (tg.length || o.people.length) + (o.off ? '｜已收起來' : '')));
      var out = el('div', 'stack'); out.hidden = true;
      var r = el('div', 'row'); r.appendChild(btn('看回答', function () { out.hidden = !out.hidden; if (!out.hidden) answers(o, t, tg, out); }));
      r.appendChild(btn(o.off ? '再打開' : '收起來', function () {
        API.call({ action: 'openOff', id: o.id, off: !o.off }).then(function (x) { if (x.ok) { LOG = x.list; drawLog(); } });
      }));
      d.appendChild(tx); d.appendChild(r); logBox.appendChild(d); logBox.appendChild(out);
    });
    if (LOG.length) logBox.appendChild(el('p', 'small muted', '收起來之後，還沒寫的人就看不到；寫過的人，那張紙會留著。'));
  }
  function answers(o, t, tg, out) {
    out.textContent = '讀取中…';
    Promise.all([API.call({ action: 'list', module: o.inst }), need(t)]).then(function (x) {
      if (!x[0].ok) throw new Error(x[0].error);
      out.textContent = '';
      var g = {}; x[0].answers.forEach(function (a) { (g[a.email] = g[a.email] || {})[a.qid] = a; });
      tg.forEach(function (s) {
        var c = el('section', 'ans'), A = g[s.email]; c.appendChild(el('h3', null, s.name + (A ? '' : '　還沒寫')));
        if (A) window[t.global].questions.forEach(function (q) {
          var a = A[q.id]; if (!a || !(a.text || a.choice)) return;
          c.appendChild(el('p', 'small muted', q.label)); c.appendChild(el('p', 'v', [a.choice, a.text].filter(Boolean).join('\n')));
        });
        out.appendChild(c);
      });
    }).catch(function (e) { out.textContent = '讀不到：' + e.message; });
  }

  logBox.appendChild(el('p', 'small muted', '讀取中…'));
  Promise.all([API.call({ action: 'students' }), API.call({ action: 'openList' })]).then(function (r) {
    ST = (r[0].ok && r[0].list) || [];
    if (!r[1].ok) { logBox.textContent = ''; logBox.appendChild(el('p', 'err', /unknown|管理者/.test(r[1].error) ? OLD : r[1].error)); return; }
    LOG = r[1].list; drawLog();
  }).catch(function (e) { logBox.textContent = '讀不到：' + e.message; });
};
