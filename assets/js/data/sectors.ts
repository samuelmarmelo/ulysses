/* Setores atendidos — conteúdo do slide aprovado
   "Setores em que atuamos — Soluções adaptadas às necessidades de cada operação". */

export type Sector = {
  slug: string;
  name: string;
  icon: string;
  description: string;
};

export const operationSectors: Sector[] = [
  {
    slug: "oleo-e-gas",
    name: "Óleo e Gás",
    icon: "droplet",
    description: "Apoio a embarcações, equipes e materiais em operações do setor."
  },
  {
    slug: "construcao-naval",
    name: "Construção Naval",
    icon: "wrench",
    description: "Suporte logístico e marítimo a estaleiros e obras navais."
  },
  {
    slug: "apoio-portuario",
    name: "Apoio Portuário",
    icon: "crane",
    description: "Transporte e apoio em áreas portuárias da Baía de Guanabara."
  },
  {
    slug: "engenharia",
    name: "Engenharia",
    icon: "helmet",
    description: "Mobilização de recursos para projetos e serviços técnicos no mar."
  },
  {
    slug: "turismo-nautico",
    name: "Turismo Náutico",
    icon: "sailboat",
    description: "Passeios e experiências com a frota própria da Ulysses."
  }
];
