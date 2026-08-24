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
for (const file of ["hero.webp", "bote-caveirao.webp", "ulysses-v.webp", "contato.webp", "logo-ulysses.webp"]) {
  try { await access(resolve(root, `public/img/ulysses/${file}`)); } catch { failures.push(`asset: ${file} ausente`); }
}

if (failures.length) {
  console.error(failures.map((failure) => `- ${failure}`).join("\n"));
  process.exit(1);
}
console.log(`Ulysses validation: PASS (${expectedSections.length} seções)`);
