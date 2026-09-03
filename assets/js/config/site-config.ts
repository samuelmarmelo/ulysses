/**
 * Configuração transversal do template.
 * Conteúdo de cliente deve ser substituído aqui quando houver comportamento
 * compartilhado; estrutura e identidade visual permanecem nos componentes.
 */
export const STORAGE_KEYS = {
  cookieConsent: "cookie_consent",
} as const;

export type CookieConsent = "accepted" | "rejected";

/**
 * A variante `round` cria espaço visual para logos circulares maiores, como
 * selos, escolas e marcas com emblema. Mantenha `standard` para wordmarks.
 */
export type LogoShape = "standard" | "round";

export const BRAND_CONFIG = {
  logoShape: "standard" as LogoShape,
  logoPath: "/img/ulysses/logo-ulysses.webp",
  logoAlt: "Logo da empresa",
  logoFallbackText: "Ulysses Apoio Marítimo",
} as const;
