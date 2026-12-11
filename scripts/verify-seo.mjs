import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
// Mesmo domínio de scripts/generate-mpa-seo.mjs (SITE_ORIGIN só para testes locais).
const ORIGIN = (process.env.SITE_ORIGIN || "https://www.ulyssesapoio.com.br").replace(/\/+$/, "");
const shells = [
  "index.html", "operacao/index.html", "turismo/index.html", "frota/index.html", "sobre/index.html",
  "politica-de-privacidade.html", "politica-de-cookies.html", "termos-de-uso.html", "mapa-do-site.html", "ulog-apoio-terrestre/index.html",
  ...["bote-caveirao", "dona-laura-viii", "oceanic-32", "rinter-ii", "caveirao-iii", "caveirao-ii", "ulysses-iii", "ulysses-iv", "ulysses-v"].map((slug) => `frota/${slug}/index.html`),
];
const failures = [];
for (const shell of shells) {
  const file = path.join(root, shell);
  const html = fs.readFileSync(file, "utf8");
  for (const marker of ["rel=\"canonical\"", "property=\"og:title\"", "property=\"og:description\"", "property=\"og:image\"", "name=\"twitter:card\"", "name=\"twitter:image\"", "name=\"robots\"", "application/ld+json"]) {
    if (!html.includes(marker)) failures.push(`${shell}: ${marker} ausente`);
  }
  if ((html.match(/<title>/g) || []).length !== 1) failures.push(`${shell}: precisa de exatamente um <title>`);
  if ((html.match(/<meta name="description"/g) || []).length !== 1) failures.push(`${shell}: precisa de exatamente uma meta description`);
  if (!html.includes('rel="icon"') || !html.includes('rel="apple-touch-icon"')) failures.push(`${shell}: favicon/apple-touch-icon ausente`);
  if (!html.includes(`<link rel="canonical" href="${ORIGIN}`)) failures.push(`${shell}: canonical fora de ${ORIGIN}`);
  if (html.includes("vercel.app")) failures.push(`${shell}: URL vercel.app no SEO (use ${ORIGIN})`);
  const ogImage = html.match(/property="og:image" content="([^"]+)"/)?.[1] ?? "";
  if (!ogImage.startsWith(`${ORIGIN}/img/`) || !fs.existsSync(path.join(root, "public", ogImage.slice(ORIGIN.length)))) failures.push(`${shell}: og:image ausente em public/ (${ogImage})`);
  if (!html.includes('Rua Deputado Jorge Cury, Lote 18, Quadra 36 – Itaipu')) failures.push(`${shell}: endereço da sede (Itaipu) ausente no SEO`);
  if (!html.includes('24320-330')) failures.push(`${shell}: CEP 24320-330 ausente no SEO`);
  if (html.includes('24346-098') || html.includes('Tv. José Mauricio') || html.includes('24370-195') || html.includes('Rua Dep. Jorge Cury') || html.includes('Rua Lauro Sodré') || html.includes('24370-000') || html.includes('-22.9377') || html.includes('-43.1269')) failures.push(`${shell}: endereço/coordenadas antigas ainda presentes`);
}
if (!fs.existsSync(path.join(root, "public/sitemap.xml"))) failures.push("public/sitemap.xml ausente");
if (!fs.existsSync(path.join(root, "public/robots.txt"))) failures.push("public/robots.txt ausente");
if (!fs.existsSync(path.join(root, "assets/img/favicon.png"))) failures.push("assets/img/favicon.png ausente");
if (!fs.existsSync(path.join(root, "assets/img/favicon.ico"))) failures.push("assets/img/favicon.ico ausente");
if (failures.length) {
  console.error(failures.map((failure) => `- ${failure}`).join("\n"));
  process.exit(1);
}
console.log(`SEO validation: PASS (${shells.length} MPA shells)`);
