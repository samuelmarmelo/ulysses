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
const styles = await readFile(resolve(root, "assets/css/style.css"), "utf8").catch(() => "");
const assetManifest = await readFile(resolve(root, "public/img/ulysses/asset-manifest.json"), "utf8").catch(() => "");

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
for (const file of ["hero.webp", "hero-baia-clean.webp", "bote-caveirao.webp", "ulysses-v.webp", "contato.webp", "logo-ulysses.webp"]) {
  try { await access(resolve(root, `public/img/ulysses/${file}`)); } catch { failures.push(`asset: ${file} ausente`); }
}
check(assetManifest.includes('"kind": "inner-photo"'), "assets: recortes internos das fotos ausentes");
check(assetManifest.includes('"source": "Logo Ullysses - BRANCO.webp"'), "assets: logo branca original ausente");
check(assetManifest.includes('"kind": "clean-hero-background"'), "assets: proveniência do fundo limpo da Hero ausente");
check(component.includes('class="mobile-contact-bar"'), "mobile: barra de contato rápido ausente");
check(styles.includes(".mobile-contact-bar"), "mobile: estilos da barra de contato ausentes");
check(styles.includes("aspect-ratio: 1.84 / 1"), "mobile: proporção fotográfica das embarcações ausente");
check(component.includes('class="hero__background"'), "hero: fotografia da Baía não está no fundo");
check(component.includes('class="hero-marquee"'), "hero: carrossel da frota ausente");
check(component.includes("decorative ? ' aria-hidden=\"true\"'"), "hero: duplicação decorativa do carrossel não está oculta");
check(component.includes("/img/ulysses/hero-baia-clean.webp"), "hero: fundo limpo da Baía ausente");
check(!component.includes("framer-motion"), "hero: dependência React/Framer Motion adicionada indevidamente");
check(styles.includes("@keyframes hero-fleet-marquee"), "hero: animação contínua da frota ausente");
check(styles.includes(".hero.is-visible .hero-marquee__track"), "hero: animação não para fora da viewport");
check(styles.includes("animation-play-state: paused"), "hero: carrossel não inicia em estado seguro");
check(styles.includes(".hero-marquee__track { animation: none; transform: none; }"), "hero: fallback para redução de movimento ausente");
check(styles.includes(".is-page-visible .hero.is-visible"), "hero: animação não respeita visibilidade da página");
check(mainScript.includes('document.addEventListener("visibilitychange"'), "hero: animação não pausa em aba oculta");
check(styles.includes(".hero { height: 100svh; min-height: 24rem; }"), "hero: altura horizontal pode ultrapassar a viewport");
check(styles.includes(".hero-marquee__item { width: 8.5rem; }"), "hero: carrossel horizontal invade o CTA");

if (failures.length) {
  console.error(failures.map((failure) => `- ${failure}`).join("\n"));
  process.exit(1);
}
console.log(`Ulysses validation: PASS (${expectedSections.length} seções)`);
