/* Логика сайта. Тексты меняются в файлах content.ru.js, content.en.js и content.kk.js, а не здесь. */

const $ = (selector) => document.querySelector(selector);
const app = $("#app");
const dialog = $("#dialog");

// Подписи кнопок
const UI = {
  ru: {
    lang: "Язык", theme: "Тема", dark: "Тёмная", light: "Светлая",
    resume: "Скачать резюме", did: "Что делал", project: "Проект", skills: "Навыки",
    skillsHint: "нажмите — подсвечу, где применял", noImage: "Место для скриншота",
    now: "— изучаю сейчас", showAll: "Показать все", hide: "Свернуть",
    copy: "Скопировать почту", copied: "Почта скопирована", open: "Открыть проект", close: "Закрыть",
    demo: "Посмотреть сайт", newTab: "В новой вкладке",
    noLink: "Ссылка пока не добавлена", noMatch: "Этого навыка пока нет в tags работ и проектов",
    prev: "Назад", next: "Вперёд",
    notes: ["До", "Ре", "Ми", "Фа", "Соль", "Ля", "Си"],
  },
  en: {
    lang: "Language", theme: "Theme", dark: "Dark", light: "Light",
    resume: "Download CV", did: "What I did", project: "Project", skills: "Skills",
    skillsHint: "click to see where I used it", noImage: "Screenshot goes here",
    now: "— studying now", showAll: "Show all", hide: "Show less",
    copy: "Copy email", copied: "Email copied", open: "Open project", close: "Close",
    demo: "View the site", newTab: "In a new tab",
    noLink: "No link added yet", noMatch: "No job or project has this tag yet",
    prev: "Previous", next: "Next",
    notes: ["C", "D", "E", "F", "G", "A", "B"],
  },
  kk: {
    lang: "Тіл", theme: "Тақырып", dark: "Қараңғы", light: "Жарық",
    resume: "Түйіндемені жүктеу", did: "Не істедім", project: "Жоба", skills: "Дағдылар",
    skillsHint: "басыңыз — қайда қолданғанымды көрсетемін", noImage: "Скриншот орны",
    now: "— қазір оқып жүрмін", showAll: "Барлығын көрсету", hide: "Жию",
    copy: "Поштаны көшіру", copied: "Пошта көшірілді", open: "Жобаны ашу", close: "Жабу",
    demo: "Сайтты көру", newTab: "Жаңа бетте",
    noLink: "Сілтеме әлі қосылмаған", noMatch: "Бұл дағды жұмыстар мен жобаларда әзірге жоқ",
    prev: "Артқа", next: "Алға",
    notes: ["До", "Ре", "Ми", "Фа", "Соль", "Ля", "Си"],
  },
};

// Языки сайта. Если файл с текстами не подключён в index.html, кнопки этого языка не будет
const LANGS = [["ru", "RU", window.SITE_RU], ["kk", "KZ", window.SITE_KK], ["en", "EN", window.SITE_EN]]
  .filter(([, , texts]) => texts);

// Настройки посетителя (в некоторых браузерах хранилище может быть недоступно)
const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* не страшно */ } },
};

let lang = LANGS.some(([code]) => code === store.get("lang")) ? store.get("lang") : "ru";
let theme = store.get("theme") === "light" ? "light" : "dark";
let site, ui;

// Защита: спецсимволы в текстах не ломают страницу
const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const list = (value) => value || [];
const color = (name) => (name ? `c-${esc(name)}` : "");

// ---------- Кусочки страницы ----------
const chips = (items, cls = "") => list(items).map((i) => `<span class="chip ${cls}">${esc(i)}</span>`).join("");

function linkButton(title, url, cls = "", attrs = 'target="_blank" rel="noopener noreferrer"') {
  if (!url) return "";
  if (url === "#") return `<button class="btn ${cls}" data-action="no-link">${esc(title)}</button>`;
  return `<a class="btn ${cls}" href="${esc(url)}" ${attrs}>${esc(title)}</a>`;
}
const links = () => list(site.links).map((l) => linkButton(l.title, l.url)).join("");

const shot = (p) => p.image
  ? `<div class="shot"><img src="${esc(p.image)}" alt="${esc(p.title)}"></div>`
  : `<div class="shot empty">${ui.noImage}</div>`;

// Фото, которые листаются стрелками или пальцем. На карточке нажатие на фото открывает окно проекта
function slider(p, cardIndex) {
  const images = list(p.images);
  const open = cardIndex === undefined ? "" : `data-action="project" data-value="${cardIndex}"`;
  return `<div class="slider">
    <div class="slides" ${open}>${images.map((src, n) =>
      `<img src="${esc(src)}" alt="${esc(p.title)}, ${n + 1} / ${images.length}">`).join("")}</div>
    ${images.length > 1 ? `
      <button class="slide-btn prev" data-action="slide" data-value="-1" aria-label="${ui.prev}">←</button>
      <button class="slide-btn next" data-action="slide" data-value="1" aria-label="${ui.next}">→</button>
      <span class="slide-count">1 / ${images.length}</span>` : ""}
  </div>`;
}

// Кнопка живого просмотра: показывает сайт из папки, указанной в demo
const demoButton = (p, i) => p.demo
  ? `<button class="btn primary" data-action="demo" data-value="${i}">${ui.demo}</button>` : "";

const tagData = (item) => `data-tags="${esc(JSON.stringify(list(item.tags)))}"`;

const toggle = (value, current, title, action) =>
  `<button data-action="${action}" data-value="${value}" aria-pressed="${value === current}">${title}</button>`;

function header() {
  return `<header class="bar">
    <span class="logo">${esc(site.initials)}<b>.</b></span>
    <div class="bar-right">
      ${LANGS.length > 1 ? `<div class="pill" role="group" aria-label="${ui.lang}">
        ${LANGS.map(([code, title]) => toggle(code, lang, title, "lang")).join("")}</div>` : ""}
      <div class="pill" role="group" aria-label="${ui.theme}">
        ${toggle("dark", theme, ui.dark, "theme")}${toggle("light", theme, ui.light, "theme")}</div>
    </div>
  </header>`;
}

function hero() {
  // Короткий список повторяется, чтобы бегущая строка не прерывалась
  let items = list(site.ticker);
  while (items.length && items.length < 12) items = items.concat(items);
  const track = items.concat(items).map((s) => `<span>${esc(s)}</span>`).join("");
  return `<section class="card hero s3 r2 c-peach">
    <span class="label">${esc(site.role)}</span>
    <div class="hero-text">
      <h1>${esc(site.name)}</h1>
      <p class="lead">${esc(site.about)}</p>
      ${track && `<div class="ticker" aria-hidden="true"><div>${track}</div></div>`}
    </div>
    <div class="btns">${linkButton(ui.resume, site.resume, "primary", "download")}${links()}</div>
  </section>`;
}

const statusCard = (s) => `<section class="card">
  <div class="status"><span class="dot"></span>${esc(s.title)}</div>
  <p class="muted">${esc(s.text)}</p>
  <dl class="langs">${list(s.languages).map((l) =>
    `<div><dt>${esc(l.name)}</dt><dd>${esc(l.level)}</dd></div>`).join("")}</dl>
</section>`;

const numberCard = (n) => `<section class="card c-sun">
  <span class="label">${esc(n.label)}</span>
  <div class="big">${esc(n.value)}<small>${esc(n.unit)}</small></div>
  <p class="muted">${esc(n.text)}</p>
</section>`;

// Если у работы есть pages, должности листаются стрелками внутри карточки
function jobCard(job, i) {
  const pages = job.pages || [job];
  const tags = pages.flatMap((p) => list(p.tags));
  return `<section class="card s2 ${color(job.color)}" ${tagData({ tags })}>
    <div class="row"><span class="label">${esc(job.label)}</span><span class="date">${esc(job.date)}</span></div>
    <h2>${esc(job.title)}</h2>
    ${pages.map((p, n) => `<div class="job-page" ${n ? "hidden" : ""}>
      <p class="muted">${esc(p.text)}</p>
      <button class="more" data-action="drop" aria-expanded="false" aria-controls="job${i}-${n}">${ui.did}</button>
      <div class="drop" id="job${i}-${n}"><div>
        <ul>${list(p.details).map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
        <div class="chips">${chips(p.tags)}</div>
      </div></div>
    </div>`).join("")}
    ${pages.length > 1 ? `<div class="pager">
      <button class="chip" data-action="job-page" data-value="-1" aria-label="${ui.prev}">←</button>
      <span>1 / ${pages.length}</span>
      <button class="chip" data-action="job-page" data-value="1" aria-label="${ui.next}">→</button>
    </div>` : ""}
  </section>`;
}

const projectCard = (p, i) => `<section class="card project ${i === 0 ? "s2 r2" : ""} ${color(p.color)}" ${tagData(p)}>
  <div class="row">
    <div><span class="label">${ui.project}</span>
      <h2><button class="open-project" data-action="project" data-value="${i}">${esc(p.title)}</button></h2></div>
    <span class="arrow" aria-hidden="true">→</span>
  </div>
  <p class="muted">${esc(p.text)}</p>
  ${list(p.images).length ? slider(p, i) : i === 0 ? shot(p) : ""}
  <div class="chips bottom">${chips(p.tags)}</div>
  ${p.demo ? `<div class="btns">${demoButton(p, i)}</div>` : ""}
</section>`;

const skillsCard = () => `<section class="card s2">
  <div class="row"><span class="label">${ui.skills}</span><span class="hint">${ui.skillsHint}</span></div>
  <div class="chips">${list(site.skills).map((s) =>
    `<button class="chip" data-action="skill" data-value="${esc(s)}" aria-pressed="false">${esc(s)}</button>`).join("")}</div>
</section>`;

function educationCard(e) {
  const total = list(e.now).length + list(e.courses).length + list(e.hidden).length;
  const title = `${ui.showAll} · ${total}`;
  return `<section class="card s2 c-sun" ${tagData(e)}>
    <div class="row"><span class="label">${esc(e.label)}</span><span class="date">${esc(e.date)}</span></div>
    ${list(e.now).length ? `<p class="hint"><span class="now-dot"></span>${ui.now}</p>` : ""}
    <div class="chips">${chips(e.now, "now")}${chips(e.courses)}</div>
    ${list(e.hidden).length ? `<div class="drop" id="courses"><div><div class="chips">${chips(e.hidden)}</div></div></div>
    <button class="more" data-action="drop" data-closed="${title}" data-opened="${ui.hide}"
      aria-expanded="false" aria-controls="courses">${title}</button>` : ""}
  </section>`;
}

const extraCard = (x) => `<section class="card c-green" ${tagData(x)}>
  <span class="label">${esc(x.label)}</span><h2>${esc(x.title)}</h2>
  ${[].concat(x.text).map((t) => `<p class="muted">${esc(t)}</p>`).join("")}
</section>`;

const WHITE = [0, 2, 4, 5, 7, 9, 11];
const BLACK = [[1, 9.8], [3, 24.1], [6, 52.6], [8, 66.9], [10, 81.2]]; // нота и отступ слева в %

const hobbyCard = (h) => `<section class="card">
  <span class="label">${esc(h.label)}</span><h2>${esc(h.title)}</h2><p class="hint">${esc(h.text)}</p>
  ${h.piano ? `<div class="keys">
    ${WHITE.map((n, i) => `<button class="key-w" data-note="${n}">${ui.notes[i]}</button>`).join("")}
    ${BLACK.map(([n, left]) => `<button class="key-b" data-note="${n}" style="left:${left}%"
      aria-label="${ui.notes[WHITE.indexOf(n - 1)]}♯"></button>`).join("")}
  </div>` : ""}
</section>`;

const contactCard = (c) => `<section class="card s4 contact c-peach">
  <div><span class="label">${esc(c.label)}</span><h2>${esc(c.title)}</h2></div>
  <div class="btns">${site.email ? `<button class="btn primary" data-action="copy">${ui.copy}</button>` : ""}${links()}</div>
</section>`;

// ---------- Сборка страницы ----------
function render() {
  ui = UI[lang];
  site = { ...window.SITE_RU, ...LANGS.find(([code]) => code === lang)[2] };
  document.documentElement.lang = lang;
  document.documentElement.dataset.theme = theme;
  document.title = site.name || "";

  // Раздел, удалённый из файла с текстами, просто не показывается
  app.innerHTML = header() + `<main class="grid">${[
    hero(),
    site.status && statusCard(site.status),
    site.number && numberCard(site.number),
    ...list(site.jobs).map(jobCard),
    ...list(site.projects).map(projectCard),
    list(site.skills).length && skillsCard(),
    site.education && educationCard(site.education),
    site.extra && extraCard(site.extra),
    site.hobby && hobbyCard(site.hobby),
    site.contact && contactCard(site.contact),
  ].filter(Boolean).join("")}</main>`;

  document.querySelectorAll(".card").forEach((card, i) => {
    card.style.animationDelay = `${Math.min(i * 0.06, 0.5)}s`;
  });
}

// ---------- Действия ----------
let toastTimer;
function toast(text) {
  const el = $("#toast");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2500);
}

const actions = {
  lang(button) {
    lang = button.dataset.value;
    store.set("lang", lang);
    render();
    $(`[data-action="lang"][data-value="${lang}"]`).focus();
  },

  theme(button) {
    theme = button.dataset.value;
    store.set("theme", theme);
    document.documentElement.dataset.theme = theme;
    document.querySelectorAll('[data-action="theme"]').forEach((b) =>
      b.setAttribute("aria-pressed", b.dataset.value === theme));
    drawBackground();
  },

  drop(button) {
    const open = $(`#${button.getAttribute("aria-controls")}`).classList.toggle("open");
    button.setAttribute("aria-expanded", open);
    if (button.dataset.closed) button.textContent = open ? button.dataset.opened : button.dataset.closed;
  },

  skill(button) {
    const turnOn = button.getAttribute("aria-pressed") !== "true";
    document.querySelectorAll('[data-action="skill"]').forEach((b) =>
      b.setAttribute("aria-pressed", turnOn && b === button));
    const cards = [...document.querySelectorAll("[data-tags]")];
    const matches = cards.filter((c) => JSON.parse(c.dataset.tags).includes(button.dataset.value));
    const active = turnOn && matches.length > 0;
    cards.forEach((c) => {
      c.classList.toggle("hit", active && matches.includes(c));
      c.classList.toggle("dim", active && !matches.includes(c));
    });
    if (turnOn && !matches.length) toast(ui.noMatch);
  },

  project(button) {
    const i = button.dataset.value;
    const p = site.projects[i];
    dialog.innerHTML = `
      <div class="row"><h2 id="dialog-title">${esc(p.title)}</h2>
        <button class="close" data-action="close" aria-label="${ui.close}">✕</button></div>
      ${list(p.images).length ? slider(p) : p.image ? shot(p) : ""}
      <p>${esc(p.more || p.text)}</p>
      ${list(p.details).length ? `<ul>${p.details.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>` : ""}
      <div class="chips">${chips(p.tags)}</div>
      <div class="btns">${demoButton(p, i)}${linkButton(ui.open, p.url, "primary")}</div>`;
    dialog.showModal();
  },

  demo(button) {
    const p = site.projects[button.dataset.value];
    dialog.classList.add("wide");
    dialog.innerHTML = `
      <div class="row"><h2 id="dialog-title">${esc(p.title)}</h2>
        <div class="btns">${linkButton(ui.newTab, p.demo)}
          <button class="close" data-action="close" aria-label="${ui.close}">✕</button></div></div>
      <iframe src="${esc(p.demo)}" title="${esc(p.title)}"></iframe>`;
    if (!dialog.open) dialog.showModal();
  },

  close() { dialog.close(); },

  "job-page"(button) {
    const card = button.closest(".card");
    const pages = [...card.querySelectorAll(".job-page")];
    const current = pages.findIndex((p) => !p.hidden);
    const next = (current + Number(button.dataset.value) + pages.length) % pages.length;
    pages.forEach((p, n) => { p.hidden = n !== next; });
    card.querySelector(".pager span").textContent = `${next + 1} / ${pages.length}`;
  },

  slide(button) {
    const slides = button.closest(".slider").querySelector(".slides");
    const count = slides.children.length;
    const current = Math.round(slides.scrollLeft / slides.clientWidth);
    const next = (current + Number(button.dataset.value) + count) % count;
    slides.scrollTo({ left: next * slides.clientWidth, behavior: calm ? "auto" : "smooth" });
  },

  "no-link"() {
    dialog.close();
    toast(ui.noLink);
  },

  async copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      toast(ui.copied);
    } catch {
      toast(site.email); // копирование запрещено - просто показываем адрес
    }
  },
};

document.addEventListener("click", (event) => {
  if (event.target === dialog) return dialog.close(); // клик мимо окна
  const button = event.target.closest("[data-action]");
  if (button) return actions[button.dataset.action](button);
  const key = event.target.closest("[data-note]");
  if (key) play(key);
});

// После закрытия окно очищается, чтобы сайт внутри не работал в фоне
dialog.addEventListener("close", () => {
  if (dialog.open) return; // окно уже открыли снова
  dialog.classList.remove("wide");
  dialog.innerHTML = "";
});

// Номер фото меняется и от стрелок, и от листания пальцем
document.addEventListener("scroll", (event) => {
  const slides = event.target;
  if (!slides.classList?.contains("slides")) return;
  const counter = slides.parentElement.querySelector(".slide-count");
  if (counter) {
    counter.textContent = `${Math.round(slides.scrollLeft / slides.clientWidth) + 1} / ${slides.children.length}`;
  }
}, true);

// ---------- Пианино ----------
let audio;
function play(key) {
  audio ||= new AudioContext();
  audio.resume();
  const sound = audio.createOscillator();
  const volume = audio.createGain();
  const now = audio.currentTime;
  sound.type = "triangle";
  sound.frequency.value = 261.63 * 2 ** (key.dataset.note / 12); // от «до» первой октавы
  volume.gain.setValueAtTime(0.25, now);
  volume.gain.exponentialRampToValueAtTime(0.001, now + 1);
  sound.connect(volume).connect(audio.destination);
  sound.start();
  sound.stop(now + 1);
  key.classList.add("on");
  setTimeout(() => key.classList.remove("on"), 180);
}

const KEYS = { KeyA: 0, KeyW: 1, KeyS: 2, KeyE: 3, KeyD: 4, KeyF: 5, KeyT: 6, KeyG: 7, KeyY: 8, KeyH: 9, KeyU: 10, KeyJ: 11 };
document.addEventListener("keydown", (event) => {
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey || dialog.open) return;
  const key = event.code in KEYS && $(`[data-note="${KEYS[event.code]}"]`);
  if (key) play(key);
});

// ---------- Фон: точки и линии ----------
const canvas = $("#bg");
const ctx = canvas.getContext("2d");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const REACH = 180; // на каком расстоянии точки замечают курсор
let points = [];
let mouse = null;

addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse") return; // на телефоне курсора нет
  mouse = { x: event.clientX, y: event.clientY };
  const card = event.target.closest?.(".card");
  if (card) {
    const box = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${mouse.x - box.left}px`);
    card.style.setProperty("--my", `${mouse.y - box.top}px`);
  }
  if (calm) drawBackground();
});
document.documentElement.addEventListener("pointerleave", () => {
  mouse = null;
  if (calm) drawBackground();
});

function resizeBackground() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  const count = Math.min(110, Math.round((innerWidth * innerHeight) / 13000));
  points = Array.from({ length: count }, () => ({
    x: Math.random() * innerWidth, y: Math.random() * innerHeight,
    dx: (Math.random() - 0.5) * 0.25, dy: (Math.random() - 0.5) * 0.25,
  }));
  drawBackground();
}

function drawBackground() {
  const styles = getComputedStyle(document.documentElement);
  const rgb = styles.getPropertyValue("--dots");
  const active = styles.getPropertyValue("--dots-active");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  points.forEach((a, i) => {
    const toMouse = mouse ? Math.hypot(a.x - mouse.x, a.y - mouse.y) : Infinity;
    const near = toMouse < REACH;
    if (near) {
      ctx.strokeStyle = `rgba(${active}, ${0.55 * (1 - toMouse / REACH)})`;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(mouse.x, mouse.y);
      ctx.stroke();
    }
    ctx.fillStyle = near ? `rgba(${active}, .85)` : `rgba(${rgb}, .35)`;
    ctx.beginPath();
    ctx.arc(a.x, a.y, 2, 0, Math.PI * 2);
    ctx.fill();
    for (const b of points.slice(i + 1)) {
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (distance > 130) continue;
      ctx.strokeStyle = `rgba(${rgb}, ${0.16 * (1 - distance / 130)})`;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
  });
}

function animateBackground() {
  for (const p of points) {
    p.x += p.dx;
    p.y += p.dy;
    if (mouse) {
      // Точки рядом с курсором тянутся к нему, но не слипаются
      const x = mouse.x - p.x;
      const y = mouse.y - p.y;
      const distance = Math.hypot(x, y);
      if (distance < REACH && distance > 40) {
        p.x += (x / distance) * 0.35;
        p.y += (y / distance) * 0.35;
      }
    }
    // Ушла за край - появляется с другой стороны
    if (p.x < -20) p.x = canvas.width + 20;
    else if (p.x > canvas.width + 20) p.x = -20;
    if (p.y < -20) p.y = canvas.height + 20;
    else if (p.y > canvas.height + 20) p.y = -20;
  }
  drawBackground();
  requestAnimationFrame(animateBackground);
}

// ---------- Запуск ----------
if (window.SITE_RU) {
  render();
} else {
  app.innerHTML = `<div class="card error"><h2>Ошибка в файле content.ru.js</h2>
    <p>Скорее всего, пропущена запятая или кавычка. Откройте файл в VS Code: место ошибки будет подчёркнуто красным.</p></div>`;
}
addEventListener("resize", resizeBackground);
resizeBackground();
if (!calm) animateBackground();
