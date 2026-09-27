# Ulysses — migração WordPress + Elementor

**STATUS: EM VALIDAÇÃO. Este pacote não constitui aceite ou entrega final.**

Origem de referência: marketingwebsam/ulysses, commit d35829d2796355ee7753ddba2e14b065083471a6. Objetivo: reconstrução fiel, conteúdo editável e frota dinâmica, sem redesign.

## Conteúdo

- Menus WordPress contextuais: native-menus.cjs, com menus home/operation/tourism/fleet/vessel/ulog e proteção do menu legado 13.
- Conversor nativo, adaptadores frontend e builder de templates.
- Export ACF: acf-import.json (CPT, taxonomia e grupo de campos). A fonte atual possui nove embarcações ativas.
- Templates Elementor: header, footer, dois Loop Items, Single e árvore das páginas; CSS e JS compartilhados.
- Cliente REST/MCP distribuído sem identidade de implantação ou credencial literal.

## Uso e limites

Node 24 é usado no renderizador TS. Instalar dependências em migration/ com npm install. Configurar ULYSSES_REST_BASE (incluindo /wp-json/), ULYSSES_USERNAME e ULYSSES_PASSWORD somente no ambiente. env.example contém placeholders e não deve receber segredos versionados.

native-menus.cjs sem flags imprime o plano local. --discover consulta schemas sem alterações; --apply reconcilia menus e grava native-menus-state.json local. Não atribui localizações do tema nem exclui menus/itens. O estado gerado é operacional e não integra este pacote.

Os scripts de geração usam source/, rendered/, media-map.json e font-faces.json da área de preparação; esses arquivos de contexto não são distribuídos. As fontes estão no repositório original, e o estado de mídia deve ser obtido do ambiente alvo. Os templates gerados preservam IDs/URLs da implantação inspecionada: não importar cegamente em outro WordPress, pois IDs de menu, mídia, Loop Item e consultas precisam ser remapeados.

pages.json é um manifesto de páginas com content Elementor; não é um kit completo de importação automática. Os demais JSONs seguem o envelope de template usado pelo builder. O Single deve ser vinculado ao CPT embarcação, e os grids devem usar Loop Items dinâmicos. Nunca transformar nove singles em páginas estáticas.

Imagens e fontes binárias não estão incluídas; devem continuar self-hosted no WordPress. Backups, respostas de descoberta, credenciais, estados de execução e node_modules foram excluídos por allow-list.

## Validação e publicação

Existem testes estruturais locais do conversor, sem equivalência automática com QA visual. Antes do aceite: comparar desktop/tablet/mobile, menus por contexto, nove singles, filtros dos loops, conteúdo ACF, CTAs, acessibilidade, overflow e carregamento de mídia. Não enviar formulários ou mensagens reais como teste.

Este empacotador não faz commits, push, merge nem mutações WordPress. O versionamento deve usar a API GitHub em commits separados por funcionalidade. O arquivo work/github-feature-files.json é preparado para o agente responsável efetuar essa etapa.

Consulte conversion-notes.md para as limitações conhecidas de wrappers e integração. O status permanece EM VALIDAÇÃO até evidência de conclusão.
