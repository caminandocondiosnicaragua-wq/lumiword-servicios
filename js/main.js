const WHATSAPP_NUMBER = "50582445503";

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Filtros del catálogo
const tabs = document.querySelectorAll(".service-tab");
const serviceCards = document.querySelectorAll(".service-card");
tabs.forEach(tab => tab.addEventListener("click", () => {
  const filter = tab.dataset.filter;
  tabs.forEach(item => {
    const active = item === tab;
    item.classList.toggle("active", active);
    item.setAttribute("aria-selected", String(active));
  });
  serviceCards.forEach(card => {
    card.hidden = filter !== "todos" && card.dataset.category !== filter;
  });
}));

// Ventana de detalles de cada servicio
const modal = document.getElementById("serviceModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
document.querySelectorAll(".service-detail").forEach(button => button.addEventListener("click", () => {
  modalTitle.textContent = button.dataset.title;
  modalDescription.textContent = button.dataset.description;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}));
document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });
document.getElementById("modalQuote").addEventListener("click", closeModal);

// Formulario: prepara el mensaje y lo entrega al usuario para enviar por WhatsApp
document.getElementById("quoteForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = String(form.get("name") || "").trim();
  const contact = String(form.get("contact") || "").trim();
  const service = String(form.get("service") || "").trim();
  const details = String(form.get("details") || "").trim();
  const message = [
    "Hola, quiero solicitar una cotización en LumiWord Creaciones.",
    "",
    "Nombre: " + name,
    "Contacto: " + contact,
    "Servicio: " + service,
    "Detalles: " + (details || "Quisiera recibir orientación.")
  ].join("\n");
  document.getElementById("formFeedback").textContent = "Tu solicitud está preparada. Revisa el mensaje en WhatsApp y pulsa Enviar.";
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message), "_blank", "noopener");
});

// Asistente de orientación local. No almacena conversaciones ni simula atención humana.
const chatPanel = document.getElementById("chatPanel");
const chatLauncher = document.getElementById("assistantLauncher");
const chatMessages = document.getElementById("chatMessages");
function setChat(open) {
  chatPanel.classList.toggle("open", open);
  chatPanel.setAttribute("aria-hidden", String(!open));
  chatLauncher.setAttribute("aria-expanded", String(open));
}
chatLauncher.addEventListener("click", () => setChat(!chatPanel.classList.contains("open")));
document.getElementById("chatClose").addEventListener("click", () => setChat(false));

function addMessage(text, who) {
  const bubble = document.createElement("div");
  bubble.className = "chat-bubble " + who;
  bubble.textContent = text;
  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}
function assistantReply(message) {
  const text = message.toLowerCase();
  if (/local|foto|impresi|diploma|certificado|curr[ií]culum|carta/.test(text)) {
    return "En servicios locales ofrecemos impresión de fotografías (6×4, 5×7, 8×6 y carta), impresión de documentos, certificados, diplomas, currículums y cartas. Puedes pedir una cotización en el formulario de esta página.";
  }
  if (/digital|pdf|word|presentaci|video|imagen|libro|m[uú]sica|pel[ií]cula/.test(text)) {
    return "En creación digital trabajamos conversión de PDF a Word, presentaciones, imágenes, videos y localización de recursos digitales autorizados, según disponibilidad. Cuéntanos qué necesitas para valorar el trabajo.";
  }
  if (/web|p[aá]gina|sitio/.test(text)) {
    return "También ofrecemos diseño de páginas web y piezas digitales interactivas. Cada proyecto se cotiza según su estructura y las funciones necesarias.";
  }
  if (/precio|cotiza|costo|cu[aá]nto/.test(text)) {
    return "Los precios dependen del servicio, cantidad, materiales y complejidad. Completa el formulario de cotización para preparar tu solicitud.";
  }
  if (/persona|humano|contacto|whatsapp|hablar/.test(text)) {
    return "Para atención personal, puedes escribir directamente por WhatsApp. Abre este enlace: https://wa.me/" + WHATSAPP_NUMBER;
  }
  return "¡Gracias por escribirnos! Puedo orientarte sobre servicios locales, creación digital y diseño web. Si necesitas atención personal, puedes contactarnos por WhatsApp: https://wa.me/" + WHATSAPP_NUMBER;
}
function sendChatMessage(message) {
  const clean = message.trim();
  if (!clean) return;
  addMessage(clean, "user");
  window.setTimeout(() => addMessage(assistantReply(clean), "bot"), 250);
}
document.getElementById("chatForm").addEventListener("submit", event => {
  event.preventDefault();
  const input = document.getElementById("chatText");
  sendChatMessage(input.value);
  input.value = "";
});
chatMessages.querySelectorAll(".quick-replies button").forEach(button => {
  button.addEventListener("click", () => sendChatMessage(button.dataset.reply));
});

document.getElementById("year").textContent = new Date().getFullYear();
/* Carrusel automático: pausa al interactuar o cambiar de pestaña */
(() => {
  const slides = Array.from(document.querySelectorAll(".promo-slide"));
  const dots = Array.from(document.querySelectorAll("#promoDots button"));
  const progress = document.getElementById("promoProgress");
  const banner = document.getElementById("publicidad");
  if (!slides.length || !dots.length || !banner || !progress) return;
  let current = 0;
  let timer = null;
  let paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function stop() { window.clearInterval(timer); timer = null; progress.classList.remove("run"); }
  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.classList.toggle("is-active", i === current); slide.setAttribute("aria-hidden", String(i !== current)); });
    dots.forEach((dot, i) => { dot.classList.toggle("active", i === current); if (i === current) dot.setAttribute("aria-current", "true"); else dot.removeAttribute("aria-current"); });
    progress.classList.remove("run"); void progress.offsetWidth;
    if (!paused && !document.hidden) progress.classList.add("run");
  }
  function start() { stop(); if (paused || document.hidden) return; progress.classList.add("run"); timer = window.setInterval(() => show(current + 1), 7000); }
  function move(index) { show(index); start(); }
  document.getElementById("promoPrev").addEventListener("click", () => move(current - 1));
  document.getElementById("promoNext").addEventListener("click", () => move(current + 1));
  dots.forEach((dot, i) => dot.addEventListener("click", () => move(i)));
  banner.addEventListener("mouseenter", () => { paused = true; stop(); });
  banner.addEventListener("mouseleave", () => { paused = false; start(); });
  banner.addEventListener("focusin", () => { paused = true; stop(); });
  banner.addEventListener("focusout", event => { if (!banner.contains(event.relatedTarget)) { paused = false; start(); } });
  document.addEventListener("visibilitychange", start);
  show(0); start();
})();
