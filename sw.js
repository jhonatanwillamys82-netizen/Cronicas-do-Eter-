const CACHE = 'cronicas-eter-v88-music-theme';
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './logo-header.jpg', './logo.jpg',
  './icon.png', './icon-192.png', './icon-512.png', './icon-180.png',
  './favicon-32.png',
  './audio/green-hill-zone.m4a',
  './audio/panpan-panaran.m4a',
  './audio/genshin-main-theme.m4a',
  './audio/dawn-winery.m4a',
  './audio/a-sweet-smile.m4a',
  './audio/dream-aria.m4a',
  './audio/day-in-mondstadt.m4a',
  './audio/caelestinum-finale.m4a'
];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES).catch(()=>{})));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const path = url.pathname + url.search;
  const isIdentity = /index\.html|manifest\.webmanifest|icon|logo|favicon|\/$/.test(path);
  if (isIdentity) {
    e.respondWith(
      fetch(e.request).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then(r =>
      r || fetch(e.request).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      }).catch(() => caches.match('./index.html'))
    )
  );
});
