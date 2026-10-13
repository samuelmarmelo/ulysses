/* Mosaico em movimento do Hero da ULOG: 4 faixas de miniaturas reais (pessoas, operações e base). Contrato: DecorativeTile. */
import { ULOG_PHOTO_BASE, type DecorativeTile } from "../contracts/ulog.contract";

const tile = (name: string): DecorativeTile => ({ src: `${ULOG_PHOTO_BASE}mosaico/${name}.webp`, width: 400, height: 300 });

export const ULOG_HERO_MOSAIC: readonly (readonly DecorativeTile[])[] = [
  ["colaborador-uniformizado-no-cais-01", "caminhao-munck-com-bote-vista-aerea-01", "colaborador-manutencao-de-ancora-na-oficina-02", "operacao-de-munck-no-cais-vista-aerea-02", "colaborador-com-epi-na-oficina-da-base-01", "embarcacao-ulysses-junto-ao-galpao-02"].map(tile),
  ["equipe-na-operacao-com-boia-de-sinalizacao-01", "icamento-de-bote-com-munck-no-cais-02", "colaborador-uniformizado-no-galpao-da-base-01", "caminhao-munck-com-bote-na-carroceria-05", "vista-aerea-superior-da-base-ulog-14", "colaborador-junto-a-boia-vermelha-de-sinalizacao-02"].map(tile),
  ["embarcacao-ulysses-sobre-carreta-na-base-02", "colaborador-uniformizado-no-cais-03", "caminhao-munck-icando-bote-em-area-gramada-02", "estacoes-de-trabalho-do-escritorio-01", "icamento-bote-entre-caminhoes", "colaborador-manutencao-de-ancora-na-oficina-07"].map(tile),
  ["operacao-de-munck-no-cais-vista-aerea-01", "colaborador-com-epi-na-oficina-da-base-02", "caminhao-munck-com-bote-vista-aerea-03", "colaborador-uniformizado-no-galpao-da-base-04", "prancha-inclinada-na-movimentacao-de-embarcacao-05", "area-coberta-de-convivencia-da-base-02"].map(tile),
];
