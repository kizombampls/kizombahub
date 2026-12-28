/* Kizomba Mpls hub: pop-up notifications. Off until KZ_CONFIG.push holds the address of the sending script. */
(()=>{const C=window.KZ_CONFIG,LK='kz-push',nav=navigator,ios=/iP(hone|ad|od)/.test(nav.userAgent)||nav.platform=='MacIntel'&&nav.maxTouchPoints>1,
app=()=>nav.standalone===true||matchMedia('(display-mode: standalone)').matches,can=()=>'serviceWorker'in nav&&'PushManager'in window&&'Notification'in window,
get=()=>{try{return JSON.parse(localStorage.getItem(LK)||'null')}catch{return null}},put=v=>{try{v?localStorage.setItem(LK,JSON.stringify(v)):localStorage.removeItem(LK)}catch{}};
let lib;const load=()=>lib??=new Promise((ok,no)=>{const s=document.createElement('script');s.src='push-lib.js';s.onload=()=>ok(window.FBP);s.onerror=()=>{lib=null;s.remove();no(Error('lib'))};document.head.append(s)});
const ready=async()=>{const L=await load();await nav.serviceWorker.register('sw.js');const reg=await nav.serviceWorker.ready;lib.m??=L.getMessaging(L.initializeApp(C,'push'));return{L,m:lib.m,reg}};
const token=async()=>{const{L,m,reg}=await ready();return L.getToken(m,{vapidKey:C.vapid,serviceWorkerRegistration:reg})};
const wait=new Map(),seen=new Map(),again=[];let tm,tell,by;
const T=k=>k=='teach',save=(k,t)=>T(k)?KZ.teachJoin(t,true):KZ.pushSave(k,t);let go;
const P=window.KZP={app,on:()=>!!(C.push&&C.vapid),
state(key){if(!P.on())return'';if(!can())return ios&&!app()?'home':'no';if(Notification.permission=='denied')return'blocked';const v=get();return Notification.permission=='granted'&&v&&v.key==key?'on':'off'},
/* The permission question has to come straight from the tap, before anything else loads. */
async turnOn(key){const p=await Notification.requestPermission();if(p!='granted')return p;const t=await token();await save(key,t);put({key,t,d:Date.now()});return'on'},
async turnOff(){const v=get();put(null);if(!v)return;await(T(v.key)?KZ.teachJoin(v.t,false):KZ.pushDrop(v.key,v.t)).catch(()=>{});try{const{L,m}=await ready();await L.deleteToken(m)}catch{}},
/* Phones get a new address now and then, so check once a day, or when the passport link changes. */
async keep(key){const v=get();if(!P.on()||!v||T(v.key)!=T(key)||!can()||Notification.permission!='granted'||v.key==key&&Date.now()-v.d<864e5)return;try{const t=await token();await save(key,t);if(v.t!=t&&!T(key)&&v.key==key)KZ.pushDrop(key,v.t).catch(()=>{});put({key,t,d:Date.now()})}catch{}},
/* Teacher side: compare what was saved with what was there, then wait a few seconds so several changes make one notification. */
saved(id,b,m){if(!P.on()||!b)return;const parts=x=>[x.S||{},...['101','102','103','202','203'].map(k=>x.S?.['s'+k]||{})],B=parts(b),M=parts(m);let f=0,s=0;
M.forEach((q,i)=>{const o=B[i];for(const[k,v]of Object.entries(q.txt||{}))if(/^(tg|tw|ans)\d(_|$)/.test(k)&&String(v).trim()&&v!==o.txt?.[k])f=1;for(const k of Object.keys(q.stamp||{}))if(!o.stamp?.[k])s++;for(const k of Object.keys(o.stamp||{}))if(!q.stamp?.[k])s--});
const c=m.series.filter(k=>!b.series.includes(k)),g=b.series.filter(k=>!m.series.includes(k));if(!f&&!s&&!c.length&&!g.length)return;
const w=wait.get(id)||{f:0,s:0,c:new Set(),t:KZ.pushToks(id).catch(()=>[])};w.f|=f;w.s+=s;c.forEach(k=>w.c.add(k));g.forEach(k=>w.c.delete(k));wait.set(id,w);KZ.pushWarm();clearTimeout(tm);if(document.hidden)P.flush();else tm=setTimeout(P.flush,/^(TEXTAREA|INPUT)$/.test(document.activeElement?.tagName)?12000:4000)},
opened(id,want){P.saved(id,{series:[],S:{}},{series:want,S:{}})},
async flush(){clearTimeout(tm);const l=[...wait];wait.clear();const out=again.splice(0);for(const[id,w]of l){const c=[...w.c].map(k=>(k[0]=='1'?'Urban Kiz ':'Kizomba ')+k),a=[w.f?'new feedback':'',w.s>0?(w.s==1?'a new stamp':w.s+' new stamps'):''].filter(Boolean),
body=[w.f&&by?.()?by()+' left you '+a.join(' and ').replace('new feedback','feedback')+' in your passport.':a.length?'You have '+a.join(' and ')+' in your passport.':'',c.length?c.join(' and ')+(c.length==1?' is':' are')+' open in your passport.':''].filter(Boolean).join(' ');if(body)for(const t of await w.t)out.push({id,t,body,tag:'passport'})}
if(!out.length)return null;try{const q=await KZ.pushSend(out);tell?.(P.said(q));return q}catch{again.push(...out.filter(x=>(x.n=(x.n||0)+1)<4));if(again.length&&!document.hidden)tm=setTimeout(P.flush,8000);return null}},
tell(f){tell=f},
by(f){by=f},
said(q){return q.sent?q.sent==1?'1 phone was notified.':q.sent+' phones were notified.':q.bad?.length?'That phone isn’t set up anymore. They need to turn notifications on again.':'The notification didn’t go out. '+String(q.error||'').slice(0,140)},
/* Teacher side: is this student set up, and does it work? */
tcard(id){if(!P.on())return'';if(!(Date.now()-(seen.get(id)?.d||0)<8000)){const o=seen.get(id);seen.set(id,{...o,d:Date.now()});KZ.pushToks(id).then(l=>{seen.set(id,{n:l.length,d:Date.now()});P.tpaint(id)}).catch(()=>{seen.set(id,{n:-1,d:Date.now()});P.tpaint(id)})}return`<section class="c"><h2>Notifications</h2><div id="kzt" data-kid="${id}">${P.tin(id)}</div></section>`},
tin(id){const n=seen.get(id)?.n;return n>0?`<p>On for ${n==1?'1 phone':n+' phones'}.</p><button class="gh" data-pst="${id}">Send a test</button>`:`<p>${n===0?'Not turned on yet. They turn them on in their passport.':n<0?'Can’t check right now.':'Checking…'}</p>`},
tpaint(id){const e=document.getElementById('kzt');if(e?.dataset.kid==id)e.innerHTML=P.tin(id)},
async test(id){const l=await KZ.pushToks(id);if(!l.length)return'Notifications aren’t turned on in this passport.';const q=await KZ.pushSend(l.map(t=>({id,t,body:'Test from your teacher. Notifications are working.',tag:'test'})));if(q.bad?.length)seen.delete(id);return P.said(q)},
ask(v){return P.on()&&C.tpush?KZ.teachTell(v).catch(()=>{}):Promise.resolve()},
onGo(f){go=f},
/* A teacher's own card. It sits in the Inbox until it is on, then moves to Settings. */
me(set){if(!C.tpush)return'';const s=P.state('teach');if(!s||(s=='on')!=!!set)return'';const h='<section class="c full" id="kzm"><h2>'+(set?'My notifications':'Get notified')+'</h2>';
if(s=='on')return h+'<p>They’re on for this phone. You’ll hear when a student asks a question, wants feedback, or requests access.</p><button class="lk" data-psoff>Turn off</button></section>';
if(s=='no')return h+'<p>This browser can’t show notifications.</p></section>';
if(s=='blocked')return h+'<p>They’re blocked for this site. Open your phone’s settings and allow notifications for Kizomba.</p></section>';
if(s=='home')return h+'<p>Know right away when a student asks a question. On an iPhone, add this page to your Home Screen first:</p><ol class="pso"><li>In Safari, tap the menu on the left side of the address bar.</li><li>Tap <b>Share</b>. On older iPhones, Share is a button at the bottom.</li><li>Tap <b>Add to Home Screen</b>, then <b>Add</b>. If you don’t see it, tap <b>View More</b> first.</li><li>Open <b>Kizomba</b> from your Home Screen and sign in.</li><li>Tap <b>Turn on notifications</b>.</li></ol></section>';
return h+'<p>Know right away when a student asks a question, wants feedback, or requests access.</p><button class="go" data-pson="teach">Turn on notifications</button></section>'},
async news(ids,text){if(!P.on())return null;const out=[];await Promise.all(ids.map(async id=>{for(const t of await KZ.pushToks(id).catch(()=>[]))out.push({id,t,body:text.slice(0,180),tag:'news'})}));return out.length?KZ.pushSend(out):{sent:0}},
card(key,cm){const s=P.state(key);if(!s||s=='no')return'';if(cm){const o=P.card(key);return o.replace('new feedback, a new stamp, a new class or a message from the studio','our classes and events').replace('hear from us when you have our classes','hear from us about our classes').replace('new feedback, stamps or classes','our classes and events').replace('heads-up when you have','heads-up about').replace('the one your teacher sent you','the one in your email')}const h=`<section class="c full" id="kzp"><h2>Notifications</h2>`;
if(s=='on')return h+`<p>They’re on for this phone. You’ll hear from us when you have new feedback, a new stamp, a new class or a message from the studio.</p><button class="lk" data-psoff>Turn off</button></section>`;
if(s=='blocked')return h+`<p>They’re blocked for this site. To get them, open your phone’s settings and allow notifications for Kizomba.</p></section>`;
if(s=='home')return h+`<p>Get a heads-up when you have new feedback, stamps or classes.</p><details><summary>How to turn them on</summary><p>On an iPhone, add your passport to your Home Screen first:</p><ol class="pso"><li>In Safari, tap the menu on the left side of the address bar.</li><li>Tap <b>Share</b>. On older iPhones, Share is a button at the bottom.</li><li>Tap <b>Add to Home Screen</b>, then <b>Add</b>. If you don’t see it, tap <b>View More</b> first.</li><li>Open <b>Kizomba</b> from your Home Screen.</li><li>Go to <b>Passport</b> and tap <b>Turn on notifications</b>.</li></ol><p class="s">If it asks for your link, paste the one your teacher sent you.</p></details></section>`;
return h+`<p>Get a heads-up when you have new feedback, a new stamp, a new class or a message from the studio.</p><button class="go" data-pson>Turn on notifications</button></section>`}};
const seenAll=()=>{try{if(!document.hidden)navigator.serviceWorker?.getRegistration().then(r=>r?.update()).catch(()=>{});navigator.clearAppBadge?.()?.catch(()=>{});window.caches?.delete('kz-badge').catch(()=>{})}catch{}};
if(P.on()){seenAll();document.addEventListener('visibilitychange',seenAll)}
nav.serviceWorker?.addEventListener('message',e=>{if(e.data?.go)go?.(e.data.go)});
document.addEventListener('visibilitychange',()=>{if(document.hidden?wait.size:again.length)P.flush()});
})();
