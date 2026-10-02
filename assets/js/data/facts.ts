/* ══════════════════════════════════════════════════════════════
   FATOS INSTITUCIONAIS — dados derivados, nunca inventados
   Uso: renderFactsStrip(buildInstitutionalFacts())
   Contagens vêm de fleet.ts e services.ts: atualizar os dados
   de origem atualiza a faixa automaticamente.
══════════════════════════════════════════════════════════════ */
import { fleet } from "./fleet";
import { operationServices } from "./services";

export type Fact = { value: string; label: string; icon: string };

export function buildInstitutionalFacts(): Fact[] {
  const facts: Fact[] = [{ value: "2013", label: "Ano de fundação", icon: "calendar" }];

  const fleetCount = fleet?.length ?? 0;
  if (fleetCount > 0) facts.push({ value: String(fleetCount), label: "Embarcações próprias", icon: "ship" });

  const servicesCount = operationServices?.length ?? 0;
  if (servicesCount > 0) facts.push({ value: String(servicesCount), label: "Serviços marítimos", icon: "life-buoy" });

  facts.push({ value: "Niterói", label: "Base terrestre em Itaipu", icon: "map-pin" });

  return facts;
}
