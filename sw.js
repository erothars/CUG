const CACHE = 'directory-v2';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.add('./')));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k.startsWith('directory-') && k !== CACHE).map(k => caches.delete(k))
  )));
});

self.addEventListener('fetch', e => {
  // Only the page itself is cached. The directory is saved separately.
  if (e.request.mode !== 'navigate') return;
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok) {
        const copy = res.clone();
        e.waitUntil(caches.open(CACHE).then(c => c.put('./', copy)));
      }
      return res;
    }).catch(() => caches.match('./'))
  );
});
