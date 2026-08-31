// Il sito non usa piu' un service worker. Questo file resta solo per
// disattivare quello vecchio nei browser che lo avevano registrato:
// si cancella da solo e libera la cache.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const chiavi = await caches.keys()
    await Promise.all(chiavi.map((k) => caches.delete(k)))
    await self.registration.unregister()
    const clienti = await self.clients.matchAll({ type: 'window' })
    clienti.forEach((c) => c.navigate(c.url))
  })())
})
