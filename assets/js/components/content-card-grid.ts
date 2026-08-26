/* Atlas Náutico — componente global de cards editoriais, independente de dados e seguro quando uma coleção estiver vazia. */
import { escapeHtml } from "../utils/safe-widget";

type ContentCard = {
  slug: string;
  name: string;
  image: string;
  alt: string;
  eyebrow: string;
  description: string;
};

export function renderContentCardGrid(cards: ContentCard[], sectionLabel = "Destinos"): string {
  if (!cards.length) return "";
  return `<div class="atlas-content-card-grid" aria-label="${escapeHtml(sectionLabel)}">${cards.map((card) => `<article class="atlas-content-card"><a href="#contato" aria-label="Planejar experiência em ${escapeHtml(card.name)}"><figure><img src="${escapeHtml(card.image)}" alt="${escapeHtml(card.alt)}" loading="lazy" decoding="async"><span>${escapeHtml(card.eyebrow)}</span></figure><div class="atlas-content-card__body"><h3>${escapeHtml(card.name)}</h3><p>${escapeHtml(card.description)}</p><span class="atlas-content-card__action">Planejar parada <span aria-hidden="true">↗</span></span></div></a></article>`).join("")}</div>`;
}
