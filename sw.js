/* Service worker.
   El armazón de la app (código, tipografías, iconos) se guarda al instalar.
   Las ilustraciones de img/ NO se precargan: se van guardando en caché
   según se abren los cuentos, para que la primera carga siga siendo ligera. */
const CACHE = "irati-v7";
const ASSETS = [
  "./",
  "index.html",
  "styles.css",
  "fonts.css",
  "app.js",
  "stories.js",
  "manifest.webmanifest",
  "fonts/crimsonpro-600-latin-ext.woff2",
  "fonts/crimsonpro-600-latin.woff2",
  "fonts/lato-400-latin-ext.woff2",
  "fonts/lato-400-latin.woff2",
  "fonts/lato-700-latin-ext.woff2",
  "fonts/lato-700-latin.woff2",
  "fonts/sourcecodepro-500-latin-ext.woff2",
  "fonts/sourcecodepro-500-latin.woff2",
  "icons/coruja.png",
  "icons/favicon-32.png",
  "icons/icon-180.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;

  // Navegación: red primero (para recibir versiones nuevas), caché si no hay conexión.
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put("index.html", c)); return r; })
        .catch(() => caches.match("index.html"))
    );
    return;
  }

  // Resto: caché primero, y de fondo se refresca.
  e.respondWith(
    caches.match(req).then(hit => {
      const net = fetch(req).then(r => {
        if (r && r.ok && new URL(req.url).origin === location.origin) {
          const c = r.clone(); caches.open(CACHE).then(k => k.put(req, c));
        }
        return r;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
