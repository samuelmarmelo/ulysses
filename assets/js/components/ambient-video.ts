/* ══════════════════════════════════════════════════════════
   VÍDEO AMBIENTE — Safe Widget, reutilizável
   O que faz: vídeo curto, mudo e em loop (ex.: imagem aérea da base),
   com pôster em .webp e preload="none" (só baixa quando aparece na tela).
   Toca sozinho apenas visível e sem prefers-reduced-motion; tem botão
   pausar/retomar (WCAG 2.2.2). Com movimento reduzido, fica parado no pôster
   e o botão mostra "Reproduzir vídeo".
   Uso: renderAmbientVideo(dados) no HTML + initAmbientVideos() após inserir.
   Sem src ou pôster válidos → "".
════════════════════════════════════════════════════════════ */
import { escapeHtml } from "../utils/safe-widget";
import { getIcon } from "../utils/icons";

export interface AmbientVideo {
  src: string;
  poster: string;
  /** Descrição do conteúdo do vídeo (vai para o aria-label). */
  label: string;
  width: number;
  height: number;
  caption?: string;
  className?: string;
}

const LABEL_PAUSE = "Pausar vídeo";
const LABEL_PLAY = "Reproduzir vídeo";
/* Só arquivos do próprio site (caminho absoluto local): nada de URL externa injetada pelos dados. */
const LOCAL_MEDIA = /^\/[\w\-./]+\.(mp4|webm|webp|jpe?g)$/i;

function isValidAmbientVideo(video: AmbientVideo | null | undefined): video is AmbientVideo {
  return Boolean(
    video &&
      LOCAL_MEDIA.test(video.src ?? "") &&
      LOCAL_MEDIA.test(video.poster ?? "") &&
      video.label?.trim() &&
      Number.isFinite(video.width) && video.width > 0 &&
      Number.isFinite(video.height) && video.height > 0,
  );
}

export function renderAmbientVideo(video: AmbientVideo | null | undefined): string {
  if (!isValidAmbientVideo(video)) return "";
  const extra = video.className ? ` ${escapeHtml(video.className)}` : "";
  const caption = video.caption?.trim() ? `<figcaption>${escapeHtml(video.caption)}</figcaption>` : "";
  return `<figure class="video-ambiente${extra}" data-video-ambiente><div class="video-ambiente__quadro"><video src="${escapeHtml(video.src)}" poster="${escapeHtml(video.poster)}" width="${video.width}" height="${video.height}" muted loop playsinline preload="none" aria-label="${escapeHtml(video.label)}"></video><button type="button" class="video-ambiente__controle" aria-pressed="true" aria-label="${LABEL_PLAY}" title="${LABEL_PLAY}">${getIcon("play", 18)}</button></div>${caption}</figure>`;
}

export function initAmbientVideos(): void {
  const blocks = document.querySelectorAll<HTMLElement>("[data-video-ambiente]");
  if (!blocks.length) return;
  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

  blocks.forEach((block) => {
    const video = block.querySelector<HTMLVideoElement>("video");
    const button = block.querySelector<HTMLButtonElement>(".video-ambiente__controle");
    if (!video || !button) return;
    // Pausado pelo visitante (ou movimento reduzido): a rolagem não retoma o vídeo sozinha.
    let userPaused = reducedMotion;

    const syncButton = () => {
      const paused = video.paused;
      const label = paused ? LABEL_PLAY : LABEL_PAUSE;
      button.setAttribute("aria-pressed", String(paused));
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
      button.innerHTML = getIcon(paused ? "play" : "pause", 18);
    };
    const play = () => {
      video
        .play()
        .catch(() => {
          /* Autoplay recusado pelo navegador: o pôster continua e o botão fica em "Reproduzir vídeo". */
        })
        .finally(syncButton);
    };

    video.addEventListener("play", syncButton);
    video.addEventListener("pause", syncButton);
    button.addEventListener("click", () => {
      if (video.paused) {
        userPaused = false;
        play();
      } else {
        userPaused = true;
        video.pause();
      }
    });

    if (!("IntersectionObserver" in window)) {
      if (!userPaused) play();
      return;
    }
    // Só toca visível (com preload="none" o arquivo nem baixa antes disso) e pausa fora da tela.
    new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!userPaused) play();
          } else if (!video.paused) {
            video.pause();
          }
        });
      },
      { threshold: 0.25 },
    ).observe(block);
  });
}
