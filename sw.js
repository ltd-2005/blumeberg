/* Blumeberg: keeps photos and the 3D camera on the visitor's device between visits.
   GitHub Pages tells browsers to re-check every file after 10 minutes, which on a slow, far-away connection means a wait per photo.
   Photos and the model are served from this cache straight away; a copy older than a day is refreshed in the background.
   Pages, scripts and styles are not touched, so a new deploy shows at once. */
const CACHE = 'blumeberg-media-v2', DAY = 864e5;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('blumeberg-media-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const req = e.request; const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || !/\/(images|models)\/[^/]+$/.test(url.pathname) || req.headers.has('range')) return;
  e.respondWith(caches.open(CACHE).then(async (cache) => {
    const hit = await cache.match(req, { ignoreVary: true });
    const refresh = () => fetch(req).then((res) => { if (res.ok && res.status === 200) cache.put(req, res.clone()); return res; });
    if (!hit) return refresh();
    const age = Date.now() - Date.parse(hit.headers.get('date') || '');
    if (!(age < DAY)) e.waitUntil(refresh().catch(() => {}));
    return hit;
  }));
});
