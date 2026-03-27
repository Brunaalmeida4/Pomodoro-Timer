const CACHE_NAME = "pomodoro-v1";

const urlsToCache = [
  "/",
  "/index.html",
  "/app.js",
  "/styles.css",
  "/manifest.json",
];

// INSTALL
self.addEventListener("install", (event) => {
  console.log("SW instalado");

  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("Cache criado");
      return cache.addAll(urlsToCache);
    }),
  );
});

// ACTIVATE
self.addEventListener("activate", (event) => {
  console.log("SW ativado");

  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            console.log("Apagar cache antigo:", key);
            return caches.delete(key);
          }
        }),
      );
    }),
  );
});

// FETCH
self.addEventListener("fetch", (event) => {
  console.log("Fetch:", event.request.url);

  event.respondWith(
    caches.match(event.request).then((response) => {
      if (response) {
        console.log("➡️ Servido do cache");
        return response;
      }

      return fetch(event.request).then((networkResponse) => {
        console.log("➡️ Resposta da rede:", networkResponse); // 👈 payload

        return networkResponse;
      });
    }),
  );
});
