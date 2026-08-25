import { getVessel } from "../data/fleet";
import { escapeHtml } from "../utils/safe-widget";

export function renderVesselPage(slug: string): string {
  const vessel = getVessel(slug);
  if (!vessel) return `<main class="atlas-not-found"><a href="/">Voltar à página inicial</a><h1>Embarcação não encontrada.</h1></main>`;
  const specs = vessel.specs.map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("");
  return `<header class="atlas-header atlas-header--solid"><a class="atlas-brand" href="/" aria-label="Ulysses Apoio Marítimo — início"><img src="/img/ulysses/atlas/logo-ulysses.webp" alt="Ulysses Apoio Marítimo" width="218" height="71"></a><a class="atlas-header__contact" href="https://wa.me/5521980306966" target="_blank" rel="noopener noreferrer">Falar com a Ulysses</a></header><main class="atlas-vessel"><section class="atlas-vessel__hero"><div class="atlas-vessel__copy"><a class="atlas-back" href="/#frota">← Voltar à frota</a><p class="atlas-eyebrow">${escapeHtml(vessel.category)} · Arquivo operacional</p><h1>${escapeHtml(vessel.name)}</h1><p>${escapeHtml(vessel.application)}</p></div><figure><img src="${escapeHtml(vessel.image)}" alt="Embarcação ${escapeHtml(vessel.name)}" width="1664" height="936" fetchpriority="high" decoding="async"></figure></section><section class="atlas-section atlas-specs"><p class="atlas-eyebrow">Ficha técnica</p><h2>Dados decisivos para a operação.</h2><dl>${specs}</dl></section><section class="atlas-vessel__cta"><h2>Precisa de uma embarcação para sua operação?</h2><a class="atlas-button" href="https://wa.me/5521980306966" target="_blank" rel="noopener noreferrer">Falar com a equipe →</a></section></main>`;
}
