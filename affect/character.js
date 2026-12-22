/* 優心手札｜說明書角色：學生的每個選擇，變成角色身上的一個部分（2026-12-22）
 * 不分類型、不給代號、沒有分數；每一題的選項沒有好壞。
 * 存法：說明書模組 G7A-MAN 的 qid look，文字是「題目=選項;題目=選項」；稱號 qid title、理由 qid lookwhy。
 * 題目的 k 和選項的 v 不要改（改了舊角色會對不上）。parse 只認得下面列出的值，其他一律丟掉。 */
window.YOUXIN_CHAR = (function () {
  var Q = [
    { k: 'charge', q: '累了一天，怎樣比較能充電？', part: '天空', o: [
      { v: 'solo', t: '自己安靜待著', d: '夜晚和月亮：安靜待著才充得了電' }, { v: 'crowd', t: '跟人在一起', d: '白天和太陽：跟人在一起就有電' }, { v: 'both', t: '兩種都要', d: '太陽和月亮都在：兩種時間都需要' }] },
    { k: 'start', q: '拿到一件新的事，你通常怎麼開始？', part: '手上拿的', o: [
      { v: 'map', t: '先想清楚再動', d: '拿著地圖：先想清楚再動' }, { v: 'tool', t: '先動手再說', d: '拿著鎚子：先動手，邊做邊改' }, { v: 'compass', t: '看是什麼事', d: '拿著羅盤：看是什麼事，再決定怎麼走' }] },
    { k: 'flow', q: '事情很多的時候，怎樣做最順？', part: '身邊的光', o: [
      { v: 'one', t: '一件做完再做下一件', d: '一盞大燈：一次照亮一件事' }, { v: 'many', t: '好幾件輪流做', d: '三顆星：好幾件事輪流亮' }] },
    { k: 'stuck', q: '卡住的時候，第一個反應比較像？', part: '夥伴', o: [
      { v: 'self', t: '先自己想一下', d: '貓：卡住時先讓我自己想一下' }, { v: 'ask', t: '找人一起想', d: '送信的鳥：卡住時會找人一起想' }] },
    { k: 'mood', q: '心情有變化的時候，別人看得出來嗎？', part: '帽子', o: [
      { v: 'in', t: '看不太出來', d: '戴著帽子：心情先放在裡面，可以直接問我' }, { v: 'out', t: '一看就知道', d: '放下帽子：心情都寫在臉上' }] },
    { k: 'care', q: '下面哪一個，你最放不下？', part: '胸前的徽章', o: [
      { v: 'fair', t: '公不公平', d: '天平徽章：很在意公不公平' }, { v: 'why', t: '為什麼會這樣', d: '放大鏡徽章：想知道為什麼' }, { v: 'well', t: '有沒有做好', d: '星星徽章：在意有沒有做好' },
      { v: 'people', t: '身邊的人好不好', d: '愛心徽章：在意身邊的人' }, { v: 'free', t: '能不能自己決定', d: '風箏徽章：想要自己決定' }, { v: 'fun', t: '好不好玩', d: '骰子徽章：好玩很重要' }] }
  ];
  var L = [
    { k: 'color', q: '斗篷的顏色', o: [['red', '紅'], ['orange', '橘'], ['yellow', '黃'], ['green', '綠'], ['teal', '青'], ['blue', '藍'], ['purple', '紫'], ['gray', '灰']] },
    { k: 'pattern', q: '斗篷的花紋', o: [['plain', '素面'], ['dots', '點點'], ['stripe', '條紋'], ['check', '格子']] },
    { k: 'hair', q: '頭髮', o: [['short', '短髮'], ['bob', '齊耳'], ['long', '長髮'], ['curly', '捲髮']] }
  ].map(function (x) { return { k: x.k, q: x.q, o: x.o.map(function (o) { return { v: o[0], t: o[1] }; }) }; });
  var C = { red: ['#e2674f', '#b8432e'], orange: ['#ef9a4a', '#c87020'], yellow: ['#efc94f', '#c79a1c'], green: ['#73b06a', '#4a8543'], teal: ['#55b0ac', '#2f827e'], blue: ['#6b93dc', '#3f66b0'], purple: ['#a184d0', '#7557a8'], gray: ['#a3a099', '#75726b'] };
  var K = '#1b1b1b', P = '#fffefa';

  function parse(s) {
    var r = {}; String(s || '').split(';').forEach(function (x) {
      var i = x.indexOf('='), k = x.slice(0, i), v = x.slice(i + 1);
      Q.concat(L).forEach(function (q) { if (q.k === k && q.o.some(function (o) { return o.v === v; })) r[k] = v; });
    }); return r;
  }
  function str(l) { return Q.concat(L).filter(function (q) { return l[q.k]; }).map(function (q) { return q.k + '=' + l[q.k]; }).join(';'); }
  function legend(l) { var a = []; Q.forEach(function (q) { q.o.forEach(function (o) { if (l[q.k] === o.v) a.push(o.d); }); }); return a; }
  function answered(l) { return Q.filter(function (q) { return l[q.k]; }).length; }

  function star(x, y, r, f, sw) {
    var p = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.48 : r; p.push((x + q * Math.cos(a)).toFixed(1) + ',' + (y + q * Math.sin(a)).toFixed(1)); }
    return '<polygon points="' + p.join(' ') + '" fill="' + f + '" stroke="' + K + '" stroke-width="' + (sw || 2.5) + '"/>';
  }
  var uid = 0;
  function draw(l) {
    var id = 'yx' + (++uid), c = C[l.color] || C.blue, m = c[0], d = c[1], s = [];
    var night = l.charge === 'solo', half = l.charge === 'both';
    var sky = night ? '#39456e' : l.charge === 'crowd' ? '#fdeec2' : half ? '#f6d9c4' : '#ece8dd';
    var G = function (t) { s.push(t); };
    G('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 380" width="320" height="380" role="img" aria-label="我的角色" stroke-linejoin="round" stroke-linecap="round">');
    G('<defs><clipPath id="' + id + 'f"><rect x="4" y="4" width="312" height="372" rx="22"/></clipPath><clipPath id="' + id + 'c"><path d="M118 200 C96 236 84 284 78 330 Q160 350 242 330 C236 284 224 236 202 200 Z"/></clipPath></defs>');
    G('<g clip-path="url(#' + id + 'f)"><rect width="320" height="380" fill="' + sky + '"/>');
    if (half) G('<path d="M0 0H160V380H0Z" fill="#39456e"/>');
    /* 天空 */
    if (night || half) {
      var mx = half ? 62 : 256;
      G('<path d="M' + (mx + 6) + ' 32 A26 26 0 1 0 ' + (mx + 24) + ' 74 A22 22 0 0 1 ' + (mx + 6) + ' 32Z" fill="#fbe7a1" stroke="' + K + '" stroke-width="2.5"/>');
      (half ? [[24, 40], [112, 30], [20, 178]] : [[30, 44], [150, 26], [206, 44], [292, 130], [24, 190], [296, 226]]).forEach(function (p) { G('<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.4" fill="#fbe7a1"/>'); });
    }
    if (l.charge === 'crowd' || half) {
      for (var i = 0; i < 10; i++) { var a = i * Math.PI / 5; G('<path d="M' + (256 + 32 * Math.cos(a)).toFixed(1) + ' ' + (58 + 32 * Math.sin(a)).toFixed(1) + 'L' + (256 + 41 * Math.cos(a)).toFixed(1) + ' ' + (58 + 41 * Math.sin(a)).toFixed(1) + '" stroke="' + K + '" stroke-width="2.5"/>'); }
      G('<circle cx="256" cy="58" r="24" fill="#f7b733" stroke="' + K + '" stroke-width="2.5"/>');
    }
    G('<path d="M-4 326 Q80 306 160 318 T324 312 V384 H-4Z" fill="#a9c98f" stroke="' + K + '" stroke-width="2.5"/>');
    /* 身邊的光 */
    if (l.flow === 'one') G('<circle cx="52" cy="142" r="35" fill="#fff2a8" opacity=".6"/><path d="M52 100v14" stroke="' + K + '" stroke-width="2.5"/><path d="M38 120h28l5 36H33Z" fill="#fff2a8" stroke="' + K + '" stroke-width="2.5"/><path d="M36 120h32M31 157h42" stroke="' + K + '" stroke-width="4"/><path d="M52 131c9 9 7 18 0 18s-9-9 0-18Z" fill="#ef9a4a" stroke="' + K + '" stroke-width="2"/>');
    if (l.flow === 'many') G(star(36, 160, 15, '#ffd84d') + star(60, 114, 15, '#9fd8f0') + star(98, 84, 15, '#f5a3a3'));
    /* 後面的頭髮／帽子 */
    var hood = l.mood === 'in', H = '#4b3a32';
    if (!hood) {
      if (l.hair === 'long') G('<path d="M108 146 C104 200 100 226 112 240 H208 C220 226 216 200 212 146Z" fill="' + H + '" stroke="' + K + '" stroke-width="2.5"/>');
      if (l.hair === 'bob') G('<path d="M106 148 C102 180 106 194 116 200 H204 C214 194 218 180 214 148Z" fill="' + H + '" stroke="' + K + '" stroke-width="2.5"/>');
      if (l.hair === 'curly') G('<g fill="' + H + '" stroke="' + K + '" stroke-width="2.5"><circle cx="110" cy="162" r="15"/><circle cx="210" cy="162" r="15"/><circle cx="106" cy="138" r="16"/><circle cx="214" cy="138" r="16"/><circle cx="116" cy="114" r="17"/><circle cx="204" cy="114" r="17"/><circle cx="138" cy="98" r="18"/><circle cx="182" cy="98" r="18"/><circle cx="160" cy="92" r="18"/></g>');
    }
    /* 腳、斗篷 */
    G('<path d="M136 326v18q-14 0-16 9h30v-27ZM184 326v18q14 0 16 9h-30v-27Z" fill="#5a4a42" stroke="' + K + '" stroke-width="2.5"/>');
    G('<path d="M118 200 C96 236 84 284 78 330 Q160 350 242 330 C236 284 224 236 202 200 Z" fill="' + m + '"/><g clip-path="url(#' + id + 'c)" stroke="' + d + '" fill="' + d + '">');
    var x, y;
    if (l.pattern === 'dots') for (y = 214; y < 350; y += 24) for (x = 70 + (y / 24 % 2 < 1 ? 0 : 14); x < 250; x += 28) G('<circle cx="' + x + '" cy="' + y + '" r="4.5" stroke="none"/>');
    if (l.pattern === 'stripe' || l.pattern === 'check') for (y = 222; y < 350; y += 22) G('<path d="M60 ' + y + 'Q160 ' + (y + 18) + ' 260 ' + y + '" fill="none" stroke-width="6" opacity=".75"/>');
    if (l.pattern === 'check') for (x = -4; x < 5; x++) G('<path d="M' + (160 + x * 10) + ' 190L' + (160 + x * 25) + ' 350" fill="none" stroke-width="6" opacity=".55"/>');
    G('</g><path d="M118 200 C96 236 84 284 78 330 Q160 350 242 330 C236 284 224 236 202 200 Z" fill="none" stroke="' + K + '" stroke-width="3"/><path d="M160 288V341" stroke="' + K + '" stroke-width="2.5"/>');
    /* 手與手上的東西 */
    if (l.start === 'map') G('<g transform="rotate(-10 72 254)"><path d="M40 236l22-7 22 7 22-7v42l-22 7-22-7-22 7Z" fill="#f4e3b8" stroke="' + K + '" stroke-width="2.5"/><path d="M62 229v42M84 236v42" stroke="' + K + '" stroke-width="1.5"/><path d="M47 262q10-16 20-9t16-8" fill="none" stroke="#d4472b" stroke-width="2.5" stroke-dasharray="4 5"/><path d="M90 239l9 9m0-9l-9 9" stroke="#d4472b" stroke-width="3"/></g>');
    if (l.start === 'tool') G('<g transform="rotate(-16 84 262)"><rect x="79" y="206" width="10" height="82" rx="4" fill="#c99a62" stroke="' + K + '" stroke-width="2.5"/><path d="M60 192h40l10 9-10 10H60Z" fill="#aeb4bb" stroke="' + K + '" stroke-width="2.5"/></g>');
    if (l.start === 'compass') G('<circle cx="70" cy="248" r="24" fill="#e7c56b" stroke="' + K + '" stroke-width="2.5"/><circle cx="70" cy="248" r="17" fill="' + P + '" stroke="' + K + '" stroke-width="2"/><path d="M78 236l-3 15-10 -6Z" fill="#d4472b"/><path d="M62 260l3-15 10 6Z" fill="' + K + '"/><circle cx="70" cy="220" r="5" fill="none" stroke="' + K + '" stroke-width="2.5"/>');
    G('<path d="M114 226 Q98 240 90 262" fill="none" stroke="' + K + '" stroke-width="2.5"/><circle cx="88" cy="266" r="10" fill="' + P + '" stroke="' + K + '" stroke-width="2.5"/><path d="M206 226 Q222 242 229 264" fill="none" stroke="' + K + '" stroke-width="2.5"/><circle cx="231" cy="268" r="10" fill="' + P + '" stroke="' + K + '" stroke-width="2.5"/>');
    /* 徽章 */
    if (l.care) {
      G('<circle cx="160" cy="254" r="22" fill="' + P + '" stroke="' + K + '" stroke-width="2.5"/><g fill="none" stroke="' + K + '" stroke-width="2.5">');
      G({ fair: '<path d="M160 241v26M152 267h16M147 246h26M147 246l-5 10h10ZM173 246l-5 10h10Z"/>',
        why: '<circle cx="157" cy="251" r="8.5" fill="#cfe6f5"/><path d="M163.5 257.5l8 8" stroke-width="4"/>',
        well: star(160, 255, 14, '#ffd84d', 2),
        people: '<path d="M160 267c-22-13-13-27-4-24 3 1 4 4 4 4s1-3 4-4c9-3 18 11-4 24Z" fill="#e2674f"/>',
        free: '<path d="M162 239l10 11-12 13-9-13Z" fill="#9fd8f0"/><path d="M162 239l-2 24M151 250h21M160 263q-6 4-1 6t-4 5" stroke-width="2"/>',
        fun: '<rect x="149" y="243" width="22" height="22" rx="4" fill="#fff"/><g fill="' + K + '" stroke="none"><circle cx="155" cy="249" r="2.3"/><circle cx="165" cy="249" r="2.3"/><circle cx="160" cy="254" r="2.3"/><circle cx="155" cy="259" r="2.3"/><circle cx="165" cy="259" r="2.3"/></g>' }[l.care]);
      G('</g>');
    }
    /* 頭 */
    if (hood) G('<path d="M104 204 C88 150 104 92 164 72 C172 80 214 96 220 148 C222 172 220 190 214 204 Q160 224 104 204Z" fill="' + m + '" stroke="' + K + '" stroke-width="3"/>');
    else G('<path d="M112 196 Q160 178 208 196 Q216 212 200 218 Q160 232 120 218 Q104 212 112 196Z" fill="' + d + '" stroke="' + K + '" stroke-width="3"/>');
    G('<ellipse cx="160" cy="152" rx="' + (hood ? 43 : 49) + '" ry="' + (hood ? 45 : 48) + '" fill="' + P + '" stroke="' + K + '" stroke-width="2.5"/>');
    if (hood) {
      if (l.hair) G('<path d="M126 124 A43 45 0 0 1 194 124 L160 117Z" fill="' + H + '" stroke="' + K + '" stroke-width="2.5"/>');
      if (l.hair) G('<path d="' + { short: 'M121 134 C130 108 190 108 199 134 L186 128 176 137 164 126 152 137 140 127Z', bob: 'M120 138 C126 104 194 104 200 138 Q160 126 120 138Z', long: 'M118 162 C112 100 208 100 202 162 C196 140 180 128 160 118 C140 128 124 140 118 162Z', curly: 'M121 138 C116 118 134 104 146 112 C154 102 168 102 175 112 C188 104 204 120 199 138 C192 144 184 140 183 132 C174 140 164 138 160 130 C154 140 144 138 139 131 C136 140 127 144 121 138Z' }[l.hair] + '" fill="' + H + '" stroke="' + K + '" stroke-width="2.5"/>');
    } else if (l.hair) G('<path d="' + { short: 'M110 142 C104 88 216 88 210 142 L198 128 186 137 172 122 156 136 142 123 126 138Z', bob: 'M108 152 C98 84 222 84 212 152 C206 146 204 138 203 132 Q160 126 117 132 C116 138 114 146 108 152Z', long: 'M107 166 C94 82 226 82 213 166 C208 144 190 128 160 114 C130 128 112 144 107 166Z', curly: 'M112 140 C108 112 134 104 144 112 C152 102 170 102 177 112 C190 104 212 114 208 140 C200 146 190 140 188 132 C178 142 166 138 160 130 C154 140 142 140 134 131 C130 142 118 146 112 140Z' }[l.hair] + '" fill="' + H + '" stroke="' + K + '" stroke-width="2.5"/>');
    /* 臉 */
    if (l.mood === 'out') G('<path d="M136 158q6-9 12 0M172 158q6-9 12 0" fill="none" stroke="' + K + '" stroke-width="3"/><path d="M147 171q13 4 26 0q-2 16-13 16t-13-16Z" fill="#c9513c" stroke="' + K + '" stroke-width="2.5"/>');
    else G('<ellipse cx="143" cy="157" rx="3.8" ry="5" fill="' + K + '"/><ellipse cx="177" cy="157" rx="3.8" ry="5" fill="' + K + '"/><path d="M153 176q7 4 14 0" fill="none" stroke="' + K + '" stroke-width="2.8"/>');
    G('<g fill="#f3a893" opacity=".6"><ellipse cx="132" cy="170" rx="7" ry="4.5"/><ellipse cx="188" cy="170" rx="7" ry="4.5"/></g>');
    /* 夥伴 */
    if (l.stuck === 'self') G('<g stroke="' + K + '" stroke-width="2.5"><path d="M288 340q18-8 10-28" fill="none" stroke-width="7"/><path d="M248 348 C244 314 254 302 268 302 C284 302 294 316 290 348Z" fill="#f2c08a"/><path d="M248 296l1-19 12 9q8-2 15 0l12-9 1 19q2 20-20 20t-21-20Z" fill="#f2c08a"/><path d="M258 298q3-4 6 0M273 298q3-4 6 0" fill="none"/><path d="M266 304l2.5 2.5 2.5-2.5" fill="none" stroke-width="2"/></g>');
    if (l.stuck === 'ask') G('<g stroke="' + K + '" stroke-width="2.5"><path d="M240 172q-14-3-20 5 9 3 13 11Z" fill="#9fd8f0"/><path d="M236 178 C244 160 268 158 280 166 C292 160 300 170 297 180 L308 184 296 189 C288 206 246 206 236 178Z" fill="#9fd8f0"/><path d="M250 178q4-26 26-26-2 22-14 30Z" fill="#6fb9da"/><path d="M296 180l13 4-13 5Z" fill="#ef9a4a"/><circle cx="288" cy="175" r="2" fill="' + K + '"/><path d="M268 200v8" fill="none"/><rect x="252" y="208" width="32" height="22" rx="2" fill="' + P + '"/><path d="M252 209l16 12 16-12" fill="none"/></g>');
    G('</g><rect x="4" y="4" width="312" height="372" rx="22" fill="none" stroke="' + K + '" stroke-width="4"/></svg>');
    return s.join('');
  }
  return { Q: Q, L: L, parse: parse, str: str, legend: legend, answered: answered, draw: draw };
})();
