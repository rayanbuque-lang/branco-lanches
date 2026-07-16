/* ==========================================================
   BRANCO LANCHES — Interações da landing page
   ========================================================== */

// ---------- Header com blur ao rolar ----------
const header = document.getElementById("header");

function onScroll() {
  header.classList.toggle("is-scrolled", window.scrollY > 40);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ---------- Menu mobile ----------
const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");

navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  document.body.style.overflow = open ? "hidden" : "";
});

// Fecha o menu ao clicar em um link
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  });
});

// ---------- Slideshow de fotos (Nossa História) ----------
document.querySelectorAll(".historia__slideshow").forEach((slideshow) => {
  const imgs = slideshow.querySelectorAll("img");
  if (imgs.length < 2) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const interval = Number(slideshow.dataset.interval) || 3000;
  let current = 0;

  setInterval(() => {
    imgs[current].classList.remove("is-active");
    current = (current + 1) % imgs.length;
    imgs[current].classList.add("is-active");
  }, interval);
});

// ---------- Scroll reveal (respeita reduced motion) ----------
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealEls = document.querySelectorAll(".reveal");

if (prefersReduced || !("IntersectionObserver" in window)) {
  revealEls.forEach((el) => el.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => observer.observe(el));
}
