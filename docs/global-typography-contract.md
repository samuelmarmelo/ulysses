# Global Typography Contract

Este documento descreve a estratégia de implementação do contrato tipográfico global para o site Ulysses, garantindo consistência visual e responsividade em todos os componentes e páginas.

## Contrato Definido

| Elemento | Desktop (Fixo) | Mobile (600px, em vw) | Peso / Notas |
| :--- | :--- | :--- | :--- |
| **H1** | `2em` | `6vw` | |
| **H2** | `1.5em` | `5vw` | |
| **H3** | `1.2em` | `4.5vw` | |
| **H4** | `1em` | `4vw` | Semibold (`600`) |
| **Botões** | `1em` | `4vw` | Inclui `.button`, `.atlas-button`, etc. |
| **Parágrafos** | `1em` | `4vw` | |

## Estratégia de Implementação

1.  **Centralização**: O contrato foi estabelecido no arquivo `assets/css/design-system.css` como a base global.
2.  **Normalização**: Foram auditados os arquivos `assets/css/style.css`, `assets/css/atlas.css` e `assets/css/ulog.css` para remover overrides locais de `font-size` em títulos e botões que entrassem em conflito com o contrato.
3.  **Responsividade**: Utilizou-se o breakpoint de `600px` para a transição para unidades `vw`, garantindo fluidez em dispositivos móveis.
4.  **Especificidade**: Em casos onde seletores de componentes (como Hero ULOG ou Segmentos Atlas) possuíam regras de `clamp()` ou tamanhos fixos, estes foram removidos ou ajustados para herdar o contrato global, preservando propriedades estruturais como `line-height`, `margin` e `color`.
5.  **Botões**: O contrato de botões aplica-se a elementos nativos (`button`, `input`) e classes de ação específicas do design system.

## Auditoria e Verificação

- **Ferramentas**: `grep`/`rg` para localizar remanescentes de `font-size`.
- **Validação**: Execução de `pnpm check` para garantir que as mudanças não impactaram o build ou SEO.
- **Limitações**: Não foram alterados links de navegação pura ou labels informativos que não funcionam como botões de ação.

## Palavras viúvas

Regra global em `assets/css/design-system.css`: `p, figcaption, blockquote, dd { text-wrap: pretty; }`. O navegador reequilibra as quebras para que a última linha nunca fique com uma palavra sozinha. Títulos (`h1`–`h3`) continuam com `text-wrap: balance` nos próprios componentes. Nenhum componente precisa repetir a regra; se um texto novo exibir viúva, verifique se o elemento é um `p` (ou um dos seletores acima) antes de criar exceção.
