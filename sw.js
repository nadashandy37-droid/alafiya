const CACHE = 'alafiya-v12';
const SHELL = ['./index.html', './manifest-boy.json', './manifest-girl.json', './captain-max.jpg', './captain-lisa.jpg',
  './icon-boy-192.png', './icon-boy-512.png', './icon-girl-192.png', './icon-girl-512.png',
  './icon-duo-192.png', './icon-duo-512.png', './icon-duo-maskable-192.png', './icon-duo-maskable-512.png',
  './food-1.jpg', './food-2.jpg', './food-3.jpg', './food-4.jpg', './food-5.jpg', './food-6.jpg',
  './food-7.jpg', './food-8.jpg', './food-9.jpg', './food-10.jpg', './food-11.jpg', './food-12.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (e.request.mode === 'navigate' || u.pathname.endsWith('/index.html') || u.pathname.endsWith('/')) {
    e.respondWith(fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); }
      return res;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
    if (res.ok && new URL(e.request.url).origin === location.origin) {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy));
    }
    return res;
  }).catch(() => caches.match('./index.html'))));
});
