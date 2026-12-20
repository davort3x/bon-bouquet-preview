/* Bon Bouquet Premium App — Offline-Safe Read-Only Shell Service Worker */
const CACHE_NAME = 'bon-bouquet-pwa-v1';
const SHELL_ASSETS = [
  './index.html',
  './app.css',
  './app.js',
  './manifest.webmanifest',
  '../data/bon-bouquet-data.js',
  '../assets/img/hero_brunch.webp',
  '../assets/img/crepe_deluxe.webp',
  '../assets/img/latte_cup_top.webp',
  '../assets/img/benedict_brunch.webp',
  '../assets/img/cafe_interior.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
