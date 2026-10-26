import { CONTACT_CONFIG } from "../config/site-config";
import { getIcon } from "../utils/icons";

const ULOG_PATH = "/ulog-apoio-terrestre";
const ULOG_SERVICES = [
  "Transporte terrestre de equipamentos e recursos",
  "Armazenamento e organização de equipamentos",
  "Preparação e mobilização para a operação marítima",
  "Entrega de rancho (alimentação) da terra aos navios, com veículos e embarcações de apoio",
] as const;

function escapeHtml(value: string): string {
  return value.replace(/[&<>\"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '\"': "&quot;",
    "'": "&#39;",
  })[character] ?? character);
}

/** Seção independente: se a configuração mínima não estiver disponível, não emite markup. */
export function renderOperationUlogSection(): string {
  const location = CONTACT_CONFIG.locationLabel?.trim();
  if (!location) return "";

  const items = ULOG_SERVICES
    .map((service) => `<li>${escapeHtml(service)}</li>`)
    .join("");

  return `<section class="atlas-operation-ulog" id="ulog" aria-labelledby="operation-ulog-title"><div class="atlas-operation-ulog__content"><p class="atlas-operation-ulog__kicker">ULOG · Logística Terrestre</p><h2 id="operation-ulog-title">ULOG: a operação marítima também começa em terra.</h2><p>A ULOG é a base da Ulysses para organizar o transporte terrestre, armazenar equipamentos e preparar a mobilização necessária antes da operação marítima. Em Itaipu, Niterói, a estrutura terrestre conecta planejamento, recursos e equipe para que cada saída aconteça com mais coordenação.</p><ul class="atlas-operation-ulog__list">${items}</ul><a class="atlas-segment-button atlas-operation-ulog__button" href="${ULOG_PATH}" aria-label="Conhecer a ULOG, logística terrestre da Ulysses">Conhecer a ULOG${getIcon("arrow-right", 16, "u-btn-icone")}</a></div></section>`;
}
