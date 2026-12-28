/* 優心手札的目錄：一學期一冊，一份情意學習單是一頁。
 * 固定的頁寫在 volumes（該年級都看得到）；其他主題放在 topics，由老師在網頁上開放。
 *   id     回答存在回答牆的模組代號（不要改，改了舊回答會對不上）
 *   href   作答頁（學生頁要加 ?s）
 *   src    題目檔；global 是題目檔裡的變數名稱（整本看的時候要用）
 *   quiet  牆上不露出寫了什麼
 *   finale 這一冊的收尾成品
 * 2026-12-22：七上只剩四節，改走「期末三節＋說明書」（M1～M3、manual.html）； */
window.YOUXIN = {
  name: '優心手札',
  /* 主題抽屜：不綁學期。需要談的時候，老師在優心手札首頁按「開放」給一個班或幾位同學，那張紙才會貼上他們的牆。
   * when 是「什麼狀況可以拿出來用」，只有老師看得到。ev: true 是可以重複開的那一張，不收進整本。 */
  topics: [
    { id: 'EV', title: '事情發生之後', note: '照 ORID 問四題，約五分鐘；只有本人和老師看得到', href: 'unit.html?u=EV&s', src: 'units/ev.js', global: 'YOUXIN_EV', ev: true, when: '剛發生衝突或意外，下課時間不夠當場談完' },
    { id: 'G7A-U0', title: '自我介紹，難在哪裡？', note: '單元零：觀察自己、水桶裡的螃蟹', href: 'unit.html?u=G7A-U0&s', src: 'units/g7a-u0.js', global: 'YOUXIN_G7A_U0', when: '剛組成一個班，彼此還不熟；有人成績好，被說「只是運氣好」' },
    { id: 'G7A-U0X', title: '他其實可以不用這樣做', note: '單元零延伸：觀察家人一週', href: 'unit.html?u=G7A-U0X&s', src: 'units/g7a-u0x.js', global: 'YOUXIN_G7A_U0X', when: '覺得家人做的事都是應該的；常抱怨家裡' },
    { id: 'G7A-U1', title: '量得出來的那一半', note: '單元一：認識資優', href: 'unit.html?u=G7A-U1&s', src: 'units/g7a-u1.js', global: 'YOUXIN_G7A_U1', when: '因為資優班的身分被酸、被期待；只用分數看自己' },
    { id: 'G7A-U2', title: '先畫掉，再填', note: '單元二：時間管理', href: 'unit.html?u=G7A-U2&s', src: 'units/g7a-u2.js', global: 'YOUXIN_G7A_U2', when: '作業、科展一直拖到最後；都說「沒時間」' },
    { id: 'G7A-U3', title: '讓自己不被說服', note: '單元三：邏輯謬誤', href: 'unit.html?u=G7A-U3&s', src: 'units/g7a-u3.js', global: 'YOUXIN_G7A_U3', when: '被一句話堵住、被貼標籤；網路上的話照單全收' },
    { id: 'G7A-U4', title: '中間那一格', note: '單元四：情緒管理', href: 'unit.html?u=G7A-U4&s', src: 'units/g7a-u4.js', global: 'YOUXIN_G7A_U4', when: '情緒一上來就動手、摔東西、說重話' },
    { id: 'G7A-U5', title: '我想說的，跟他收到的', note: '單元五：溝通', href: 'unit.html?u=G7A-U5&s', src: 'units/g7a-u5.js', global: 'YOUXIN_G7A_U5', when: '訊息被誤會；想說的和對方收到的不一樣；跟家人講不通' },
    { id: 'G7A-UP', title: '那個標準是誰訂的', note: '單元＋：完美主義', href: 'unit.html?u=G7A-UP&s', src: 'units/g7a-up.js', global: 'YOUXIN_G7A_UP', when: '考完一直懊惱；東西改不完、不敢交；怕輸' },
    { id: 'G7A-U6', title: '收割：不是重寫，是搬', note: '單元六：本冊收尾，整理成《個人使用說明書》', href: 'unit.html?u=G7A-U6&s', src: 'units/g7a-u6.js', global: 'YOUXIN_G7A_U6', when: '學期末，要整理成《個人使用說明書》' },
    { id: 'WEEK', title: '同一個星期', note: '情境短劇：科展前一週，先當組員，再當小宇', href: 'week.html?s', src: 'units/week.js', global: 'YOUXIN_WEEK', when: '小組裡有人很積極、有人看起來不積極；分工出現不平衡' },
    { id: 'S-CARDANO', title: '答應過的事，還算不算', note: '故事：卡當與塔塔利亞，三次方程式的祕密', href: 'unit.html?u=S-CARDANO&s', src: 'units/s-cardano.js', global: 'YOUXIN_S_CARDANO', story: true, when: '「上次可以啊」「你又沒說不行」；玩笑、拍照、借東西越過了線' },
    { id: 'S-GAUSS', title: '高斯的一封信', note: '故事：高斯怎麼回波爾約的信', href: 'unit.html?u=S-GAUSS&s', src: 'units/s-gauss.js', global: 'YOUXIN_S_GAUSS', story: true, when: '話說得沒錯，對方卻很受傷；稱讚說不出口' },
    { id: 'S-HARDY', title: '四條奇怪的規則', note: '故事：哈代與李特伍德合作三十五年', href: 'unit.html?u=S-HARDY&s', src: 'units/s-hardy.js', global: 'YOUXIN_S_HARDY', story: true, when: '覺得隊友不積極、出力不一樣；要開始分組合作' },
    { id: 'S-WILES', title: '證明裡的一個洞', note: '故事：懷爾斯與費馬最後定理', href: 'unit.html?u=S-WILES&s', src: 'units/s-wiles.js', global: 'YOUXIN_S_WILES', story: true, when: '研究或比賽卡住很久；公開出錯；不肯找人幫忙' }
  ],
  volumes: [
    {
      id: 'g7a', title: '七年級上學期', finaleTitle: '個人使用說明書',
      finaleNote: '這一冊寫的每一頁，最後都會整理進你的《個人使用說明書》。',
      pages: [
        { id: 'G7A-IGP', title: 'IGP 會議：換我說', note: '會議前填好：四題，先選畫面要不要放文字再寫', href: 'igp.html?s', src: 'units/g7a-igp.js', global: 'YOUXIN_G7A_IGP', quiet: true, open: true },
        { id: 'G7A-M1', title: '說明書第一節：量不出來的那一半', note: '期末三節之一：我是誰', href: 'unit.html?u=G7A-M1&s', src: 'units/g7a-m1.js', global: 'YOUXIN_G7A_M1', open: true },
        { id: 'G7A-M2', title: '說明書第二節：我怎麼做事', note: '期末三節之二：時間與那把尺', href: 'unit.html?u=G7A-M2&s', src: 'units/g7a-m2.js', global: 'YOUXIN_G7A_M2', open: true },
        { id: 'G7A-M3', title: '說明書第三節：怎麼跟我相處', note: '期末三節之三：情緒與溝通', href: 'unit.html?u=G7A-M3&s', src: 'units/g7a-m3.js', global: 'YOUXIN_G7A_M3', open: true },
        { id: 'G7A-MAN', title: '個人使用說明書 1.0', note: '本冊收尾：前三節寫的自動搬進來，第四節公布', href: 'manual.html', finale: true, open: true },
        { id: 'DINNER', title: '同學進矽谷，我選擇住溪谷', note: '《誰來晚餐》：跟誰比？', href: 'dinner.html?s', src: 'questions.js', global: 'AFFECT_DINNER', open: true }
      ]
    },
    { id: 'g7b', title: '七年級下學期', pages: [] },
    { id: 'g8a', title: '八年級上學期', pages: [] },
    { id: 'g8b', title: '八年級下學期', pages: [] },
    { id: 'g9a', title: '九年級上學期', pages: [] },
    { id: 'g9b', title: '九年級下學期', pages: [] }
  ]
};
