/* Atlas Náutico – dados editoriais de Turismo confirmados na página institucional original. */

export type TourismDestination = {
  slug: string;
  name: string;
  image: string;
  alt: string;
  eyebrow: string;
  description: string;
};

export const tourismDestinations: TourismDestination[] = [
  {
    slug: "praia-vermelha",
    name: "Praia Vermelha",
    image: "/img/ulysses/atlas/tourism/praia-vermelha.webp",
    alt: "Praia Vermelha vista a partir do mar",
    eyebrow: "Destino 01",
    description: "Um refúgio de mar aberto para desacelerar e aproveitar a paisagem.",
  },
  {
    slug: "arquipelago-das-cagarras",
    name: "Arquipélago das Cagarras",
    image: "/img/ulysses/atlas/tourism/cagarras.webp",
    alt: "Arquipélago das Cagarras visto em passeio de barco",
    eyebrow: "Destino 02",
    description: "Ilhas e horizonte amplo para uma experiência de navegação memorável.",
  },
  {
    slug: "urca",
    name: "Urca",
    image: "/img/ulysses/atlas/tourism/urca.webp",
    alt: "Paisagem da Urca vista em passeio pela Baía de Guanabara",
    eyebrow: "Destino 03",
    description: "A paisagem carioca encontra o mar em uma rota de grande identidade visual.",
  },
  {
    slug: "rio-branco",
    name: "Rio Branco",
    image: "/img/ulysses/atlas/tourism/rio-branco.webp",
    alt: "Rio Branco visto a partir da água",
    eyebrow: "Destino 04",
    description: "Uma parada para contemplar a costa e viver o ritmo tranquilo da navegação.",
  },
  {
    slug: "adao-eva",
    name: "Adão e Eva",
    image: "/img/ulysses/atlas/tourism/adao-eva.webp",
    alt: "Praia de Adão e Eva vista do mar",
    eyebrow: "Destino 05",
    description: "Águas abrigadas e uma atmosfera especial para compartilhar com seu grupo.",
  },
  {
    slug: "itaipu",
    name: "Itaipu",
    image: "/img/ulysses/atlas/tourism/itaipu.webp",
    alt: "Itaipu vista durante um passeio de barco",
    eyebrow: "Destino 06",
    description: "Natureza, mar e litoral de Niterói em uma experiência feita sob medida.",
  },
];
