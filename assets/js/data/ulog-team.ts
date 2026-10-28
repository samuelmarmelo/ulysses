/* Registros da equipe em campo (seção "Equipe em campo"). Contrato: CaptionedImage. */
import { ulogPhoto, type CaptionedImage } from "../contracts/ulog.contract";

export const ULOG_TEAM: readonly CaptionedImage[] = [
  // ARQUIVADO 2026-10-16 a pedido do cliente: { ...ulogPhoto("ulog-colaborador-uniformizado-galpao", "Colaborador de capacete e macacão com faixas refletivas em frente aos botes guardados no galpão", 1200, 1600), caption: "Galpão de embarcações" },
  // ARQUIVADO 2026-10-16 a pedido do cliente: { ...ulogPhoto("ulog-colaborador-epi-oficina", "Colaborador com capacete e macacão refletivo na oficina da base", 1200, 1600), caption: "Oficina da base" },
  { ...ulogPhoto("ulog-equipe-boia-sinalizacao", "Equipe com uniforme Ulysses e colete salva-vidas junto a uma boia de sinalização vermelha", 1200, 1600), caption: "Sinalização náutica" },
  // ARQUIVADO 2026-10-28 (foto atualizada enviada pelo cliente): { ...ulogPhoto("ulog-colaborador-boia-vermelha", "Colaborador com colete salva-vidas trabalha sobre uma boia de sinalização vermelha na baía", 1200, 1600), caption: "Manutenção de sinalização" }, // 2026-10-26: legenda pedida pelo cliente (antes "Operação na boia"); foto será trocada pela atualizada.
  { ...ulogPhoto("ulog-manutencao-boia-amarela", "Técnico de capacete e colete salva-vidas faz a manutenção dos equipamentos de uma boia de sinalização amarela no mar", 1200, 1600), caption: "Manutenção de sinalização" },
];
