import { getVessel } from "../data/fleet";
import { escapeHtml } from "../utils/safe-widget";
import { renderSiteHeader } from "./site-header";

export function renderVesselPage(slug: string): string {
  const vessel = getVessel(slug);
  if (!vessel) return `<main class="atlas-not-found"><a href="/">Voltar à página inicial</a><h1>Embarcação não encontrada.</h1></main>`;
  const specs = vessel.specs.map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("");
  const segmentLinks = vessel.segments.map((segment) => `<a href="/${segment === "operation" ? "operacao" : "turismo"}/">${segment === "operation" ? "Operação Marítima" : "Turismo"}</a>`).join(" · ");
  return `${renderSiteHeader()}<main class="atlas-vessel"><section class="atlas-vessel__hero"><div class="atlas-vessel__copy"><a class="atlas-back" href="/#frota">← Voltar às categorias de frota</a><p class="atlas-vessel__category">${escapeHtml(vessel.category)} · ${segmentLinks}</p><h1>${escapeHtml(vessel.name)}</h1><p>${escapeHtml(vessel.application)}</p></div><figure><img src="${escapeHtml(vessel.image)}" alt="Embarcação ${escapeHtml(vessel.name)}" width="1664" height="936" fetchpriority="high" decoding="async"></figure></section><section class="atlas-section atlas-specs"><h2>Ficha técnica.</h2><dl>${specs}</dl></section><section class="atlas-vessel__cta"><h2>Precisa de uma embarcação?</h2><a class="atlas-button" href="https://wa.me/5521980306966" target="_blank" rel="noopener noreferrer">Falar com a equipe →</a></section></main>`;
}
