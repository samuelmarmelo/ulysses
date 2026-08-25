import { escapeHtml } from "../utils/safe-widget";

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
  return `<header class="atlas-header"><a class="atlas-brand" href="/" aria-label="Ulysses Apoio Marítimo — início"><img src="/img/ulysses/atlas/logo-ulysses.webp" alt="Ulysses Apoio Marítimo" width="218" height="71"></a><button class="atlas-menu" type="button" aria-expanded="false" aria-controls="primary-nav">Menu</button><nav id="primary-nav" class="atlas-nav" aria-label="Navegação principal">${navigation.map(([href, label]) => `<a href="${escapeHtml(href)}">${escapeHtml(label)}</a>`).join("")}<a class="atlas-header__contact" href="https://wa.me/5521980306966" target="_blank" rel="noopener noreferrer">Falar com a Ulysses</a></nav></header>`;
}
