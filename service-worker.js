// Name of the cache
const CACHE_NAME = 'anime-watch-cache-v1';
// List of files to cache
const urlsToCache = [
  '/',
  '/index.html',
  '/style.css',
  '/scripts/main.js',
  '/scripts/generate.js',
  '/scripts/animeService.js',
  '/scripts/selectScript.js',
  '/animelist.json',
  '/data/animeLibrary.json',
  // Add more assets if needed
  '/videos/vid1.mp4',
  '/videos/vid2.mp4',
  '/videos/Download.mp4',
  '/pictures/Screenshot 2026-05-08 222925.png',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        return response || fetch(event.request);
      })
  );
});
