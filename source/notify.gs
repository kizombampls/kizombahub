/* Kizomba Mpls hub: sends pop-up notifications and passport links by email. Lives in the studio's Google account, not on the website. Version 4. */
const PROJECT = 'kizomba-mpls-kizomba-passport';
const SEND = 'https://fcm.googleapis.com/v1/projects/' + PROJECT + '/messages:send';
const DATA = 'https://firestore.googleapis.com/v1/projects/' + PROJECT + '/databases/(default)/documents/';
const HUB = 'https://kizombampls.github.io/kizombahub/';
const STUDIO = 'kizombampls@gmail.com';
const NAMES = { 101: 'Urban Kiz 101', 102: 'Urban Kiz 102', 103: 'Urban Kiz 103', 201: 'Kizomba 201', 202: 'Kizomba 202', 203: 'Kizomba 203' };

/* Run this once from the editor to give permission and check that everything works. It sends one test email to the studio. */
function setUp() {
  const code = UrlFetchApp.fetch(SEND, request_({ t: 'test', body: 'test' }, true)).getResponseCode();
  const p = PropertiesService.getScriptProperties();
  p.setProperty('check', 'ok');
  const push = (code === 400 || code === 404) && p.getProperty('check') === 'ok';
  let look = '', mail = '';
  try { find_('nobody@example.com'); } catch (x) { look = String(x).slice(0, 300); }
  try { mail_(STUDIO, 'Test: passport emails are working', 'This is a test from your student hub. Emails are working.', ''); } catch (x) { mail = String(x).slice(0, 300); }
  Logger.log(push && !look && !mail ? 'READY. Version 4. Check ' + STUDIO + ' for a test email. Now make a new version.'
    : 'NOT READY. Send this to Claude: push ' + (push ? 'ok' : code) + ', lookup ' + (look || 'ok') + ', email ' + (mail || 'ok'));
}

function doPost(e) {
  try {
    const q = JSON.parse(e.postData.contents);
    if (typeof q.idt !== 'string' || q.idt.length < 100) return reply_({ error: 'not signed in' });
    if (q.act === 'tell') return reply_(tell_(q));
    if (q.act === 'lost') return reply_(lost_(q));
    if (!isTeacher_(q.idt)) return reply_({ error: 'not a teacher' });
    if (q.act === 'join') return reply_(join_(q));
    if (q.act === 'link') return reply_(link_(q));
    return reply_(send_((q.msgs || []).slice(0, 400)));
  } catch (x) {
    return reply_({ error: String(x).slice(0, 300) });
  }
}

/* A teacher sends a student their link. The address comes from the database, never from the page. */
function link_(q) {
  if (!/^[A-Za-z0-9]{20,40}$/.test(q.key)) return { error: 'bad passport' };
  const d = read_('students/' + q.key, q.idt), v = read_('private/' + q.key, q.idt);
  const to = v && String((v.email || {}).stringValue || '');
  if (!d || !isEmail_(to)) return { error: 'no email' };
  linkMail_(to, [who_(q.key, d)]);
  return { ok: true };
}

/* A student lost their link. The answer is the same whether or not the email is known, and the link goes only to that inbox. */
function lost_(q) {
  const to = String(q.email || '').trim().toLowerCase();
  if (!isEmail_(to)) return { error: 'bad email' };
  if (get_('students/none', q.idt).getResponseCode() !== 404) return { error: 'not signed in' };
  const c = CacheService.getScriptCache(), lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const hour = 'm' + Math.floor(Date.now() / 36e5), n = +(c.get(hour) || 0) + 1, one = 'e' + id_(to), m = +(c.get(one) || 0) + 1;
    if (n > 30) return { error: 'too many' };
    c.put(hour, String(n), 3700);
    /* Twice in six hours for the same address, and always leave some of the day's emails for teachers. */
    if (m > 2) return { ok: true };
    c.put(one, String(m), 21600);
  } finally {
    lock.releaseLock();
  }
  if (MailApp.getRemainingDailyQuota() < 20) return { error: 'too many' };
  const list = find_(to);
  if (list.length) linkMail_(to, list);
  return { ok: true };
}

/* Passports saved with this email. Read with the studio's own access, only inside this script. */
function find_(email) {
  const own = { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'x-goog-user-project': PROJECT };
  const r = UrlFetchApp.fetch(DATA.slice(0, -1) + ':runQuery', {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true, headers: own,
    payload: JSON.stringify({ structuredQuery: { from: [{ collectionId: 'private' }], limit: 5,
      where: { fieldFilter: { field: { fieldPath: 'email' }, op: 'EQUAL', value: { stringValue: email } } } } })
  });
  if (r.getResponseCode() !== 200) throw new Error('lookup ' + r.getResponseCode() + ' ' + r.getContentText().slice(0, 200));
  return JSON.parse(r.getContentText()).filter(x => x.document).map(x => {
    const key = x.document.name.split('/').pop();
    const s = UrlFetchApp.fetch(DATA + 'students/' + key, { headers: own, muteHttpExceptions: true });
    return s.getResponseCode() === 200 ? who_(key, JSON.parse(s.getContentText()).fields || {}) : null;
  }).filter(Boolean);
}

/* A profile with no classes is a community profile. */
function who_(key, d) {
  const l = ((d.series || {}).arrayValue || {}).values || [];
  return { key: key, name: String((d.name || {}).stringValue || ''), kind: l.length ? 'passport' : 'community profile' };
}

function isEmail_(t) {
  return t.length <= 120 && /^[^\s@"'<>()?&,;:]+@[^\s@"'<>()?&,;:]+\.[a-z]{2,}$/i.test(t);
}

function linkMail_(to, list) {
  const first = x => x.name.trim().split(/\s+/)[0].slice(0, 30) || 'there', url = x => HUB + '#p~' + x.key;
  const h = t => t.replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), one = list.length === 1, kind = list.every(x => x.kind === list[0].kind) ? list[0].kind : 'passport';
  const keep = 'This link is private, so please don’t share it. Keep this email. If you ever lose the app, this link gets you back in.';
  const home = 'To use it like an app, open the link, then add the page to your Home Screen. The steps are at the bottom of the page.';
  mail_(to, 'Your Kizomba Mpls ' + kind,
    'Hi ' + (one ? first(list[0]) : 'there') + '!\n\nYour ' + kind + ' is ready:\n' + list.map(x => (one ? '' : x.name + ': ') + url(x)).join('\n') + '\n\n' + keep + '\n\n' + home + '\n\nSee you on the dance floor!\nKizomba Mpls',
    '<div style="background:#16040f;padding:28px 16px;font-family:Montserrat,Helvetica,Arial,sans-serif"><div style="max-width:480px;margin:auto;background:#2a0824;border-radius:22px;padding:32px 26px;color:#fff;font-size:16px;line-height:1.55">'
    + '<div style="font-size:15px;letter-spacing:1px;margin-bottom:22px"><b>KIZOMBA</b> MPLS</div><h1 style="font-size:26px;line-height:1.2;margin:0 0 12px;color:#fff">Hi ' + h(one ? first(list[0]) : 'there') + '!</h1><p style="margin:0 0 20px">Your ' + kind + ' is ready.</p>'
    + list.map(x => '<p style="margin:0 0 14px"><a href="' + url(x) + '" style="display:inline-block;background:#ffb85c;color:#2a0824;font-weight:700;text-decoration:none;border-radius:999px;padding:14px 26px">' + (one ? 'Open my ' + (kind === 'passport' ? 'passport' : 'profile') : 'Open ' + h(first(x)) + '’s ' + (x.kind === 'passport' ? 'passport' : 'profile')) + '</a></p>').join('')
    + '<p style="margin:20px 0 12px">' + keep + '</p><p style="margin:0 0 20px">' + home + '</p><p style="margin:0">See you on the dance floor!<br>Kizomba Mpls</p></div></div>');
}

function mail_(to, subject, text, html) {
  const m = { to: to, subject: subject, body: text, name: 'Kizomba Mpls', replyTo: STUDIO };
  if (html) m.htmlBody = html;
  MailApp.sendEmail(m);
}

/* A teacher turns notifications on or off for one phone. */
function join_(q) {
  if (typeof q.tok !== 'string' || q.tok.length < 20 || q.tok.length > 600) return { error: 'bad phone' };
  const p = PropertiesService.getScriptProperties(), k = 'T_' + id_(q.tok);
  if (q.on) p.setProperty(k, JSON.stringify({ tok: q.tok, t: Date.now() }));
  else p.deleteProperty(k);
  return { ok: true };
}

/* A student sent something. The words come from here, and only after the database confirms it is really there. */
function tell_(q) {
  const c = CacheService.getScriptCache();
  let body, once;
  if (q.kind === 'r') {
    const uid = JSON.parse(Utilities.newBlob(Utilities.base64DecodeWebSafe(q.idt.split('.')[1])).getDataAsString()).user_id;
    if (!/^[A-Za-z0-9]{10,128}$/.test(uid) || !read_('requests/' + uid, q.idt)) return { error: 'no request' };
    body = 'Someone is asking for access to a class.';
    once = 'r' + uid;
  } else {
    if (!/^[A-Za-z0-9]{20,40}$/.test(q.key) || !NAMES[q.k] || ![1, 2, 3, 4].includes(q.n) || !['q', 'f'].includes(q.kind)) return { error: 'bad request' };
    const d = read_('students/' + q.key, q.idt);
    if (!d) return { error: 'no passport' };
    const S = map_(d.S), part = String(q.k) === '201' ? S : map_(S['s' + q.k]);
    const there = q.kind === 'q' ? String((map_(part.txt)['ask' + q.n] || {}).stringValue || '').trim() : map_(part.on)[q.n + 'fb'];
    if (!there) return { error: 'nothing there' };
    const name = String((d.name || {}).stringValue || 'A student').trim().split(/\s+/)[0].slice(0, 30);
    body = name + (q.kind === 'q' ? ' asked a question in ' : ' would like feedback in ') + NAMES[q.k] + ', week ' + q.n + '.';
    once = q.kind + q.key + q.k + q.n;
  }
  /* No repeats within a minute, and never more than 100 an hour. */
  if (c.get(once)) return { ok: true, sent: 0 };
  c.put(once, '1', 60);
  const hour = 'h' + Math.floor(Date.now() / 36e5), n = +(c.get(hour) || 0) + 1;
  if (n > 100) return { error: 'too many' };
  c.put(hour, String(n), 3700);

  /* Phones that haven't opened the hub as a teacher for 30 days stop getting these. */
  const p = PropertiesService.getScriptProperties(), all = p.getProperties(), list = [];
  Object.keys(all).filter(k => k.indexOf('T_') === 0).forEach(k => {
    const v = JSON.parse(all[k]);
    if (Date.now() - v.t > 30 * 864e5) p.deleteProperty(k);
    else list.push({ t: v.tok, body: body, tag: 'teach-' + id_(once).slice(0, 10) });
  });
  const r = send_(list);
  (r.bad || []).forEach(t => p.deleteProperty('T_' + id_(t)));
  return { ok: true, sent: r.sent };
}

function send_(list) {
  const bad = [];
  let sent = 0, error = '';
  for (let i = 0; i < list.length; i += 50) {
    const part = list.slice(i, i + 50);
    UrlFetchApp.fetchAll(part.map(m => Object.assign({ url: SEND }, request_(m, false)))).forEach((r, n) => {
      const code = r.getResponseCode(), text = r.getContentText();
      if (code === 200) sent++;
      else if (code === 404 || /UNREGISTERED/.test(text)) bad.push(part[n].t);
      else error = code + ' ' + text.slice(0, 300);
    });
  }
  return { sent: sent, bad: bad, error: error };
}

/* The hub's own rules decide: only a signed-in teacher can read this page of the database. */
function isTeacher_(idt) {
  const code = get_('teach/pin', idt).getResponseCode();
  return code === 200 || code === 404;
}

function get_(path, idt) {
  return UrlFetchApp.fetch(DATA + path, { headers: { Authorization: 'Bearer ' + idt }, muteHttpExceptions: true });
}

function read_(path, idt) {
  const r = get_(path, idt);
  return r.getResponseCode() === 200 ? JSON.parse(r.getContentText()).fields || {} : null;
}

function map_(v) {
  return (v && v.mapValue && v.mapValue.fields) || {};
}

function id_(t) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, t).slice(0, 12).map(b => ((b + 256) % 256).toString(16).padStart(2, '0')).join('');
}

function request_(m, dry) {
  return {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'x-goog-user-project': PROJECT },
    payload: JSON.stringify({ validate_only: dry, message: {
      token: String(m.t),
      data: { title: 'Kizomba Mpls', body: String(m.body || '').slice(0, 200), tag: String(m.tag || 'passport') },
      webpush: { headers: { Urgency: 'high', TTL: '86400' } }
    } })
  };
}

function reply_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
