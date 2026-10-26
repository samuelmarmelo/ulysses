/* Etapas "Da base ao cais" da ULOG, na ordem exibida. Cada etapa descreve o que a foto mostra. Contrato: ProcessStep. */
import { ulogPhoto, type ProcessStep } from "../contracts/ulog.contract";

export const ULOG_PROCESS: readonly ProcessStep[] = [
  // AGUARDANDO FOTO (2026-10-26, pedido do cliente): reunião de segurança com Michel e Bruno falando e a equipe assistindo.
  // Quando a foto chegar (WebP em public/img/ulysses/ulog/), ativar como primeira etapa:
  // {
  //   id: "planejamento",
  //   title: "Planejamento de operações",
  //   description: "Reunião de operação antecipada com a equipe, com foco em segurança, antes de cada mobilização.",
  //   image: ulogPhoto("ulog-reuniao-operacao-antecipada", "<descrever a foto>", <largura>, <altura>),
  // },
  {
    id: "preparacao",
    title: "Preparação na base",
    description: "Equipamentos e acessórios revisados na oficina da base antes da mobilização.",
    image: ulogPhoto("ulog-manutencao-ancora-oficina", "Colaborador com capacete e uniforme refletivo faz a manutenção de uma âncora na oficina da base", 1200, 1600),
  },
  {
    id: "icamento",
    title: "Içamento e carregamento",
    description: "Embarcações içadas com caminhão munck e fixadas na carroceria para o transporte.",
    image: ulogPhoto("ulog-icamento-bote-entre-caminhoes", "Bote com motor de popa içado por guindaste munck entre dois caminhões no pátio", 1600, 1200),
  },
  {
    id: "transporte",
    title: "Transporte terrestre",
    description: "Deslocamento por terra entre a base e o ponto de operação.",
    image: ulogPhoto("ulog-caminhao-munck-bote-aerea", "Vista aérea de caminhão munck carregado com bote laranja e equipamentos à beira da baía", 1360, 1020),
  },
  {
    id: "entrega-cais",
    title: "Entrega no cais",
    description: "Descarga junto ao cais para que a embarcação siga para a operação.",
    image: ulogPhoto("ulog-icamento-bote-cais", "Vista aérea do içamento de um bote com munck no cais, com a equipe acompanhando a descarga", 1600, 1200),
  },
];
