/* Dar — offline cache and update path. Keep this file next to index.html: a
   single HTML file cannot register itself as a service worker, so install and
   offline start need this companion. The app works without it.

   Update path: the cache name carries the version and old caches are deleted on
   activate. The page itself is fetched network-first, so a deploy is never
   masked by a cached copy. A new worker does NOT take over on its own: it waits
   until the visitor taps the in-app update notice, which posts SKIP_WAITING and
   then reloads. Nothing reloads behind the visitor's back. */
const CACHE = 'dar-v4';
const SHELL = ['./', './index.html'];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(SHELL.map(url => c.add(new Request(url, {cache:'reload'})).catch(() => null))))
      .then(() => { /* the page asks us to activate when the visitor taps update */ })
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (req.url.indexOf(location.origin) !== 0) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put('./index.html', copy)).catch(() => {});
        return res;
      }).catch(() => caches.match('./index.html').then(hit => hit || caches.match('./')))
    );
    return;
  }

  if (req.url.indexOf('?u=') > -1) {
    event.respondWith(fetch(req, {cache:'no-store'}).catch(() => caches.match('./index.html')));
    return;
  }

  event.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
