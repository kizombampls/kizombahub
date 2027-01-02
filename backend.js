/* Kizomba Mpls hub: saving and sign-in for the website. No student information is stored in this file. */
(()=>{const F=window.FB,app=F.initializeApp(window.KZ_CONFIG),auth=F.getAuth(app),db=F.getFirestore(app);
const D=p=>F.doc(db,p),copy=x=>JSON.parse(JSON.stringify(x)),PUB=x=>({name:x.name,series:x.series,S:x.S}),PRV=x=>({notes:x.notes||[],folder:x.folder||'',...(x.last?{last:x.last}:{}),...(x.email?{email:x.email}:{}),...(x.upd?{upd:true}:{}),...(x.why?{why:x.why}:{})});
const snap=(id,data,cache)=>({id,exists:!!data,data:()=>data,metadata:{fromCache:!!cache}});
const newKey=()=>{const a='abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789',b=crypto.getRandomValues(new Uint32Array(24));return[...b].map(n=>a[n%a.length]).join('')};
let teacher=false;
/* Phones that turned on notifications. Each one is kept under the passport it belongs to. */
const tid=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].slice(0,16).map(x=>x.toString(16).padStart(2,'0')).join(''),dropToks=async id=>{if(!window.KZ_CONFIG.push)return;try{const q=await F.getDocs(F.collection(db,`students/${id}/push`));for(const x of q.docs)await F.deleteDoc(D(`students/${id}/push/${x.id}`))}catch{}};
const stu=/^students\/([A-Za-z0-9]+)$/;
const store={
doc:p=>{const m=p.match(stu);return{
async get(){const q=await F.getDoc(D(p));if(!q.exists())return snap(p.split('/').pop(),null,q.metadata.fromCache);let d=q.data();if(m&&teacher){const r=await F.getDoc(D('private/'+m[1]));d={...d,...(r.exists()?r.data():{})}}return snap(q.id,d,q.metadata.fromCache)},
async set(v){v=copy(v);if(m){const b=F.writeBatch(db);if(teacher){b.set(D(p),PUB(v));b.set(D('private/'+m[1]),PRV(v))}else b.update(D(p),{name:v.name,S:v.S});return b.commit()}
if(p=='open/series'){const b=F.writeBatch(db),o={pl:v.pl||''};if(v.dn!=null)o.dn=v.dn;if(v.du!=null)o.du=v.du;b.set(D(p),o);for(const k of['101','102','103','201','202','203'])b.set(D('classes/'+k),{f:v[k]?.f||'',v:v.sv||''});return b.commit()}
return F.setDoc(D(p),v)},
async delete(){if(m){await dropToks(m[1]);await F.deleteDoc(D('pass/'+m[1])).catch(()=>{});const b=F.writeBatch(db);b.delete(D(p));b.delete(D('private/'+m[1]));return b.commit()}return F.deleteDoc(D(p))}}},
collection:c=>({doc:()=>({id:newKey()}),
async get(){const q=await F.getDocs(F.collection(db,c));return{docs:q.docs.map(x=>snap(x.id,x.data()))}},
/* Ask for metadata too. Without it, when this phone already holds every student, nobody hears that the full list has arrived. */
onSnapshot(ok,no){let A=null,B=null,fa,fb;const X={includeMetadataChanges:true},go=()=>{if(A&&B)ok({metadata:{fromCache:fa||fb},docs:A.docs.map(x=>snap(x.id,{...x.data(),...(B.get(x.id)||{})}))})};
const u=F.onSnapshot(F.collection(db,c),X,q=>{const n=fa!==q.metadata.fromCache||q.docChanges().length;fa=q.metadata.fromCache;A=q;if(n)go()},no),w=F.onSnapshot(F.collection(db,'private'),X,q=>{const n=fb!==q.metadata.fromCache||q.docChanges().length;fb=q.metadata.fromCache;B=new Map(q.docs.map(x=>[x.id,x.data()]));if(n)go()},no);return()=>{u();w()}}})};
let ready;const anon=()=>ready??=new Promise((ok,no)=>{const u=F.onAuthStateChanged(auth,async x=>{u();try{ok(x||(await F.signInAnonymously(auth)).user)}catch(e){ready=null;no(e)}})});
window.KZ={store,newKey,
async open(key,ok,no){try{const u=await anon();const q=await F.getDoc(D('students/'+key));if(!q.exists()){no('missing');return()=>{}}
await F.setDoc(D('links/'+u.uid),{key}).catch(()=>{});
return F.onSnapshot(D('students/'+key),{includeMetadataChanges:true},x=>x.metadata.hasPendingWrites?0:x.exists()?ok(snap(key,x.data(),x.metadata.fromCache)):x.metadata.fromCache||no('missing'),()=>no('offline'))}catch(e){no(e.code=='permission-denied'?'missing':'offline');return()=>{}}},
async syncClasses(c){try{for(const k of['101','102','103','201','202','203']){const w={f:c[k]?.f||'',v:c.sv||''},q=await F.getDoc(D('classes/'+k)),h=q.exists()?q.data():{};if((h.f||'')!=w.f||(h.v||'')!=w.v)await F.setDoc(D('classes/'+k),w)}}catch{}},
async classLink(k){try{const q=await F.getDoc(D('classes/'+k));return q.exists()?q.data():{}}catch{return{}}},
/* The database itself checks the teacher PIN and class code. Neither one is ever sent to a student's phone. */
async stamp(key,k,m,date,pin){const b=F.writeBatch(db);if(pin)b.set(D(`students/${key}/proof/stamp`),{pin,t:F.serverTimestamp()});b.update(D('students/'+key),{[(k=='201'?'S.':`S.s${k}.`)+'stamp.'+m]:date});await b.commit()},
async unlock(key,k,code){const b=F.writeBatch(db);b.set(D(`students/${key}/proof/code`),{code,k,t:F.serverTimestamp()});b.update(D('students/'+key),{series:F.arrayUnion(k)});await b.commit()},
async move(key,v){await dropToks(key);const n=newKey(),b=F.writeBatch(db);v=copy(v);b.set(D('students/'+n),PUB(v));b.set(D('private/'+n),PRV(v));b.delete(D('students/'+key));b.delete(D('private/'+key));await b.commit();try{const q=await F.getDoc(D('pass/'+key)),r=await F.getDoc(D('teach/pc'));if(q.exists()){await F.setDoc(D('pass/'+n),q.data());await F.deleteDoc(D('pass/'+key))}if(r.exists())await F.setDoc(D('teach/pc'),{m:Object.fromEntries(Object.entries(r.data().m||{}).map(([a,k])=>[a,k==key?n:k]))})}catch{}return n},
async pushSave(key,t){await anon();await F.setDoc(D(`students/${key}/push/${await tid(t)}`),{tok:t,t:F.serverTimestamp()})},
async pushDrop(key,t){await F.deleteDoc(D(`students/${key}/push/${await tid(t)}`))},
async pushToks(key){const q=await F.getDocs(F.collection(db,`students/${key}/push`));return q.docs.map(x=>x.data().tok).filter(t=>typeof t=='string'&&t.length>20)},
/* The sending script checks this sign-in against the same teacher list before it sends anything. */
/* Teachers' phones are kept in the studio's own sending script, not here. */
async teachPost(v,u){const r=await fetch(window.KZ_CONFIG.push,{method:'POST',keepalive:true,headers:{'Content-Type':'text/plain'},body:JSON.stringify({idt:await u.getIdToken(),...v})});return r.json()},
async teachJoin(tok,on){const q=await KZ.teachPost({act:'join',tok,on},auth.currentUser);if(!q.ok)throw Error(q.error||'join')},
async teachTell(v){return KZ.teachPost({act:'tell',...v},await anon())},
/* The sending script looks up the email itself, so a link only ever goes to the address saved with that passport. */
watchPass(key,fn){return F.onSnapshot(D('pass/'+key),x=>fn(x.exists()?x.data():null),()=>{})},
async passMap(){const q=await F.getDoc(D('teach/pc'));return q.exists()&&q.data().m||{}},
async savePass(l,m){const b=F.writeBatch(db);for(const[k,v]of l)b.set(D('pass/'+k),v);b.set(D('teach/pc'),{m});await b.commit()},
async mailLink(key){const q=await KZ.teachPost({act:'link',key},auth.currentUser);if(!q.ok)throw Error(q.error||'mail')},
async lostLink(email){const q=await KZ.teachPost({act:'lost',email},await anon());if(!q.ok)throw Error(q.error||'mail')},
pushWarm(){auth.currentUser?.getIdToken().catch(()=>{})},
async pushSend(l){const r=await fetch(window.KZ_CONFIG.push,{method:'POST',keepalive:l.length<60,headers:{'Content-Type':'text/plain'},body:JSON.stringify({idt:await auth.currentUser.getIdToken(),msgs:l.map(({t,body,tag})=>({t,body,tag}))})}),q=await r.json();for(const t of q.bad||[]){const x=l.find(y=>y.t==t);if(x)KZ.pushDrop(x.id,t).catch(()=>{})}return q},
/* A community profile has no classes, so nobody has to approve it. The database only allows an empty one, once per phone. */
async joinCm({name,email,upd,why,last}){const u=await anon(),k=newKey(),b=F.writeBatch(db);b.set(D('students/'+k),{name,series:[],S:{}});b.set(D('private/'+k),{email,upd:!!upd,why:why||'',last});b.set(D('links/'+u.uid),{key:k});await b.commit();return k},
/* Asking for access. A request opens nothing until a teacher approves it. */
async ask(v){const u=await anon();await F.setDoc(D('requests/'+u.uid),{...copy(v),t:F.serverTimestamp()})},
async watchAsk(fn){try{const u=await anon();return F.onSnapshot(D('requests/'+u.uid),x=>{if(x.exists())fn(x.data());else if(!x.metadata.fromCache)fn(null)},()=>{})}catch{return()=>{}}},
async dropAsk(){const u=await anon();await F.deleteDoc(D('requests/'+u.uid))},
asks(fn){return F.onSnapshot(F.collection(db,'requests'),q=>fn(q.docs.map(x=>{const v=x.data();return{id:x.id,name:String(v.name||''),contact:String(v.contact||''),want:(Array.isArray(v.want)?v.want:[]).filter(k=>/^(10|20)[123]$/.test(k)),key:/^[A-Za-z0-9]{20,40}$/.test(v.key||'')?v.key:'',ok:v.ok||'',sent:!!v.sent,cm:Array.isArray(v.want)&&v.want.includes('cm')&&!v.key,up:Array.isArray(v.want)&&v.want.includes('up'),why:String((Array.isArray(v.want)?v.want:[]).find(k=>/^why_/.test(k))||'').slice(4)}}).filter(x=>x.name&&(x.want.length||x.cm))),()=>{})},
/* Link sent: the phone or email isn't needed anymore, so it goes. */
linkSent(id){const b=F.writeBatch(db);b.update(D('requests/'+id),{sent:true,contact:''});return b.commit()},
/* Opened with the link on the phone that asked: the request is finished. */
async gotLink(key){const u=await anon(),q=await F.getDoc(D('requests/'+u.uid));if(!q.exists()||q.data().ok!=key)return false;await F.deleteDoc(D('requests/'+u.uid));return true},
decline(id){return F.deleteDoc(D('requests/'+id))},
async approve(x,v){let id='';const b=F.writeBatch(db);if(x.key){b.update(D('students/'+x.key),{series:F.arrayUnion(...x.want)});b.delete(D('requests/'+x.id))}else{const n=id=x.cm?(await tid('cm'+x.id)).slice(0,24):newKey();v=copy(v);b.set(D('students/'+n),PUB(v));b.set(D('private/'+n),PRV(v));b.update(D('requests/'+x.id),{ok:n})}await b.commit();return id},
onTeacher(fn){F.onAuthStateChanged(auth,async u=>{if(!u||u.isAnonymous){teacher=false;fn(false);return}try{await F.getDoc(D('teach/pin'));teacher=true;fn(true,u.email)}catch(e){teacher=false;if(e.code=='permission-denied'){await F.signOut(auth);ready=null;fn(false,null,'denied')}else fn(false,null,'offline')}})},
uid(){return auth.currentUser?.uid||''},
/* Notes teachers leave each other about a class. Kept with the teacher-only records. */
classNotes(fn){return F.onSnapshot(F.collection(db,'teach'),q=>fn(q.docs.filter(x=>/^cn_[A-Za-z0-9]+$/.test(x.id)).map(x=>{const v=x.data();return{id:x.id,k:String(v.k||''),n:+v.n||1,t:String(v.t||''),by:String(v.by||''),nm:String(v.nm||''),d:+v.d||0}}),Object.fromEntries(Object.entries(q.docs.find(x=>x.id=='vids')?.data()?.m||{}).filter(e=>typeof e[1]=='string')),(v=>({ov:String(v.ov||''),up:String(v.up||'')}))(q.docs.find(x=>x.id=='vids')?.data()||{}),{l:q.docs.filter(x=>/^pn_[A-Za-z0-9]+$/.test(x.id)).map(x=>{const v=x.data();return{id:x.id,k:String(v.k||''),n:+v.n||1,t:String(v.t||''),x:String(v.x||''),u:String(v.u||''),by:String(v.by||''),nm:String(v.nm||''),d:+v.d||0}}),f:String(q.docs.find(x=>x.id=='pf')?.data()?.u||''),s:q.docs.filter(x=>/^sg_[A-Za-z0-9]+$/.test(x.id)).map(x=>{const v=x.data();return{id:x.id,k:String(v.k||''),w:String(v.w||''),t:String(v.t||''),by:String(v.by||''),nm:String(v.nm||''),d:+v.d||0,ok:v.ok===true}})}),()=>{})},
async signIn(){const p=new F.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});await F.signInWithPopup(auth,p)},
async signOut(){teacher=false;ready=null;await F.signOut(auth)},
qr(t){const q=F.qrcode(0,'M');q.addData(t);q.make();const n=q.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x+3} ${y+3}h1v1h-1z`;return`<svg viewBox="0 0 ${n+6} ${n+6}" role="img" aria-label="QR code for this passport" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#000"/></svg>`}}})();
