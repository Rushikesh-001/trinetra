/**
 * TriNetra — Service Worker (auto-generated after each build)
 * Precache strategy: the ENTIRE app is cached on install, so TriNetra
 * works fully offline after the first visit.
 */
const CACHE = 'trinetra-v1'

self.addEventListener('install', (event) => {
  self.skipWaiting()
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll([
  "./assets/index-D_x31fqr.js",
  "./assets/index-DwMYRUMP.css",
  "./assets/ort-wasm-simd-threaded.asyncify-DMmc6YqF.wasm",
  "./assets/recognition-CQD5zD8y.js",
  "./assets/transformers.web-z9D2fyfF.js",
  "./favicon.svg",
  "./flyer.html",
  "./index.html",
  "./manifest.webmanifest",
  "./samples/apple.jpg",
  "./samples/banana.jpg",
  "./samples/book.jpg",
  "./samples/bottle.jpg",
  "./samples/cat.jpg",
  "./samples/chair.jpg",
  "./samples/cup.jpg",
  "./samples/dog.jpg",
  "./samples/laptop.jpg",
  "./samples/orange.jpg",
  "./samples/phone.jpg",
  "./samples/remote.jpg",
  "./samples/scissors.jpg",
  "./samples/tv.jpg",
  "./sw.js",
  "./trinetra-qr.png",
  "./tutorial/index.html",
  "./tutorial/script.js",
  "./tutorial/styles.css"
])),
  )
})

self.addEventListener('activate', (event) => {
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
  // Cache-first, network fallback, then offline fallback to index.html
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
