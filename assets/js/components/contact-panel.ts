import { CONTACT_CONFIG } from "../config/site-config";
import { escapeHtml } from "../utils/safe-widget";

type ContactPanelOptions = {
  id?: string;
  intro?: string;
  includeMap?: boolean;
};

export function renderContactPanel(options: ContactPanelOptions = {}): string {
  const id = options.id ?? "contato";
  const intro = options.intro ?? "Fale com a Ulysses para alinhar embarcações, operação, passeios ou experiências no mar.";
  const map = options.includeMap
    ? `<div class="atlas-contact-panel__map"><iframe title="Mapa da base da Ulysses Apoio Marítimo em Jurujuba, Niterói" src="${escapeHtml(CONTACT_CONFIG.mapEmbed)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>`
    : "";
  return `<section class="atlas-segment-contact atlas-contact-panel" id="${escapeHtml(id)}"><div class="atlas-contact-panel__content"><p class="atlas-contact-panel__label">Contato</p><h2>Vamos conversar?</h2><p>${escapeHtml(intro)}</p><div class="atlas-segment-contact__links"><a href="${escapeHtml(CONTACT_CONFIG.phoneHref)}" target="_blank" rel="noopener noreferrer">WhatsApp <strong>${escapeHtml(CONTACT_CONFIG.phoneDisplay)}</strong></a><a href="mailto:${escapeHtml(CONTACT_CONFIG.email)}">E-mail <strong>${escapeHtml(CONTACT_CONFIG.email)}</strong></a><a href="${escapeHtml(CONTACT_CONFIG.mapHref)}" target="_blank" rel="noopener noreferrer">Base <strong>${escapeHtml(CONTACT_CONFIG.locationLabel)}</strong></a></div></div>${map}</section>`;
}
