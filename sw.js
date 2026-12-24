// Service worker: makes the app open offline and load instantly.
// Strategy: serve from cache, refresh the cache in the background, so a new version
// (anything merged to main) shows up the time after next that the app is opened.
const CACHE = 'brush-v2';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'no-cache' })))));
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
  // This app's own files are kept and looked up without the query string: a link with one (?fbclid=...) opens the
  // same page, and a copy of its own would never be refreshed. Google Fonts requests differ by theirs.
  const url = new URL(req.url);
  const own = url.origin === self.location.origin;
  const key = own ? url.origin + url.pathname : req;
  // Network copy, saved for next time. Opaque = Google Fonts files, cached too so the font works offline.
  // no-cache = ask the server: the browser's own copy (GitHub Pages lets it live 10 minutes) may be the old version.
  const net = fetch(req, own ? { cache: 'no-cache' } : {}).then(async res => {
    if (res.ok || res.type === 'opaque') await (await caches.open(CACHE)).put(key, res.clone());
    return res;
  });
  e.respondWith(
    caches.open(CACHE)
      // Look only in this app's own cache.
      .then(c => c.match(key))
      .then(hit => hit || net)
      .catch(() => req.mode === 'navigate' ? caches.open(CACHE).then(c => c.match('./index.html')) : Response.error())
  );
  e.waitUntil(net.catch(() => {}));
});
