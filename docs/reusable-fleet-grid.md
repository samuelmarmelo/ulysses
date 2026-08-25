# Grade reutilizável da frota

## Componente

`assets/js/components/fleet-grid.ts` centraliza a marcação dos cards de embarcação. O componente recebe uma lista tipada de `FleetVessel` e uma variante (`all`, `operation` ou `tourism`), mantendo em cada card a categoria, o nome, a aplicação, os dois primeiros dados técnicos e o acesso à página individual.

O componente é usado na nova página `/frota/` — que reúne as dez embarcações ativas — e nas grades de Operação e Turismo. A estrutura visual reaproveita as classes `atlas-fleet-grid` e `atlas-card` da grade Atlas aprovada na branch histórica `feat/atlas-nautico-redesign`.

Como o catálogo inicia sobre uma superfície clara, o cabeçalho compartilhado recebe fundo institucional sólido apenas quando `data-page="fleet"` está ativo. Isso preserva o contraste da marca e da navegação sem alterar a Hero dual da homepage.

## Ulysses III

A imagem ativa da Ulysses III foi atualizada para `public/img/ulysses/atlas/revision/ulysses-iii-2026.webp`, proveniente do ativo institucional em [ulyssesapoio.com.br](https://ulyssesapoio.com.br/wp-content/uploads/2026/08/ulysses-3.webp). Como a imagem já é WebP, foi preservada nesse formato.

A prévia local confirmou a grade de três colunas, os dez cards e a nova imagem horizontal da Ulysses III no card `OP / 08`. Também foi confirmado o contraste do cabeçalho sobre a abertura clara do catálogo.

A conferência visual específica da terceira linha confirmou que o card `OP / 08` exibe a nova fotografia da Ulysses III; os cards continuam vinculados às rotas individuais existentes.

A rota individual `/frota/ulysses-iii/` também foi conferida na prévia e herda a mesma foto atualizada, pois o card e a página de detalhe leem o campo `image` da fonte tipada compartilhada.

## Rotas

| Rota | Finalidade |
| --- | --- |
| `/frota/` | Catálogo com todas as embarcações ativas. |
| `/frota/{slug}/` | Detalhe individual de cada embarcação. |
| `/operacao/` | Grade reutilizável filtrada para Operação. |
| `/turismo/` | Grade reutilizável filtrada para Turismo. |
