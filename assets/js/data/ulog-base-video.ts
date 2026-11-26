/* Vídeo aéreo da base da ULOG em Itaipu (pedido do cliente, 2026-11-26: "foto aérea da base" ao lado de "O suporte que começa em terra").
   Fonte: video-base-ulysses.MP4 enviado pelo cliente (HEVC 2158x3840, 60 fps, 243 MB, 67 s).
   2026-11-26 (2ª versão, cliente: "ainda muito pesado"): clipe curto em vai-e-volta, 5 s do giro do drone sobre a base (4 s a 9 s do original)
   tocados para frente e de trás para frente (loop sem salto), H.264 432x540 (4:5, formato do quadro), 24 fps, CRF 30, sem áudio, 10 s, 370 KB, faststart.
   GIF foi testado e descartado: mesmo com 300 px e 3 s ficava em 1,4 MB (imagem aérea em movimento não comprime em GIF).
   ARQUIVADO 2026-11-26: versão longa /video/ulog-base-itaipu-vista-aerea.mp4 (432x768, 55 s, 2,1 MB) e seu pôster; arquivos ficam na pasta.
   Sem dados válidos, a seção mostra só o texto (Safe Widget). */
import type { AmbientVideo } from "../components/ambient-video";

export const ULOG_BASE_VIDEO: AmbientVideo = {
  src: "/video/ulog-base-itaipu-vista-aerea-curto.mp4",
  poster: "/img/ulysses/ulog/ulog-base-itaipu-vista-aerea-curto-poster.webp",
  label: "Vista aérea da base da ULOG em Itaipu, Niterói, com o pátio, os galpões e embarcações em terra",
  width: 432,
  height: 540,
  caption: "Vista aérea da base em Itaipu",
  className: "atlas-ulog-services__video",
};
