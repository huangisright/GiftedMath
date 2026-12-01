/* 回答牆後端：Cloudflare Worker（原始碼 worker.js，部署在 Cloudflare 帳號的 Workers「iso」，資料庫 D1「iso」）。
 * 留空就是範例模式：不用登入，資料只存在這台裝置的瀏覽器。 */
window.ISO_CONFIG = {
  apiUrl: 'https://iso.kb5936.workers.dev'
};
