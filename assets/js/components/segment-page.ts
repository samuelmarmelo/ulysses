import { fleetBySegment, type FleetSegment } from "../data/fleet";
import { escapeHtml } from "../utils/safe-widget";
import { renderSiteHeader } from "./site-header";

const segmentCopy: Record<FleetSegment, { title: string; lede: string; featureTitle: string; image: string; alt: string }> = {
  operation: {
    title: "Operação marítima integrada.",
    lede: "Frota própria, equipe experiente e suporte técnico para transporte, apoio logístico e serviços especializados na Baía de Guanabara.",
    featureTitle: "Embarcações para operar no mar.",
    image: "/img/ulysses/atlas/revision/operacao-plataforma.webp",
    alt: "Equipe Ulysses em atividade junto a uma unidade marítima",
  },
  tourism: {
    title: "Experiências no litoral carioca.",
    lede: "Passeios, experiências exclusivas e apoio a eventos aquáticos a partir de Jurujuba, Niterói.",
    featureTitle: "Embarcações para navegar com a Ulysses.",
    image: "/img/ulysses/atlas/revision/oceanic32-turismo.webp",
    alt: "Lancha Oceanic 32 em experiência de turismo náutico",
  },
};

function renderCard(segment: FleetSegment, vessel: ReturnType<typeof fleetBySegment>[number]): string {
  const context = segment === "tourism" ? vessel.tourismApplication ?? vessel.application : vessel.application;
  return `<a class="atlas-card" href="/frota/${escapeHtml(vessel.slug)}/"><figure><img src="${escapeHtml(segment === "tourism" && vessel.tourismImage ? vessel.tourismImage : vessel.image)}" alt="Embarcação ${escapeHtml(vessel.name)}" loading="lazy" decoding="async"></figure><div class="atlas-card__body"><div class="atlas-card__meta"><span>${escapeHtml(vessel.category)}</span><span>${segment === "tourism" ? "TURISMO" : "OPERAÇÃO"}</span></div><h3>${escapeHtml(vessel.name)}</h3><p>${escapeHtml(context)}</p><div class="atlas-card__specs">${vessel.specs.slice(0, 2).map(([label, value]) => `<span><small>${escapeHtml(label)}</small>${escapeHtml(value)}</span>`).join("")}</div></div></a>`;
}

export function renderSegmentPage(segment: FleetSegment): string {
  const copy = segmentCopy[segment];
  const vessels = fleetBySegment(segment);
  const tourismDetails = segment === "tourism" ? `<section class="atlas-routes"><div><h2>Roteiros pelo litoral carioca.</h2><p>Conheça destinos apresentados pela Ulysses para experiências de navegação na região.</p></div><ul><li>Praia Vermelha</li><li>Arquipélago das Cagarras</li><li>Urca</li><li>Rio Branco</li><li>Adão e Eva</li><li>Itaipu</li></ul></section>` : "";
  return `${renderSiteHeader()}<main id="conteudo"><section class="atlas-segment-hero"><img src="${copy.image}" alt="${copy.alt}" fetchpriority="high"><div class="atlas-segment-hero__veil"></div><div><a class="atlas-back" href="/">← Voltar ao início</a><h1>${copy.title}</h1><p>${copy.lede}</p><a class="atlas-button" href="#embarcacoes">Conheça as embarcações →</a></div></section>${tourismDetails}<section class="atlas-fleet atlas-segment-fleet" id="embarcacoes"><div class="atlas-fleet__heading"><h2>${copy.featureTitle}</h2><p>${segment === "tourism" ? "As embarcações podem ser aplicadas a passeios, experiências exclusivas e eventos aquáticos." : "Conheça as embarcações disponíveis para apoio, transporte e serviços operacionais."}</p></div><div class="atlas-fleet-grid">${vessels.map((vessel) => renderCard(segment, vessel)).join("")}</div></section><section class="atlas-inline-cta"><div><h2>${segment === "tourism" ? "Vamos planejar sua experiência?" : "Sua operação começa com uma conversa."}</h2><p>${segment === "tourism" ? "Fale com a equipe para estruturar uma experiência compatível com o seu grupo." : "Conte com a Ulysses para estruturar uma resposta compatível com a sua demanda."}</p></div><a class="atlas-button atlas-button--light" href="https://wa.me/5521980306966" target="_blank" rel="noopener noreferrer">Falar com a Ulysses →</a></section></main>`;
}
