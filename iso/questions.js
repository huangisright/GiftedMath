/* 金門有多大？各節要收的題目。
 * kind: text 文字、choice 單選（options），任何一題都可以附照片（photo: true）。
 * key: true 是學習單的【四】關鍵問題，老師頁會算出每個選項幾個人。
 * 改題目只要改這個檔；id 不要改，改了舊的回答會對不上。 */
window.ISO_QUESTIONS = (function () {
  var KEY2 = ['算', '不算'];
  var FEEDBACK = [
    { id: 'fb_work', kind: 'choice', label: '回饋', prompt: '這節課的工作區，我是：',
      options: ['自己做出來', '和同學討論後做出來', '看了提示才做出來', '還沒做出來'] },
    { id: 'fb_key', kind: 'text', label: '回饋', prompt: '關鍵問題，下課前你的答案有沒有改？為什麼？' },
    { id: 'fb_more', kind: 'text', label: '回饋', prompt: '今天還想再算一次、或還沒想通的地方：' }
  ];
  function mod(id, title, sub, qs) { return { id: id, title: title, sub: sub, questions: qs.concat(FEEDBACK) }; }
  return [
    mod('M1', '誰比較早到校？', 'M1 上學等時圈', [
      { id: 'm1_1', kind: 'text', label: '【一】', prompt: '直直走 10 分鐘的圓，半徑是幾格？' },
      { id: 'm1_2', kind: 'text', label: '【二】', prompt: '沿街走剛好 10 分鐘的路口，排成什麼樣子？', photo: true },
      { id: 'm1_3', kind: 'text', label: '【三】', prompt: '圓上正東北方的那一點，沿街走要幾分鐘？是直直走的幾倍？' },
      { id: 'm1_4', kind: 'choice', key: true, label: '【四】關鍵問題', options: KEY2,
        prompt: '電腦隨機取了 1000 個路口，剛好 10 分鐘的都排在同一個形狀上。這樣算不算已經知道，沿街走 10 分鐘的範圍一定是這個形狀？', reason: true },
      { id: 'm1_5', kind: 'text', label: '【五】工作區', prompt: '小安和小傑誰比較近、誰比較早到？有溪的時候，10 分鐘的範圍和第 1 頁哪裡不一樣？為什麼？', photo: true },
      { id: 'm1_t1', kind: 'text', label: '★ 觀察', prompt: '直直走和沿街走的範圍，面積各是多少？沿街走的是直直走的幾分之幾？' },
      { id: 'm1_t2', kind: 'text', label: '★★ 猜想', prompt: '沿街走 20 分鐘、30 分鐘的範圍，是 10 分鐘的幾倍大？你猜的規律是？' },
      { id: 'm1_t3', kind: 'text', label: '★★★ 證明', prompt: '只能沿街走時，到 P、Q 一樣遠的地方在哪裡？為什麼？', photo: true }
    ]),
    mod('M2', '錯過一班會怎樣？', 'M2 搭上公車', [
      { id: 'm2_1', kind: 'text', label: '【一】', prompt: '在第 2 站下車，還能走幾分鐘？走得到幾公尺？' },
      { id: 'm2_2', kind: 'text', label: '【二】', prompt: '12 分鐘內能到的地方長什麼樣子？', photo: true },
      { id: 'm2_3', kind: 'text', label: '【三】', prompt: '錯過這班車、下一班要等 30 分鐘，範圍變成什麼樣子？' },
      { id: 'm2_4', kind: 'choice', key: true, label: '【四】關鍵問題', options: KEY2,
        prompt: '電腦模擬 1000 個人隨機到站，平均等了大約 30 分鐘。這樣算不算已經知道「平均要等半小時」？為什麼剛好是 30？', reason: true },
      { id: 'm2_5', kind: 'text', label: '【五】工作區', prompt: '20 分鐘的範圍，邊界每一段是在哪一站下車走過去的？第 2 站正北方 1 公里，最快幾分鐘？', photo: true },
      { id: 'm2_t1', kind: 'text', label: '★ 觀察', prompt: '加上公車以後，20 分鐘的範圍還是 10 分鐘的那個倍數嗎？為什麼？' },
      { id: 'm2_t2', kind: 'text', label: '★★ 猜想', prompt: '只搭 3 路平均要等多久？兩條都能搭呢？為什麼兩條路線錯開比較好？' },
      { id: 'm2_t3', kind: 'text', label: '★★★ 證明', prompt: '兩個空檔 a、b 分鐘，隨機到站平均要等多久？為什麼不會少於平均班距的一半？', photo: true }
    ]),
    mod('M3', '怎麼走最快？', 'M3 建功嶼', [
      { id: 'm3_1', kind: 'text', label: '【一】', prompt: '轉折點在 0、300、600 公尺，總共各要幾分鐘？' },
      { id: 'm3_2', kind: 'text', label: '【二】', prompt: '哪個最快？直直走會不會更快？最快的轉折點大概在哪裡？' },
      { id: 'm3_3', kind: 'text', label: '【三】', prompt: '灘地和堤岸一樣好走、或非常非常難走，最快的轉折點各跑到哪裡？' },
      { id: 'm3_4', kind: 'choice', key: true, label: '【四】關鍵問題', options: KEY2,
        prompt: '電腦每隔 1 公尺試一次，找到最快的轉折點。這樣算不算已經知道「最快的路有什麼規律」？', reason: true },
      { id: 'm3_5', kind: 'text', label: '【五】工作區', prompt: '最快的那條路上的兩段，和「80 比 40」有什麼關係？你的理由是？', photo: true },
      { id: 'm3_t1', kind: 'text', label: '★ 觀察', prompt: '堤岸改騎腳踏車（每分鐘 120 公尺），最快的轉折點往哪裡移？' },
      { id: 'm3_t2', kind: 'text', label: '★★ 猜想', prompt: '「分界線上那一股 ÷ 斜邊」在堤岸和灘地各是多少？你猜的規律是？' },
      { id: 'm3_t3', kind: 'text', label: '★★★ 證明', prompt: '一整排人同時出發，灘地裡最前面一排為什麼是一條直線？它怎麼說明 ★★ 的規律？', photo: true }
    ]),
    mod('M4', '誰先到？', 'M4 誰先到', [
      { id: 'm4_1', kind: 'text', label: '【一】', prompt: '你找的 P 點，到甲、到乙各幾公分？' },
      { id: 'm4_2', kind: 'text', label: '【二】', prompt: '兩輛車同時到的地點，排成什麼樣子？為什麼？' },
      { id: 'm4_3', kind: 'text', label: '【三】', prompt: '甲的車速是乙的 2 倍，同時到的地點跑到哪裡？你的猜測是？' },
      { id: 'm4_4', kind: 'choice', key: true, label: '【四】關鍵問題', options: KEY2,
        prompt: '電腦隨機檢查 1000 個地點，圈起來的點都落在同一條曲線附近。這樣算不算已經知道分界長什麼樣子？', reason: true },
      { id: 'm4_5', kind: 'text', label: '【五】工作區', prompt: '相距 3 公里、甲的車速是乙的 2 倍，分界是什麼形狀？中心在哪裡、離乙多遠？理由是？', photo: true },
      { id: 'm4_t1', kind: 'text', label: '★ 觀察', prompt: '車速比 3、相距 4 公里，分界和甲乙連線交在哪兩點？車速比接近 1 時會怎樣？' },
      { id: 'm4_t2', kind: 'text', label: '★★ 猜想', prompt: '車速一樣、乙先等 2 分鐘，什麼不會變？等 3 分鐘、4 分鐘呢？' },
      { id: 'm4_t3', kind: 'text', label: '★★★ 證明', prompt: '相距 d、車速比 k，證明分界的形狀，並寫出中心離乙多遠、半徑多少。', photo: true },
      { id: 'm4_7', kind: 'text', label: '【七】反過來想', prompt: '要怎麼安排，兩邊花的時間一樣的地點才會排成直線、圓、射線、拋物線、橢圓？挑你做出來的寫。', photo: true }
    ]),
    mod('M5', '烈嶼有多遠？', 'M5 金門大橋', [
      { id: 'm5_1', kind: 'text', label: '【一】', prompt: '通車後從金城車站到東林，你的路線和分鐘數：' },
      { id: 'm5_2', kind: 'text', label: '【二】', prompt: '到東林最快幾分鐘？你怎麼知道沒有更快的路？' },
      { id: 'm5_3', kind: 'text', label: '【三】', prompt: '大橋封閉、要搭船，到東林變成幾分？最快的路線改走哪裡？' },
      { id: 'm5_4', kind: 'choice', key: true, label: '【四】關鍵問題', options: KEY2,
        prompt: '大橋封閉時，電腦隨機試了 1000 次，找到最短的一條。這樣算不算已經知道，最短就是這麼多？', reason: true },
      { id: 'm5_5', kind: 'text', label: '【五】工作區', prompt: '大橋封閉那天，烈嶼 8 個地點最快各幾分？每一個為什麼沒有更快的路？', photo: true },
      { id: 'm5_t1', kind: 'text', label: '★ 觀察', prompt: '通車後哪個地點省最多時間、哪個最少？為什麼是它們？' },
      { id: 'm5_t2', kind: 'text', label: '★★ 猜想', prompt: '金烈幹線隨機到站平均要等幾分鐘？比半個班距多還是少？對搭公車的人，烈嶼變近了嗎？' },
      { id: 'm5_t3', kind: 'text', label: '★★★ 證明', prompt: '怎麼保證沒有更快的路被漏掉？分鐘數可以是負的時候，理由還成立嗎？', photo: true }
    ]),
    mod('M6', '金門離哪裡比較近？', 'M6 時間地圖', [
      { id: 'm6_1', kind: 'text', label: '【一】', prompt: '你把廈門、台北、烈嶼東林放在時間地圖的哪裡？', photo: true },
      { id: 'm6_2', kind: 'text', label: '【二】', prompt: '在時間地圖上，哪些地方被拉近了、哪些被推遠了？' },
      { id: 'm6_3', kind: 'text', label: '【三】', prompt: '颱風天、大橋封閉的那一天，時間地圖會變成什麼樣子？' },
      { id: 'm6_4', kind: 'choice', key: true, label: '【四】關鍵問題', options: ['一定', '不一定'],
        prompt: '在普通地圖上，經過乙地再到丙地不會比直接到丙地近。在時間地圖上，這件事還一定成立嗎？', reason: true },
      { id: 'm6_5', kind: 'text', label: '【五】工作區', prompt: '哪個地方變形最大？你怎麼定義「變形多大」？', photo: true },
      { id: 'm6_t1', kind: 'text', label: '★ 觀察', prompt: '加上等候和報到，廈門和台北誰變近了？' },
      { id: 'm6_t2', kind: 'text', label: '★★ 猜想', prompt: '你定義的「變形多大」，什麼樣的地方最大、什麼樣的地方最小？' },
      { id: 'm6_t3', kind: 'text', label: '★★★ 證明', prompt: '為什麼甲、乙、丙、丁四個點不可能畫在同一張平面地圖上？', photo: true }
    ]),
    { id: 'FIELD', title: '建功嶼實地', sub: '建功嶼退潮實測', questions: [
      { id: 'f_speed', kind: 'text', label: '速度實測', prompt: '我們這一組：步道每分鐘幾公尺、灘地每分鐘幾公尺？步道速度 ÷ 灘地速度 ＝？', photo: true },
      { id: 'f_gps', kind: 'text', label: 'GPS 軌跡', prompt: '實際走的路線，和你猜的最快路線一樣嗎？哪裡不一樣？', photo: true },
      { id: 'f_tide', kind: 'text', label: '觀察潮位', prompt: '步道隨潮位露出多少？你注意到什麼？', photo: true },
      { id: 'f_ask', kind: 'text', label: '回教室驗證', prompt: '今天有沒有什麼讓你想再算一次、或再量一次的？' }
    ] },
    { id: 'FINAL', title: '我的金門有多大？', sub: '成果', questions: [
      { id: 'fin_a3', kind: 'text', label: 'A3', prompt: '把整張 A3 拍清楚上傳。地圖上不要有門牌。這一格可以不寫字。', photo: true },
      { id: 'fin_ans', kind: 'text', label: '② 我的金門有多大', prompt: '用＿＿，＿＿分鐘內，我的金門到得了＿＿；到不了＿＿。這個答案在什麼時候會變？' },
      { id: 'fin_why', kind: 'text', label: '③ 為什麼會這樣', prompt: '你挑的形狀或變化，和你的理由。' },
      { id: 'fin_was', kind: 'text', label: '④ 原本以為……後來發現……', prompt: '我原本以為……讓我改變想法的是……' }
    ] }
  ];
})();
