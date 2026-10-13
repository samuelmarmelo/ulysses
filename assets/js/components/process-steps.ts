/* ══════════════════════════════════════════════════════════
   ETAPAS DE PROCESSO — Safe Widget, reutilizável
   O que faz: lista ordenada de etapas com número, foto, título e texto.
   Uso: renderProcessSteps(etapas, "Etapas da mobilização").
   Sem etapas válidas → "" (a seção que o chama também deve sumir).
════════════════════════════════════════════════════════════ */
import { isValidProcessStep, validList, type ProcessStep } from "../contracts/ulog.contract";
import { escapeHtml } from "../utils/safe-widget";
import { renderResponsiveImage } from "./responsive-image";

export function renderProcessSteps(steps: readonly ProcessStep[] | null | undefined, label: string): string {
  const valid = validList(steps, isValidProcessStep);
  if (!valid.length) return "";
  const items = valid
    .map((step, index) => {
      const number = String(index + 1).padStart(2, "0");
      return `<li class="etapas__item"><figure class="etapas__media">${renderResponsiveImage(step.image, { sizes: "(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 25vw" })}</figure><div class="etapas__texto"><span class="etapas__numero" aria-hidden="true">${number}</span><h3>${escapeHtml(step.title)}</h3><p>${escapeHtml(step.description)}</p></div></li>`;
    })
    .join("");
  return `<ol class="etapas" aria-label="${escapeHtml(label)}">${items}</ol>`;
}
