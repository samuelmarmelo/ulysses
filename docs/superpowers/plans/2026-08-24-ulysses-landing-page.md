# Ulysses Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Substituir o template genérico por uma landing page responsiva de 19 seções fiel ao PDF aprovado da Ulysses Apoio Marítimo.

**Architecture:** Uma entrada Vite simples renderiza componentes TypeScript seguros e reutilizáveis. Conteúdo factual fica em um módulo de dados, estilos em CSS com tokens e os recortes extraídos do PDF em `public/img/ulysses/`.

**Tech Stack:** HTML semântico, CSS, JavaScript Vanilla, TypeScript, Vite e testes Node sem dependências adicionais.

**Spec:** `docs/superpowers/specs/2026-08-24-ulysses-landing-page-design.md`

## Global Constraints

- Usar Montserrat em todo o texto e line-height 1.5.
- Cada uma das 19 páginas do PDF corresponde a uma seção.
- Corrigir ortografia sem alterar fatos ou inventar alegações.
- Preservar SafeWidget, acessibilidade, SEO e segurança do repositório.
- Não adicionar microsserviços nem dependências de runtime.

---

### Task 1: Contrato verificável e estrutura do produto

**Files:** `scripts/verify-ulysses.mjs`, `PRODUCT.md`, `package.json`

**Interfaces:** Produz `verify-ulysses.mjs`, que valida o build publicado e os 19 identificadores de seção.

- [x] Criar o verificador com as 19 seções, conteúdo essencial, metadados e links de contato esperados.
- [x] Executar contra o template atual e confirmar falha.
- [x] Registrar o contexto do produto e conectar o verificador ao comando de validação.

### Task 2: Ativos visuais do PDF

**Files:** `public/img/ulysses/*.webp`, `public/fonts/montserrat-*.woff2`

**Interfaces:** Produz imagens WebP otimizadas nomeadas por seção e fontes locais utilizadas pelo CSS.

- [x] Extrair a imagem raster original de cada página do PDF.
- [x] Recortar as fotografias e gerar WebP responsivo.
- [x] Gerar manifesto de proveniência dos ativos extraídos.

### Task 3: Componentes e conteúdo das 19 seções

**Files:** `index.html`, `assets/js/main.ts`, `assets/js/data/landing-content.ts`, `assets/js/components/*.ts`

**Interfaces:** Consome os ativos da Task 2 e produz DOM semântico com navegação, hero, soluções, frota, estrutura, setores, trajetória e contato.

- [x] Definir os dados tipados de todas as embarcações e contatos.
- [x] Implementar componentes SafeWidget reutilizáveis para seções, especificações e navegação.
- [x] Implementar menu mobile, rolagem suave, CTA e observação de seções.

### Task 4: Reprodução visual e responsividade

**Files:** `assets/css/design-system.css`, `assets/css/style.css`

**Interfaces:** Consome o DOM da Task 3 e aplica a identidade aprovada em desktop e mobile.

- [x] Implementar tokens, Montserrat local, tipografia e espaçamento fornecidos.
- [x] Reproduzir os layouts alternados, diagonais, ondas e campos azul-marinho do PDF.
- [x] Adaptar navegação, grids, imagens e especificações aos breakpoints mobile.
- [x] Implementar foco, estados interativos, redução de movimento e contraste.

### Task 5: SEO, documentação e validação

**Files:** `index.html`, `sitemap.xml`, `DOCUMENTACAO.md`, `DESIGN.md`

**Interfaces:** Produz build indexável, documentação coerente e evidência de verificação.

- [x] Atualizar título, descrição, Open Graph, schema Organization e URL canônica.
- [x] Executar typecheck, build, verificador e detector Impeccable.
- [x] Capturar e revisar desktop e mobile em no máximo duas rodadas.
- [ ] Publicar branch, abrir PR, aguardar checks e fazer merge em `main`.
