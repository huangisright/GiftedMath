/* 優心手札的目錄：一學期一冊，一份情意學習單是一頁。
 * 要開放新的一頁：把它的 open 改成 true（或新增一頁），推上 GitHub 就好。
 *   id     回答存在回答牆的模組代號（不要改，改了舊回答會對不上）
 *   href   作答頁（學生頁要加 ?s）
 *   src    題目檔；global 是題目檔裡的變數名稱（整本看的時候要用）
 *   finale 這一冊的收尾成品 */
window.YOUXIN = {
  name: '優心手札',
  volumes: [
    {
      id: 'g7a', title: '七年級上學期', finaleTitle: '個人使用說明書',
      finaleNote: '這一冊寫的每一頁，最後都會整理進你的《個人使用說明書》。',
      pages: [
        { id: 'DINNER', title: '同學進矽谷，我選擇住溪谷', note: '《誰來晚餐》：跟誰比？', href: 'dinner.html?s', src: 'questions.js', global: 'AFFECT_DINNER', open: true },
        { id: 'MANUAL', title: '個人使用說明書', note: '本冊收尾', finale: true, open: false }
      ]
    },
    { id: 'g7b', title: '七年級下學期', pages: [] },
    { id: 'g8a', title: '八年級上學期', pages: [] },
    { id: 'g8b', title: '八年級下學期', pages: [] },
    { id: 'g9a', title: '九年級上學期', pages: [] },
    { id: 'g9b', title: '九年級下學期', pages: [] }
  ]
};
