# Redistribuição de conteúdo — homepage e categorias

A página inicial passa a ter apenas a Hero dual, como porta de entrada para as duas frentes de atuação.

| Rota | Conteúdo principal |
| --- | --- |
| `/` | Fotografia da frota, escolha entre Operação Marítima e Turismo. |
| `/operacao/` | Diferenciais, serviços, frota operacional, estrutura terrestre, setores e contato. |
| `/turismo/` | Apresentação de experiências no mar, roteiros, frota aplicável ao turismo e contato. |

Os dados de embarcações continuam centralizados em `assets/js/data/fleet.ts`. Uma embarcação pode aparecer em ambas as rotas quando seu campo `segments` permitir; esta regra preserva Ulysses III, Oceanic 32 e SD Ceará em Turismo sem duplicar dados. Mascote foi arquivada e não participa mais do site publicado.

## Verificação visual

A homepage foi confirmada como uma única Hero dual. A página de Operação recebeu os blocos institucionais transferidos; Turismo recebeu os destinos confirmados e a frota aplicável. A fotografia institucional da Oceanic 32 contém a embarcação enquadrada à direita e água livre à esquerda, portanto a Hero turística deve reservar o texto à esquerda e manter o objeto visual visível à direita.

Os títulos da homepage foram reduzidos e deixaram de usar sublinhado. As Hero internas também foram condensadas para chamadas de duas linhas, preservando melhor o contraste e o enquadramento fotográfico.

## Compatibilidade de deploy

O build multipágina deve preservar `operacao/index.html` e `turismo/index.html` como entradas explícitas do Vite. Como o projeto utiliza rotas personalizadas no Vercel, `vercel.json` encaminha `/operacao`, `/operacao/`, `/turismo` e `/turismo/` aos respectivos arquivos de índice, antes da regra genérica de arquivos estáticos.
