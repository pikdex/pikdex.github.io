"use strict";
importScripts("boi_e.js");
let D = null; const wait = fetch("data/sim.json").then(r => r.json()).then(j => { D = PokeEngine.load(j); });
onmessage = async e => { const m = e.data; try { await wait; postMessage({id: m.id, k: m.k, r: PokeEngine.simulate(D, m.j, m.n, m.s, m.f ? {"бой": true} : undefined)}); } catch (x) { postMessage({id: m.id, k: m.k, err: String(x && x.message || x)}); } };
