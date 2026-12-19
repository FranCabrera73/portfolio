"use strict";
const toggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("nav-main");
function closeMenu() {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.querySelector(".sr-only").textContent = "Abrir menú";
}
toggle.addEventListener("click", () => {
  const opening = !nav.classList.contains("open");
  nav.classList.toggle("open", opening);
  toggle.setAttribute("aria-expanded", String(opening));
  toggle.querySelector(".sr-only").textContent = opening ? "Cerrar menú" : "Abrir menú";
});
nav.addEventListener("click", event => { if (event.target.closest("a")) closeMenu(); });
document.addEventListener("keydown", event => { if (event.key === "Escape" && nav.classList.contains("open")) { closeMenu(); toggle.focus(); } });
window.matchMedia("(min-width: 761px)").addEventListener("change", closeMenu);
