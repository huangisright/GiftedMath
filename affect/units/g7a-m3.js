/* 優心手札｜七上 期末三節 第三節：我怎麼跟人相處（情緒與溝通）
 * 有 col 的題目，答案會直接變成《個人使用說明書》的那一欄。題目 id 不要改。 */
window.YOUXIN_G7A_M3 = {
  id: 'G7A-M3',
  title: '說明書第三節：怎麼跟我相處',
  unit: '期末三節　第三節',
  sub: '優心手札｜說明書 第三節 怎麼跟我相處',
  noPublic: true,
  credit: '影片：ME美醫誌〈路怒症需要治療嗎？〉、公視《少年願望事務所》EP44 精華。',
  segments: [
    { n: 1, must: true, vid: 'azR9iv-TJdQ', parts: [[125, 175]], src: 'transcript', title: '平常很穩，一開車就變', note: '2:05 起：從情緒上來到做出反應，中間那一格是空的。', qs: '〔一〕' },
    { n: 2, must: true, vid: 'zSb2KKH9Ye4', parts: [[0, 198]], src: 'whole', title: '一句話就讓孩子爆炸', note: '少年願望事務所 EP44 精華（3:18）。同一句話，想說的跟收到的不一樣。', qs: '〔二〕' }
  ],
  sections: [
    { id: 's1', title: '〔一〕中間那一格', when: '片段 1',
      lead: '情緒不是要被關掉的東西，它在提醒：有件事對自己很重要。先把那件事說出來：\n我覺得＿＿＿，因為＿＿＿對我來說很重要。' },
    { id: 's2', title: '〔二〕想說的，跟收到的', when: '片段 2',
      lead: '收訊息的人手上只有那幾個字。打字的人腦袋裡的——語氣、原因、要他做什麼——他都看不到。' },
    { id: 's3', title: '〔三〕搬進說明書', when: '', tag: 'class',
      lead: '這五格會直接放進你的說明書。寫完，每一格做一次「換一個人測試」。' }
  ],
  questions: [
    { id: 'e1', sec: 's1', kind: 'rows', label: '〔一〕①', prompt: '最近一次情緒上來的那一次（只寫發生了什麼、做了什麼，不檢討）：', fields: ['發生了什麼', '我做了什麼、說了什麼'] },
    { id: 'e2', sec: 's1', kind: 'rows', label: '〔一〕②', prompt: '用句型讀一次：', fields: ['我覺得', '因為＿＿對我來說很重要'] },
    { id: 'e3', sec: 's2', kind: 'sort', label: '〔二〕①', prompt: '每一則，傳的人可能想說什麼？收的人可能收到什麼？',
      items: ['「喔。」', '「這題很簡單啊。」', '（已讀，沒有回）'], fields: ['傳的人可能想說', '收的人可能收到'] },
    { id: 'n1', sec: 's3', kind: 'text', col: 'impatient', label: '說明書｜什麼事讓我沒耐心', prompt: '什麼樣的事、什麼樣的時候，我會開始沒耐心？那時候別人看得到我有什麼樣子？',
      hint: '〔一〕那件事可以搬過來。寫一個看得到的樣子：「我會開始一直按筆」比「我會不耐煩」好懂。' },
    { id: 'n2', sec: 's3', kind: 'text', col: 'mine', label: '說明書｜我的地雷跟底限', prompt: '地雷：踩到我會爆的事。底限：怎樣都不行的事。踩到了，怎麼做比較好？',
      hint: '〔一〕②「對我來說很重要」的那件事，常常就是地雷的另一面。' },
    { id: 'n3', sec: 's3', kind: 'text', col: 'comm', label: '說明書｜我的溝通指南', prompt: '跟我說話時，怎樣我比較收得到？如果有人對我說＿＿＿，我希望他知道＿＿＿。' },
    { id: 'n4', sec: 's3', kind: 'text', col: 'help', label: '說明書｜我喜歡怎麼被幫助', prompt: '我卡住的時候，希望別人怎麼做？不希望別人怎麼做？',
      hint: '「直接告訴我答案」「先不要講，讓我自己想五分鐘」「問我要不要幫忙」都是答案。' },
    { id: 'n5', sec: 's3', kind: 'text', col: 'quote', label: '說明書｜一句鼓勵自己的話', prompt: '一句會讓你再撐一下的話。這學期讀到、聽到、自己寫過的都可以，寫出處。' }
  ]
};
if (window.ISO_QUESTIONS) window.ISO_QUESTIONS.push(window.YOUXIN_G7A_M3);
