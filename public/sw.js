const CACHE_NAME = "neet-tracker-cache-v4";
const PRECACHE_URLS = ["/manifest.json", "/icons/icon-192.png", "/icons/icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

// Pages: network first, so you always get the latest deploy (the saved copy is only used offline).
// Images and icons: shown instantly from the saved copy, but re-fetched in the background every time so a
// replaced image appears on the next visit — and only successful (200) responses are ever saved.
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  // Only handle this site's own files. Calls to Supabase and other services go straight to the network.
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const isStaticAsset = request.destination === "image" || url.pathname.startsWith("/icons/");

  if (isStaticAsset) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(request).then((cached) => {
          const refresh = fetch(request).then((res) => {
            if (res.ok) cache.put(request, res.clone());
            return res;
          });
          if (cached) {
            // keep the worker alive until the background refresh finishes; ignore its failure (offline)
            try {
              event.waitUntil(refresh.catch(() => {}));
            } catch {
              refresh.catch(() => {});
            }
            return cached;
          }
          return refresh;
        })
      )
    );
    return;
  }

  event.respondWith(
    fetch(request).catch(() => caches.match(request).then((saved) => saved || Response.error()))
  );
});
