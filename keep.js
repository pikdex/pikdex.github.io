"use strict";
const scBox = el => { for (let p = el && el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) { if (/(auto|scroll)/.test(getComputedStyle(p).overflowY) && p.scrollHeight > p.clientHeight + 1) return p; } return null; };
function keepShift(el, y) { const d = el.getBoundingClientRect().top - y; if (Math.abs(d) < 1) return; const b = scBox(el), t = b || document.scrollingElement, go = b ? b.scrollTop + d : scrollY + d, max = t.scrollHeight - t.clientHeight;
  if (go > max) { const a = document.querySelector("main") || document.querySelector(".pad") || document.getElementById("app"); a.style.minHeight = a.offsetHeight + go - max + "px"; }
  if (b) b.scrollTop = go; else scrollTo(scrollX, go); }
const keepAt = (el, fn) => { const y = el.getBoundingClientRect().top; fn(); const q = el.isConnected ? el : null; if (q) keepShift(q, y); };
{ const NAVS = "nav, .gk, .fmt, .sfg", bar = n => n && !n.matches(".sb1, .nav") && !n.closest(".hdw, header.hd"), key = n => (n.getAttribute("aria-label") || "") + "|" + n.className.replace(/\bon\b/g, "").trim(), all = k => [...document.querySelectorAll(NAVS)].filter(n => bar(n) && key(n) === k);
  let M = null;
  document.addEventListener("click", e => { const a = e.target.closest && e.target.closest("a[href^='#']"), n = a && a.closest(NAVS); M = null; if (!bar(n)) return; const k = key(n), L = all(k); M = {k, i: L.indexOf(n), y: n.getBoundingClientRect().top, x: n.scrollLeft, from: location.hash.split("/")[1], t: Date.now()}; }, true);
  addEventListener("hashchange", () => { const m = M; if (!m || Date.now() - m.t > 1500 || location.hash.split("/")[1] !== m.from) return; const go = () => { const n = all(m.k)[m.i]; if (n) keepShift(n, m.y); }; queueMicrotask(go); requestAnimationFrame(() => { go(); requestAnimationFrame(go); }); }); }
