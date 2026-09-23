# ULOG Apoio Terrestre Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publicar a página ULOG, corrigir endereço e imagens institucionais e integrar apoio terrestre à Operação.

**Architecture:** Manter o MPA Vite/TypeScript existente. Criar renderer e dados ULOG isolados, um teaser reutilizável na Operação e registrar a rota em todas as listas manuais. Preservar Mascote em `archive/`.

**Tech Stack:** Vite 8, TypeScript 5.9, HTML semântico, CSS Atlas, scripts Node de validação.

**Spec:** `docs/superpowers/specs/2026-09-23-ulog-apoio-terrestre-design.md`

## Global Constraints

- Rota pública exata: `/ulog-apoio-terrestre`.
- Endereço exato: `Rua Dep. Jorge Cury, 21 — Itaipu, Niterói - RJ`.
- Nenhum conteúdo estrutural ou asset existente será apagado.
- Mascote permanece arquivada e fora das superfícies públicas.
- Componentes novos são independentes, progressivos e protegidos por `safeInit` quando houver inicialização.
- Cada entrega funcional recebe commit próprio.
- SEO, sitemap, Vite, Vercel e validadores devem concordar sobre a nova rota.

---

### Task 1: Corrigir endereço institucional

**Files:**
- Modify: `assets/js/config/site-config.ts`
- Modify: `scripts/generate-mpa-seo.mjs`
- Modify: `scripts/verify-ulysses.mjs`
- Modify: documentação que declara Jurujuba como base

**Interfaces:**
- Produces: configuração única de endereço consumida por footer, contato e páginas.
- Consumes: configuração atual `SITE_CONFIG`.

- [ ] Adicionar assertions que rejeitam Jurujuba como base e exigem Rua Dep. Jorge Cury, 21, Itaipu.
- [ ] Executar o validador e confirmar falha pelo endereço antigo.
- [ ] Atualizar configuração e JSON-LD.
- [ ] Executar typecheck/validadores.
- [ ] Commit: `fix: atualiza endereco da base para Itaipu`.

### Task 2: Criar página ULOG independente

**Files:**
- Create: `ulog-apoio-terrestre/index.html`
- Create: `assets/js/data/ulog.ts`
- Create: `assets/js/components/ulog-page.ts`
- Create: `assets/css/ulog.css`
- Modify: `assets/js/main.ts`
- Modify: `assets/js/components/site-header.ts`
- Modify: `assets/js/components/site-footer.ts`
- Modify: `vite.config.ts`
- Modify: `vercel.json`

**Interfaces:**
- Produces: `renderUlogPage(): string`.
- Consumes: header, footer, contact panel, `escapeHtml` e configuração do site.

- [ ] Adicionar assertions para shell, renderer, endereço, pilares e links.
- [ ] Confirmar falha.
- [ ] Criar dados e renderer sem dependência de interatividade.
- [ ] Registrar `data-page="ulog"`, entrada Vite e rewrite Vercel.
- [ ] Integrar navegação e footer sem quebrar contextos existentes.
- [ ] Executar typecheck/build/validador.
- [ ] Commit: `feat: cria pagina ULOG apoio terrestre`.

### Task 3: Integrar ULOG à página Operação

**Files:**
- Create: `assets/js/components/ulog-promo.ts`
- Modify: `assets/js/components/segment-page.ts`
- Modify: `assets/css/atlas.css`
- Modify: `scripts/verify-ulysses.mjs`

**Interfaces:**
- Produces: `renderUlogPromo(): string`.
- Consumes: CTA `/ulog-apoio-terrestre/`.

- [ ] Adicionar assertions para seção `#ulog`, conteúdo e CTA.
- [ ] Confirmar falha.
- [ ] Criar componente puro e inserir em Operação.
- [ ] Validar responsividade, foco e CTA.
- [ ] Commit: `feat: conecta Operacao a ULOG`.

### Task 4: Atualizar imagens institucionais

**Files:**
- Modify: `assets/js/components/segment-page.ts`
- Modify: `assets/js/data/operation-differentials.ts`
- Modify: `assets/js/components/sobre-page.ts`
- Modify: `scripts/verify-ulysses.mjs`

**Interfaces:**
- Produces: imagens distintas e atuais para Operação, Estrutura Terrestre e Quem Somos.
- Consumes: assets existentes em `public/img/ulysses/atlas/`.

- [ ] Adicionar assertions que rejeitam `revision/equipe-rinter.webp` na Estrutura Terrestre.
- [ ] Confirmar falha.
- [ ] Selecionar uma foto atual de barco para Estrutura Terrestre e renovar imagens sem duplicação evitável.
- [ ] Verificar alt text e dimensões.
- [ ] Commit: `fix: atualiza imagens institucionais`.

### Task 5: Criar composição aérea da frota ativa

**Files:**
- Create: `public/img/ulysses/atlas/hero-fleet-2026.webp`
- Modify: `assets/js/components/landing.ts`
- Modify: `assets/js/components/sobre-page.ts`
- Modify: `scripts/verify-ulysses.mjs`

**Interfaces:**
- Produces: imagem aérea com nove embarcações ativas e sem Mascote.
- Consumes: lista canônica `assets/js/data/fleet.ts`.

- [ ] Adicionar assertions que exigem novo asset e rejeitam o hero antigo nas superfícies públicas.
- [ ] Confirmar falha.
- [ ] Gerar composição aérea coerente com nove embarcações, sem texto embutido e sem Mascote.
- [ ] Otimizar para WebP, definir dimensões e alt text.
- [ ] Atualizar Home e Quem Somos.
- [ ] Commit: `feat: adiciona composicao aerea da frota ativa`.

### Task 6: SEO, documentação e verificação final

**Files:**
- Modify: `scripts/generate-mpa-seo.mjs`
- Modify: `scripts/verify-seo.mjs`
- Modify: `scripts/verify-ulysses.mjs`
- Modify: `public/sitemap.xml`
- Modify: `sitemap.xml`
- Modify: documentação relevante

**Interfaces:**
- Produces: rota indexável e documentação consistente.
- Consumes: shell ULOG, endereço e composição final.

- [ ] Adicionar `/ulog-apoio-terrestre` às listas de rotas e metadados.
- [ ] Regenerar SEO e sitemaps.
- [ ] Documentar arquitetura, conteúdo, imagem e endereço.
- [ ] Executar `pnpm run check`.
- [ ] Inspecionar build e páginas responsivas.
- [ ] Commit: `docs: documenta ULOG e atualiza SEO`.
