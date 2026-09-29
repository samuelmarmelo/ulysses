/* Atlas Náutico – mosaico de fotos reutilizável e independente de dados: sem itens, não renderiza nada. */
import { escapeHtml } from "../utils/safe-widget";

export type MediaMosaicItem = {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

export function renderMediaMosaic(items: readonly MediaMosaicItem[], label: string): string {
  const valid = items.filter((item) => item.src && item.alt && item.width > 0 && item.height > 0);
  if (!valid.length) return "";
  return `<div class="atlas-media-mosaic" role="list" aria-label="${escapeHtml(label)}">${valid
    .map((item) => {
      const orientation = item.width >= item.height ? "landscape" : "portrait";
      const caption = item.caption ? `<figcaption>${escapeHtml(item.caption)}</figcaption>` : "";
      return `<figure class="atlas-media-mosaic__item atlas-media-mosaic__item--${orientation}" role="listitem"><img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt)}" width="${item.width}" height="${item.height}" loading="lazy" decoding="async">${caption}</figure>`;
    })
    .join("")}</div>`;
}
