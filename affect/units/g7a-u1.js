/* 優心手札｜七上 單元一：量得出來的那一半
 * 題目照紙本〈情意單元一 認識資優學習單_量得出來的那一半〉；題目 id 不要改。 */
window.YOUXIN_G7A_U1 = {
  id: 'G7A-U1',
  title: '量得出來的那一半',
  unit: '單元一　認識資優',
  sub: '優心手札｜單元一 量得出來的那一半',
  noPublic: true,
  credit: '影片：志祺七七、公視《少年願望事務所》。延伸：《誰來晚餐》楊理博那集已是手札的另一頁。',
  segments: [
    { n: 1, must: true, vid: 'i5L3wiIpV5M', parts: [[0, 82]], src: 'transcript', title: '說到資優生，會想到什麼？', note: '志祺七七〈資優生都超聰明，但超難相處？〉開頭：聰明、難相處、資源多、「你不是資優生嗎？」', qs: '〔二〕' },
    { n: 2, must: false, vid: 'i5L3wiIpV5M', parts: [[422, 510]], src: 'transcript', title: '資優生背的期待和標籤', note: '同一支 7:02 起：升學壓力、相對剝奪感、「自視甚高」的刻板印象。', qs: '〔二〕②' },
    { n: 3, must: false, vid: 'wH6xRVDMmmg', parts: [[0, 174]], src: 'whole', title: '爸媽愛拿成績比較', note: '少年願望事務所 EP02（2:54）。家長版的「別人說的那一句話」。', qs: '〔一〕〔二〕' },
    { n: 4, must: false, vid: 'uVXP9JMn-Rs', parts: [[0, 31]], src: 'whole', title: '資優生也被貼標籤？', note: '少年願望事務所 第二季 EP12 預告（0:31），這一集整集在談資優生。', qs: '〔二〕開場' }
  ],
  sections: [
    { id: 's0', title: '〔開場〕這學期會發生什麼', when: '',
      lead: '這學期每一次上課，都會有一兩格搬進期末的《個人使用說明書》，那是一份自己寫的、關於「該怎麼跟你相處」的說明書。' },
    { id: 's1', title: '〔一〕別人說的那一句話', when: '',
      lead: '別人知道你在資優班之後，跟你說過的一句話。寫他原本的話，不要改寫得比較好聽，也不要先評論他是什麼意思。羨慕的、酸的、開玩笑的、期待的，都算。' },
    { id: 's2', title: '〔二〕別人怎麼講這件事', when: '片段 1',
      lead: '影片〈資優生超難相處？〉、老師說的、自己聽過的都可以。回頭看〔一〕那句話。' },
    { id: 's3', title: '〔三〕兩堆', when: '', tag: 'teacher',
      lead: '這一拍只有一個動作：把描述一個人的句子分成兩堆，量得出來的，和量不出來的。' },
    { id: 's4', title: '〔四〕如果他真的認識你', when: '' },
    { id: 's5', title: '〔帶走〕這禮拜，和使用說明書', when: '', tag: 'teacher',
      lead: '這禮拜的任務：觀察班上同學的優點，每個人至少三點，記在小卡上。其中至少一點，要是「量不出來」的那一堆。' }
  ],
  questions: [
    { id: 'a1', sec: 's1', kind: 'text', label: '〔一〕①', prompt: '那句話是誰說的？他說了什麼？（寫原話）' },
    { id: 'a2', sec: 's1', kind: 'text', label: '〔一〕②', prompt: '當下心裡想什麼？（沒說出口的那一句）' },
    { id: 'a3', sec: 's1', kind: 'text', label: '〔一〕③', prompt: '實際回了什麼？' },
    { id: 'a4', sec: 's2', kind: 'text', label: '〔二〕①', prompt: '聽過的說法裡，有哪幾句跟〔一〕那句話很像？' },
    { id: 'a5', sec: 's2', kind: 'text', label: '〔二〕②', prompt: '這些說法有一個共通點：它們都在講什麼？都沒有在講什麼？' },
    { id: 'a6', sec: 's3', kind: 'sort', label: '〔三〕①', prompt: '把下面八句分進兩堆。', options: ['量得出來', '量不出來'],
      items: ['他數學段考考 98 分。', '他學新東西比別人快。', '他不喜歡事情做到一半。', '他智力測驗的分數在前百分之三。', '他被誤會的時候不會解釋。', '他一個人做比較有效率。', '他很在乎公不公平。', '他一個禮拜練球五天。'] },
    { id: 'a7', sec: 's3', kind: 'text', label: '〔三〕②', prompt: '資優鑑定量的是哪幾句？' },
    { id: 'a8', sec: 's3', kind: 'text', label: '〔三〕③', prompt: '期末那份《個人使用說明書》要寫的，是哪幾句？' },
    { id: 'a9', sec: 's3', kind: 'text', label: '〔三〕④', prompt: '如果只看「量得出來」那一堆，會漏掉這個人的什麼？' },
    { id: 'a10', sec: 's4', kind: 'text', label: '〔四〕①', prompt: '〔一〕那句話，講的是哪一堆的事？' },
    { id: 'a11', sec: 's4', kind: 'text', label: '〔四〕②', prompt: '如果說那句話的人真的認識你，希望他會說什麼？', hint: '不是「你希望他稱讚你什麼」，是「你希望他看見什麼」。這兩個不一樣。' },
    { id: 'a12', sec: 's4', kind: 'rows', label: '〔四〕③', prompt: '兩件事，各寫一件就好。', fields: ['有一件事，做起來比多數人快', '有一件事，做起來比多數人慢，或比多數人辛苦'] },
    { id: 'a13', sec: 's5', kind: 'rows', label: '〔帶走〕②', prompt: '這一張裡有兩格，學期末會搬進《個人使用說明書》：', fields: ['搬去「自己的特質」', '搬去「別人最常誤解我的事」'] }
  ]
};
if (window.ISO_QUESTIONS) window.ISO_QUESTIONS.push(window.YOUXIN_G7A_U1);
