const CACHE_NAME = 'opsphere-cache-v3'
const APP_SHELL = ['/', '/index.html', '/manifest.webmanifest', '/icon.svg']
/** Ativos com hash no nome (build do Vite) são imutáveis — cache-first é sempre correto.
 * O hash do Vite é base64url (ex.: `index-BmXFu-Lw.js`), não hexadecimal.
 * As fontes em /fonts/ também são imutáveis: o nome inclui família, peso e subset, e um
 * arquivo novo recebe um nome novo (ver o gerador descrito em CLAUDE.md). */
const IMMUTABLE_ASSET = /(\/assets\/.+-[A-Za-z0-9_-]{8,}\.(js|css|woff2?|svg|png|webp|avif)|\/fonts\/[^/]+\.woff2)$/

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  )
})

function putInCache(request, response) {
  // `opaque`/erro nunca deve poluir o cache; só respostas básicas e OK.
  if (!response || response.status !== 200 || response.type === 'opaque') return response
  const clone = response.clone()
  caches.open(CACHE_NAME).then(cache => cache.put(request, clone))
  return response
}

/** Network-first: o documento HTML aponta para os bundles com hash. Servi-lo do cache primeiro
 * (comportamento anterior) travava o usuário numa versão antiga da app indefinidamente,
 * porque o index.html em cache referenciava assets que já não existiam no servidor. */
function networkFirst(request) {
  return fetch(request)
    .then(response => putInCache(request, response))
    .catch(() => caches.match(request).then(cached => cached || caches.match('/index.html')))
}

/** Cache-first: apenas para ativos com hash imutável, onde não há risco de servir algo obsoleto. */
function cacheFirst(request) {
  return caches.match(request).then(cached =>
    cached || fetch(request).then(response => putInCache(request, response))
  )
}

self.addEventListener('fetch', event => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  const isNavigation = request.mode === 'navigate' || request.destination === 'document'
  event.respondWith(
    isNavigation || !IMMUTABLE_ASSET.test(url.pathname)
      ? networkFirst(request)
      : cacheFirst(request)
  )
})
