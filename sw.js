"use strict";
const BOX = "pikdex-off", MAP = "/__map"; let M = null;
const map = async () => { if (M) return M; const c = await caches.open(BOX), r = await c.match(MAP); M = r ? await r.json() : null; return M; };
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("message", e => { if (e.data === "map") { M = null; if (e.ports[0]) e.ports[0].postMessage(1); } });
const part = async (r, h) => { const m = /bytes=(\d*)-(\d*)/.exec(h); if (!m) return r; const b = await r.arrayBuffer(), n = b.byteLength; let a = m[1] === "" ? Math.max(0, n - +m[2]) : +m[1], z = m[1] === "" || m[2] === "" ? n - 1 : Math.min(+m[2], n - 1);
  if (a >= n) return new Response(null, {status: 416, headers: {"Content-Range": `bytes */${n}`}}); return new Response(b.slice(a, z + 1), {status: 206, headers: {"Content-Type": r.headers.get("Content-Type") || "", "Content-Range": `bytes ${a}-${z}/${n}`, "Content-Length": z - a + 1, "Accept-Ranges": "bytes"}}); };
self.addEventListener("fetch", e => { const q = e.request, u = new URL(q.url); if (q.method !== "GET" || u.origin !== location.origin || /^\/(sw\.js|off\.json)$/.test(u.pathname) || u.searchParams.has("net")) return;
  e.respondWith((async () => { let p = decodeURIComponent(u.pathname); const nav = q.mode === "navigate"; if (/^\/(phone(\.html)?)?$/.test(p) || nav && p === "/index.html") p = "/phone.html";
    const m = await map(), h = m && m.f[p]; if (h) { const r = await (await caches.open(BOX)).match("/__h/" + h[0]); if (r) return q.headers.get("range") ? part(r, q.headers.get("range")) : r; }
    try { return await fetch(q); } catch (x) { if (nav && m && m.f["/phone.html"]) { const i = /^\/i\/([^/]+?)(\.html)?$/.exec(p); return Response.redirect("/phone.html" + (i ? "#/igrok/" + encodeURIComponent(i[1]) : ""), 302); } throw x; } })()); });
