# Migração Atlas Náutico

O redesign corporativo foi transferido para a branch `feat/atlas-nautico-redesign` sem apagar os conteúdos institucionais originais. A referência histórica permanece preservada na branch remota `backup/main-2026-08-25-pre-atlas`, criada a partir do commit `39f493c` da `main`.

| Item | Implementação |
| --- | --- |
| Homepage | Hero corporativa, diferenciais, atuação, grade de frota, estrutura, setores, trajetória e contato em uma sequência PDF-first. |
| Frota | Grade de três colunas no desktop, uma no mobile, 11 embarcações e card comercial na 12ª posição. |
| Páginas individuais | Rotas estáticas em `/frota/{slug}/`, com resumo e ficha técnica tipada. |
| Fontes | Somente Montserrat Regular (400) e Bold (700), autohospedadas em `public/fonts`. |
| Ativos | Fotografias WebP restauradas e reconstituídas isoladas em `public/img/ulysses/atlas`. |

## Evidências de verificação

A homepage foi revisada em prévia local. A Hero, a navegação, a escala tipográfica, o CTA comercial e a hierarquia operacional renderizaram sem erro visível. A rota `/frota/rinter-ii/` também foi revisada após o carregamento completo, confirmando fotografia, resumo, ficha técnica e retorno ao catálogo. A tipagem, o build multipágina e o validador institucional foram executados com sucesso antes da revisão final.
