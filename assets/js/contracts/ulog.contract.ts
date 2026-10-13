/* ══════════════════════════════════════════════════════════
   CONTRATO DA PÁGINA ULOG — fonte da verdade dos dados
   O que faz: define o formato de cada dado da página /ulog-apoio-terrestre/
   e os validadores que os componentes usam como guarda de entrada.
   Regra: dado que não passa no validador é descartado em silêncio
   (Safe Widget). Nunca lançar exceção por dado ausente ou inválido.
   Documentação: docs/contratos/ulog-pagina.md
════════════════════════════════════════════════════════════ */

/** Pasta pública das fotos reais da ULOG. Toda foto da página nasce aqui. */
export const ULOG_PHOTO_BASE = "/img/ulysses/ulog/";

/** Limite de caracteres de legendas curtas (cards, galeria e lightbox). */
export const CAPTION_MAX = 70;

/**
 * Imagem responsiva. `src` é a versão grande (até 1600 px) e `srcSmall`
 * a versão de 800 px usada no `srcset`. Largura e altura são as da versão
 * grande e evitam CLS.
 */
export interface ResponsiveImage {
  src: string;
  srcSmall?: string;
  alt: string;
  width: number;
  height: number;
}

/** Serviço da ULOG com foto real da operação. */
export interface UlogService {
  id: string;
  title: string;
  description: string;
  image: ResponsiveImage;
}

/** Etapa do fluxo "da base ao cais". A ordem do array é a ordem exibida. */
export interface ProcessStep {
  id: string;
  title: string;
  description: string;
  image: ResponsiveImage;
}

/** Categorias fechadas da galeria. Texto livre não é aceito. */
export type UlogPhotoCategory = "operacoes" | "base" | "escritorio";

export interface PhotoCategory<C extends string = string> {
  id: C;
  label: string;
}

/** Foto da galeria filtrável. */
export interface GalleryPhoto<C extends string = string> extends ResponsiveImage {
  id: string;
  category: C;
  caption: string;
}

/** Foto com legenda curta (seção Equipe em campo). */
export interface CaptionedImage extends ResponsiveImage {
  caption: string;
}

/**
 * Miniatura decorativa (mosaico em movimento do Hero). Sem alt: a faixa
 * inteira é aria-hidden. Recorte 4:3 de 400×300 px gerado por
 * scripts/prepare-ulog-mosaic.py.
 */
export interface DecorativeTile {
  src: string;
  width: number;
  height: number;
}

/* ── Validadores (guardas de entrada) ─────────────────────── */

const SAFE_PATH = /^\/[a-z0-9/_.-]+\.webp$/;

export function isValidImage(image: ResponsiveImage | null | undefined): image is ResponsiveImage {
  if (!image) return false;
  const { src, srcSmall, alt, width, height } = image;
  if (typeof src !== "string" || !SAFE_PATH.test(src)) return false;
  if (srcSmall !== undefined && !SAFE_PATH.test(srcSmall)) return false;
  if (typeof alt !== "string" || alt.trim().length < 10) return false;
  return Number.isFinite(width) && Number.isFinite(height) && width > 0 && height > 0;
}

export function isValidTile(tile: DecorativeTile | null | undefined): tile is DecorativeTile {
  return !!tile && typeof tile.src === "string" && SAFE_PATH.test(tile.src) && tile.width > 0 && tile.height > 0;
}

function hasText(value: unknown, max = 400): value is string {
  return typeof value === "string" && value.trim().length > 0 && value.length <= max;
}

export function isValidService(service: UlogService | null | undefined): service is UlogService {
  return !!service && hasText(service.id, 60) && hasText(service.title, 60) && hasText(service.description, 220) && isValidImage(service.image);
}

export function isValidProcessStep(step: ProcessStep | null | undefined): step is ProcessStep {
  return !!step && hasText(step.id, 60) && hasText(step.title, 60) && hasText(step.description, 220) && isValidImage(step.image);
}

export function isValidCaptionedImage(image: CaptionedImage | null | undefined): image is CaptionedImage {
  return !!image && hasText(image.caption, CAPTION_MAX) && isValidImage(image);
}

export function isValidGalleryPhoto<C extends string>(photo: GalleryPhoto<C> | null | undefined, categories: readonly PhotoCategory<C>[]): photo is GalleryPhoto<C> {
  return !!photo && hasText(photo.id, 80) && hasText(photo.caption, CAPTION_MAX) && categories.some((category) => category.id === photo.category) && isValidImage(photo);
}

/**
 * Filtra uma lista pelo validador e descarta ids repetidos.
 * Uso: `validList(ULOG_SERVICES, isValidService)`.
 */
export function validList<T>(items: readonly T[] | null | undefined, guard: (item: T) => boolean): T[] {
  if (!Array.isArray(items)) return [];
  const seen = new Set<string>();
  return items.filter((item) => {
    if (!guard(item)) return false;
    const id = (item as { id?: unknown }).id;
    if (typeof id !== "string") return true;
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}

/** Monta uma ResponsiveImage a partir do slug do arquivo em ULOG_PHOTO_BASE. */
export function ulogPhoto(slug: string, alt: string, width: number, height: number): ResponsiveImage {
  return { src: `${ULOG_PHOTO_BASE}${slug}.webp`, srcSmall: `${ULOG_PHOTO_BASE}${slug}-800.webp`, alt, width, height };
}
