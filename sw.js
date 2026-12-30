// Service worker Nayla's Thrift: halaman tetap terbuka saat offline.
// Ubah angka versi ini kalau ingin memaksa semua perangkat mengambil file baru.
const VERSI = 'nayla-thrift-v2';
const INTI = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  'lib/qrcode.min.js', 'lib/html5-qrcode.min.js', 'lib/peerjs.min.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => Promise.all(INTI.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSI).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const mine = url.origin === location.origin;
  const lib = /cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com/.test(url.hostname);
  if (mine) {
    // file sendiri: ambil yang terbaru kalau online, kalau offline pakai simpanan
    e.respondWith(fetch(new Request(req, { cache: 'no-cache' })).then(r => { const k = r.clone(); caches.open(VERSI).then(c => c.put(req, k)); return r; })
      .catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
  } else if (lib) {
    // pustaka dari internet: simpan setelah pertama kali dimuat, lalu pakai simpanan
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(n => { const k = n.clone(); caches.open(VERSI).then(c => c.put(req, k)); return n; })));
  }
});
