import re,sys,json
SRC,OUT=sys.argv[1],sys.argv[2]
s=open(SRC).read()
def r(a,b,n=1):
    global s
    c=s.count(a)
    assert c==n,(c,a[:90]); s=s.replace(a,b)
def cut(a,z,b,incl=False):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); i=s.index(a); j=s.index(z,i+len(a))+(len(z) if incl else 0); s=s[:i]+b+s[j:]
cut('<meta name="claude:search"','\n','<meta name="robots" content="noindex"><meta name="referrer" content="no-referrer"><meta name="theme-color" content="#2a0824"><meta name="description" content="Kizomba Mpls student hub"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Kizomba"><meta name="apple-mobile-web-app-status-bar-style" content="black"><link rel="apple-touch-icon" href="logo-icon.png"><link rel="icon" href="logo-icon.png">')
r("<script>\n{\n","<script src=\"firebase-bundle.js\"></script>\n<script src=\"config.js\"></script>\n<script src=\"backend.js\"></script>\n<script src=\"push.js\"></script>\n<script>\n{\n")
s=re.sub(r"location\.hash=('[a-z]+'|d\.go|d\.nt\.split\('-'\)\[0\])",r"nav2(\1)",s)
r("const cur=()=>","const cur=()=>") if False else None
r("cur=()=>{const h=location.hash.slice(1);","MYK=K+'-key',goN=new URLSearchParams(location.search).get('go')||'',nav2=h=>{location.hash=h+(MY&&!ed?'~'+MY:'')},hkey=()=>{const m=location.hash.match(/~([A-Za-z0-9]{20,40})$/);return m?m[1]:''},cur=()=>{let h=location.hash.slice(1).split('~')[0];if(h=='p')h='student';")
r("let who=null,","let MY=null,myst='none',stPin='',CF={},who=null,")
r("const d=await window.claude?.use('db');if(!d)throw 0;","const d=KZ.store;")
r("pin:String(d.pin||'')","pin:'link'")
r("const gated=()=>who&&!ed&&self!==who;","const gated=()=>false;")
r("f=web(pub[k]?.f||codes[k]?.f);","f=web(CF[k]?.f||codes[k]?.f);")
r("const svL=()=>web(pub.sv||codes.sv||pub[ser]?.f||codes[ser]?.f);","const svL=()=>web(ed?codes.sv:who?root().sv||CF[ser]?.v||CF[ser]?.f:'');")
# pages
i=s.index("teach(){if(adm&&!ed)return"); j=s.index("const n=inN();return `<div class=\"w g\"><header",i)
s=s[:i]+"""teach(){if(!ed)return `<div class="w g"><section class="c full" style="justify-items:center;text-align:center;padding-block:32px"><h1>Teachers only</h1><p>Sign in with the Google account Kizomba Mpls added for you.</p><button class="go" style="justify-self:center" data-gin>Sign in with Google</button></section></div>`;"""+s[j:]
r("<p>Locks by itself after 10 minutes without a tap.</p><button class=\"go\" data-lock>Lock now</button>","<p>A backup saves every passport to a file. Keep it somewhere private.</p><div style=\"display:flex;gap:16px;align-items:center;flex-wrap:wrap\"><button class=\"go\" data-bk>Download a backup</button><button class=\"lk\" data-lock>Sign out</button></div>")
r("const tSe=()=>`${tPf()}","const tSe=()=>`${KZP.me(1)}${tPf()}${codesIn?svCard():''}")
r("show up here.</p></section>`}${du}`","show up here.</p></section>`}${du}${KZP.me(0)}`")
r("<h2>Teacher PIN</h2>","<h2>Teacher PIN</h2><p>Type this on a student’s phone to stamp their passport.</p>")
cut("students(){return","\ngate()","""students(){return `<div class="w g"><section class="c full" style="padding-block:28px"><h1>${myst=='wait'?'Opening your passport…':'Open your passport'}</h1>${myst=='wait'?'':`<p>${myst=='missing'?'That link doesn’t open a passport anymore. Ask your teacher for a new one.':myst=='offline'?'Can’t reach your passport right now. Check your internet, then try again.':'Your teacher sends you a private link. Open it once and this phone will remember you. Lost the app? Open that link again.'}</p>${myst=='offline'?'<button class="go" data-again>Try again</button>':''}<label class="f" for="plink">Paste your link<input id="plink" type="text" autocapitalize="off" autocomplete="off" placeholder="https://..."></label><button class="go" data-plink>Open my passport</button>${mailOn()?`<h2 style="margin-top:14px">Lost your link?</h2><p>Type the email you signed up with and we’ll send it again.</p><label class="f" for="lste">Email<input id="lste" type="text" inputmode="email" autocapitalize="off" autocomplete="email" maxlength="120"></label><button class="gh" data-lste>Email me my link</button>`:''}${rqOn?`<h2 style="margin-top:14px">${myRq()&&!myRq().key?'You asked for access':'Taking a class with us?'}</h2><p>${myRq()&&!myRq().key?'We’re waiting for your teacher to say yes.':'Ask for your passport and your teacher will open it.'}</p><button class="gh" data-go="join">${myRq()&&!myRq().key?'See my request':'Request access'}</button>`:''}<p class="s">Not in a class yet?</p><a class="lk" style="padding-block:10px" href="${REG}" target="_blank" rel="noopener">Join Kizomba Mpls</a>${mailOn()?'':'<p class="s">Can’t find your link?</p><a class="lk" style="padding-block:10px" href="mailto:kizombampls@gmail.com?subject=Please%20send%20my%20passport%20link">Email us</a>'}`}</section>${myst=='wait'||myst=='offline'?'':pvP()}</div>`},""")
r("${ed?'':'<section class=\"full\"><button class=\"lk\" data-out>Sign out</button></section>'}","${ed?'':`<section class=\"c full\"><h2>Keep it handy</h2><p>Add this page to your Home Screen and it opens like an app. On iPhone, tap the menu on the left side of the address bar, then Share, then Add to Home Screen. If you don’t see it, tap View More first. On Android, tap the menu, then Add to Home screen.</p><h2>If you lose the app</h2><p>Nothing in your passport is lost. Open your link again, then add it back to your Home Screen. Save your link now, so you always have it.</p><button class=\"go\" style=\"justify-self:start\" data-mylk>Save my link</button><p class=\"s\">Your link is private, so don’t share it. Your teachers can see everything in your passport.</p><button class=\"lk\" data-out>Remove my passport from this phone</button></section>`}")
cut("<section class=\"c\"><h2>Student PIN</h2>","</section>","""<section class="c"><h2>Passport link</h2><p>This private link opens ${esc(x.name)}’s passport. Send it only to them, or let them scan the code.</p><div class="qr">${KZ.qr(plk(who))}</div><button class="go" data-lk="${who}">Send the link</button>${mailOn()?`<label class="f" for="stem">Email<input id="stem" type="text" inputmode="email" autocapitalize="off" autocomplete="off" maxlength="120" value="${esc(x.email||'')}" placeholder="name@example.com"></label><button class="gh" data-stem>Save and email the link</button><p class="s">With an email saved, they can get their link again without asking you.</p>`:''}${ask=='nl'?`<p><b>Make a new link?</b> The old one will stop working.</p><div style="display:flex;gap:10px"><button class="go" data-nl>Yes, new link</button><button class="gh" data-ask="">Keep it</button></div>`:'<button class="lk" data-ask="nl">Make a new link</button>'}</section>""",True)
r("stamps, notes and PIN will be gone for good","stamps and notes will be gone for good")
s=s.replace("Find my name","Open my passport")
s=s.replace("</style>",".svc{background:#fff1dc;border-color:#ffb85c}.svc .lk{padding-block:8px;justify-self:start}.qr svg{width:min(240px,100%);display:block;border-radius:12px}.rcb{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:0 16px 4px;flex-wrap:wrap}.rcb .lk{min-height:44px;margin:0}.rcb .dlq{padding:0;flex:1 1 100%}</style>",1)
# tabs and routing
r("[['students','Students'],...(ed?","[...(ed?[]:[['students','Passport']]),...(ed?")
r("who?'students':me?","who?(ed?'teach':'students'):me?")
r("$('hs').textContent=adm?'Class hub':'Student hub';","$('hs').textContent=ed?'Teacher view':'Student hub';")
r("let c=cur();if(c=='notes'&&who&&!ed)c='student';","let c=cur();if(!ed&&MY&&!who&&ST.has(MY)&&(c=='student'||c=='students'||SR.includes(c)))who=MY;if(!ed&&who&&c=='students')c='student';if(ed&&(c=='students'||(!who&&(c=='student'||c=='notes'))))c='teach';if(c=='notes'&&who&&!ed)c='student';")
r("addEventListener('hashchange',()=>draw(true));","addEventListener('hashchange',()=>{const k=hkey();if(k&&k!=MY&&!ed){openMy(k);return}draw(true)});")
# clicks
r("else if('lock' in d)lockUp();","""else if('lock' in d)(async()=>{if(KZP.state('teach')=='on')await KZP.turnOff();if(busy||dirty.size)say('Saving, then signing out…');await settle();KZ.signOut()})();
else if('gin' in d){b.disabled=true;KZ.signIn().catch(x=>{const c=x?.code||'';if(/closed|cancelled/.test(c))return;say(c=='auth/unauthorized-domain'?'This web address isn’t on the approved list in Firebase yet.':c=='auth/popup-blocked'||navigator.standalone?'Open this page in Safari to sign in as a teacher.':'Google sign-in didn’t work. Try again.')}).finally(()=>b.disabled=false)}
else if('stem' in d){const v=$('stem').value.trim().toLowerCase(),x=ST.get(who),id=who;if(!isEm(v)){say('Check the email address.');return}b.disabled=true;(async()=>{x.email=v;queue(id);await settle();try{await KZ.mailLink(id);say('Sent to '+v+'.')}catch{say('The email didn’t go out. Try again, or tap Send the link.')}b.disabled=false})()}
else if('lste' in d){const v=$('lste').value.trim().toLowerCase();if(!isEm(v)){say('Check your email address.');return}b.disabled=true;KZ.lostLink(v).then(()=>say('If we have that email, your link is on its way. Check your spam folder too.')).catch(()=>{b.disabled=false;say('That didn’t send. Try again in a little while.')})}
else if('plink' in d){const m=$('plink').value.trim().match(/([A-Za-z0-9]{20,40})$/);if(m)openMy(m[1],true);else say('That doesn’t look like a passport link.')}
else if('again' in d)openMy(MY||hkey());
else if('qsv' in d){const v=$('qsv').value.trim();if(!/^https:\/\/(drive|docs)\.google\.com\//.test(v)){say('Paste the folder link. It starts with https://drive.google.com');$('qsv').focus()}else{codes.sv=v;$('qsv').blur();saveCodes(b).then(()=>{if(svOk===v){const y=scrollY;draw();scrollTo(0,y)}else codes.sv=''})}}
else if(d.lk)sendLk(d.lk);
else if('mylk' in d){const t='My Kizomba Mpls passport. This link is private: '+plk(MY);(async()=>{try{if(navigator.share){await navigator.share({text:t});return}await navigator.clipboard.writeText(t);say('Copied. Paste it somewhere safe, like your notes.')}catch(e){if(e?.name!='AbortError')say('Couldn’t copy the link. Ask your teacher to send it.')}})()}
else if('nl' in d){b.disabled=true;(async()=>{while(busy||dirty.size)await new Promise(r=>setTimeout(r,100));const o=who,v=cp(ST.get(o));gone.add(o);const n=await KZ.move(o,v);for(const[k,x]of[...NDR])if(k.startsWith(o+'|')){NDR.delete(k);NDR.set(n+k.slice(o.length),x)}drS();ST.delete(o);BASE.delete(o);ST.set(n,norm(v));BASE.set(n,cp(norm(v)));who=n;ask='';draw();say('New link ready. The old one no longer works.')})().catch(()=>{gone.delete(who);ask='';draw();say('That didn’t work. Try again.')})}
else if('bk' in d){const o={made:new Date().toISOString(),students:Object.fromEntries(ST),codes},a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o,null,1)],{type:'application/json'}));a.download='kizomba-hub-backup-'+o.made.slice(0,10)+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),9000);say('Backup saved. Keep it private.')}""")
cut("else if('out' in d){","\n","else if('out' in d){try{localStorage.removeItem(MYK)}catch{}stopMy?.();stopMy=null;ST.clear();BASE.clear();dirty.clear();MY=self=rem=null;myst='none';leave();nav2('home');draw(true)}")
cut("function lockUp()","\n","function lockUp(){}")
cut("const idle=()=>","\n","const idle=()=>{};")
i=s.index("async function unlock(k,b)"); j=s.index("async function saveCodes",i)
s=s[:i]+"""let stopMy=null;const plk=k=>location.origin+location.pathname+'#p~'+k,settle=async()=>{for(let i=0;i<80&&(busy||dirty.size);i++){if(!busy)flush();await new Promise(r=>setTimeout(r,100))}};
const lkMsg=id=>'Hi '+(ST.get(id)?.name||'').trim().split(/\\s+/)[0]+'! This is your Kizomba Mpls '+(isCm(ST.get(id))?'community profile':'passport')+': '+plk(id)+' It’s private, so please don’t share it. Keep this message. If you ever lose the app, this link gets you back in.';
async function sendLk(id){const x=ST.get(id),t=lkMsg(id);try{if(navigator.share){await navigator.share({text:t});return}await navigator.clipboard.writeText(t);say('Copied. Paste it in a message to '+x.name+'.')}catch(e){if(e?.name!='AbortError')say('Couldn’t copy the link. Let them scan the code in Notes and settings.')}}
let codesIn=false;const svCard=()=>{const v=savedSv(),n=[...ST.values()].filter(x=>v&&x.S.sv===v).length;return v?`<section class="c full svc"><h2>Student videos folder is on</h2><p>${n==ST.size?(n==1?'1 passport has':'All '+n+' passports have')+' the button in Homework.':n+' of '+ST.size+' passports have the button so far. Stay on this page a moment.'}</p><a class="lk" href="${esc(web(v))}" target="_blank" rel="noopener">Open the folder</a></section>`:`<section class="c full svc"><h2>Add your student videos folder</h2><p>Students don’t have an upload button yet. Paste your Google Drive folder link here to turn it on.</p><label class="f" for="qsv">Google Drive folder link<input id="qsv" type="text" inputmode="url" autocapitalize="off" autocomplete="off" placeholder="https://drive.google.com/..."></label><button class="go" data-qsv>Turn it on</button></section>`};const savedSv=()=>(svOk??codes.sv??'').trim();let svOk=null;function loadCF(){const x=ST.get(MY);if(x)for(const k of x.series)if(CF[k]==null){CF[k]={};KZ.classLink(k).then(f=>{CF[k]=f;if((f.f||f.v)&&!/INPUT|TEXTAREA/.test(document.activeElement?.tagName||''))draw()})}}
async function openMy(k,jump){stopMy?.();stopMy=null;if(MY&&MY!=k){ST.delete(MY);BASE.delete(MY);dirty.delete(MY);CF={};leave()}MY=k;self=rem=k;myst='wait';if(jump)nav2('student');draw(true);if(myRq()&&!myRq().key)KZ.gotLink(k).then(y=>{if(y)setRq(null)}).catch(()=>{});setTimeout(()=>{if(k==MY&&!ed&&!ST.has(k)&&myst=='wait'){myst='offline';if(cur().startsWith('student'))draw()}},12000);
stopMy=await KZ.open(k,q=>{if(k!=MY||ed)return;const first=!ST.has(k);if(!first&&(dirty.has(k)||busy))return;const v=norm(cp(q.data()));if(!first&&jq(v,ST.get(k)))return;ST.set(k,v);BASE.set(k,cp(v));myst='ok';dbs='ok';if(first)try{localStorage.setItem(MYK,k)}catch{}if(who)setS(ser);loadCF();if(first||!document.querySelector('.pl iframe')&&!/INPUT|TEXTAREA/.test(document.activeElement?.tagName||'')){const y=scrollY;draw();scrollTo(0,y)}else if(who)$('sub').innerHTML=subH(cur())},why=>{if(k!=MY||ed)return;if(why=='missing'){try{localStorage.removeItem(MYK)}catch{}ST.delete(k);MY=self=rem=null;who=null;myst=why;nav2('students')}else{if(ST.has(k))return;myst=why}draw(true)})}
async function unlock(k,b){const v=code($('code').value);if(!v){say('Type your class code first.');$('code').focus();return}if(!who)return;if(Date.now()<bad5){say('Too many tries. Wait a minute, then try again.');return}b.disabled=true;try{await settle();await KZ.unlock(MY,k,v);const x=ST.get(MY);if(!x.series.includes(k))x.series.push(k);const o=BASE.get(MY);if(o&&!o.series.includes(k))o.series.push(k);loadCF();draw(true);say(CN[k]+' is open. Welcome in!')}catch(e){b.disabled=false;if(e?.code=='permission-denied'){if(++tries>4){tries=0;bad5=Date.now()+6e4}say('That code doesn’t match. Check it with your instructor.')}else say('Couldn’t check the code. Check your internet, then try again.')}}
"""+s[j:]
i=s.index("function tryStamp()"); j=s.index("let ht,hb;const stop",i)
s=s[:i]+"""async function tryStamp(){const v=$('stpin').value.trim();if(Date.now()<bad5){say('Too many tries. Wait a minute, then try again.');return}if(!goodPin(v)){say('Type the teacher PIN.');return}$('stpin').blur();await webStamp(stp,v)}
async function webStamp(m,v){const k=ser,dt=new Date().toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});try{await settle();await KZ.stamp(MY,k,m,dt,v);tries=0;if(v){stPin=v;stOk=Date.now()+3e4}for(const o of[ST.get(MY),BASE.get(MY)])if(o){const q=k=='201'?o.S:(o.S['s'+k]={...blank(),...(o.S['s'+k]||{})});q.stamp={...q.stamp,[m]:dt}}setS(k);stp='';if(nwGet(MY))nwSee('s'+k);const y=scrollY;draw();scrollTo(0,y);say(M[m][0]+' stamped!')}catch(e){if(e?.code=='permission-denied'&&!v)stamp(m,1);else if(e?.code=='permission-denied'){stOk=0;if(++tries>4){tries=0;bad5=Date.now()+6e4}say('That’s not the teacher PIN.');if($('stpin')){$('stpin').value='';$('stpin').focus()}}else say('Couldn’t save the stamp. Check your internet, then try again.')}}
function stamp(m,ask){if(S.stamp[m])return;if(who&&!ed){if(Date.now()<stOk&&stPin){webStamp(m,stPin);return}if(!ask){webStamp(m);return}stp=m;draw();$('stpin').focus({preventScroll:true});$('stbox').scrollIntoView({block:'center'});return}stp='';keep(()=>S.stamp[m]=new Date().toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}));say(M[m][0]+' stamped!')}
"""+s[j:]
r("codes=t;pub=o;say('Saved.')","codes=t;pub=o;svOk=t.sv;putSv();say('Saved.')")
# start-up
i=s.index("setTimeout(()=>{slow=true;"); j=s.index("(async()=>{try{for(const n of[1,2,3,4,2021",i)
s=s[:i]+"""const typing=()=>!!document.querySelector('.pl iframe')||/INPUT|TEXTAREA/.test(document.activeElement?.tagName||'');adm=true;store=KZ.store;let cnS=null;slow=true;let stopT=null;
const putSv=()=>{if(!ed||!codesIn||dbs!='ok')return;const v=savedSv();for(const[id,x]of ST){const w=x.series.length?v:'';if((x.S.sv||'')!==w){x.S.sv=w;queue(id)}}putMv()},lastKey=()=>{try{return localStorage.getItem(MYK)||''}catch{return''}};{const k=hkey()||lastKey();if(k)openMy(k,cur()=='student'||goN=='student');else if(myRq()&&!myRq().key)watchRq()}draw(true);
KZ.onTeacher((yes,mail,why)=>{if(why=='denied')say('That Google account isn’t on the teacher list.');if(why=='offline')say('Can’t check your account. Check your internet, then try again.');
if(!yes){if(!ed)return;ed=false;TU='';pfD=null;vids={};vidIn=false;vdD={};vlk={};vlD={};vdO=false;cnS?.();cnS=null;cns=[];stopT?.();stopT=null;who=null;ST.clear();BASE.clear();dirty.clear();pin=null;codes={};busy=false;MY=self=rem=null;const k=lastKey();nav2('home');if(k)openMy(k);draw(true);return}
if(ed)return;ed=true;TU=KZ.uid();pfD=null;cnS?.();cnS=KZ.classNotes((l,v,q)=>{cns=l;const w=!vidIn||!jq(v,vids)||!jq(q,vlk);vids=v;vlk=q;vidIn=true;if(w)putMv();if(ed&&tt=='notes'&&cur()=='teach'&&!typing())kpY()});KZP.by(()=>myN());KZP.keep('teach');if(goN=='teach'||KZP.app()&&cur()=='home'){tt='inbox';nav2('teach')}stopMy?.();stopMy=null;who=null;self=rem=null;ST.clear();BASE.clear();dirty.clear();dbs='wait';
store.doc('teach/pin').get().then(x=>{pin=x.exists?String(x.data().pin||''):'';draw()}).catch(()=>{});
store.doc('teach/codes').get().then(x=>{if(x.exists){codes=cp(x.data());if(!codes.sv)codes.sv=SR.map(k=>codes[k]?.f).find(Boolean)||'';KZ.syncClasses(codes);if(!typing())draw()}codesIn=true;svOk=codes.sv||'';putSv()}).catch(()=>{});
const cmB=new Set(),cmGo=x=>{cmB.add(x.id);const email=isEm(x.contact)?x.contact.toLowerCase():'';KZ.approve(x,norm({name:x.name,series:[],email,upd:x.up,why:x.why,last:iso0()})).then(n=>{say(x.name.trim().split(/\\s+/)[0]+' joined the community.');return email&&KZ.mailLink(n).then(()=>KZ.linkSent(x.id)).catch(()=>{})}).catch(()=>{})};
KZ.asks(l=>{rqs=l;for(const x of l)if(x.cm&&!x.ok&&!cmB.has(x.id))cmGo(x);if(!rqOn){rqOn=true;store.doc('open/rq').set({on:true}).catch(()=>{})}if(ed&&!typing()){const y=scrollY;draw();scrollTo(0,y)}});
const run=()=>stopT=store.collection('students').onSnapshot(q=>{if(!q.metadata.fromCache)dbs='ok';const seen=new Set();for(const x of q.docs){if(gone.has(x.id))continue;seen.add(x.id);if(!dirty.has(x.id)){const v=norm(cp(x.data()));ST.set(x.id,v);BASE.set(x.id,cp(v))}}
if(!q.metadata.fromCache)for(const id of[...ST.keys()])if(!seen.has(id)&&!dirty.has(id)&&id!=who)ST.delete(id);
if(who){if(!ST.has(who)){leave();nav2('teach')}else setS(ser)}
putSv();putMv();if(!typing()){const y=scrollY;draw();scrollTo(0,y)}else if($('ros')&&!who)$('ros').innerHTML=rosH()},()=>{dbs='late';if(!typing())draw()});run();
if(cur()=='teach')draw(true);else if(['home','history','watch'].includes(cur())){const y=scrollY;draw();scrollTo(0,y)}else nav2('teach')});
"""+s[j:]
# opening the site always starts on Home; a private link still opens its passport, and a refresh stays put
i=s.index("draw();\ngetPub().then")
s=s[:i]+"""const offP=()=>{if(/^#p~/.test(location.hash))history.replaceState(null,'','#student~'+hkey())},LS=K+'-left';let hidAt=0;
{let left=0;try{left=+sessionStorage.getItem(LS)||0}catch{}const nt=performance.getEntriesByType?.('navigation')[0]?.type,k=hkey();if(/^#p~/.test(location.hash))offP();else if(goN)history.replaceState(null,'',location.pathname+location.hash);else if(nt!='back_forward'&&!(nt=='reload'&&performance.timeOrigin-left<5000)&&cur()!='home'&&cur()!='join')history.replaceState(null,'',location.pathname+location.search+'#home'+(k?'~'+k:''))}
addEventListener('pagehide',()=>{try{sessionStorage.setItem(LS,Date.now())}catch{}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)hidAt=Date.now();else if(hidAt&&Date.now()-hidAt>18e5&&!typing()&&!dirty.size&&cur()!='home')nav2('home')});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!ed&&pubAt&&Date.now()-pubAt>3e5)getPub().then(()=>{if(cur()=='home'&&!typing()){const y=scrollY;draw();scrollTo(0,y)}}).catch(()=>{})});
"""+s[i:]
r("addEventListener('hashchange',()=>{","addEventListener('hashchange',()=>{offP();")
r("say(a.length+(a.length==1?' student added.':' students added.'))","say(a.length+(a.length==1?' student added.':' students added.')+' Send each one their link.')")
# notifications
r("const putMv=()=>{};","const putMv=()=>{if(!ed||!vidIn||dbs!='ok')return;for(const[id,x]of ST){const o={};for(const k of[...x.series].sort())for(const m of mvK(k)){const u=mvG(vids,m,k);if(u)o[mvI(m,k)]=u}const v=Object.keys(o).length?JSON.stringify(o):'';if((x.S.mv||'')!==v){x.S.mv=v;queue(id)}}};")
i=s.index('<section class="c full"><h2>Teacher PIN</h2>');j=s.index('</section>',i)+10;s=s[:i]+s[j:]
r("lkB=()=>''","lkB=id=>`<button class=\"go\" data-lk=\"${id}\">Send link</button>`")
r("const tellT=()=>{};","const tellT=(kind,n)=>{const v={key:MY,k:ser,n:+n,kind};if(MY&&!ed)settle().then(()=>KZP.ask(v)).catch(()=>{})};KZP.onGo(g=>{if(g=='teach'&&ed){tt='inbox';leave();if(cur()=='teach')draw(true);else nav2('teach')}else if(g=='student'&&MY&&!ed)nav2('student')});")
r("await KZ.ask(v);setRq(v);","await KZ.ask(v);KZP.ask({kind:'r'});setRq(v);")
r('<meta name="robots" content="noindex">','<meta name="robots" content="noindex"><link rel="manifest" href="manifest.webmanifest">')
r("await ref.set(cp(m));BASE.set(id,cp(m));","await ref.set(cp(m));if(ed)KZP.saved(id,b,m);BASE.set(id,cp(m));")
r("if(y){bump(y,x.want);queue(x.key)}say(d.rqn?","if(y){bump(y,x.want);queue(x.key);KZP.opened(x.key,x.want)}say(d.rqn?")
r("say(v.t?'Posted. Students see it on Home.':'Message taken down.')","say(v.t?'Posted. Students see it on Home.':'Message taken down.');if(v.t)KZP.news([...ST.keys()],v.t).then(q=>{if(q?.sent)say('Posted, and '+q.sent+(q.sent==1?' phone was notified.':' phones were notified.'))}).catch(()=>{})")
r("${ed?'':`<section class=\"c full\"><h2>Keep it handy</h2>","${ed?'':(KZP.state(MY)=='on'?KZP.card(MY,isCm(ST.get(MY))):'')+`<section class=\"c full\"><h2>Keep it handy</h2>")
r("student(){return `<div class=\"w g\">${unB()}${btB()}${asB(pass)}${visas()}","student(){return `<div class=\"w g\">${unB()}${btB()}${asB(pass)}${visas()}${ed||KZP.state(MY)=='on'?'':KZP.card(MY,isCm(ST.get(MY)))}")
r("student(){return `","student(){if(cmMe()&&who==MY)return cmP();return `")
s=s.replace("[['students','Passport']]","[['students',cmMe()?'Profile':'Passport']]");assert "cmMe()?'Profile':'Passport']]),...(ed?" in s
assert s.count(":'Open my passport'}</button>${spL(")==1;s=s.replace(":'Open my passport'}</button>${spL(",":cmMe()?'Open my profile':'Open my passport'}</button>${spL(")
r("for everyone with a passport or community profile, for 2 weeks.</p>","for everyone with a passport or community profile, for 2 weeks.${KZP.on()?' It also pops up on the phone of everyone who turned on notifications.':''}</p>")
r("let mt;const say=t=>{","KZP.tell(t=>say(t));let mt;const say=t=>{")
r("""<section class="c"><h2>Classes unlocked</h2>""","""${KZP.tcard(who)}<section class="c"><h2>Classes unlocked</h2>""")
r("else if('gin' in d){","else if('pst' in d){b.disabled=true;KZP.test(d.pst).then(say).catch(()=>say('That didn’t send. Check your internet, then try again.')).finally(()=>b.disabled=false)}\nelse if('gin' in d){")
r("else if('gin' in d){","""else if('pson' in d){b.disabled=true;KZP.turnOn(d.pson||MY).then(v=>{const y=scrollY;draw();scrollTo(0,y);say(v=='on'?'Notifications are on.':v=='denied'?'Your phone blocked them. You can allow them in settings.':'Notifications are still off.')}).catch(()=>{b.disabled=false;say('That didn’t work. Check your internet, then try again.')})}
else if('psoff' in d){b.disabled=true;KZP.turnOff().finally(()=>{const y=scrollY;draw();scrollTo(0,y);say('Notifications are off.')})}
else if('gin' in d){""")
r("else if('out' in d){try{","else if('out' in d){KZP.turnOff();try{")
r("if(who)setS(ser);loadCF();","if(first)KZP.keep(k);if(who)setS(ser);loadCF();")
r("<h2>What we don’t do</h2>","${KZP.on()?'<h2>Notifications</h2><p>If you turn on notifications, we save a code for your phone so we can send them. You can turn them off any time in your passport.</p>':''}<h2>What we don’t do</h2>")
r('.gdl h2{','.pso{margin:6px 0;padding-left:22px;display:grid;gap:8px;line-height:1.5}.gdl h2{')
for bad in("window.claude","claude"):
    assert bad not in s,bad
r("let rqOn=false,","let rqOn=true,")
import hashlib,os
# update check: an open page compares its own version with version.json. Back after 10+ minutes away with nothing half done, it refreshes itself; otherwise it shows a button.
r("const putSv=()=>",r"""{const V=document.querySelector('meta[name="kz-v"]')?.content,at=location.pathname;let away=0,last=0,nw='',bz=false;
const open=()=>typing()||dirty.size||[...document.querySelectorAll('main input:not([type=file]):not([type=checkbox]):not([type=radio]):not([type=range]),main textarea')].some(x=>x.value!==x.defaultValue)||[...document.querySelectorAll('video')].some(v=>!v.paused);
const go=async()=>{if(dirty.size)flush();for(let i=0;i<20&&dirty.size;i++)await new Promise(k=>setTimeout(k,200));location.reload()};
const pill=()=>{if(document.getElementById('upd'))return;const b=document.createElement('button');b.id='upd';b.type='button';b.textContent='Update ready. Tap to refresh';b.onclick=()=>{b.textContent='Updating…';b.disabled=true;go()};document.body.append(b)};
const check=async auto=>{if(!V||bz||document.hidden||!auto&&Date.now()-last<6e4)return;bz=true;last=Date.now();try{if(!nw){const j=await(await fetch('version.json?t='+Date.now(),{cache:'no-store'})).json();if(j.v&&j.v!==V){const t=await(await fetch(at+location.search,{cache:'reload'})).text();if(t.includes('name="kz-v" content="'+j.v+'"'))nw=j.v}}if(nw){if(auto&&!open()&&Date.now()-last<6e3)go();else pill()}}catch{}bz=false};
document.addEventListener('visibilitychange',()=>{if(document.hidden)away=Date.now();else check(away&&Date.now()-away>6e5)});addEventListener('pageshow',e=>{if(e.persisted)check(false)});setInterval(()=>check(false),6e5);setTimeout(()=>check(false),5e3)}
const putSv=()=>""")
s=s.replace("</style>","#upd{position:fixed;z-index:10;left:50%;transform:translateX(-50%);bottom:calc(92px + env(safe-area-inset-bottom));background:#ffb85c;color:#2a0824;border:0;border-radius:999px;padding:14px 24px;min-height:48px;font:700 16px/1.2 inherit;font-family:inherit;white-space:nowrap;box-shadow:0 8px 30px rgba(0,0,0,.45)}</style>",1)
for f in('firebase-bundle.js','config.js','backend.js','push.js','logo-icon.png'):  # new address whenever a file changes, so phones never mix old and new
    s=s.replace('="'+f+'"','="'+f+'?v='+hashlib.sha256(open(os.path.join(OUT,f),'rb').read()).hexdigest()[:8]+'"')
# only this site's own code may run; code hidden in saved data is refused by the browser
import base64,re
inl=re.findall(r'<script>(.*?)</script>',s,re.S);assert len(inl)==1,len(inl)
csp="script-src 'self' 'sha256-"+base64.b64encode(hashlib.sha256(inl[0].encode()).digest()).decode()+"' https://apis.google.com; object-src 'none'; base-uri 'self'; form-action 'self'"
s=s.replace('<meta charset="utf-8">','<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="'+csp+'">',1);assert csp in s
ver=hashlib.sha256(s.encode()).hexdigest()[:10];s=s.replace('<meta charset="utf-8">','<meta charset="utf-8"><meta name="kz-v" content="'+ver+'">',1)
open(OUT+'/index.html','w').write(s);open(OUT+'/version.json','w').write(json.dumps({'v':ver}))
