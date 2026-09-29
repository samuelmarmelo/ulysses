# Hero ULOG com veículos 3D

O Hero da página `/ulog-apoio-terrestre/` usa uma grade responsiva de duas colunas. Em telas desktop, o conteúdo textual ocupa a coluna esquerda e os veículos ocupam a coluna direita. A partir de 900px, a grade passa para uma coluna e os veículos ficam abaixo do conteúdo textual. No desktop, o título do Hero usa `font-size: 3em` e `line-height: 1.2em`; em telas menores, mantém escala fluida para preservar a leitura.

## Dupla de veículos

O visual `.atlas-ulog-hero__visual--duo` empilha duas imagens transparentes na mesma célula de uma grade com `aspect-ratio: 1.35`:

| Veículo | Ativo | Posição |
|---|---|---|
| Mitsubishi Triton | `public/img/ulysses/atlas/ulog-triton-3d.webp` (1677×938) | ao fundo, canto superior esquerdo, 78% da largura, virada para a direita |
| Fiat Strada ULOG | `public/img/ulysses/atlas/ulog-carro-3d.webp` (1573×1000) | à frente, canto inferior direito, 80% da largura, virada para a esquerda |

Com as frentes convergindo, as duas picapes formam uma composição única. Os estilos ficam em `assets/css/ulog.css` e usam seletores `.atlas-ulog-hero__visual--duo .atlas-ulog-hero__vehicle--*`, que precisam vencer a regra genérica `.atlas-ulog-hero__visual img { width: 100% }`.
