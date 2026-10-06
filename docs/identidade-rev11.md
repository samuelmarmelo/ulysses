# Identidade visual rev11

> **Revisão 2026-10-06:** a pedido do cliente, a cor principal voltou ao navy original (`#061d34` / `#001e3b` / `#0a2945`) e o gradiente oceano das seções escuras foi desligado (navy sólido). Tipografia, acentos aqua e molduras da rev11 permanecem. Os valores royal/índigo citados na tabela abaixo descrevem a rev11 como entregue em 2026-10-02 e ficam no histórico do git.


Atualização visual do site com base em `APT - ULYSSES 2026 rev11.pdf` (17 slides, 1920×1080, somente imagens rasterizadas, sem texto ou fontes embutidas). O Elementor **não** foi alterado nesta etapa.

## O que mudou

| Item | Antes (rev5 / Atlas) | Agora (rev11) |
| --- | --- | --- |
| Campo escuro | Navy `#00172e` / `#0a2945` | Índigo `#0a1952` e royal `#0d2a78` |
| Seções escuras | Cor sólida | Gradiente oceano: ciano `#00add7` no canto superior direito para índigo `#0a1952` no inferior esquerdo (slides de frota) |
| Títulos em fundo claro | Navy | Azul royal `#0d338c` (slides 1, 2, 4, 14, 17) |
| Títulos em fundo escuro | Branco | Gradiente aqua `#86c9dc` → `#f4fbfd` (slides 5–13, 16) |
| Fonte de títulos (h1, h2) | Montserrat 800 | Archivo Variable, itálico, 800, `font-stretch: 125%` |
| Corpo, h3, botões | Montserrat | Montserrat (sem mudança) |
| Fotos de embarcação | Recorte reto | Moldura aqua de 3 px, raio 22 px, brilho ciano |
| Transição do herói | Corte reto | Curva branca (recorte dos slides 1 e 12) |
| `theme-color` | 4 valores diferentes | `#10267a` em todas as 17 páginas |

Cores amostradas por pixel nos slides 1, 2, 5 e 17. A fonte original do PDF é desconhecida (arquivo rasterizado). Archivo Expanded Italic foi escolhida por ser a alternativa livre (OFL) mais próxima: geométrica, larga, itálica e pesada. Ela é autohospedada pelo pacote `@fontsource-variable/archivo`, empacotado pelo Vite sem chamada ao Google Fonts.

## Arquitetura

1. **Remapeamento de paleta** em `design-system.css`, `style.css`, `atlas.css` e `ulog.css`. Somente os valores hexadecimais e `rgba()` foram trocados, sem nenhuma mudança de seletor ou especificidade. Os nomes das variáveis (`--navy-950` etc.) foram mantidos para não quebrar nenhuma referência.
2. **Camada de marca** `assets/css/brand-rev11.css`, importada por último em `main.ts` junto com `@fontsource-variable/archivo/wdth-italic.css`. Ela é independente: remover os dois imports restaura o visual tipográfico anterior sem quebrar o layout.
3. O contrato tipográfico global (`global-typography-contract.md`) continua valendo, porque os tamanhos de h1–h4 não mudaram. Mudaram só a família, o estilo, a largura e o `line-height` dos títulos (1.12).

## Regras novas

- **Títulos display:** h1 e h2 usam `var(--font-display)`. Não aplicar a fonte display em h3, parágrafos ou botões.
- **Limite de largura:** `main h2` usa no máximo `22ch`. Limites menores herdados da Montserrat quebravam títulos em 3–4 linhas com a fonte expandida.
- **Herói com `nowrap`:** `.atlas-segment-hero h1` não tem `max-width`. O gradiente com `background-clip: text` cortava o texto que passava da caixa.
- **Nova seção escura:** incluir o seletor nas duas listas de `brand-rev11.css` (fundo oceano e título aqua). Assim o título não fica azul sobre azul.
- **Nova seção clara:** incluir o seletor na lista de títulos royal.

## Verificação

- `pnpm run check`: typecheck, build com 18 entradas, `validate:ulysses` PASS e `validate:seo` PASS.
- Capturas de página inteira em 1440×900 e 390×844 das páginas Home, Operação, Turismo, Frota, Rinter II, Ulysses III, Sobre e ULOG.
- Correção incluída: `scripts/verify-ulysses.mjs` e `verify-template.mjs` resolviam a raiz com `URL.pathname`, o que falhava no Windows (`/C:/...`). Agora usam `fileURLToPath`.

## Divergências de conteúdo PDF × site (não aplicadas)

O pedido foi só de identidade visual. As diferenças abaixo precisam de confirmação antes de qualquer mudança, porque o PDF rev11 parece repetir especificações entre slides:

| Embarcação | Site | PDF rev11 |
| --- | --- | --- |
| Rinter II | sem capacidade | até 25 passageiros |
| Ulysses III | até 60 passageiros | boca 4,60 m, até 70 passageiros |
| Ulysses IV | 14 m, largura 5 m | 13,50 m, boca 4,90 m, 27 passageiros |
| Ulysses V | 22 pés, 6 + 1 tripulante | 13,50 m, 4,90 m, 27 passageiros (igual ao Ulysses IV) |
| Caveirão II | 24 passageiros | 19 passageiros |
| Caveirão III | não existe no site | 10,90 m, 3,70 m, 0,45 m, 21 passageiros, fibra |
| Bote Caveirão | 7,20 m, 2,70 m | 11,70 m, 3,46 m, 19 passageiros (igual ao Caveirão II) |
| Dona Laura VIII | 8,40 m, 2,50 m, 9 passageiros | 13,50 m, 4,90 m, 27 passageiros (igual ao Ulysses IV) |
| Trajetória | "Mais de 15 anos no mar" | "Fundada em 2013", "Mais de uma década" (2013–2026 = 13 anos) |
