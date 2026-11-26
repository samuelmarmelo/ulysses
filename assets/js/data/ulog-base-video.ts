/* Vídeo aéreo da base da ULOG em Itaipu (pedido do cliente, 2026-11-26: "foto aérea da base" ao lado de "O suporte que começa em terra").
   Fonte: video-base-ulysses.MP4 enviado pelo cliente (HEVC 2158x3840, 60 fps, 243 MB, 67 s).
   Versão do site: H.264 540x960, 24 fps, sem áudio, 55 s (os 12 s finais mostravam o controle do drone e foram cortados), 3,8 MB, faststart.
   Sem dados válidos, a seção mostra só o texto (Safe Widget). */
import type { AmbientVideo } from "../components/ambient-video";

export const ULOG_BASE_VIDEO: AmbientVideo = {
  src: "/video/ulog-base-itaipu-vista-aerea.mp4",
  poster: "/img/ulysses/ulog/ulog-base-itaipu-vista-aerea-poster.webp",
  label: "Vista aérea da base da ULOG em Itaipu, Niterói, com o pátio, os galpões e embarcações em terra",
  width: 540,
  height: 960,
  caption: "Vista aérea da base em Itaipu",
  className: "atlas-ulog-services__video",
};
