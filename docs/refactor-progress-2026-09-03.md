# Refatoração do Ulysses — progresso de 3 de setembro de 2026

## Escopo desta etapa

Esta etapa trata os riscos de publicação identificados na auditoria sem alterar a estrutura editorial, remover rotas ou substituir as imagens atualmente preservadas no projeto. A estratégia mantém o Vite em modo MPA e prepara o terreno para a consolidação gradual de componentes independentes.

## Compatibilidade de assets

O código Atlas utiliza caminhos semânticos em `/img/ulysses/atlas`. O acervo efetivamente publicado está em `/img/ulysses`. Para evitar regressões e manter os caminhos usados pelos componentes, `scripts/prepare-asset-compatibility.mjs` cria aliases byte a byte a partir dos arquivos atuais. O script é reexecutável, falha quando uma origem não existe e não gera imagens novas; ele apenas organiza cópias de compatibilidade dentro de `public`.

A compatibilidade inclui hero, logo, operação, turismo, serviços, diferenciais e destinos. O favicon também possui uma cópia no diretório legado esperado pelos shells. Os aliases são tratados como uma camada temporária de migração: componentes novos devem preferir referências centralizadas e semanticamente nomeadas.

## Dados institucionais e páginas legais

Os placeholders de marca, domínio, e-mail, telefone e endereço foram substituídos somente por dados já presentes no projeto: **Ulysses Apoio Marítimo**, `ulysses@ulyssesapoio.com.br`, WhatsApp `+55 21 98030-6966` e base em Itaipu, Niterói — RJ (`Rua Dep. Jorge Cury, 21 – Itaipu, Niterói – RJ, CEP 24346-098`). O CNPJ não foi inventado; a identificação jurídica completa deve ser validada pelo responsável da empresa antes de qualquer publicação definitiva. As páginas legais continuam preservando seu esqueleto editorial e devem passar por revisão jurídica de negócio.

## Deploy e roteamento

O `vercel.json` deixou de usar uma regra final genérica em `routes`, que podia transformar a resolução de arquivos estáticos e shells MPA em respostas 404. O arquivo agora usa `rewrites` explícitos para as rotas sem extensão e deixa a Vercel servir os arquivos estáticos e entradas HTML gerados pelo Vite de forma nativa. Os cabeçalhos de segurança e cache foram preservados.

## Próxima etapa

A próxima etapa deve centralizar SEO de todas as entradas MPA em uma configuração tipada, consolidar o contato como componente seguro e reutilizável, e atualizar os validadores para verificar o contrato atual de rotas e assets. Nenhum conteúdo estrutural deve ser removido; qualquer retirada futura deve ser feita como soft delete, branch de backup ou rota explicitamente desindexada.

## Verificação externa após os commits

O build local continua passando com `pnpm run check`, incluindo typecheck, build MPA, validação Atlas e SEO. O repositório está limpo e alinhado ao `origin/main`. A verificação HTTP externa ainda retorna `404` com `x-vercel-error: DEPLOYMENT_NOT_FOUND` para a homepage, rotas, sitemap, robots e OG image. Isso caracteriza ausência ou desassociação do deployment/projeto no Vercel, e não erro do artefato local; a correção final requer reassociar o projeto/domínio no painel ou conector Vercel com acesso autorizado.

## Estado final da publicação Vercel

A proteção SSO foi desabilitada conforme autorização do proprietário. A integração GitHub-Vercel foi reativada e o commit técnico `9802e3c` gerou o deployment `dpl_Pcpg74k1b9iisabjiScbp7zbGfAH` em estado `READY`, com target `production` e os três aliases esperados. Os logs de build não apresentam erros. Contudo, requisições anônimas externas ao alias do deployment e ao domínio principal continuam retornando `404 DEPLOYMENT_NOT_FOUND`, enquanto a API da Vercel registra o deployment e seus aliases. Portanto, o código e o build estão íntegros; permanece uma inconsistência de roteamento/propagação no edge da conta Vercel que não é corrigível por alteração de código local.
