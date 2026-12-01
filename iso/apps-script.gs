/**
 * 金門有多大？回答牆　Apps Script 後端
 *
 * 安裝（一次就好）：
 * 1. 開一個新的 Google 試算表，取名「金門有多大 回答牆」。
 * 2. 擴充功能 → Apps Script，把這整個檔案貼進 Code.gs（取代原本內容），存檔。
 * 3. 左邊「專案設定」→ 指令碼屬性 → 新增 TEACHER_CODE，值填老師頁要用的代碼（自己訂）。
 * 4. 上方函式選 setup，按「執行」，依畫面授權。它會建好工作表和放照片的資料夾。
 * 5. 部署 → 新增部署作業 → 類型選「網頁應用程式」：
 *    執行身分「我」、誰可以存取「所有人」→ 部署，複製網址。
 * 6. 把網址貼到 GiftedMath/iso/config.js 的 apiUrl。
 * 之後改了程式碼：部署 → 管理部署作業 → 編輯 → 版本選「新版本」，網址不變。
 */

var SHEET = 'answers';
var SHEET_ID = '';  // 獨立的 Apps Script 專案才需要填試算表 ID；從試算表「擴充功能」開的不用填

function ss_() {
  return SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActive();
}
var HEAD = ['id', 'time', 'cls', 'seat', 'name', 'module', 'qid', 'choice', 'text', 'photo', 'star', 'rev'];

function setup() {
  var ss = ss_();
  var sh = ss.getSheetByName(SHEET) || ss.insertSheet(SHEET);
  if (sh.getLastRow() === 0) { sh.appendRow(HEAD); sh.setFrozenRows(1); }
  folder_();
  if (!PropertiesService.getScriptProperties().getProperty('TEACHER_CODE')) {
    throw new Error('還沒設定 TEACHER_CODE：專案設定 → 指令碼屬性 → 新增 TEACHER_CODE');
  }
}

function folder_() {
  var p = PropertiesService.getScriptProperties(), id = p.getProperty('FOLDER_ID');
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) {} }
  var f = DriveApp.createFolder('金門有多大 回答牆 照片');
  p.setProperty('FOLDER_ID', f.getId());
  return f;
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  return out_({ ok: true, app: 'iso-answers' });
}

function doPost(e) {
  var b;
  try { b = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false, error: 'bad_json' }); }
  try {
    if (b.action === 'submit') return out_(submit_(b));
    if (b.action === 'mine') return out_(mine_(b));
    if (b.action === 'list') { teacher_(b); return out_(list_(b)); }
    if (b.action === 'star') { teacher_(b); return out_(star_(b)); }
    if (b.action === 'login') { teacher_(b); return out_({ ok: true }); }
    return out_({ ok: false, error: 'unknown_action' });
  } catch (err) {
    return out_({ ok: false, error: String(err.message || err) });
  }
}

function teacher_(b) {
  var code = PropertiesService.getScriptProperties().getProperty('TEACHER_CODE');
  if (!code || String(b.code || '') !== code) throw new Error('teacher_code');
}

function clean_(s, n) { return String(s == null ? '' : s).replace(/[\u0000-\u001f]/g, ' ').slice(0, n); }

function rows_() {
  var sh = ss_().getSheetByName(SHEET);
  var v = sh.getDataRange().getValues();
  return { sh: sh, v: v };
}

function obj_(r) {
  var o = {};
  HEAD.forEach(function (h, i) { o[h] = r[i]; });
  o.time = r[1] instanceof Date ? r[1].toISOString() : String(r[1]);
  o.star = r[10] === true || r[10] === 'TRUE';
  return o;
}

function submit_(b) {
  var cls = clean_(b.cls, 20), seat = clean_(b.seat, 10), name = clean_(b.name, 30), module = clean_(b.module, 10);
  if (!cls || !seat || !module) return { ok: false, error: 'missing' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var t = rows_(), sh = t.sh, v = t.v, idx = {};
    for (var i = 1; i < v.length; i++) {
      if (String(v[i][2]) === cls && String(v[i][3]) === seat && String(v[i][5]) === module) idx[v[i][6]] = i + 1;
    }
    var now = new Date(), saved = 0;
    (b.answers || []).forEach(function (a) {
      var qid = clean_(a.qid, 20); if (!qid) return;
      var row = idx[qid], photo = '';
      if (a.photo && /^data:image\/(jpeg|png);base64,/.test(a.photo)) {
        var m = a.photo.match(/^data:(image\/\w+);base64,(.*)$/);
        var blob = Utilities.newBlob(Utilities.base64Decode(m[2]), m[1], [cls, seat, module, qid].join('_') + '.jpg');
        var f = folder_().createFile(blob);
        f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
        photo = f.getId();
      } else if (a.keepPhoto && row) {
        photo = sh.getRange(row, 10).getValue();
      }
      var vals = [row ? sh.getRange(row, 1).getValue() : Utilities.getUuid().slice(0, 8), now, cls, seat, name, module, qid,
        clean_(a.choice, 20), clean_(a.text, 3000), photo,
        row ? sh.getRange(row, 11).getValue() === true : false,
        row ? Number(sh.getRange(row, 12).getValue() || 1) + 1 : 1];
      if (row) sh.getRange(row, 1, 1, HEAD.length).setValues([vals]);
      else { sh.appendRow(vals); idx[qid] = sh.getLastRow(); }
      saved++;
    });
    return { ok: true, saved: saved };
  } finally { lock.releaseLock(); }
}

function mine_(b) {
  var cls = clean_(b.cls, 20), seat = clean_(b.seat, 10), module = clean_(b.module, 10);
  var v = rows_().v, list = [];
  for (var i = 1; i < v.length; i++) {
    if (String(v[i][2]) === cls && String(v[i][3]) === seat && String(v[i][5]) === module) list.push(obj_(v[i]));
  }
  return { ok: true, answers: list };
}

function list_(b) {
  var module = clean_(b.module, 10), cls = clean_(b.cls, 20);
  var v = rows_().v, list = [];
  for (var i = 1; i < v.length; i++) {
    if (module && String(v[i][5]) !== module) continue;
    if (cls && String(v[i][2]) !== cls) continue;
    list.push(obj_(v[i]));
  }
  return { ok: true, answers: list };
}

function star_(b) {
  var t = rows_(), v = t.v;
  for (var i = 1; i < v.length; i++) {
    if (String(v[i][0]) === String(b.id)) { t.sh.getRange(i + 1, 11).setValue(!!b.star); return { ok: true }; }
  }
  return { ok: false, error: 'not_found' };
}
