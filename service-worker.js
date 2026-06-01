// Name of the cache
const CACHE_NAME = 'anime-watch-cache-v1';
// List of files to cache
const urlsToCache = [
  '/',
  '/index.html',
  '/style.css',
  '/scripts/main.js',
  '/data/animeLibrary.json'
];

// self.addEventListener('install', event => {
//   event.waitUntil(
//     caches.open(CACHE_NAME)
//       .then(cache => cache.addAll(urlsToCache))
//   );
// });

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(async cache => {
        for (const url of urlsToCache) {
          try {
            await cache.add(url);
            console.log("Cached:", url);
          } catch (err) {
            console.error("Failed:", url, err);
          }
        }
      })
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
