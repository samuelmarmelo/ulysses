/* Atlas Náutico – homepage reduzida à escolha entre Operação, Turismo e ULOG. */
import { renderSiteHeader } from "./site-header";
import { renderSiteFooter } from "./site-footer";
import { renderFactsStrip } from "./facts-strip";
import { buildInstitutionalFacts } from "../data/facts";

export function renderLandingPage(): string {
  return `${renderSiteHeader("home")}<main id="conteudo"><section class="atlas-hero" id="inicio"><img class="atlas-hero__image" src="/img/ulysses/atlas/hero-fleet.webp" alt="Frota Ulysses navegando na Baía de Guanabara" width="1920" height="822" fetchpriority="high"><div class="atlas-hero__veil"></div><div class="atlas-hero__copy"><h1>Ulysses Apoio Marítimo: Operação Marítima e Turismo.</h1><p class="atlas-hero__lede">Escolha a frente de atuação para conhecer soluções, embarcações e possibilidades de atendimento.</p><div class="atlas-hero__choices"><a href="/operacao/"><span>Comercial</span><strong>Operação Marítima</strong><small>Conhecer soluções</small></a><a href="/turismo/"><span>Turismo</span><strong>Experiência no mar</strong><small>Conhecer roteiros</small></a><a href="/ulog-apoio-terrestre/"><span>ULOG</span><strong>Logística Integrada</strong><small>Conhecer a ULOG</small></a></div>${renderFactsStrip(buildInstitutionalFacts(), { variant: "glass" })}</div></section></main>${renderSiteFooter()}`;
}
