import { CONTACT_CONFIG } from "../config/site-config";
import { escapeHtml } from "../utils/safe-widget";
import { renderQuoteForm } from "./quote-form";

type ContactPanelOptions = {
  id?: string;
  intro?: string;
  includeMap?: boolean;
  /** Seção de cotação via WhatsApp antes dos canais (padrão: ativa). */
  withQuote?: boolean;
  /** Lista de interesses do formulário: operação (padrão) ou turismo. */
  quoteVariant?: "operation" | "tourism";
};

export function renderContactPanel(options: ContactPanelOptions = {}): string {
  const id = options.id ?? "contato";
  const intro = options.intro ?? "Fale com a Ulysses para alinhar embarcações, operação, passeios ou experiências no mar.";
  const map = options.includeMap
    ? `<div class="atlas-contact-panel__map"><iframe title="Mapa da base de operações da Ulysses no Jurujuba Iate Clube, Niterói" src="${escapeHtml(CONTACT_CONFIG.footerMapEmbed)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>`
    : "";
  const quote = options.withQuote === false ? "" : renderQuoteSection(options.quoteVariant ?? "operation");
  return `${quote}<section class="atlas-segment-contact atlas-contact-panel" id="${escapeHtml(id)}"><div class="atlas-contact-panel__intro"><p class="atlas-contact-panel__label">Contato</p><h2>Vamos conversar?</h2><p>${escapeHtml(intro)}</p></div><div class="atlas-contact-panel__channels"><div class="atlas-segment-contact__links"><a href="${escapeHtml(CONTACT_CONFIG.phoneHref)}" target="_blank" rel="noopener noreferrer"><span>WhatsApp</span><strong>${escapeHtml(CONTACT_CONFIG.phoneDisplay)}</strong></a><a href="${escapeHtml(CONTACT_CONFIG.phoneHrefSecondary)}" target="_blank" rel="noopener noreferrer"><span>WhatsApp alternativo</span><strong>${escapeHtml(CONTACT_CONFIG.phoneDisplaySecondary)}</strong></a><a href="mailto:${escapeHtml(CONTACT_CONFIG.email)}"><span>E-mail</span><strong>${escapeHtml(CONTACT_CONFIG.email)}</strong></a><a href="${escapeHtml(CONTACT_CONFIG.footerMapHref)}" target="_blank" rel="noopener noreferrer"><span>Base de operações</span><strong>${escapeHtml(CONTACT_CONFIG.footerLocationLabel)}</strong></a><a href="${escapeHtml(CONTACT_CONFIG.mapHref)}" target="_blank" rel="noopener noreferrer"><span>Sede e ULOG</span><strong>${escapeHtml(CONTACT_CONFIG.locationLabel)}</strong></a><a href="${escapeHtml(CONTACT_CONFIG.instagramUrl)}" target="_blank" rel="noopener noreferrer"><span>Instagram</span><strong>${escapeHtml(CONTACT_CONFIG.instagramHandle)}</strong></a></div></div>${map}</section>`;
}

/* ══════════════════════════════════════════════════════════
   SEÇÃO DE COTAÇÃO — Safe Widget, reutilizável
   Formulário vazio (componente ausente) → seção omitida.
════════════════════════════════════════════════════════════ */
const TOURISM_QUOTE_OPTIONS = [
  { slug: "passeio", name: "Passeio na Baía de Guanabara" },
  { slug: "grupo", name: "Experiência exclusiva para grupo" },
  { slug: "evento", name: "Apoio a evento aquático" },
];

function renderQuoteSection(variant: "operation" | "tourism"): string {
  const form = variant === "tourism"
    ? renderQuoteForm({ id: "cotacao", title: "Planeje sua experiência", services: TOURISM_QUOTE_OPTIONS, extraOptions: ["Outro"] })
    : renderQuoteForm({ id: "cotacao" });
  if (!form) return "";
  return `<section class="u-cotacao-secao" aria-labelledby="cotacao-titulo-secao"><div class="u-cotacao-secao__intro"><p class="u-cotacao-secao__kicker">Orçamento rápido</p><h2 id="cotacao-titulo-secao">Conte o que sua operação precisa.</h2><p>Escolha o serviço e envie pelo WhatsApp. A equipe da Ulysses responde com a embarcação e o apoio adequados.</p></div>${form}</section>`;
}
