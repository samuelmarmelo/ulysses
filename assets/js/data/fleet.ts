export type FleetSegment = "operation" | "tourism";

export interface FleetVessel {
  slug: string;
  name: string;
  category: string;
  image: string;
  application: string;
  segments: FleetSegment[];
  tourismImage?: string;
  tourismApplication?: string;
  specs: Array<[string, string]>;
}

export const fleet: FleetVessel[] = [
  { slug: "bote-caveirao", name: "Bote Caveirão", category: "Embarcação", image: "/img/ulysses/atlas/bote-caveirao.webp", application: "Embarcação compacta para apoio operacional de resposta ágil.", segments: ["operation"], specs: [["Comprimento total", "7,20 m"], ["Boca", "2,70 m"], ["Motor", "Hidea 40 HP"], ["Casco", "PEAD"]] },
  { slug: "dona-laura-viii", name: "Dona Laura VIII", category: "Embarcação", image: "/img/ulysses/atlas/dona-laura-viii.webp", application: "Embarcação dedicada ao transporte de passageiros em operação costeira.", segments: ["operation"], specs: [["Capacidade", "9 passageiros"], ["Comprimento", "8,40 m"], ["Boca", "2,50 m"]] },
  { slug: "oceanic-32", name: "Lancha Oceanic 32", category: "Embarcação", image: "/img/ulysses/atlas/revision/oceanic32-turismo.webp", application: "Lancha para apoio de passageiros e deslocamentos operacionais.", segments: ["operation", "tourism"], tourismImage: "/img/ulysses/atlas/revision/oceanic32-turismo.webp", tourismApplication: "Lancha para passeios, experiências exclusivas e navegação pelo litoral carioca.", specs: [["Comprimento", "9,75 m / 32 pés"], ["Capacidade", "15 passageiros"], ["Boca", "3,40 m"], ["Motor", "Mercedes 352"]] },
  { slug: "mascote", name: "Mascote", category: "Traineira", image: "/img/ulysses/atlas/mascote.webp", application: "Traineira com área de convés livre para operações com equipamentos e equipes.", segments: ["operation", "tourism"], tourismApplication: "Traineira para passeios e experiências de grupos na Baía de Guanabara.", specs: [["Comprimento", "15,00 m"], ["Convés livre", "12 × 6 m"], ["Boca", "4,92 m"], ["Arqueação bruta", "32,0"]] },
  { slug: "rinter-ii", name: "Rinter II", category: "Traineira", image: "/img/ulysses/atlas/rinter-ii.webp", application: "Traineira para apoio integrado, com convés livre e capacidade operacional ampliada.", segments: ["operation"], specs: [["Comprimento", "15,67 m"], ["Convés livre", "12 × 6 m"], ["Boca", "4,92 m"], ["Motor", "150 HP"]] },
  { slug: "sd-ceara", name: "SD Ceará", category: "Embarcação", image: "/img/ulysses/atlas/sd-ceara.webp", application: "Embarcação em fibra para mobilização de equipes e apoio marítimo.", segments: ["operation", "tourism"], tourismApplication: "Embarcação para passeios de grupos e experiências de navegação na região.", specs: [["Comprimento", "11,70 m"], ["Capacidade", "24 passageiros"], ["Boca", "3,46 m"], ["Calado", "0,45 m"], ["Casco", "Fibra"]] },
  { slug: "caveirao-ii", name: "Caveirão II", category: "Traineira", image: "/img/ulysses/atlas/caveirao-ii.webp", application: "Traineira em fibra com perfil de apoio operacional na Baía.", segments: ["operation"], specs: [["Comprimento", "11,70 m"], ["Boca", "3,46 m"], ["Calado", "0,45 m"], ["Casco", "Fibra"], ["Capacidade", "24 passageiros"]] },
  { slug: "ulysses-iii", name: "Ulysses III", category: "Traineira", image: "/img/ulysses/atlas/revision/ulysses-iii-2026.webp", application: "Traineira com capacidade de transporte para operações de maior escala.", segments: ["operation", "tourism"], tourismApplication: "Traineira para experiências e passeios de grupos com capacidade de até 60 passageiros.", specs: [["Comprimento", "15,10 m"], ["Capacidade", "Até 60 passageiros"]] },
  { slug: "ulysses-iv", name: "Ulysses IV", category: "Embarcação", image: "/img/ulysses/atlas/ulysses-iv.webp", application: "Embarcação de apoio com capacidade combinada para carga e passageiros.", segments: ["operation"], specs: [["Comprimento", "14 m"], ["Largura", "5 m"], ["Capacidade de carga", "10 t"], ["Capacidade", "27 passageiros"], ["Motor", "Mercedes-Benz 6 cilindros"]] },
  { slug: "ulysses-v", name: "Ulysses V", category: "Embarcação", image: "/img/ulysses/atlas/ulysses-v.webp", application: "Apoio logístico rápido e transporte de passageiros para mobilizações ágeis.", segments: ["operation"], specs: [["Comprimento", "22 pés"], ["Capacidade", "6 passageiros + 1 tripulante"], ["Motor", "Yamaha 90 HP, 4 tempos"]] },
];

export const getVessel = (slug: string): FleetVessel | undefined => fleet.find((vessel) => vessel.slug === slug);
export const fleetBySegment = (segment: FleetSegment): FleetVessel[] => fleet.filter((vessel) => vessel.segments.includes(segment));
