/* Kizomba Mpls hub: shows notifications. It keeps no copies of pages or student information. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json().data||{}}catch{}
e.waitUntil(self.registration.showNotification(d.title||'Kizomba Mpls',{body:d.body||'There’s something new in your passport.',icon:'logo-icon.png',tag:d.tag||undefined}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(x=>x.url.startsWith(self.registration.scope));return c?c.focus():self.clients.openWindow(self.registration.scope)}))});
