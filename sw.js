const LISTA = ["./", "index.html", "juego.bin", "app.webmanifest", "favicon.ico", "icono-192.png", "icono-512.png", "icono-iphone-180.png", "icono-pestana-48.png", "letras.css"];
// Guarda el juego en el móvil para poder abrirlo sin conexión. Con conexión, siempre usa la última versión.
const C = 'sules';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(LISTA)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => e.request.method === 'GET' && e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, k))); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }))));
