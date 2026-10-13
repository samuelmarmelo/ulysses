/* ══════════════════════════════════════════════════════════
   IMAGEM RESPONSIVA — Safe Widget, reutilizável
   O que faz: devolve <img> com srcset (800w + largura original),
   dimensões fixas contra CLS e lazy load por padrão.
   Uso: renderResponsiveImage(imagem, { sizes: "(max-width: 760px) 100vw, 50vw" }).
   Imagem inválida pelo contrato → "".
════════════════════════════════════════════════════════════ */
import { isValidImage, type ResponsiveImage } from "../contracts/ulog.contract";
import { escapeHtml } from "../utils/safe-widget";

export interface ResponsiveImageOptions {
  sizes?: string;
  className?: string;
  loading?: "lazy" | "eager";
}

export function renderResponsiveImage(image: ResponsiveImage | null | undefined, { sizes = "100vw", className = "", loading = "lazy" }: ResponsiveImageOptions = {}): string {
  if (!isValidImage(image)) return "";
  const srcset = image.srcSmall ? ` srcset="${escapeHtml(image.srcSmall)} 800w, ${escapeHtml(image.src)} ${image.width}w" sizes="${escapeHtml(sizes)}"` : "";
  const classAttr = className ? ` class="${escapeHtml(className)}"` : "";
  return `<img${classAttr} src="${escapeHtml(image.src)}"${srcset} alt="${escapeHtml(image.alt)}" width="${image.width}" height="${image.height}" loading="${loading}" decoding="async">`;
}
