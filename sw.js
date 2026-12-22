const CACHE = "usca-v3";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png"
];
const PAGE_TIMEOUT_MS = 3000;

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  // Cross-origin (the currency API) and the app's update checks go straight to the network.
  if (url.origin !== self.location.origin || url.searchParams.has("check")) return;

  // The page itself: network-first so a deploy shows up on the next launch.
  // Falls back to the cached copy when offline, after a few seconds on a bad connection,
  // or when the host answers with an error (e.g. GitHub's 404 if Pages is switched off).
  if (e.request.mode === "navigate") {
    e.respondWith(caches.open(CACHE).then(async cache => {
      const net = fetch(e.request).then(res => {
        if (res.ok) cache.put("./index.html", res.clone());
        return res;
      });
      const timeout = new Promise((_, reject) => setTimeout(reject, PAGE_TIMEOUT_MS));
      try {
        const res = await Promise.race([net, timeout]);
        if (res.ok) return res;
      } catch (err) { /* offline or too slow: use the cached copy */ }
      return (await cache.match("./index.html")) || net;
    }));
    return;
  }

  // Icons and manifest: stale-while-revalidate.
  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request)
      .then(res => { if (res.ok) cache.put(e.request, res.clone()); return res; })
      .catch(() => hit);
    if (hit) { e.waitUntil(net); return hit; }
    return net;
  }));
});
