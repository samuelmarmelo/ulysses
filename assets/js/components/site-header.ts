/* Atlas Náutico – Cabeçalho global: navegação contextual por página com estado ativo e contato direto. */
import { escapeHtml } from "../utils/safe-widget";
import { BRAND_CONFIG, CONTACT_CONFIG } from "../config/site-config";

type NavLink = {
  href: string;
  label: string;
  match?: "exact" | "prefix" | "anchor";
};

type PageContext = "home" | "operation" | "tourism" | "fleet" | "vessel" | "sobre" | "ulog" | "legal";

const HOME_LINKS: NavLink[] = [
  { href: "/operacao/#diferenciais", label: "Diferenciais", match: "anchor" },
  { href: "/operacao/", label: "Operação", match: "prefix" },
  { href: "/ulog-apoio-terrestre/", label: "ULOG", match: "prefix" },
  { href: "/turismo/", label: "Turismo", match: "prefix" },
  { href: "/frota/", label: "Frota", match: "prefix" },
  { href: "/sobre/", label: "Sobre", match: "prefix" },
  { href: "#rodape", label: "Contato", match: "anchor" },
];

const OPERATION_LINKS: NavLink[] = [
  { href: "/operacao/#diferenciais", label: "Diferenciais", match: "anchor" },
  { href: "/operacao/#atuacao", label: "Atuação", match: "anchor" },
  { href: "/operacao/#frota", label: "Frota", match: "anchor" },
  { href: "/operacao/#estrutura", label: "Estrutura", match: "anchor" },
  { href: "/operacao/#contato", label: "Contato", match: "anchor" },
];

const TOURISM_LINKS: NavLink[] = [
  { href: "/turismo/#roteiros", label: "Destinos", match: "anchor" },
  { href: "/turismo/#frota", label: "Embarcações", match: "anchor" },
  { href: "/turismo/#historia", label: "História", match: "anchor" },
  { href: "/turismo/#contato", label: "Contato", match: "anchor" },
];

const FLEET_LINKS: NavLink[] = [
  { href: "/frota/", label: "Embarcações", match: "exact" },
  { href: "/frota/#contato", label: "Contato", match: "anchor" },
];

const VESSEL_LINKS: NavLink[] = [
  { href: "/frota/", label: "Frota completa", match: "exact" },
  { href: "#contato", label: "Contato", match: "anchor" },
];

const ULOG_LINKS: NavLink[] = [
  { href: "/ulog-apoio-terrestre/", label: "ULOG", match: "prefix" },
  { href: "/ulog-apoio-terrestre/#servicos", label: "Apoio", match: "anchor" },
  { href: "/ulog-apoio-terrestre/#contato", label: "Contato", match: "anchor" },
];

const NAVIGATION_BY_PAGE: Record<PageContext, NavLink[]> = {
  home: HOME_LINKS,
  operation: OPERATION_LINKS,
  tourism: TOURISM_LINKS,
  fleet: FLEET_LINKS,
  vessel: VESSEL_LINKS,
  sobre: HOME_LINKS,
  ulog: ULOG_LINKS,
  legal: HOME_LINKS,
};

function resolvePageContext(rawPage: string | undefined): PageContext {
  if (rawPage === "operation" || rawPage === "tourism" || rawPage === "fleet" || rawPage === "vessel" || rawPage === "sobre" || rawPage === "ulog" || rawPage === "legal") {
    return rawPage;
  }
  return "home";
}

function isCurrent(link: NavLink, pathname: string): boolean {
  if (!link.match || link.match === "anchor") {
    if (link.match === "anchor") {
      return pathname === link.href.split("#")[0];
    }
    return false;
  }
  if (link.match === "exact") {
    return pathname === link.href.split("#")[0];
  }
  if (link.match === "prefix") {
    return pathname.startsWith(link.href);
  }
  return false;
}

export function renderSiteHeader(rawPage?: string): string {
  const page = resolvePageContext(rawPage);
  const pathname = typeof window !== "undefined" ? window.location.pathname : "/";
  const links = NAVIGATION_BY_PAGE[page];
  const isUlog = page === "ulog";
  const logoPath = isUlog ? "/img/ulysses/logo-ulog-white.webp" : BRAND_CONFIG.logoPath;
  const logoAlt = isUlog ? "ULOG – Apoio terrestre Ulysses" : BRAND_CONFIG.logoAlt;
  const headerClass = isUlog ? "atlas-header atlas-header--ulog" : "atlas-header";
  const logoWidth = isUlog ? 892 : 218;
  const logoHeight = isUlog ? 460 : 71;
  const navHtml = links
    .map((link) => {
      const active = isCurrent(link, pathname);
      return `<a href="${escapeHtml(link.href)}"${active ? ' aria-current="page"' : ""}>${escapeHtml(link.label)}</a>`;
    })
    .join("");
  return `<header class="${headerClass}"><a class="atlas-brand" href="/" aria-label="${escapeHtml(logoAlt)} – início"><img src="${escapeHtml(logoPath)}" alt="${escapeHtml(logoAlt)}" width="${logoWidth}" height="${logoHeight}"></a><button class="atlas-menu" type="button" aria-expanded="false" aria-controls="primary-nav">Menu</button><nav id="primary-nav" class="atlas-nav" aria-label="Navegação principal">${navHtml}<a class="atlas-header__contact" href="${escapeHtml(CONTACT_CONFIG.phoneHref)}" target="_blank" rel="noopener noreferrer">Falar com a Ulysses</a></nav></header>`;
}
