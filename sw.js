const CACHE_NAME = "sabtikafamily-v25-shell";
const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json?v=25",
  "./assets/style.css?v=25",
  "./assets/app.js?v=25",
  "./assets/config.js",
  "./assets/favicon.ico?v=25",
  "./assets/favicon.svg?v=25",
  "./assets/icon-192.png?v=25",
  "./assets/icon-512.png?v=15",
  "./assets/icon-192-maskable.png?v=15",
  "./assets/icon-512-maskable.png?v=15",
  "./assets/apple-touch-icon.png?v=25",
  "./assets/login-bg.jpg",
  "./assets/avatars/ayah.jpg",
  "./assets/avatars/mamah.jpg",
  "./assets/avatars/valen.jpg",
  "./assets/avatars/ibnuzaki.jpg?v=22",
  "./assets/avatars/ayyubi.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Network-first anti-cache-nyangkut untuk aset statis lokal; JANGAN PERNAH cache request Supabase / signed URL
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.search.includes("token=") || url.pathname.includes("/auth/") || url.pathname.includes("/rest/")) return;

  const isCodeAsset =
    req.mode === "navigate" ||
    url.pathname.endsWith("/") ||
    url.pathname.endsWith(".html") ||
    url.pathname.endsWith(".css") ||
    url.pathname.endsWith(".js");

  event.respondWith(
    fetch(isCodeAsset ? new Request(req, { cache: "no-cache" }) : req)
      .then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
