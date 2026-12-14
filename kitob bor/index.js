"use strict";

/* ===== BOG'LANISH MA'LUMOTLARI — shu yerni to'ldiring ===== */
const CONTACT = {
  phone: "",      // masalan: "+998901234567"
  telegram: "",   // masalan: "kitob_olami" (@ belgisisiz)
  address: "",    // masalan: "Andijon shahri, Navoiy ko'chasi 12"
  hours: ""       // masalan: "Har kuni, 09:00 – 20:00"
};

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ===== Kontakt ma'lumotlarini joylash ===== */
(function fillContacts() {
  const p = $('[data-fill="phone"]'), t = $('[data-fill="telegram"]');
  if (CONTACT.phone) { p.textContent = CONTACT.phone; p.href = "tel:" + CONTACT.phone.replace(/\s/g, ""); }
  if (CONTACT.telegram) { t.textContent = "@" + CONTACT.telegram; t.href = "https://t.me/" + CONTACT.telegram; t.target = "_blank"; t.rel = "noopener"; }
  if (CONTACT.address) $('[data-fill="address"]').textContent = CONTACT.address;
  if (CONTACT.hours) $('[data-fill="hours"]').textContent = CONTACT.hours;
})();

/* ===== Qidiruv, filtr, saralash ===== */
const grid = $("#grid"), books = $$(".book"), q = $("#q"), sortEl = $("#sort");
const countEl = $("#count"), emptyEl = $("#empty");
const original = books.slice();
let activeCat = "all";

function apply() {
  const term = q.value.trim().toLowerCase();
  let shown = 0;
  books.forEach(b => {
    const okCat = activeCat === "all" || b.dataset.cat === activeCat;
    const okText = !term || b.dataset.title.includes(term) || b.dataset.author.includes(term);
    const show = okCat && okText;
    b.hidden = !show;
    if (show) shown++;
  });
  const mode = sortEl.value;
  const list = original.slice();
  if (mode === "asc") list.sort((a, b) => a.dataset.price - b.dataset.price);
  if (mode === "desc") list.sort((a, b) => b.dataset.price - a.dataset.price);
  if (mode === "az") list.sort((a, b) => a.dataset.title.localeCompare(b.dataset.title, "uz"));
  list.forEach(b => grid.appendChild(b));
  countEl.textContent = shown + " ta kitob";
  emptyEl.hidden = shown !== 0;
}
q.addEventListener("input", apply);
sortEl.addEventListener("change", apply);
$("#chips").addEventListener("click", e => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  activeCat = chip.dataset.cat;
  $$(".chip").forEach(c => c.classList.toggle("active", c === chip));
  apply();
});

/* ===== Navbar ===== */
$$("[data-link]").forEach(a => a.addEventListener("click", e => {
  const target = $(a.getAttribute("href"));
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView({ behavior: "smooth" });
}));
const sections = [$("#kitoblar"), $("#boglanish")];
const links = $$(".menu a");
function onScroll() {
  const y = window.scrollY + window.innerHeight * 0.4;
  let cur = "kitoblar";
  sections.forEach(s => { if (s.offsetTop <= y) cur = s.id; });
  links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + cur));
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ===== Buyurtma tugmasi: xabarni oldindan to'ldiradi ===== */
grid.addEventListener("click", e => {
  const btn = e.target.closest(".buy");
  if (!btn) return;
  $("#f-msg").value = "Assalomu alaykum! “" + btn.dataset.book + "” kitobini buyurtma qilmoqchiman.";
  $("#boglanish").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => $("#f-name").focus({ preventScroll: true }), 600);
});

/* ===== Forma ===== */
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#f-name").value.trim(), phone = $("#f-phone").value.trim(), msg = $("#f-msg").value.trim();
  const st = $("#status");
  st.className = "status";
  if (!name || !phone || !msg) { st.classList.add("err"); st.textContent = "Iltimos, barcha maydonlarni to‘ldiring."; return; }
  if (!CONTACT.telegram) { st.classList.add("err"); st.textContent = "Hozircha xabar yuborish ishlamayapti. Iltimos, telefon orqali bog‘laning."; return; }
  const text = "Ism: " + name + "\nTelefon: " + phone + "\n" + msg;
  window.open("https://t.me/" + CONTACT.telegram + "?text=" + encodeURIComponent(text), "_blank", "noopener");
  st.classList.add("ok");
  st.textContent = "Telegram ochildi. U yerda xabarni yuboring.";
});

$("#year").textContent = new Date().getFullYear();