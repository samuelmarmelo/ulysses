/* ══════════════════════════════════════════════════════════════
   FAIXA DE FATOS — Safe Widget, reutilizável
   Uso: renderFactsStrip(buildInstitutionalFacts(), { variant: "glass" })
   Variantes: "light" (padrão, fundo claro) | "dark" | "glass" (sobre foto).
   Retorna "" quando não há fatos válidos (guarda de entrada).
   Estilos próprios importados abaixo: remover o componente remove o CSS.
══════════════════════════════════════════════════════════════ */
import "../../css/components/facts-strip.css";
import type { Fact } from "../data/facts";
import { getIcon } from "../utils/icons";
import { escapeHtml } from "../utils/safe-widget";

type FactsStripVariant = "light" | "dark" | "glass";

const VARIANTS: FactsStripVariant[] = ["light", "dark", "glass"];

export function renderFactsStrip(
  facts: Fact[],
  options: { variant?: FactsStripVariant; label?: string } = {},
): string {
  const items = (facts ?? []).filter((fact) => fact?.value?.trim() && fact?.label?.trim());
  if (!items.length) return "";

  const variant = VARIANTS.includes(options?.variant as FactsStripVariant) ? options.variant : "light";
  const label = options?.label?.trim() || "Ulysses em números";

  const html = items
    .map((fact) => {
      const icon = fact?.icon ? getIcon(fact.icon, 22) : "";
      return `<li class="u-fatos__item">
        ${icon ? `<span class="u-fatos__icone">${icon}</span>` : ""}
        <strong class="u-fatos__valor">${escapeHtml(fact.value)}</strong>
        <span class="u-fatos__rotulo">${escapeHtml(fact.label)}</span>
      </li>`;
    })
    .join("");

  return `<ul class="u-fatos u-fatos--${variant}" aria-label="${escapeHtml(label)}">${html}</ul>`;
}
