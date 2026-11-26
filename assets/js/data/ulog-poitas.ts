/* Serviço "Fabricação e lançamento de poitas" da ULOG (pedido do cliente, 2026-10-26).
   Texto só com o que o cliente informou: poitas de concreto fabricadas sob encomenda, conforme demanda e modelo, e lançadas pela equipe.
   Fotos das etapas enviadas pelo cliente em 2026-11-26 ("foto da poita na base e no lançamento").
   Foto ausente ou inválida = card só com texto (Safe Widget). */
import { ULOG_PHOTO_BASE, ulogPhoto, type ResponsiveImage } from "../contracts/ulog.contract";

export interface UlogPoitaStep {
  id: string;
  title: string;
  description: string;
  image?: ResponsiveImage;
}

export const ULOG_POITAS_INTRO =
  "Fabricamos poitas de concreto sob encomenda, conforme a demanda e o modelo definidos para cada operação, e fazemos o lançamento no local.";

export const ULOG_POITAS_STEPS: readonly UlogPoitaStep[] = [
  {
    id: "fabricacao",
    title: "Fabricação sob encomenda",
    description: "Poitas de concreto produzidas de acordo com a demanda e o modelo de cada operação.",
    // Recorte 16:10 (formato do card) da foto do cliente, que tem 736 px de largura (menor que 800): sem srcSmall, para o srcset não anunciar uma largura falsa.
    image: {
      src: `${ULOG_PHOTO_BASE}ulog-poitas-concreto-formas-fabricacao-base.webp`,
      alt: "Poitas de concreto recém-moldadas em formas de madeira, com alças de ferro, na base da ULOG",
      width: 736,
      height: 460,
    },
  },
  {
    id: "lancamento",
    title: "Lançamento",
    description: "A equipe da Ulysses faz o lançamento no local da operação.",
    image: ulogPhoto("ulog-poita-concreto-lancamento-bote-equipe", "Equipe da Ulysses com poitas de concreto a bordo de um bote, pronta para o lançamento no mar", 1200, 750),
  },
];
