// Service worker: keeps a saved copy of the app so it can open without internet.
// It always tries the internet first, so you get the newest version when online.

var CACHE_NAME = "room-drawing-tool-v1";
var FILES = [
  "./",
  "index.html",
  "manifest.json",
  "icon-192.png",
  "icon-512.png"
];

// When the app is first installed: save the main files
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(FILES);
    })
  );
  self.skipWaiting();
});

// When a new version starts: delete old saved copies
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(
        names.filter(function (name) { return name !== CACHE_NAME; })
             .map(function (name) { return caches.delete(name); })
      );
    })
  );
  self.clients.claim();
});

// Every time the app asks for a file: try the internet first, otherwise use the saved copy
self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") { return; }
  if (!event.request.url.startsWith(self.location.origin)) { return; }

  event.respondWith(
    fetch(event.request)
      .then(function (response) {
        var copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(event.request, copy);
        });
        return response;
      })
      .catch(function () {
        return caches.match(event.request).then(function (saved) {
          return saved || caches.match("index.html");
        });
      })
  );
});
