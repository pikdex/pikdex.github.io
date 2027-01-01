/* версия для телефона: лента, карточка на весь экран, нижнее меню */
"use strict";
const S = {q: "", f: "", kind: "scene", look: 0, id: null, tab: "bio"}; const app = document.getElementById("app");
const ICO = {tower: '<path d="M7 20V8.500l-1.500-2V4h2.600v1.600h2.400V4h3v1.600h2.400V4h2.600v2.500l-1.500 2V20zM10 20v-4a2 2 0 0 1 4 0v4M4.500 20h15"/>', "": '<path d="M4 11.2 12 4l8 7.2V20h-5.4v-5.6H9.4V20H4z"/>', mons: '<circle cx="12" cy="12" r="8.4"/><path d="M3.8 12h5.4M14.8 12h5.4"/><circle cx="12" cy="12" r="2.8"/>', teams: '<path d="M12 3.6 19 6v5.4c0 4.3-2.9 7.4-7 9-4.1-1.6-7-4.7-7-9V6z"/><path d="m9 11.8 2.2 2.2 3.9-4.2"/>', gear: '<path d="M12 19V5.4M6 11.2l6-6 6 6"/>', events: '<path d="M4.5 10.5V19h15v-8.5M3.5 7h17v3.5h-17zM12 7v12M12 7c-1.2-3.6-5.6-3.8-5.2-1.4C7 6.8 9.6 7 12 7c2.4 0 5-.2 5.2-1.4C17.6 3.2 13.2 3.4 12 7z"/>'};
const NAV = [["", "home"], ["mons", "mons"], ["go/gear", "gear"], ["go/loot", "loot"], ["go/modes", "modes"]];
/* на телефоне разделов пять, а подписи короче: весь верхний ряд виден сразу, вбок листать не нужно.
   Третье поле: страницы, на которых светится эта же вкладка */
a5SecP(true);
delete SEC.teams;
const devBar = (k, id) => `<nav class="gk dev" aria-label="Развитие">${[["nature", "Натура"], ["effort", "Усердие"], ["gene", "Модификация"]].map(([h, t]) => `<a href="#/${h}${id ? "/" + id : ""}"${h === k ? ' class="on" aria-current="page"' : ""}>${t}</a>`).join("")}</nav>`;
const nav = k => { const on = secOf(k); return `<nav class="nav" aria-label="Разделы">${NAV.map(([h, n]) => `<a href="#/${h}" class="${n === on ? "on" : ""}"${n === on ? ' aria-current="page"' : ""}><svg viewBox="0 0 24 24" aria-hidden="true">${ICO[{"go/gear": "gear", "go/loot": "events", "go/modes": "tower"}[h] || h]}</svg>${SEC[n][0]}</a>`).join("")}</nav>`; };
const tile = (m, tag, at) => `<${tag} ${at} class="tl" style="${pal(m)}"><img src="${big_(m)}" alt="" loading="lazy" decoding="async">${chip(m)}<b>${esc(m.ru)}<small>${esc(ROLE(m))}</small></b></${tag}>`;
const ROLE = m => (m.role || "").replace(/^./, c => c.toUpperCase());
const facs = () => `<div class="facs"><button data-f="" class="${S.f ? "" : "on"}">Все</button>${Object.keys(FAC).map(f => `<button data-f="${f}" aria-label="${f}" style="--c:${FAC[f][1]}" class="${S.f === f ? "on" : ""}"><img src="${camp(f)}" alt=""></button>`).join("")}</div>`;
const list = () => D.mons.filter(m => noBoss(m) && match(m, S.q, S.f));
const BIGT = ["ch", "ssp", "ss", "ssr"];
const gridHtml = () => { const L = list(); return L.length ? grouped(L).map(([t, X]) => `<section id="t-${t}"><h2 class="th t-${t}">${TIER[t][1]}<small>${TIER[t][2]}</small></h2><div class="grid${BIGT.includes(t) ? " big" : ""}">${X.map(m => tile(m, "a", `href="#/mon/${m.id}"`)).join("")}</div></section>`).join("") : `<p class="none pad">Никого не нашлось. Попробуй другое имя или тип.</p>`; };
const jumps = () => `<div class="jmp">${grouped(list()).map(([t]) => `<button data-jump="${t}" class="chip t-${t}">${{ch: "Хаос", ssp: "SS+", ss: "SS красный", ssr: "SS розовый", sp: "S+", s: "S", a: "Обычные", b: "Простые", boss: "Боссы"}[t]}</button>`).join("")}</div>`;
function mons() {
  app.innerHTML = `${secBar("mons")}<header class="top"><h1>Покемоны</h1>${seenRow()}</header>
    <div class="find"><input id="q" type="search" enterkeyhint="search" autocomplete="off" placeholder="Имя, тип или роль" aria-label="Поиск" value="${esc(S.q)}">${facs()}${jumps()}</div><div id="g">${gridHtml()}</div>${nav("mons")}`;
}
const seen = () => (store.get("dex-seen") || "").split(",").map(i => D.by[i]).filter(Boolean);
const seenRow = () => { const L = seen(); return L.length > 2 ? `<nav class="rec" aria-label="Недавние"><span>Недавние</span>${L.map(m => `<a href="#/mon/${m.id}" aria-label="${esc(m.ru)}"><img src="${face(m)}" alt="" style="background:${col(m)}"></a>`).join("")}</nav>` : ""; };
/* шапка списка: вниз - прячется, вверх - возвращается; ступень на экране подсвечена */
let LY = 0; const spy = () => { const f = document.querySelector(".find"); if (!f) return; const y = scrollY, j = f.querySelector(".jmp"), hid = f.offsetHeight - j.offsetHeight - 10, typing = document.activeElement && document.activeElement.id === "q";
  if (y < 160 || typing || y < LY - 6) f.style.top = topH() + "px"; else if (y > LY + 6) f.style.top = topH() - hid + "px"; if (Math.abs(y - LY) > 6) LY = y;
  let cur = null; document.querySelectorAll("#g section").forEach(s => { if (s.getBoundingClientRect().top < 210 + topH()) cur = s.id.slice(2); }); const c = j.querySelector(`[data-jump="${cur || ""}"]`), o = j.querySelector(".cur"); if (c !== o) { if (o) o.classList.remove("cur"); if (c) { c.classList.add("cur"); j.scrollLeft = c.offsetLeft - j.clientWidth / 2 + c.offsetWidth / 2; } } };
addEventListener("scroll", () => requestAnimationFrame(spy), {passive: true});
const redraw = () => { document.getElementById("g").innerHTML = gridHtml(); const j = document.querySelector(".jmp"); if (j) j.outerHTML = jumps(); };
const TABS = {bio: "Описание", sk: "Навыки", st: "Сила", sr: "Звёзды", wp: "Оружие", z: "Z-приём", fm: "Форма", ...(DRAFT ? {} : {tm: "Команды"})};
function tabBody(m) { return ({bio: () => aboutHtml(m),
  sk: () => skillsHtml(m), st: () => (window.GV ? hexHtml(m) : "") + statsHtml([m]), sr: () => starsHtml(m), wp: () => weaponHtml(m), z: () => zHtml(m), fm: () => formHtml(m), tm: () => teamsHtml(m)})[S.tab](); }
function mon(id) {
  const m = D.by[id]; if (!m) return mons();
  if (S.id !== id) { if (!S.id || baseId(S.id) !== baseId(id)) { S.tab = "bio"; S.kind = "scene"; } S.id = id; S.look = VAR[id] || 0; }
  store.set("dex-seen", [baseId(id), ...seen().map(x => baseId(x.id)).filter(x => x !== baseId(id))].slice(0, 8).join(","));
  const LS = D.mons.filter(noBoss), i = Math.max(0, LS.indexOf(baseOf(m))), pr = LS[(i + LS.length - 1) % LS.length], nx = LS[(i + 1) % LS.length];
  const NVB = `<span class="nvb"><a class="rb pv" href="#/mon/${pr.id}" data-rep aria-label="Предыдущий: ${esc(pr.ru)}"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></a><a class="rb nx" href="#/mon/${nx.id}" data-rep aria-label="Следующий: ${esc(nx.ru)}"><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></a></span>`;
  const ST = !!(looks(m, "scene").length || STILL[m.id]), FT_ = looks(m, "fight").length;
  app.innerHTML = `<main class="mon${window.GV ? " gv" : ""}" style="${pal(m)}"><div class="hd"><div class="stage" id="stage"></div>
    <a class="rb bk_" href="#/mons" data-back aria-label="Назад"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></a>
    ${FT_ ? `<div class="seg"><button data-kind="scene" class="${S.kind === "scene" ? "on" : ""}">${ST ? "Сцена" : "Рисунок"}</button><button data-kind="fight" class="${S.kind === "fight" ? "on" : ""}">В бою</button></div>` : ""}
    ${NVB}
    <div class="name"><h1${baseOf(m).ru.length > 9 ? ' class="lng"' : ""}>${esc(baseOf(m).ru)}</h1><p>${chip(m)} ${esc([m.faction, m.role].filter(Boolean).join(", "))}</p><p>${esc((m.types || []).join(" и "))}</p>${window.GV ? "" : formBar(m)}</div>${window.GV ? `<div class="gvb">${formBar(m)}${gvFoot(m)}</div>` : ""}${window.GV ? gvHead(m) : ""}${window.GV ? `<div class="s9sos"><a href="#/mon/${pr.id}" data-rep aria-label="Предыдущий: ${esc(pr.ru)}"><i></i><img src="${face(pr)}" alt=""><span>${esc(pr.ru)}</span></a><a href="#/mon/${nx.id}" data-rep aria-label="Следующий: ${esc(nx.ru)}"><span>${esc(nx.ru)}</span><img src="${face(nx)}" alt=""><i></i></a></div>` : ""}</div>
    <section class="sheet"><div class="sbar"><div class="mini"><a class="rb" href="#/mons" data-back aria-label="Назад"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></a><img src="${face(m)}" alt=""><b>${esc(baseOf(m).ru)}</b>${chip(m)}</div><div class="toc" role="tablist">${Object.entries(TABS).filter(([k]) => (k !== "fm" || formHtml(m)) && !(window.GV && ["sk", "wp", "z"].includes(k))).map(([k, t]) => `<button role="tab" data-t="${k}" class="${S.tab === k ? "on" : ""}">${t}</button>`).join("")}</div></div><div id="tb">${tabBody(m)}</div>
    ${growMini(m)}<a class="pill wide" href="#/compare/${m.id}">Сравнить с другим</a><div class="nxs">${[[pr, "Предыдущий"], [nx, "Следующий"]].map(([x, t]) => `<a href="#/mon/${x.id}" data-rep style="${pal(x)}"><img src="${big_(x)}" alt="" loading="lazy"><b><small>${t}</small>${esc(x.ru)}</b></a>`).join("")}</div></section></main>${nav("mons")}`;
  scene(document.getElementById("stage"), m, S.kind, S.look); tocMid();
}
const tocMid = () => { const o = document.querySelector(".toc .on"); if (o) o.parentNode.scrollLeft = o.offsetLeft - o.parentNode.clientWidth / 2 + o.offsetWidth / 2; };
function stories() { app.innerHTML = `${secBar("stories")}<div class="pad tpage">${phead("stories")}${leadStory()}${Object.keys(KIND).filter(k => k !== "main").map(k => `<h2>${KIND[k]}</h2><div class="cv2">` + D.st.chronicles.filter(c => c.kind === k).map(c => `<a class="cov" href="#/story/${c.id}"><img src="${cover(c)}" alt="" loading="lazy"><b>${esc(c.title)}</b><span>Глав: ${c.parts.length}</span></a>`).join("") + "</div>").join("")}${findsHtml()}</div>${nav("stories")}`; }
function story(id) { const c = D.st.chronicles.find(x => x.id === +id); if (!c) return stories();
  app.innerHTML = `${secBar("stories")}<article class="pad read"><a class="back" href="#/stories">‹ Все истории</a><img src="${cover(c)}" alt=""><h1>${esc(c.title)}</h1>${c.parts.map((p, i) => `<h2 class="part">Глава ${i + 1}</h2>${p.map(lineHtml).join("")}`).join("")}</article>${nav("stories")}`; }
const TTB = {best: "Лучшие", all: "Подбор", next: "Что дальше"}; let TT = "best";
const myStage = () => { const k = store.get("dex-stage"); return D.t5.stages.some(s => s.k === k) ? k : ""; };
function teamsBody(s) { const T = (D.t5.teams || []).filter(t => t.s === s.k); return ({best: () => `<p class="tdsc">${esc(s.d)}</p>${early(s.k) ? `<button class="hvgo" data-tt="all"><span class="hvf">${PK4.map(i => `<img src="${face(D.by[i])}" alt="" style="background:${col(D.by[i])}">`).join("")}</span><b>Кто у тебя есть?</b><small>Отметь свои розовые SS и узнай, кого ставить и кого качать</small></button>` : ""}${T.map(t => realHtml(t)).join("")}${D.vr && D.vr[s.k] ? `<button class="pill wide" data-tt="all">Ещё ${D.vr[s.k].teams.length} ${plur(D.vr[s.k].teams.length, "вариант", "варианта", "вариантов")}</button>` : ""}${s.how ? `<details class="howd"><summary>Как считали</summary><p>${esc(s.how)}</p></details>` : ""}`, all: () => haveHtml(s.k, 1) || varsHtml(s.k) || `<p class="none">Для этого этапа другие варианты ещё считаются.</p>`, next: () => `${rankHtml(s)}${nextHtml(s)}${!s.next && !(s.rank || []).length ? `<p class="none">Это вершина: дальше растут только звёзды и снаряжение.</p>` : ""}<a class="sqln" href="#/squad"><b>Мой отряд</b><small>Собери свою шестёрку и посчитай цену до цели</small></a>`})[TT](); }
function teams(k) {
  if (k === "tips") k = "";
  const s = stageOf(k || myStage() || "w0"); if (k) store.set("dex-stage", s.k);
  app.innerHTML = `${secBar("teams")}<div class="pad tpage">${roadHtml(s.k)}<header class="thd"><h1>${esc(s.t)}</h1><p>${esc(s.who)}</p></header><div class="sbar cs"><div class="toc">${Object.entries(TTB).map(([q, t]) => `<button data-tt="${q}" class="${q === TT ? "on" : ""}">${t}</button>`).join("")}</div></div><div id="ttb" data-k="${s.k}">${teamsBody(s)}</div></div>${nav("teams")}`; roadMid(); }
const roadMid = () => { const o = document.querySelector(".road .on"); if (o) o.parentNode.scrollLeft = o.offsetLeft - innerWidth / 2 + o.offsetWidth / 2; };
/* путь на главной: карточки этапов листаются вбок */
const phRoad = () => { const me = myStage(); return `<nav class="phr" aria-label="Этапы">${D.t5.stages.map(s => `<a href="#/teams/${s.k}" class="${s.k === me ? "me" : ""}" style="background-image:url(img/as/${s.bg}.webp)">${s.k === me ? "<em>Ты здесь</em>" : ""}${fig(D.by[s.lead])}<b>${esc(s.t)}<small>${esc(s.who)}</small></b></a>`).join("")}</nav>`; };
const gtabs = k => `<nav class="gk" aria-label="Виды снаряжения">${Object.entries(GT).map(([q, t]) => `<a class="${q === k ? "on" : ""}" href="#/gear/${q}">${t}</a>`).join("")}</nav>`;
/* «Прокачка»: витрина разделов */
function gearHub() { const g = k => { const L = gearList(k); return L.find(x => x.img && !x.big) || L[0]; };
  app.innerHTML = `${secBar("gear")}<div class="pad tpage">${phead("gear")}<div class="hub">${Object.keys(GT).map(k => { const x = g(k); return `<a href="#/gear/${k}"${x ? ` style="${gpal(x)}"` : ""}>${x ? `<img src="${x.img}" alt="">` : ""}<b>${GT[k]}<small>${HGEAR[k][1]}</small></b></a>`; }).join("")}</div>
  <h2 class="hh">Рост покемона</h2><div class="hub two_">${[["stars", "Звёзды", "Цена от звезды до звезды", "img/st/moon.png"], ["nature", "Натура", "Какой характер кому", "static/img/items/1235.png"], ["effort", "Усердие", "Куда вложить 270 очков", "static/img/items/1220.png"], ["gene", "Модифи&shy;кация", "28 шагов и навыки", "static/img/items/1001.png"], ["mega", "Мега", "Было и стало", "static/img/items/ui_zring_big_2.png"]].map(([h, t, d, i]) => `<a href="#/${h}"><img src="${i}" alt=""><b>${t}<small>${d}</small></b></a>`).join("")}</div></div>${nav("gear")}`; }
function stars(id) { app.innerHTML = `${secBar("stars")}<div class="pad tpage">${starsPage(id)}</div>${nav("gear")}`; starsMount(); }
function events(k) { app.innerHTML = `${secBar("events")}<div class="pad tpage">${eventsPage(k)}</div>${nav("events")}`; eventsMount(k); }
const wrap = (k, h, id) => { if (["nature", "effort", "gene"].includes(k)) h = h.replace("</header>", "</header>" + devBar(k, id)); app.innerHTML = `${secBar(k, id)}<div class="pad tpage">${h}</div>${nav(k)}`; };
function cave(k, f) { app.innerHTML = `${secBar("cave")}<div class="cvp">${cavePage(k, f)}</div>${nav("cave")}`; caveMount(); }
const squad = s => wrap("squad", squadPage(s)); sqDraw = () => { const y = scrollY; squad(SQG ? sqEnc() : undefined); scrollTo(0, y); };
function home() { app.innerHTML = `${secBar("home")}<main class="home">${homeHtml(HS)}<div class="pad">${liteRow()}</div></main>${nav("home")}`; homeMount(); }
const CTB = {v: "Кого брать", s: "Сила", k: "Навыки", ...(DRAFT ? {} : {t: "Команды"})}; let CSN = "v";
const cmpBody = (A, B) => ({v: () => `${verdict(A, B)}${[A, B].map(m => `<section class="cmp" style="${pal(m)}"><h2>${esc(m.ru)}</h2>${G(m) ? `<p class="tag">${esc(G(m).tag.replace(/[\[\]]/g, ""))}</p>` : ""}${pmHtml(m)}</section>`).join("")}`, s: () => statsHtml([A, B]), k: () => [A, B].map(m => `<section class="cmp" style="--c:${col(m)}"><h2>${esc(m.ru)}</h2>${skillsHtml(m)}</section>`).join(""), t: () => [A, B].map(m => `<section class="cmp" style="--c:${col(m)}"><h2>${esc(m.ru)}</h2>${teamsHtml(m)}</section>`).join("")})[CSN]();
function compare(a, b) { const A = D.by[a] || D.by.lunala, B = D.by[b] || (A.id === "yveltal" ? D.by.lunala : D.by.yveltal);
  app.innerHTML = `${secBar("compare")}<header class="top"><h1>Кого выбрать</h1><p>Сравни двоих до того, как потратишь ресурсы</p></header><div class="pad">${vsHtml(A, B)}<div class="sbar cs"><div class="toc">${Object.entries(CTB).map(([k, t]) => `<button data-ct="${k}" class="${k === CSN ? "on" : ""}">${t}</button>`).join("")}</div></div><div id="cb">${cmpBody(A, B)}</div></div>${nav("compare")}`; app.dataset.a = A.id; app.dataset.b = B.id; }
function pick(s, a, b) { const d = document.createElement("div"); d.className = "pick"; d.innerHTML = `<header><h2>Выбери покемона</h2><button class="pill" data-x>Закрыть</button><input type="search" data-pq autocomplete="off" placeholder="Имя, тип или роль" aria-label="Поиск"></header><div class="grid">${D.mons.filter(m => tier(m) !== "boss").map(m => tile(m, "button", `data-n="${m.id}" data-go="#/compare/${s === "a" ? m.id : a}/${s === "b" ? m.id : b}"`)).join("")}</div>`; document.body.append(d); }
function gear(k, i, j) { if (!GT[k]) return gearHub(); if (j !== undefined) GP = false; app.innerHTML = `${secBar("gear")}${gtabs(k)}${gearHtml(k, i, j)}${nav("gear")}`; gearMount(k); tabSee(); }
let last = "", HK = 0; const SCR = {}; history.scrollRestoration = "manual";
addEventListener("scroll", () => { const k = history.state && history.state.k; if (k) SCR[k] = scrollY; }, {passive: true});
function render() { const [p, a, b, c] = route(), back = history.state && history.state.k; if (!back) history.replaceState({...(history.state || {}), k: Date.now() + ++HK}, ""); closeSheet(); if (p !== "gear") GP = false; killScene(); document.querySelectorAll(".pick").forEach(x => x.remove()); ({start: () => wrap("start", newbie()), donate: () => wrap("donate", donPage()), mon: () => mon(a), mons, stories, story: () => story(a), teams: () => teams(a), stars: () => stars(a), events: () => events(a), swap: () => wrap("swap", swapPage(a, b, c)), catch: () => wrap("catch", catchPage(a)), nature: () => wrap("nature", growPage("nature", a), a), effort: () => wrap("effort", growPage("effort", a), a), gene: () => wrap("gene", growPage("gene", a), a), mega: () => wrap("mega", growPage("mega")), cave: () => cave(a, b), museum: () => wrap("museum", musPage(a, b)), paradox: () => wrap("paradox", pxPage()), ...MODR, squad: () => squad(a), gear: () => gear(a, b, c), compare: () => compare(a, b)}[p] || home)(); if (last !== location.hash && !document.querySelector(".gpane.open") && !(p === "events" && a) && !(p === "cave" && /^#\/cave/.test(last)) && !(p === "swap" && /^#\/swap/.test(last)) && !(p === "catch" && /^#\/catch/.test(last))) scrollTo(0, 0); if (back && SCR[back] != null) { const y = SCR[back]; scrollTo(0, y); requestAnimationFrame(() => scrollTo(0, y)); } last = location.hash; watch(); tabSee(); }
/* --- лист «Ещё» --- */
const closeSheet = () => { document.querySelectorAll(".mr").forEach(x => x.remove()); };
window.EKON = location.hostname === "pikdex.github.io"; window.LITE = window.EKON || store.get("dex-lite") !== "0"; /* запасной адрес всегда лёгкий */
const liteRow = () => window.EKON ? "" : `<button class="tg" data-lite role="switch" aria-checked="${!window.LITE}"><span><b>Живые сцены</b><small>Сейчас ${window.LITE ? "лёгкий вид: сайт открывается быстрее. Сцену покемона можно оживить на его странице" : "включены. Если телефон подвисает, выключи"}</small></span><i></i></button><a class="p7-pc" href="desk.html?desk" data-pc>Открыть версию для компьютера</a>`;
/* --- живая сцена спит, когда её не видно: бережём батарею --- */
let SEEN = true; const sleep = off => { if (!PL) return; try { if (off) PL.stopRequestAnimationFrame = true; else if (PL.stopRequestAnimationFrame) { PL.stopRequestAnimationFrame = false; PL.drawFrame(); } } catch (e) { /* старый проигрыватель */ } };
const EYE = new IntersectionObserver(L => L.forEach(x => { SEEN = x.isIntersecting; sleep(!SEEN); const s = document.querySelector(".sbar"); if (s && x.target.id === "stage") s.classList.toggle("stuck", x.intersectionRatio < .12); }), {threshold: [0, .12, .3]});
const watch = () => { EYE.disconnect(); const e = document.getElementById("stage") || document.getElementById("hstage"); if (e) EYE.observe(e); };
document.addEventListener("visibilitychange", () => sleep(document.hidden || !SEEN));
/* --- смахни сцену влево или вправо: соседний покемон --- */
let TS = null; const go = (h, rep) => { if (rep) { history.replaceState(history.state, "", h); SCR[history.state.k] = 0; render(); } else location.hash = h; };
document.addEventListener("click", e => { const a = e.target.closest("a"); if (e.target.classList.contains("mr")) return closeSheet(); if (!a) return;
  if ("rep" in a.dataset) { e.preventDefault(); go(a.getAttribute("href"), true); }
  else if ("back" in a.dataset && last && HK > 1) { e.preventDefault(); history.back(); }
  else if (a.getAttribute("href") === location.hash && a.closest(".nav, .sb1")) scrollTo({top: 0, behavior: "smooth"}); });
document.addEventListener("click", e => { const t = e.target.closest("button"); if (!t) return; const m = D.by[S.id], d = t.dataset;
  if ("f" in d) { S.f = d.f; const x = document.querySelector(".facs").scrollLeft; document.querySelector(".facs").outerHTML = facs(); document.querySelector(".facs").scrollLeft = x; redraw(); scrollTo(0, Math.min(scrollY, document.querySelector(".top").offsetHeight)); }

  else if ("lite" in d) { window.LITE = !window.LITE; store.set("dex-lite", window.LITE ? "1" : "0"); t.setAttribute("aria-checked", !window.LITE); const y = scrollY; render(); scrollTo(0, y); }
  else if (d.jump) { const q = document.getElementById("t-" + d.jump); const f = document.querySelector(".find"), dn = q.offsetTop > scrollY; scrollTo({top: q.offsetTop - topH() - (dn ? f.querySelector(".jmp").offsetHeight + 14 : f.offsetHeight + 4), behavior: "smooth"}); }
  else if (d.tt) { TT = d.tt; const b = document.getElementById("ttb"); document.querySelectorAll(".toc [data-tt]").forEach(x => x.classList.toggle("on", x.dataset.tt === TT)); b.innerHTML = teamsBody(stageOf(b.dataset.k)); upTo(".cs"); }
  else if (d.ct) { CSN = d.ct; document.querySelectorAll("[data-ct]").forEach(b => b.classList.toggle("on", b === t)); document.getElementById("cb").innerHTML = cmpBody(D.by[app.dataset.a], D.by[app.dataset.b]); upTo(".cs"); }
  else if (d.t) { S.tab = d.t; document.querySelectorAll(".toc button").forEach(b => b.classList.toggle("on", b === t)); document.getElementById("tb").innerHTML = tabBody(m); tocMid(); upTo(".sheet"); }
  else if ("look" in d) { S.look = +d.look; S.kind = "scene"; seg(); scene(document.getElementById("stage"), m, "scene", S.look); scrollTo({top: 0, behavior: "smooth"}); }
  else if (d.kind) { if (S.kind === d.kind) return; S.kind = d.kind; if (!looks(m, S.kind)[S.look]) S.look = 0; seg(); scene(document.getElementById("stage"), m, S.kind, S.look); }
  else if (d.pick) pick(d.pick, d.a, d.b); else if (d.go) location.hash = d.go; else if ("x" in d && t.closest(".pick")) t.closest(".pick").remove(); });
const seg = () => document.querySelectorAll(".seg button").forEach(b => b.classList.toggle("on", b.dataset.kind === S.kind));
const topH = () => { const b = document.querySelector(".q-tb") || document.querySelector(".sb1"); return b ? b.offsetHeight : 0; };
const upTo = q => { const e = document.querySelector(q), y = e.getBoundingClientRect().top + scrollY - topH(); if (scrollY > y) scrollTo(0, y); };
document.addEventListener("input", e => { if (e.target.id === "q") { S.q = e.target.value; redraw(); } else if ("pq" in e.target.dataset) document.querySelectorAll(".pick [data-n]").forEach(b => { b.hidden = !match(D.by[b.dataset.n], e.target.value, ""); }); });
start(render);
