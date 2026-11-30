/* TRML 五角形優弱勢圖（2026-11-30）：學生「我的分析」、老師頁學生檔案、講解包個人頁、家長版列印共用
 * TRMLRadar.html({ subs, resps, topicOf(qid), clsTopics:{題型:{n,ok}}, asOf:'yyyy-mm-dd', me:'我' })
 *   subs／resps：這位學生的交卷與每題作答（格式同後端 submissions／responses）。只算各卷第一次作答、不含團體賽。
 * 兩張圖：
 *   題型：代數（代數運算＋方程式與函數＋數列）、幾何（平面幾何＋圓）、數論、計數與統計、文字應用；每角＝答對率，虛線＝同年度全體。
 *   能力：正確率、速度、難題、穩定度、投入；每角換算成 0～100，算法寫在圖下方。
 * 題數不到 3 題（穩定度不到 3 份）的角不畫點，標「資料不足」。
 * 圖用 SVG、顏色直接寫在元素上，列印視窗沒有網站樣式也能畫。 */
(function (root) {
  'use strict';
  var GROUPS = [
    ['代數', ['代數運算', '方程式與函數', '數列']],
    ['幾何', ['平面幾何', '圓']],
    ['數論', ['數論']],
    ['計數與統計', ['計數與統計']],
    ['文字應用', ['文字應用']]
  ];
  var INK = '#2f3a7a', CLS = '#8a8a8a', GRID = '#d9d6cf', TXT = '#333', MUTED = '#777';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function clamp(x) { return Math.max(0, Math.min(1, x)); }
  function pct(x) { return Math.round(x * 100) + '%'; }
  function mmss(s) { s = Math.round(s); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  function dayOf(t) { var m = String(t || '').match(/(\d{4})\D(\d{1,2})\D(\d{1,2})/); return m ? m[1] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[3]).slice(-2) : ''; }
  function addDays(d, n) { var t = new Date(d + 'T00:00:00Z'); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); }
  function today() { var t = new Date(Date.now() + 8 * 3600e3); return t.toISOString().slice(0, 10); }
  function groupOf(topic) { for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i][1].indexOf(topic) >= 0) return GROUPS[i][0]; return null; }
  // 後段題：競速第 14～26 題、個人賽第 5～8 題（競賽卷越後面越難）
  function isHard(qid) { var m = String(qid).match(/-(S|I)(\d+)$/); if (!m) return false; var n = Number(m[2]); return m[1] === 'S' ? n >= 14 : n >= 5; }

  function compute(o) {
    var subs = (o.subs || []).filter(function (s) { return s.kind !== '團體'; });
    var first = {};
    subs.forEach(function (s) { var k = s.year + '|' + s.setId; if (!first[k] || s.attemptNo < first[k].attemptNo) first[k] = s; });
    var subOf = {}; Object.keys(first).forEach(function (k) { subOf[first[k].attemptId] = first[k]; });
    var R = (o.resps || []).filter(function (r) { return subOf[r.attemptId] && r.kind !== '團體'; });
    var topicOf = o.topicOf || function () { return ''; };

    // ---- 題型
    var g = {}, cg = {};
    GROUPS.forEach(function (x) { g[x[0]] = { n: 0, ok: 0 }; cg[x[0]] = { n: 0, ok: 0 }; });
    R.forEach(function (r) { var k = groupOf(topicOf(r.qid)); if (k) { g[k].n++; if (r.correct) g[k].ok++; } });
    var ct = o.clsTopics || {};
    Object.keys(ct).forEach(function (t) { var k = groupOf(t); if (k) { cg[k].n += ct[t].n || 0; cg[k].ok += ct[t].ok || 0; } });
    var topicAxes = GROUPS.map(function (x) {
      var a = g[x[0]], c = cg[x[0]];
      return { label: x[0], v: a.n >= 3 ? a.ok / a.n : null, c: c.n ? c.ok / c.n : null,
        note: a.n ? a.ok + '/' + a.n + (a.n >= 3 ? '　' + pct(a.ok / a.n) : '') : '還沒寫到' };
    });

    // ---- 能力
    var ok = R.filter(function (r) { return r.correct; }).length;
    var acc = { label: '正確率', v: R.length >= 3 ? ok / R.length : null, note: R.length ? ok + '/' + R.length : '還沒有作答' };

    var sp = R.filter(function (r) { return r.kind === '競速' && (r.seconds || 0) > 0; });
    var avg = sp.length ? sp.reduce(function (a, r) { return a + r.seconds; }, 0) / sp.length : NaN;
    var spd = { label: '速度', v: sp.length >= 3 ? clamp((150 - avg) / 110) : null, note: sp.length ? '競速每題 ' + mmss(avg) : '還沒寫競速' };

    var H = R.filter(function (r) { return isHard(r.qid); }), hok = H.filter(function (r) { return r.correct; }).length;
    var hard = { label: '難題', v: H.length >= 3 ? hok / H.length : null, note: H.length ? '後段題 ' + hok + '/' + H.length : '還沒寫到後段題' };

    var per = {};
    R.forEach(function (r) { var x = per[r.attemptId] || (per[r.attemptId] = { n: 0, ok: 0 }); x.n++; if (r.correct) x.ok++; });
    var sheets = Object.keys(per).map(function (id) { return { d: dayOf(subOf[id].time), r: per[id].ok / per[id].n }; })
      .sort(function (a, b) { return a.d < b.d ? -1 : 1; }).slice(-8);
    var sd = NaN;
    if (sheets.length >= 3) {
      var m = sheets.reduce(function (a, x) { return a + x.r; }, 0) / sheets.length;
      sd = Math.sqrt(sheets.reduce(function (a, x) { return a + (x.r - m) * (x.r - m); }, 0) / sheets.length);
    }
    var stab = { label: '穩定度', v: sheets.length >= 3 ? clamp(1 - sd / 0.25) : null, note: sheets.length >= 3 ? '最近 ' + sheets.length + ' 份起伏 ±' + Math.round(sd * 100) + '%' : '寫滿 3 份才算' };

    var asOf = o.asOf || today(), from = addDays(asOf, -27);
    var recent = Object.keys(first).map(function (k) { return first[k]; }).filter(function (s) { var d = dayOf(s.time); return d >= from && d <= asOf; }).length;
    var eff = { label: '投入', v: clamp(recent / 8), note: '近四週 ' + recent + ' 份' };

    return { topic: topicAxes, skill: [acc, spd, hard, stab, eff] };
  }

  function svg(axes, opt) {
    var W = 300, Hh = 250, cx = 150, cy = 128, R = 82, n = axes.length;
    var pt = function (i, r) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    var poly = function (f) { return axes.map(function (x, i) { var p = pt(i, R * f(x)); return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); };
    var h = '<svg viewBox="0 0 ' + W + ' ' + Hh + '" width="100%" style="max-width:340px;display:block;margin:0 auto" role="img" aria-label="' + esc(opt.title) + '">';
    [0.25, 0.5, 0.75, 1].forEach(function (f) { h += '<polygon points="' + poly(function () { return f; }) + '" fill="none" stroke="' + GRID + '" stroke-width="' + (f === 1 ? 1.2 : 0.8) + '"/>'; });
    axes.forEach(function (x, i) { var p = pt(i, R); h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) + '" stroke="' + GRID + '" stroke-width="0.8"/>'; });
    h += '<text x="' + (cx + 3) + '" y="' + (cy - R / 2 + 3) + '" font-size="8" fill="' + MUTED + '">50</text>';
    if (opt.cls && axes.some(function (x) { return x.c != null; }))
      h += '<polygon points="' + poly(function (x) { return x.c == null ? 0 : x.c; }) + '" fill="none" stroke="' + CLS + '" stroke-width="1.5" stroke-dasharray="4 3"/>';
    h += '<polygon points="' + poly(function (x) { return x.v == null ? 0 : x.v; }) + '" fill="' + INK + '" fill-opacity="0.18" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>';
    axes.forEach(function (x, i) {
      if (x.v != null) { var p = pt(i, R * x.v); h += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3.2" fill="' + INK + '"/>'; }
      var q = pt(i, R + 16), anchor = Math.abs(q[0] - cx) < 8 ? 'middle' : q[0] > cx ? 'start' : 'end', dy = q[1] < cy - R * 0.5 ? -4 : q[1] > cy + R * 0.5 ? 10 : 2;
      h += '<text x="' + q[0].toFixed(1) + '" y="' + (q[1] + dy).toFixed(1) + '" text-anchor="' + anchor + '" font-size="11.5" font-weight="700" fill="' + TXT + '">' + esc(x.label) + '</text>';
      h += '<text x="' + q[0].toFixed(1) + '" y="' + (q[1] + dy + 12).toFixed(1) + '" text-anchor="' + anchor + '" font-size="9" fill="' + (x.v == null ? '#b06a2a' : MUTED) + '">' + esc(x.v == null ? (x.note === '還沒寫到' || /還沒|才算/.test(x.note) ? x.note : x.note + '・資料不足') : x.note) + '</text>';
    });
    return h + '</svg>';
  }

  function html(o) {
    var D = compute(o), me = o.me || '我';
    var leg = function (cls) {
      return '<div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap;font-size:12px;color:' + MUTED + '">' +
        '<span><i style="display:inline-block;width:14px;height:10px;background:' + INK + ';opacity:.5;border:1.5px solid ' + INK + ';vertical-align:middle;margin-right:4px"></i>' + esc(me) + '</span>' +
        (cls ? '<span><i style="display:inline-block;width:16px;border-top:2px dashed ' + CLS + ';vertical-align:middle;margin-right:4px"></i>同年度全體平均</span>' : '') + '</div>';
    };
    var card = 'flex:1 1 280px;min-width:0;border:1px solid #ddd;border-radius:6px;padding:10px 12px;background:#fff;break-inside:avoid';
    return '<div class="radar2" style="display:flex;gap:12px;flex-wrap:wrap;align-items:stretch">' +
      '<div style="' + card + '"><div style="font-weight:700;margin-bottom:2px">題型強弱</div>' + svg(D.topic, { title: '題型五角形', cls: true }) + leg(true) +
        '<div style="font-size:11.5px;color:' + MUTED + ';margin-top:4px">越外圈答對率越高。每題型寫滿 3 題才畫點。</div></div>' +
      '<div style="' + card + '"><div style="font-weight:700;margin-bottom:2px">能力表現</div>' + svg(D.skill, { title: '能力五角形' }) + leg(false) +
        '<div style="font-size:11.5px;color:' + MUTED + ';margin-top:4px;line-height:1.5">正確率＝答對題數／作答題數；速度＝競速每題 40 秒以內滿分、150 秒以上 0；難題＝競速第 14 題以後、個人賽第 5 題以後的答對率；穩定度＝最近幾份卷子答對率的起伏，越小越外圈；投入＝近四週寫的份數，8 份（每週兩份）滿分。</div></div>' +
      '</div>';
  }

  root.TRMLRadar = { html: html, compute: compute, svg: svg, GROUPS: GROUPS };
})(typeof window !== 'undefined' ? window : this);
