/**
 * TriNetra — Service Worker (offline + installable PWA)
 * ------------------------------------------------------
 * Strategy: "precache on install, cache-first with network fallback".
 * After the first visit, the whole app (HTML, JS, CSS, samples, manifest)
 * is cached so TriNetra works even WITHOUT internet.
 */
const CACHE = 'trinetra-v1'

self.addEventListener('install', (event) => {
  // Skip waiting so the new version activates immediately.
  self.skipWaiting()
  event.waitUntil(
    caches.open(CACHE).then((cache) => {
      // Core files available right after first load.
      return cache.addAll([
        './',
        './index.html',
        './manifest.webmanifest',
        './favicon.svg',
        './samples/banana.jpg',
        './samples/bottle.jpg',
        './samples/chair.jpg',
        './samples/cup.jpg',
        './samples/phone.jpg',
        './samples/book.jpg',
        './samples/dog.jpg',
        './samples/cat.jpg',
        './samples/apple.jpg',
        './samples/orange.jpg',
        './samples/laptop.jpg',
        './samples/tv.jpg',
        './samples/remote.jpg',
        './samples/scissors.jpg',
      ]).catch(() => {
        /* Some files may fail on first run — the fetch handler covers them. */
      })
    }),
  )
})

self.addEventListener('activate', (event) => {
  // Clean up old cache versions.
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))),
    ),
  )
  self.clients.claim()
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return

  // Cache-first: try the cache, fall back to the network, and store
  // successful network responses for next offline use.
  event.respondWith(
    caches.match(request).then(
      (cached) =>
        cached ||
        fetch(request)
          .then((response) => {
            if (response.ok && new URL(request.url).origin === self.location.origin) {
              const copy = response.clone()
              caches.open(CACHE).then((cache) => cache.put(request, copy))
            }
            return response
          })
          .catch(() => caches.match('./index.html')),
    ),
  )
})
