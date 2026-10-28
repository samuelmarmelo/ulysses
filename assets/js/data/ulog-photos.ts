/* Galeria "A base por dentro" da ULOG: categorias fechadas e fotos reais do acervo. Contrato: GalleryPhoto / PhotoCategory. */
import { ulogPhoto, type GalleryPhoto, type PhotoCategory, type UlogPhotoCategory } from "../contracts/ulog.contract";

export const ULOG_PHOTO_CATEGORIES: readonly PhotoCategory<UlogPhotoCategory>[] = [
  { id: "operacoes", label: "Operações externas" },
  { id: "base", label: "Base e galpões" },
  { id: "escritorio", label: "Escritório" },
];

type Photo = GalleryPhoto<UlogPhotoCategory>;

function photo(id: string, category: UlogPhotoCategory, caption: string, alt: string, width: number, height: number): Photo {
  return { ...ulogPhoto(id, alt, width, height), id, category, caption };
}

export const ULOG_PHOTOS: readonly Photo[] = [
  photo("ulog-tambores-lubrificante-embarcacao", "operacoes", "Carga de lubrificantes", "Tambores e baldes de lubrificante paletizados no convés de uma embarcação de apoio, com a equipe a bordo", 1060, 1200), // 2026-10-28: foto do cliente.
  photo("ulog-caminhao-munck-bote-icado", "operacoes", "Bote içado para o transporte", "Caminhão munck com bote inflável suspenso sobre a carroceria e a equipe acompanhando no pátio", 1600, 1200),
  // ARQUIVADO 2026-10-16 a pedido do cliente: photo("ulog-base-vista-aerea-superior", "base", "A base vista de cima", "Vista aérea superior da base ULOG em Itaipu, com galpões cobertos em formato de U ao redor do pátio", 1360, 1020),
  photo("ulog-area-convivencia-base", "escritorio", "Área coberta de convivência", "Área coberta de convivência da base com mesa, cadeiras e churrasqueira ao lado do escritório", 1600, 1200),
  photo("ulog-munck-cais-aerea-guanabara", "operacoes", "Descarga junto à baía", "Vista aérea de caminhão munck e embarcações junto ao cais, com a água da baía em primeiro plano", 1360, 1020),
  // ARQUIVADO 2026-10-16 a pedido do cliente: photo("ulog-base-patio-galpoes-aerea", "base", "Pátio e galpões", "Vista aérea do pátio da base com galpões cobertos e carretas de embarcação", 1600, 1200),
  photo("ulog-escritorio-estacoes-trabalho", "escritorio", "Estações de trabalho", "Escritório da base com estações de trabalho e parede azul com a marca do Grupo UBM", 1600, 1200),
  photo("ulog-operacao-munck-cais-aerea", "operacoes", "Munck em operação no cais", "Vista aérea de caminhão munck descarregando bote laranja no cais, com o píer e a baía ao fundo", 1600, 1200),
  // ARQUIVADO 2026-10-26 a pedido do cliente ("não tem mais a Saveiro"): photo("ulog-picape-bote-patio", "base", "Picape e bote no pátio", "Picape branca com a marca Ulysses estacionada ao lado de um bote inflável no pátio da base", 1600, 1200),
  photo("ulog-icamento-bote-equipe-caminhoes", "operacoes", "Carregamento em equipe", "Equipe de macacão laranja acompanha o içamento de um bote com guindaste munck entre caminhões", 1600, 1200),
  photo("ulog-motor-popa-base", "base", "Manutenção de motores na base", "Embarcação com motor de popa Yamaha sobre carreta no pátio da base", 1020, 1360),
  photo("ulog-sala-reuniao-grupo-ubm", "escritorio", "Sala de reunião", "Sala administrativa com mesa de reunião e parede com as marcas Grupo UBM, Ulysses e ULOG", 1600, 1200),
  // ARQUIVADO 2026-10-16 a pedido do cliente: photo("ulog-detalhe-ancora-luvas", "base", "Manutenção de âncora", "Detalhe de mãos com luvas segurando uma âncora durante a manutenção na oficina", 1200, 1600),
];
