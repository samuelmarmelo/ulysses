# Página da embarcação — layout contido

As páginas `/frota/<slug>` (`assets/js/components/vessel-page.ts`) usavam um grid de tela cheia: texto e foto ocupavam toda a largura, com a foto colada na borda direita. Em desktop o conteúdo ficava espalhado, com grandes vazios no navy.

## Estrutura

- `assets/css/vessel.css`, importado por último em `main.ts`, substitui as regras de `atlas.css` para `.atlas-vessel`.
- Hero, especificações e CTA usam containers internos de `1200 px`, centralizados, com o mesmo grid `.85fr / 1.15fr`. Os fundos continuam ocupando toda a largura.
- Hero: link "Voltar à frota" na linha superior; título e descrição à esquerda; foto em proporção `16:10` à direita, com a moldura aqua de `brand-rev11.css`.
- Especificações: título à esquerda e lista em duas colunas à direita. Com quantidade ímpar, o último item ocupa a linha inteira.
- CTA: título e botão alinhados ao mesmo container.
- Tipografia segue o contrato global (`h1 2em`, `h2 1.5em`); nada foi sobrescrito.

## Mobile (≤ 900 px)

Coluna única na ordem: voltar, foto, título e descrição. A lista de especificações mantém duas colunas, com padding menor abaixo de `420 px`.

## Verificação

Em `1600 px`, os três containers mediram `1200 px` (foto `644 × 402 px`). Em `375 px`, sem overflow horizontal (`scrollWidth` igual a `innerWidth`).
