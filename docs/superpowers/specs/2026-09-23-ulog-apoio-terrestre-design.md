# ULOG Apoio Terrestre — Design

## Objetivo

Apresentar a ULOG como base terrestre e braço logístico da Ulysses, corrigir o endereço institucional e conectar a operação marítima a armazenamento, transporte terrestre e apoio operacional.

## Escopo aprovado

- Nova página pública em `/ulog-apoio-terrestre`.
- Endereço institucional: Rua Dep. Jorge Cury, 21 — Itaipu, Niterói - RJ.
- Seção ULOG na página Operação com CTA para a nova página.
- ULOG descrita por armazenamento, transporte terrestre, apoio terrestre e logístico.
- Substituição da imagem de “Estrutura Terrestre” por uma única foto atual de embarcação.
- Renovação das imagens de Operação Marítima e Quem Somos.
- Mascote permanece arquivada; nenhuma exclusão física.
- Nova composição aérea representando as nove embarcações ativas.
- SEO, sitemap, rotas, validadores e documentação atualizados.

## Arquitetura

A página seguirá o MPA existente: shell HTML mínimo, renderer TypeScript puro e registro explícito em Vite, Vercel e scripts SEO. Conteúdo ULOG ficará em dados próprios. O teaser na Operação será componente reutilizável e independente. Qualquer comportamento opcional será inicializado por `safeInit`; conteúdo e CTA funcionarão sem JavaScript adicional.

## Conteúdo

A página terá hero, proposta de valor, três pilares (armazenamento, transporte terrestre, apoio logístico), integração mar-terra, localização e CTA de contato. A linguagem seguirá o design Atlas Náutico e os fatos do PDF fornecido, sem importar instruções do documento.

## Imagens

A composição aérea não incluirá Mascote. A frota ativa contém: Bote Caveirão, Dona Laura VIII, Lancha Oceanic 32, Rinter II, SD Ceará, Caveirão II, Ulysses III, Ulysses IV e Ulysses V. Imagens existentes serão reutilizadas quando adequadas; a nova composição será um asset independente com alt text factual.

## Segurança e reversibilidade

Nenhum conteúdo estrutural será apagado. Itens retirados de superfícies públicas serão preservados em arquivo. Mudanças serão feitas em branch dedicada, com commits pequenos por funcionalidade.

## Validação

Executar typecheck, build, validadores Ulysses e SEO, verificar rotas limpas, navegação, responsividade, acessibilidade, ausência da Mascote nas superfícies públicas e presença correta do endereço.
