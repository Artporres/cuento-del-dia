/* ============================================================
   Irati — cuento del día
   ============================================================ */
(() => {
"use strict";

const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- estado guardado ---------- */
const KEY = "cuento-del-dia.v1";
const DEFAULTS = { read:{}, favs:[], days:[], picks:{}, settings:{ theme:"auto", size:"m" } };
let S;
try { S = Object.assign({}, DEFAULTS, JSON.parse(localStorage.getItem(KEY) || "{}")); }
catch { S = structuredClone(DEFAULTS); }
S.settings = Object.assign({}, DEFAULTS.settings, S.settings);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };

/* ---------- fechas ---------- */
const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const dayNumber = (d = new Date()) =>
  Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
const prettyDate = (d = new Date()) =>
  d.toLocaleDateString("es-ES", { weekday:"long", day:"numeric", month:"long" });

/* ---------- elección del cuento del día ----------
   Se baraja la colección entera con una semilla que depende del "ciclo".
   Dentro de un ciclo no se repite ningún cuento, y cada ciclo el orden
   cambia. Mismo día = mismo cuento en cualquier dispositivo. */
function mulberry32(a){
  return function(){
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function orderForCycle(cycle, n){
  const rnd = mulberry32((cycle * 2654435761 + 12345) >>> 0);
  const a = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function storyOfDay(date = new Date()){
  const n = STORIES.length;
  const day = dayNumber(date);
  const order = orderForCycle(Math.floor(day / n), n);
  const base = order[((day % n) + n) % n];
  const offset = S.picks[dayKey(date)] || 0;
  return STORIES[order[(order.indexOf(base) + offset) % n]];
}

/* ---------- utilidades ---------- */
const words   = s => s.text.join(" ").split(/\s+/).length;
const minutes = s => Math.max(2, Math.round(words(s) / 110));
const isFav   = id => S.favs.includes(id);
const isRead  = id => !!S.read[id];

/* Pinta una lámina: la ilustración del cuento si la tiene, y si no
   el tinte de color con su emoji. Así se pueden ir añadiendo imágenes
   de una en una sin que falte nada por el camino. */
function paintPlate(el, s, { lazy = false, thumb = false } = {}){
  el.style.setProperty("--h", s.hue);
  el.innerHTML = "";
  const emoji = () => el.insertAdjacentHTML("beforeend", `<span class="plate__emoji">${s.emoji}</span>`);
  if (!s.image) { emoji(); return; }

  // En la biblioteca cada ficha se ve a ~150 px: se usa la miniatura.
  // Si falta, se prueba con la ilustración entera, y si tampoco, el emoji.
  const fuentes = thumb ? [`img/thumb/${s.id}.jpg`, s.image] : [s.image];
  const img = document.createElement("img");
  img.alt = "";
  if (lazy) img.loading = "lazy";
  img.decoding = "async";
  let i = 0;
  img.addEventListener("error", () => {
    if (++i < fuentes.length) { img.src = fuentes[i]; return; }
    img.remove(); emoji();
  });
  img.src = fuentes[0];
  el.appendChild(img);
}

/* ---------- ajustes ---------- */
function applyTheme(){
  const t = S.settings.theme;
  const dark = t === "dark" || (t === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  $('meta[name="theme-color"]').setAttribute("content", dark ? "#141311" : "#FEF8F3");
  $("#set-dark").checked = dark;
}
function applySize(){
  document.documentElement.dataset.size = S.settings.size;
  $$("#set-size button").forEach(b => b.classList.toggle("is-on", b.dataset.size === S.settings.size));
}

/* ---------- navegación ---------- */
const views = { home:$("#view-home"), library:$("#view-library"), reader:$("#view-reader") };
let current = "home";
function show(name, push = true){
  Object.entries(views).forEach(([k, el]) => { el.hidden = (k !== name); });
  current = name;
  window.scrollTo(0, 0);
  if (push) history.pushState({ view:name }, "");
}
window.addEventListener("popstate", e => {
  const v = (e.state && e.state.view) || "home";
  Object.entries(views).forEach(([k, el]) => { el.hidden = (k !== v); });
  current = v;
});
$$("[data-back]").forEach(b => b.addEventListener("click", () => history.back()));

/* ---------- avisos ---------- */
let toastT;
function toast(msg){
  const t = $("#toast");
  t.textContent = msg; t.hidden = false;
  clearTimeout(toastT);
  toastT = setTimeout(() => { t.hidden = true; }, 2400);
}

/* ---------- inicio ---------- */
let today = null;
function renderHome(){
  today = storyOfDay();
  $("#today-date").textContent  = prettyDate();
  $("#today-title").textContent = today.title;
  $("#today-time").textContent  = `${minutes(today)} min de lectura`;
  $("#today-tags").textContent  = today.tags.join(" · ");
  paintPlate($("#today-plate"), today);
  $("#btn-read").textContent = isRead(today.id) ? "Volver a leerlo" : "Leer el cuento";
  $("#owl-note").textContent = S.picks[dayKey()]
    ? "Este cuento lo has elegido tú."
    : "La coruja eligió este cuento para Irati.";
  renderStreak();
}
function renderStreak(){
  const el = $("#streak");
  const total = STORIES.length;
  const days = [...new Set(S.days)].sort();
  const leidos = Object.keys(S.read).length;
  if (!days.length){
    el.innerHTML = `<span>Aún no hay ninguna lectura guardada. Esta puede ser la primera.</span>`;
    return;
  }
  let n = 0, d = new Date();
  if (!days.includes(dayKey(d))) d.setDate(d.getDate() - 1);
  while (days.includes(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
  el.innerHTML = n > 1
    ? `<span><b>${n} noches</b> seguidas · <b>${leidos}</b> de ${total} cuentos leídos</span>`
    : `<span><b>${leidos}</b> de ${total} cuentos leídos</span>`;
}

/* ---------- biblioteca ---------- */
let filter = "todos";
const EMPTY = {
  favoritos: "Aún no hay cuentos guardados. Marca con una estrella los que más le gusten a Irati.",
  leidos:    "Todavía no habéis terminado ningún cuento. Empezad por el de esta noche.",
  nuevos:    "Habéis leído todos los cuentos. La coruja está muy orgullosa.",
  todos:     "Aquí no hay nada todavía."
};
function renderLibrary(){
  const grid = $("#library-grid");
  const list = STORIES.filter(s =>
      filter === "favoritos" ? isFav(s.id)
    : filter === "leidos"    ? isRead(s.id)
    : filter === "nuevos"    ? !isRead(s.id)
    : true);
  grid.innerHTML = "";
  list.forEach(s => {
    const b = document.createElement("button");
    b.className = "tile";
    b.innerHTML =
      `<div class="plate"></div>
       <div class="tile__badges">
         ${today && s.id === today.id ? '<span class="badge badge--today">Hoy</span>' : ""}
         ${isFav(s.id) ? '<span class="badge badge--fav" aria-label="Favorito">★</span>' : ""}
         ${isRead(s.id) ? '<span class="badge badge--read" aria-label="Leído">✓</span>' : ""}
       </div>
       <div class="tile__name">${s.title}</div>`;
    paintPlate(b.querySelector(".plate"), s, { lazy:true, thumb:true });
    b.addEventListener("click", () => openStory(s));
    grid.appendChild(b);
  });
  const empty = $("#library-empty");
  empty.textContent = EMPTY[filter];
  empty.hidden = list.length > 0;
  $("#lib-counter").textContent = `${list.length} cuentos`;
}
$$(".chip").forEach(c => c.addEventListener("click", () => {
  $$(".chip").forEach(x => x.classList.remove("is-on"));
  c.classList.add("is-on");
  filter = c.dataset.filter;
  renderLibrary();
}));

/* ---------- lector ---------- */
let currentStory = null;
function openStory(s){
  currentStory = s;
  $("#reader-title").textContent = s.title;
  $("#reader-meta").textContent  = `${minutes(s)} min de lectura · ${s.tags.join(" · ")}`;
  paintPlate($("#reader-plate"), s);
  $("#reader-text").innerHTML = s.text.map(p => `<p>${p}</p>`).join("");
  paintFav();
  $("#progress-bar").style.width = "0%";
  show("reader");
}
function paintFav(){
  const on = currentStory && isFav(currentStory.id);
  $("#btn-fav").classList.toggle("is-on", on);
  $("#btn-fav").querySelector(".star").classList.toggle("is-on", on);
  $("#btn-fav").setAttribute("aria-label", on ? "Quitar de favoritos" : "Guardar en favoritos");
  $("#btn-fav2").textContent = on ? "Guardado en favoritos" : "Guardar en favoritos";
}
function markRead(){
  if (!currentStory) return;
  const k = dayKey();
  S.read[currentStory.id] = k;
  if (!S.days.includes(k)) S.days.push(k);
  save();
}
addEventListener("scroll", () => {
  if (current !== "reader") return;
  const h = document.documentElement;
  const max = h.scrollHeight - h.clientHeight;
  const pct = max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0;
  $("#progress-bar").style.width = pct + "%";
  if (pct > 92) markRead();
}, { passive:true });

function toggleFav(){
  if (!currentStory) return;
  const id = currentStory.id;
  if (isFav(id)) { S.favs = S.favs.filter(x => x !== id); toast("Quitado de favoritos"); }
  else           { S.favs.push(id); toast("Guardado en favoritos"); }
  save(); paintFav();
}

/* ---------- eventos ---------- */
$("#btn-read").addEventListener("click", () => openStory(today));
$("#today-card").addEventListener("click", () => openStory(today));
$("#today-card").addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openStory(today); }
});
$("#btn-library").addEventListener("click", () => { renderLibrary(); show("library"); });
$("#btn-fav").addEventListener("click", toggleFav);
$("#btn-fav2").addEventListener("click", toggleFav);
$("#btn-textsize").addEventListener("click", () => {
  const sizes = ["s","m","l","xl"];
  S.settings.size = sizes[(sizes.indexOf(S.settings.size) + 1) % sizes.length];
  save(); applySize();
  toast("Texto " + { s:"pequeño", m:"normal", l:"grande", xl:"muy grande" }[S.settings.size]);
});
$("#btn-done").addEventListener("click", () => {
  markRead(); renderHome();
  toast("Buenas noches");
  history.back();
});

/* ajustes */
const sheet = $("#sheet");
const closeSheet = () => { sheet.hidden = true; };
$("#btn-settings").addEventListener("click", () => { sheet.hidden = false; });
$("#btn-close-sheet").addEventListener("click", closeSheet);
sheet.addEventListener("click", e => { if (e.target === sheet) closeSheet(); });
$("#set-dark").addEventListener("change", e => {
  S.settings.theme = e.target.checked ? "dark" : "light"; save(); applyTheme();
});
$$("#set-size button").forEach(b => b.addEventListener("click", () => {
  S.settings.size = b.dataset.size; save(); applySize();
}));
$("#btn-reroll").addEventListener("click", () => {
  const k = dayKey();
  S.picks[k] = (S.picks[k] || 0) + 1;
  save(); renderHome(); closeSheet();
  toast("Esta noche: " + today.title);
});
let resetArmed = false, resetT;
$("#btn-reset").addEventListener("click", e => {
  const b = e.currentTarget;
  if (!resetArmed) {
    resetArmed = true;
    b.textContent = "Pulsa otra vez para borrarlo todo";
    clearTimeout(resetT);
    resetT = setTimeout(() => { resetArmed = false; b.textContent = "Borrar leídos y favoritos"; }, 4000);
    return;
  }
  clearTimeout(resetT); resetArmed = false;
  b.textContent = "Borrar leídos y favoritos";
  S.read = {}; S.favs = []; S.days = []; S.picks = {};
  save(); renderHome(); renderLibrary(); closeSheet(); toast("Historial borrado");
});

/* cambio de día con la app abierta */
let openedOn = dayKey();
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && dayKey() !== openedOn) {
    openedOn = dayKey();
    renderHome();
    if (current !== "home") toast("La coruja ya ha elegido cuento nuevo");
  }
});
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
  if (S.settings.theme === "auto") applyTheme();
});

/* ---------- arranque ---------- */
applyTheme(); applySize(); renderHome();
history.replaceState({ view:"home" }, "");
if ("serviceWorker" in navigator) {
  addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
})();
