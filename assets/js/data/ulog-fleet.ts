/* Veículos da ULOG exibidos na seção "Estrutura em Itaipu". Imagens com fundo transparente. */
export interface UlogVehicle {
  src: string;
  alt: string;
  name: string;
  description: string;
  width: number;
  height: number;
}

export const ULOG_FLEET: readonly UlogVehicle[] = [
  {
    src: "/img/ulysses/atlas/ulog-carro-3d.webp",
    alt: "Picape Fiat Strada com a identidade visual da ULOG Apoio Terrestre",
    name: "Fiat Strada",
    description: "Picape com a identidade ULOG, dedicada ao transporte terrestre e ao suporte logístico da base.",
    width: 1573,
    height: 1000,
  },
  {
    src: "/img/ulysses/atlas/ulog-triton-3d.webp",
    alt: "Picape Mitsubishi Triton com a identidade visual da Ulysses Apoio Marítimo",
    name: "Mitsubishi Triton",
    description: "Picape com a identidade Ulysses Apoio Marítimo, usada no apoio terrestre e no deslocamento de equipamentos entre a base e os pontos de operação.",
    width: 1677,
    height: 938,
  },
];
