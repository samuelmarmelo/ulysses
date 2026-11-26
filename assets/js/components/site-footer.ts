import { CONTACT_CONFIG } from "../config/site-config";
import { escapeHtml } from "../utils/safe-widget";

export type SiteFooterFocus = "base" | "sede";

export interface SiteFooterOptions {
  /** "base" (padrão): Jurujuba Iate Clube em destaque e no mapa. "sede": sede e ULOG em Itaipu primeiro e no mapa (página ULOG, pedido do cliente em 2026-11-26). */
  focus?: SiteFooterFocus;
}

/** Bloco de endereço + mapa. Os dois endereços sempre aparecem; muda só a ordem e qual lugar o mapa mostra. */
function renderFooterLocation(focus: SiteFooterFocus): { content: string; map: string } {
  const c = CONTACT_CONFIG;
  const mapsLink = (href: string) => `<a class="atlas-site-footer__map-link" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">Abrir no Google Maps <span aria-hidden="true">↗</span></a>`;
  if (focus === "sede") {
    return {
      content: `<p class="atlas-site-footer__label">Sede e ULOG</p><h2>${escapeHtml(c.sedeName)}</h2><p><a href="${escapeHtml(c.mapHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.locationLabel)}</a></p><p><strong>Base de operações:</strong> <a href="${escapeHtml(c.footerMapHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.footerLocationLabel)}</a></p>${mapsLink(c.mapHref)}`,
      map: `<iframe title="Mapa da sede e da ULOG, base terrestre da Ulysses em Itaipu, Niterói" src="${escapeHtml(c.mapEmbed)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`,
    };
  }
  return {
    content: `<p class="atlas-site-footer__label">Base de operações</p><h2>${escapeHtml(c.baseName)}</h2><p>${escapeHtml(c.baseCity)}.</p><p><strong>Sede e ULOG:</strong> <a href="${escapeHtml(c.mapHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.locationLabel)}</a></p>${mapsLink(c.footerMapHref)}`,
    map: `<iframe title="Mapa da base de operações da Ulysses no Jurujuba Iate Clube, Niterói" src="${escapeHtml(c.footerMapEmbed)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`,
  };
}

export function renderSiteFooter({ focus = "base" }: SiteFooterOptions = {}): string {
  const location = renderFooterLocation(focus === "sede" ? "sede" : "base");
  return `<footer class="atlas-site-footer" id="rodape" role="contentinfo"><div class="atlas-site-footer__grid"><div class="atlas-site-footer__content">${location.content}<nav class="atlas-site-footer__links" aria-label="Links institucionais"><a href="/frota/">Frota</a><a href="/operacao/">Operação</a><a href="/turismo/">Turismo</a><a href="/ulog-apoio-terrestre/">ULOG</a><a href="/sobre/">Sobre</a><a href="${escapeHtml(CONTACT_CONFIG.instagramUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(CONTACT_CONFIG.instagramHandle)}</a></nav></div><div class="atlas-site-footer__map">${location.map}</div></div><div class="atlas-site-footer__bottom"><span>© ${new Date().getFullYear()} Ulysses Apoio Marítimo</span><nav class="atlas-site-footer__legal" aria-label="Documentos legais"><a href="/politica-de-privacidade">Privacidade</a><a href="/politica-de-cookies">Cookies</a><a href="/termos-de-uso">Termos de uso</a><a href="/mapa-do-site">Mapa do site</a><button type="button" data-cookie-preferences>Preferências de cookies</button></nav><a href="https://samuelneves.com.br/?utm_source=ulysses" id="backlink" target="_blank" rel="noopener noreferrer" class="atlas-site-footer__backlink">Desenvolvido por samuelneves.com.br</a><a href="${escapeHtml(CONTACT_CONFIG.phoneHref)}" target="_blank" rel="noopener noreferrer">Falar com a Ulysses</a></div></footer>`;
}
