// Número do Marlon com DDI e DDD, só dígitos. Ex.: "5521999999999"
const WHATSAPP_NUMERO = "";
const WHATSAPP_MENSAGEM = "Oi, Marlon! Vim pelo seu site e quero começar minha mudança. Meu objetivo é: ";

const waUrl = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(WHATSAPP_MENSAGEM)}`;
document.querySelectorAll("[data-wa]").forEach((link) => {
  link.href = waUrl;
  link.target = "_blank";
  link.rel = "noopener";
});

// Fotos que ainda não existem: remove a <img> e mostra o espaço reservado
document.querySelectorAll(".photo img").forEach((img) => {
  const remover = () => img.remove();
  if (img.complete && img.naturalWidth === 0) remover();
  else img.addEventListener("error", remover);
});

// Menu hambúrguer
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}

burger.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("is-open")) {
    setMenu(false);
    burger.focus();
  }
});
matchMedia("(min-width: 961px)").addEventListener("change", () => setMenu(false));

// Carrossel de resultados
const carousel = document.getElementById("carousel");
const track = carousel.querySelector(".carousel__track");
const slides = [...track.querySelectorAll(".slide")];
const dotsBox = carousel.querySelector(".carousel__dots");
const [prev, next] = carousel.querySelectorAll(".carousel__btn");

const atual = () => Math.round(track.scrollLeft / track.clientWidth);
const irPara = (i) => track.scrollTo({ left: i * track.clientWidth });

const dots = slides.map((_, i) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.setAttribute("aria-label", `Ir para o resultado ${i + 1}`);
  dot.addEventListener("click", () => irPara(i));
  dotsBox.append(dot);
  return dot;
});

function atualizar() {
  const i = atual();
  dots.forEach((d, n) => d.setAttribute("aria-current", n === i));
  prev.disabled = i === 0;
  next.disabled = i === slides.length - 1;
}

[prev, next].forEach((btn) =>
  btn.addEventListener("click", () => irPara(atual() + Number(btn.dataset.dir)))
);
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) track.style.scrollBehavior = "smooth";
track.addEventListener("scroll", atualizar, { passive: true });
atualizar();
