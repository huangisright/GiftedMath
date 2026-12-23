/* 金門有多大？回答牆：Cloudflare Worker（2026-12-01；同日加展示頁 showcase、公開旗標 pub；2026-12-22 加優心手札說明書 manuals／note／notes；2026-12-23 加主題開放 opened／openList／openAdd／openOff）
 *
 * 登入和 TRML 老師頁同一套：學校 Google 帳號（Firebase 專案 giftedmath-island）。
 *   前端送 key：「g:」加 Firebase ID token；Worker 向 Google 查這個 token 是誰。
 *   學生：任何驗證過的 Google 帳號；第一次登入填班級、座號、名字（之後改要找老師）。
 *   老師：主管理者 kb5936@cnc.km.edu.tw（寫死），其他老師由管理者加進 teachers 表。
 *   備用代碼：Google 登入不了時用，等同管理者。代碼本身不寫在這裡，只存它的 SHA-256（Worker 的 secret：TEACHER_HASH）。
 *
 * 綁定：D1 資料庫綁成 DB；secret TEACHER_HASH。
 * 照片存在 D1（前端先縮到長邊 1400、JPEG），用 GET /p/<id> 讀。
 */

const FIREBASE_KEY = 'AIzaSyADSoa44HY5q0mM42Ezuomw5FmnFRA5JRM';
const ADMIN = 'kb5936@cnc.km.edu.tw';
const FAIL_MAX = 5, FAIL_SEC = 1800;
const PHOTO_MAX = 1500000; // data URL 長度上限（約 1.1 MB 的圖）

const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' };
const json = o => new Response(JSON.stringify(o), { headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8' }, CORS) });
const clean = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, ' ').trim().slice(0, n);
const rid = () => [...crypto.getRandomValues(new Uint8Array(12))].map(x => x.toString(16).padStart(2, '0')).join('');
async function sha256hex(s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(s)));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}

/* ---------- D1 ---------- */
let schemaOk = false;
async function schema(env) {
  if (schemaOk) return;
  await env.DB.batch([
    env.DB.prepare('CREATE TABLE IF NOT EXISTS students (email TEXT PRIMARY KEY, cls TEXT, seat TEXT, name TEXT, gname TEXT, time INTEGER)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS answers (id TEXT PRIMARY KEY, email TEXT, module TEXT, qid TEXT, choice TEXT, text TEXT, photo TEXT, star INTEGER DEFAULT 0, rev INTEGER DEFAULT 1, time INTEGER, UNIQUE(email, module, qid))'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS answers_module ON answers (module)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS photos (id TEXT PRIMARY KEY, mime TEXT, data TEXT, time INTEGER)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS teachers (email TEXT PRIMARY KEY, name TEXT, time INTEGER)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS fails (k TEXT PRIMARY KEY, n INTEGER, exp INTEGER)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS openings (id TEXT PRIMARY KEY, topic TEXT, inst TEXT, cls TEXT, vol TEXT, people TEXT, memo TEXT, who TEXT, off INTEGER DEFAULT 0, time INTEGER)')
  ]);
  // 2026-12-01 加：公開到展示頁（和星號分開）
  try { await env.DB.prepare('ALTER TABLE answers ADD COLUMN pub INTEGER DEFAULT 0').run(); } catch (e) { }
  schemaOk = true;
}

/* ---------- 登入 ---------- */
const TOK = new Map();
async function tokenUser(tok) {
  tok = String(tok || '');
  if (tok.split('.').length !== 3) return null;
  const hit = TOK.get(tok);
  if (hit && hit.exp > Date.now()) return hit.u;
  const res = await fetch('https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=' + FIREBASE_KEY, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Referer: 'https://huangisright.github.io/' }, body: JSON.stringify({ idToken: tok })
  });
  if (res.status !== 200) return null;
  const u = ((await res.json()).users || [])[0];
  if (!u || !u.email || u.emailVerified === false) return null;
  const out = { email: String(u.email).toLowerCase(), name: u.displayName || '' };
  let exp = Date.now() + 3000e3;
  try { let p = tok.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); p += '===='.slice(0, (4 - p.length % 4) % 4); exp = Math.min(exp, JSON.parse(atob(p)).exp * 1000 - 60e3); } catch (e) { }
  if (TOK.size > 500) TOK.clear();
  TOK.set(tok, { u: out, exp });
  return out;
}
async function guard(env, k, ok) {
  const now = Date.now(), row = await env.DB.prepare('SELECT n, exp FROM fails WHERE k=?').bind(k).first();
  const n = row && row.exp > now ? row.n : 0;
  if (n >= FAIL_MAX) throw new Error('輸錯太多次，暫時鎖住了，請 ' + Math.round(FAIL_SEC / 60) + ' 分鐘後再試。');
  if (ok) { if (row) await env.DB.prepare('DELETE FROM fails WHERE k=?').bind(k).run(); return true; }
  await env.DB.prepare('INSERT INTO fails (k,n,exp) VALUES (?,?,?) ON CONFLICT(k) DO UPDATE SET n=excluded.n, exp=excluded.exp').bind(k, n + 1, now + FAIL_SEC * 1000).run();
  return false;
}
/* 誰在用：{ email, name, role: 'admin'|'teacher'|'student', via } */
async function who(env, key, ip) {
  key = String(key || '');
  if (key.indexOf('g:') === 0) {
    const u = await tokenUser(key.slice(2));
    if (!u) return { error: 'Google 登入已過期，請重新登入。', relogin: true };
    if (u.email === ADMIN) return Object.assign(u, { role: 'admin', via: 'google' });
    const t = await env.DB.prepare('SELECT name FROM teachers WHERE email=?').bind(u.email).first();
    return Object.assign(u, { role: t ? 'teacher' : 'student', via: 'google', tname: t ? t.name : '' });
  }
  if (!key) return { error: '請先登入。' };
  if (!env.TEACHER_HASH) return { error: '還沒設定備用代碼。' };
  if (!(await guard(env, 'code|' + (ip || ''), (await sha256hex(key)) === env.TEACHER_HASH))) return { error: '代碼不對。' };
  return { email: ADMIN, name: '備用代碼登入', role: 'admin', via: 'code' };
}
const isStaff = u => u.role === 'admin' || u.role === 'teacher';

/* ---------- 學生 ---------- */
async function profileOf(env, email) {
  return env.DB.prepare('SELECT cls, seat, name FROM students WHERE email=?').bind(email).first();
}
async function me(env, u) {
  return { ok: true, email: u.email, gname: u.name, role: u.role, profile: await profileOf(env, u.email) };
}
async function setProfile(env, u, b) {
  const cls = clean(b.cls, 10), seat = clean(b.seat, 5), name = clean(b.name, 20);
  if (!cls || !seat || !name) return { ok: false, error: '班級、座號、名字都要填。' };
  const old = await profileOf(env, u.email);
  if (old && !isStaff(u)) return { ok: false, error: '已經填過了，要改請找老師。' };
  await env.DB.prepare('INSERT INTO students (email,cls,seat,name,gname,time) VALUES (?,?,?,?,?,?) ON CONFLICT(email) DO UPDATE SET cls=excluded.cls, seat=excluded.seat, name=excluded.name, time=excluded.time')
    .bind(u.email, cls, seat, name, u.name || '', Date.now()).run();
  return { ok: true, profile: { cls, seat, name } };
}
async function submit(env, u, b) {
  const module = clean(b.module, 10);
  if (!module) return { ok: false, error: 'missing' };
  const prof = await profileOf(env, u.email);
  if (!prof) return { ok: false, error: '請先填班級、座號、名字。' };
  if (isEV(module) && !(await openedFor(env, u.email, prof)).some(o => o.inst === module)) return { ok: false, error: '這一張沒有開放給你。' };
  const now = Date.now(), stmts = [];
  const rows = (await env.DB.prepare('SELECT id, qid, photo FROM answers WHERE email=? AND module=?').bind(u.email, module).all()).results;
  const have = {}; rows.forEach(r => { have[r.qid] = r; });
  let saved = 0;
  for (const a of (b.answers || []).slice(0, 40)) {
    const qid = clean(a.qid, 20); if (!qid) continue;
    const old = have[qid];
    let photo = '';
    const m = typeof a.photo === 'string' && a.photo.length < PHOTO_MAX && a.photo.match(/^data:(image\/(?:jpeg|png));base64,([A-Za-z0-9+/=]+)$/);
    if (m) {
      photo = rid();
      stmts.push(env.DB.prepare('INSERT INTO photos (id,mime,data,time) VALUES (?,?,?,?)').bind(photo, m[1], m[2], now));
    } else if (a.keepPhoto && old) photo = old.photo || '';
    if (old && old.photo && old.photo !== photo) stmts.push(env.DB.prepare('DELETE FROM photos WHERE id=?').bind(old.photo));
    stmts.push(env.DB.prepare(
      'INSERT INTO answers (id,email,module,qid,choice,text,photo,star,rev,time) VALUES (?,?,?,?,?,?,?,0,1,?) ' +
      'ON CONFLICT(email,module,qid) DO UPDATE SET choice=excluded.choice, text=excluded.text, photo=excluded.photo, rev=answers.rev+1, time=excluded.time'
    ).bind(rid(), u.email, module, qid, clean(a.choice, 20), clean(a.text, 3000), photo, now));
    saved++;
  }
  if (stmts.length) await env.DB.batch(stmts);
  return { ok: true, saved };
}
const SEL = 'SELECT a.id, a.email, a.module, a.qid, a.choice, a.text, a.photo, a.star, a.pub, a.rev, a.time, s.cls, s.seat, s.name FROM answers a LEFT JOIN students s ON s.email = a.email';
const shape = r => ({ id: r.id, email: r.email, module: r.module, qid: r.qid, choice: r.choice || '', text: r.text || '', photo: r.photo || '', star: !!r.star, pub: !!r.pub, rev: r.rev, time: new Date(r.time).toISOString(), cls: r.cls || '', seat: r.seat || '', name: r.name || '' });
async function mine(env, u, b) {
  const rs = (await env.DB.prepare(SEL + ' WHERE a.email=? AND a.module=?').bind(u.email, clean(b.module, 10)).all()).results;
  return { ok: true, answers: rs.map(shape) };
}

/* ---------- 優心手札：個人使用說明書（2026-12-22 加） ----------
 * 說明書存在 answers，module G7A-MAN：qid nick 的 choice='公布' 表示學生同意讓同學讀；
 * 其他欄的 choice='自己' 表示這一欄只給老師看，不會出現在同學讀到的版本。
 * 讀者欄存在 module G7A-RD：email 是寫的人，qid 是被讀的那份說明書的匿名碼，一人對一份只留一則。
 * 能讀同學說明書的人：老師，或自己也有一份說明書的學生。讀到的只有暱稱和公開的欄，沒有名字、班級、帳號。 */
const MAN = 'G7A-MAN', RD = 'G7A-RD';
const gOf = async email => (await sha256hex('youxin|' + email)).slice(0, 12);
async function hasManual(env, email) {
  return !!(await env.DB.prepare('SELECT 1 FROM answers WHERE email=? AND module=? LIMIT 1').bind(email, MAN).first());
}
async function published(env) {
  const es = (await env.DB.prepare("SELECT email FROM answers WHERE module=? AND qid='nick' AND choice='公布'").bind(MAN).all()).results.map(r => r.email);
  if (!es.length) return {};
  const rs = (await env.DB.prepare('SELECT email, qid, choice, text FROM answers WHERE module=? AND email IN (' + es.map(() => '?').join(',') + ')').bind(MAN, ...es).all()).results;
  const by = {};
  for (const r of rs) {
    if (r.qid !== 'nick' && r.choice === '自己') continue;
    (by[r.email] = by[r.email] || {})[r.qid] = r.text || '';
  }
  return by;
}
async function manuals(env, u) {
  if (!isStaff(u) && !(await hasManual(env, u.email))) return { ok: false, error: '先在上面存一次自己的說明書，就能讀同學的。' };
  const by = await published(env), out = [];
  for (const e of Object.keys(by)) out.push({ g: await gOf(e), mine: e === u.email, items: by[e] });
  out.sort((a, b) => (a.items.nick || '').localeCompare(b.items.nick || '', 'zh-Hant'));
  return { ok: true, list: out };
}
async function note(env, u, b) {
  if (!(await profileOf(env, u.email)) || !(await hasManual(env, u.email))) return { ok: false, error: '先存一次自己的說明書，才能寫讀者欄。' };
  const g = clean(b.g, 12), text = clean(b.text, 300);
  if (!/^[0-9a-f]{12}$/.test(g)) return { ok: false, error: 'missing' };
  if (g === await gOf(u.email)) return { ok: false, error: '自己的說明書不用寫讀者欄。' };
  const by = await published(env); let hit = false;
  for (const e of Object.keys(by)) if (await gOf(e) === g) { hit = true; break; }
  if (!hit) return { ok: false, error: '這份說明書沒有公布。' };
  if (!text) { await env.DB.prepare('DELETE FROM answers WHERE email=? AND module=? AND qid=?').bind(u.email, RD, g).run(); return { ok: true }; }
  await env.DB.prepare('INSERT INTO answers (id,email,module,qid,choice,text,photo,star,rev,time) VALUES (?,?,?,?,?,?,?,0,1,?) ON CONFLICT(email,module,qid) DO UPDATE SET text=excluded.text, rev=answers.rev+1, time=excluded.time')
    .bind(rid(), u.email, RD, g, '', text, '', Date.now()).run();
  return { ok: true };
}
async function notes(env, u) {
  const g = await gOf(u.email);
  const rs = (await env.DB.prepare("SELECT a.email, a.text, a.time, n.text AS nick FROM answers a LEFT JOIN answers n ON n.email = a.email AND n.module = ? AND n.qid = 'nick' WHERE a.module = ? AND a.qid = ? ORDER BY a.time").bind(MAN, RD, g).all()).results;
  const mineRs = (await env.DB.prepare('SELECT qid, text FROM answers WHERE email=? AND module=?').bind(u.email, RD).all()).results;
  const wrote = {}; mineRs.forEach(r => { wrote[r.qid] = r.text; });
  return { ok: true, g, notes: rs.map(r => ({ from: r.nick || '同學', text: r.text || '' })), wrote };
}

/* ---------- 優心手札：主題開放（2026-12-23 加） ----------
 * 主題不綁學期，老師需要談的時候才開放給一個班（cls）或幾位同學（people：{ 信箱: 學期 }）。
 * inst 是回答存的 module：一般主題就是主題代號；「事情發生之後」（topic EV）每開一次一個新的 EV-xxxxxx，可以重複用。
 * vol 是貼在哪一面牆（g7a＝七上…），開放當下就定下來，升年級也不會跑掉。
 * EV 的內容只有本人、開放的那位老師和管理者讀得到，也不能公開。memo 是老師自己的備註，學生端不會收到。 */
const isEV = m => String(m || '').slice(0, 2) === 'EV';
const tw = t => new Date(t + 8 * 3600e3);
const schoolYear = t => { const d = tw(t); return d.getUTCMonth() >= 7 ? d.getUTCFullYear() : d.getUTCFullYear() - 1; };
const volOf = (cls, t) => { const g = String(cls || '')[0], m = tw(t).getUTCMonth(); return /[789]/.test(g) ? 'g' + g + (m >= 7 || m === 0 ? 'a' : 'b') : ''; };
const ppl = o => { try { return JSON.parse(o.people || '{}'); } catch (e) { return {}; } };
async function openedFor(env, email, prof) {
  const rs = (await env.DB.prepare('SELECT * FROM openings ORDER BY time').all()).results;
  if (!rs.length) return [];
  const wrote = new Set((await env.DB.prepare('SELECT DISTINCT module FROM answers WHERE email=?').bind(email).all()).results.map(r => r.module));
  const year = schoolYear(Date.now()), seen = {};
  for (const o of rs) {
    const p = ppl(o), named = Object.prototype.hasOwnProperty.call(p, email);
    const hit = named || (o.cls && prof && o.cls === prof.cls && schoolYear(o.time) === year);   // 同一個班名，明年是另一群人
    if (!(hit && !o.off) && !wrote.has(o.inst)) continue;      // 收起來、或升了年級之後，寫過的人還是留著
    // 同一個主題開過很多次時，選最像是開給我的那一次（決定貼在哪一面牆）
    const rank = hit ? 2 : o.cls && prof && +o.cls[0] === +String(prof.cls)[0] - (year - schoolYear(o.time)) ? 1 : 0;
    const old = seen[o.inst];
    if (!old || rank > old.rank) seen[o.inst] = { topic: o.topic, inst: o.inst, vol: named ? p[email] : o.vol, time: new Date(o.time).toISOString(), rank };
  }
  return Object.values(seen).map(({ rank, ...o }) => o);
}
async function openAdd(env, u, b) {
  const topic = clean(b.topic, 10), memo = clean(b.memo, 60), now = Date.now();
  if (!/^[A-Z0-9-]{2,10}$/.test(topic)) return { ok: false, error: 'missing' };
  const cls = [...new Set((b.cls || []).map(c => clean(c, 10)).filter(Boolean))].slice(0, 10);
  const emails = [...new Set((b.people || []).map(e => clean(e, 120).toLowerCase()).filter(Boolean))].slice(0, 60), people = {};
  for (const e of emails) { const p = await profileOf(env, e); if (p) people[e] = volOf(p.cls, now); }
  if (!cls.length && !Object.keys(people).length) return { ok: false, error: '先選要開放給誰。' };
  const inst = topic === 'EV' ? 'EV-' + rid().slice(0, 6) : topic;
  const put = (c, v, p) => env.DB.prepare('INSERT INTO openings (id,topic,inst,cls,vol,people,memo,who,off,time) VALUES (?,?,?,?,?,?,?,?,0,?)').bind(rid(), topic, inst, c, v, JSON.stringify(p), memo, u.email, now);
  const st = cls.map(c => put(c, volOf(c, now), {}));
  if (Object.keys(people).length) st.push(put('', '', people));
  await env.DB.batch(st);
  return openList(env, u);
}
const mayEV = (u, o) => u.role === 'admin' || o.who === u.email;
async function openList(env, u) {
  const rs = (await env.DB.prepare('SELECT * FROM openings ORDER BY time DESC').all()).results.filter(o => !isEV(o.inst) || mayEV(u, o));
  const w = {}; (await env.DB.prepare('SELECT DISTINCT module, email FROM answers').all()).results.forEach(r => { (w[r.module] = w[r.module] || []).push(r.email); });
  return { ok: true, list: rs.map(o => ({ id: o.id, topic: o.topic, inst: o.inst, cls: o.cls || '', people: Object.keys(ppl(o)), memo: o.memo || '', off: !!o.off, time: new Date(o.time).toISOString(), wrote: w[o.inst] || [] })) };
}
async function openOff(env, u, b) {
  const o = await env.DB.prepare('SELECT * FROM openings WHERE id=?').bind(clean(b.id, 40)).first();
  if (!o || (isEV(o.inst) && !mayEV(u, o))) return { ok: false, error: 'missing' };
  await env.DB.prepare('UPDATE openings SET off=? WHERE id=?').bind(b.off ? 1 : 0, o.id).run();
  return openList(env, u);
}
/* 回答牆與匯出：EV 只給有權看的老師 */
async function hideEV(env, u, r) {
  if (!r.ok || u.role === 'admin') return r;
  const my = new Set((await env.DB.prepare('SELECT inst FROM openings WHERE who=?').bind(u.email).all()).results.map(x => x.inst));
  r.answers = r.answers.filter(a => !isEV(a.module) || my.has(a.module));
  return r;
}

/* ---------- 老師 ---------- */
async function list(env, b) {
  const module = clean(b.module, 10), cls = clean(b.cls, 10);
  let q = SEL + ' WHERE 1=1', args = [];
  if (module) { q += ' AND a.module=?'; args.push(module); }
  if (cls) { q += ' AND s.cls=?'; args.push(cls); }
  const rs = (await env.DB.prepare(q).bind(...args).all()).results;
  return { ok: true, answers: rs.map(shape) };
}
async function star(env, b) {
  await env.DB.prepare('UPDATE answers SET star=? WHERE id=?').bind(b.star ? 1 : 0, clean(b.id, 40)).run();
  return { ok: true };
}
async function pub(env, b) {
  await env.DB.prepare("UPDATE answers SET pub=? WHERE id=? AND module NOT LIKE 'EV%'").bind(b.pub ? 1 : 0, clean(b.id, 40)).run();
  return { ok: true };
}
/* 展示頁：不用登入；只給公開的回答，只帶班級，不帶名字、座號、帳號。
 * 成果（FINAL）：一位學生只要有一題公開，他的成果整份都會出來；g 是同一位學生的匿名分組碼。 */
async function showcase(env) {
  const q = 'SELECT a.id, a.email, a.module, a.qid, a.choice, a.text, a.photo, a.time, s.cls FROM answers a LEFT JOIN students s ON s.email = a.email ' +
    "WHERE a.pub = 1 OR (a.module = 'FINAL' AND a.email IN (SELECT email FROM answers WHERE module = 'FINAL' AND pub = 1)) ORDER BY a.module, a.qid, s.cls";
  const rs = (await env.DB.prepare(q).all()).results, gs = {};
  for (const r of rs) if (!gs[r.email]) gs[r.email] = (await sha256hex('iso|' + r.email)).slice(0, 10);
  return { ok: true, answers: rs.map(r => ({ id: r.id, g: gs[r.email], module: r.module, qid: r.qid, choice: r.choice || '', text: r.text || '', photo: r.photo || '', cls: r.cls || '', time: new Date(r.time).toISOString() })) };
}
async function teachers(env) {
  const rs = (await env.DB.prepare('SELECT email, name FROM teachers ORDER BY time').all()).results;
  return { ok: true, admin: ADMIN, list: rs };
}
async function students(env) {
  const rs = (await env.DB.prepare('SELECT email, cls, seat, name, gname FROM students ORDER BY cls, CAST(seat AS INTEGER)').all()).results;
  return { ok: true, list: rs };
}

/* ---------- 入口 ---------- */
async function handle(env, b, ip) {
  await schema(env);
  if (b.action === 'showcase') return showcase(env);
  const u = await who(env, b.key, ip);
  if (u.error) return { ok: false, error: u.error, relogin: !!u.relogin };
  const a = b.action;
  if (a === 'me') return me(env, u);
  if (a === 'profile') return u.via === 'google' ? setProfile(env, u, b) : { ok: false, error: '學生要用 Google 帳號登入。' };
  if (a === 'submit') return u.via === 'google' ? submit(env, u, b) : { ok: false, error: '學生要用 Google 帳號登入。' };
  if (a === 'mine') return mine(env, u, b);
  if (a === 'opened') return { ok: true, list: await openedFor(env, u.email, await profileOf(env, u.email)) };
  if (a === 'manuals') return manuals(env, u);
  if (a === 'note') return u.via === 'google' ? note(env, u, b) : { ok: false, error: '學生要用 Google 帳號登入。' };
  if (a === 'notes') return notes(env, u);
  if (!isStaff(u)) return { ok: false, error: u.email + ' 不是老師帳號。請管理者在回答牆「老師帳號」把這個信箱加進來。', notStaff: true };
  if (a === 'login') return { ok: true, email: u.email, name: u.tname || u.name, role: u.role, via: u.via };
  if (a === 'list') return hideEV(env, u, await list(env, b));
  if (a === 'openList') return openList(env, u);
  if (a === 'openAdd') return openAdd(env, u, b);
  if (a === 'openOff') return openOff(env, u, b);
  if (a === 'star') return star(env, b);
  if (a === 'pub') return pub(env, b);
  if (a === 'students') return students(env);
  if (a === 'fixStudent') {
    const email = clean(b.email, 120).toLowerCase(); if (!email) return { ok: false, error: 'missing' };
    return setProfile(env, { email, name: '', role: u.role }, b);
  }
  if (u.role !== 'admin') return { ok: false, error: '只有管理者能改老師帳號。' };
  if (a === 'teachers') return teachers(env);
  if (a === 'teacherAdd') {
    const email = clean(b.email, 120).toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { ok: false, error: '信箱格式不對。' };
    await env.DB.prepare('INSERT INTO teachers (email,name,time) VALUES (?,?,?) ON CONFLICT(email) DO UPDATE SET name=excluded.name').bind(email, clean(b.name, 20), Date.now()).run();
    return teachers(env);
  }
  if (a === 'teacherDel') {
    await env.DB.prepare('DELETE FROM teachers WHERE email=?').bind(clean(b.email, 120).toLowerCase()).run();
    return teachers(env);
  }
  return { ok: false, error: 'unknown_action' };
}

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
    const url = new URL(req.url);
    if (req.method === 'GET') {
      const m = url.pathname.match(/^\/p\/([0-9a-f]{24})$/);
      if (m) {
        await schema(env);
        const r = await env.DB.prepare('SELECT mime, data FROM photos WHERE id=?').bind(m[1]).first();
        if (!r) return new Response('not found', { status: 404, headers: CORS });
        const bin = Uint8Array.from(atob(r.data), c => c.charCodeAt(0));
        return new Response(bin, { headers: Object.assign({ 'Content-Type': r.mime, 'Cache-Control': 'public, max-age=31536000, immutable' }, CORS) });
      }
      return json({ ok: true, app: 'iso-answers' });
    }
    let b;
    try { b = JSON.parse(await req.text()); } catch (e) { return json({ ok: false, error: 'bad_json' }); }
    try { return json(await handle(env, b, req.headers.get('CF-Connecting-IP') || '')); }
    catch (e) { return json({ ok: false, error: String(e && e.message || e) }); }
  }
};
