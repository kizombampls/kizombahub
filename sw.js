/* Kizomba Mpls hub: shows notifications. It keeps no copies of pages or student information. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
/* The little number on the app icon. The hub clears it when it opens. */
const count=async()=>{if(!self.navigator.setAppBadge)return;const c=await caches.open('kz-badge'),r=await c.match('n'),n=(r?+await r.text()||0:0)+1;await c.put('n',new Response(String(n)));await self.navigator.setAppBadge(n)};
self.addEventListener('push',e=>{let d={};try{d=e.data.json().data||{}}catch{}
e.waitUntil(Promise.all([self.registration.showNotification(d.title||'Kizomba Mpls',{body:d.body||'There’s something new in your passport.',icon:'logo-icon.png',tag:d.tag||undefined}),count().catch(()=>{})]))});
self.addEventListener('notificationclick',e=>{const t=e.notification.tag||'',go=t.startsWith('teach')?'teach':t=='passport'?'student':'',u=self.registration.scope+(go?'?go='+go:'');e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(x=>x.url.startsWith(self.registration.scope));if(!c)return self.clients.openWindow(u);if(go)c.postMessage({go});return c.focus()}))});
