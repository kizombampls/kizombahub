/* Kizomba Mpls hub: sends pop-up notifications. Lives in the studio's Google account, not on the website. */
const PROJECT = 'kizomba-mpls-kizomba-passport';
const SEND = 'https://fcm.googleapis.com/v1/projects/' + PROJECT + '/messages:send';

/* Run this once from the editor to give permission and check that everything works. It sends nothing. */
function setUp() {
  const r = UrlFetchApp.fetch(SEND, request_({ t: 'test', body: 'test' }, true));
  const code = r.getResponseCode();
  Logger.log(code === 400 || code === 404 ? 'READY. Now deploy it.' : 'NOT READY (' + code + '). Send this to Claude: ' + r.getContentText().slice(0, 600));
}

function doPost(e) {
  try {
    const q = JSON.parse(e.postData.contents);
    if (!isTeacher_(q.idt)) return reply_({ error: 'not a teacher' });
    const list = (q.msgs || []).slice(0, 400), bad = [];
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
    return reply_({ sent: sent, bad: bad, error: error });
  } catch (x) {
    return reply_({ error: String(x).slice(0, 300) });
  }
}

/* The hub's own rules decide: only a signed-in teacher can read this page of the database. */
function isTeacher_(idt) {
  if (typeof idt !== 'string' || idt.length < 100) return false;
  const code = UrlFetchApp.fetch('https://firestore.googleapis.com/v1/projects/' + PROJECT + '/databases/(default)/documents/teach/pin',
    { headers: { Authorization: 'Bearer ' + idt }, muteHttpExceptions: true }).getResponseCode();
  return code === 200 || code === 404;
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
