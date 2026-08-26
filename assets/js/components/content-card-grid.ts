/* Atlas Náutico — componente global de cards editoriais, independente de dados e seguro quando uma coleção estiver vazia. */
import { escapeHtml } from "../utils/safe-widget";

export type ContentCard = {
  slug: string;
  name: string;
  image: string;
  alt: string;
  eyebrow: string;
  description?: string;
};

type ContentCardGridOptions = {
  actionLabel?: string;
  href?: string;
  variant?: "default" | "operation" | "services";
};

export function renderContentCardGrid(cards: ContentCard[], sectionLabel = "Destinos", options: ContentCardGridOptions = {}): string {
  if (!cards.length) return "";
  const actionLabel = options.actionLabel ?? "Planejar parada";
  const href = options.href ?? "#contato";
  const variant = options.variant ? ` atlas-content-card-grid--${options.variant}` : "";
  return `<div class="atlas-content-card-grid${variant}" aria-label="${escapeHtml(sectionLabel)}">${cards.map((card) => `<article class="atlas-content-card"><a href="${escapeHtml(href)}" aria-label="${escapeHtml(actionLabel)}: ${escapeHtml(card.name)}"><figure><img src="${escapeHtml(card.image)}" alt="${escapeHtml(card.alt)}" loading="lazy" decoding="async"><span>${escapeHtml(card.eyebrow)}</span></figure><div class="atlas-content-card__body"><h3>${escapeHtml(card.name)}</h3>${card.description ? `<p>${escapeHtml(card.description)}</p>` : ""}<span class="atlas-content-card__action">${escapeHtml(actionLabel)} <span aria-hidden="true">↗</span></span></div></a></article>`).join("")}</div>`;
}
