/* Kizomba Mpls hub: sends pop-up notifications. Lives in the studio's Google account, not on the website. Version 2. */
const PROJECT = 'kizomba-mpls-kizomba-passport';
const SEND = 'https://fcm.googleapis.com/v1/projects/' + PROJECT + '/messages:send';
const DATA = 'https://firestore.googleapis.com/v1/projects/' + PROJECT + '/databases/(default)/documents/';
const NAMES = { 101: 'Urban Kiz 101', 102: 'Urban Kiz 102', 103: 'Urban Kiz 103', 201: 'Kizomba 201', 202: 'Kizomba 202', 203: 'Kizomba 203' };

/* Run this once from the editor to give permission and check that everything works. It sends nothing. */
function setUp() {
  const code = UrlFetchApp.fetch(SEND, request_({ t: 'test', body: 'test' }, true)).getResponseCode();
  const p = PropertiesService.getScriptProperties();
  p.setProperty('check', 'ok');
  CacheService.getScriptCache().put('check', 'ok', 60);
  const saved = p.getProperty('check') === 'ok';
  Logger.log((code === 400 || code === 404) && saved ? 'READY. Version 2. Now make a new version.' : 'NOT READY (' + code + ', ' + saved + '). Send this to Claude.');
}

function doPost(e) {
  try {
    const q = JSON.parse(e.postData.contents);
    if (typeof q.idt !== 'string' || q.idt.length < 100) return reply_({ error: 'not signed in' });
    if (q.act === 'tell') return reply_(tell_(q));
    if (!isTeacher_(q.idt)) return reply_({ error: 'not a teacher' });
    if (q.act === 'join') return reply_(join_(q));
    return reply_(send_((q.msgs || []).slice(0, 400)));
  } catch (x) {
    return reply_({ error: String(x).slice(0, 300) });
  }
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
