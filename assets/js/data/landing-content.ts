export type SectionKind = "hero" | "features" | "solutions" | "fleet-intro" | "vessel" | "structure" | "sectors" | "history" | "contact";

export interface LandingSection {
  id: string;
  kind: SectionKind;
  title: string;
  subtitle?: string;
  image: string;
  items?: string[];
  details?: Array<[string, string]>;
  specs?: Array<[string, string]>;
  description?: string;
}

export const sections: LandingSection[] = [
  { id: "inicio", kind: "hero", title: "Operações marítimas", subtitle: "conduzidas com inteligência operacional.", image: "/img/ulysses/hero.webp" },
  {
    id: "diferenciais",
    kind: "features",
    title: "Nossos diferenciais",
    subtitle: "Diferenciais que fortalecem nossa atuação.",
    description: "Mais do que disponibilizar embarcações, a Ulysses reúne estrutura, recursos e conhecimento operacional para atender diferentes demandas marítimas na Baía de Guanabara.",
    image: "/img/ulysses/diferenciais.webp",
    details: [
      ["Logística integrada", "Coordenação de diferentes serviços em uma única operação."],
      ["Frota própria", "Embarcações para diferentes aplicações operacionais."],
      ["Estrutura terrestre", "Base de apoio para mobilização, logística e suporte às operações."],
      ["Conhecimento da Baía de Guanabara", "Experiência operacional construída ao longo de anos de atuação na região."],
    ],
  },
  {
    id: "atuacao",
    kind: "solutions",
    title: "Como atuamos",
    subtitle: "Logística integrada",
    description: "A Ulysses centraliza diferentes soluções marítimas em uma única operação, reunindo recursos, embarcações e apoio técnico conforme a necessidade de cada projeto.\n\nEssa atuação proporciona maior integração entre as atividades e um único ponto de contato durante toda a execução.",
    image: "/img/ulysses/atuacao.webp",
    items: ["Transporte de passageiros", "Transporte de cargas", "Apoio marítimo", "Apoio ao mergulho", "Inspeções subaquáticas", "Batimetria", "Monitoramento ambiental", "Salvatagem", "Sinalização náutica"],
  },
  {
    id: "frota",
    kind: "fleet-intro",
    title: "Nossa frota",
    subtitle: "Embarcações para diferentes aplicações",
    description: "A frota da Ulysses permite atender operações de apoio marítimo, transporte de passageiros, apoio logístico e serviços técnicos, oferecendo flexibilidade para diferentes necessidades operacionais.",
    image: "/img/ulysses/frota.webp",
  },
  { id: "bote-caveirao", kind: "vessel", title: "Bote Caveirão", image: "/img/ulysses/bote-caveirao.webp", specs: [["Comprimento total", "7,20 m"], ["Boca", "2,70 m"], ["Motor", "Hidea 40 HP"], ["Casco", "PEAD"]] },
  { id: "dona-laura-viii", kind: "vessel", title: "Dona Laura VIII", image: "/img/ulysses/dona-laura-viii.webp", specs: [["Capacidade", "9 passageiros"], ["Comprimento", "8,40 m"], ["Boca", "2,50 m"]] },
  { id: "oceanic-32", kind: "vessel", title: "Lancha Oceanic 32", image: "/img/ulysses/oceanic-32.webp", specs: [["Comprimento", "9,75 m / 32 pés"], ["Capacidade", "15 passageiros"], ["Boca", "3,40 m"], ["Motor", "Mercedes 352"]] },
  { id: "mascote", kind: "vessel", title: "Mascote", subtitle: "Traineira", image: "/img/ulysses/mascote.webp", specs: [["Comprimento", "15,00 m"], ["Convés livre", "12 × 6 m"], ["Boca", "4,92 m"], ["Arqueação bruta", "32,0"], ["Calado", "0,60 m leve / 1,10 m carregado"]] },
  { id: "rinter-ii", kind: "vessel", title: "Rinter II", subtitle: "Traineira", image: "/img/ulysses/rinter-ii.webp", specs: [["Comprimento", "15,67 m"], ["Convés livre", "12 × 6 m"], ["Boca", "4,92 m"], ["Arqueação bruta", "32,0"], ["Motor", "150 HP"], ["Calado", "0,60 m leve / 1,10 m carregado"]] },
  { id: "sd-ceara", kind: "vessel", title: "SD Ceará", image: "/img/ulysses/sd-ceara.webp", specs: [["Comprimento", "11,70 m"], ["Capacidade", "24 passageiros"], ["Boca", "3,46 m"], ["Calado", "0,45 m"], ["Casco", "Fibra"]] },
  { id: "caveirao-ii", kind: "vessel", title: "Caveirão II", subtitle: "Traineira", image: "/img/ulysses/caveirao-ii.webp", specs: [["Comprimento", "11,70 m"], ["Boca", "3,46 m"], ["Calado", "0,45 m"], ["Casco", "Fibra"]] },
  { id: "ulysses-iii", kind: "vessel", title: "Ulysses III", subtitle: "Traineira", image: "/img/ulysses/ulysses-iii.webp", specs: [["Comprimento", "15,10 m"], ["Capacidade", "Até 60 passageiros"]] },
  { id: "ulysses-iv", kind: "vessel", title: "Ulysses IV", image: "/img/ulysses/ulysses-iv.webp", specs: [["Comprimento", "14 m"], ["Largura", "5 m"], ["Capacidade de carga", "10 t"], ["Motor", "Mercedes-Benz 6 cc aspirado"], ["Capacidade", "27 passageiros"]] },
  { id: "ulysses-open", kind: "vessel", title: "Ulysses Open", image: "/img/ulysses/ulysses-open.webp", specs: [["Comprimento", "5,40 m"], ["Capacidade", "6 passageiros"], ["Motor", "90 HP"], ["Navegação", "GPS / Sonda"]] },
  { id: "ulysses-v", kind: "vessel", title: "Ulysses V", image: "/img/ulysses/ulysses-v.webp", description: "Apoio logístico rápido e transporte de passageiros. Ideal para mobilizações rápidas.", specs: [["Comprimento", "22 pés"], ["Capacidade", "6 passageiros + 1 tripulante"], ["Motor", "Yamaha 90 HP, 4 tempos"]] },
  { id: "estrutura", kind: "structure", title: "Nossa estrutura terrestre", image: "/img/ulysses/estrutura.webp", description: "Base de apoio para integrar pessoas, cargas, equipamentos e embarcações com agilidade operacional." },
  { id: "setores", kind: "sectors", title: "Setores", image: "/img/ulysses/setores.webp", items: ["Óleo e Gás", "Construção Naval", "Apoio Portuário", "Engenharia", "Turismo Náutico"] },
  { id: "trajetoria", kind: "history", title: "Nossa trajetória", image: "/img/ulysses/trajetoria.webp", description: "Fundada em 2013, a Ulysses Apoio Marítimo consolidou sua atuação na Baía de Guanabara, reunindo conhecimento local, frota própria e suporte terrestre." },
  { id: "contato", kind: "contact", title: "Contato", image: "/img/ulysses/contato.webp", items: ["21 97015-3751", "21 98030-6966", "ulysses@ulyssesapoio.com.br", "Niterói — Rio de Janeiro", "ulyssesapoio.com.br"] },
];
