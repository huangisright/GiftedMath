/* 回答牆的資料存取與登入。
 * 有 apiUrl：送到 Cloudflare Worker（worker.js），用學校 Google 帳號登入（Firebase，和 TRML、探索島同一個專案）；
 *            老師另外可以用備用代碼。
 * 沒有 apiUrl：範例模式，不用登入，答案只存在這台裝置的瀏覽器。 */
window.ISO_API = (function () {
  var url = ((window.ISO_CONFIG && window.ISO_CONFIG.apiUrl) || '').replace(/\/+$/, '');
  var demo = url.indexOf('https://') !== 0;
  var KEY = 'iso-demo-answers', PKEY = 'iso-demo-profile';

  function lget(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lset(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function ldel(k) { try { localStorage.removeItem(k); } catch (e) { } }

  /* ---------- 登入 ----------
   * 和一線數光（explore-island）同一個網域、同一個 Firebase 專案，initializeApp 不取名字，登入狀態才會共用：
   * 在一線數光登入過，這裡就不用再登入；在這裡登出，那邊也會登出。 */
  var FB_CFG = { apiKey: 'AIzaSyADSoa44HY5q0mM42Ezuomw5FmnFRA5JRM', authDomain: 'giftedmath-island.firebaseapp.com', projectId: 'giftedmath-island', appId: '1:12080862626:web:67b6a3d714ba46bfc20efb' };
  var FBV = 'https://www.gstatic.com/firebasejs/11.0.2/';
  var FB = null, TOK = '', USER = null, CODE = '', ready = null;
  function fb() {
    if (!FB) FB = Promise.all([import(FBV + 'firebase-app.js'), import(FBV + 'firebase-auth.js')]).then(function (m) {
      var app = m[0].initializeApp(FB_CFG), auth = m[1].getAuth(app);
      ready = new Promise(function (res) {
        var first = true;
        m[1].onIdTokenChanged(auth, function (u) {
          USER = u || null;
          var done = function () { if (first) { first = false; res(USER); } };
          if (u) u.getIdToken().then(function (t) { TOK = t; done(); }, done); else { TOK = ''; done(); }
        });
      });
      setInterval(function () { if (auth.currentUser) auth.currentUser.getIdToken().then(function (t) { TOK = t; }); }, 10 * 60 * 1000);
      return { m: m[1], auth: auth };
    });
    return FB;
  }
  /* 頁面一打開：看這台瀏覽器是不是已經登入過 */
  function restore() {
    if (demo) return Promise.resolve(null);
    if (lget('iso-code')) { CODE = lget('iso-code'); return Promise.resolve({ via: 'code' }); }
    return fb().then(function () { return ready; }).then(function (u) { return u ? { via: 'google', email: u.email, name: u.displayName || '' } : null; });
  }
  function google() {
    return fb().then(function (F) {
      var p = new F.m.GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' });
      return F.m.signInWithPopup(F.auth, p);
    }).then(function (r) { USER = r.user; return r.user.getIdToken(); })
      .then(function (t) { TOK = t; CODE = ''; ldel('iso-code'); return { via: 'google', email: USER.email, name: USER.displayName || '' }; })
      .catch(function (e) {
        var c = String(e && e.code || e && e.message || e);
        throw new Error(/popup-blocked/.test(c) ? '瀏覽器擋了登入視窗，請允許彈出視窗後再按一次'
          : /popup-closed|cancelled/.test(c) ? '登入視窗被關掉了' : c);
      });
  }
  function useCode(c) { CODE = String(c || '').trim(); TOK = ''; }
  function keepCode() { if (CODE) lset('iso-code', CODE); }
  function logout() {
    ldel('iso-code'); CODE = ''; TOK = ''; try { sessionStorage.removeItem('isl:pass'); } catch (e) { }
    if (demo || !FB) return Promise.resolve();
    return fb().then(function (F) { return F.m.signOut(F.auth); });
  }
  function key() { return CODE || (TOK ? 'g:' + TOK : ''); }

  /* ---------- 範例模式 ---------- */
  function load() { try { return JSON.parse(lget(KEY) || '[]'); } catch (e) { return []; } }
  function keep(v) { return lset(KEY, JSON.stringify(v)); }
  function uid() { return Math.random().toString(36).slice(2, 10); }
  function prof() { try { return JSON.parse(lget(PKEY) || 'null'); } catch (e) { return null; } }
  function local(b) {
    var v = load(), p = prof();
    var mineOf = function (x) { return p && x.cls === p.cls && x.seat === p.seat; };
    if (b.action === 'me') return { ok: true, email: 'demo', role: 'admin', profile: p };
    if (b.action === 'profile') { p = { cls: b.cls, seat: b.seat, name: b.name }; lset(PKEY, JSON.stringify(p)); return { ok: true, profile: p }; }
    if (b.action === 'submit') {
      if (!p) return { ok: false, error: '請先填班級、座號、名字。' };
      var now = new Date().toISOString();
      (b.answers || []).forEach(function (a) {
        var r = v.filter(function (x) { return mineOf(x) && x.module === b.module && x.qid === a.qid; })[0];
        var photo = a.photo || (a.keepPhoto && r ? r.photo : '');
        if (r) { r.time = now; r.name = p.name; r.choice = a.choice || ''; r.text = a.text || ''; r.photo = photo; r.rev = (r.rev || 1) + 1; }
        else v.push({ id: uid(), time: now, cls: p.cls, seat: p.seat, name: p.name, module: b.module, qid: a.qid, choice: a.choice || '', text: a.text || '', photo: photo, star: false, rev: 1 });
      });
      if (!keep(v)) return { ok: false, error: '這台裝置的空間不夠，照片太多了。範例模式只適合試用。' };
      return { ok: true };
    }
    if (b.action === 'mine') return { ok: true, answers: v.filter(function (x) { return mineOf(x) && x.module === b.module; }) };
    if (b.action === 'login') return { ok: true, role: 'admin', via: 'demo', name: '範例模式' };
    if (b.action === 'list') return { ok: true, answers: v.filter(function (x) { return (!b.module || x.module === b.module) && (!b.cls || x.cls === b.cls); }) };
    if (b.action === 'star') { v.forEach(function (x) { if (x.id === b.id) x.star = !!b.star; }); keep(v); return { ok: true }; }
    if (b.action === 'pub') { v.forEach(function (x) { if (x.id === b.id) x.pub = !!b.pub; }); keep(v); return { ok: true }; }
    if (b.action === 'showcase') return { ok: true, answers: v.filter(function (x) { return x.pub || (x.module === 'FINAL' && v.some(function (y) { return y.module === 'FINAL' && y.pub && y.cls === x.cls && y.seat === x.seat; })); }).map(function (x) { return { id: x.id, g: x.cls + '-' + x.seat, module: x.module, qid: x.qid, choice: x.choice, text: x.text, photo: x.photo, cls: x.cls, time: x.time }; }) };
    /* 優心手札說明書：範例模式只有自己這一份，加上一份範例同學的，方便試讀者欄 */
    if (b.action === 'manuals' || b.action === 'note' || b.action === 'notes') {
      var man = {}, pubd = false;
      v.forEach(function (x) { if (mineOf(x) && x.module === 'G7A-MAN') { if (x.qid === 'nick') pubd = x.choice === '公布'; if (x.qid === 'nick' || x.choice !== '自己') man[x.qid] = x.text; } });
      var NK = 'youxin-demo-notes', ns; try { ns = JSON.parse(lget(NK) || '{}'); } catch (e) { ns = {}; }
      if (b.action === 'note') { if (b.text) ns[b.g] = b.text; else delete ns[b.g]; lset(NK, JSON.stringify(ns)); return { ok: true }; }
      if (b.action === 'notes') return { ok: true, g: 'demo00000000', notes: ns.demo00000000 ? [{ from: '（範例：自己寫給自己）', text: ns.demo00000000 }] : [], wrote: ns };
      var list = [{ g: 'sample000000', mine: false, items: { nick: '範例同學', trait: '我不喜歡事情做到一半，上次拼圖拼到半夜十二點才睡。', style: '寫證明題要整整四十分鐘，中間被打斷就要從頭想。', look: 'charge=solo;start=map;flow=one;stuck=self;mood=in;care=well;color=teal;pattern=dots;hair=bob', title: '半夜拼圖的守燈人', lookwhy: '一盞大燈最像我，拼圖沒拼完我睡不著。' } }];
      if (pubd) list.unshift({ g: 'demo00000000', mine: true, items: man });
      return { ok: true, list: list };
    }
    /* 主題開放：範例模式只有自己一個人 */
    if (/^open/.test(b.action)) {
      var OK = 'youxin-demo-open', os; try { os = JSON.parse(lget(OK) || '[]'); } catch (e) { os = []; }
      if (b.action === 'openAdd') {
        if (!(b.cls || []).length && !(b.people || []).length) return { ok: false, error: '先選要開放給誰。' };
        os.unshift({ id: uid(), topic: b.topic, inst: b.topic === 'EV' ? 'EV-' + Math.random().toString(16).slice(2, 8) : b.topic, cls: (b.cls || [])[0] || '', people: b.people || [], memo: b.memo || '', off: false, time: new Date().toISOString() }); lset(OK, JSON.stringify(os));
      }
      if (b.action === 'openOff') { os.forEach(function (o) { if (o.id === b.id) o.off = !!b.off; }); lset(OK, JSON.stringify(os)); }
      os.forEach(function (o) { o.wrote = v.some(function (x) { return x.module === o.inst; }) ? ['demo'] : []; });
      if (b.action === 'opened') return { ok: true, list: os.filter(function (o) { return !o.off || o.wrote.length; }).map(function (o) { return { topic: o.topic, inst: o.inst, vol: '', time: o.time }; }) };
      return { ok: true, list: os };
    }
    if (b.action === 'teachers') return { ok: true, admin: '（範例模式）', list: [] };
    if (b.action === 'students') return { ok: true, list: p ? [{ email: 'demo', cls: p.cls, seat: p.seat, name: p.name }] : [] };
    return { ok: false, error: '範例模式不能做這件事。' };
  }

  function call(b) {
    if (demo) return new Promise(function (res) { setTimeout(function () { res(local(b)); }, 150); });
    var send = function () {
      var body = Object.assign({}, b, { key: key() });
      return fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) }).then(function (r) { return r.json(); });
    };
    // Google 的 token 一小時換一次：過期就換一張再送一次
    return send().then(function (r) {
      if (r && r.relogin && !CODE && USER) return USER.getIdToken(true).then(function (t) { TOK = t; return send(); });
      return r;
    }).then(function (r) {
      // 第一次進來的學生：一線數光名單上有班級、座號、名字，就直接帶過來，不用再填一次
      if (b.action !== 'me' || !r || !r.ok || r.profile || r.role !== 'student' || CODE || !USER) return r;
      return roster().then(function (p) { return p ? call(Object.assign({ action: 'profile' }, p)) : null; })
        .then(function (x) { if (x && x.ok) r.profile = x.profile; return r; }, function () { return r; });
    });
  }
  /* 一線數光的學生名單（Firestore roster/{email}）：規則只准本人讀自己那一筆；讀不到就回 null，照舊讓學生自己填 */
  function roster() {
    return fetch('https://firestore.googleapis.com/v1/projects/' + FB_CFG.projectId + '/databases/(default)/documents/roster/' + encodeURIComponent(String(USER.email || '').toLowerCase()), { headers: { Authorization: 'Bearer ' + TOK } })
      .then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
        var f = d && d.fields || {}, v = function (k) { var x = f[k] || {}; return String(x.stringValue || x.integerValue || x.doubleValue || '').trim(); };
        return v('cls') && v('seat') && v('name') ? { cls: v('cls'), seat: v('seat'), name: v('name') } : null;
      });
  }

  /* 照片：雲端模式存的是照片編號，範例模式存的是圖片本身 */
  function photoSrc(p) {
    if (!p) return '';
    if (/^data:image\//.test(p)) return p;
    if (/^[0-9a-f]{24}$/.test(p)) return url + '/p/' + p;
    return '';
  }

  /* 把照片縮到長邊 1400 像素再送 */
  function shrink(file) {
    return new Promise(function (res, rej) {
      var img = new Image(), u = URL.createObjectURL(file);
      img.onload = function () {
        var s = Math.min(1, 1400 / Math.max(img.width, img.height));
        var c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
        res(c.toDataURL('image/jpeg', demo ? 0.6 : 0.78));
      };
      img.onerror = function () { URL.revokeObjectURL(u); rej(new Error('讀不到這張照片')); };
      img.src = u;
    });
  }

  return { demo: demo, call: call, photoSrc: photoSrc, shrink: shrink, restore: restore, google: google, useCode: useCode, keepCode: keepCode, logout: logout };
})();
