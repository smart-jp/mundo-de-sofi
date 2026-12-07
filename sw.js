// Service worker: funciona sin internet y siempre trae la versión nueva si hay red.
// - Código (html, js, css, manifest): primero la red; si no hay, lo guardado.
// - Imágenes y música: primero lo guardado (no cambian seguido); si no, la red.
const CACHE = 'mundo-sofi-v11';

const CORE = [
  './', 'index.html', 'css/style.css', 'manifest.webmanifest',
  'js/app.js', 'js/config.js', 'js/audio.js', 'js/store.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
];

self.addEventListener('install', (e) => {
  // cache: 'reload' = no usar la caché del navegador, bajar lo último del servidor
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(CORE.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

const isCode = (url) => url.pathname.endsWith('/') || /\.(html|js|css|webmanifest)$/i.test(url.pathname);

async function networkFirst(req, url) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(url.href, { cache: 'no-cache' });
    if (res.ok) cache.put(req, res.clone());
    return res;
  } catch {
    return (await cache.match(req, { ignoreSearch: true })) || new Response('', { status: 504 });
  }
}

async function cacheFirst(req) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(req, { ignoreSearch: true });
  if (cached) return cached;
  const res = await fetch(req);
  if (res.ok) cache.put(req, res.clone());
  return res;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  // Videos y audios sueltos: directo a la red (Safari necesita "range requests").
  // La música de fondo sí se guarda: se descarga entera con fetch.
  if (/\.(mp4|mov|m4a|mp3|webm)$/i.test(url.pathname) && !url.pathname.includes('/assets/musica/')) return;
  e.respondWith(isCode(url) ? networkFirst(req, url) : cacheFirst(req));
});
