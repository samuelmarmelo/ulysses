import { BRAND_CONFIG } from "../config/site-config";

/* ══════════════════════════════════════════════════════════
   COMPONENTE NAVBAR – Safe Widget, reutilizável
   Uso: importar initNavbarComponent() em qualquer página.
   HTML injetado no elemento com id="site-navbar".
   A variante round é opt-in via BRAND_CONFIG.logoShape.
════════════════════════════════════════════════════════════ */

const logoShape = BRAND_CONFIG.logoShape;

function getNavbarHTML(): string {
  const logoClass = logoShape === "round" ? " navbar__logo-img--round" : "";
  return `<header class="navbar" data-logo-shape="${logoShape}" role="banner">
  <div class="navbar__inner">
    <a href="/" class="navbar__logo" aria-label="Ir para a página inicial">
      <img
        src="${BRAND_CONFIG.logoPath}"
        alt="${BRAND_CONFIG.logoAlt}"
        width="40"
        height="40"
        loading="eager"
        class="navbar__logo-img${logoClass}"
      />
      <span class="navbar__logo-text" hidden>${BRAND_CONFIG.logoFallbackText}</span>
    </a>

    <div class="navbar__links" id="navbar-links">
      <a href="/#servicos">Serviços</a>
      <a href="/#sobre">Sobre</a>
      <a href="/#depoimentos">Depoimentos</a>
      <a href="/#planos">Planos</a>
      <a href="/#contato">Contato</a>
    </div>

    <a href="/#contato" class="btn btn--primary navbar__cta">Fale Conosco</a>

    <button
      class="navbar__menu-toggle"
      id="navbar-toggle"
      type="button"
      aria-label="Abrir menu"
      aria-controls="navbar-drawer"
      aria-expanded="false"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="1.5em" height="1.5em" aria-hidden="true">
        <path d="M4 6h16M4 12h16M4 18h16"/>
      </svg>
    </button>
  </div>
</header>
<div class="navbar__overlay" id="navbar-overlay" aria-hidden="true"></div>
<aside class="navbar__drawer" id="navbar-drawer" aria-label="Menu mobile" aria-hidden="true">
  <div class="navbar__drawer-head">
    <a href="/" class="navbar__drawer-logo" aria-label="Ir para a página inicial">
      <img src="${BRAND_CONFIG.logoPath}" alt="${BRAND_CONFIG.logoAlt}" width="44" height="44" />
    </a>
    <button class="navbar__drawer-close" id="navbar-close" type="button" aria-label="Fechar menu">
      <span aria-hidden="true">×</span>
    </button>
  </div>
  <nav class="navbar__drawer-links" aria-label="Navegação mobile">
    <a href="/">Início</a>
    <a href="/#servicos">Serviços</a>
    <a href="/#sobre">Sobre</a>
    <a href="/#depoimentos">Depoimentos</a>
    <a href="/#planos">Planos</a>
    <a href="/#contato">Contato</a>
  </nav>
  <a href="/#contato" class="btn btn--primary navbar__drawer-cta">Fale Conosco</a>
</aside>`;
}

function normalizePath(pathname: string): string {
  const withoutHtml = pathname.replace(/\.html$/, "");
  if (withoutHtml.length > 1) return withoutHtml.replace(/\/$/, "");
  return "/";
}

function isCurrentLink(href: string, pathname: string): boolean {
  if (!href.startsWith("/")) return false;
  const [path, hash] = href.split("#", 2);
  const currentPath = normalizePath(pathname);
  const targetPath = normalizePath(path || "/");
  if (hash) return currentPath === targetPath && window.location.hash === `#${hash}`;
  return currentPath === targetPath;
}

function applyActiveLinks(): void {
  const pathname = window.location.pathname;
  document.querySelectorAll<HTMLAnchorElement>(".navbar__links a, .navbar__drawer-links a").forEach((link) => {
    const href = link.getAttribute("href") ?? "/";
    const active = isCurrentLink(href, pathname);
    link.classList.toggle("is-active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

export function initNavbarComponent(containerId = "site-navbar"): void {
  try {
    const placeholder = document.getElementById(containerId);
    if (!placeholder) return;

    placeholder.insertAdjacentHTML("afterend", getNavbarHTML());
    placeholder.remove();

    const toggle = document.getElementById("navbar-toggle");
    const closeButton = document.getElementById("navbar-close");
    const drawer = document.getElementById("navbar-drawer");
    const overlay = document.getElementById("navbar-overlay");
    if (!toggle || !closeButton || !drawer || !overlay) return;

    let lastFocused: HTMLElement | null = null;
    const setOpen = (isOpen: boolean): void => {
      drawer.classList.toggle("is-open", isOpen);
      overlay.classList.toggle("is-open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
      drawer.setAttribute("aria-hidden", String(!isOpen));
      overlay.setAttribute("aria-hidden", String(!isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
      if (isOpen) {
        lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        closeButton.focus();
      } else {
        lastFocused?.focus();
        lastFocused = null;
      }
    };

    toggle.addEventListener("click", () => setOpen(true));
    closeButton.addEventListener("click", () => setOpen(false));
    overlay.addEventListener("click", () => setOpen(false));
    drawer.querySelectorAll<HTMLAnchorElement>("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setOpen(false);
    });

    const logo = document.querySelector<HTMLImageElement>(".navbar__logo-img");
    const fallback = document.querySelector<HTMLElement>(".navbar__logo-text");
    logo?.addEventListener("error", () => {
      logo.hidden = true;
      if (fallback) fallback.hidden = false;
    }, { once: true });

    applyActiveLinks();
    window.addEventListener("hashchange", applyActiveLinks);
  } catch {
    /* Safe Widget: ausência ou falha do navbar não quebra a página. */
  }
}
