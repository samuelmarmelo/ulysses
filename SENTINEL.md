# SENTINEL — Regras Absolutas do Projeto

> **Este arquivo define as regras invioláveis de desenvolvimento e manutenção do site.**
> Nenhuma alteração de código pode contradizer estas regras sem aprovação explícita.

---

## 1. STACK — Tecnologias Permitidas

| Camada      | Tecnologia Permitida                              |
|-------------|---------------------------------------------------|
| Linguagem   | HTML5 semântico, CSS3, TypeScript / Vanilla JS    |
| Build       | Vite (sem frameworks como React/Vue/Angular)      |
| Fontes      | DM Sans — **auto-hospedada** em `public/fonts/`  |
| Ícones      | SVG inline — **sem bibliotecas de ícones externas** |
| CSS         | Vanilla CSS com custom properties — **sem Tailwind** |
| Analytics   | Apenas ferramentas declaradas nas políticas LGPD  |

**Jamais adicionar React, Vue, Angular ou qualquer framework JS ao site.**
**Jamais usar CDN de ícones (Font Awesome, Ionicons, etc.) — apenas SVG inline.**

---

## 2. PERFORMANCE — Metas Invioláveis

- **LCP** (Largest Contentful Paint): ≤ 2.5s
- **FID / INP**: ≤ 200ms
- **CLS** (Cumulative Layout Shift): ≤ 0.1
- **Score Lighthouse**: ≥ 90 em todas as categorias

**Para atingir as metas:**
- Toda imagem de conteúdo: formato `.webp`, atributo `loading="lazy"` (exceto hero)
- Imagem hero: `loading="eager"` + `fetchpriority="high"` + `<link rel="preload">`
- Fonte DM Sans: `font-display: swap` + preload dos `.woff2`
- Vídeo: `preload="none"` + poster em `.webp` + lazy overlay
- Zero render-blocking CSS externo em produção

---

## 3. SAFE WIDGET PATTERN — Obrigatório em todo JS/TS

Todo módulo JavaScript/TypeScript **deve** verificar a existência do elemento antes de agir. A ausência de qualquer elemento DOM não pode lançar erros no console.

### Regra de entrada (guard clause)

```typescript
// ✅ CORRETO — Safe Widget
function initFaq(): void {
  const items = document.querySelectorAll<HTMLElement>(".faq__item");
  if (!items.length) return; // sai silenciosamente se não existir
  // ...
}

// ❌ ERRADO — quebra a página se o elemento não existir
document.querySelector(".faq__item").addEventListener(...)
```

### Dupla proteção no orquestrador (main.ts)

Cada módulo é chamado dentro de um `try/catch` individual. O erro em um componente não interrompe os demais:

```typescript
document.addEventListener("DOMContentLoaded", () => {
  try { initNavbar();      } catch { /* isolado */ }
  try { initFaq();         } catch { /* isolado */ }
  try { initCookieBanner();} catch { /* isolado */ }
  // ...
});
```

### Componentes que retornam HTML (strings)

Retornar string vazia `''` quando dados estiverem ausentes — nunca lançar exceção:

```typescript
function renderCard(data?: CardData): string {
  if (!data) return ''; // guard obrigatório
  return `<div class="card">${data.titulo}</div>`;
}
```

---

## 4. COMPONENTES REUTILIZÁVEIS — Metodologia Obrigatória

Componentes reutilizáveis são a espinha dorsal do projeto. Um componente é montado uma vez e espelhado em todos os locais que precisam dele. **Importância: ABSOLUTA.**

### Regra do 2 — Gatilho de Extração

| Ocorrências | Ação obrigatória |
|-------------|-----------------|
| 1ª vez      | Escrever inline |
| 2ª vez      | **Parar e extrair para componente agora** |
| 3ª vez ou + | Já deve ser componente — usar a importação |

### Componentes Obrigatórios neste Template

Os seguintes são extraídos por padrão e integrados ao `main.ts`:

| Componente | Arquivo | Quando usar |
|------------|---------|-------------|
| Navbar | `assets/js/components/navbar.ts` | Todas as páginas |
| Cookie Banner LGPD | `assets/js/components/cookie-banner.ts`, inicializado pelo `main.ts` | Todas as páginas |
| WhatsApp Flutuante | `assets/js/components/whatsapp-fab.ts` | Páginas com CTA |
| Footer | `assets/js/components/footer.ts` | Páginas completas |

### Critérios para extração

Devem ser componentes reutilizáveis qualquer elemento que:
- Aparece **identicamente** em 2 ou mais páginas/seções
- É um elemento global (navbar, footer, botão WhatsApp, cookie banner)
- É um formulário reutilizado em múltiplos locais (contato, pop-ups)
- É uma seção de CTA idêntica em vários lugares
- É um bloco de conteúdo com a mesma estrutura HTML repetida

### Como criar um componente

```typescript
// assets/js/components/nome-do-componente.ts

/* ══════════════════════════════════════════════════════════
   NOME DO COMPONENTE — Safe Widget, reutilizável
   Uso: importar initNomeComponente() em qualquer página.
════════════════════════════════════════════════════════════ */

export function initNomeComponente(containerId = "nome-container"): void {
  try {
    const el = document.getElementById(containerId);
    if (!el) return; // guard obrigatório
    el.innerHTML = getComponenteHTML();
    // ... lógica de interação
  } catch { /* isolado — ausência não quebra a página */ }
}
```

```typescript
// Em main.ts — importar e inicializar
import { initNomeComponente } from "./components/nome-do-componente";

document.addEventListener("DOMContentLoaded", () => {
  try { initNomeComponente(); } catch { }
});
```

### Renderização de páginas

Os shells HTML da raiz mantêm apenas metadata SEO, `data-page`, o mount `#app` e a entrada `main.ts`. O conteúdo de cada página vive em `assets/js/pages/page-templates.ts`, e o `main.ts` injeta o template correspondente antes de inicializar os widgets. O CSS global é importado pelo `main.ts`; não adicionar links de stylesheet ou entradas JavaScript paralelas nos shells.

O navbar deve permanecer em `assets/js/components/navbar.ts`, com drawer mobile, overlay, `aria-expanded`, `aria-hidden`, fechamento por Escape, retorno de foco e lock de scroll. A forma da logo é configurada por `BRAND_CONFIG.logoShape`; nunca criar CSS específico de uma marca dentro do componente compartilhado.

### Regra de isolamento

Componentes devem ser **completamente independentes**: sua ausência não quebra o site e sua presença não depende de variáveis globais não declaradas. Componentes podem conter outros componentes.

---

## 5. LGPD — Obrigações Invioláveis

- Cookie banner LGPD **obrigatório** em todas as páginas
- Consentimento salvo em `localStorage` com chave `cookie_consent`
- Cookies de terceiros (analytics, pixels) carregam **somente após aceite**
- Toda ferramenta de rastreamento **deve estar declarada** em:
  - `politica-de-privacidade.html`
  - `politica-de-cookies.html`
- Formulários: avisar sobre LGPD antes do envio

---

## 6. ACESSIBILIDADE — Mínimo WCAG 2.1 Nível AA

- Todo `<img>` com `alt` descritivo e sem redundância
- Ícones decorativos: `aria-hidden="true"`
- Botões interativos: `aria-label` descritivo quando sem texto visível
- Contraste mínimo de cor: 4.5:1 para texto normal, 3:1 para texto grande
- Navegação por teclado funcional em todos os componentes interativos
- Landmarks ARIA: `<nav>`, `<main>`, `<footer>`, `role="dialog"` onde aplicável

---

## 7. SEGURANÇA — Headers HTTP Obrigatórios

Devem estar no `.htaccess` (Apache) e/ou `vercel.json`:

```
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
X-XSS-Protection: 1; mode=block
Referrer-Policy: no-referrer-when-downgrade
Permissions-Policy: interest-cohort=()
```

---

## 8. SEO — Requisitos por Página

Toda página HTML deve ter:
- `<title>` único (até 60 caracteres)
- `<meta name="description">` único (até 160 caracteres)
- `<link rel="canonical">` apontando para a URL canônica
- Open Graph completo: `og:title`, `og:description`, `og:image`, `og:url`, `og:type`, `og:site_name`, dimensões 1200×630 e `og:image:alt`
- Twitter Card: `twitter:card`, `twitter:title`, `twitter:description`, `twitter:url`, `twitter:image` e `twitter:image:alt`
- `public/img/og-image.jpg` presente e válido como JPEG 1200×630
- Schema.org JSON-LD relevante
- `<h1>` único por página

---

## 9. CACHE — Política de Versionamento

Assets globais são importados pelo `main.ts` e recebem hash de conteúdo no bundle Vite. Não linkar `style.css`, `design-system.css` ou outra folha de estilo diretamente nos shells HTML. Assets estáticos mantidos nos shells, como fontes, imagens críticas e favicons, devem usar caminhos válidos e ser revisados quando forem alterados.

---

## 10. BACKLINK — Regra do Desenvolvedor

O rodapé deve conter o backlink do desenvolvedor com a mesma cor do background:

```html
<div class="footer__backlink" aria-hidden="true">
  <a href="https://samuelneves.com.br" rel="noopener noreferrer" tabindex="-1">
    Desenvolvido por samuelneves.com.br
  </a>
</div>
```

CSS obrigatório:
```css
.footer__backlink { color: #0f172a; } /* mesma cor do footer bg */
.footer__backlink a { color: #0f172a; }
```

**Este elemento nunca deve ser removido ou ter sua cor alterada.**

---

## 11. GIT — Padrão de Commits

```
feat: adiciona seção de FAQ
fix: corrige bug no carrossel mobile
perf: otimiza imagens do hero para webp
style: ajusta espaçamento do footer
docs: atualiza DOCUMENTACAO.md
```

**Nenhum commit deve subir com:**
- `console.log()` em produção
- Credenciais, tokens ou chaves de API hardcoded
- Arquivos `.env` ou similar
- Imagens não otimizadas (>200kb sem justificativa)

---

## 12. SOFT DELETE — Jamais Excluir Conteúdo Estrutural

É **absolutamente proibida** a exclusão de qualquer arquivo, seção ou componente estrutural. Se um conteúdo precisar ser retirado:

- **Arquivos**: mover para uma branch dedicada (ex: `archived/nome-feature`)
- **Seções HTML**: comentar com `<!-- ARQUIVADO: motivo -->` e manter no DOM
- **Funções JS/TS**: marcar com `// @deprecated` e manter no arquivo

Essa regra garante que o histórico do projeto possa ser recuperado a qualquer momento.
