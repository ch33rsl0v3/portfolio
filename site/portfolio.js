/* Portfolio preview: shipped-games table (built on the MSA "six strings" table). */
(() => {
  const RU = document.documentElement.lang === "ru";
  const A = new URL("assets/", document.currentScript ? document.currentScript.src : location.href).href;
  const GAMES = [
    { name: "+1 Wings for Brainrots", ru: {"part": "Продюсер, концепт → live ops", "res": "пик 1.6M DAU", "desc": "Вёл продакшн от концепта до софт-лонча и live ops на перестроенной кодовой базе. Пик 1.6M DAU, 91M+ игроков (137M+ визитов), 16M+ Robux; D1 ~20% на пике."}, icon: A + "games/brainrots.png", meta: "VEL-Games · 2026", url: "https://www.roblox.com/games/84332574190497",
      part: "Producer, concept → live ops", res: "1.6M peak DAU",
      desc: "Led production from concept through soft launch and live ops on a rebuilt codebase. 1.6M peak DAU, 91M+ players (137M+ visits), 16M+ Robux; D1 ~20% at peak." },
    { name: "+1 Speed Wings Escape", ru: {"part": "От концепта до релиза, live-ops ивент", "res": "пик 1.08M DAU", "desc": "Вёл от концепта до релиза. Придуманный мной live-ops ивент поднял DAU на 20% и принёс самую кассовую неделю. Пик 1.08M DAU, 38M+ игроков (60M+ визитов), 15.7M Robux."}, icon: A + "games/speedwings.png", meta: "VEL-Games · 2026", url: "https://www.roblox.com/games/115394135656997",
      part: "Concept to launch, live-ops event", res: "1.08M peak DAU",
      desc: "Owned it from concept to launch. A live-ops event I designed lifted DAU +20% and drove the title's best-grossing week. 1.08M peak DAU, 38M+ players (60M+ visits), 15.7M Robux." },
    { name: "Logo for Soccer Cards", ru: {"part": "Ведущий продюсер, запуск под ЧМ", "res": "пик 1.2M DAU", "desc": "Квиз «угадай логотип» под чемпионат мира 2026: в день открытия турнира игра взлетела в рекомендациях главной. Пик 1.2M DAU, 23M+ игроков, 7M Robux за 55 дней, D1 ~20% на пике. Ивентовая игра, закрыта после финала."}, icon: "", ph: "⚽", meta: "Fazliddin Games · 2026", url: "",
      part: "Lead producer, World Cup timing", res: "1.2M peak DAU",
      desc: "A logo quiz timed to the 2026 World Cup: Home recommendations took off on the tournament's opening day. 1.2M peak DAU, 23M+ players, 7M Robux in 55 days, D1 ~20% at peak. An event title, closed after the final." },
    { name: "+1 Baddie Jumping", ru: {"part": "Автор концепта: луп, UI, экономика", "res": "пик 500K DAU", "desc": "Мой концепт, выпущен полностью: кор-луп, UI, события прогрессии, расширение мира, системы наград и сбалансированная экономика, затем live ops. Пик 500K DAU, 21M+ визитов, 12.2M Robux."}, icon: A + "games/baddie.png", meta: "VEL-Games · 2026", url: "https://www.roblox.com/games/70654235200182",
      part: "Concept owner: loop, UI, economy", res: "500K peak DAU",
      desc: "My concept, shipped end-to-end: core loop, UI, progression events, world expansion, reward systems and a balanced economy, then live ops. 500K peak DAU, 21M+ visits, 12.2M Robux." },
    { name: "Logo for Soccer Card 2", ru: {"part": "Сиквел по той же формуле", "res": "пик 123K DAU", "desc": "Сиквел по той же формуле: пик 123K DAU, 3.3M визитов, 325K Robux. До сих пор держится на рекомендациях главной."}, icon: A + "games/sc2.png", meta: "Fazliddin Games · 2026", url: "https://www.roblox.com/games/78544890108997",
      part: "Sequel on the same formula", res: "123K peak DAU",
      desc: "The sequel, built on the same formula: 123K peak DAU, 3.3M visits, 325K Robux. Still carried by Home recommendations." },
    { name: "Logo For Animals", ru: {"part": "Платный тест, потом реклама выкл. вовремя", "res": "DAU ×80 за 10 дней", "desc": "Платный тест, затем реклама выключена в нужный момент: главная подхватила и за 10 дней подняла DAU примерно в 80 раз, с ~1.2K до пика 97K; 1.6M визитов, 600K+ Robux."}, icon: A + "games/animals.png", meta: "Fazliddin Games · 2026", url: "https://www.roblox.com/games/117009372193021",
      part: "Paid test, then ads off on time", res: "DAU ×80 in 10 days",
      desc: "A paid test, then ads switched off at the right moment: Home took over and grew DAU about 80× in 10 days, from ~1.2K to a 97K peak; 1.6M visits, 600K+ Robux." },
    { name: "Drive it!", ru: {"part": "Онбординг, уровни, экран смерти", "res": "D1 +14%", "desc": "Перестроил онбординг и переработал дизайн уровней и экрана смерти: D1 +14%."}, icon: A + "games/driveit.png", meta: "VEL-Games · 2024", url: "https://www.roblox.com/games/100831517378953",
      part: "Onboarding, levels, death screen", res: "D1 +14%",
      desc: "Rebuilt the onboarding funnel and reworked the level and death-screen design: D1 retention +14%." },
  ];

  const table = document.querySelector(".games-table");
  const card = document.querySelector(".game-card");
  if (!table || !card) return;
  const g = k => card.querySelector(`[data-g="${k}"]`);

  if (RU) GAMES.forEach(g => Object.assign(g, g.ru));
  GAMES.forEach((it, i) => {
    const row = document.createElement("button");
    row.className = "gt-row"; row.setAttribute("role", "listitem");
    row.innerHTML = `<span class="n"><i>${String(i + 1).padStart(2, "0")}</i>${it.name}</span><span class="mono">${it.part}</span><span class="r">${it.res}</span>`;
    row.addEventListener("click", () => pick(i));
    row.addEventListener("mouseenter", () => pick(i));
    table.appendChild(row);
  });
  const rows = [...table.querySelectorAll(".gt-row")];
  function pick(i) {
    const it = GAMES[i];
    const img = g("icon");
    img.hidden = !it.icon; if (it.icon) { img.src = it.icon; img.alt = it.name; }
    g("ph").textContent = it.icon ? "" : (it.ph || "");
    g("meta").textContent = it.meta;
    g("name").textContent = it.name;
    g("desc").textContent = it.desc;
    const a = g("url");
    a.hidden = !it.url; if (it.url) a.href = it.url;
    rows.forEach((r, j) => r.classList.toggle("on", j === i));
  }
  pick(0);
})();
