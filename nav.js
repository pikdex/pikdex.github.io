"use strict";
(() => {
  const APP = document.getElementById("app"), SS = {get: k => { try { return JSON.parse(sessionStorage.getItem(k)); } catch (e) { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* без памяти */ } }};
  const DEV = ["nature", "effort", "gene"], seg = h => h.replace(/^#?\/?/, "").split("/"), hashOf = u => { const i = u.indexOf("#"); return i < 0 ? "#/" : u.slice(i); };
  const key = h => { const [a, b] = seg(h); return a === "mon" || a === "story" ? a + "/" + b : DEV.includes(a) ? "dev" : a || "home"; };
  const name = h => { const [a, b] = seg(h); if (!a) return "Главная"; if (a === "mon") return (D.by[b] || {}).ru || "Покемоны"; if (a === "story") return "История"; if (DEV.includes(a)) return "Развитие"; for (const s in SEC) for (const [k, t] of SEC[s][1]) if (k === a) return t === "Все" ? "Покемоны" : t; return (HEADS[a] || ["Назад"])[0]; };
  const box = () => window.PHONE ? document.scrollingElement : document.querySelector(".page, .cvx") || document.querySelector("main");
  let E = SS.get("dex-way") || [], pos = 0, mem = SS.get("dex-tabs") || {}, want = null, LK = "";
  const save = () => { SS.set("dex-way", E.slice(-60).length === E.length ? E : E.map((x, i) => i < E.length - 60 ? null : x)); SS.set("dex-tabs", mem); };
  addEventListener("scroll", e => { const b = box(); if (!b || (e.target !== b && e.target !== document) || !E[pos] || LK !== location.hash) return; E[pos].y = b.scrollTop; mem[key(E[pos].h)] = {h: location.hash, y: b.scrollTop}; }, {passive: true, capture: true});
  let stopT = 0; const stop = () => { stopT++; }; ["touchstart", "wheel", "keydown", "pointerdown"].forEach(t => addEventListener(t, stop, {passive: true, capture: true}));
  function put(y) { const my = ++stopT, t0 = Date.now(), go = () => { const b = box(); if (my !== stopT || !b) return; if (Math.abs(b.scrollTop - y) > 1) b.scrollTop = y; if (Date.now() - t0 < 900 && Math.abs(b.scrollTop - y) > 1) setTimeout(go, 60); }; go(); requestAnimationFrame(go); }
  const B = document.createElement("button"); B.className = "bck"; B.type = "button"; B.hidden = true;
  const target = () => { const k = E[pos] && key(E[pos].h); for (let j = pos - 1; j >= 0 && E[j]; j--) if (key(E[j].h) !== k) return j; return -1; };
  function draw() { const j = target(); const bar = document.querySelector("#app .sb1, #app .hdw .hd"); B.hidden = j < 0 || !bar || !!document.querySelector(".bk_"); if (B.hidden) return B.remove(); (window.PHONE ? bar : document.querySelector(".hdw .sb1") || bar).prepend(B); const n = name(E[j].h); B.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.500 5.500 8 12l6.500 6.500"/></svg><span>Назад</span>${window.PHONE ? "" : "<small></small>"}`; if (!window.PHONE) B.lastChild.textContent = n; B.setAttribute("aria-label", "Назад: " + n); }
  B.addEventListener("click", () => { const j = target(); if (j >= 0) history.go(j - pos); });
  function moved(old) {
    const s = history.state || {}, h = location.hash || "#/", known = s.i != null && E[s.i], same = known && s.i === pos;
    if (same) { E[pos].h = h; LK = location.hash; return draw(); }
    if (known) { if (old && E[pos]) E[pos].h = old; pos = s.i; E[pos].h = h; if (key(h) !== key(old || "")) put(E[pos].y || 0); }
    else { if (E[pos]) { if (old) E[pos].h = old; pos++; } E.length = pos; E[pos] = {h, y: 0}; history.replaceState({...s, i: pos}, ""); if (want && want.h === h) put(want.y); }
    want = null; LK = location.hash; mem[key(h)] = {h: location.hash || "#/", y: E[pos].y || 0}; save(); draw();
  }
  document.addEventListener("click", e => { const a = e.target.closest && e.target.closest(".sb1 a, .nav a, .hdw header nav a"); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; const h = a.getAttribute("href"), cur = location.hash || "#/";
    if (key(h) === key(cur)) { if (key(h) !== "dev" || a.closest(".sb1")) { e.preventDefault(); e.stopPropagation(); const b = box(); if (b.scrollTop > 4 || h === cur) b.scrollTo({top: 0, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth"}); else location.hash = h; } return; }
    let to = mem[key(h)]; if (a.closest(".nav, .hdw header")) { const S = Object.keys(SEC).find(s => s === secOf(seg(h)[0] || "home")), m = mem["@" + S], here = secOf(seg(cur)[0] || "home"); if (here === S) to = null; else if (m && mem[m]) to = mem[m]; }
    if (!to || (to.h === h && !to.y)) return; e.preventDefault(); e.stopPropagation(); want = to; location.hash = to.h; }, true);
  const mark = () => { const a = seg(location.hash)[0] || "home"; if (a !== "mon" && a !== "story") mem["@" + secOf(a)] = key(location.hash); };
  if (window.PHONE) { let T = null; const side = t => { let p = t; for (; p && p !== APP; p = p.parentElement) { if (/^(INPUT|SELECT|TEXTAREA|CANVAS)$/.test(p.tagName) || p.matches(".stage, .spot, .sb1, .nav")) return true; if (p.scrollWidth > p.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(p).overflowX)) return true; } return !p; };
    document.addEventListener("touchstart", e => { const t = e.touches[0]; T = e.touches.length === 1 && t.clientX > 28 && t.clientX < innerWidth - 28 && APP.contains(e.target) && !side(e.target) ? [t.clientX, t.clientY, Date.now()] : null; }, {passive: true});
    document.addEventListener("touchend", e => { if (!T) return; const t = e.changedTouches[0], x = t.clientX - T[0], y = t.clientY - T[1], q = Date.now() - T[2]; T = null; if (Math.abs(x) < 72 || Math.abs(x) < Math.abs(y) * 2 || q > 600) return; const L = [...document.querySelectorAll(".sb1 a")], n = L.findIndex(a => a.classList.contains("on")), a = n >= 0 && L[n + (x < 0 ? 1 : -1)]; if (!a) return; a.click(); APP.classList.remove("inl", "inr"); void APP.offsetWidth; APP.classList.add(x < 0 ? "inr" : "inl"); setTimeout(() => APP.classList.remove("inl", "inr"), 260); }, {passive: true}); }
  const O = new MutationObserver(() => { if (!document.querySelector(".sb1, .nav, .hdw")) return; O.disconnect(); const s = history.state || {}; if (s.i != null && E[s.i]) { pos = s.i; E[pos].h = location.hash || "#/"; put(E[pos].y || 0); } else { E = [{h: location.hash || "#/", y: 0}]; pos = 0; history.replaceState({...s, i: 0}, ""); }
    LK = location.hash; mark(); draw(); addEventListener("hashchange", e => { mark(); moved(e.oldURL ? hashOf(e.oldURL) : ""); }); }); O.observe(APP, {childList: true});
  new MutationObserver(() => { if (!B.isConnected && E.length) draw(); }).observe(APP, {childList: true});
  addEventListener("pagehide", save);
})();
