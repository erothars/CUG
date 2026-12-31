const CACHE = 'directory-v1';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.add('./')));
  self.skipWaiting();
});

self.addEventListener('fetch', e => {
  const sameSite = new URL(e.request.url).origin === location.origin;
  if (e.request.method !== 'GET' || !sameSite) return;
  e.respondWith(
    fetch(e.request).catch(async () =>
      (await caches.match(e.request)) || caches.match('./'))
  );
});
