import { access, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const root = fileURLToPath(new URL("..", import.meta.url));
const failures = [];
const check = (condition, message) => { if (!condition) failures.push(message); };
const read = async (file) => readFile(resolve(root, file), "utf8").catch(() => "");
const exists = async (file) => access(resolve(root, file)).then(() => true).catch(() => false);

const [index, landing, segmentPage, vesselPage, fleetSource, tourismData, operationDifferentials, contentCardGrid, mainScript, atlasStyles, designSystem, viteConfig, vercelConfig, packageJson, fleetGrid, fleetPage, siteFooter, pageTemplates, servicesSource] = await Promise.all([
  read("index.html"), read("assets/js/components/landing.ts"), read("assets/js/components/segment-page.ts"), read("assets/js/components/vessel-page.ts"), read("assets/js/data/fleet.ts"), read("assets/js/data/tourism.ts"), read("assets/js/data/operation-differentials.ts"), read("assets/js/components/content-card-grid.ts"), read("assets/js/main.ts"), read("assets/css/atlas.css"), read("assets/css/design-system.css"), read("vite.config.ts"), read("vercel.json"), read("package.json"), read("assets/js/components/fleet-grid.ts"), read("assets/js/components/fleet-page.ts"), read("assets/js/components/site-footer.ts"), read("assets/js/pages/page-templates.ts"), read("assets/js/data/services.ts"),
]);

check(index.includes("Ulysses Apoio Marítimo"), "index: marca Ulysses ausente");
check(index.includes("<link rel=\"canonical\" href=\"https://www.ulyssesapoio.com.br/\""), "index: URL canônica (www.ulyssesapoio.com.br) ausente");
check(index.includes('property="og:image"'), "index: og:image explícita ausente");
check(!index.includes("fonts.googleapis.com"), "index: dependência Google Fonts ainda presente");
check(designSystem.includes("montserrat-regular.woff2"), "fontes: Montserrat Regular autohospedada ausente");
check(designSystem.includes("montserrat-bold.woff"), "fontes: Montserrat Bold autohospedada ausente");
check(!designSystem.includes("montserrat-500"), "fontes: variante não autorizada ainda referenciada");
check(designSystem.includes("line-height: 1.5em"), "tipografia: line-height global padronizado ausente");

check(landing.includes('class="atlas-hero"'), "Atlas: Hero corporativa ausente");
check(landing.includes('hero-fleet-v7.webp') && landing.includes('width="1920" height="1082"'), "Hero: ativo WebP de frota otimizado ou dimensões declaradas ausentes");
check(landing.includes('href="/operacao/"') && landing.includes('href="/turismo/"'), "Atlas: entradas de Operação e Turismo ausentes");
check(!landing.includes('class="atlas-differentials"') && !landing.includes('class="atlas-map"'), "Atlas: homepage deve conter apenas a Hero dual");
check(segmentPage.includes('operationDifferentials') && segmentPage.includes('variant: "operation"'), "Operação: diferenciais ilustrados não foram integrados");
check(segmentPage.includes('class="atlas-segment-fleet"'), "Atlas: frota não foi redistribuída para páginas internas");
check(segmentPage.includes('atlas-segment-fleet__heading') && segmentPage.includes('<h2>Frota para operação marítima.</h2>'), "Operação: introdução de frota centralizada ausente");
check(segmentPage.includes("renderContactPanel"), "Atlas: ContactPanel não foi redistribuído para páginas internas");
check(["Transporte", "Mergulho", "Salvatagem", "Monitoramento", "Batimetria", "Sinalização"].every((service) => servicesSource.includes(`name: "${service}"`)), "Operação: cards das seis soluções institucionais ausentes");
check(["transporte", "mergulho", "salvatagem", "monitoramento", "batimetria", "sinalizacao"].every((asset) => new RegExp(`/img/ulysses/atlas/services(-\\d{4})?/${asset}\\.webp`).test(servicesSource)), "Operação: imagens WebP dos cards ausentes");
check(contentCardGrid.includes('variant?: "default" | "operation" | "services"') && contentCardGrid.includes('atlas-content-card-grid--${options.variant}'), "cards: variante reutilizável de Serviços ausente");
check(segmentPage.includes('atlas-segment-services__content') && segmentPage.includes('atlas-segment-services__cta') && /\$\{getIcon\([^)]*\)\}<\/a>|>Falar com a equipe<\/a>/.test(segmentPage) && segmentPage.includes('>Falar com a equipe'), "Operação: CTA posterior à grade de serviços ausente");
check(segmentPage.includes('variant: "services"') && atlasStyles.includes('.atlas-content-card-grid--services{grid-template-columns:1fr') && atlasStyles.includes('.atlas-segment-services__cta{justify-self:center}'), "Operação: cards centralizados em coluna única ausentes");
check(atlasStyles.includes('.atlas-segment-intro h2,.atlas-segment-services h2') && atlasStyles.includes('line-height:1.5em!important'), "tipografia: line-height 1.5em dos títulos internos ausente");
check(atlasStyles.includes('.atlas-segment-fleet__heading{grid-template-columns:1fr;justify-items:center') && atlasStyles.includes('.atlas-segment-fleet__heading h2{max-width:none;white-space:nowrap}'), "Operação: frota em uma coluna com título sem quebra artificial ausente");
check(!landing.includes('class="atlas-eyebrow"'), "Atlas: pré-título remanescente na homepage");
check(!segmentPage.includes('atlas-eyebrow') && !vesselPage.includes('atlas-eyebrow'), "Atlas: pré-título remanescente em páginas internas");

check(fleetSource.includes('type FleetSegment = "operation" | "tourism"'), "frota: segmentação Operação/Turismo ausente");
check(fleetSource.includes('tourismImage'), "frota: imagem específica de Turismo ausente");
check(fleetSource.includes('oceanic32-turismo.webp'), "frota: foto oficial da Oceanic 32 ausente");
check(fleetSource.includes('ulysses-iii-reformado.webp'), "frota: foto da Ulysses III reformada ausente");
check(!fleetSource.includes('ulysses-open'), "frota: Ulysses Open ainda presente");
check(!fleetSource.toLowerCase().includes("mascote"), "frota: Mascote ainda está no catálogo compilado");
check(!viteConfig.includes('frota/mascote/index.html'), "build: página Mascote ainda exposta como entrada Vite");
check(await exists("archive/mascote/frota-page/index.html"), "arquivo: página Mascote arquivada ausente");
check(await exists("archive/mascote/mascote.webp") && await exists("archive/mascote/atlas-mascote.webp"), "arquivo: ativos Mascote arquivados ausentes");
check(mainScript.includes("renderSegmentPage"), "rotas: renderização de segmentos ausente");
check(mainScript.includes("renderFleetPage") && fleetPage.includes('class="atlas-fleet atlas-fleet--catalog"'), "frota: página de catálogo reutilizável ausente");
check(fleetGrid.includes('class="atlas-fleet-grid"') && fleetGrid.includes('class="atlas-card"'), "frota: componente de grade Atlas reutilizável ausente");
check(siteFooter.includes("CONTACT_CONFIG.footerMapEmbed") && siteFooter.includes('loading="lazy"'), "rodapé: widget Google Maps acessível ausente");
check(siteFooter.includes("<h2>${escapeHtml(CONTACT_CONFIG.baseName)}</h2>") && siteFooter.includes("Sede e ULOG:") && siteFooter.includes("CONTACT_CONFIG.locationLabel"), "rodapé: título da base de operações (Iate Clube) ou linha da sede (Itaipu) ausente");
check(segmentPage.includes("oceanic32-turismo.webp") && segmentPage.includes("A ULOG, em Itaipu"), "operação/turismo: capa Oceanic ou texto da ULOG ausente");
const ulogPageSource = await read("assets/js/components/ulog-page.ts");
check(siteFooter.includes('focus === "sede"') && siteFooter.includes("CONTACT_CONFIG.mapEmbed") && siteFooter.includes("<strong>Base de operações:</strong>") && ulogPageSource.includes('renderSiteFooter({ focus: "sede" })'), "rodapé: variante da ULOG (sede em Itaipu primeiro, mapa de Itaipu) ausente");
check(ulogPageSource.includes("${renderPoitasSection()}") && ulogPageSource.includes("ULOG · Logística Terrestre"), "ULOG: seção de poitas ou nome Logística Terrestre ausente");
check([landing, segmentPage, vesselPage, fleetPage, pageTemplates].every((source) => source.includes("renderSiteFooter")), "rodapé: componente global não integrado a todas as páginas ativas");
check(atlasStyles.includes(".atlas-site-footer__map") && atlasStyles.includes("@media (max-width:760px){.atlas-site-footer"), "rodapé: estilos responsivos do mapa ausentes");
check(atlasStyles.includes('.atlas-site-footer h2{max-width:none') && atlasStyles.includes('white-space:nowrap') && atlasStyles.includes('@media (max-width:480px){.atlas-site-footer h2{white-space:normal'), "rodapé: título em linha única com adaptação móvel ausente");
check(segmentPage.includes("operacao-institucional.webp"), "operação: foto institucional da Hero ausente");
check(atlasStyles.includes('.atlas-segment-hero--operation .atlas-segment-hero__veil{z-index:-1;inset:0;width:100%;height:100%;max-width:none;justify-self:stretch;background:linear-gradient') && atlasStyles.includes('.atlas-segment-hero--operation .atlas-segment-hero__content{width:min(100%,1200px);max-width:none;justify-items:center') && atlasStyles.includes('.atlas-segment-hero--operation h1{max-width:none;justify-self:center') && atlasStyles.includes('white-space:nowrap'), "operação: sobreposição integral ou título centralizado sem quebra artificial ausente");
check(segmentPage.includes("oceanic32-turismo.webp") && segmentPage.includes("atlas-tourism-destinations") && segmentPage.includes("atlas-tourism-history"), "turismo: Hero, destinos ou história ausentes");
check(contentCardGrid.includes("atlas-content-card") && contentCardGrid.includes("aria-label") && contentCardGrid.includes("aria-hidden") && contentCardGrid.includes("if (!cards.length) return \"\""), "cards: componente global acessível ausente");
check(["Logística integrada", "Frota própria", "Equipe multidisciplinar", "Conhecimento local"].every((differential) => operationDifferentials.includes(differential)), "operação: coleção completa de diferenciais ausente");
check(atlasStyles.includes(".atlas-content-card-grid--operation") && atlasStyles.includes(".atlas-segment-intro--illustrated"), "operação: variante visual dos diferenciais ausente");
check(["Praia Vermelha", "Arquipélago das Cagarras", "Urca", "Rio Branco", "Adão e Eva", "Itaipu"].every((destination) => tourismData.includes(destination)), "turismo: coleção completa de destinos ausente");
check(atlasStyles.includes("@media (min-width:1441px){html{background:#fff}body{width:100%;max-width:none;margin:0;box-shadow:none}") && atlasStyles.includes(".atlas-header{left:0;width:100%;max-width:none;transform:none;padding-inline:max(4.8vw,calc((100vw - 1440px)/2))}") && atlasStyles.includes("padding-inline:max(7vw,calc((100vw - 1440px)/2))"), "layout: canvas full-width ou containers internos de 1440px em desktop ausentes");
check(viteConfig.includes('operacao/index.html') && viteConfig.includes('turismo/index.html'), "build: entradas de Operação e Turismo ausentes");
check(viteConfig.includes('frota/index.html'), "build: entrada de catálogo de frota ausente");
check(vercelConfig.includes('"source": "/operacao"') && vercelConfig.includes('"destination": "/operacao/index.html"'), "Vercel: rewrite limpo de Operação ausente");
check(vercelConfig.includes('"source": "/turismo"') && vercelConfig.includes('"destination": "/turismo/index.html"'), "Vercel: rewrite limpo de Turismo ausente");
check(vercelConfig.includes('"source": "/frota"') && vercelConfig.includes('"destination": "/frota/index.html"'), "Vercel: rewrite limpo de Frota ausente");
check(!viteConfig.includes('frota/ulysses-open/index.html'), "build: página Ulysses Open ainda exposta");

for (const file of ["dist/index.html", "dist/frota/index.html", "dist/operacao/index.html", "dist/turismo/index.html", "public/img/ulysses/atlas/operation-differentials/logistica-integrada.webp", "public/img/ulysses/atlas/operation-differentials/frota-propria.webp", "public/img/ulysses/atlas/operation-differentials/estrutura-terrestre.webp", "public/img/ulysses/atlas/operation-differentials/conhecimento-local.webp", "public/img/ulysses/atlas/tourism/hero-baia.webp", "public/img/ulysses/atlas/tourism/historia-fundo.webp", "public/img/ulysses/atlas/tourism/historia-equipe.webp", "public/img/ulysses/atlas/tourism/historia-passeio.webp", "public/img/ulysses/atlas/tourism/praia-vermelha.webp", "public/img/ulysses/atlas/tourism/cagarras.webp", "public/img/ulysses/atlas/tourism/urca.webp", "public/img/ulysses/atlas/tourism/rio-branco.webp", "public/img/ulysses/atlas/tourism/adao-eva.webp", "public/img/ulysses/atlas/tourism/itaipu.webp", "public/img/ulysses/atlas/tourism/itaipu-enseada.webp", "public/img/ulysses/atlas/tourism/historia-equipe-uniforme.webp", "public/img/ulysses/atlas/tourism/historia-dia-do-remo.webp", "public/img/ulysses/atlas/revision/operacao-plataforma.webp", "public/img/ulysses/atlas/revision/operacao-institucional.webp", "public/img/ulysses/atlas/revision/equipe-rinter.webp", "public/img/ulysses/atlas/revision/oceanic32-turismo.webp", "public/img/ulysses/atlas/revision/ulysses-iii-2026.webp", "public/img/ulysses/atlas/revision/ulysses-iii-reformado.webp", "public/img/ulysses/atlas/og-ulysses.jpg"]) {
  check(await exists(file), `asset/build: ${file} ausente`);
}
// 2026-11-26: arquivos das alterações do cliente (Operação, ULOG, Turismo) e ligação do vídeo ambiente.
for (const file of [
  "public/video/ulog-base-itaipu-vista-aerea.mp4",
  "public/img/ulysses/ulog/ulog-base-itaipu-vista-aerea-poster.webp",
  "public/img/ulysses/atlas/revision/ulog-picape-triton-mangueiras-operacao-maritima-v2.webp",
  "public/img/ulysses/ulog/ulog-poitas-concreto-formas-fabricacao-base.webp",
  "public/img/ulysses/ulog/ulog-poita-concreto-lancamento-bote-equipe.webp",
  "public/img/ulysses/ulog/ulog-poita-concreto-lancamento-bote-equipe-800.webp",
  "public/img/ulysses/atlas/tourism/historia-lancha-passeio-turismo-baia-guanabara.webp",
  "dist/video/ulog-base-itaipu-vista-aerea.mp4",
  "public/video/ulog-base-itaipu-vista-aerea-curto.mp4",
  "public/img/ulysses/ulog/ulog-base-itaipu-vista-aerea-curto-poster.webp",
  "dist/video/ulog-base-itaipu-vista-aerea-curto.mp4",
]) {
  check(await exists(file), `asset/build: ${file} ausente`);
}
check((await read("assets/js/main.ts")).includes('safeInit("ambient-video", initAmbientVideos)'), "ULOG: vídeo ambiente não inicializado no main.ts");
check(ulogPageSource.includes("renderAmbientVideo(ULOG_BASE_VIDEO)"), "ULOG: vídeo aéreo da base fora da seção de serviços");
for (const asset of ["transporte", "mergulho", "salvatagem", "monitoramento", "batimetria", "sinalizacao"]) {
  // Confere o arquivo que services.ts realmente referencia (pasta services/ ou services-AAAA/).
  const referenced = servicesSource.match(new RegExp(`/img/ulysses/atlas/services(?:-\\d{4})?/${asset}\\.webp`))?.[0];
  check(Boolean(referenced) && await exists(`public${referenced}`), `asset: imagem de solução ${asset} ausente`);
}
for (const slug of ["bote-caveirao", "dona-laura-viii", "oceanic-32", "rinter-ii", "caveirao-iii", "caveirao-ii", "ulysses-iii", "ulysses-iv", "ulysses-v"]) {
  check(await exists(`dist/frota/${slug}/index.html`), `build: página da embarcação ${slug} ausente`);
  check(viteConfig.includes(`frota/${slug}/index.html`), `build: entrada Vite da embarcação ${slug} ausente`);
}
check(!(await exists("dist/frota/ulysses-open/index.html")), "build: Ulysses Open ainda publicado");
check(packageJson.includes("validate:ulysses"), "scripts: validação institucional ausente");

if (failures.length) {
  console.error(failures.map((failure) => `- ${failure}`).join("\n"));
  process.exit(1);
}
console.log("Ulysses validation: PASS (arquitetura Operação/Turismo)");
