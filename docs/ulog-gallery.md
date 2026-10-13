# Galeria da operação terrestre (ULOG)

> **Status: desligada desde 2026-10-05** a pedido do cliente. A constante `ULOG_GALLERY_ENABLED = false` em `assets/js/components/ulog-page.ts` tira a seção da página. Componente, dados (`ulog-gallery.ts`), fotos e CSS permanecem intactos; para reativar, troque a constante para `true`.

A seção **Operação em terra**, com o título "Mobilização que começa na base.", fica entre os serviços e o bloco editorial da página `/ulog-apoio-terrestre/`. Ela mostra registros reais de transporte, içamento e preparação de embarcações.

## Componentes

- `assets/js/components/media-mosaic.ts` exporta `renderMediaMosaic(items, label)`. É um mosaico reutilizável e independente de página. Itens sem `src`, `alt` ou dimensões são descartados. Sem itens válidos, retorna string vazia e a seção inteira não é renderizada (widget seguro).
- `assets/js/data/ulog-gallery.ts` contém os itens da galeria (`src`, `alt`, `caption`, `width`, `height`). A orientação é calculada pelas dimensões: paisagem ocupa 2 colunas e retrato 1. A ordem alterna paisagem/retrato para fechar as linhas.
- O CSS do mosaico fica em `assets/css/atlas.css` (`.atlas-media-mosaic*`), para poder ser reutilizado em outras páginas. O CSS da seção fica em `assets/css/ulog.css` (`.atlas-ulog-gallery`).

## Layout

- Desktop: grade de 3 colunas com linhas de `clamp(220px, 26vw, 420px)` e `object-fit: cover`. Nos retratos, `object-position` fica em `center 65%` para priorizar o assunto em vez do céu.
- Até 760px: uma coluna; paisagem em 4:3 e retrato em 4:5.
- Legenda sobreposta com gradiente escuro, em caixa alta.

## Imagens

Todas em WebP (qualidade 80, maior lado com até 1600px, metadados removidos), com nomes descritivos para SEO:

| Arquivo | Dimensões | Conteúdo |
|---|---|---|
| `ulog-caminhao-munck-transporte-bote-niteroi.webp` | 1600×1200 | Caminhão munck com bote içado |
| `ulog-icamento-bote-caminhao-munck-equipe.webp` | 1200×1600 | Equipe acompanhando o içamento |
| `ulog-carregamento-bote-caminhao-munck-ulysses-open.webp` | 1200×1600 | Carregamento ao lado da Ulysses Open |
| `ulog-lancha-gurys-carreta-cais-mobilizacao.webp` | 1600×900 | Lancha Gurys na carreta, no cais |

**Privacidade:** placas de veículos legíveis devem ser pixelizadas antes da publicação. A placa do caminhão em `ulog-icamento-bote-caminhao-munck-equipe.webp` foi pixelizada a partir do JPG original. Para repetir o processo com o sharp: recorte a região da placa, reduza para 5×3 px, amplie com o kernel `nearest` e faça o composite na imagem. Use pipelines separados, porque o sharp só aplica o último `resize` de cada pipeline.

Para adicionar uma foto: converta para WebP, salve em `public/img/ulysses/atlas/` e acrescente um item em `ULOG_GALLERY`, mantendo a alternância de orientação.

## 2026-10-13 — Substituída pela galeria "A base por dentro"

A página ULOG ganhou a seção "A base por dentro", com galeria filtrável e lightbox (`components/photo-gallery.ts` + `components/lightbox.ts`, dados em `data/ulog-photos.ts`). Esta galeria antiga continua desligada como soft delete. Contrato e regras de imagem em `docs/contratos/ulog-pagina.md`.
