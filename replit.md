# modelo — Template Base Site

Site institucional e de landing page em HTML + CSS + TypeScript Vanilla, compilado via Vite. Repositório de padronização de Samuel Neves.

## Run & Operate

- `pnpm run dev` — servidor de desenvolvimento
- `pnpm run typecheck` — verificação TypeScript
- `pnpm run build` — build de produção (gera `dist/` na raiz)
- `pnpm run serve` — preview do build de produção

## Stack

- HTML5 semântico + CSS3 + TypeScript Vanilla (sem frameworks JS)
- Vite (build + dev server, MPA multi-página)
- Fonte: DM Sans (auto-hospedada em `public/fonts/`)
- Ícones: SVG inline (sem bibliotecas externas)
- Node.js 24, TypeScript 5.9, pnpm (repositório único, sem workspace)

## Onde as coisas estão

- `assets/css/style.css` — design system completo com custom properties
- `assets/js/main.ts` — entry point compartilhado com renderização e todos os módulos
- `assets/js/pages/page-templates.ts` — conteúdo das quatro páginas por `data-page`
- `assets/js/components/navbar.ts` — componente de navegação
- `public/img/og-image.jpg` — asset social padrão 1200×630, substituível por cliente
- `index.html` — landing page principal
- `politica-de-privacidade.html`, `termos-de-uso.html`, `politica-de-cookies.html` — LGPD
- `public/fonts/` — DM Sans woff2 auto-hospedado
- `SENTINEL.md` — regras absolutas do projeto (leia antes de qualquer mudança)
- `DOCUMENTACAO.md` — documentação técnica completa
- `CHECKLIST-PROJETO.md` — checklist de entrega
- `REGRAS_DOCUMENTACAO.md` — padrões de documentação e comentários

## Decisões de Arquitetura

- **Sem frameworks JS** (sem React, Vue, Angular) — SENTINEL.md é lei
- **main.ts como entry point único** — todas as páginas usam o mesmo pipeline; shells mantêm metadata e `#app`
- **Page templates centralizados** — conteúdo editável em `assets/js/pages/page-templates.ts`
- **SafeWidget em todo módulo JS** — verificação de existência DOM antes de agir
- **CSS com custom properties** — sem Tailwind, sem CSS-in-JS
- **Metadata social em cada shell** — Open Graph/Twitter com URLs absolutas; sem compartilhar dados específicos de cliente no template
- **SVG inline** — sem Font Awesome, Ionicons ou qualquer CDN de ícones
- **Fontes auto-hospedadas** — sem Google Fonts CDN (performance + privacidade)
- **Soft delete obrigatório** — nunca deletar arquivos, usar `status: 'archived'`
- **Commit por feature** — nunca agrupar mudanças não relacionadas

## Produto

Landing page + site institucional com:
- Design system completo em CSS custom properties
- Navbar responsiva com comportamento de scroll
- Páginas de governança LGPD (privacidade, termos, cookies)
- Multi-page build via Vite MPA
- Deploy automático via GitHub Actions para CPanel/FTP

## User Preferences

- Português Brasil correto com acentuação adequada
- Respostas concisas sem introduções ou saudações
- Commit separado por feature específica
- NUNCA deletar conteúdo estrutural — mover para branch separada
- Sempre usar metodologia de componentes reutilizáveis
- Sempre aplicar padrão SafeWidget em todo JS
- Soft delete obrigatório (nunca hard delete)
- Fazer push ao Git após cada atualização
- Truth Protocol: incerteza declarada explicitamente, nunca inventar fatos
- Qualidade de entrega tem prioridade sobre velocidade

## Gotchas

- **SENTINEL.md é inviolável** — leia antes de qualquer mudança de stack
- Repositório saiu do monorepo pnpm (Replit) em 2026-07-12: `lib/`, `scripts/`, `artifacts/api-server/`, `artifacts/mockup-sandbox/` e config Replit ficaram arquivados na branch `archived/monorepo-pre-flatten-20260712`, não existem mais no `main`
- Fonts precisam estar em `public/fonts/` para serem copiadas no build
- Deploy via GitHub Actions para CPanel usa FTP — credenciais nos secrets do repo
- Metas de performance Lighthouse ≥ 90 em todas as categorias

## Skills Instaladas

- `get-shit-done` — framework de trabalho OODA Loop
- `rtk-ai` — filtro de output terminal para reduzir tokens
- `context-mode` — otimização de memória de contexto
- `caveman` — redução de carga cognitiva adaptativa
- `ui-ux-pro` — inteligência de design UI/UX (161 regras, 67 estilos)

## Pointers

- `SENTINEL.md` — regras absolutas (stack, performance, LGPD, SafeWidget)
- `DOCUMENTACAO.md` — guia técnico completo para onboarding
