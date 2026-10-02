/* ══════════════════════════════════════════════════════════════
   FAIXA EM MOVIMENTO — Safe Widget, reutilizável
   Uso: renderMarqueeBand(["Apoio offshore", "Logística", "Passeios"], { tone: "dark", speedSeconds: 36 })
        + initMarqueeBands() após inserir o HTML.
   Tons: "light" (padrão, fundo claro) | "dark" (gradiente índigo).
   Retorna "" quando não há itens válidos (guarda de entrada).
   Acessibilidade: texto lido uma vez (lista sr-only), trilho decorativo
   aria-hidden, botão pausar/retomar (WCAG 2.2.2), respeita reduced-motion.
   Estilos próprios importados abaixo: remover o componente remove o CSS.
══════════════════════════════════════════════════════════════ */
import "../../css/components/marquee-band.css";
import { getIcon } from "../utils/icons";
import { escapeHtml, safeInit } from "../utils/safe-widget";

type MarqueeBandTone = "light" | "dark";

type MarqueeBandOptions = {
  label?: string;
  tone?: MarqueeBandTone;
  speedSeconds?: number;
};

const TONES: MarqueeBandTone[] = ["light", "dark"];
const LABEL_PAUSE = "Pausar animação";
const LABEL_RESUME = "Retomar animação";

export function renderMarqueeBand(items: string[], options: MarqueeBandOptions = {}): string {
  const words = (Array.isArray(items) ? items : []).map((item) => String(item ?? "").trim()).filter(Boolean);
  if (!words.length) return "";

  const label = options.label?.trim() || "Frentes de atuação da Ulysses";
  const tone: MarqueeBandTone = options.tone && TONES.includes(options.tone) ? options.tone : "light";
  const speed = Number.isFinite(options.speedSeconds) && (options.speedSeconds as number) > 0 ? (options.speedSeconds as number) : 40;

  const chip = `<span class="u-faixa__chip">${getIcon("arrow-up-right", 22)}</span>`;
  const group = `<div class="u-faixa__grupo">${words
    .map((word) => `<span class="u-faixa__palavra">${escapeHtml(word)}</span>${chip}`)
    .join("")}</div>`;
  const srList = `<ul class="sr-only">${words.map((word) => `<li>${escapeHtml(word)}</li>`).join("")}</ul>`;

  return `<section class="u-faixa u-faixa--${tone}" aria-label="${escapeHtml(label)}" style="--u-faixa-duracao: ${speed}s">${srList}<div class="u-faixa__trilho" aria-hidden="true">${group}${group}</div><button type="button" class="u-faixa__controle" aria-pressed="false" aria-label="${LABEL_PAUSE}">${getIcon("pause", 18)}</button></section>`;
}

export function initMarqueeBands(): void {
  safeInit("marquee-band", () => {
    const bands = Array.from(document.querySelectorAll<HTMLElement>(".u-faixa"));
    if (!bands.length) return;

    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver((entries) => {
            entries.forEach((entry) => entry.target.classList.toggle("is-offscreen", !entry.isIntersecting));
          })
        : null;

    bands.forEach((band) => {
      if (band.dataset.faixaReady === "true") return;
      band.dataset.faixaReady = "true";
      observer?.observe(band);

      const button = band.querySelector<HTMLButtonElement>(".u-faixa__controle");
      if (!button) return;
      button.addEventListener("click", () => {
        const paused = band.classList.toggle("is-paused");
        button.setAttribute("aria-pressed", String(paused));
        button.setAttribute("aria-label", paused ? LABEL_RESUME : LABEL_PAUSE);
        button.innerHTML = getIcon(paused ? "play" : "pause", 18);
      });
    });
  });
}
