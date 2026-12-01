/* 回答牆的資料存取：有 apiUrl 就送 Apps Script，沒有就是範例模式（存在這台瀏覽器）。 */
window.ISO_API = (function () {
  var url = (window.ISO_CONFIG && window.ISO_CONFIG.apiUrl) || '';
  var demo = url.indexOf('https://') !== 0;
  var KEY = 'iso-demo-answers';

  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }
  function keep(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function uid() { return Math.random().toString(36).slice(2, 10); }

  function local(b) {
    var v = load();
    if (b.action === 'submit') {
      var now = new Date().toISOString();
      (b.answers || []).forEach(function (a) {
        var r = v.filter(function (x) { return x.cls === b.cls && x.seat === b.seat && x.module === b.module && x.qid === a.qid; })[0];
        var photo = a.photo || (a.keepPhoto && r ? r.photo : '');
        if (r) { r.time = now; r.name = b.name; r.choice = a.choice || ''; r.text = a.text || ''; r.photo = photo; r.rev = (r.rev || 1) + 1; }
        else v.push({ id: uid(), time: now, cls: b.cls, seat: b.seat, name: b.name, module: b.module, qid: a.qid, choice: a.choice || '', text: a.text || '', photo: photo, star: false, rev: 1 });
      });
      if (!keep(v)) return { ok: false, error: '這台裝置的空間不夠，照片太多了。範例模式只適合試用。' };
      return { ok: true };
    }
    if (b.action === 'mine') return { ok: true, answers: v.filter(function (x) { return x.cls === b.cls && x.seat === b.seat && x.module === b.module; }) };
    if (b.action === 'login') return { ok: true };
    if (b.action === 'list') return { ok: true, answers: v.filter(function (x) { return (!b.module || x.module === b.module) && (!b.cls || x.cls === b.cls); }) };
    if (b.action === 'star') { v.forEach(function (x) { if (x.id === b.id) x.star = !!b.star; }); keep(v); return { ok: true }; }
    return { ok: false, error: 'unknown_action' };
  }

  function call(b) {
    if (demo) return new Promise(function (res) { setTimeout(function () { res(local(b)); }, 150); });
    return fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(b) })
      .then(function (r) { return r.json(); });
  }

  /* 照片：雲端模式存的是 Google 雲端硬碟的檔案 id，範例模式存的是圖片本身 */
  function photoSrc(p, w) {
    if (!p) return '';
    if (/^data:image\//.test(p)) return p;
    if (/^[\w-]{10,}$/.test(p)) return 'https://drive.google.com/thumbnail?id=' + p + '&sz=w' + (w || 1000);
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
        res(c.toDataURL('image/jpeg', demo ? 0.6 : 0.82));
      };
      img.onerror = function () { URL.revokeObjectURL(u); rej(new Error('讀不到這張照片')); };
      img.src = u;
    });
  }

  return { demo: demo, call: call, photoSrc: photoSrc, shrink: shrink };
})();
