/* Atlas Náutico – homepage reduzida à escolha entre Operação, ULOG e Turismo (Turismo por último a pedido do cliente, 2026-11-26). */
import { renderSiteHeader } from "./site-header";
import { renderSiteFooter } from "./site-footer";
import { getIcon } from "../utils/icons";

export function renderLandingPage(): string {
  return `${renderSiteHeader("home")}<main id="conteudo"><section class="atlas-hero" id="inicio"><img class="atlas-hero__image" src="/img/ulysses/atlas/hero-fleet-v7.webp" alt="Frota Ulysses reunida, com a Ulysses III reformada, navegando na Baía de Guanabara" width="1920" height="1082" fetchpriority="high"><div class="atlas-hero__veil"></div><div class="atlas-hero__copy"><h1>Ulysses Apoio Marítimo: Operação Marítima e Turismo.</h1><p class="atlas-hero__lede">Escolha a frente de atuação para conhecer soluções, embarcações e possibilidades de atendimento.</p><div class="atlas-hero__choices"><a href="/operacao/"><span>Ulysses Comercial</span><strong>Operação Marítima</strong><small>Conhecer soluções${getIcon("arrow-right", 16, "u-btn-icone")}</small></a><a href="/ulog-apoio-terrestre/"><span>ULOG</span><strong>Logística Terrestre</strong><small>Conhecer a ULOG${getIcon("arrow-right", 16, "u-btn-icone")}</small></a><a href="/turismo/"><span>Turismo</span><strong>Experiência no mar</strong><small>Conhecer roteiros${getIcon("arrow-right", 16, "u-btn-icone")}</small></a></div></div></section></main>${renderSiteFooter()}`;
}
