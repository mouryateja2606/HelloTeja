/* Hello Teja! service worker — caches the app shell; live data stays network-first. */
const VERSION = "hello-teja-v15.1";
const SHELL = [
  "./", "./index.html", "./styles.css", "./app.js", "./data.js",
  "./manifest.webmanifest",
  "./assets/icon-192.png", "./assets/icon-512.png", "./assets/icon-64.png",
  "./assets/cat-shop.png", "./assets/cat-offers.png", "./assets/cat-ask.png",
  "./assets/cat-news.png", "./assets/cat-directory.png", "./assets/cat-bus.png",
  "./assets/cat-movies.png", "./assets/cat-emergency.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      // v7/v8: delete ALL older hello-teja caches so no phone keeps
      // serving a stale shell (old headings/amounts/colours) after an update.
      Promise.all(keys.filter((k) => k.startsWith("hello-teja") && k !== VERSION)
        .map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  // Live data (weather, panchangam, news): always network, never serve stale from SW.
  if (url.origin !== self.location.origin) return;
  // App shell: cache-first, refresh in background.
  e.respondWith(
    caches.match(e.request).then((hit) => {
      const net = fetch(e.request).then((res) => {
        if (res.ok) caches.open(VERSION).then((c) => c.put(e.request, res.clone()));
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
