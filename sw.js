// Offline-Cache. Bei jeder Änderung CACHE hochzählen.
// Mit Internet immer zuerst die neue Version laden, ohne Internet (oder nach 3 s) die gespeicherte.
const CACHE = "netzplan-3";
const DATEIEN = ["./", "index.html", "app.js", "uebungen.js", "manifest.webmanifest", "icon.svg", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(DATEIEN.map(u => new Request(u, { cache: "reload" })))));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const zeit = new Promise((_, nein) => setTimeout(() => nein(new Error("langsam")), 3000));
      const r = await Promise.race([fetch(e.request.url, { cache: "no-cache" }), zeit]);
      if (r.ok) c.put(e.request, r.clone());
      return r;
    } catch (err) {
      return (await c.match(e.request, { ignoreSearch: true })) || fetch(e.request);
    }
  })());
});
