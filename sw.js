const CACHE_NAME = 't-rex-reloaded-v2';
const ASSETS = [
  './',
  './index.html',
  './index.css',
  './index.js',
  './manifest.webmanifest',
  './src/constants.js',
  './src/audio.js',
  './src/combat.js',
  './src/combat/defense.js',
  './src/combat/attack.js',
  './src/hud.js',
  './src/gamepad.js',
  './src/runner.js',
  './assets/default_100_percent/100-offline-sprite.png',
  './assets/default_200_percent/200-offline-sprite.png',
  './assets/default_200_percent/200-disabled.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
