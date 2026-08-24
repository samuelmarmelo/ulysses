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
const heroSlider = await readFile(resolve(root, "assets/js/components/HeroFleetSlider.tsx"), "utf8").catch(() => "");
const mainScript = await readFile(resolve(root, "assets/js/main.ts"), "utf8").catch(() => "");
const styles = await readFile(resolve(root, "assets/css/style.css"), "utf8").catch(() => "");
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
check(component.includes('id="hero-fleet-slider"'), "hero: ponto de montagem do slider React ausente");
check(component.includes("/img/ulysses/hero-baia-clean.webp"), "hero: fundo limpo da Baía ausente");
check(packageJson.dependencies?.react, "hero: React não está habilitado");
check(packageJson.dependencies?.["react-dom"], "hero: React DOM não está habilitado");
check(packageJson.dependencies?.["framer-motion"], "hero: Framer Motion não está habilitado");
check(heroSlider.includes('from "framer-motion"'), "hero: slider não usa Framer Motion");
check(heroSlider.includes('x: ["-50%", "0%"]'), "hero: deslocamento contínuo do slider ausente");
check(heroSlider.includes("duration: 40"), "hero: duração de referência do slider ausente");
check(heroSlider.includes("useReducedMotion"), "hero: preferência de movimento reduzido ausente");
check(heroSlider.includes("useInView"), "hero: slider não pausa fora da viewport");
check(mainScript.includes('import("./components/HeroFleetSlider")'), "hero: ilha React não é carregada sob demanda");
check(styles.includes("aspect-ratio: 3 / 4"), "hero: proporção vertical dos cartões ausente");
check(styles.includes("--card-rotation: -2deg"), "hero: inclinação alternada dos cartões ausente");
check(styles.includes(".hero { height: 100svh; min-height: 24rem; }"), "hero: altura horizontal pode ultrapassar a viewport");
check(styles.includes(".hero-fleet-slider { height: 8rem; }"), "hero: slider invade o CTA em orientação horizontal");
check(styles.includes(".hero-fleet-slider__card { height: 6.75rem; }"), "hero: cartões invadem o CTA em orientação horizontal");

if (failures.length) {
  console.error(failures.map((failure) => `- ${failure}`).join("\n"));
  process.exit(1);
}
console.log(`Ulysses validation: PASS (${expectedSections.length} seções)`);
