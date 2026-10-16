/* ══════════════════════════════════════════════════════════
   MOSAICO EM MOVIMENTO — Safe Widget, reutilizável
   O que faz: faixas de miniaturas que deslizam em sentidos alternados,
   para fundo de Hero. Decorativo (aria-hidden), com botão pausar/retomar
   (WCAG 2.2.2), pausa fora da tela e parado com prefers-reduced-motion.
   Uso: renderPhotoMarquee(faixas) dentro de um contêiner position:relative
        + initPhotoMarquees() após inserir o HTML.
   Sem faixas válidas → "".
════════════════════════════════════════════════════════════ */
import { isValidTile, validList, type DecorativeTile } from "../contracts/ulog.contract";
import { escapeHtml } from "../utils/safe-widget";
import { getIcon } from "../utils/icons";

export interface PhotoMarqueeOptions {
  className?: string;
}

const LABEL_PAUSE = "Pausar fotos em movimento";

function renderTile(tile: DecorativeTile): string {
  return `<img src="${escapeHtml(tile.src)}" alt="" width="${tile.width}" height="${tile.height}" decoding="async" fetchpriority="low">`;
}

export function renderPhotoMarquee(rows: readonly (readonly DecorativeTile[])[] | null | undefined, { className = "" }: PhotoMarqueeOptions = {}): string {
  const valid = (Array.isArray(rows) ? rows : []).map((row) => validList<DecorativeTile>(row, isValidTile)).filter((row) => row.length >= 2);
  if (!valid.length) return "";
  const lines = valid
    .map((row, index) => {
      // Cada metade do trilho tem no mínimo 8 itens (faixas curtas repetem fotos em ciclo): cobre telas largas
      // e mantém larguras de trilho parecidas, para as velocidades fixas do CSS ficarem uniformes.
      const filled = Array.from({ length: Math.max(8, row.length) }, (_, index) => row[index % row.length]);
      const set = filled.map(renderTile).join("");
      const direction = index % 2 ? "direita" : "esquerda";
      // Conjunto duplicado: a animação vai de 0 a -50% e emenda sem salto.
      // Velocidades por :nth-child no CSS (a CSP do site bloqueia style inline).
      return `<div class="mosaico-movel__linha mosaico-movel__linha--${direction}"><div class="mosaico-movel__trilho">${set}${set}</div></div>`;
    })
    .join("");
  const extra = className ? ` ${escapeHtml(className)}` : "";
  return `<div class="mosaico-movel${extra}" data-mosaico><div class="mosaico-movel__faixas" aria-hidden="true">${lines}</div><button type="button" class="mosaico-movel__pausa" aria-pressed="false" aria-label="${LABEL_PAUSE}" title="${LABEL_PAUSE}">${getIcon("pause", 16)}</button></div>`;
}

export function initPhotoMarquees(): void {
  const marquees = document.querySelectorAll<HTMLElement>("[data-mosaico]");
  if (!marquees.length) return;
  marquees.forEach((marquee) => {
    const button = marquee.querySelector<HTMLButtonElement>(".mosaico-movel__pausa");
    button?.addEventListener("click", () => {
      const paused = marquee.classList.toggle("is-paused");
      button.setAttribute("aria-pressed", String(paused));
      button.innerHTML = getIcon(paused ? "play" : "pause", 16);
    });
    if (!("IntersectionObserver" in window)) return;
    // Fora da tela, a animação para (economiza CPU e bateria).
    new IntersectionObserver((entries) => {
      entries.forEach((entry) => marquee.classList.toggle("is-offscreen", !entry.isIntersecting));
    }).observe(marquee);
  });
}
