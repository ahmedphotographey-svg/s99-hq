// S99 HQ: lets the system install as an app. Always loads the latest version from the server;
// the saved copy is only used to show the page when the internet is down. Data is never cached.
const C='s99hq-shell-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['/','/manifest.webmanifest','/icons/icon-192.png'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok&&(e.request.mode==='navigate'||u.pathname.startsWith('/icons/')))caches.open(C).then(c=>c.put(e.request.mode==='navigate'?'/':e.request,r.clone()));return r}).catch(()=>caches.match(e.request.mode==='navigate'?'/':e.request)))});
