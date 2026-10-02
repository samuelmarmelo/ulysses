import { getVessel } from "../data/fleet";
import { escapeHtml } from "../utils/safe-widget";
import { renderSiteFooter } from "./site-footer";
import { renderSiteHeader } from "./site-header";
import { getIcon } from "../utils/icons";

export function renderVesselPage(slug: string): string {
  const vessel = getVessel(slug);
  if (!vessel) return `<main class="atlas-not-found"><a href="/">Voltar à página inicial</a><h1>Embarcação não encontrada.</h1></main>${renderSiteFooter()}`;
  const specs = vessel.specs.map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("");
  return `${renderSiteHeader("vessel")}<main class="atlas-vessel"><section class="atlas-vessel__hero"><div class="atlas-vessel__copy"><a class="atlas-back" href="/frota/">← Voltar à frota</a><h1>${escapeHtml(vessel.name)}</h1><p>${escapeHtml(vessel.application)}</p></div><figure><img src="${escapeHtml(vessel.image)}" alt="Embarcação ${escapeHtml(vessel.name)}" width="1664" height="936" fetchpriority="high" decoding="async"></figure></section><section class="atlas-section atlas-specs"><h2>Dados decisivos para a operação.</h2><dl>${specs}</dl></section><section class="atlas-vessel__cta"><h2>Precisa de uma embarcação para sua operação?</h2><a class="atlas-button" href="https://wa.me/5521980306966" target="_blank" rel="noopener noreferrer">Falar com a equipe${getIcon("arrow-right", 16, "u-btn-icone")}</a></section></main>${renderSiteFooter()}`;
}
