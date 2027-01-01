"use strict";
const SEC = {
  home: ["Главная", []],
  mons: ["Покемоны", [["mons", "Все"], ["compare", "Кого выбрать"], ["stories", "Истории"]]],
  teams: ["Команды", [["teams", "По этапам"], ["squad", "Мой отряд"], ["start", "Новичку"]]],
  gear: ["Прокачка", [["gear", "Снаряжение"], ["stars", "Звёзды"], ["nature", "Натура"], ["effort", "Усердие"], ["gene", "Модификация"], ["mega", "Мега"]]],
  loot: ["Где взять", [["events", "Универмаг"], ["catch", "Ловля"], ["swap", "Красные нити"], ["cave", "Пещера"], ["donate", "Донат"]]]};
const secOf = k => Object.keys(SEC).find(s => s === k || SEC[s][1].some(x => x[0] === k || (x[2] || []).includes(k))) || "home";
const secBar = (k, id) => { const L = SEC[secOf(k)][1]; return L.length ? `<nav class="sb1" aria-label="${SEC[secOf(k)][0]}">${L.map(([h, t, al]) => `<a href="#/${h}${id && ["nature", "effort", "gene"].includes(h) ? "/" + id : ""}"${h === k || (al || []).includes(k) ? ' class="on" aria-current="page"' : ""}>${t}</a>`).join("")}</nav>` : ""; };
const HEADS = {
  stories: ["Истории", "Сюжеты и разговоры прямо из игры", "arena_14.jpg", "snorlax", "50% 62%"],
  start: ["Новичку", "Девять советов по порядку. Цифры из игры и наших боёв", "arena_0.jpg", "pikachu", "50% 55%"],
  gear: ["Снаряжение", "Что надеть, чем усилить и сколько это стоит", "arena_6.jpg", "alakazam", "50% 48%"],
  stars: ["Звёзды", "Весь путь: от первых жёлтых до Абсолютного Солнца", "arena_11.jpg", "solgaleo", "50% 55%"],
  nature: ["Натура", "Характер усиливает одно и ослабляет другое", "arena_3.jpg", "gardevoir", "50% 62%"],
  effort: ["Усердие", "Очки, которые ты сам раздаёшь способностям", "arena_15.jpg", "lucario", "50% 66%"],
  gene: ["Модификация", "28 шагов: растут характеристики и открываются навыки", "dueldisk_2.jpg", "mewtwoy", "50% 36%"],
  mega: ["Мега и формы", "Другой вид, другие типы и больше силы", "arena_7.jpg", "charizardx", "50% 52%"],
  events: ["Универмаг", "Что брать в каждом магазине и где собрать копию покемона", "arena_1.jpg", "dragonite", "50% 48%"],
  catch: ["Ловля", "Кто выпадает, сколько стоит и когда сработает гарантия", "cave/bg6.jpg", "mew", "50% 45%"],
  swap: ["Красные нити", "Покемон становится другим, а звёзды, модификация и натура остаются", "arena_12.jpg", "deoxys", "50% 45%"],
  donate: ["Донат", "Что продают в игре, сколько стоит и что внутри", "arena_9.jpg", "persian", "50% 66%"]};
const phead = (k, p) => { const [t, d, a, f, at] = HEADS[k], lv = f && lvOk(f); return `<header class="ph${t.length > 9 ? " lng" : ""}${lv ? ` alv ${FW[f] ? "alw" : "alc"}` : ""}" data-ph="${k}" style="--art:url(img/${a});--at:${at}"><i class="pha"></i>${lv ? `<div class="phl" data-lv="${f}" aria-hidden="true"><img class="lhp" src="img/p/${f}.webp" alt=""></div>` : ""}<div class="pht"><h1>${t}</h1><p>${p || d}</p></div>${lv ? "" : f ? `<img src="img/o/${f}.webp" alt="">` : k === "paradox" ? `<img class="flush" src="img/draw_1720801.png" alt="">` : ""}</header>`; };
