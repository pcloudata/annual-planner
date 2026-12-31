const CACHE_PREFIX = 'annual-planner-';
const CACHE_NAME = `${CACHE_PREFIX}shell-v2`;
const ASSETS = [
  './index.html', './manifest.json', './icon.png', './icon-full.png',
  './fonts/fraunces-latin.woff2', './fonts/fraunces-latin-ext.woff2',
  './fonts/manrope-latin.woff2', './fonts/manrope-latin-ext.woff2'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  // Cache storage is shared by every site on this origin, so only remove our own.
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

// "./" and "./index.html" are the same page, so keep one cached copy of it.
function cacheKeyFor(request) {
  const { origin, pathname } = new URL(request.url);
  return pathname.endsWith('/') ? `${origin}${pathname}index.html` : `${origin}${pathname}`;
}

// Network first so new deployments show up; the cache is the offline fallback.
async function networkFirst(event) {
  const { request } = event;
  const key = cacheKeyFor(request);
  const cache = await caches.open(CACHE_NAME);
  try {
    const response = await fetch(request);
    if (response.ok) event.waitUntil(cache.put(key, response.clone()));
    return response;
  } catch (error) {
    const cached = await cache.match(key)
      || (request.mode === 'navigate' && await cache.match('./index.html'));
    if (cached) return cached;
    throw error;
  }
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(networkFirst(event));
});
