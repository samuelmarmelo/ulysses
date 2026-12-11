// Copia o .htaccess da raiz para dist/ ao fim do build.
// O Vite não copia arquivos da raiz; em hospedagem Apache/LiteSpeed
// (Hostinger, cPanel) é o .htaccess que dá URLs limpas, HTTPS, redirects
// e cabeçalhos de segurança. Na Vercel o arquivo é ignorado (vale o vercel.json).
import { copyFile, access } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const dist = resolve(root, "dist");

try {
  await access(resolve(dist, "index.html"));
} catch {
  console.error("ERRO: dist/index.html não existe. Rode o vite build antes.");
  process.exit(1);
}

await copyFile(resolve(root, ".htaccess"), resolve(dist, ".htaccess"));
console.log("dist/.htaccess copiado.");
