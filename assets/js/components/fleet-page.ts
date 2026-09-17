import { fleet } from "../data/fleet";
import { renderFleetGrid } from "./fleet-grid";
import { renderSiteFooter } from "./site-footer";
import { renderSiteHeader } from "./site-header";

export function renderFleetPage(): string {
  return `${renderSiteHeader("fleet")}<main id="conteudo"><section class="atlas-fleet atlas-fleet--catalog" id="frota"><div class="atlas-fleet__heading"><h1>Frota completa.</h1><p>Conheça as embarcações da Ulysses e acesse os detalhes de cada uma.</p></div>${renderFleetGrid(fleet)}</section></main>${renderSiteFooter()}`;
}
