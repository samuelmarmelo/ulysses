import "../css/design-system.css";
import "../css/style.css";
import { renderLandingPage } from "./components/landing";
import { safeInit } from "./utils/safe-widget";

function initNavigation(): void {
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
}

function initSmoothScroll(): void {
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
}

function initSectionObserver(): void {
safeInit("section-observer", () => {
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle("is-visible", entry.isIntersecting));
  }, { threshold: 0.12 });
  document.querySelectorAll("main > section").forEach((section) => observer.observe(section));
});
}

async function initHeroFleetSlider(): Promise<void> {
  const container = document.getElementById("hero-fleet-slider");
  if (!container) return;

  try {
    const { mountHeroFleetSlider } = await import("./components/HeroFleetSlider");
    mountHeroFleetSlider(container);
  } catch {
    container.dataset.enhancement = "fallback";
  }
}

async function boot(): Promise<void> {
  const app = document.getElementById("app");
  if (!app) return;
  const page = document.documentElement.dataset.page;

  if (page === "privacy" || page === "cookies" || page === "terms") {
    const { renderPage } = await import("./pages/page-templates");
    app.innerHTML = renderPage(page);
    const year = document.getElementById("ano-atual");
    if (year) year.textContent = String(new Date().getFullYear());
    initSmoothScroll();
    return;
  }

  app.innerHTML = renderLandingPage();
  void initHeroFleetSlider();
  initNavigation();
  initSmoothScroll();
  initSectionObserver();
}

void boot();
