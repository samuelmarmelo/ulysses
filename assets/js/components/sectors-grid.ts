/* ══════════════════════════════════════════════════════════════
   GRADE DE SETORES — Safe Widget, reutilizável
   Uso: renderSectorsGrid(operationSectors, { label: "Setores atendidos", variant: "light" })
   Retorna "" quando a lista está vazia (entry guard).
   Variantes: "light" (fundo claro) | "dark" (fundo índigo/azul).
══════════════════════════════════════════════════════════════ */
import "../../css/components/sectors-grid.css";
import { type Sector } from "../data/sectors";
import { getIcon } from "../utils/icons";
import { escapeHtml } from "../utils/safe-widget";

export type SectorsGridOptions = {
  label?: string;
  variant?: "light" | "dark";
};

export function renderSectorsGrid(sectors: Sector[], options: SectorsGridOptions = {}): string {
  const items = (sectors ?? []).filter((sector) => sector?.name);
  if (!items.length) return "";

  const label = options?.label?.trim() || "Setores atendidos";
  const variant = options?.variant === "dark" ? "dark" : "light";

  const cards = items
    .map((sector) => {
      const icon = getIcon(sector?.icon ?? "anchor", 26);
      const description = sector?.description
        ? `<p class="u-setores__descricao">${escapeHtml(sector.description)}</p>`
        : "";
      return `<li class="u-setores__item"${sector?.slug ? ` data-setor="${escapeHtml(sector.slug)}"` : ""}><span class="u-setores__icone" aria-hidden="true">${icon}</span><h3 class="u-setores__nome">${escapeHtml(sector.name)}</h3>${description}</li>`;
    })
    .join("");

  return `<ul class="u-setores u-setores--${variant}" aria-label="${escapeHtml(label)}">${cards}</ul>`;
}
