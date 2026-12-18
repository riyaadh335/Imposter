// Opens from the saved copy at once, then fetches any update for next time.
const C='imposter-v1',FILES=['./','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('imposter-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 const font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!==location.origin&&!font)return;
 const key=q.mode==='navigate'?'./':q;
 const net=caches.open(C).then(c=>fetch(q.mode==='navigate'?new Request('./',{cache:'no-cache'}):q).then(async r=>{if(r.ok||r.type==='opaque')await c.put(key,r.clone());return r}));
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.open(C).then(c=>c.match(key)).then(r=>r||net))});
