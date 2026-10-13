/* ══════════════════════════════════════════════════════════
   GALERIA DE FOTOS FILTRÁVEL — Safe Widget, reutilizável
   O que faz: grade de fotos com filtro por categoria e abertura no lightbox.
   Uso: renderPhotoGallery({ id, label, items, categories }) no template
   e initPhotoGallery() depois de renderizar.
   Sem fotos válidas → "". Sem JavaScript: todas as fotos aparecem
   e cada uma abre a versão grande como link comum.
════════════════════════════════════════════════════════════ */
import { isValidGalleryPhoto, validList, type GalleryPhoto, type PhotoCategory } from "../contracts/ulog.contract";
import { escapeHtml } from "../utils/safe-widget";
import { getIcon } from "../utils/icons";
import { renderResponsiveImage } from "./responsive-image";
import { initLightbox } from "./lightbox";

export interface PhotoGalleryOptions<C extends string> {
  id: string;
  label: string;
  items: readonly GalleryPhoto<C>[] | null | undefined;
  categories: readonly PhotoCategory<C>[];
}

function renderFilterButton(value: string, text: string, count: number, pressed: boolean): string {
  return `<button type="button" class="galeria__filtro" data-filtro="${escapeHtml(value)}" aria-pressed="${pressed}">${escapeHtml(text)}<span class="galeria__qtd">${count}</span></button>`;
}

export function renderPhotoGallery<C extends string>({ id, label, items, categories }: PhotoGalleryOptions<C>): string {
  const valid = validList(items, (item) => isValidGalleryPhoto(item, categories));
  if (!valid.length || !id) return "";
  const groupId = escapeHtml(id);
  const used = categories.filter((category) => valid.some((item) => item.category === category.id));
  const filters = used.length > 1
    ? `<div class="galeria__filtros" role="group" aria-label="Filtrar fotos por categoria" hidden>${renderFilterButton("todas", "Todas", valid.length, true)}${used.map((category) => renderFilterButton(category.id, category.label, valid.filter((item) => item.category === category.id).length, false)).join("")}</div>`
    : "";
  const cells = valid
    .map((item) => `<li class="galeria__item" data-categoria="${escapeHtml(item.category)}"><a class="galeria__abrir" href="${escapeHtml(item.src)}" data-lightbox="${groupId}" data-caption="${escapeHtml(item.caption)}">${renderResponsiveImage(item, { sizes: "(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" })}<span class="galeria__legenda">${escapeHtml(item.caption)}</span><span class="galeria__icone" aria-hidden="true">${getIcon("expand", 18)}</span></a></li>`)
    .join("");
  return `<div class="galeria" id="${groupId}" data-galeria>${filters}<p class="sr-only galeria__status" aria-live="polite"></p><ul class="galeria__grade" aria-label="${escapeHtml(label)}">${cells}</ul></div>`;
}

export function initPhotoGallery(): void {
  const galleries = document.querySelectorAll<HTMLElement>("[data-galeria]");
  if (!galleries.length) return;
  galleries.forEach((gallery) => {
    const filters = gallery.querySelector<HTMLElement>(".galeria__filtros");
    const status = gallery.querySelector<HTMLElement>(".galeria__status");
    const items = Array.from(gallery.querySelectorAll<HTMLElement>(".galeria__item"));
    if (!filters || !items.length) return;
    filters.hidden = false;
    filters.addEventListener("click", (event) => {
      const button = (event.target as Element | null)?.closest<HTMLButtonElement>("button[data-filtro]");
      if (!button) return;
      const value = button.dataset.filtro ?? "todas";
      filters.querySelectorAll("button[data-filtro]").forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
      let shown = 0;
      items.forEach((item) => {
        const match = value === "todas" || item.dataset.categoria === value;
        item.hidden = !match;
        if (match) shown += 1;
      });
      if (status) status.textContent = `${shown} ${shown === 1 ? "foto exibida" : "fotos exibidas"}`;
    });
  });
  initLightbox();
}
