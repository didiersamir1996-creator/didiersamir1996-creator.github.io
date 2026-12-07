// Guarda la app en el teléfono para que funcione sin internet.
// Cambia VERSION cada vez que publiques contenido nuevo.
const VERSION = 'pdd-v3';
const FILES = [
  './', './index.html', './privacy.html', './manifest.webmanifest',
  './content/plan.js', './content/a1.js', './content/a1-mas.js', './content/a2.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return; // la corrección de textos (POST) siempre va a internet
  e.respondWith(
    caches.match(e.request).then(hit => {
      const net = fetch(e.request).then(res => {
        if (res && res.ok && (e.request.url.startsWith(self.location.origin) || e.request.url.includes('fonts.g'))) {
          const copy = res.clone();
          caches.open(VERSION).then(c => c.put(e.request, copy));
        }
        return res;
      }).catch(() => hit || caches.match('./index.html'));
      return hit || net;
    })
  );
});
