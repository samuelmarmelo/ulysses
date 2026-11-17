/* Atlas Náutico – diferenciais de Operação com textos institucionais preservados e imagens do acervo oficial. */
import type { ContentCard } from "../components/content-card-grid";

export const operationDifferentials: ContentCard[] = [
  {
    slug: "logistica-integrada",
    name: "Logística integrada",
    image: "/img/ulysses/atlas/operation-differentials/logistica-integrada.webp",
    alt: "Embarcação utilizada em operação de transporte marítimo",
    eyebrow: "Diferencial 01",
    description: "Coordenação de diferentes recursos em uma única operação.",
  },
  {
    slug: "frota-propria",
    name: "Frota própria",
    // 2026-10-26: foto da frota reunida, a mesma da Hero da home (pedido do cliente).
    // ARQUIVADO 2026-10-26: image "/img/ulysses/atlas/operation-differentials/frota-propria.webp", alt "Embarcação Ulysses em atividade de apoio marítimo".
    // ARQUIVADO 2026-11-17 (nova foto da Hero enviada pelo cliente): image "/img/ulysses/atlas/hero-fleet-v5.webp".
    // ARQUIVADO 2026-11-17 (versão ampliada da mesma foto): image "/img/ulysses/atlas/hero-fleet-v6.webp".
    image: "/img/ulysses/atlas/hero-fleet-v7.webp",
    alt: "Frota Ulysses reunida navegando na Baía de Guanabara",
    eyebrow: "Diferencial 02",
    description: "Embarcações adequadas a diferentes escalas de mobilização.",
  },
  {
    // 2026-10-26: o card deixou de ser "Estrutura terrestre" (pedido do cliente). Foto atual mantida até o cliente enviar a da equipe especializada.
    // ARQUIVADO 2026-10-26: slug "estrutura-terrestre", name "Estrutura terrestre", description "Base de apoio para organização, equipamentos e equipes."
    slug: "equipe-multidisciplinar",
    name: "Equipe multidisciplinar",
    image: "/img/ulysses/atlas/operation-differentials/estrutura-terrestre.webp",
    alt: "Equipe reunida em embarcação Ulysses",
    eyebrow: "Diferencial 03",
    description: "Equipe especializada, com 20 anos de operações marítimas.",
  },
  {
    slug: "conhecimento-local",
    name: "Conhecimento local",
    // Foto atual mantida até o cliente enviar a de área assoreada / navegação difícil.
    image: "/img/ulysses/atlas/operation-differentials/conhecimento-local.webp",
    alt: "Atividade marítima em embarcação Ulysses na Baía de Guanabara",
    eyebrow: "Diferencial 04",
    // ARQUIVADO 2026-10-26: description "Experiência construída nas operações da Baía de Guanabara."
    description: "Adentramos locais da Baía de Guanabara onde ninguém navega, como áreas assoreadas e de navegação difícil.",
  },
];
