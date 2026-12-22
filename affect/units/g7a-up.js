/* 優心手札｜七上 單元＋：那個標準是誰訂的（完美主義）
 * 題目照紙本〈情意單元＋ 完美主義學習單_那個標準是誰訂的〉；題目 id 不要改。 */
window.YOUXIN_G7A_UP = {
  id: 'G7A-UP',
  title: '那個標準是誰訂的',
  unit: '單元＋　完美主義',
  sub: '優心手札｜單元＋ 那個標準是誰訂的',
  noPublic: true,
  credit: '影片：公視《少年願望事務所》、TED〈Our dangerous obsession with perfectionism is getting worse〉Thomas Curran（可開繁中字幕）。',
  segments: [
    { n: 1, must: true, vid: 'QWO2FsXVfTo', parts: [[0, 409]], src: 'whole', title: '青少年不愛認輸？', note: '少年願望事務所 第二季 EP20 精華（6:49）。排名量的是「那件事」還是「我」？', qs: '〔二〕' },
    { n: 2, must: false, vid: 'fIDMV_JKRdY', parts: [[0, 500]], src: 'whole', title: '為求關注竟改成績單', note: '少年願望事務所 第二季 EP07 精華（8:20）。他改的不是分數，是想被看見。題材較重，不點名分享。', qs: '〔三〕〔四〕' },
    { n: 3, must: false, vid: 'lFG1b1-EsW8', parts: [[388, 496]], src: 'transcript', title: 'TED：約翰的故事', note: '6:28 起：成績很好，卻總把成功看成失敗；爬上山頂又被打下來。', qs: '〔一〕之後' },
    { n: 4, must: false, vid: 'lFG1b1-EsW8', parts: [[520, 564]], src: 'transcript', title: 'TED：三種完美主義', note: '8:40 起：對自己的、覺得別人要求的、要求別人的。第二種就是「那把尺是別人訂的」。', qs: '〔三〕' }
  ],
  sections: [
    { id: 's0', title: '〔回收〕上次答應自己的那件事', when: '', lead: '翻回上一張學習單的〔帶走〕。' },
    { id: 's1', title: '〔一〕一個自己的現場', when: '',
      lead: '想一件最近的事——明明做完了、也做得不差，卻不開心；或是一直改、一直拖，遲遲不肯交出去。想不到的話：有沒有一次，明明知道答案，卻沒有舉手？\n只寫發生了什麼、做了什麼。不寫事後覺得自己應該怎樣。' },
    { id: 's2', title: '〔二〕兩種句子', when: '片段 1', tag: 'share',
      lead: '下面八句，都是沒達到標準的時候會說的話。每一句後面，接得下「所以下次＿＿＿」嗎？接得下，選 ○；接不下去、只接得下「所以我很爛」，選 ✕；吵不出結果，選 ？' },
    { id: 's3', title: '〔三〕一個問題：這把尺是誰訂的？', when: '', tag: 'teacher',
      lead: '每一次不開心，後面都有一把尺。先把它寫成一句完整的話：要＿＿＿，才算＿＿＿。\n再問：這把尺是誰訂的？\nＡ 外面真的有這條規定　Ｂ 某個人說過的話\nＣ 比出來的（跟別人，或跟以前的自己）　Ｄ 我自己想的，或想不起來從哪來' },
    { id: 's4', title: '〔四〕回頭讀自己那一件', when: '' },
    { id: 's5', title: '〔帶走〕這一週', when: '',
      lead: '本週任務：挑一件事，用〔四〕④改寫過的那把尺——做到了，就停下來，交出去。\n期末搬進《個人使用說明書》：「對自己的期待」←〔四〕④改寫過的那把尺（連同原本那把，和它是誰訂的）。' }
  ],
  questions: [
    { id: 'p1', sec: 's0', kind: 'choice', label: '〔回收〕', prompt: '上次答應自己的那件事：', options: ['做了', '做了一半', '沒做'], reason: true, reasonLabel: '發生了什麼？（一句話就好）' },
    { id: 'p2', sec: 's1', kind: 'text', label: '〔一〕①', prompt: '那是什麼事？' },
    { id: 'p3', sec: 's1', kind: 'text', label: '〔一〕②', prompt: '結果是什麼樣子？（分數、做到哪裡、交了沒）' },
    { id: 'p4', sec: 's1', kind: 'text', label: '〔一〕③', prompt: '當時心裡對自己說了什麼？原封不動寫下來，不要修飾。' },
    { id: 'p5', sec: 's1', kind: 'text', label: '〔一〕④', prompt: '接著做了什麼？' },
    { id: 'p6', sec: 's2', kind: 'sort', label: '〔二〕', prompt: '接得下「所以下次」嗎？', options: ['○ 接得下', '✕ 接不下', '？ 吵不出結果'],
      items: ['這份報告第三段的例子還不夠清楚。', '我怎麼連這種題目都會錯。', '我就是沒有藝術天分。', '這次我只複習了兩天，不夠。', '我粗心。', '我應該要考一百分的。', '再這樣下去，我什麼都做不好。', '這張圖的比例還要再調。'] },
    { id: 'p7', sec: 's2', kind: 'text', label: '〔二〕', prompt: '接得下的那幾句，量的是什麼？接不下的那幾句，量的又是什麼？' },
    { id: 'p8', sec: 's2', kind: 'choice', label: '〔二〕', prompt: '回到〔一〕③那句話：接得下「所以下次」嗎？', options: ['接得下', '接不下', '說不上來'] },
    { id: 'p9', sec: 's3', kind: 'sort', label: '〔三〕', prompt: '先在別人的事情上練。四個人，四把尺：', options: ['量事', '量人'],
      items: ['段考全班第二名，回家悶了一整晚——上次是第一名。', '美術作業畫到一半，覺得跟腦中的樣子不像，撕掉重畫三次，最後遲交。', '科展組員說「這樣可以交了」，他堅持改到半夜：「在資優班，做出來的東西就要讓人看得出來。」', '作文比賽規定 800 字以上，她寫了 760 字，被退件。她說：「我果然什麼都做不好。」'],
      fields: ['那把尺：要＿＿，才算＿＿', '誰訂的（Ａ／Ｂ／Ｃ／Ｄ）'] },
    { id: 'p10', sec: 's3', kind: 'text', label: '〔三〕', prompt: '四題裡面，哪一題的尺本身沒有錯？那一題錯在哪裡？' },
    { id: 'p11', sec: 's4', kind: 'rows', label: '〔四〕①', prompt: '回到〔一〕那件事。當時用的是哪一把尺：', fields: ['要', '才算'] },
    { id: 'p12', sec: 's4', kind: 'choice', label: '〔四〕②', prompt: '這把尺是誰訂的？', options: ['Ａ 外面的規定', 'Ｂ 某個人說過', 'Ｃ 比出來的', 'Ｄ 自己想的'], reason: true, reasonLabel: '如果是 Ｂ 或 Ｃ：是誰？' },
    { id: 'p13', sec: 's4', kind: 'text', label: '〔四〕③', prompt: '再讀一次〔一〕③那句話。同一件事如果發生在最好的朋友身上，你會對他說同一句嗎？會說什麼？' },
    { id: 'p14', sec: 's4', kind: 'text', label: '〔四〕④', prompt: '把這把尺改寫一次。標準可以一樣高，只要寫清楚做到什麼就算數：做到＿＿＿＿，就算數。', hint: '檢查：別人拿這句話來看，判斷得出做到了沒有嗎？判斷不出來，就再寫清楚一點。' },
    { id: 'p15', sec: 's5', kind: 'rows', label: '〔帶走〕', prompt: '交出去之後：', fields: ['交之前，以為會發生什麼？', '真的發生了什麼？'] }
  ]
};
if (window.ISO_QUESTIONS) window.ISO_QUESTIONS.push(window.YOUXIN_G7A_UP);
