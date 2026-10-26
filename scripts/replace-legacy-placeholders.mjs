import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const files = [
  path.join(root, "assets/js/config/site-config.ts"),
  path.join(root, "assets/js/pages/page-templates.ts"),
  path.join(root, "politica-de-privacidade.html"),
  path.join(root, "politica-de-cookies.html"),
  path.join(root, "termos-de-uso.html"),
];
const replacements = [
  ["Nome da Empresa", "Ulysses Apoio Marítimo"],
  ["contato@seusite.com.br", "ulysses@ulyssesapoio.com.br"],
  ["privacidade@seusite.com.br", "ulysses@ulyssesapoio.com.br"],
  ["seusite.com.br", "https://ulyssesapoiomaritmo.vercel.app"],
  ["5521911111111", "5521980306966"],
  ["+55 21 91111-1111", "+55 21 98030-6966"],
  ["Rua Lorem Ipsum, 123, Cidade – UF, CEP 00000-000", "Rua Deputado Jorge Cury, Lote 18, Quadra 36 – Itaipu, Niterói – RJ, CEP 24320-330"],
  ["Rua Lorem Ipsum, 123, Cidade – UF", "Rua Deputado Jorge Cury, Lote 18, Quadra 36 – Itaipu, Niterói – RJ, CEP 24320-330"],
  ["Rua Lorem Ipsum, 123 – Cidade, UF – CEP 00000-000", "Rua Deputado Jorge Cury, Lote 18, Quadra 36 – Itaipu, Niterói – RJ, CEP 24320-330"],
  ["Rua Lorem Ipsum, 123 – Cidade, UF", "Rua Deputado Jorge Cury, Lote 18, Quadra 36 – Itaipu, Niterói – RJ, CEP 24320-330"],
  ["Rua Lorem Ipsum, 123", "Rua Deputado Jorge Cury, Lote 18, Quadra 36 – Itaipu, Niterói"],
  ["Cidade – UF, Brasil", "Niterói – RJ, Brasil"],
  ["Cidade – UF", "Niterói – RJ"],
  ["[descreva seus serviços aqui – ex.: consultoria de crédito, assessoria financeira, etc.]", "apoio marítimo, logística operacional e experiências náuticas"],
  ["inscrita no CNPJ sob o nº 00.000.000/0001-00, ", ""],
  ["inscrito no CNPJ sob o nº 00.000.000/0001-00, ", ""],
  ["/logo/logo.webp", "/img/ulysses/logo-ulysses.webp"],
  ["/favicon/favicon.ico", "/favicon.svg"],
  ["/favicon/favicon.webp", "/favicon.svg"],
  ["/favicon/apple-touch-icon.png", "/favicon.svg"],
];

for (const file of files) {
  let content = fs.readFileSync(file, "utf8");
  for (const [from, to] of replacements) content = content.split(from).join(to);
  fs.writeFileSync(file, content);
}
console.log(`Updated ${files.length} files with verified Ulysses contact and brand data.`);
