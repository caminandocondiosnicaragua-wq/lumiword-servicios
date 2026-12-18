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
/* Carrusel publicitario: rotación automática continua */
(() => {
  const slides = [...document.querySelectorAll(".promo-slide")];
  const dots = [...document.querySelectorAll("#promoDots button")];
  const progress = document.getElementById("promoProgress");
  const banner = document.getElementById("publicidad");
  if (!slides.length || !dots.length || !banner || !progress) return;
  const duration = 6500;
  let current = 0;
  let timer;
  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === current;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });
    dots.forEach((dot, i) => {
      const active = i === current;
      dot.classList.toggle("active", active);
      if (active) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
    progress.classList.remove("run");
    void progress.offsetWidth;
    progress.classList.add("run");
  }
  function schedule() {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => { show(current + 1); schedule(); }, duration);
  }
  function move(index) { show(index); schedule(); }
  document.getElementById("promoPrev").addEventListener("click", () => move(current - 1));
  document.getElementById("promoNext").addEventListener("click", () => move(current + 1));
  dots.forEach((dot, i) => dot.addEventListener("click", () => move(i)));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) window.clearTimeout(timer);
    else schedule();
  });
  show(0);
  schedule();
})();


// Microinteracciones de las tarjetas: entrada al desplazarse y brillo que sigue el cursor.
(() => {
  const cards = [...document.querySelectorAll(".service-card")];
  if (!cards.length) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    cards.forEach((card, index) => {
      card.classList.add("reveal-ready");
      card.style.transitionDelay = (index % 3) * 75 + "ms";
      observer.observe(card);
    });
  } else {
    cards.forEach(card => card.classList.add("revealed"));
  }
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reduceMotion) {
    cards.forEach(card => {
      card.addEventListener("pointermove", event => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const rx = ((y / rect.height) - .5) * -3;
        const ry = ((x / rect.width) - .5) * 3;
        card.style.setProperty("--mx", x + "px");
        card.style.setProperty("--my", y + "px");
        card.style.transform = "translateY(-7px) perspective(900px) rotateX(" + rx + "deg) rotateY(" + ry + "deg)";
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
        card.style.setProperty("--mx", "50%");
        card.style.setProperty("--my", "50%");
      });
    });
  }
})();


/* Galería de tarjetas de presentación: filtros, vista ampliada y selección */
(() => {
  const grid = document.getElementById("templateGrid");
  if (!grid) return;
  const cards = [...grid.querySelectorAll(".template-card")];
  const filters = [...document.querySelectorAll(".template-filter")];
  const count = document.getElementById("templateCount");
  const modal = document.getElementById("templateModal");
  const modalTitle = document.getElementById("templateModalTitle");
  const modalArt = document.getElementById("templateModalArt");
  const modalCode = document.getElementById("templateModalCode");
  const choose = document.getElementById("templateModalChoose");
  let activeCode = "";
  const names = {
    "LWC-TAR-001":"Elegante","LWC-TAR-002":"Natural","LWC-TAR-003":"Tecnológico",
    "LWC-TAR-004":"Ministerial","LWC-TAR-005":"Creativo","LWC-TAR-006":"Minimalista"
  };
  function filter(style) {
    let visible = 0;
    cards.forEach(card => {
      const show = style === "all" || card.dataset.style === style;
      card.hidden = !show;
      if (show) visible++;
    });
    count.textContent = visible.toString().padStart(2,"0") + " diseños de muestra";
    filters.forEach(button => {
      const active = button.dataset.style === style;
      button.classList.toggle("active",active);
      button.setAttribute("aria-pressed",String(active));
    });
  }
  filters.forEach(button => button.addEventListener("click",() => filter(button.dataset.style)));
  function openPreview(code) {
    const card = cards.find(item => item.dataset.template === code);
    if (!card) return;
    activeCode = code;
    const preview = card.querySelector(".template-preview");
    modalTitle.textContent = "Estilo " + names[code];
    modalCode.textContent = "Código de plantilla: " + code + ". Muestra ilustrativa; los datos se sustituyen por los del cliente.";
    modalArt.className = "template-modal-art " + [...preview.classList].filter(c => c !== "template-preview").join(" ");
    modalArt.innerHTML = preview.innerHTML;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden","false");
  }
  function closePreview() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden","true");
  }
  function selectTemplate(code) {
    const service = document.getElementById("serviceSelect");
    const details = document.getElementById("projectDetails");
    if (service) service.value = "Tarjetas de presentación";
    if (details) details.value = "Plantilla seleccionada: " + code + " (" + names[code] + "). Deseo personalizarla con mis datos.";
    closePreview();
    document.getElementById("cotizar").scrollIntoView({behavior:"smooth"});
    window.setTimeout(() => document.getElementById("clientName")?.focus({preventScroll:true}),500);
  }
  grid.addEventListener("click",event => {
    const view = event.target.closest("[data-view]");
    const select = event.target.closest("[data-select]");
    if (view) openPreview(view.dataset.view);
    if (select) selectTemplate(select.dataset.select);
  });
  document.getElementById("templateModalClose").addEventListener("click",closePreview);
  modal.addEventListener("click",event => {if(event.target === modal) closePreview();});
  choose.addEventListener("click",() => selectTemplate(activeCode));
  document.addEventListener("keydown",event => {if(event.key === "Escape") closePreview();});
})();
