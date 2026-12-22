const C='rtf-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','img/logo.svg','img/banner1.png','img/banner2.png','img/push.png','img/pull.png','img/legs.png','img/libre.png','img/PEC-01.png','img/PEC-02.png','fonts/bc700.woff2','fonts/bc500.woff2','fonts/in400.woff2'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||e.request.method!=='GET')return;
e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});
