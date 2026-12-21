/* Design — service worker : réseau d'abord (les mises à jour arrivent tout de suite), cache en secours hors ligne */
const CACHE = 'design-cache-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || url.search) return;
  e.respondWith(
    fetch(req.url, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req.url, copy)); }
      return res;
    }).catch(() => caches.match(req.url).then(r => r || caches.match(new URL('./', location).href)))
  );
});
