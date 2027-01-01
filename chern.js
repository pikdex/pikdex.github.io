"use strict";
{ const G = [
  ["Готово, ждёт выкладки", "Уже работает здесь, в черновике. Скажешь «переноси», и всё это будет на сайте.", "#7ff0b0", [
    ["Подарочные коды", "41 код, два новогодних. Нажал, и код скопирован.", "codes"],
    ["Игроки", "128 сильнейших с местами из игры, поиск, у каждого своя страница и ссылка с ником.", "igroki"],
    ["Гильдии", "20 сильнейших: сила, уровень, бойцы из первых 128.", "gildii"],
    ["Вход в клан по коду", "Только gotei1333 целиком в поиске. На остальное подсказок нет.", ""],
    ["Страницы нашего клана", "Все 50 бойцов с командами.", "igroki/GOTEI_13"],
    ["Гости и поломки", "По твоей личной ссылке видно, кто заходил, что нажимал, где подвисло и что сломалось.", ""],
    ["Новогодний вход", "Гирлянда, конфетти, короткое приветствие. После 14 января уйдёт сам.", ""],
    ["Зимний логотип", "Снег на буквах, ёлочный шар, гирлянда под шапкой, ёлка внизу. Нажми на логотип, прилетит снежок.", ""],
    ["Быстрая загрузка", "При входе сайт качает 2,2 МБ вместо 8,4. Остальное догружается потом.", ""],
    ["Полезные ссылки", "Чат в Телеграме по темам, группа ВК, сайт пополнения. Вверху «Вопросов».", "ans"],
    ["Донат: бонусы", "Бонус за первую покупку, проценты за каждую, отдельный VIP сайта, 4 шага.", "donate"],
    ["Раздел клана GOTEI_13", "Вход, состав, симулятор боя, рейтинг, турнир, взносы. Открывается только своим.", ""],
    ["Карточка игрока", "Картинка для чата: сила, место, главные покемоны. Внутри раздела клана.", ""],
    ["Фон за покемоном", "На телефоне за Зацианом, Замазентой и Калирексом теперь их места.", "mons"],
    ["Звук справа сверху", "Одна кнопка на странице каждого покемона, во время заставки тоже.", "mon/zekrom"],
    ["Анимации от пальца", "Нажал на полосу: сундук открывается, диск крутится, предметы летят.", "go/gear"],
    ["Звук на главной", "Своя тихая музыка, зимой с бубенцами. Полосы раскрываются со звоном. Включается кнопкой справа сверху.", ""],
    ["Пасхалки кланов", "Впиши в поиск ATLANTIS, Триада, RAGE или другой клан из топ-20: страница в его цветах и «скоро, с 3 января».", ""],
    ["Честный симулятор", "Кнопка «Что учитывается» по каждой ступени, соперники только настоящие игроки, маленькая пометка о тесте.", ""],
    ["Кнопка «Назад» в клане", "Закрывает бой, окно или профиль, а не выкидывает из раздела.", ""],
    ["Чистый экран покемона", "Внизу имена соседних покемонов вместо «Листай в сторону». Облики над цифрами, голову ничего не закрывает. Палец листает ровно на одного.", "mon/reshiram"]]],
  ["Утвердили, ещё делаю", "Сюда пока не дошло. Выйдет обновлениями после выкладки.", "#ffc22e", [
    ["Скрины сильных игроков", "Робот снимает «Бой на вершине», потом арену. Дальше распознать звёзды, плиты, значки, теры."],
    ["Настоящий рейтинг", "2 января: сильные игроки сервера с никами, пересчёт по реальным вещам."],
    ["Команды в страницах игроков", "Состав, что усилить, бой с моей командой."],
    ["Симулятор без вкладки", "Считает сам, пока включён твой компьютер."],
    ["Проверка живыми PK", "Как можно больше боёв и честный процент точности."],
    ["Миры кланов", "Свой вход каждому клану, те же бои в их стиле. Каждый открываем только после твоего «да», первый ATLANTIS."],
    ["Иконки навыков", "Мега Дианси, Замазента, Зациан, Калирекс."],
    ["«Улучшить мою команду»", "Считает медленно, ускорить."]]],
  ["Ждёт твоего решения", "Скажи «да» или «нет» по номеру.", "#8fc7ff", [
    ["«Кого поставить против него»", "Выбираешь соперника, сайт подбирает твой лучший состав."],
    ["Турнир недели", "Каждую неделю новая сетка клана и победитель."],
    ["Свой адрес сайта", "Нужен, если у ребят с мобильным интернетом или VPN не откроется pages.dev. Платный, цену скажу до покупки."],
    ["Мир для NoWay", "Невозможная комната и Гиратина. Ты ещё не сказал, нравится ли."]]]];
  const css = document.createElement("style"); css.textContent = `.chnb{position:fixed;z-index:60;right:14px;bottom:calc(78px + env(safe-area-inset-bottom));min-height:46px;padding:0 18px;border:0;border-radius:23px;background:#ffc22e;color:#141b2b;font:700 15px/1 inherit;font-family:inherit;box-shadow:0 8px 24px #0009;cursor:pointer}@media(min-width:1024px){.chnb{display:none!important}}
.chp{position:fixed;inset:0;z-index:9500;background:#10162a;color:#fff;overflow:auto;overscroll-behavior:contain;padding:20px 18px 60px;font-size:16px;line-height:1.45}.chp>div{max-width:760px;margin:auto}.chp h2{font:800 clamp(25px,7vw,38px)/1.12 Unbounded,sans-serif;margin:0 56px 10px 0;color:#fff}.chp h3{font:800 clamp(19px,5.2vw,25px)/1.2 Unbounded,sans-serif;margin:34px 0 6px;color:var(--k)}.chp p{margin:0;color:#c6cfe6}.chp ol{list-style:none;margin:12px 0 0;padding:0}.chp li{display:grid;grid-template-columns:38px 1fr;gap:2px 8px;padding:13px 0;border-top:1px solid #ffffff1c}.chp li>i{font:800 18px/1.3 Unbounded,sans-serif;color:var(--k);grid-row:span 3}.chp li b{font-size:17px}.chp li a{grid-column:2;justify-self:start;display:flex;align-items:center;min-height:44px;color:#ffc22e;font-weight:700;text-decoration:underline;text-underline-offset:4px}.chx{position:fixed;right:14px;top:14px;width:46px;height:46px;border-radius:50%;border:0;background:#2a3553;color:#fff;cursor:pointer;display:grid;place-items:center}.chx svg{width:22px;height:22px;stroke:currentColor;stroke-width:2.6;stroke-linecap:round}`; document.head.append(css);
  let n = 0; const tot = G.map(g => g[3].length);
  const html = `<div><h2>Черновик: что нового</h2><p>Готово ${tot[0]}, делаю ${tot[1]}, ждёт решения ${tot[2]}.</p>${G.map(([t, s, k, L]) => `<section style="--k:${k}"><h3>${t}: ${L.length}</h3><p>${s}</p><ol>${L.map(([a, b, h]) => `<li><i>${++n}</i><b>${a}</b><p>${b}</p>${h ? `<a href="#/${h}">Посмотреть</a>` : ""}</li>`).join("")}</ol></section>`).join("")}</div><button class="chx" aria-label="Закрыть"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg></button>`;
  let P = null, y = 0; const off = () => { if (!P) return; y = P.scrollTop; P.remove(); P = null; document.documentElement.style.overflow = ""; }, on = () => { P = document.createElement("div"); P.className = "chp"; P.setAttribute("role", "dialog"); P.setAttribute("aria-label", "Что нового в черновике"); P.innerHTML = html; document.body.append(P); P.scrollTop = y; document.documentElement.style.overflow = "hidden"; P.onclick = e => { if (e.target.closest("a,.chx")) off(); }; P.querySelector(".chx").focus({preventScroll: true}); };
  addEventListener("keydown", e => { if (e.key === "Escape") off(); });
  const b = document.createElement("button"); b.className = "chnb"; b.type = "button"; b.textContent = "Что нового"; b.onclick = on; document.body.append(b);
  const sh = () => { b.hidden = !/^#?\/?$/.test(location.hash); b.style.display = b.hidden ? "none" : ""; }; addEventListener("hashchange", sh); sh(); if (/novoe/.test(location.search)) on(); }
