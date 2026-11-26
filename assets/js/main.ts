import "../css/design-system.css";
import "../css/style.css";
import "../css/atlas.css";
import "../css/ulog.css";
import "../css/galeria.css";
// Identidade rev11: fonte display + camada de marca (independente; remover o import restaura o visual anterior).
import "@fontsource-variable/archivo/wdth.css";
import "../css/brand-rev11.css";
import "../css/brand-ui.css";
import "../css/vessel.css";
import "../css/legal.css";
import faviconPng from "../img/favicon.png";
import faviconIco from "../img/favicon.ico";
import appleTouchIcon from "../img/apple-touch-icon.png";
import { renderLandingPage } from "./components/landing";
import { renderFleetPage } from "./components/fleet-page";
import { renderSegmentPage } from "./components/segment-page";
import { renderSobrePage } from "./components/sobre-page";
import { renderUlogPage } from "./components/ulog-page";
import { initPhotoGallery } from "./components/photo-gallery";
import { initPhotoMarquees } from "./components/photo-marquee";
import { initAmbientVideos } from "./components/ambient-video";
import { renderVesselPage } from "./components/vessel-page";
import { safeInit } from "./utils/safe-widget";
import { mountCookieBanner } from "./components/cookie-banner";
import { initQuoteForms } from "./components/quote-form";
import { initMarqueeBands } from "./components/marquee-band";
import { mountMobileActionBar } from "./components/mobile-action-bar";

function installFavicons(): void {
  const head = document.head;
  const ensure = (attrs: Record<string, string>) => {
    const link = document.createElement("link");
    for (const [k, v] of Object.entries(attrs)) link.setAttribute(k, v);
    head.appendChild(link);
  };
  ensure({ rel: "icon", href: faviconPng, type: "image/png", sizes: "32x32" });
  ensure({ rel: "shortcut icon", href: faviconIco });
  ensure({ rel: "apple-touch-icon", href: appleTouchIcon, sizes: "180x180" });
}

function initNavigation(): void {
safeInit("navigation", () => {
  const header = document.querySelector<HTMLElement>(".atlas-header");
  const toggle = document.querySelector<HTMLButtonElement>(".atlas-menu");
  const nav = document.querySelector<HTMLElement>(".atlas-nav");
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

  window.addEventListener("scroll", () => {
    const current = window.scrollY;
    header.classList.toggle("is-condensed", current > 60);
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
  // Revelação única ao rolar (brand-ui.css). A classe só entra quando o observer existe: sem JS, tudo fica visível.
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-revealed");
      reveal.unobserve(entry.target);
    });
  }, { threshold: 0, rootMargin: "0px 0px -8% 0px" }); // threshold 0: seções mais altas que a tela também revelam.
  document.querySelectorAll("main > section").forEach((section) => reveal.observe(section));
  document.documentElement.classList.add("js-reveal");
});
}

async function boot(): Promise<void> {
  const app = document.getElementById("app");
  if (!app) return;
  installFavicons();
  const page = document.documentElement.dataset.page;

  // Governança (privacidade, cookies, termos, mapa do site): módulo carregado sob demanda.
  if (page === "privacy" || page === "cookies" || page === "terms" || page === "sitemap") {
    const { renderPage } = await import("./pages/page-templates");
    app.innerHTML = renderPage(page);
    initNavigation();
    initSmoothScroll();
    return;
  }
  if (page === "vessel") {
    app.innerHTML = renderVesselPage(document.documentElement.dataset.vesselSlug ?? "");
    initNavigation();
    return;
  }
  if (page === "fleet") {
    app.innerHTML = renderFleetPage();
    initNavigation();
    initSmoothScroll();
    initSectionObserver();
    return;
  }
  if (page === "operation" || page === "tourism") {
    app.innerHTML = renderSegmentPage(page);
    initNavigation();
    initSmoothScroll();
    initSectionObserver();
    return;
  }
  if (page === "sobre") {
    app.innerHTML = renderSobrePage();
    initNavigation();
    initSmoothScroll();
    initSectionObserver();
    return;
  }
  if (page === "ulog") {
    app.innerHTML = renderUlogPage();
    initNavigation();
    initSmoothScroll();
    initSectionObserver();
    safeInit("photo-gallery", initPhotoGallery);
    safeInit("photo-marquee", initPhotoMarquees);
    safeInit("ambient-video", initAmbientVideos);
    return;
  }

  app.innerHTML = renderLandingPage();
  initNavigation();
  initSmoothScroll();
  initSectionObserver();
}

/* Componentes globais pós-render: cada um é no-op quando ausente da página. */
function initGlobalWidgets(): void {
  mountCookieBanner();
  initQuoteForms();
  initMarqueeBands();
  // Página sem formulário próprio (home, frota, ULOG) leva à cotação de Operação.
  mountMobileActionBar({ quoteHref: document.getElementById("cotacao") ? "#cotacao" : "/operacao/#cotacao" });
}

void boot().then(initGlobalWidgets);
