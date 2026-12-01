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
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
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
    caches.match(req, { ignoreSearch: true })
      .then(hit => hit || net)
      .catch(() => req.mode === 'navigate' ? caches.match('./index.html') : Response.error())
  );
  e.waitUntil(net.catch(() => {}));
});
