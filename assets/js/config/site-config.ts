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
  locationLabel: "Rua Dep. Jorge Cury, 21 – Itaipu, Niterói – RJ, CEP 24346-098",
  locationTitle: "Rua Dep. Jorge Cury, 21 – Itaipu, Niterói – RJ, CEP 24346-098",
  mapHref: "https://www.google.com/maps/search/?api=1&query=Rua+Dep.+Jorge+Cury%2C+21+%E2%80%93+Itaipu%2C+Niter%C3%B3i+%E2%80%93+RJ+24346-098",
  mapEmbed: "https://www.google.com/maps?q=Rua%20Dep.%20Jorge%20Cury%2C%2021%20%E2%80%93%20Itaipu%2C%20Niter%C3%B3i%20%E2%80%93%20RJ%2C%2024346-098&output=embed",
  // Sede oficial (Jurujuba): rodapé, painel de contato, SEO e documentos legais.
  // location*/map* acima = base ULOG em Itaipu (página ULOG e seção ULOG de Operação).
  footerLocationLabel: "Tv. José Mauricio, 72 – Jurujuba, Niterói – RJ, CEP 24370-195",
  footerMapHref: "https://maps.app.goo.gl/WzMQj3Ta9yysPTJ38",
  footerMapEmbed: "https://www.google.com/maps?q=Tv.%20Jos%C3%A9%20Mauricio%2C%2072%20%E2%80%93%20Jurujuba%2C%20Niter%C3%B3i%20%E2%80%93%20RJ%2C%2024370-195&output=embed",
  instagramUrl: "https://www.instagram.com/ulyssesapoio/",
  instagramHandle: "@ulyssesapoio",
} as const;
