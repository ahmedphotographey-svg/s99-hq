// S99 HQ: lets the system install as an app. Always loads the newest version from the server (never the browser's cached copy);
// the saved copy is only used to show the page when the internet is down. Data is never cached.
const C='s99hq-shell-v3';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['/','/manifest.webmanifest','/icons/icon-192.png'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const nav=e.request.mode==='navigate'||u.pathname==='/'||u.pathname.endsWith('.html');
  e.respondWith(fetch(nav?new Request(u.origin+u.pathname,{cache:'no-store'}):e.request).then(r=>{if(r.ok&&(nav||u.pathname.startsWith('/icons/')))caches.open(C).then(c=>c.put(nav?'/':e.request,r.clone()));return r}).catch(()=>caches.match(nav?'/':e.request)))});

self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{const c=cs.find(x=>x.url.startsWith(self.location.origin));return c?c.focus():self.clients.openWindow('/')}))});
