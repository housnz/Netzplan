// Offline-Cache. Bei jeder Änderung CACHE hochzählen.
const CACHE = "netzplan-2";
const DATEIEN = ["./", "index.html", "app.js", "uebungen.js", "manifest.webmanifest", "icon.svg", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(DATEIEN))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
// Sofort aus dem Cache antworten, im Hintergrund die neue Version holen (gilt beim nächsten Öffnen).
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const alt = await c.match(e.request, { ignoreSearch: true });
    const neu = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => alt);
    if (alt) { e.waitUntil(neu); return alt; }
    return neu;
  }));
});
