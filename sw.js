const V='akari-1',CORE=['./','index.html','config.js','manifest.webmanifest','icon/180.png','icon/192.png'];
addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>skipWaiting()))});
addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const put=r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)))}return r};
 if(/\.(webp|png)$/.test(u.pathname))e.respondWith(caches.match(e.request).then(h=>h||fetch(e.request).then(put)));
 else e.respondWith(fetch(e.request).then(put).catch(()=>caches.match(e.request).then(h=>h||caches.match('./'))))});
