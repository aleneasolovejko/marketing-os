/* ob.content: сповіщення про гіперфокус */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c){c.postMessage('ob-focus-ask');return c.focus()}}return self.clients.openWindow('./')}))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){d={title:'ob.content',body:e.data&&e.data.text()}}e.waitUntil(self.registration.showNotification(d.title||'Ти зараз цим займаєшся?',{body:d.body||'',icon:'../img/ob/ob.svg',tag:'ob-focus'}))});
