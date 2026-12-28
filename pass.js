/* Kizomba Mpls hub: how many classes a student has left. The attendance app keeps the real count; this only shows a copy. */
(()=>{const SK='kz-counts',K={c:['class','classes'],s:['social pass','social passes'],p:['practica pass','practica passes'],w:['workshop pass','workshop passes']},
esc=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),iso=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')},
day=s=>new Date(s+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',...(s.slice(0,4)!=iso().slice(0,4)?{year:'numeric'}:{})}),isD=s=>/^\d{4}-\d\d-\d\d$/.test(s)&&!isNaN(new Date(s+'T12:00:00')),
nm=t=>String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim(),
eh=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(String(t).trim().toLowerCase())))].slice(0,8).map(x=>x.toString(16).padStart(2,'0')).join('');
const row=x=>Array.isArray(x)&&K[x[0]]&&Number.isInteger(x[1])&&x[1]>=0&&x[1]<1000?[x[0],x[1],isD(x[2])?x[2]:'']:null;
const ss=(k,v)=>{try{if(v===undefined)return sessionStorage.getItem(k)||'';v?sessionStorage.setItem(k,v):sessionStorage.removeItem(k)}catch{return''}};
{const m=location.hash.match(/^#counts=([zj][\w-]{4,60000})$/);if(m){ss(SK,m[1]);history.replaceState(null,'',location.pathname+location.search)}}
async function read(t){const m=String(t).match(/(?:^|counts=|\s)([zj][\w-]{20,60000})\s*$/);if(!m)throw 0;let b=Uint8Array.from(atob(m[1].slice(1).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
if(m[1][0]=='z')b=new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
const q=JSON.parse(new TextDecoder().decode(b));if(q.v!==1||!isD(q.d)||!Array.isArray(q.l))throw 0;
const l=q.l.slice(0,2000).map(x=>({id:String(x[0]).slice(0,20),name:String(x[1]).slice(0,80),e:/^[0-9a-f]{16}$/.test(x[2])?x[2]:'',p:(Array.isArray(x[3])?x[3]:[]).map(row).filter(Boolean),t:Number.isInteger(x[4])&&x[4]>0&&x[4]<1e4?x[4]:0})).filter(x=>/^[\w-]+$/.test(x.id)&&x.name&&(x.p.length||x.t));if(!l.length)throw 0;return{d:q.d,l}}
/* Same saved match as last time, or the only person with that email, or the only person with that exact name. Everyone else, a teacher decides. */
async function match(q,ST,saved){const E={},N={},cnt={},ce={},cn={};for(const[id,x]of ST){if(x.email)(E[await eh(x.email)]??=[]).push(id);(N[nm(x.name)]??=[]).push(id)}
for(const a of q.l){if(a.e)ce[a.e]=(ce[a.e]||0)+1;const n=nm(a.name);cn[n]=(cn[n]||0)+1}
for(const a of q.l){const n=nm(a.name),e=a.e&&E[a.e]||[],w=N[n]||[],s=saved[a.id];a.key='';a.how='';a.near=[];
if(s&&ST.has(s)){a.key=s;a.how='saved'}
else if(e.length==1&&ce[a.e]==1&&(!w.length||w.includes(e[0]))){a.key=e[0];a.how='email'}
else if(w.length==1&&cn[n]==1&&!e.length){a.key=w[0];a.how='name'}
else if(s==='-')a.how='no';
else{const p=n.split(' '),f=p[0],z=p[p.length-1];a.near=[...new Set([...e,...w,...[...ST].filter(([,x])=>{const q=nm(x.name).split(' ');return q[0]==f&&(q.length==1||p.length==1||q.slice(1).some(w=>p.slice(1).some(y=>y[0]==w[0])))||p.length>1&&q.length>1&&q[q.length-1]==z}).map(([id])=>id)])]}
if(a.key)cnt[a.key]=(cnt[a.key]||0)+1}
for(const a of q.l)if(a.key&&cnt[a.key]>1){a.near=[a.key];a.key='';a.how=''}
return q}
/* The same milestones and messages the attendance app celebrates at check-in. Every check-in counts, socials too. */
const MS={1:'Welcome to the Kizomba family. We are so glad you are here.',5:'You are building real momentum. Keep going.',10:'You are officially hooked. Look how far you have come.',20:'That is real dedication. Your dancing shows it.',30:'You are a true part of this community.',50:'Fifty! You are a Kizomba Mpls legend.',75:'Incredible commitment. Thank you for dancing with us.',100:'One hundred. We are so proud of you.'},ML=[1,5,10,20,30,50,75,100];for(let i=150;i<=1000;i+=50)ML.push(i);
const FOOT='<svg viewBox="0 0 20 40"><path d="M10 1.500C15 1.500 18 6 17.500 12 17 17 15 19 14.500 23.500H5.500C5 19 3 17 2.500 12 2 6 5 1.500 10 1.500Z"/><path d="M6 27.500h8v5a4 4 0 0 1-8 0Z"/></svg>',UPD=()=>`<p class="s">Updated ${day(cur.d)}. Does this look wrong? Ask us at class.</p>`;
const party=new Set();
function road(key,t){const k=ML.filter(m=>m<=t),last=k[k.length-1],nx=ML.find(m=>m>t),near=nx?nx-t:0,show=[...k.slice(-3),...ML.filter(m=>m>t).slice(0,5-Math.min(3,k.length))],pct=nx?Math.round((t-last)/(nx-last)*100):100;
let fresh=party.has(key+last);if(!fresh)try{const s=JSON.parse(localStorage.getItem('kz-ms')||'{}');if(s.k!=key||last>s.m){fresh=s.k==key;localStorage.setItem('kz-ms',JSON.stringify({k:key,m:last}));if(fresh)party.add(key+last)}}catch{}
return`<section class="c full prd${fresh?' pyay':''}">${fresh?`<div class="pcf" aria-hidden="true">${Array.from({length:16},(_,i)=>`<i style="--x:${(i*61)%100}%;--d:${(i*37)%60/100}s;--c:${['#ffb85c','#fff','#f0a3cd'][i%3]}"></i>`).join('')}</div>`:''}<h2>${fresh?'You reached '+last+'!':'Your journey'}</h2><p class="pcn"><b>${t}</b> ${t==1?'time dancing with us':'times dancing with us'}</p>
<ol class="pms" aria-label="Milestones">${show.map(m=>`<li class="${m<=t?'on':m==nx?'pnx':''}"><span>${m}</span><small>${m<=t?'Done':m==nx?'Next':''}</small></li>`).join('')}</ol>
${nx?`<div class="pbr" role="img" aria-label="${near} more to reach ${nx}"><u style="width:${Math.max(pct,4)}%"></u></div><p><b>${near==1?'Just 1 more':near+' more'} to reach ${nx}.</b></p>`:''}<p>${MS[last]||'Thank you for dancing with us.'}</p><p class="s">Classes, socials, workshops and practicas all count. Updated ${day(cur.d)}. Does this look wrong? Ask us at class.</p></section>`}
const left=p=>p.map(([k,n,x])=>n+' '+K[k][n==1?0:1]+(x&&n?x<iso()?' (expired '+day(x)+')':', by '+day(x):'')).join(' · ');
let Q=null,busy=false,redraw=()=>{},say=()=>{},ST=null,pick={},saved={},wKey='',stop=null,cur=null,paste=false,err='',loading=false;
async function load(t){if(loading)return;loading=true;err='';try{const q=await read(t);saved=await KZ.passMap();Q=await match(q,ST,saved);pick={};paste=false}catch(e){err=e===0||e instanceof SyntaxError||e?.name=='TypeError'||e?.name=='InvalidCharacterError'?'That code isn’t complete. Copy it again in the attendance app.':'Couldn’t open the counts. Check your internet, then try again.';ss(SK,'');Q=null}loading=false;redraw()}
const val=a=>pick[a.id]??(a.key||(a.how=='no'?'-':''));
window.KZC={waiting:()=>!!ss(SK)||!!Q,
init(o){redraw=o.redraw;say=o.say},
/* Teachers page. */
review(st,ok){ST=st;const c=ss(SK);if(!Q){if(c&&ok&&!err)load(c);if(c&&!err)return'<section class="c full"><h2>Class counts</h2><p>Opening the counts from the attendance app…</p></section>';
return`<section class="c full"><h2>Class counts</h2>${err?`<p role="alert"><b>${err}</b></p>`:''}${paste?'<label class="f" for="pcv">Code from the attendance app<textarea id="pcv" rows="3" autocomplete="off" spellcheck="false"></textarea></label><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="go" data-pc="read">Check the counts</button><button class="gh" data-pc="no">Cancel</button></div>':'<p>To update how many classes each student has left, tap Update passports in the attendance app.</p><button class="lk" data-pc="paste">Paste a code instead</button>'}</section>`}
const opt=(a,v)=>{const n=new Set(a.near);return`<option value="" ${v?'':'selected'}>Choose</option><option value="-" ${v=='-'?'selected':''}>No passport</option>`+[...ST].sort((x,y)=>(n.has(y[0])-n.has(x[0]))||x[1].name.localeCompare(y[1].name)).map(([id,x])=>`<option value="${id}" ${v==id?'selected':''}>${esc(x.name)}</option>`).join('')};
const sel=a=>`<div class="pcr"><label for="pc-${esc(a.id)}"><b>${esc(a.name)}</b><span class="s">${[left(a.p),a.t?a.t+(a.t==1?' visit':' visits'):''].filter(Boolean).join(' · ')}</span></label><select id="pc-${esc(a.id)}" data-pcs="${esc(a.id)}">${opt(a,val(a))}</select></div>`;
const ask=Q.l.filter(a=>!a.key&&a.how!='no'&&a.near.length),sure=Q.l.filter(a=>a.key),none=Q.l.filter(a=>!a.key&&(a.how=='no'||!a.near.length)),got=new Set(Q.l.map(val).filter(v=>v&&v!='-')),miss=[...ST].filter(([id])=>!got.has(id)),un=ask.filter(a=>!val(a)).length;
return`<section class="c full" id="pcq"><h2>Check the class counts</h2><p>From the attendance app, ${day(Q.d)}. Students only see their own.</p>
${ask.length?`<h3>Who is this?</h3><p>These names don’t match exactly. Pick the right passport.</p>${ask.map(sel).join('')}`:''}
<h3>${sure.length==1?'1 match':sure.length+' matches'}</h3>${sure.length?sure.map(a=>{const x=ST.get(val(a)),d=x&&nm(x.name)!=nm(a.name);return`<div class="pcm"><b>${esc(x?x.name:a.name)}</b>${d?`<span class="s">${esc(a.name)} in the attendance app</span>`:''}<span>${[left(a.p),a.t?a.t+(a.t==1?' visit':' visits'):''].filter(Boolean).join(' · ')}</span></div>`}).join(''):'<p>Nobody matched on their own.</p>'}
${sure.length||none.length?`<details><summary>Change a match</summary>${sure.map(sel).join('')}${none.map(sel).join('')}</details>`:''}
${none.length?`<p class="s">${none.length==1?'1 person in the attendance app doesn’t':none.length+' people in the attendance app don’t'} have a passport yet, so nothing is shown for them.</p>`:''}${miss.length?`<p class="s">No count for: ${miss.map(([,x])=>esc(x.name)).join(', ')}.</p>`:''}
${un?`<p><b>${un==1?'1 name still needs a choice.':un+' names still need a choice.'}</b></p>`:''}<div style="display:flex;gap:10px;flex-wrap:wrap"><button class="go" data-pc="save" ${busy?'disabled':''}>${busy?'Saving…':'Save'}</button><button class="gh" data-pc="no" ${busy?'disabled':''}>Cancel</button></div></section>`},
/* A student's own passport. */
card(key){if(key!=wKey){stop?.();stop=null;wKey=key;cur=null;if(key&&KZ.watchPass)stop=KZ.watchPass(key,v=>{const p=(Array.isArray(v?.l)?v.l:[]).map(x=>row([x?.k,x?.n,x?.x])).filter(Boolean),t=Number.isInteger(v?.t)&&v.t>0?v.t:0,n=(p.length||t)&&isD(v.d)?{d:v.d,p,t}:null;if(JSON.stringify(n)!=JSON.stringify(cur)){cur=n;redraw()}})}
if(!key||!cur)return'';const t=iso(),live=cur.p.filter(([,n,x])=>n>0&&(!x||x>=t)),c=live.find(x=>x[0]=='c'),o=live.filter(x=>x[0]!='c'),old=cur.p.find(([k,n,x])=>k=='c'&&n>0&&x&&x<t);
const n=c?c[1]:0,feet=c&&n<=12?`<div class="pft" aria-hidden="true">${Array.from({length:n},(_,i)=>`<i style="--i:${i}">${FOOT}</i>`).join('')}</div>`:'';
return(cur.p.length?`<section class="c full pcc"><h2>Your classes</h2>${c?`<p class="pcn"><b>${n}</b> ${n==1?'class':'classes'} left</p>${feet}${c[2]?`<p>Use ${n==1?'it':'them'} by ${day(c[2])}.</p>`:''}`:old?`<p><b>Your class pass expired ${day(old[2])}.</b></p>`:'<p><b>No classes left right now.</b></p>'}${o.length?`<div class="ptk">${o.map(x=>`<span>${x[1]} ${K[x[0]][x[1]==1?0:1]}${x[2]?`<small>Use by ${day(x[2])}</small>`:''}</span>`).join('')}</div>`:''}${n>1?'':'<a class="gh pgm" href="https://www.kizombampls.com/register" target="_blank" rel="noopener">Get more classes</a>'}${cur.t?'':UPD()}</section>`:'')+(cur.t?road(key,cur.t):'')}};
document.addEventListener('change',e=>{const s=e.target.dataset?.pcs;if(s){pick[s]=e.target.value;e.target.blur();redraw()}});
document.addEventListener('click',async e=>{const b=e.target.closest?.('[data-pc]');if(!b)return;const w=b.dataset.pc;
if(w=='paste'){paste=true;err='';redraw();document.getElementById('pcv')?.focus()}
else if(w=='no'){Q=null;paste=false;err='';ss(SK,'');redraw()}
else if(w=='read'){const t=document.getElementById('pcv').value;document.activeElement?.blur();load(t)}
else if(w=='save'&&!busy){const un=Q.l.filter(a=>a.near.length&&!a.key&&!val(a));if(un.length){say('Choose a passport for '+un[0].name+' first.');document.getElementById('pc-'+un[0].id)?.focus();return}
const by={},m={...saved};for(const a of Q.l){const v=val(a);if(v&&v!='-'){if(by[v]){say(a.name+' and '+by[v].name+' can’t share one passport.');return}by[v]=a}if(pick[a.id]!==undefined||a.key)m[a.id]=v||'-'}
busy=true;redraw();try{const ks=Object.keys(by);await KZ.savePass(ks.map(k=>[k,{d:Q.d,l:by[k].p.map(([k,n,x])=>({k,n,x})),t:by[k].t}]),m);Q=null;ss(SK,'');say(ks.length==1?'Saved for 1 student.':'Saved for '+ks.length+' students.')}catch{say('That didn’t save. Try again.')}busy=false;redraw()}})})();
