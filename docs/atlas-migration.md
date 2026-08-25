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

## Sequência de integração

| Etapa | Referência |
| --- | --- |
| Backup da main anterior | `backup/main-2026-08-25-pre-atlas` em `39f493c` |
| Implementação revisada | `feat/atlas-nautico-redesign` em `b84c28c` |
| Pull request | [#8](https://github.com/marketingwebsam/ulysses/pull/8) |
| Merge na main | `550ef19` |

O parecer de code review foi registrado na pull request antes do merge. A integração de check-runs não estava acessível para este token (HTTP 403), portanto a decisão foi suportada pelas validações locais documentadas, pela revisão visual e pela ausência de regras de proteção disponíveis para o repositório privado.

## Composição de títulos

A revisão posterior do título confirmou, em desktop, a Hero em duas linhas naturais: **“Operações marítimas com”** e **“inteligência operacional.”**. Os limites das seções foram ampliados e balanceados para evitar que títulos institucionais ocupem três ou quatro linhas.

## Imagem Open Graph

O cartão social usa a imagem institucional em JPEG progressivo, com **1200×630 px**, em `/img/ulysses/atlas/og-ulysses.jpg`. A `og:image` foi declarada no `index.html` com URL absoluta, URL segura, formato, dimensões e texto alternativo; as tags Twitter correspondentes usam o mesmo ativo. A escolha de JPEG garante ampla compatibilidade com pré-visualizadores sociais, enquanto o site mantém os ativos de interface em WebP.

## Grade de contato

A grade de detalhes de contato deixou de usar uma primeira coluna fixa de 25 px, que permitia a sobreposição de texto. Ela agora dimensiona o rótulo pelo próprio conteúdo e reserva a segunda coluna para o valor. Em telas estreitas, os dois campos são empilhados para preservar a leitura de telefone, e-mail e endereço.
