// Service worker: makes the app open offline and load instantly.
// Strategy: serve from cache, refresh the cache in the background, so a new version
// (anything merged to main) shows up the time after next that the app is opened.
const CACHE = 'brush-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  // Other apps on this github.io address share the same cache storage, so only
  // old copies of this app (names starting with "brush-") are removed.
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('brush-') && k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith('http')) return;
  // Network copy, saved for next time. Opaque = Google Fonts files, cached too so the font works offline.
  const net = fetch(req).then(async res => {
    if (res.ok || res.type === 'opaque') await (await caches.open(CACHE)).put(req, res.clone());
    return res;
  });
  e.respondWith(
    caches.open(CACHE)
      // Look only in this app's own cache. The query string is ignored for this
      // app's own files only, so a Google Fonts request can't get the wrong file.
      .then(c => c.match(req, { ignoreSearch: new URL(req.url).origin === self.location.origin }))
      .then(hit => hit || net)
      .catch(() => req.mode === 'navigate' ? caches.open(CACHE).then(c => c.match('./index.html')) : Response.error())
  );
  e.waitUntil(net.catch(() => {}));
});
