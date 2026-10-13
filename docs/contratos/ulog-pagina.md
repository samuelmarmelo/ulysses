# Contrato da página ULOG

> Fonte da verdade: `assets/js/contracts/ulog.contract.ts`.
> Dados: `assets/js/data/ulog-*.ts`. Componentes: `assets/js/components/`.
> Toda mudança de formato começa no contrato; o TypeScript aponta os pontos que precisam acompanhar.

## 1. Princípios

1. **Um formato por dado.** Serviço, etapa, foto de galeria e foto com legenda têm um tipo cada no contrato. Componentes não redeclaram tipos.
2. **Guarda de entrada obrigatória.** Todo componente filtra a entrada com o validador do contrato (`validList(itens, isValidX)`). Item inválido some; lista vazia devolve `""` e a seção inteira não é renderizada (Safe Widget).
3. **Categorias fechadas.** A galeria aceita só as categorias declaradas em `UlogPhotoCategory`. Texto livre não entra.
4. **Nada inventado.** Títulos, descrições e legendas descrevem apenas o que as fotos mostram ou o que já estava aprovado na página. Sem números, certificações, clientes ou promessas.
5. **Componentes genéricos, dados específicos.** `photo-gallery`, `process-steps`, `responsive-image` e `lightbox` não conhecem a ULOG; recebem dados e rótulos por parâmetro e podem ser usados em qualquer página.

## 2. Tipos

| Tipo | Campos | Regras do validador |
|---|---|---|
| `ResponsiveImage` | `src`, `srcSmall?`, `alt`, `width`, `height` | caminho absoluto `.webp` em minúsculas; `alt` com 10+ caracteres; dimensões positivas da versão grande |
| `UlogService` | `id`, `title` (≤60), `description` (≤220), `image` | imagem válida |
| `ProcessStep` | `id`, `title` (≤60), `description` (≤220), `image` | ordem do array = ordem exibida |
| `GalleryPhoto<C>` | `ResponsiveImage` + `id`, `category`, `caption` (≤70) | categoria precisa existir na lista de categorias |
| `CaptionedImage` | `ResponsiveImage` + `caption` (≤70) | — |
| `DecorativeTile` | `src`, `width`, `height` | miniatura decorativa sem `alt` (faixa inteira `aria-hidden`); faixa com menos de 2 itens válidos é descartada |

`validList` também descarta `id` repetido. `ulogPhoto(slug, alt, w, h)` monta a imagem a partir de `ULOG_PHOTO_BASE` com as duas larguras.

## 3. Imagens

- Pasta: `public/img/ulysses/ulog/`. Cada foto existe em duas versões: `<slug>.webp` (maior lado até 1600 px, ≤ 195 KB) e `<slug>-800.webp` (≤ 70 KB).
- Origem: acervo do cliente `Fotos ULOG - organizadas/WEBP` (lossless, orientação aplicada). Conversão: `python scripts/prepare-ulog-photos.py "<acervo>" public/img/ulysses/ulog`. Dimensões finais em `scripts/ulog-photos-manifest.json`.
- Slugs descritivos em português, prefixo `ulog-`, sem acento.
- **Privacidade (LGPD):** placa de veículo legível é pixelizada nas duas versões antes do commit (recorte → 5×3 px → ampliação `NEAREST`). Feito em `ulog-icamento-bote-entre-caminhoes` e `ulog-icamento-bote-equipe-caminhoes`. Fotos com marca d'água de terceiros, carimbo de GPS ou caminhão de terceiro com marca em destaque não entram.
- Primeira dobra: nenhuma foto nova entra no Hero; todas usam `loading="lazy"` e `decoding="async"`.

## 4. Seções e componentes

| Ordem | Seção | Dados | Componente |
|---|---|---|---|
| 1 | Hero com mosaico em movimento | `ulog-hero-mosaic.ts` | `ulog-page.ts` + `photo-marquee.ts` |
| 2 | Estrutura em Itaipu | `ulog-fleet.ts` | `ulog-page.ts` (inalterado) |
| 3 | Serviços com foto | `ulog-services.ts` | `ulog-page.ts` + `responsive-image.ts` |
| 4 | Da base ao cais | `ulog-process.ts` | `process-steps.ts` |
| 5 | Equipe em campo | `ulog-team.ts` | `ulog-page.ts` + `responsive-image.ts` |
| 6 | A base por dentro (galeria) | `ulog-photos.ts` | `photo-gallery.ts` + `lightbox.ts` |
| 7 | Escritório (editorial) | — | `ulog-page.ts` (inalterado) |
| 8 | Contato | `site-config.ts` | `ulog-page.ts` (inalterado) |

A galeria antiga "Operação em terra" (`ULOG_GALLERY_ENABLED = false`) segue desligada como soft delete.

## 5. Comportamento interativo

- **Filtro da galeria:** botões com `aria-pressed`; itens fora do filtro recebem `hidden`; uma região `aria-live="polite"` anuncia a quantidade. Sem JavaScript, todas as fotos aparecem e os botões ficam ocultos.
- **Lightbox:** `<dialog>` nativo, aberto por botões `[data-lightbox]` do mesmo grupo. Teclas ← e → navegam só entre as fotos visíveis, Esc fecha, o foco volta ao botão de origem e o scroll do corpo fica travado enquanto aberto. Gesto de arrastar navega no celular.
- **Mosaico do Hero:** 4 faixas em loop (conjunto duplicado, 0 → -50%), velocidades por `:nth-child` (sem `style` inline por causa da CSP). Botão pausar/retomar com `aria-pressed`; pausa automática fora da tela.
- `prefers-reduced-motion` desliga transições e o movimento do mosaico.

## 6. Checklist de mudança

- [ ] Tipo novo ou campo novo entrou primeiro no contrato.
- [ ] Dado passa no validador (conferir `alt`, dimensões e caminho).
- [ ] Foto nova convertida pelo script, nas duas versões, com placa pixelizada se houver.
- [ ] Texto sem informação inventada.
- [ ] Lista vazia testada: seção some sem erro no console.
- [ ] `pnpm run typecheck` e `pnpm run build` verdes.
