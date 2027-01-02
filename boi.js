/* бой на арене: команды с сайта -> движок -> итог. Считает на устройстве игрока, в нескольких потоках */
"use strict";
window.BOI = (() => {
  const MODE = {19: "19 звёзд", 24: "Ультра-луна", 25: "Ультра-луна", 29: "Ультра-солнце"}; let map = null, W = [], job = 0, cur = null;
  const ready = () => map ? Promise.resolve(map) : fetch("data/simmap.json").then(r => r.json()).then(j => map = j);
  /* места в бою: 1-4 передний ряд, 5-8 задний */
  const SPOT = {2: [2, 3, 5, 6, 7, 8], 4: [1, 2, 3, 4, 6, 7]};
  const no = t => t.m.filter(x => x && !map.mon[x.i]).map(x => x.i);
  const team = t => { const L = [], P = SPOT[t.f] || SPOT[2]; t.m.forEach((x, n) => { if (!x) return; const h = map.mon[x.i], o = {"покемон": h[0], "место": n < 6 ? P[n] : 9, "тм": (x.tm || []).map(c => map.tm[String(c).split(":")[0]]).filter(Boolean), "плита": x.p || null, "значок": x.b || null, "тера": x.t || null, "ключ": x.i}; if (h[1] !== null) o["мега"] = h[1]; if (n === 6) o["запас"] = true; L.push(o); }); return L; };
  const QB = t => (t.q && t.q.length ? t.q : ["1720201", "1720301", "1720101", "1720601"]).slice(0, 4).map(Number);
  const HN = lv => lv > 19 ? 3 : 2;
  const pack = (a, b, lv) => ({"режим": MODE[lv] || MODE[19], a: team(a), d: team(b), "трен_a": a.tr ? {main: a.tr.m, help: a.tr.h.slice(0, HN(lv))} : null, "балл_a": QB(a), "балл_d": QB(b), "трен_d": b.tr ? {main: b.tr.m, help: b.tr.h.slice(0, HN(lv))} : null});
  const pool = () => { const n = Math.max(1, Math.min(6, (navigator.hardwareConcurrency || 4) - 1)); while (W.length < n) W.push(new Worker("boi_w.js")); return W; };
  /* складывает части: средние с весом по числу боёв, списки по местам */
  const mix = (a, b) => { if (!a) return b; const N = a.n + b.n, v = (x, y) => typeof x === "number" && typeof y === "number" ? (x * a.n + y * b.n) / N : Array.isArray(x) ? Array.from({length: Math.max(x.length, (y || []).length)}, (_, i) => v(x[i] === undefined ? 0 : x[i], (y || [])[i] === undefined ? 0 : y[i])) : x && typeof x === "object" ? Object.fromEntries([...new Set([...Object.keys(x), ...Object.keys(y || {})])].map(k => [k, v(x[k] === undefined ? 0 : x[k], (y || {})[k] === undefined ? 0 : y[k])])) : x; const o = {}; for (const k in a) o[k] = k === "n" ? N : k === "бой" || k === "пропущено" ? a[k] : v(a[k], b[k]); return o; };
  /* L: [{k, a, b, lv, n}], step раздаёт бои малыми частями, tick показывает, сколько уже сыграно */
  const run = async (L, tick) => { await ready(); stop(); const id = ++job, P = pool(), Q = [], R = L.map(() => null), all = L.reduce((s, x) => s + x.n, 0); let done = 0, big = Math.max(...L.map(x => x.n));
    const J = L.map(x => pack(x.a, x.b, x.lv)); for (let s = 0; s < big; s += 20) L.forEach((x, k) => { if (s < x.n) Q.push({id, k, j: J[k], n: Math.min(20, x.n - s), s: s + 1, f: x.full && !s}); });
    return new Promise((ok, bad) => { cur = {id, bad}; const next = w => { const q = Q.shift(); if (q) w.postMessage(q); };
      P.forEach(w => { w.onerror = e => { stop(); bad(new Error(e.message || "не запустился")); }; w.onmessage = e => { const m = e.data; if (m.id !== job) return; if (m.err) { stop(); return bad(new Error(m.err)); } R[m.k] = mix(R[m.k], m.r); done += m.r.n; tick(done / all, R); if (done >= all) { cur = null; ok(R); } else next(w); }; next(w); }); }); };
  const stop = () => { job++; if (cur) { W.forEach(w => w.terminate()); W = []; cur = null; } };
  /* один бой целиком, для просмотра: отдельный поток, большой счёт не прерывает */
  const one = async (a, b, lv) => { await ready(); return new Promise((ok, bad) => { const w = new Worker("boi_w.js"), T = setTimeout(() => { w.terminate(); bad(new Error("долго нет ответа")); }, 45000); w.onerror = e => { clearTimeout(T); w.terminate(); bad(new Error(e.message || "не запустился")); }; w.onmessage = e => { clearTimeout(T); w.terminate(); if (e.data.err) bad(new Error(e.data.err)); else ok(e.data.r); }; w.postMessage({id: 1, k: 0, j: pack(a, b, lv), n: 20, s: 1, f: true}); }); };
  return {ready, run, stop, no, one, pack, spot: t => SPOT[t.f] || SPOT[2], map: () => map};
})();
