/* Elif – çevrimdışı çalışma için service worker.
   CACHE adı GitHub Actions tarafından her yayında commit kimliğiyle değiştirilir. */
const CACHE = 'elif-dev';
const CORE = [
  './', 'index.html', 'css/style.css',
  'js/data.js', 'js/sound.js', 'js/memo.js', 'js/heroart.js', 'js/creator.js', 'js/sniper.js', 'js/games.js', 'js/app.js', 'js/dragon.js',
  'manifest.webmanifest', 'icons/icon.svg', 'audio/manifest.json'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Önce önbellekten hızlıca ver, arka planda güncelle (stale-while-revalidate). */
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !/^https?:/.test(req.url)) return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(req, { ignoreSearch: true });
    const net = fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
      return res;
    }).catch(() => cached);
    return cached || net;
  }));
});
