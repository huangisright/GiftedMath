/* TRML 學生 Google 登入（2026-12-10）
 * 有隊伍／姓名／代碼欄的學生頁（競速、個人、團體、我的分析、詳解）都載入這支，放在 config.js 後面。
 * 第一次：按「用 Google 帳號登入」→ 後端在名單裡找不到這個信箱 → 學生選隊伍、姓名，輸入自己的分析密碼 → 連結（寫進 roster 的 email 欄）。
 * 之後：按一次 Google 登入（同一台裝置會記住），隊伍姓名自動選好，不用代碼。
 * 連結好以後，這頁送出的每個 POST 都帶 gtok（Google ID token），後端用它認人、蓋掉隊伍姓名代碼；
 *   這些 POST 一律送 Apps Script（Cloudflare 不認得 gtok）。
 * 沒登入的人照舊用代碼，什麼都不變。用獨立的 Firebase app 名稱，不會沿用老師頁或探索島的登入。 */
(function(){
'use strict';
var C=window.TRML_CONFIG||{};
var API=C.apiUrl||'', GAS=C.gasUrl||C.apiUrl||'';
if(!API) return;
var FB_CFG={apiKey:"AIzaSyADSoa44HY5q0mM42Ezuomw5FmnFRA5JRM",authDomain:"giftedmath-island.firebaseapp.com",projectId:"giftedmath-island",appId:"1:12080862626:web:67b6a3d714ba46bfc20efb"};
var FBV='https://www.gstatic.com/firebasejs/11.0.2/';
var KEY='trml-g';
var FB=null, ME=null, bar=null, autoGone=false;
var $=function(id){ return document.getElementById(id); };
function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
function lget(){ try{ return JSON.parse(localStorage.getItem(KEY)||'null'); }catch(e){ return null; } }
function lset(v){ try{ if(v) localStorage.setItem(KEY,JSON.stringify(v)); else localStorage.removeItem(KEY); }catch(e){} }

function fb(){
  if(!FB) FB=Promise.all([import(FBV+'firebase-app.js'),import(FBV+'firebase-auth.js')]).then(function(m){
    var app=m[0].initializeApp(FB_CFG,'trml-stu'); return {m:m[1],auth:m[1].getAuth(app)}; });
  return FB;
}
function token(){
  return fb().then(function(F){ return F.auth.authStateReady().then(function(){
    if(!F.auth.currentUser) throw new Error('Google 登入已經登出，請重新登入'); return F.auth.currentUser.getIdToken(); }); });
}
var _fetch=window.fetch.bind(window);
function gpost(body,n){ n=n||0;
  // Apps Script 偶爾把 POST 的回覆換成首頁資料（有 teams、sets）：同一份再送一次
  return _fetch(GAS,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body)}).then(function(r){ return r.json(); }).then(function(d){
    if(d&&d.teams&&d.sets){ if(n<3) return new Promise(function(res){ setTimeout(res,800*(n+1)); }).then(function(){ return gpost(body,n+1); }); throw new Error('伺服器回覆不完整，請再按一次'); }
    return d; });
}
/* 連結好之後：學生頁送出的 POST 自動帶上 Google 身分 */
window.fetch=function(url,opt){
  try{
    var u=String(url&&url.url||url);
    if(ME&&opt&&String(opt.method||'').toUpperCase()==='POST'&&typeof opt.body==='string'&&(u===API||u===GAS||(C.cfUrl&&u===C.cfUrl))){
      var b=JSON.parse(opt.body);
      if(b&&b.action&&!b.key) return token().then(function(t){
        b.gtok=t; b.team=ME.team; b.name=ME.name;
        var o={}; for(var k in opt) o[k]=opt[k]; o.body=JSON.stringify(b);
        return _fetch(GAS,o);
      });
    }
  }catch(e){}
  return _fetch(url,opt);
};

function css(){
  var s=document.createElement('style');
  s.textContent='#gbar{display:flex;flex-direction:column;gap:8px;padding-bottom:12px;margin-bottom:4px;border-bottom:1px dashed var(--line,#ccc)}'+
    '#gbar .gr{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center}#gbar .gok{color:var(--green,#2f7d4f);font-weight:700}'+
    '#gbar input{width:8em}#gbar .gsm{font-size:.9em}';
  document.head.appendChild(s);
}
function pinLabel(){ var p=$('pin'); return p?(p.closest('label')||p.parentNode):null; }
function lockForm(on){
  var t=$('team'), n=$('name'), p=$('pin'), pl=pinLabel();
  if(t) t.disabled=on; if(n) n.disabled=on;
  if(pl) pl.style.display=on?'none':'';
  if(p) p.value=on?'g':'';
}
function applyMe(){
  var t=$('team'), n=$('name'), tries=0;
  if(!t||!n) return;
  (function step(){
    if(!ME) return;
    var has=Array.prototype.some.call(t.options,function(o){ return o.value===ME.team; });
    if(!has){ if(++tries<75) setTimeout(step,200); else draw('err','名單上找不到「'+ME.team+'」這一隊，請找老師。'); return; }
    if(t.value!==ME.team){ t.disabled=false; t.value=ME.team; t.dispatchEvent(new Event('change')); }
    if(n.value!==ME.name){ n.disabled=false; n.value=ME.name; n.dispatchEvent(new Event('change')); }
    lockForm(true);
    try{ localStorage.setItem('trml-who',JSON.stringify({team:ME.team,name:ME.name})); }catch(e){}
    if(/(me|free)\.html$/.test(location.pathname)&&$('go')&&!autoGone){ autoGone=true; $('go').click(); }
  })();
}
function draw(state,msg){
  if(!bar) return;
  var h='';
  if(state==='bound') h='<div class="gr"><span class="gok">✓ 已用 Google 登入</span><b>'+esc(ME.team)+'・'+esc(ME.name)+'</b><span class="muted gsm">'+esc(ME.email)+'</span><button type="button" id="gOut">登出</button></div>'+
    '<div class="muted gsm">不是你？按「登出」，再用你自己的帳號登入。</div>';
  else if(state==='busy') h='<div class="muted">'+esc(msg||'Google 登入確認中…')+'</div>';
  else if(state==='bind') h='<div><b>第一次用這個 Google 帳號（'+esc(msg)+'）</b></div>'+
    '<div class="muted gsm">在下面選你的隊伍和姓名，再輸入你自己的<b>分析密碼</b>（4 碼，每個人不一樣；忘了問老師），按「連結」。只要做這一次，之後按 Google 登入就好。</div>'+
    '<div class="gr"><label class="f" for="gApin">分析密碼<input type="password" id="gApin" inputmode="numeric" autocomplete="off" spellcheck="false" placeholder="4 碼數字"></label>'+
    '<button type="button" class="primary" id="gBind">連結</button><button type="button" id="gOut">換帳號</button><span id="gMsg"></span></div>';
  else h='<div class="gr"><button type="button" class="primary" id="gIn">用 Google 帳號登入</button>'+
    '<span class="muted gsm">登入過一次，之後不用再選隊伍、打代碼。也可以照舊用下面的代碼。</span></div>'+
    (state==='err'&&msg?'<div class="err">'+esc(msg)+'</div>':'');
  bar.innerHTML=h;
  if($('gIn')) $('gIn').onclick=signIn;
  if($('gOut')) $('gOut').onclick=signOut;
  if($('gBind')){
    $('gBind').onclick=bind;
    $('gApin').addEventListener('keydown',function(e){ if(e.key==='Enter'&&!e.isComposing) bind(); });
  }
}
function who(){
  draw('busy');
  return token().then(function(t){ return gpost({action:'gWho',gtok:t}); }).then(function(d){
    if(!d||!d.ok) throw new Error(d&&d.error||'確認不了 Google 帳號');
    if(d.bound){ ME={email:d.email,team:d.team,name:d.name}; lset(ME); draw('bound'); applyMe(); }
    else { ME=null; lset(null); lockForm(false); draw('bind',d.email); }
  }).catch(function(e){ ME=null; lset(null); lockForm(false); draw('err',e.message); });
}
function signIn(){
  draw('busy','開啟 Google 登入視窗…');
  fb().then(function(F){ var p=new F.m.GoogleAuthProvider(); p.setCustomParameters({prompt:'select_account'}); return F.m.signInWithPopup(F.auth,p); })
  .then(who)
  .catch(function(e){ var c=String(e&&e.code||e&&e.message||e);
    draw('err',/popup-blocked/.test(c)?'瀏覽器擋了登入視窗：請允許彈出視窗後再按一次。':
      /popup-closed|cancelled/.test(c)?'登入視窗被關掉了，再按一次就好。':
      /not-supported|web-storage|internal-error/.test(c)?'這個瀏覽器不能用 Google 登入（常見於 LINE 裡直接開）：請改用 Safari 或 Chrome 開這一頁。':
      'Google 登入沒有完成：'+c); });
}
function signOut(){
  ME=null; lset(null); lockForm(false); autoGone=false;
  fb().then(function(F){ return F.m.signOut(F.auth); }).then(function(){ draw('out'); },function(){ draw('out'); });
}
function bind(){
  var t=$('team'), n=$('name'), a=$('gApin'), m=$('gMsg');
  if(!t.value||!n.value){ m.innerHTML='<span class="err">先在下面選隊伍和姓名。</span>'; return; }
  if(!a.value.trim()){ m.innerHTML='<span class="err">請輸入分析密碼。</span>'; a.focus(); return; }
  $('gBind').disabled=true; m.textContent='連結中…';
  token().then(function(tk){ return gpost({action:'gBind',gtok:tk,team:t.value,name:n.value,apin:a.value.trim()}); }).then(function(d){
    if(!d||!d.ok){ $('gBind').disabled=false; m.innerHTML='<span class="err">'+esc(d&&d.error||'沒有連結成功')+'</span>'; return; }
    ME={email:d.email,team:d.team,name:d.name}; lset(ME); draw('bound'); applyMe();
  }).catch(function(e){ $('gBind').disabled=false; m.innerHTML='<span class="err">'+esc(e.message||'連不上，請再試一次')+'</span>'; });
}
function start(){
  var t=$('team'); if(!t) return;
  var sheet=t.closest('.sheet')||t.parentNode.parentNode;
  css(); bar=document.createElement('div'); bar.id='gbar'; sheet.insertBefore(bar,sheet.firstChild);
  var cached=lget();
  if(cached&&cached.team){ ME=cached; draw('bound'); applyMe(); } else draw('out');
  fb().then(function(F){
    var first=true;
    F.m.onAuthStateChanged(F.auth,function(u){
      if(!first) return; first=false;
      if(!u){ if(ME){ ME=null; lset(null); lockForm(false); } draw('out'); return; }
      who();   // 每次開頁重新確認一次（老師可能解除連結）
    });
  }).catch(function(){ if(!ME) draw('out'); });
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
