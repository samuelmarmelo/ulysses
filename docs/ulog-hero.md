# Hero ULOG com veículos 3D

O Hero da página `/ulog-apoio-terrestre/` usa uma grade de **coluna única**, com todos os elementos centralizados (`justify-items: center` e `text-align: center`), na mesma linha dos heróis de Operação e Turismo. A ordem vertical é: link "Voltar ao início", kicker, título, parágrafo de abertura, ações (botão e link de localização), dupla de veículos e, por fim, o bloco de endereço. No desktop, o título usa `font-size: var(--type-h1-size)`, `line-height: 1.2em` e `max-width: 16ch`; em telas menores mantém a escala fluida para preservar a leitura.

## Fundo

O `::before` de `.atlas-ulog-hero` usa a foto `public/img/ulysses/atlas/ulog-caminhao-munck-transporte-bote-niteroi.webp` (caminhão munck transportando bote). O véu é um gradiente vertical (`180deg`, de 0,9 a 0,6 de opacidade navy) com opacidade geral de 0,78, para manter o contraste do texto centralizado em toda a largura.

## Dupla de veículos

A dupla (Fiat Strada à esquerda, Mitsubishi Triton à frente e à direita, ambas viradas para a direita) é **uma única imagem** entregue pelo cliente já composta, com a Strada em renderização correta (sem espelhamento e sem textos invertidos):

| Ativo | Dimensões | Uso |
|---|---|---|
| `public/img/ulysses/atlas/ulog-veiculos-duo-3d.webp` | 2000×821 | `<img class="atlas-ulog-hero__vehicles">`, `loading="eager"`, `width`/`height` declarados |

O contêiner `.atlas-ulog-hero__visual` fica na segunda linha da grade, centralizado, com `width: min(100%, 880px)` no desktop e `min(100%, 720px)` até 900px. A imagem ocupa 100% do contêiner com `drop-shadow`.

Os ativos anteriores (`ulog-carro-3d.webp` e `ulog-triton-3d.webp`) permanecem em `public/img/ulysses/atlas/` para eventual reaproveitamento. As regras CSS da composição antiga (`.atlas-ulog-hero__visual--duo`, com `scaleX(-1)` na Strada) foram substituídas e ficam disponíveis no histórico do git.

## Endereço

`.atlas-ulog-hero__address` ocupa a terceira linha da grade, centralizado, com `width: min(100%, 390px)`, borda superior e texto centralizado.

## Verificação

Geometria conferida no dev server em 1440×900 e 375×812 (mobile): título, parágrafo, ações, dupla e endereço com margens esquerda e direita iguais e sem rolagem horizontal.

Os estilos estão em `assets/css/ulog.css`; o markup em `assets/js/components/ulog-page.ts`.
