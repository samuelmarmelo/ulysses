/**
 * Configuração transversal do site Ulysses.
 * Dados compartilhados entram aqui; componentes permanecem funções puras.
 */
export const STORAGE_KEYS = {
  cookieConsent: "cookie_consent",
} as const;

export type CookieConsent = "accepted" | "rejected";
export type LogoShape = "standard" | "round";

export const BRAND_CONFIG = {
  logoShape: "standard" as LogoShape,
  logoPath: "/img/ulysses/logo-ulysses.webp",
  logoAlt: "Ulysses Apoio Marítimo",
  logoFallbackText: "Ulysses Apoio Marítimo",
} as const;

export const CONTACT_CONFIG = {
  phoneDisplay: "+55 21 98030-6966",
  phoneHref: "https://wa.me/5521980306966",
  phoneDisplaySecondary: "+55 21 97015-3751",
  phoneHrefSecondary: "https://wa.me/5521970153751",
  email: "ulysses@ulyssesapoio.com.br",
  locationLabel: "Jurujuba, Niterói - RJ",
  locationTitle: "Jurujuba Iate Clube — Rua Lauro Sodré, Jurujuba, Niterói - RJ",
  mapHref: "https://www.google.com/maps/search/?api=1&query=Jurujuba+Iate+Clube+Niter%C3%B3i",
  mapEmbed: "https://www.google.com/maps?q=Jurujuba%20Iate%20Clube%2C%20Niter%C3%B3i%20-%20RJ&output=embed",
  instagramUrl: "https://www.instagram.com/ulyssesapoio/",
  instagramHandle: "@ulyssesapoio",
} as const;
