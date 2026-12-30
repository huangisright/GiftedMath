/* 優心手札｜七上 IGP 會議：換我說
 * 頁面是 igp.html（?s 是學生填寫，不加是老師的會議畫面）。題目 id 不要改。
 * 每一題的 choice 是學生選的呈現方式（modes 的 id，不要改；畫面上的名稱是 label）。四題都要談，差別只在畫面有沒有文字引導。
 * 2026-12-28 拿掉第三種「不呈現」；存過的舊回答當成還沒選，內容不會投出來。
 * text 是寫的內容。
 * 有 fields 的題目，text 存成一行一格：「格名：內容」。 */
window.YOUXIN_G7A_IGP = {
  id: 'G7A-IGP',
  title: 'IGP 會議：換我說',
  sub: '優心手札｜IGP 會議：換我說',
  noPublic: true,
  segments: [], sections: [],
  modes: [
    { id: '顯示文字', label: '放文字，邊看邊講', note: '你寫的字會放在畫面上引導你講，家長和老師都看得到。寫重點就好。', ph: '寫重點，一兩句就好' },
    { id: '我自己講', label: '不放文字，自由發揮', note: '畫面上只有題目，讓大家知道你在講哪一題，內容由你自由發揮。下面可以打自己的草稿，不會投出來，只有你和老師看得到。', ph: '寫幾個關鍵字就好，也可以空著' }
  ],
  questions: [
    { id: 'gain', kind: 'text', label: '收穫', title: '這學期，我最有收穫的事', prompt: '哪一件事讓你覺得「還好有做」？做了什麼，後來哪裡不一樣？',
      hint: '寫一件真的發生過的事，任何一堂課、比賽、活動都可以。' },
    { id: 'stuck', kind: 'text', label: '卡住', title: '這學期，我卡住的地方', prompt: '哪一件事讓你卡住？你怎麼處理，現在到哪裡了？',
      hint: '還沒解決也可以寫。' },
    { id: 'goal', kind: 'text', label: '目標', title: '下學期，我想做到的事', prompt: '選一件就好，再寫第一步要做什麼。', fields: ['我想做到', '第一步'], names: { '第一步': '第一步，我會' },   // fields 是存檔用的格名，不要改；names 是畫面上的名稱
     
      hint: '寫成看得出有沒有做到的樣子：「每週弄懂一題錯題」比「更認真」清楚。' },
    { id: 'help', kind: 'text', label: '幫忙', title: '希望大家這樣幫我', prompt: '想請老師、爸媽或同學做什麼？不希望他們做的也可以寫。',
      hint: '例如：「我說還在想的時候，先不要告訴我答案。」' },
    /* free：選填，不選呈現方式，不進會議畫面，只有本人和老師看得到 */
    { id: 'free', kind: 'text', free: true, label: '其他', title: '其他想法或回饋', prompt: '還有什麼想說的？對這學期的課、對老師、對會議的想法都可以。',
      hint: '可以不寫。只有你和老師看得到，不會出現在會議畫面上。' }
  ]
};
if (window.ISO_QUESTIONS) window.ISO_QUESTIONS.push(window.YOUXIN_G7A_IGP);
