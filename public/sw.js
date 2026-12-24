const CACHE_NAME = "campuseats-v1";

const APP_SHELL = ["/", "/index.html", "/manifest.webmanifest", "/favicon.svg"];

// INSTALL: Cache the static app shell and Vite's generated assets.
self.addEventListener("install", (event) => {
  console.log("[SW] Installing...");

  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);

      await cache.addAll(APP_SHELL);

      // Read index.html to find Vite's hashed JS and CSS files.
      const response = await fetch("/index.html");
      const html = await response.text();

      const assets = [
        ...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g),
      ].map((match) => match[1]);

      await cache.addAll(assets);

      console.log("[SW] App shell cached:", assets);
    })(),
  );
});

// ACTIVATE: Remove old caches and take control of open pages.
self.addEventListener("activate", (event) => {
  console.log("[SW] Activating...");

  event.waitUntil(
    (async () => {
      const cacheNames = await caches.keys();

      await Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name)),
      );

      await self.clients.claim();

      console.log("[SW] Activated");
    })(),
  );
});

// FETCH: Handle requests using network-first and cache-first strategies.
self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // Ignore non-GET requests.
  if (request.method !== "GET") return;

  // Ignore requests to other origins, including Firebase.
  if (url.origin !== self.location.origin) return;

  // Ignore Firebase internal paths.
  if (url.pathname.startsWith("/__/")) return;

  // Pages: network first, then cached index.html.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(async () => {
        const cached = await caches.match("/index.html", {
          ignoreVary: true,
        });

        if (cached) return cached;

        throw new Error("Offline and app shell is unavailable");
      }),
    );

    return;
  }

  // Other files: cache first, then network.
  event.respondWith(
    caches.match(request, { ignoreVary: true }).then((cached) => {
      if (cached) return cached;

      return fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();

          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, copy);
          });
        }

        return response;
      });
    }),
  );
});
