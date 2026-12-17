// Explorer moved to sh90210.github.io/explorer/. This worker removes itself.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('explorer-')).map((k) => caches.delete(k)))).then(() => self.registration.unregister())));
