# Revisão de arquitetura — Operação e Turismo

## Decisão de navegação

A homepage passa a apresentar duas entradas explícitas ainda na primeira dobra: **Operação Marítima** e **Turismo**. As entradas levam para `/operacao/` e `/turismo/`, respectivamente. A divisão recupera a lógica do site institucional anterior sem reproduzir seu estilo visual.

## Modelo de frota

Cada embarcação passa a ter uma ou mais aplicações de segmento. A mesma embarcação pode aparecer nas duas categorias quando o site anterior confirma ambos os usos.

| Segmento | Embarcações confirmadas |
| --- | --- |
| Operação | Bote Caveirão, Dona Laura VIII, Oceanic 32, Mascote, Rinter II, SD Ceará, Caveirão II, Ulysses III, Ulysses IV e Ulysses V. |
| Turismo | Ulysses III, Lancha Oceanic 32, SD Ceará e Mascote. |

**Ulysses Open** foi retirada do catálogo, das rotas e de qualquer superfície de navegação por solicitação explícita.

## Conteúdo de Turismo

A página de Turismo apresenta serviços de passeio, experiências exclusivas e apoio a eventos aquáticos. Os destinos listados pelo site anterior são Praia Vermelha, Arquipélago das Cagarras, Urca, Rio Branco, Adão e Eva e Itaipu. Não serão adicionados preços, duração, disponibilidade ou roteiros não confirmados.

## Padrões visuais da revisão

Os pré-títulos `atlas-eyebrow` serão removidos. Hero, diferenciais, Como Atuamos, Estrutura terrestre, Setores, Trajetória e Contato usarão títulos diretos. Fotos adotam raios e máscaras coerentes, com contraste garantido por camadas de gradiente onde houver texto sobre imagem. A imagem oficial de Turismo da Oceanic 32 substitui a imagem atual em todas as superfícies turísticas.

## Verificação visual

As prévias de desktop confirmaram a entrada dual na homepage, com Hero centralizada e duas ações para Operação e Turismo. A página de Operação exibiu as dez embarcações aplicáveis sem Ulysses Open. A página de Turismo exibiu os seis roteiros confirmados e as quatro embarcações aplicáveis, com a Oceanic 32 usando a fotografia oficial de Turismo.

> A geração de uma nova cena de capa não foi concluída porque a cota diária de geração visual estava esgotada. A Hero existente foi preservada, conforme solicitado; os novos ativos de plataforma, equipe e Oceanic 32 vieram diretamente do site institucional anterior.

## Integração

A reestruturação foi revisada na [PR #12](https://github.com/marketingwebsam/ulysses/pull/12) e integrada à `main` no commit `be51128`. A validação final aprovou tipagem, build multipágina, rotas de Operação e Turismo, retirada de Ulysses Open das superfícies renderizadas, ativos WebP e a ausência de pré-títulos `atlas-eyebrow` nos componentes ativos.
