import { access, readFile, readdir } from "node:fs/promises";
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
const styles = await readFile(resolve(root, "assets/css/style.css"), "utf8").catch(() => "");
const assetManifest = await readFile(resolve(root, "public/img/ulysses/asset-manifest.json"), "utf8").catch(() => "");
const extractor = await readFile(resolve(root, "scripts/extract-pdf-assets.py"), "utf8").catch(() => "");
const builtScripts = await readdir(resolve(root, "dist/assets")).catch(() => []);
const mainBundleName = builtScripts.find((file) => file.startsWith("main-") && file.endsWith(".js"));
const mainBundle = mainBundleName ? await readFile(resolve(root, "dist/assets", mainBundleName), "utf8").catch(() => "") : "";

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
for (const file of [
  "hero.webp", "hero-mobile.webp", "page-01-approved.webp", "page-02-approved.webp",
  "page-03-approved.webp", "page-04-approved.webp", "bote-caveirao.webp",
  "ulysses-v.webp", "contato.webp", "logo-ulysses.webp",
]) {
  try { await access(resolve(root, `public/img/ulysses/${file}`)); } catch { failures.push(`asset: ${file} ausente`); }
}
check(assetManifest.includes('"kind": "inner-photo"'), "assets: recortes internos das fotos ausentes");
check(assetManifest.includes('"source": "Logo Ullysses - BRANCO.webp"'), "assets: logo branca original ausente");
check(assetManifest.includes('"crop": [0, 600, 760, 1080]'), "mobile: recorte limpo da Hero ausente");
check(component.includes('class="mobile-contact-bar"'), "mobile: barra de contato rápido ausente");
for (const approvedSection of ["hero", "features", "solutions", "fleet"]) {
  check(component.includes(`approvedPage("${approvedSection}")`), `desktop: composição aprovada de ${approvedSection} ausente`);
}
check(component.includes('class="fleet-mosaic"'), "mobile: mosaico responsivo da frota ausente");
check(component.includes("approved-correction--features"), "desktop: correção visual dos diferenciais ausente");
check(component.includes("approved-correction--solutions"), "desktop: correção visual da atuação ausente");
check(component.includes("approved-correction--fleet"), "desktop: correção visual da frota ausente");
check(!mainScript.includes("initSmoothScroll"), "acessibilidade: handler de rolagem não deve interceptar a skip-link");
check(styles.includes("container-type: inline-size"), "desktop: canvas aprovado deve definir contexto de container");
check(styles.includes("1.55cqw"), "desktop: correções tipográficas devem escalar com o canvas");
check(styles.includes(".mobile-contact-bar"), "mobile: estilos da barra de contato ausentes");
check(styles.includes(".approved-page__image"), "desktop: estilos da hero aprovada ausentes");
check(styles.includes(".fleet-mosaic"), "mobile: estilos do mosaico da frota ausentes");
check(styles.includes("background: #063b7b"), "desktop: painel corrigido da atuação permanece translúcido");
check(styles.includes("grid-template-rows: 42svh 1fr"), "mobile: Hero não reserva altura suficiente para o CTA");
check(styles.includes("width: min(100vw, 177.7778svh)"), "desktop: canvas 16:9 sem recorte ausente");
check(component.includes("approved-desktop-semantic"), "acessibilidade: conteúdo semântico desktop ausente");
check(component.includes('<source media="(max-width: 900px)"'), "performance: imagens desktop sem fonte responsiva");
check(mainScript.includes("header.inert = hidden"), "acessibilidade: navbar oculta permanece focável");
check(mainScript.includes('header.toggleAttribute("inert", hidden)'), "acessibilidade: atributo inert da navbar não é sincronizado");
check(!extractor.includes("/Users/"), "assets: extração depende de caminhos pessoais absolutos");
check(extractor.includes("ArgumentParser"), "assets: extração não recebe caminhos por argumentos");
check(mainBundle.includes("approved-desktop-semantic"), "build: bundle atual não contém a abertura aprovada");
check(styles.includes("scroll-padding-top: 0"), "desktop: alinhamento integral das seções aprovadas ausente");
check(mainScript.includes("is-over-approved"), "desktop: navegação não respeita as composições aprovadas");
check(styles.includes("aspect-ratio: 1.84 / 1"), "mobile: proporção fotográfica das embarcações ausente");
for (const copy of [
  "Diferenciais que fortalecem nossa atuação.",
  "Coordenação de diferentes serviços em uma única operação.",
  "A Ulysses centraliza diferentes soluções marítimas em uma única operação",
  "Embarcações para diferentes aplicações",
]) {
  check(content.includes(copy), `conteúdo aprovado: ${copy} ausente`);
}

if (failures.length) {
  console.error(failures.map((failure) => `- ${failure}`).join("\n"));
  process.exit(1);
}
console.log(`Ulysses validation: PASS (${expectedSections.length} seções)`);
