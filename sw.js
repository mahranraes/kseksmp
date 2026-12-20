// Service worker: cache-first agar aplikasi jalan offline. Naikkan VERSI setiap kali berkas aplikasi berubah.
const VERSI = 'kepsek-v3';
const BERKAS = [
  './', 'index.html', 'manifest.webmanifest',
  'assets/css/style.css', 'assets/js/app.js',
  'assets/fonts/nunito-latin-400-normal.woff2', 'assets/fonts/nunito-latin-600-normal.woff2',
  'assets/fonts/nunito-latin-700-normal.woff2', 'assets/fonts/nunito-latin-800-normal.woff2',
  'assets/fonts/nunito-latin-900-normal.woff2', 'assets/fonts/nunito-latin-800-italic.woff2',
  'assets/fonts/nunito-latin-900-italic.woff2',
  'assets/icons/icon-192.png', 'assets/icons/icon-512.png', 'assets/icons/maskable-512.png', 'assets/icons/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSI).then((c) => c.addAll(BERKAS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== VERSI).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(r, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(r).then((res) => {
        if (res.ok) { const salin = res.clone(); caches.open(VERSI).then((c) => c.put(r, salin)); }
        return res;
      }).catch(() => (r.mode === 'navigate' ? caches.match('index.html') : Response.error()));
    })
  );
});
