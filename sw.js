/* Nazarov books service worker: offline ishlash uchun.
   Saytni yangilaganda (masalan, yangi muqovalar) VERSION raqamini oshiring. */
const VERSION = "v4";
const SHELL = "nazarov-shell-" + VERSION;
const RUNTIME = "nazarov-runtime-" + VERSION;

const CORE = ["./", "index.html", "data.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];
const COVERS = Array.from({ length: 50 }, (_, i) => "covers/" + String(i + 1).padStart(2, "0") + ".jpg");

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(SHELL);
    await cache.addAll(CORE);
    await Promise.all(COVERS.map((u) => cache.add(u).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const keep = [SHELL, RUNTIME];
    const names = await caches.keys();
    await Promise.all(names.filter((n) => keep.indexOf(n) === -1).map((n) => caches.delete(n)));
    await self.clients.claim();
  })());
});

function cacheable(res) { return res && (res.ok || res.type === "opaque"); }

async function networkFirst(req) {
  const cache = await caches.open(SHELL);
  try {
    const res = await fetch(req);
    if (cacheable(res)) cache.put(req, res.clone());
    return res;
  } catch (err) {
    const hit = await caches.match(req, { ignoreSearch: true });
    if (hit) return hit;
    if (req.mode === "navigate") {
      const page = await caches.match("index.html");
      if (page) return page;
    }
    return Response.error();
  }
}

async function staleWhileRevalidate(req, name) {
  const cache = await caches.open(name);
  const hit = await cache.match(req);
  const update = fetch(req).then((res) => { if (cacheable(res)) cache.put(req, res.clone()); return res; }).catch(() => null);
  if (hit) return hit;
  const res = await update;
  return res || Response.error();
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    const isDoc = req.mode === "navigate" || /\.(html|js|webmanifest)$/.test(url.pathname) || url.pathname.endsWith("/");
    e.respondWith(isDoc ? networkFirst(req) : staleWhileRevalidate(req, SHELL));
  } else if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(staleWhileRevalidate(req, RUNTIME));
  }
});
