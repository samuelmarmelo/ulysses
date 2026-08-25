import { type FleetVessel } from "../data/fleet";
import { escapeHtml } from "../utils/safe-widget";

export type FleetGridVariant = "all" | "operation" | "tourism";

export function renderFleetGrid(vessels: FleetVessel[], variant: FleetGridVariant = "all"): string {
  return `<div class="atlas-fleet-grid">${vessels.map((vessel, index) => {
    const image = variant === "tourism" && vessel.tourismImage ? vessel.tourismImage : vessel.image;
    const application = variant === "tourism" && vessel.tourismApplication ? vessel.tourismApplication : vessel.application;
    const sequence = String(index + 1).padStart(2, "0");
    return `<a class="atlas-card" href="/frota/${escapeHtml(vessel.slug)}/"><figure><img src="${escapeHtml(image)}" alt="Embarcação ${escapeHtml(vessel.name)}" loading="lazy" decoding="async"></figure><div class="atlas-card__body"><div class="atlas-card__meta"><span>${escapeHtml(vessel.category)}</span><span>OP / ${sequence}</span></div><h3>${escapeHtml(vessel.name)}</h3><p>${escapeHtml(application)}</p><div class="atlas-card__specs">${vessel.specs.slice(0, 2).map(([label, value]) => `<span><small>${escapeHtml(label)}</small>${escapeHtml(value)}</span>`).join("")}</div></div></a>`;
  }).join("")}</div>`;
}
