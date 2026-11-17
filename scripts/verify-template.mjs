import { access, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const root = fileURLToPath(new URL("..", import.meta.url));
const pages = [
  ["index.html", "home"],
  ["politica-de-privacidade.html", "privacy"],
  ["termos-de-uso.html", "terms"],
  ["politica-de-cookies.html", "cookies"],
];
const failures = [];

function check(condition, message) {
  if (!condition) failures.push(message);
}

const templates = await readFile(resolve(root, "assets/js/pages/page-templates.ts"), "utf8");
const main = await readFile(resolve(root, "assets/js/main.ts"), "utf8");
const navbar = await readFile(resolve(root, "assets/js/components/navbar.ts"), "utf8");
const siteConfig = await readFile(resolve(root, "assets/js/config/site-config.ts"), "utf8");
const designSystem = await readFile(resolve(root, "assets/css/design-system.css"), "utf8");
const socialImagePath = resolve(root, "public/img/og-image-rev14.jpg");
try {
  await access(socialImagePath);
} catch {
  failures.push("social: public/img/og-image-rev14.jpg ausente");
}
check(templates.includes("export function renderPage"), "templates: renderPage ausente");
check(main.includes('import "../css/style.css";'), "main.ts: style.css não é importado globalmente");
check(main.includes('import "../css/design-system.css";'), "main.ts: design-system.css não é importado globalmente");
check(main.includes("renderCurrentPage"), "main.ts: renderização compartilhada ausente");
check(navbar.includes('id="navbar-drawer"'), "navbar: drawer mobile ausente");
check(navbar.includes('id="navbar-overlay"'), "navbar: overlay mobile ausente");
check(navbar.includes('aria-controls="navbar-drawer"'), "navbar: aria-controls ausente no toggle");
check(navbar.includes("event.key === \"Escape\""), "navbar: fechamento por Escape ausente");
check(navbar.includes('document.body.style.overflow = isOpen ? "hidden" : ""'), "navbar: lock de scroll ausente");
check(navbar.includes("applyActiveLinks"), "navbar: estado ativo por pathname ausente");
check(siteConfig.includes('logoShape: "standard" as LogoShape'), "config: logoShape padrão ausente");
check(siteConfig.includes('LogoShape = "standard" | "round"'), "config: variante round ausente");
check(designSystem.includes('[data-logo-shape="round"]'), "design system: variante visual de logo redonda ausente");
check(designSystem.includes(".navbar__drawer.is-open"), "design system: drawer aberto ausente");
check(designSystem.includes("line-height: 1.5em !important"), "design system: line-height global padronizado ausente");
check(designSystem.includes("font-size: 2em !important"), "design system: título 1 desktop ausente");
check(designSystem.includes("font-size: 1.5em !important"), "design system: título 2 desktop ausente");
check(designSystem.includes("font-size: 1.2em !important"), "design system: título 3 desktop ausente");
check(designSystem.includes("padding: 4em 1em"), "design system: container desktop ausente");
check(designSystem.includes("font-size: 6vw !important"), "design system: título 1 mobile ausente");
check(designSystem.includes("padding: 12vw 3vw"), "design system: container mobile ausente");

for (const [page, key] of pages) {
  const path = resolve(root, page);
  const html = await readFile(path, "utf8");
  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1]?.trim() ?? "";
  const description = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i)?.[1]?.trim() ?? "";
  const templateName = key.toUpperCase() + "_BODY";
  const marker = `const ${templateName} = String.raw\``;
  const templateStart = templates.indexOf(marker);
  const contentStart = templateStart === -1 ? -1 : templateStart + marker.length;
  const contentEnd = contentStart === -1 ? -1 : templates.indexOf("`;", contentStart);
  const template = contentStart >= 0 && contentEnd >= 0 ? templates.slice(contentStart, contentEnd) : "";
  const h1Count = (template.match(/<h1\b/gi) ?? []).length;

  check(title.length > 0 && title.length <= 65, `${page}: title ausente ou acima de 65 caracteres`);
  check(description.length > 0 && description.length <= 170, `${page}: meta description ausente ou acima de 170 caracteres`);
  check(/<link\s+rel="canonical"\s+href="[^"]+"/i.test(html), `${page}: canonical ausente`);
  check(/<meta\s+property="og:title"\s+content="[^"]+"/i.test(html), `${page}: og:title ausente`);
  check(/<meta\s+property="og:description"\s+content="[^"]+"/i.test(html), `${page}: og:description ausente`);
  check(/<meta\s+property="og:url"\s+content="https:\/\/[^\"]+"/i.test(html), `${page}: og:url absoluto ausente`);
  check(/<meta\s+property="og:image"\s+content="https:\/\/[^\"]+\/img\/og-image[\w-]*\.jpg"/i.test(html), `${page}: og:image absoluto ou asset padrão ausente`);
  check(/<meta\s+property="og:image:width"\s+content="1200"/i.test(html), `${page}: og:image:width ausente`);
  check(/<meta\s+property="og:image:height"\s+content="630"/i.test(html), `${page}: og:image:height ausente`);
  check(/<meta\s+name="twitter:card"\s+content="summary_large_image"/i.test(html), `${page}: twitter:card ausente`);
  check(new RegExp(`<html[^>]+data-page="${key}"`, "i").test(html), `${page}: data-page incorreto ou ausente`);
  check(/<div\s+id="app"/i.test(html), `${page}: mount #app ausente`);
  check(/assets\/js\/main\.ts/i.test(html), `${page}: main.ts não é a entrada da página`);
  check(!/assets\/js\/governance\.ts/i.test(html), `${page}: entrada governance.ts antiga ainda está conectada`);
  check(!/<link\s+rel="stylesheet"/i.test(html), `${page}: CSS deve ser importado pelo main.ts, não pelo shell HTML`);
  check(h1Count === 1, `${page}: esperado exatamente um h1 no template, encontrado ${h1Count}`);
}

check(!main.includes("governance.ts"), "main.ts: referência residual a governance.ts");

const htaccess = await readFile(resolve(root, ".htaccess"), "utf8");
for (const header of [
  "Strict-Transport-Security",
  "Content-Security-Policy",
  "X-Content-Type-Options",
  "Referrer-Policy",
  "X-Frame-Options",
  "Permissions-Policy",
]) {
  check(htaccess.includes(header), `.htaccess: header ${header} ausente`);
}

const workflow = await readFile(resolve(root, ".github/workflows/deployCpanel.yml"), "utf8");
check(workflow.includes("steps.ftp_connection.outputs.connected == 'true'"), "workflow: deploy FTP não está condicionado ao teste de conexão");
  check(workflow.includes("pnpm install --frozen-lockfile"), "workflow: instalação não usa lockfile congelado");

const sitemap = await readFile(resolve(root, "sitemap.xml"), "utf8");
for (const route of ["/", "/politica-de-privacidade", "/termos-de-uso", "/politica-de-cookies"]) {
  check(sitemap.includes(`<loc>https://seusite.com.br${route}</loc>`), `sitemap: rota canônica ausente ${route}`);
}
check(htaccess.includes("%{REQUEST_FILENAME}.html -f"), "htaccess: URLs limpas não mapeiam shells .html");

if (failures.length) {
  console.error(failures.map((failure) => `- ${failure}`).join("\n"));
  process.exit(1);
}

console.log(`template validation: PASS (${pages.length} páginas via main.ts)`);
