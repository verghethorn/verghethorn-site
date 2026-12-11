// Nakhlio переехал на nakhlio.com: этот worker удаляет себя и старый кэш, открытые вкладки уходят на новый адрес.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: 'window' })) { const u = new URL(c.url); c.navigate('https://nakhlio.com/' + u.search + u.hash); }
  })());
});
