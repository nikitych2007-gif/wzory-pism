// Config: replace BUY_URL with your Ko-fi / Buy Me a Coffee / BLIK payment link.
const BUY_URL = "https://ko-fi.com/";
const PRICE = "19 zł";
// Valid unlock codes are stored as hashes; generate new ones with makeCode() in the console.
const CODE_HASHES = ["0cf3c856"];

const I18N = {
  ru: { sub: "Официальные письма на польском для жизни в Польше: заполните поля — получите готовый текст с переводом.",
    back: "← Все шаблоны", letterPl: "Письмо (PL)", copy: "Копировать", copied: "Скопировано ✓", print: "Печать / PDF",
    translation: "Перевод", tips: "Важно знать", free: "бесплатно", paid: "🔒 полный доступ",
    you: "Ваши данные", details: "Детали", name: "Имя и фамилия", address: "Адрес (улица, индекс, город)", city: "Город (где пишете)",
    payTitle: "Полный доступ ко всем шаблонам", payText: `Разовая оплата ${PRICE} — все 10 шаблонов навсегда, включая будущие.`,
    buy: `Купить за ${PRICE}`, haveCode: "Уже оплатили? Введите код из письма:", unlock: "Открыть", close: "Закрыть",
    badCode: "Неверный код", okCode: "Готово! Все шаблоны открыты.",
    disclaimer: "Шаблоны — образцы, а не юридическая консультация. В сложных делах обратитесь к юристу (во многих городах есть бесплатная помощь — nieodpłatna pomoc prawna)." },
  uk: { sub: "Офіційні листи польською для життя в Польщі: заповніть поля — отримайте готовий текст з перекладом.",
    back: "← Усі шаблони", letterPl: "Лист (PL)", copy: "Копіювати", copied: "Скопійовано ✓", print: "Друк / PDF",
    translation: "Переклад", tips: "Важливо знати", free: "безкоштовно", paid: "🔒 повний доступ",
    you: "Ваші дані", details: "Деталі", name: "Ім'я та прізвище", address: "Адреса (вулиця, індекс, місто)", city: "Місто (де пишете)",
    payTitle: "Повний доступ до всіх шаблонів", payText: `Разова оплата ${PRICE} — усі 10 шаблонів назавжди, включно з майбутніми.`,
    buy: `Купити за ${PRICE}`, haveCode: "Вже оплатили? Введіть код з листа:", unlock: "Відкрити", close: "Закрити",
    badCode: "Невірний код", okCode: "Готово! Усі шаблони відкрито.",
    disclaimer: "Шаблони — зразки, а не юридична консультація. У складних справах зверніться до юриста (у багатьох містах є безкоштовна допомога — nieodpłatna pomoc prawna)." },
};

const COMMON = ["name", "address", "city"];
const $ = s => document.querySelector(s);
let lang = localStorage.getItem("wp_lang") || "ru";
let cur = null;
const vals = JSON.parse(localStorage.getItem("wp_common") || "{}");

function hash(s) { let h = 0x811c9dc5; for (const c of s.trim().toUpperCase()) { h ^= c.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, "0"); }
window.makeCode = s => hash(s);
const unlocked = () => localStorage.getItem("wp_full") === "1";
const t = k => I18N[lang][k];

function applyLang() {
  document.documentElement.lang = lang === "uk" ? "uk" : "ru";
  document.querySelectorAll("[data-t]").forEach(el => el.textContent = t(el.dataset.t));
  document.querySelectorAll(".langs button").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
  $("#buyLink").href = BUY_URL;
  renderList();
  if (cur) openTpl(cur.id);
}

function renderList() {
  $("#list").innerHTML = "";
  for (const tp of TEMPLATES) {
    const open = tp.free || unlocked();
    const d = document.createElement("div");
    d.className = "tpl";
    d.innerHTML = `<span class="badge ${tp.free ? "" : "lock"}">${tp.free ? t("free") : (unlocked() ? "✓" : t("paid"))}</span>
      <div class="ic">${tp.icon}</div><h3></h3><p></p>`;
    d.querySelector("h3").textContent = tp.title[lang];
    d.querySelector("p").textContent = tp.desc[lang];
    d.onclick = () => open ? openTpl(tp.id) : showPay();
    $("#list").appendChild(d);
  }
}

function field(f, label) {
  const w = document.createElement("div");
  const l = document.createElement("label"); l.textContent = label; w.appendChild(l);
  let el;
  if (f.type === "select") { el = document.createElement("select"); for (const o of f.opts) el.add(new Option(o, o)); }
  else if (f.type === "textarea") el = document.createElement("textarea");
  else { el = document.createElement("input"); el.type = f.type === "date" ? "date" : "text"; }
  el.name = f.k;
  if (vals[f.k] !== undefined) el.value = vals[f.k]; else vals[f.k] = el.value;
  el.oninput = el.onchange = () => { vals[f.k] = el.value; if (COMMON.includes(f.k)) saveCommon(); render(); };
  w.appendChild(el);
  if (f.hint) { const h = document.createElement("div"); h.className = "hint"; h.textContent = f.hint[lang]; w.appendChild(h); }
  return w;
}
function saveCommon() { const c = {}; COMMON.forEach(k => c[k] = vals[k] || ""); localStorage.setItem("wp_common", JSON.stringify(c)); }

function openTpl(id) {
  cur = TEMPLATES.find(x => x.id === id);
  if (!cur.free && !unlocked()) return showPay();
  $("#list").hidden = true; $("#editor").hidden = false;
  $("#tTitle").textContent = `${cur.icon} ${cur.title[lang]}`;
  const form = $("#form"); form.innerHTML = "";
  const h1 = document.createElement("h4"); h1.textContent = t("you"); form.appendChild(h1);
  COMMON.forEach(k => form.appendChild(field({ k }, t(k))));
  const h2 = document.createElement("h4"); h2.textContent = t("details"); form.appendChild(h2);
  cur.fields.forEach(f => form.appendChild(field(f, f[lang])));
  $("#tips").innerHTML = "";
  cur.tips[lang].forEach(s => { const li = document.createElement("li"); li.textContent = s; $("#tips").appendChild(li); });
  render();
  scrollTo(0, 0);
}
function render() { if (!cur) return; $("#out").textContent = cur.pl(vals); $("#trans").textContent = cur.tr[lang](vals); }

function back() { cur = null; $("#editor").hidden = true; $("#list").hidden = false; }

async function copy() {
  const text = $("#out").textContent;
  try { await navigator.clipboard.writeText(text); }
  catch { const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); }
  $("#copy").textContent = t("copied"); setTimeout(() => $("#copy").textContent = t("copy"), 1500);
}

function showPay() { $("#codeMsg").textContent = ""; $("#pay").hidden = false; }
function tryUnlock() {
  if (CODE_HASHES.includes(hash($("#code").value))) {
    localStorage.setItem("wp_full", "1"); $("#codeMsg").textContent = t("okCode");
    setTimeout(() => { $("#pay").hidden = true; renderList(); }, 900);
  } else $("#codeMsg").textContent = t("badCode");
}

document.querySelectorAll(".langs button").forEach(b => b.onclick = () => { lang = b.dataset.lang; localStorage.setItem("wp_lang", lang); applyLang(); });
$(".back").onclick = back;
$("#copy").onclick = copy;
$("#print").onclick = () => print();
$("#unlock").onclick = tryUnlock;
$(".close").onclick = () => $("#pay").hidden = true;
$("#pay").onclick = e => { if (e.target.id === "pay") $("#pay").hidden = true; };
$("#form").onsubmit = e => e.preventDefault();
applyLang();
