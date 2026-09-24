# Dimensionamento global de H2

A regra tipográfica global para `h2` está em `assets/css/design-system.css` e aplica, em todos os breakpoints, `font-size: 3em`, `line-height: 1.5em` e `min-width: 0`. O `min-width` evita que títulos dentro de grids imponham largura mínima ao container.

Para que componentes não silenciem essa regra, foram removidas apenas declarações locais de `font-size`, `line-height` e `min-width` em seletores que incluem `h2`, nos CSS globais, de modo que margens, cores, `max-width`, grids, alinhamento, `letter-spacing` e responsividade existentes permaneçam intactos. O `line-height: 1.5em !important` repetido no agrupamento Atlas é intencional: mantém o mesmo valor do contrato global quando a especificidade do componente é necessária e não redefine o `font-size` nem o `min-width`. A única exceção local atual é `.atlas-ulog-editorial h2`, que usa `font-size: 2em` em desktop para preservar a hierarquia da composição editorial. `h1`, `h3` e propriedades de layout não tipográficas não foram normalizados. O `min-width` de grids, containers, links, mídia e demais componentes permanece inalterado.

A correção não usa `overflow: hidden` para mascarar títulos. O conteúdo e a estrutura das páginas, incluindo rodapé e navegação ULOG, permanecem fora do escopo.
