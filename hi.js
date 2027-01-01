(function () {
  const G = {go: new Set(), a: new Set()}; window.HIU = u => u;
  if (typeof spine === "undefined" || Math.max(innerWidth, screen.width) * (devicePixelRatio || 1) < 1500 || window.LITE || (navigator.deviceMemory || 8) < 6) return;
  try { const g = document.createElement("canvas").getContext("webgl"); if (!g || g.getParameter(g.MAX_TEXTURE_SIZE) < 4096) return; const x = g.getExtension("WEBGL_lose_context"); if (x) x.loseContext(); } catch (e) { return; }
  window.HIU = u => { const m = /(?:^|\/)(?:img\/(go)|anim\/(sstay))\/([^/?]+)\.(atlas|webp)(\?.*)?$/.exec(u || ""); if (!m) return u; const k = m[1] ? "go" : "a", n = decodeURIComponent(m[3]); return G[k].has(n) ? `img/h/${k}/${encodeURIComponent(n)}.${m[4]}` : u; };
  fetch("data/hi.json").then(r => r.ok ? r.json() : 0).then(j => { if (j) for (const k in G) G[k] = new Set(j[k] || []); }).catch(() => 0);
  const P = spine.SpinePlayer; const W = function (el, c) { if (c && c.atlasUrl && Math.max(el.clientWidth, el.clientHeight) * (devicePixelRatio || 1) >= 640) { const a = HIU(c.atlasUrl), e = c.error; if (a !== c.atlasUrl) c = {...c, atlasUrl: a}; } return new P(el, c); }; W.prototype = P.prototype; spine.SpinePlayer = W;
})();
