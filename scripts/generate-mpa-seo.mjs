import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
// Domínio de produção (Vercel). SITE_ORIGIN sobrescreve só para testes locais.
const origin = (process.env.SITE_ORIGIN || "https://www.ulyssesapoio.com.br").replace(/\/+$/, "");
// Imagem social geral (home e páginas legais), gerada por scripts/generate-og-image.py.
// Versão nova = nome novo (/img/* tem cache imutável de 1 ano; redes cacheiam a URL).
const OG_IMAGE_FILE = "og-image-rev15.jpg";
const imageAlt = "Ulysses Apoio Marítimo: operações marítimas conduzidas com inteligência operacional na Baía de Guanabara";
// Imagens por página, geradas por scripts/generate-og-pages.py em public/img/og/.
const OG_PAGE_REV = "rev1";
const pageImage = (name, alt) => ({ file: `og/${name}-${OG_PAGE_REV}.jpg`, alt });
const routes = [
  { file: "index.html", path: "/", title: "Ulysses Apoio Marítimo | Operações na Baía de Guanabara", description: "Logística integrada, frota própria e apoio marítimo na Baía de Guanabara. Conheça as soluções e embarcações da Ulysses." },
  { file: "operacao/index.html", path: "/operacao", title: "Operação Marítima | Ulysses Apoio Marítimo", description: "Operação marítima integrada na Baía de Guanabara, com frota própria e apoio terrestre da ULOG em Itaipu, Niterói.", image: pageImage("og-operacao", "Embarcação de grande porte em operação na Baía de Guanabara, com a marca Ulysses Apoio Marítimo e o texto Operação marítima integrada") },
  { file: "turismo/index.html", path: "/turismo", title: "Turismo Náutico | Ulysses Apoio Marítimo", description: "Passeios e experiências exclusivas para grupos a bordo das embarcações Ulysses, na Baía de Guanabara e no litoral carioca.", image: pageImage("og-turismo", "Lancha Oceanic 32 ancorada com banhistas na esteira flutuante, com a marca Ulysses e o texto Experiências no mar") },
  { file: "frota/index.html", path: "/frota", title: "Frota | Ulysses Apoio Marítimo", description: "Conheça as 9 embarcações da Ulysses Apoio Marítimo: traineiras, lanchas e botes para operação marítima, apoio e turismo náutico.", image: pageImage("og-frota", "Frota Ulysses navegando na Baía de Guanabara, com a marca Ulysses e o texto Frota Ulysses") },
  { file: "sobre/index.html", path: "/sobre", title: "Sobre | Ulysses Apoio Marítimo", description: "Conheça a história da Ulysses Apoio Marítimo, fundada em 2013 em Itaipu, Niterói, e sua atuação em operações marítimas na Baía de Guanabara.", image: pageImage("og-sobre", "Traineira Ulysses III atracada no cais, com a marca Ulysses e o texto Nossa história") },
  { file: "ulog-apoio-terrestre/index.html", path: "/ulog-apoio-terrestre", title: "ULOG Logística Terrestre | Ulysses", description: "Conheça a ULOG, logística terrestre da Ulysses em Itaipu, Niterói: transporte, armazenamento, apoio em terra e fabricação de poitas.", image: pageImage("og-ulog", "Vista aérea do pátio e dos galpões da base ULOG em Itaipu, com a marca Ulysses e o texto Logística terrestre") },
  { file: "politica-de-privacidade.html", path: "/politica-de-privacidade", title: "Política de Privacidade | Ulysses Apoio Marítimo", description: "Saiba como a Ulysses Apoio Marítimo trata e protege dados pessoais em conformidade com a LGPD." },
  { file: "politica-de-cookies.html", path: "/politica-de-cookies", title: "Política de Cookies | Ulysses Apoio Marítimo", description: "Entenda como a Ulysses utiliza cookies e tecnologias similares em seu site." },
  { file: "termos-de-uso.html", path: "/termos-de-uso", title: "Termos de Uso | Ulysses Apoio Marítimo", description: "Termos e condições de uso do site e dos serviços da Ulysses Apoio Marítimo." },
  { file: "mapa-do-site.html", path: "/mapa-do-site", title: "Mapa do Site | Ulysses Apoio Marítimo", description: "Todas as páginas do site da Ulysses Apoio Marítimo: operação, turismo, frota, ULOG e documentos legais." },
];
// Embarcações: nome e aplicação vêm de assets/js/data/fleet.ts (fonte única).
const fleetSource = fs.readFileSync(path.join(root, "assets/js/data/fleet.ts"), "utf8");
const vessels = [...fleetSource.matchAll(/slug: "([^"]+)", name: "([^"]+)",[^\n]*?application: "([^"]+)"/g)].map(([, slug, name, application]) => ({ slug, name, application }));
if (vessels.length !== 9) throw new Error(`fleet.ts: esperava 9 embarcações, encontrou ${vessels.length}`);
for (const { slug, name, application } of vessels) {
  routes.push({
    file: `frota/${slug}/index.html`,
    path: `/frota/${slug}`,
    title: `${name} | Frota Ulysses Apoio Marítimo`,
    description: `${name}: ${application.charAt(0).toLowerCase()}${application.slice(1)} Frota da Ulysses Apoio Marítimo na Baía de Guanabara.`,
    image: pageImage(`og-frota-${slug}`, `${name}, embarcação da frota Ulysses, com a marca Ulysses Apoio Marítimo`),
  });
}

const escape = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const escapeText = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
const image = `${origin}/img/${OG_IMAGE_FILE}`;
const metadata = (entry) => {
  const url = `${origin}${entry.path === "/" ? "/" : entry.path}`;
  const ogImage = entry.image ? `${origin}/img/${entry.image.file}` : image;
  const ogAlt = entry.image ? entry.image.alt : imageAlt;
  if (entry.image && !fs.existsSync(path.join(root, "public/img", entry.image.file))) throw new Error(`Imagem OG ausente: public/img/${entry.image.file} (rode python scripts/generate-og-pages.py)`);
  const lines = [
    `    <title>${escapeText(entry.title)}</title>`,
    `    <meta name="description" content="${escape(entry.description)}" />`,
    `    <link rel="icon" href="/favicon.ico" sizes="any" />`,
    `    <link rel="icon" type="image/png" href="/favicon.png" />`,
    `    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />`,
    `    <meta name="robots" content="index, follow, max-image-preview:large" />`,
    `    <link rel="canonical" href="${url}" />`,
    `    <meta property="og:type" content="website" />`,
    `    <meta property="og:locale" content="pt_BR" />`,
    `    <meta property="og:site_name" content="Ulysses Apoio Marítimo" />`,
    `    <meta property="og:title" content="${escape(entry.title)}" />`,
    `    <meta property="og:description" content="${escape(entry.description)}" />`,
    `    <meta property="og:url" content="${url}" />`,
    `    <meta property="og:image" content="${ogImage}" />`,
    `    <meta property="og:image:secure_url" content="${ogImage}" />`,
    `    <meta property="og:image:type" content="image/jpeg" />`,
    `    <meta property="og:image:width" content="1200" />`,
    `    <meta property="og:image:height" content="630" />`,
    `    <meta property="og:image:alt" content="${escape(ogAlt)}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escape(entry.title)}" />`,
    `    <meta name="twitter:description" content="${escape(entry.description)}" />`,
    `    <meta name="twitter:image" content="${ogImage}" />`,
    `    <meta name="twitter:image:alt" content="${escape(ogAlt)}" />`,
  ];
  return lines.join("\n");
};

const jsonLd = () => {
  const payload = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${origin}/#organization`,
    name: "Ulysses Apoio Marítimo",
    url: `${origin}/`,
    image: image,
    description: "Operação marítima integrada e turismo náutico na Baía de Guanabara com frota própria, sede em Itaipu e base de operações no Jurujuba Iate Clube, em Niterói.",
    telephone: ["+55-21-98030-6966", "+55-21-97015-3751"],
    email: "ulysses@ulyssesapoio.com.br",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rua Deputado Jorge Cury, Lote 18, Quadra 36 – Itaipu",
      addressLocality: "Niterói",
      addressRegion: "RJ",
      postalCode: "24320-330",
      addressCountry: "BR",
    },
    areaServed: { "@type": "Place", name: "Baía de Guanabara, Rio de Janeiro e Niterói" },
    sameAs: ["https://www.instagram.com/ulyssesapoio/"],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: "08:00",
        closes: "20:00",
      },
    ],
    knowsAbout: ["Transporte marítimo", "Mergulho", "Salvatagem", "Monitoramento marítimo", "Batimetria", "Turismo náutico"],
    foundingDate: "2013",
  };
  return `    <script type="application/ld+json">${JSON.stringify(payload)}</script>`;
};
const stripSeo = (html) => html
  .replace(/\s*<title>[\s\S]*?<\/title>/gim, "")
  .replace(/\s*<meta name="description"[^>]*>/gim, "")
  .replace(/\s*<link rel="canonical"[^>]*>/gim, "")
  .replace(/\s*<link rel="(?:icon|apple-touch-icon|shortcut icon|mask-icon)"[^>]*>/gim, "")
  .replace(/\s*<meta (?:property="og:[^"]+"|name="twitter:[^"]+"|name="robots")[^>]*>/gim, "")
  .replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/gim, "");
for (const entry of routes) {
  const file = path.join(root, entry.file);
  const original = fs.readFileSync(file, "utf8");
  const updated = stripSeo(original).replace(/<\/head>/i, `${metadata(entry)}\n${jsonLd()}\n</head>`);
  fs.writeFileSync(file, updated);
}
const sitemap = [`<?xml version="1.0" encoding="UTF-8"?>`, `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`, ...routes.filter((entry) => !entry.path.includes("politica-de") && entry.path !== "/termos-de-uso").map((entry) => `  <url><loc>${origin}${entry.path === "/" ? "/" : entry.path}</loc><changefreq>monthly</changefreq><priority>${entry.path === "/" ? "1.0" : "0.7"}</priority></url>`), `</urlset>`, ""].join("\n");
fs.mkdirSync(path.join(root, "public"), { recursive: true });
fs.writeFileSync(path.join(root, "public/sitemap.xml"), sitemap);
fs.writeFileSync(path.join(root, "sitemap.xml"), sitemap);
fs.writeFileSync(path.join(root, "public/robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
console.log(`Generated SEO metadata for ${routes.length} MPA shells and sitemap/robots in public.`);
