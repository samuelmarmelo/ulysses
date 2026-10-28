/* Serviços da ULOG exibidos em "Apoio à mobilização". Textos aprovados; fotos reais do acervo da base. Contrato: UlogService. */
import { ulogPhoto, type UlogService } from "../contracts/ulog.contract";

export const ULOG_SERVICES: readonly UlogService[] = [
  {
    id: "armazenamento",
    title: "Armazenamento de equipamentos",
    description: "Espaço de apoio para organizar equipamentos antes da mobilização das operações marítimas.",
    image: ulogPhoto("ulog-boias-sinalizacao-galpao", "Boias de sinalização amarelas embaladas e armazenadas no galpão da base ULOG", 1200, 1600),
  },
  {
    id: "transporte-terrestre",
    title: "Transporte terrestre",
    description: "Apoio ao deslocamento terrestre de equipamentos e recursos entre a base e os pontos de operação.",
    image: ulogPhoto("ulog-caminhao-munck-bote-carroceria", "Caminhão munck com bote inflável içado sobre a carroceria, pronto para o transporte", 1600, 1200),
  },
  {
    id: "apoio-terrestre",
    title: "Apoio terrestre",
    description: "Suporte em terra para preparar recursos e conectar a rotina da base às necessidades da operação.",
    // ARQUIVADO 2026-10-28 (foto do cliente: Triton descarregando no estaleiro): image: ulogPhoto("ulog-embarcacao-ulysses-carreta-base", "Colaborador prepara uma lancha Ulysses sobre a carreta no pátio da base", 1360, 1020),
    image: ulogPhoto("ulog-triton-descarga-estaleiro", "Picape Ulysses de operações marítimas junto ao navio enquanto a equipe de macacão laranja leva caixas pela escada de embarque", 1280, 1599),
  },
  {
    id: "suporte-logistico",
    title: "Suporte logístico",
    // ARQUIVADO 2026-10-26: description "Organização logística para mobilização e preparação das operações marítimas da Ulysses."
    // 2026-10-26: rancho = alimentação levada da terra aos navios (informação do cliente).
    description: "Organização logística das operações e entrega de rancho (alimentação) da terra aos navios, com veículos em terra e embarcações de apoio.",
    // ARQUIVADO 2026-10-28 (foto do cliente: entrega de rancho): image: ulogPhoto("ulog-prancha-embarcacao-motor-popa", "Embarcação com motor de popa fixada em caminhão prancha durante a movimentação na base", 1600, 1200),
    image: ulogPhoto("ulog-rancho-embarcacao-noite", "Embarcação de apoio carregada à noite com caixas, engradados de verduras e mantimentos de rancho para os navios", 1090, 1200),
  },
];
