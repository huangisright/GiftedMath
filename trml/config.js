/* 部署 Apps Script 後，把網址貼在 apiUrl 的引號裡。留空就是範例模式。
 * 2026-12-23：全部走 Apps Script（後端第 34 版起，首頁清單有暫存，不必再切 Cloudflare）。
 *   ?api=cf 停用：Cloudflare 上的程式還是 12/1 的版本，不懂開放時刻，會顯示錯的開放狀態。 */
window.TRML_CONFIG = {
  apiUrl: 'https://script.google.com/macros/s/AKfycbwcR5SkhrdtuGQxRmoh73ine3F5EcPA9lznwWVEX_DtQKOyxrWmsUqtW9Kmu_X4YUY/exec',
  imgBase: 'img/'
};
try { localStorage.removeItem('trml-api'); } catch (e) {}
