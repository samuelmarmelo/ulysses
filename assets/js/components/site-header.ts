import { escapeHtml } from "../utils/safe-widget";
import { BRAND_CONFIG, CONTACT_CONFIG } from "../config/site-config";

const navigation = [
  ["/operacao/#diferenciais", "Diferenciais"],
  ["/operacao/#atuacao", "Atuação"],
  ["/operacao/", "Operação"],
  ["/turismo/", "Turismo"],
  ["/frota/", "Frota"],
  ["/operacao/#estrutura", "Estrutura"],
  ["/operacao/#contato", "Contato"],
] as const;

export function renderSiteHeader(): string {
  return `<header class="atlas-header"><a class="atlas-brand" href="/" aria-label="${escapeHtml(BRAND_CONFIG.logoAlt)} — início"><img src="${escapeHtml(BRAND_CONFIG.logoPath)}" alt="${escapeHtml(BRAND_CONFIG.logoAlt)}" width="218" height="71"></a><button class="atlas-menu" type="button" aria-expanded="false" aria-controls="primary-nav">Menu</button><nav id="primary-nav" class="atlas-nav" aria-label="Navegação principal">${navigation.map(([href, label]) => `<a href="${escapeHtml(href)}">${escapeHtml(label)}</a>`).join("")}<a class="atlas-header__contact" href="${escapeHtml(CONTACT_CONFIG.phoneHref)}" target="_blank" rel="noopener noreferrer">Falar com a Ulysses</a></nav></header>`;
}
