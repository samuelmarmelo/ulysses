/* Atlas Náutico — páginas internas reutilizáveis: conteúdo operacional e turístico baseado na mesma fonte de frota. */
import { fleetBySegment, type FleetVessel } from "../data/fleet";
import { renderSiteHeader } from "./site-header";

type Segment = "operation" | "tourism";

const escapeHtml = (value: string): string => value.replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character] ?? character);
const services = [
  `<img src="/img/ulysses/atlas/services/transporte.webp" alt="" loading="lazy"><h3>Transporte</h3>`,
  `<img src="/img/ulysses/atlas/services/mergulho.webp" alt="" loading="lazy"><h3>Mergulho</h3>`,
  `<img src="/img/ulysses/atlas/services/salvatagem.webp" alt="" loading="lazy"><h3>Salvatagem</h3>`,
  `<img src="/img/ulysses/atlas/services/monitoramento.webp" alt="" loading="lazy"><h3>Monitoramento</h3>`,
  `<img src="/img/ulysses/atlas/services/batimetria.webp" alt="" loading="lazy"><h3>Batimetria</h3>`,
  `<img src="/img/ulysses/atlas/services/sinalizacao.webp" alt="" loading="lazy"><h3>Sinalização</h3>`,
] as const;
const differentials = [["Logística integrada", "Coordenação de diferentes recursos em uma única operação."], ["Frota própria", "Embarcações adequadas a diferentes escalas de mobilização."], ["Estrutura terrestre", "Base de apoio para organização, equipamentos e equipes."], ["Conhecimento local", "Experiência construída nas operações da Baía de Guanabara."]] as const;
const routes = ["Praia Vermelha", "Arquipélago das Cagarras", "Urca", "Rio Branco", "Adão e Eva", "Itaipu"];

function renderFleetCard(vessel: FleetVessel, segment: Segment): string {
  const image = segment === "tourism" && vessel.tourismImage ? vessel.tourismImage : vessel.image;
  const description = segment === "tourism" && vessel.tourismApplication ? vessel.tourismApplication : vessel.application;
  return `<a class="atlas-segment-card" href="/frota/${escapeHtml(vessel.slug)}/"><figure><img src="${escapeHtml(image)}" alt="${escapeHtml(vessel.name)}" loading="lazy"></figure><div><h3>${escapeHtml(vessel.name)}</h3><p>${escapeHtml(description)}</p><span>Ver detalhes →</span></div></a>`;
}

function renderContact(): string {
  return `<section class="atlas-segment-contact" id="contato"><div><h2>Vamos conversar?</h2><p>Fale com a Ulysses para alinhar embarcações, operação, passeios ou experiências no mar.</p></div><div class="atlas-segment-contact__links"><a href="https://wa.me/5521980306966" target="_blank" rel="noopener noreferrer">WhatsApp <strong>+55 21 98030-6966</strong></a><a href="mailto:ulysses@ulyssesapoio.com.br">E-mail <strong>ulysses@ulyssesapoio.com.br</strong></a><a href="https://www.google.com/maps/search/?api=1&query=Jurujuba+Iate+Clube+Niter%C3%B3i" target="_blank" rel="noopener noreferrer">Base <strong>Jurujuba, Niterói — RJ</strong></a></div></section>`;
}

function renderOperationPage(): string {
  const vessels = fleetBySegment("operation");
  return `${renderSiteHeader()}<main id="conteudo"><section class="atlas-segment-hero atlas-segment-hero--operation"><img src="/img/ulysses/atlas/revision/operacao-plataforma.webp" alt="Embarcação Ulysses em atividade de apoio marítimo" fetchpriority="high"><div class="atlas-segment-hero__veil"></div><div class="atlas-segment-hero__content"><a href="/" class="atlas-back">← Voltar ao início</a><h1>Operação marítima integrada.</h1><p>Frota própria, apoio terrestre e conhecimento da Baía de Guanabara para operações de transporte, mobilização e serviços especializados.</p><a class="atlas-segment-button" href="#frota">Conhecer a frota</a></div></section><section class="atlas-segment-intro" id="diferenciais"><div><h2>Diferenciais que sustentam a operação.</h2><p>Atuação integrada para responder a demandas marítimas com recursos, equipe e embarcações coordenados.</p></div><div class="atlas-segment-stat-grid">${differentials.map(([title, description]) => `<article><h3>${title}</h3><p>${description}</p></article>`).join("")}</div></section><section class="atlas-segment-services" id="atuacao"><div><h2>Serviços para a rotina marítima.</h2><p>Planejamos e apoiamos operações de acordo com o objetivo, a escala e o contexto de cada demanda.</p></div><ul>${services.map((service) => `<li>${service}</li>`).join("")}</ul></section><section class="atlas-segment-fleet" id="frota"><div class="atlas-segment-heading"><h2>Frota para operação marítima.</h2><p>Conheça as embarcações disponíveis para apoio, transporte e mobilização.</p></div><div class="atlas-segment-fleet__grid">${vessels.map((vessel) => renderFleetCard(vessel, "operation")).join("")}</div></section><section class="atlas-segment-structure" id="estrutura"><figure><img src="/img/ulysses/atlas/revision/equipe-rinter.webp" alt="Equipe Ulysses em embarcação de apoio" loading="lazy"></figure><div><h2>Estrutura terrestre integrada ao mar.</h2><p>A base em Jurujuba apoia a mobilização de recursos, a preparação de equipamentos e a organização das equipes antes e depois de cada saída.</p><a class="atlas-segment-text-link" href="#contato">Falar com a equipe →</a></div></section><section class="atlas-segment-sectors"><div><h2>Soluções para diferentes frentes.</h2><p>Atendimento a operações que envolvem apoio portuário, engenharia, construção naval, óleo e gás e atividades correlatas.</p></div><img src="/img/ulysses/atlas/setores.webp" alt="Embarcação em contexto de operação portuária" loading="lazy"></section>${renderContact()}</main>`;
}

function renderTourismPage(): string {
  const vessels = fleetBySegment("tourism");
  return `${renderSiteHeader()}<main id="conteudo"><section class="atlas-segment-hero atlas-segment-hero--tourism"><img src="/img/ulysses/atlas/revision/oceanic32-turismo.webp" alt="Lancha Oceanic 32 em passeio pela Baía de Guanabara" fetchpriority="high"><div class="atlas-segment-hero__veil"></div><div class="atlas-segment-hero__content"><a href="/" class="atlas-back">← Voltar ao início</a><h1>Experiências no mar.</h1><p>Passeios, experiências exclusivas para grupos e apoio a eventos aquáticos com embarcações da Ulysses.</p><a class="atlas-segment-button" href="#roteiros">Conhecer roteiros</a></div></section><section class="atlas-segment-routes" id="roteiros"><div><h2>Destinos e roteiros.</h2><p>Conheça alguns dos destinos apresentados pela Ulysses. A definição de roteiro, duração e disponibilidade é alinhada diretamente com a equipe.</p></div><ul>${routes.map((route) => `<li>${route}</li>`).join("")}</ul></section><section class="atlas-segment-fleet atlas-segment-fleet--tourism" id="frota"><div class="atlas-segment-heading"><h2>Embarcações para Turismo.</h2><p>Opções para passeios, experiências exclusivas e grupos na Baía de Guanabara.</p></div><div class="atlas-segment-fleet__grid">${vessels.map((vessel) => renderFleetCard(vessel, "tourism")).join("")}</div></section><section class="atlas-segment-experience"><img src="/img/ulysses/atlas/hero-fleet.webp" alt="Frota Ulysses navegando na Baía de Guanabara" loading="lazy"><div><h2>Uma experiência construída para o seu grupo.</h2><p>Compartilhe sua ideia com a equipe Ulysses para alinhar embarcação, destino e apoio necessários.</p><a class="atlas-segment-button atlas-segment-button--dark" href="#contato">Planejar experiência</a></div></section>${renderContact()}</main>`;
}

export function renderSegmentPage(segment: Segment): string {
  return segment === "tourism" ? renderTourismPage() : renderOperationPage();
}
