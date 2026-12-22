/* Elif – çevrimdışı çalışma için service worker.
   CACHE adı GitHub Actions tarafından her yayında commit kimliğiyle değiştirilir. */
const CACHE = 'elif-dev';
const CORE = [
  './', 'index.html', 'css/style.css',
  'js/data.js', 'js/sound.js', 'js/memo.js', 'js/arena.js', 'js/arena-anim.js', 'js/heroart.js', 'js/creator.js', 'js/sniper.js', 'js/games.js', 'js/learn.js', 'js/app.js', 'js/dragon.js',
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

/* Tam yanıttan istenen bayt aralığını 206 olarak üret (Safari ses çalarken bunu ister). */
async function rangeOf(res, range) {
  const buf = await res.arrayBuffer(), len = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(range || '');
  let s = m && m[1] ? +m[1] : 0, e = m && m[2] ? +m[2] : len - 1;
  if (m && !m[1] && m[2]) { s = Math.max(0, len - +m[2]); e = len - 1; }
  e = Math.min(e, len - 1);
  if (s > e) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${len}` } });
  return new Response(buf.slice(s, e + 1), {
    status: 206,
    headers: {
      'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': `bytes ${s}-${e}/${len}`,
      'Content-Length': String(e - s + 1),
      'Accept-Ranges': 'bytes'
    }
  });
}

/* Önce önbellekten hızlıca ver, arka planda güncelle (stale-while-revalidate). */
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !/^https?:/.test(req.url)) return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(req, { ignoreSearch: true });
    // Ses dosyaları: tarayıcı parça (Range) ister; önbellekte tam dosya varsa onu ver,
    // yoksa tam dosyayı indirip sakla (206 yanıtı önbelleğe yazılamaz).
    if (req.headers.has('range')) {
      const full = cached || await fetch(req.url).then(res => {
        if (res.status === 200) cache.put(req.url, res.clone()).catch(() => {});
        return res;
      }).catch(() => null);
      return full ? rangeOf(full.clone(), req.headers.get('range')) : fetch(req);
    }
    const net = fetch(req).then(res => {
      if (res && res.status === 200) cache.put(req, res.clone()).catch(() => {});
      return res;
    }).catch(() => cached || Response.error());
    return cached || net;
  }));
});
