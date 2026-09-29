# Hero ULOG com veículos 3D

O Hero da página `/ulog-apoio-terrestre/` usa uma grade responsiva de duas colunas. Em telas desktop, o conteúdo textual ocupa a coluna esquerda e os veículos ocupam a coluna direita. A partir de 900px, a grade passa para uma coluna e os veículos ficam abaixo do conteúdo textual. No desktop, o título do Hero usa `font-size: 3em` e `line-height: 1.2em`; em telas menores, mantém escala fluida para preservar a leitura.

## Fundo

O `::before` de `.atlas-ulog-hero` usa a foto `public/img/ulysses/atlas/ulog-caminhao-munck-transporte-bote-niteroi.webp` (caminhão munck transportando bote). O gradiente escuro e a opacidade de 0,78 mantêm o contraste do texto.

## Dupla de veículos

O `.atlas-ulog-hero__visual--duo` é um flex em linha, com as picapes lado a lado e alinhadas pela base, **ambas viradas para a direita**:

| Veículo | Ativo | Posição |
|---|---|---|
| Fiat Strada ULOG | `public/img/ulysses/atlas/ulog-carro-3d.webp` (1573×1000) | à esquerda, atrás, 52% da largura, **espelhada** com `transform: scaleX(-1)` |
| Mitsubishi Triton | `public/img/ulysses/atlas/ulog-triton-3d.webp` (1677×938) | à direita, à frente, 60% da largura, sobrepondo 10% da Strada |

A arte original da Strada aponta para a esquerda. O espelhamento foi uma decisão do cliente e **inverte os textos pintados nela** (FIAT, U log, Operações Marítimas). Para eliminar essa inversão, substitua o ativo por uma renderização da Strada virada para a direita e remova o `scaleX(-1)`.

A partir de 901px, a dupla se ancora no canto inferior direito do Hero (`align-self: end`, `width: min(118%, 780px)`), abaixo do parágrafo de abertura, para nunca cobrir o texto. A verificação foi feita em 1024, 1440 e 1920px. Até 900px, a dupla fica abaixo do conteúdo, com a largura da coluna.

Os estilos estão em `assets/css/ulog.css`. Os seletores `.atlas-ulog-hero__visual--duo .atlas-ulog-hero__vehicle--*` precisam vencer a regra genérica `.atlas-ulog-hero__visual img { width: 100% }`.
