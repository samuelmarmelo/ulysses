import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const origin = "https://ulyssesapoiomaritmo.vercel.app";
// Imagem social gerada por scripts/generate-og-image.py. Versão nova = nome novo
// (/img/* tem cache imutável de 1 ano; redes cacheiam a URL).
const OG_IMAGE_FILE = "og-image-rev13.jpg";
const image = `${origin}/img/${OG_IMAGE_FILE}`;
const imageAlt = "Ulysses Apoio Marítimo: operações marítimas conduzidas com inteligência operacional na Baía de Guanabara";
const routes = [
  { file: "index.html", path: "/", title: "Ulysses Apoio Marítimo | Operações na Baía de Guanabara", description: "Logística integrada, frota própria e apoio marítimo na Baía de Guanabara. Conheça as soluções e embarcações da Ulysses." },
  { file: "operacao/index.html", path: "/operacao", title: "Operação Marítima | Ulysses Apoio Marítimo", description: "Operação marítima integrada, frota própria e apoio especializado na Baía de Guanabara." },
  { file: "turismo/index.html", path: "/turismo", title: "Turismo Náutico | Ulysses Apoio Marítimo", description: "Passeios e experiências no mar com embarcações Ulysses na Baía de Guanabara." },
  { file: "frota/index.html", path: "/frota", title: "Frota | Ulysses Apoio Marítimo", description: "Conheça a frota de embarcações da Ulysses para operação marítima, apoio e turismo náutico." },
  { file: "sobre/index.html", path: "/sobre", title: "Sobre | Ulysses Apoio Marítimo", description: "Inovando soluções marítimas integradas há 15 anos na Baía de Guanabara. Conheça a história da Ulysses." },
  { file: "ulog-apoio-terrestre/index.html", path: "/ulog-apoio-terrestre", title: "ULOG Logística Terrestre | Ulysses", description: "Conheça a ULOG, logística terrestre da Ulysses em Itaipu, Niterói: transporte, armazenamento, apoio em terra e fabricação de poitas." },
  { file: "politica-de-privacidade.html", path: "/politica-de-privacidade", title: "Política de Privacidade | Ulysses Apoio Marítimo", description: "Saiba como a Ulysses Apoio Marítimo trata e protege dados pessoais em conformidade com a LGPD." },
  { file: "politica-de-cookies.html", path: "/politica-de-cookies", title: "Política de Cookies | Ulysses Apoio Marítimo", description: "Entenda como a Ulysses utiliza cookies e tecnologias similares em seu site." },
  { file: "termos-de-uso.html", path: "/termos-de-uso", title: "Termos de Uso | Ulysses Apoio Marítimo", description: "Termos e condições de uso do site e dos serviços da Ulysses Apoio Marítimo." },
  { file: "mapa-do-site.html", path: "/mapa-do-site", title: "Mapa do Site | Ulysses Apoio Marítimo", description: "Todas as páginas do site da Ulysses Apoio Marítimo: operação, turismo, frota, ULOG e documentos legais." },
];
const vessels = [
  ["bote-caveirao", "Bote Caveirão"], ["dona-laura-viii", "Dona Laura VIII"], ["oceanic-32", "Oceanic 32"], ["rinter-ii", "Rinter II"], ["caveirao-iii", "Caveirão III"], ["caveirao-ii", "Caveirão II"], ["ulysses-iii", "Ulysses III"], ["ulysses-iv", "Ulysses IV"], ["ulysses-v", "Ulysses V"],
];
for (const [slug, name] of vessels) routes.push({ file: `frota/${slug}/index.html`, path: `/frota/${slug}`, title: `${name} | Frota Ulysses`, description: `Conheça a embarcação ${name} e suas aplicações na frota da Ulysses Apoio Marítimo.` });

const escape = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
const metadata = (entry) => {
  const url = `${origin}${entry.path === "/" ? "/" : entry.path}`;
  const lines = [
    `    <meta name="robots" content="index, follow, max-image-preview:large" />`,
    `    <link rel="canonical" href="${url}" />`,
    `    <meta property="og:type" content="website" />`,
    `    <meta property="og:locale" content="pt_BR" />`,
    `    <meta property="og:site_name" content="Ulysses Apoio Marítimo" />`,
    `    <meta property="og:title" content="${escape(entry.title)}" />`,
    `    <meta property="og:description" content="${escape(entry.description)}" />`,
    `    <meta property="og:url" content="${url}" />`,
    `    <meta property="og:image" content="${image}" />`,
    `    <meta property="og:image:secure_url" content="${image}" />`,
    `    <meta property="og:image:type" content="image/jpeg" />`,
    `    <meta property="og:image:width" content="1200" />`,
    `    <meta property="og:image:height" content="630" />`,
    `    <meta property="og:image:alt" content="${escape(imageAlt)}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escape(entry.title)}" />`,
    `    <meta name="twitter:description" content="${escape(entry.description)}" />`,
    `    <meta name="twitter:url" content="${url}" />`,
    `    <meta name="twitter:image" content="${image}" />`,
    `    <meta name="twitter:image:alt" content="${escape(imageAlt)}" />`,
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
      postalCode: "24346-098",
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
