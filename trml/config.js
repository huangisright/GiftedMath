/* 部署 Apps Script 後，把網址貼在 apiUrl 的引號裡。留空就是範例模式。
 * 2026-11-30 起 Cloudflare 並行：網址加 ?api=cf，這台瀏覽器之後都走 Cloudflare（讀資料快很多，交卷等寫入照樣送 Apps Script）；
 * 加 ?api=gas 換回 Apps Script。走 Cloudflare 時左下角有小標籤。 */
window.TRML_CONFIG = {
  apiUrl: 'https://script.google.com/macros/s/AKfycbwcR5SkhrdtuGQxRmoh73ine3F5EcPA9lznwWVEX_DtQKOyxrWmsUqtW9Kmu_X4YUY/exec',
  cfUrl: 'https://trml.kb5936.workers.dev',
  imgBase: 'img/'
};
(function () {
  var C = window.TRML_CONFIG, q = '';
  try { q = new URLSearchParams(location.search).get('api') || ''; } catch (e) {}
  try {
    if (q === 'cf') localStorage.setItem('trml-api', 'cf');
    if (q === 'gas') localStorage.removeItem('trml-api');
    if (C.cfUrl && C.cfUrl.indexOf('http') === 0 && localStorage.getItem('trml-api') === 'cf') { C.gasUrl = C.apiUrl; C.apiUrl = C.cfUrl; C.via = 'cf'; }
  } catch (e) {}
  if (C.via !== 'cf') return;
  var put = function () {
    if (document.getElementById('trml-via')) return;
    var b = document.createElement('a');
    b.id = 'trml-via'; b.href = '?api=gas'; b.title = '按一下換回 Apps Script';
    b.textContent = '⚡ Cloudflare';
    b.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:9999;font:12px/1.2 system-ui,sans-serif;padding:4px 8px;border-radius:10px;background:#f6821f;color:#fff;text-decoration:none;opacity:.85';
    document.body.appendChild(b);
    var s = document.createElement('style'); s.textContent = '@media print{#trml-via{display:none!important}}'; document.head.appendChild(s);
  };
  if (document.body) put(); else document.addEventListener('DOMContentLoaded', put);
})();
