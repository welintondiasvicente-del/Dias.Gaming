const CACHE='odias-efootball-v1';
self.addEventListener('install',e=>{ self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png','https://cdn.jsdelivr.net/npm/tesseract.js@5.0.4/dist/tesseract.min.js']))); });
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  const u=new URL(e.request.url); const key=u.origin===location.origin ? u.origin+u.pathname : e.request.url;
  e.respondWith(fetch(e.request).then(r=>{ if(r.ok){ const c=r.clone(); caches.open(CACHE).then(x=>x.put(key,c)); } return r; })
    .catch(()=>caches.match(key).then(r=>r||Response.error())));
});
