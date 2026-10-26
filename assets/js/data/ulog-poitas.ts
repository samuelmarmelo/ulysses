/* Serviço "Fabricação e lançamento de poitas" da ULOG (pedido do cliente, 2026-10-26).
   Texto só com o que o cliente informou: poitas de concreto fabricadas sob encomenda, conforme demanda e modelo, e lançadas pela equipe.
   Fotos das etapas: aguardando o portfólio do cliente. Lista vazia = seção sem fotos (Safe Widget). */

export interface UlogPoitaStep {
  id: string;
  title: string;
  description: string;
}

export const ULOG_POITAS_INTRO =
  "Fabricamos poitas de concreto sob encomenda, conforme a demanda e o modelo definidos para cada operação, e fazemos o lançamento no local.";

export const ULOG_POITAS_STEPS: readonly UlogPoitaStep[] = [
  {
    id: "fabricacao",
    title: "Fabricação sob encomenda",
    description: "Poitas de concreto produzidas de acordo com a demanda e o modelo de cada cliente.",
  },
  {
    id: "lancamento",
    title: "Lançamento",
    description: "A equipe da Ulysses faz o lançamento da poita no ponto definido para a operação.",
  },
];
