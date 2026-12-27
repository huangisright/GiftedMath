/* 優心手札｜七上 IGP 會議：換我說
 * 頁面是 igp.html（?s 是學生填寫，不加是老師的會議畫面）。題目 id 不要改。
 * 每一題的 choice 是學生選的呈現方式（modes 的 id，不要改；畫面上的名稱是 label）。前兩種都由學生自己講，文字只是輔助。
 * text 是寫的內容。
 * 有 fields 的題目，text 存成一行一格：「格名：內容」。 */
window.YOUXIN_G7A_IGP = {
  id: 'G7A-IGP',
  title: 'IGP 會議：換我說',
  sub: '優心手札｜IGP 會議：換我說',
  noPublic: true,
  segments: [], sections: [],
  modes: [
    { id: '顯示文字', label: '我來講，畫面放文字', note: '由你來說，你寫的字會放在畫面上輔助，家長和老師都看得到。寫重點就好。', ph: '寫重點，一兩句就好' },
    { id: '我自己講', label: '我來講，畫面只有題目', note: '由你來說，畫面上只有題目。下面寫的是你的小抄，不會投出來。', ph: '寫幾個關鍵字就好，也可以空著' },
    { id: '不呈現', label: '不呈現', note: '會議畫面上不會有這一題，也不會寫你選了不呈現。只有你和老師看得到。', ph: '' }
  ],
  questions: [
    { id: 'gain', kind: 'text', label: '收穫', title: '這學期最有收穫的一件事', prompt: '哪一件事讓你覺得「還好有做」？做了什麼，後來哪裡不一樣？',
      hint: '寫一件真的發生過的事，任何一堂課、比賽、活動都可以。' },
    { id: 'stuck', kind: 'text', label: '卡住', title: '這學期卡住的地方', prompt: '哪一件事讓你卡住？你怎麼處理，現在到哪裡了？',
      hint: '還沒解決也可以寫。' },
    { id: 'goal', kind: 'text', label: '目標', title: '下學期想做到的一件事', prompt: '選一件就好，再寫第一步要做什麼。', fields: ['我想做到', '第一步'],
      hint: '寫成看得出有沒有做到的樣子：「每週弄懂一題錯題」比「更認真」清楚。' },
    { id: 'help', kind: 'text', label: '幫忙', title: '希望大人怎麼幫我', prompt: '想請老師做的、想請爸媽做的，都可以。不希望他們做的也可以寫。',
      hint: '例如：「我說還在想的時候，先不要告訴我答案。」' }
  ]
};
if (window.ISO_QUESTIONS) window.ISO_QUESTIONS.push(window.YOUXIN_G7A_IGP);
