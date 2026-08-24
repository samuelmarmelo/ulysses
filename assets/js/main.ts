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

  if ("IntersectionObserver" in window) {
    const visibleApprovedSections = new Set<Element>();
    const desktopViewport = matchMedia("(min-width: 901px)");
    const syncApprovedHeader = (): void => {
      const hidden = desktopViewport.matches && visibleApprovedSections.size > 0;
      header.classList.toggle("is-over-approved", hidden);
      header.inert = hidden;
      header.toggleAttribute("inert", hidden);
      if (hidden) header.setAttribute("aria-hidden", "true");
      else header.removeAttribute("aria-hidden");
    };
    const approvedObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleApprovedSections.add(entry.target);
        else visibleApprovedSections.delete(entry.target);
      });
      syncApprovedHeader();
    }, { threshold: 0.42 });
    document.querySelectorAll(".approved-section:not(.hero)").forEach((section) => approvedObserver.observe(section));
    desktopViewport.addEventListener("change", syncApprovedHeader);
  }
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

async function boot(): Promise<void> {
  const app = document.getElementById("app");
  if (!app) return;
  const page = document.documentElement.dataset.page;

  if (page === "privacy" || page === "cookies" || page === "terms") {
    const { renderPage } = await import("./pages/page-templates");
    app.innerHTML = renderPage(page);
    const year = document.getElementById("ano-atual");
    if (year) year.textContent = String(new Date().getFullYear());
    return;
  }

  app.innerHTML = renderLandingPage();
  initNavigation();
  initSectionObserver();
}

void boot();
