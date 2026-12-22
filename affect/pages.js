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
        { id: 'G7A-U0', title: '自我介紹，難在哪裡？', note: '單元零：觀察自己、水桶裡的螃蟹', href: 'unit.html?u=G7A-U0&s', src: 'units/g7a-u0.js', global: 'YOUXIN_G7A_U0', open: true },
        { id: 'G7A-U0X', title: '他其實可以不用這樣做', note: '單元零延伸：觀察家人一週', href: 'unit.html?u=G7A-U0X&s', src: 'units/g7a-u0x.js', global: 'YOUXIN_G7A_U0X', open: true },
        { id: 'G7A-U1', title: '量得出來的那一半', note: '單元一：認識資優', href: 'unit.html?u=G7A-U1&s', src: 'units/g7a-u1.js', global: 'YOUXIN_G7A_U1', open: true },
        { id: 'DINNER', title: '同學進矽谷，我選擇住溪谷', note: '《誰來晚餐》：跟誰比？', href: 'dinner.html?s', src: 'questions.js', global: 'AFFECT_DINNER', open: true },
        { id: 'G7A-U2', title: '先畫掉，再填', note: '單元二：時間管理', href: 'unit.html?u=G7A-U2&s', src: 'units/g7a-u2.js', global: 'YOUXIN_G7A_U2', open: true },
        { id: 'G7A-U3', title: '讓自己不被說服', note: '單元三：邏輯謬誤', href: 'unit.html?u=G7A-U3&s', src: 'units/g7a-u3.js', global: 'YOUXIN_G7A_U3', open: true },
        { id: 'G7A-U4', title: '中間那一格', note: '單元四：情緒管理', href: 'unit.html?u=G7A-U4&s', src: 'units/g7a-u4.js', global: 'YOUXIN_G7A_U4', open: true },
        { id: 'G7A-U5', title: '我想說的，跟他收到的', note: '單元五：溝通', href: 'unit.html?u=G7A-U5&s', src: 'units/g7a-u5.js', global: 'YOUXIN_G7A_U5', open: true },
        { id: 'G7A-UP', title: '那個標準是誰訂的', note: '單元＋：完美主義', href: 'unit.html?u=G7A-UP&s', src: 'units/g7a-up.js', global: 'YOUXIN_G7A_UP', open: true },
        { id: 'G7A-U6', title: '收割：不是重寫，是搬', note: '單元六：本冊收尾，整理成《個人使用說明書》', href: 'unit.html?u=G7A-U6&s', src: 'units/g7a-u6.js', global: 'YOUXIN_G7A_U6', finale: true, open: true }
      ]
    },
    { id: 'g7b', title: '七年級下學期', pages: [] },
    { id: 'g8a', title: '八年級上學期', pages: [] },
    { id: 'g8b', title: '八年級下學期', pages: [] },
    { id: 'g9a', title: '九年級上學期', pages: [] },
    { id: 'g9b', title: '九年級下學期', pages: [] }
  ]
};
