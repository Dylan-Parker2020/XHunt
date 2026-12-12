// Hunt Map service worker: lets the app open and show saved maps with no signal.
const SHELL = "huntmap-shell-v4";
const TILES = "huntmap-tiles-v1";
const PARCELS = "huntmap-parcels-v1";
const SHELL_FILES = [
  "./",
  "./index.html",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js",
  "https://unpkg.com/esri-leaflet@3.0.12/dist/esri-leaflet.js",
  "https://unpkg.com/suncalc@1.9.0/suncalc.js",
  "https://unpkg.com/@turf/turf@6.5.0/turf.min.js"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(SHELL).then(c => Promise.all(SHELL_FILES.map(u => c.add(u).catch(() => {})))));
  self.skipWaiting();
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Basemap tiles: use the saved copy first, otherwise download and keep it.
  if (url.hostname === "server.arcgisonline.com" && url.pathname.includes("/tile/")) {
    e.respondWith(caches.open(TILES).then(async c => {
      const hit = await c.match(req.url);
      if (hit) return hit;
      try {
        const r = await fetch(req);
        if (r.ok || r.type === "opaque") c.put(req.url, r.clone());
        return r;
      } catch (err) { return new Response("", { status: 504 }); }
    }));
    return;
  }

  // Live property-line queries: use the network, fall back to the last copy.
  if (url.hostname === "services3.arcgis.com") {
    e.respondWith(caches.open(PARCELS).then(async c => {
      try { const r = await fetch(req); if (r.ok) c.put(req, r.clone()); return r; }
      catch (err) { return (await c.match(req)) || new Response('{"features":[]}', { headers: { "Content-Type": "application/json" } }); }
    }));
    return;
  }

  // Weather and Firebase need a connection; don't cache them here.
  if (url.hostname.endsWith("open-meteo.com") || url.hostname.endsWith("googleapis.com") || url.hostname.endsWith("firebaseio.com")) return;

  // App page and libraries: use the network when online, otherwise the saved copy.
  if (url.origin === location.origin || ["unpkg.com", "www.gstatic.com"].includes(url.hostname)) {
    e.respondWith(caches.open(SHELL).then(async c => {
      try { const r = await fetch(req); if (r.ok) c.put(req, r.clone()); return r; }
      catch (err) { return (await c.match(req)) || (req.mode === "navigate" ? c.match("./index.html") : Response.error()); }
    }));
  }
});
