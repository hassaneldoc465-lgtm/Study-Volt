const CACHE_NAME = 'study-volt-v6';
const ASSETS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './bg-basalt.jpg', './bg-ice.jpg'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== CACHE_NAME).map((x) => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', (e) => {
  const req = e.request; if (req.url.includes('aladhan.com')) return;
  if (req.mode === 'navigate' || req.url.endsWith('.html')) {
    e.respondWith(Promise.race([fetch(req).then((r) => { const c = r.clone(); caches.open(CACHE_NAME).then((ca) => ca.put(req, c)); return r; }), new Promise((_, j) => setTimeout(() => j(new Error('t')), 3500))]).catch(() => caches.match(req).then((c) => c || caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then((c) => c || fetch(req)));
});
self.addEventListener('notificationclick', (e) => { e.notification.close(); e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then((l) => { for (const c of l) if ('focus' in c) return c.focus(); if (clients.openWindow) return clients.openWindow('./index.html'); })); });
