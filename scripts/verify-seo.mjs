import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const shells = [
  "index.html", "operacao/index.html", "turismo/index.html", "frota/index.html", "sobre/index.html",
  "politica-de-privacidade.html", "politica-de-cookies.html", "termos-de-uso.html",
  ...["bote-caveirao", "dona-laura-viii", "oceanic-32", "mascote", "rinter-ii", "sd-ceara", "caveirao-ii", "ulysses-iii", "ulysses-iv", "ulysses-v"].map((slug) => `frota/${slug}/index.html`),
];
const failures = [];
for (const shell of shells) {
  const file = path.join(root, shell);
  const html = fs.readFileSync(file, "utf8");
  for (const marker of ["rel=\"canonical\"", "property=\"og:title\"", "property=\"og:description\"", "property=\"og:image\"", "name=\"twitter:card\"", "name=\"twitter:image\"", "name=\"robots\"", "application/ld+json", "rel=\"icon\""]) {
    if (!html.includes(marker)) failures.push(`${shell}: ${marker} ausente`);
  }
}
if (!fs.existsSync(path.join(root, "public/sitemap.xml"))) failures.push("public/sitemap.xml ausente");
if (!fs.existsSync(path.join(root, "public/robots.txt"))) failures.push("public/robots.txt ausente");
if (!fs.existsSync(path.join(root, "public/favicon.svg"))) failures.push("public/favicon.svg ausente");
if (!fs.existsSync(path.join(root, "public/favicon.webp"))) failures.push("public/favicon.webp ausente");
if (!fs.existsSync(path.join(root, "public/favicon.ico"))) failures.push("public/favicon.ico ausente");
if (failures.length) {
  console.error(failures.map((failure) => `- ${failure}`).join("\n"));
  process.exit(1);
}
console.log(`SEO validation: PASS (${shells.length} MPA shells)`);
