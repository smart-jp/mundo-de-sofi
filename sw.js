// Service worker: funciona sin internet y se actualiza solo.
// Estrategia: responde del caché y en segundo plano trae la versión nueva.
const CACHE = 'mundo-sofi-v10';

const CORE = [
  './', 'index.html', 'css/style.css', 'manifest.webmanifest',
  'js/app.js', 'js/config.js', 'js/audio.js', 'js/store.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  // Videos y audios: directo a la red (Safari necesita "range requests")
  // (la música de fondo sí se guarda: se descarga entera con fetch)
  if (/\.(mp4|mov|m4a|mp3|webm)$/i.test(url.pathname) && !url.pathname.includes('/assets/musica/')) return;

  e.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(req, { ignoreSearch: true });
      const network = fetch(req)
        .then((res) => {
          if (res.ok) cache.put(req, res.clone());
          return res;
        })
        .catch(() => cached || new Response('', { status: 404 }));
      return cached || network;
    }),
  );
});
