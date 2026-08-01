/**
 * TriNetra — Service Worker Generator
 * ------------------------------------
 * Runs AFTER `vite build`. Scans the dist/ folder and writes dist/sw.js
 * with the EXACT list of built files (including hashed JS/CSS chunks),
 * so the service worker precaches the entire app → full offline support.
 *
 * Run:  npm run build   (package.json "build" includes this script)
 */
import { readdirSync, writeFileSync, statSync, existsSync } from 'node:fs'
import { join, relative } from 'node:path'

const DIST = join(process.cwd(), 'dist')

function walk(dir, base = '') {
  const files = []
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    const rel = base ? `${base}/${name}` : name
    if (statSync(full).isDirectory()) {
      files.push(...walk(full, rel))
    } else {
      // Use './' relative paths so the SW works under any base path
      files.push(`./${rel.split('\\').join('/')}`)
    }
  }
  return files
}

if (!existsSync(DIST)) {
  console.error('dist/ not found. Run vite build first.')
  process.exit(1)
}

const files = walk(DIST).sort()
const precache = JSON.stringify(files, null, 2)

const sw = `/**
 * TriNetra — Service Worker (auto-generated after each build)
 * Precache strategy: the ENTIRE app is cached on install, so TriNetra
 * works fully offline after the first visit.
 */
const CACHE = 'trinetra-v1'

self.addEventListener('install', (event) => {
  self.skipWaiting()
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(${precache})),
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
`

writeFileSync(join(DIST, 'sw.js'), sw)
console.log(`Generated dist/sw.js — precaching ${files.length} files`)
