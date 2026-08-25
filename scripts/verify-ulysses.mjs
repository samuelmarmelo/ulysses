import { access, readFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(new URL("..", import.meta.url).pathname);
const failures = [];
const check = (condition, message) => { if (!condition) failures.push(message); };
const expectedSections = [
  "inicio", "diferenciais", "atuacao", "frota", "bote-caveirao",
  "dona-laura-viii", "oceanic-32", "mascote", "rinter-ii", "sd-ceara",
  "caveirao-ii", "ulysses-iii", "ulysses-iv", "ulysses-open", "ulysses-v",
  "estrutura", "setores", "trajetoria", "contato",
];

const index = await readFile(resolve(root, "index.html"), "utf8");
const content = await readFile(resolve(root, "assets/js/data/landing-content.ts"), "utf8").catch(() => "");
const bundleFiles = await readFile(resolve(root, "dist/index.html"), "utf8").catch(() => "");
const component = await readFile(resolve(root, "assets/js/components/landing.ts"), "utf8").catch(() => "");
const mainScript = await readFile(resolve(root, "assets/js/main.ts"), "utf8").catch(() => "");
const atlasStyles = await readFile(resolve(root, "assets/css/atlas.css"), "utf8").catch(() => "");
const designSystem = await readFile(resolve(root, "assets/css/design-system.css"), "utf8").catch(() => "");
const viteConfig = await readFile(resolve(root, "vite.config.ts"), "utf8").catch(() => "");
const assetManifest = await readFile(resolve(root, "public/img/ulysses/asset-manifest.json"), "utf8").catch(() => "");
const packageJson = JSON.parse(await readFile(resolve(root, "package.json"), "utf8"));

check(index.includes("Ulysses Apoio Marítimo"), "index: marca Ulysses ausente");
check(index.includes("https://ulyssesapoiomaritmo.vercel.app/"), "index: URL canônica ausente");
check(index.includes('application/ld+json'), "index: schema estruturado ausente");
for (const id of expectedSections) check(content.includes(`id: \"${id}\"`), `conteúdo: seção ${id} ausente`);
for (const term of ["Baía de Guanabara", "Nossa frota", "Nossa trajetória", "21 98030-6966", "Mercedes-Benz"]) {
  check(content.includes(term), `conteúdo: ${term} ausente`);
}
check(bundleFiles.includes('id="app"'), "build: shell #app ausente");
for (const legalPage of ["politica-de-privacidade.html", "termos-de-uso.html", "politica-de-cookies.html"]) {
  try { await access(resolve(root, `dist/${legalPage}`)); } catch { failures.push(`build: ${legalPage} ausente`); }
}
for (const file of ["hero.webp", "atuacao.webp", "setores.webp", "bote-caveirao.webp", "ulysses-v.webp", "contato.webp", "logo-ulysses.webp"]) {
  try { await access(resolve(root, `public/img/ulysses/atlas/${file}`)); } catch { failures.push(`asset: ${file} ausente`); }
}
check(assetManifest.includes('"kind": "inner-photo"'), "assets: recortes internos das fotos ausentes");
check(assetManifest.includes('"source": "Logo Ullysses - BRANCO.webp"'), "assets: logo branca original ausente");
check(assetManifest.includes('"kind": "clean-hero-background"'), "assets: proveniência do fundo limpo da Hero ausente");
check(component.includes('class="atlas-hero"'), "Atlas: Hero corporativa ausente");
check(component.includes('class="atlas-fleet-grid"'), "Atlas: grade uniforme de frota ausente");
check(component.includes('Operação 12'), "Atlas: CTA comercial da 12ª posição ausente");
check(component.includes('href="/frota/${escapeHtml(vessel.slug)}/"'), "Atlas: links para páginas individuais ausentes");
check(mainScript.includes('renderVesselPage'), "Atlas: renderização segura de páginas individuais ausente");
check(atlasStyles.includes('grid-template-columns:repeat(3,minmax(0,1fr))'), "Atlas: grade desktop de três colunas ausente");
check(atlasStyles.includes('.atlas-fleet-grid{grid-template-columns:1fr}'), "Atlas: grade mobile de uma coluna ausente");
check(designSystem.includes('montserrat-regular.woff2'), "Fontes: Montserrat Regular autohospedada ausente");
check(designSystem.includes('montserrat-bold.woff'), "Fontes: Montserrat Bold autohospedada ausente");
check(!designSystem.includes('montserrat-500'), "Fontes: variante não autorizada ainda referenciada");
check(designSystem.includes('line-height: 1.5em'), "Tipografia: line-height global padronizado ausente");
for (const slug of ["bote-caveirao", "dona-laura-viii", "oceanic-32", "mascote", "rinter-ii", "sd-ceara", "caveirao-ii", "ulysses-iii", "ulysses-iv", "ulysses-open", "ulysses-v"]) {
  try { await access(resolve(root, `dist/frota/${slug}/index.html`)); } catch { failures.push(`build: página da embarcação ${slug} ausente`); }
  check(viteConfig.includes(`frota/${slug}/index.html`), `build: entrada Vite da embarcação ${slug} ausente`);
}

if (failures.length) {
  console.error(failures.map((failure) => `- ${failure}`).join("\n"));
  process.exit(1);
}
console.log(`Ulysses validation: PASS (${expectedSections.length} seções)`);
