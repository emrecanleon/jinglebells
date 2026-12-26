// Her yayında sürümü artırın / Bump on every release
const VERSION = "1.0.0";
const PREFIX = "jinglebells-";
const CACHE = PREFIX + VERSION;
const ASSETS = [
  "./", "manifest.webmanifest",
  "icons/favicon-64.png", "icons/apple-touch-icon.png",
  "icons/icon-192.png", "icons/icon-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const key = req.mode === "navigate" ? "./" : req;
    const hit = await c.match(key, { ignoreSearch: true });
    return hit || fetch(req);
  }));
});
