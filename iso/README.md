# 金門有多大？回答牆

等時線單元收學生回答的地方。登入方式和 TRML 老師頁、探索島同一套：學校 Google 帳號（Firebase 專案 giftedmath-island）。

| 檔案 | 用途 |
|---|---|
| `index.html` | 學生回答單。用 Google 帳號登入，第一次填班級、座號、名字（之後改要找老師）。網址加 `?m=M4` 直接進 M4，加 `&c=901` 預填班級 |
| `board.html` | 老師回答牆：看每一題的回答、算/不算的人數、打星號投影、誰交了、學生名單（可改班級座號）、匯出表格；管理者另有「老師帳號」 |
| `show.html` | 展示頁：不用登入，給家長和學校看。只出現老師在回答牆按了「公開」的回答，只顯示班級。成果（FINAL）一題公開，那位學生整份成果都會出來 |
| `questions.js` | 各節要收的題目（從學習單來）。改題目只改這個檔，題號 id 不要改 |
| `config.js` | 後端網址；留空是範例模式 |
| `api.js`、`style.css` | 兩頁共用（登入、送資料、縮照片） |
| `worker.js` | 後端，部署在 Cloudflare Workers「iso」，資料庫綁 D1「iso」（綁定名 DB） |

- 主管理者：kb5936@cnc.km.edu.tw（寫在 worker.js）。其他老師由管理者在「老師帳號」分頁加入，用自己的 Google 帳號登入。
- 備用代碼：Google 登入不了時用，等同管理者。Worker 只存代碼的 SHA-256（secret `TEACHER_HASH`），不在這個 repo 裡。輸錯 5 次鎖 30 分鐘。
- 同一位學生同一題重送，會覆蓋舊的答案，並記下改過幾次。照片縮到長邊 1400 像素後存在 D1，網址是 `https://iso.kb5936.workers.dev/p/<編號>`。
- 改了 worker.js：到 Cloudflare 的 Workers「iso」貼上新程式碼部署即可，資料不會動。

## 優心手札

情意課的「優心手札」在 `../affect/`，跟等時線共用同一個後端（同一個 D1、同一份學生名單），但有自己的回答牆 `affect/board.html`，這裡看不到手札的回答。手札每新增一頁，要在 `affect/board.html` 多載入那一頁的題目檔。

### 優心手札和一線數光共用登入（2026-12-23）

- 入口在一線數光首頁（explore-island `index.html` 的「優心手札」卡片）；各單元投影頁的 QR Code 都是一線數光首頁。
- `api.js` 的 Firebase app 不取名字，登入狀態就和一線數光共用。不要再幫它取名字，不然學生要登入兩次。
- 第一次進來的學生，班級座號名字從一線數光名單（Firestore `roster/{email}`）帶過來；讀不到才讓學生自己填。
