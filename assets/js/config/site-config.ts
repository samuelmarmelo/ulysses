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
  // \u00A0 = espaço inquebrável; \u2060 = junção sem quebra depois do travessão: o CEP e a UF nunca ficam sozinhos na última linha (regra contra palavras viúvas).
  // Sede da empresa e base terrestre da ULOG (Itaipu): página ULOG, seção ULOG de Operação, SEO e documentos legais.
  // Endereço informado pelo cliente em 2026-10-26 ("Base é diferente de Sede": sede em Itaipu). CEP 24320-330 confirmado pelo cliente em 2026-10-26.
  locationLabel: "Rua Deputado Jorge Cury, Lote 18, Quadra 36 – Itaipu, Niterói –\u2060\u00A0RJ, CEP\u00A024320-330",
  locationTitle: "Rua Deputado Jorge Cury, Lote 18, Quadra 36 – Itaipu, Niterói –\u2060\u00A0RJ, CEP\u00A024320-330",
  // Título curto da sede no rodapé da página ULOG (h2 sem quebra de linha no desktop).
  sedeName: "Itaipu, Niterói –⁠ RJ",
  mapHref: "https://www.google.com/maps/search/?api=1&query=Rua+Deputado+Jorge+Cury%2C+Lote+18%2C+Quadra+36+-+Itaipu%2C+Niter%C3%B3i+-+RJ",
  mapEmbed: "https://www.google.com/maps?q=Rua%20Deputado%20Jorge%20Cury%2C%20Lote%2018%2C%20Quadra%2036%20-%20Itaipu%2C%20Niter%C3%B3i%20-%20RJ&output=embed",
  // Base de operações (Jurujuba Iate Clube): rodapé e painel de contato. Base ≠ sede.
  baseName: "Jurujuba Iate Clube",
  baseCity: "Jurujuba, Niterói –\u2060\u00A0RJ",
  footerLocationLabel: "Jurujuba Iate Clube – Jurujuba, Niterói –\u2060\u00A0RJ",
  // Link do Google Maps enviado pelo cliente em 2026-10-26; o embed usa as coordenadas do mesmo lugar.
  footerMapHref: "https://maps.app.goo.gl/qi9Bcfegoto1Hb386",
  footerMapEmbed: "https://www.google.com/maps?q=Jurujuba%20Iate%20Clube%40-22.9291922%2C-43.1151724&ll=-22.9291922%2C-43.1151724&z=16&output=embed",
  instagramUrl: "https://www.instagram.com/ulyssesapoio/",
  instagramHandle: "@ulyssesapoio",
} as const;
