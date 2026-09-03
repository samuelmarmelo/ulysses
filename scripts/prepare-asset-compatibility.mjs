import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const publicDir = path.join(root, "public");
const sourceRoot = "/img/ulysses";
const aliases = {
  "/img/ulysses/atlas/hero-fleet.webp": "/img/ulysses/hero.webp",
  "/img/ulysses/atlas/logo-ulysses.webp": "/img/ulysses/logo-ulysses.webp",
  "/img/ulysses/atlas/og-ulysses.jpg": "/img/og-image.jpg",
  "/img/ulysses/atlas/atuacao.webp": "/img/ulysses/atuacao.webp",
  "/img/ulysses/atlas/setores.webp": "/img/ulysses/setores.webp",
  "/img/ulysses/atlas/trajetoria.webp": "/img/ulysses/trajetoria.webp",
  "/img/ulysses/atlas/revision/equipe-rinter.webp": "/img/ulysses/estrutura.webp",
  "/img/ulysses/atlas/revision/oceanic32-turismo.webp": "/img/ulysses/oceanic-32.webp",
  "/img/ulysses/atlas/revision/operacao-institucional.webp": "/img/ulysses/atuacao.webp",
  "/img/ulysses/atlas/revision/operacao-plataforma.webp": "/img/ulysses/estrutura.webp",
  "/img/ulysses/atlas/tourism/hero-baia.webp": "/img/ulysses/hero-baia-clean.webp",
  "/img/ulysses/atlas/tourism/historia-equipe.webp": "/img/ulysses/estrutura.webp",
  "/img/ulysses/atlas/tourism/historia-fundo.webp": "/img/ulysses/trajetoria.webp",
  "/img/ulysses/atlas/tourism/historia-passeio.webp": "/img/ulysses/contato.webp",
  "/img/ulysses/atlas/operation-differentials/logistica-integrada.webp": "/img/ulysses/diferenciais.webp",
  "/img/ulysses/atlas/operation-differentials/frota-propria.webp": "/img/ulysses/frota.webp",
  "/img/ulysses/atlas/operation-differentials/estrutura-terrestre.webp": "/img/ulysses/estrutura.webp",
  "/img/ulysses/atlas/operation-differentials/conhecimento-local.webp": "/img/ulysses/trajetoria.webp",
  "/img/ulysses/atlas/services/transporte.webp": "/img/ulysses/atuacao.webp",
  "/img/ulysses/atlas/services/mergulho.webp": "/img/ulysses/estrutura.webp",
  "/img/ulysses/atlas/services/salvatagem.webp": "/img/ulysses/frota.webp",
  "/img/ulysses/atlas/services/monitoramento.webp": "/img/ulysses/diferenciais.webp",
  "/img/ulysses/atlas/services/batimetria.webp": "/img/ulysses/setores.webp",
  "/img/ulysses/atlas/services/sinalizacao.webp": "/img/ulysses/contato.webp",
  "/img/ulysses/atlas/tourism/praia-vermelha.webp": "/img/ulysses/hero-baia-clean.webp",
  "/img/ulysses/atlas/tourism/cagarras.webp": "/img/ulysses/oceanic-32.webp",
  "/img/ulysses/atlas/tourism/urca.webp": "/img/ulysses/trajetoria.webp",
  "/img/ulysses/atlas/tourism/rio-branco.webp": "/img/ulysses/contato.webp",
  "/img/ulysses/atlas/tourism/adao-eva.webp": "/img/ulysses/hero.webp",
  "/img/ulysses/atlas/tourism/itaipu.webp": "/img/ulysses/estrutura.webp",
};

for (const [alias, source] of Object.entries(aliases)) {
  const sourceFile = path.join(publicDir, source.slice(1));
  const aliasFile = path.join(publicDir, alias.slice(1));
  if (!fs.existsSync(sourceFile)) throw new Error(`Asset source missing: ${source}`);
  if (fs.existsSync(aliasFile)) continue;
  fs.mkdirSync(path.dirname(aliasFile), { recursive: true });
  fs.copyFileSync(sourceFile, aliasFile);
}

const faviconDir = path.join(publicDir, "favicon");
fs.mkdirSync(faviconDir, { recursive: true });
fs.copyFileSync(path.join(publicDir, "favicon.svg"), path.join(faviconDir, "favicon.svg"));

console.log(`Prepared ${Object.keys(aliases).length} compatibility image aliases under ${sourceRoot}/atlas.`);
