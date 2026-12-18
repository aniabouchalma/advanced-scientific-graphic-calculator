const prefix = "lulu:" + self.registration.scope + ":";
const cacheName = prefix + version;
self.addEventListener("install", (e) =>
  e.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(files))),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    (async () => {
      for (const k of await caches.keys())
        if (k.startsWith(prefix) && k !== cacheName) await caches.delete(k);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || !req.url.startsWith(self.registration.scope))
    return;
  e.respondWith(
    (async () => {
      const cache = await caches.open(cacheName);
      const url = new URL(req.url);
      const path =
        url.pathname === new URL(self.registration.scope).pathname
          ? "./index.html"
          : req;
      return (await cache.match(path, { ignoreSearch: true })) || fetch(req);
    })(),
  );
});
