// MewLife: offline shell. Scope is /mewlife/ only. Videos are left to the browser (range requests).
const C='mewlife-v1';
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png','apple-touch-icon.png',
 'img/room.jpg','img/sit.jpg','img/walk.jpg','img/look.jpg','img/belly.jpg','img/bowls.jpg','img/tree.jpg','img/v_window.jpg','img/v_sofa.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.mp4'))return;
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(C).then(x=>x.put('index.html',c));return res}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(C).then(x=>x.put(r,c))}return res})));
});
