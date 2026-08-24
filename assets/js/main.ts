import "../css/design-system.css";
import "../css/style.css";
import { renderLandingPage } from "./components/landing";
import { safeInit } from "./utils/safe-widget";

const app = document.getElementById("app");
if (app) app.innerHTML = renderLandingPage();

safeInit("navigation", () => {
  const header = document.querySelector<HTMLElement>(".navbar");
  const toggle = document.querySelector<HTMLButtonElement>(".navbar__toggle");
  const nav = document.querySelector<HTMLElement>(".navbar__nav");
  if (!header || !toggle || !nav) return;

  const closeMenu = (): void => {
    header.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };
  toggle.addEventListener("click", () => {
    const open = header.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });

  let lastScroll = 0;
  window.addEventListener("scroll", () => {
    const current = window.scrollY;
    header.classList.toggle("is-condensed", current > 60);
    header.classList.toggle("is-hidden", current > lastScroll && current > 320 && !header.classList.contains("is-open"));
    lastScroll = current;
  }, { passive: true });
});

safeInit("smooth-scroll", () => {
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const target = document.querySelector(anchor.hash);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
  });
});

safeInit("section-observer", () => {
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle("is-visible", entry.isIntersecting));
  }, { threshold: 0.12 });
  document.querySelectorAll("main > section").forEach((section) => observer.observe(section));
});
