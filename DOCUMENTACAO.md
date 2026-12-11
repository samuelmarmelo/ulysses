# DOCUMENTAÇÃO TÉCNICA — Template Base Site

> Documento técnico para onboarding de desenvolvedores e manutenção do projeto.
> Leia o `SENTINEL.md` antes de qualquer modificação.

---

## Visão Geral

Template base para sites institucionais e de landing page, construído em HTML + CSS + TypeScript Vanilla, compilado e servido via **Vite**.

### Stack

| Tecnologia       | Versão        | Função                          |
|------------------|---------------|---------------------------------|
| HTML5            | —             | Marcação semântica              |
| CSS3             | —             | Design system com custom props  |
| TypeScript       | ^5.9          | JavaScript com tipagem          |
| Vite             | catalog:      | Dev server + build              |
| DM Sans          | variável      | Tipografia auto-hospedada       |

---

## Estrutura de Arquivos

```
/ (raiz do repositório)
│
├── index.html                      ← Landing page principal
├── politica-de-privacidade.html    ← Governança LGPD
├── termos-de-uso.html              ← Governança legal
├── politica-de-cookies.html        ← Governança cookies
├── sitemap.xml                     ← Sitemap para SEO
├── vercel.json                     ← Configuração de deploy Vercel
├── .htaccess                       ← Headers HTTP + GZIP (Apache)
│
├── assets/                         ← APENAS arquivos-fonte compilados pelo Vite
│   ├── css/
│   │   ├── style.css               ← Compatibilidade e estilos legados
│   │   ├── design-system.css        ← Camada editorial de tokens e componentes
│   │   ├── vessel.css               ← Página da embarcação (containers de 1200 px)
│   │   └── legal.css                ← Páginas de governança e mapa do site
│   └── js/
│       ├── main.ts                 ← Entry point compartilhado de todas as páginas
│       ├── pages/
│       │   └── page-templates.ts   ← Conteúdo renderizado por data-page
│       ├── config/
│       │   └── site-config.ts      ← Chaves e configuração transversal
│       ├── utils/
│       │   ├── safe-widget.ts      ← Isolamento sync/async/eventos
│       │   └── smooth-scroll.ts    ← Scroll seguro e motion-aware
│       └── components/
│           ├── cookie-banner.ts    ← Consentimento LGPD reutilizável
│           └── navbar.ts           ← Componente reutilizável: navbar
│
├── public/                         ← Arquivos estáticos servidos na raiz do build
│   ├── fonts/
│   │   ├── dmsans-regular.woff2    ← Fonte auto-hospedada (ver instruções)
│   │   └── dmsans-bold.woff2       ← Fonte auto-hospedada (ver instruções)
│   ├── img/
│   │   ├── hero-foto.webp          ← Foto principal do hero
│   │   ├── sobre.webp              ← Foto da seção Sobre
│   │   ├── og-image.jpg            ← Imagem para Open Graph (1200×630)
│   │   └── video-thumb.webp        ← Thumbnail do vídeo
│   ├── logo/
│   │   └── logo.webp               ← Logo principal
│   ├── media/
│   │   └── apresentacao.mp4        ← Vídeo de apresentação (opcional)
│   ├── favicon/
│   │   ├── favicon.ico             ← Favicon clássico
│   │   ├── favicon.webp            ← Favicon moderno
│   │   └── apple-touch-icon.png    ← 180×180px para iOS
│   ├── favicon.svg                 ← Favicon SVG (navegadores modernos)
│   └── robots.txt                  ← Diretivas para crawlers
│
├── inject/
│   ├── header.html                 ← Scripts de terceiros para o <head>
│   └── footer.html                 ← Scripts de terceiros antes do </body>
│
├── vite.config.ts                  ← Configuração do Vite (MPA)
├── tsconfig.json                   ← Configuração TypeScript
├── package.json                    ← Dependências e scripts
├── SENTINEL.md                     ← Regras absolutas do projeto
├── DOCUMENTACAO.md                 ← Este arquivo
├── CHECKLIST-PROJETO.md            ← Checklist de entrega
└── REGRAS_DOCUMENTACAO.md          ← Padrões de documentação
```

> ⚠️ **Atenção — pasta `public/` vs `assets/`:**
> A pasta `public/` é o diretório estático do Vite. Todos os arquivos dentro dela são copiados integralmente para a raiz do build (ex: `public/fonts/` → `dist/fonts/`), sendo servidos com caminhos absolutos como `/fonts/dmsans-regular.woff2`.
> A pasta `assets/` contém exclusivamente **arquivos-fonte** (CSS, TypeScript) que o Vite compila e otimiza. Nunca colocar fontes, imagens ou mídias em `assets/`.

---

## Comandos

```bash
# Instalar dependências
pnpm install

# Iniciar servidor de desenvolvimento
pnpm run dev

# Build para produção
pnpm run build

# Visualizar build de produção localmente
pnpm run serve

# Verificar tipos TypeScript
pnpm run typecheck

# Validar SEO mínimo, headers, workflow e entradas do template
pnpm run validate:template

# Rodar o gate completo local
pnpm run check
```

---

## Design System — CSS Custom Properties

Todas as cores e valores customizáveis estão em `assets/css/style.css` na seção `:root`:

```css
:root {
  --primary:       #2563eb;  /* ← COR PRINCIPAL DO CLIENTE */
  --primary-dark:  #1d4ed8;
  --primary-light: #3b82f6;
  --primary-fg:    #ffffff;
  --bg:            #ffffff;
  --bg2:           #f8fafc;
  --fg:            #0f172a;
  --fg-muted:      #64748b;
  ...
}
```

Para trocar a identidade visual, altere apenas estas variáveis.

---

## Design System Editorial — Camada de Personalização

`assets/css/design-system.css` é carregado depois de `style.css` e funciona como uma camada compatível de personalização. O arquivo não remove estilos legados: sobrescreve tokens e estados visuais para entregar uma base editorial, humana e orientada à conversão.

A arquitetura usa três níveis. **Primitivas** representam pigmentos, superfícies e medidas; **semântica** associa esses valores a intenções como `--primary`, `--bg` e `--fg-muted`; **componentes** consomem os tokens sem repetir cores ou sombras. Para criar um novo site, personalize primeiro os tokens primitivos e mantenha os nomes semânticos estáveis.

A direção visual padrão evita gradientes decorativos excessivos, cards flutuantes sem hierarquia, métricas sem fonte, texto em caixa alta como recurso principal e blocos de placeholder que parecem conteúdo final. A composição privilegia contraste editorial, uma única ação principal, ritmo de espaçamento, superfícies com textura discreta e prova social verificável.

A tipografia agora segue um contrato único em todos os shells: `h1` em `2em` no desktop e `6vw` no mobile; `h2` em `1.5em` e `5vw`; `h3` em `1.2em` e `4.5vw`; `h4` semibold em `1em` e `4vw`; botões e parágrafos em `1em` e `4vw`. O `line-height` global é `1.5em`. O `.container` usa `padding: 4em 1em` no desktop e `padding: 12vw 3vw` em telas de até 768px. Essa camada é carregada por último e neutraliza exceções legadas para que novas páginas recebam a mesma hierarquia por padrão.

A camada inclui estados `:focus-visible`, comportamento para `prefers-reduced-motion`, breakpoints para 375px, 768px, 1024px e 1440px, e fallback visual para componentes que ainda não receberam imagens reais. O HTML anterior continua válido; o atributo `data-template="editorial"` identifica a intenção visual sem acoplar o JavaScript a ela.

## Navbar e Logo Redonda

O componente `assets/js/components/navbar.ts` é a única fonte do cabeçalho, do menu mobile e do overlay. Ele aplica link ativo por pathname, fecha com Escape, devolve o foco ao botão de abertura, mantém `aria-expanded` e `aria-hidden` sincronizados e bloqueia o scroll do body enquanto o drawer está aberto. A ausência do placeholder `#site-navbar` continua sendo tolerada pelo Safe Widget.

A configuração `BRAND_CONFIG.logoShape` em `assets/js/config/site-config.ts` aceita `standard` ou `round`. O padrão `standard` preserva o comportamento de wordmarks; para uma marca circular, altere somente para `round`. Essa variante cria espaço visual para o emblema atravessar a barra no desktop, reduz a escala no mobile e mantém a navegação independente da geometria da logo. Não copie cores, links, CTAs ou dados de um projeto específico para o template.

O drawer lateral é preferido ao menu que apenas aparece no fluxo porque preserva uma camada clara de navegação em telas estreitas. A animação usa somente `transform` e `opacity`, e é desativada em `prefers-reduced-motion`.

## Fonte DM Sans — Auto-hospedagem

### Passo 1: Baixar os arquivos woff2

Acesse [google-webfonts-helper](https://gwfh.mranftl.com/fonts/dm-sans) e baixe os arquivos `.woff2` para Regular (400) e Bold (700).

### Passo 2: Adicionar na pasta correta

```
public/fonts/dmsans-regular.woff2
public/fonts/dmsans-bold.woff2
```

> ⚠️ Sempre em `public/fonts/` — nunca em `assets/fonts/`.
> O CSS referencia `/fonts/dmsans-regular.woff2` (caminho absoluto a partir do `public/`).

---

## Páginas de Governança (LGPD)

As páginas de governança usam a mesma entrada `assets/js/main.ts`, o cabeçalho (`renderSiteHeader("legal")`) e o rodapé globais do site. O conteúdo vive em `assets/js/pages/page-templates.ts`, carregado sob demanda por `main.ts`:

| Shell | URL | `data-page` | Conteúdo |
|-------|-----|-------------|----------|
| `politica-de-privacidade.html` | `/politica-de-privacidade` | `privacy` | `PRIVACY_CONTENT` |
| `politica-de-cookies.html` | `/politica-de-cookies` | `cookies` | `COOKIES_CONTENT` |
| `termos-de-uso.html` | `/termos-de-uso` | `terms` | `TERMS_CONTENT` |
| `mapa-do-site.html` | `/mapa-do-site` | `sitemap` | gerado das rotas e de `data/fleet.ts` |

- Layout: hero navy com trilha, título e data de atualização; artigo em coluna de leitura de 760 px; índice "Nesta página" (gerado dos `h2`) e "Outros documentos" em coluna lateral fixa no desktop. No mobile, o índice fica antes do artigo e "Outros documentos" depois.
- Subseções numeradas ("2.1 …") são renderizadas como `h3`; só os `h2` entram no índice.
- Estilos em `assets/css/legal.css`. O mapa do site lista as páginas institucionais, toda a frota e os documentos legais; nova embarcação em `fleet.ts` entra sozinha.
- O rodapé global tem a linha "Privacidade · Cookies · Termos de uso · Mapa do site" na barra inferior.
- Banner de cookies global, consentimento de 12 meses, link "Preferências de cookies" no rodapé e preparo para Google Ads (Consent Mode v2): `docs/cookie-banner-e-sede.md`.
- Nova página legal: shell com `data-page`, entrada em `vite.config.ts`, rewrite em `vercel.json`, rota em `scripts/generate-mpa-seo.mjs` e em `scripts/verify-seo.mjs`, e o documento em `LEGAL_DOCUMENTS`.

---------|---------------|----------|------------------------|
| `politica-de-privacidade.html` | `privacy` | `PRIVACY_BODY` | navbar, cookie banner, smooth scroll |
| `termos-de-uso.html` | `terms` | `TERMS_BODY` | navbar, cookie banner, smooth scroll |
| `politica-de-cookies.html` | `cookies` | `COOKIES_BODY` | navbar, cookie banner, smooth scroll |

Os estilos exclusivos das páginas de governança (`.gov-page`, `.gov-breadcrumb`, `.cookies-table`) estão em `assets/css/style.css` — nunca em `<style>` inline. O shell mantém apenas metadata SEO, favicon e o mount `#app`. Não existe entry point legal separado.

---

## Módulos JavaScript (main.ts)

| Função               | Seletor principal             | Comportamento               |
|----------------------|-------------------------------|-----------------------------|
| `initNavbarComponent()` | `#site-navbar`            | Componente reutilizável     |
| `initFaq()`          | `.faq__item`                  | Accordion — um por vez      |
| `initVideoOverlay()` | `#video-overlay`, `#video-main` | Play overlay customizado  |
| `initCarousel()`     | `[data-carousel]`             | Carrossel com dots          |
| `initCookieBanner()` | `#cookie-banner`              | Banner LGPD com localStorage |
| `initFadeIn()`       | `.fade-in`                    | Intersection Observer       |
| `initSmoothScroll()` | `a[href^="#"]`                | Smooth scroll âncoras       |
| `renderPage()`       | `html[data-page]`, `#app`      | Renderização dos quatro templates |

---

## Pipeline Compartilhado de Páginas

Os quatro HTMLs da raiz (`index.html`, `politica-de-privacidade.html`, `politica-de-cookies.html` e `termos-de-uso.html`) são shells SEO do Vite: preservam `title`, description, canonical, favicon e dados estruturados, mas não carregam markup de conteúdo nem stylesheet diretamente. Cada shell declara `data-page` e aponta para a mesma entrada `assets/js/main.ts`.

O `main.ts` importa `style.css` e `design-system.css` como CSS global, resolve o `data-page`, injeta o template correspondente de `assets/js/pages/page-templates.ts` no mount `#app` e inicializa os widgets com `safeInit`. Assim, todas as páginas são compiladas como entradas multi-page pelo Vite, mas conteúdo, comportamento e estilo têm uma única fonte de edição.

Para adicionar uma nova página, crie um shell com metadata SEO, um novo `data-page`, um template em `page-templates.ts`, a entrada correspondente em `vite.config.ts` e uma asserção no `scripts/verify-template.mjs`. Não conecte uma segunda entrada JavaScript específica da página.

---

## SafeWidget e Componentes Reutilizáveis

Todo módulo inicializado no navegador deve ser tratado como um widget independente. `safeInit(name, initialize)` captura falhas inesperadas no mount; `safeAction(name, action)` protege ações de interação; `safeWidgetAsync` está disponível para módulos que futuramente carregarem dados. Em desenvolvimento, a falha é registrada com o nome do widget. Em produção, o fallback é nulo e o restante da página continua operando.

A estrutura reutilizável segue uma direção única: `main.ts` consome componentes de `components/`, utilitários de `utils/` e templates de `pages/`; nenhum componente depende de um avô ou de estado global não declarado. O banner LGPD e o smooth scroll agora vivem em um único lugar, removendo duplicação entre a landing page e as páginas legais. O FAQ sincroniza `aria-expanded` e `aria-controls` no mesmo ciclo em que troca o estado visual.

Ao criar um novo widget, defina uma guard de entrada para ausência de dados/DOM, extraia a estrutura para arquivo próprio quando ela aparecer pela segunda vez, proteja o mount com `safeInit` e adicione o comportamento a um único entry point apropriado. Não use `innerHTML` com conteúdo vindo de usuário sem sanitização e não faça a inicialização de um widget depender da presença de outro.

---

## Seções da Landing Page

| Seção           | ID/Âncora    | Componentes CSS principais          |
|-----------------|--------------|-------------------------------------|
| Topbar          | —            | `.topbar`                           |
| Navbar          | —            | `.navbar`                           |
| Hero            | —            | `.hero`, `.hero__inner`             |
| Marquee         | —            | `.marquee-section`, `.marquee-track` |
| Vídeo           | `#video`     | `.video-section`, `.video-wrapper`  |
| Serviços        | `#servicos`  | `.services-grid`, `.service-card`   |
| Sobre           | `#sobre`     | `.about-section`, `.about-grid`     |
| Diferenciais    | —            | `.diferenciais-section`             |
| Clientes        | —            | `.carousel-container`, `.cliente-card` |
| Depoimentos     | `#depoimentos` | `.depoimentos-grid`, `.depoimento-card` |
| Por que escolher | —           | `.porque-section`, `.porque-grid`   |
| Planos          | `#planos`    | `.planos-grid`, `.plano-card`       |
| Contato         | `#contato`   | `.contato-grid`, `.contato-form`    |
| FAQ             | —            | `.faq-section`, `.faq__item`        |
| CTA Final       | —            | `.cta-final`                        |
| Footer          | —            | `.footer`                           |

---

## Hardening de Infraestrutura

A infraestrutura agora tem um gate de qualidade em `.github/workflows/quality.yml`, executado em pull requests, `main` e branches de feature, fix e chore. O gate usa lockfile congelado, roda typecheck, validação estática do template e build, e confirma que as quatro páginas compiladas foram geradas.

`package.json` fixa `pnpm@9.15.9` como package manager do projeto. A linha Vite 8.2.1 foi escolhida porque o audit local apontava PostCSS 8.5.17 e nanoid 3.3.15 transitivos na linha anterior; após a atualização, `pnpm audit --audit-level high` retorna `No known vulnerabilities found`. `scripts/verify-template.mjs` não adiciona dependências: verifica título, descrição, canonical, um único `h1`, cache-bust do design system, headers e condicional de FTP. No desenvolvimento, `vite.config.ts` aceita apenas `localhost` e `127.0.0.1` por padrão; hosts adicionais devem ser declarados conscientemente em `ALLOWED_HOSTS`, separados por vírgula.

`.htaccess` e `vercel.json` mantêm paridade de headers: HSTS, CSP inicial compatível, `nosniff`, proteção de frame, política de referência e permissões reduzidas. A CSP deve ser revisada quando o cliente adicionar analytics, vídeo incorporado, mapas ou fontes externas; não liberar domínios sem necessidade.

## Deploy cPanel Opcional

O workflow `.github/workflows/deployCpanel.yml` sempre executa checkout, instalação, build e verificação de `dist/`. O deploy FTP é opcional: primeiro verifica se `FTP_SERVER`, `FTP_USERNAME` e `FTP_PASSWORD` existem; depois testa a conexão com `lftp`. Apenas quando ambos os estados são verdadeiros o mirror para o cPanel e o health check são executados.

Essa separação mantém o template verde quando nenhum cPanel está conectado. Falha de conexão não publica arquivos e não transforma um build válido em erro de infraestrutura; o resumo final indica se o deploy foi executado ou pulado. Para ativar a publicação, cadastre as três secrets FTP no repositório e, opcionalmente, `SITE_URL` para o health check.

## Pacote zip para Hostinger (upload manual)

`pnpm run package:hostinger` roda o build e gera `release/ulysses-hostinger-v<versão>.zip` (pasta ignorada pelo Git). O zip traz o conteúdo de `dist/` na raiz e o `.htaccess` da raiz do repositório, que o Vite não copia para `dist/`. O script confere que os caminhos usam `/`, que `index.html`, `.htaccess`, `robots.txt` e `sitemap.xml` estão presentes e imprime o SHA-256.

Cada versão para a Hostinger sai como release no GitHub (tag `vX.Y.Z`), com o zip anexado. Para publicar: baixar o zip do release, abrir o Gerenciador de Arquivos da Hostinger, enviar o zip para `public_html/` e extrair ali (não numa subpasta). Arquivos antigos do site anterior que não existam no zip continuam no servidor: limpar `public_html/` antes, guardando um backup.

O release também traz `ulysses-hostinger-codigo-fonte-v<versão>.zip` (gerado com `git archive`), para o deploy de aplicativo/framework da Hostinger, que recusa o site pronto ("Estrutura de projeto inválida ou framework não compatível") e faz o build sozinho. Nesse fluxo: framework Vite, comando de build `npm run build`, pasta de saída `dist`, Node 20.19 ou mais novo (escolher no painel da Hostinger). O `build` não depende do pnpm (usa `npm run`, que existe em qualquer Node) e termina copiando o `.htaccess` para `dist/` (`scripts/copy-htaccess.mjs`), exceto na Vercel e no GitHub Actions.

O `.htaccess` repete o redirect 301 de `/frota/sd-ceara` para `/frota/caveirao-iii` do `vercel.json` e, como o `cleanUrls` do Vercel, manda `/x.html` e `/x/index.html` (301) para a URL limpa. Pastas como `/frota` recebem a barra final (`/frota/`) pelo próprio Apache/LiteSpeed. As URLs canônicas e o `sitemap.xml` apontam para a origem definida em `scripts/generate-mpa-seo.mjs` (`https://www.ulyssesapoio.com.br` desde 2026-12-11). Em 2026-12-11 ficou decidido que o site segue na Vercel e não usa releases: o pacote da Hostinger fica no repositório só como referência.

## Personalização Rápida por Cliente

### Substituições obrigatórias nos shells e templates:

1. `Nome da Empresa` → Nome real da empresa, nos shells e em `page-templates.ts`
2. `seusite.com.br` → Domínio real, incluindo canonicals e URLs absolutas
3. `00.000.000/0001-00` → CNPJ real
4. `+5521911111111` → WhatsApp real
5. `contato@seusite.com.br` → E-mail real
6. `@seuhandle` → Handle do Twitter/X
7. `Rua Lorem Ipsum, 123 — Cidade, UF` → Endereço real
8. `Lorem ipsum...` → Conteúdo real do cliente em `page-templates.ts`
9. `--primary: #2563eb` → Cor primária do cliente (em `style.css` ou tokens globais)
10. Imagens placeholder → Fotos reais do cliente (nos diretórios de assets correspondentes)

### Schema.org

Atualizar o bloco `<script type="application/ld+json">` no shell `index.html` com dados reais.

### Open Graph e Compartilhamento

O template publica metadata social completa em todos os shells, inclusive nas páginas de governança: `og:title`, `og:description`, `og:url`, `og:type`, `og:site_name`, `og:locale`, `og:image`, dimensões e texto alternativo, além de `twitter:card`, `twitter:title`, `twitter:description`, `twitter:url`, `twitter:image` e `twitter:image:alt`. Isso permite que WhatsApp, LinkedIn, Facebook e X gerem previews consistentes sem depender de JavaScript ou de scripts de terceiros.

**Domínio:** as URLs canônicas, `og:url`, `og:image`, o JSON-LD, o `sitemap.xml` e o `robots.txt` usam `https://www.ulyssesapoio.com.br` (produção na Vercel; o domínio sem `www` redireciona para ele). A origem fica em `scripts/generate-mpa-seo.mjs`; `SITE_ORIGIN=... node scripts/generate-mpa-seo.mjs` troca só para testes locais. O gerador também escreve o `<title>`, a `meta description` e os favicons (`/favicon.ico`, `/favicon.png`, `/apple-touch-icon.png`) de cada shell, para título da aba e título social nunca divergirem.

**Imagens por página (`public/img/og/`):** Operação, Turismo, Frota, Sobre, ULOG e cada uma das 9 embarcações têm imagem própria (1200×630, JPEG, até 160 KB), com a foto da página, o logo Ulysses e o nome da página. Geradas por `scripts/generate-og-pages.py` (`pnpm run og:pages`); a revisão fica no nome (`-rev1`) e em `OG_PAGE_REV` do gerador de SEO. As embarcações usam o nome e a aplicação de `assets/js/data/fleet.ts`. Home e páginas legais continuam com a arte geral abaixo.

**Imagem social geral: `public/img/og-image-rev15.jpg`** (1200×630, JPEG progressivo), gerada por `scripts/generate-og-image.py` (`pnpm run og`) a partir de `hero-fleet-v7.webp`, do logo e das fontes Archivo e Montserrat, com o texto do slide 1 do APT rev11.

**Regra:** mudou a identidade visual, regenera a OG. Toda versão nova ganha nome novo, porque `/img/*` tem cache imutável de 1 ano no `vercel.json` e as redes cacheiam a URL. Para trocar:
1. Ajustar `OUTPUT_NAME` no script.
2. Ajustar `OG_IMAGE_FILE` em `scripts/generate-mpa-seo.mjs`.
3. Rodar `pnpm run prepare:seo`, que reescreve `og:image`, `og:image:secure_url`, `type`, `width`, `height`, `alt`, `twitter:image` e o JSON-LD nos 18 shells.

`og-image.jpg` e `ulysses/atlas/og-ulysses.jpg` ficam preservados (soft delete). O gate `pnpm run validate:template` falha se o arquivo estiver ausente, se a metadata estiver incompleta ou se uma página deixar de declarar a imagem social.

As URLs canônicas e o `sitemap.xml` usam caminhos limpos sem `.html`. O `vercel.json` e o `.htaccess` mapeiam essas rotas aos shells multi-page publicados, preservando uma URL única para indexação e compartilhamento.

---

## Histórico de Alterações

### 2026-12-11 · SEO no domínio definitivo e imagens de compartilhamento por página
- feat(seo): canonical, Open Graph, Twitter, JSON-LD, sitemap e robots passam de `ulyssesapoiomaritmo.vercel.app` para `https://www.ulyssesapoio.com.br`, o domínio que já serve o site na Vercel. Os documentos legais citam o domínio novo.
- feat(seo): `generate-mpa-seo.mjs` escreve também `<title>`, `meta description` e favicons em cada shell (antes os favicons eram removidos e não voltavam). Descrições revistas sem números não confirmados: a Sobre cita a fundação em 2013 em vez de "15 anos"; a Frota cita as 9 embarcações do `fleet.ts`.
- feat(og): 14 imagens de compartilhamento por página em `public/img/og/` (`scripts/generate-og-pages.py`, `pnpm run og:pages`). Sai a tag não padrão `twitter:url`.
- `verify-seo.mjs` exige um `<title>` e uma `description` por shell, favicons, canonical no domínio novo, nenhuma URL `vercel.app` e o arquivo da `og:image` em `public/`. `verify-ulysses.mjs` confere o canonical novo da home.

### 2026-11-26 · Vídeo da base da ULOG mais leve
- content(ulog): o cliente achou o vídeo ainda pesado. Entra um clipe curto em vai-e-volta (5 s do giro do drone sobre a base, para frente e de trás para frente, loop sem salto): `public/video/ulog-base-itaipu-vista-aerea-curto.mp4`, H.264 432×540 (4:5), 10 s, 370 KB (antes 2,1 MB). Pôster `ulog/ulog-base-itaipu-vista-aerea-curto-poster.webp`.
- GIF testado e descartado: mesmo com 300 px e 3 s ficava em 1,4 MB. A versão longa e o pôster antigo ficam na pasta (soft delete).

### 2026-11-26 · Alterações pedidas pelo cliente (documento de 26/11)
- content(home): os cards da Hero ficam na ordem Operação Marítima, ULOG, Turismo (Turismo por último).
- content(operacao): o bloco "Estrutura terrestre integrada ao mar" troca a Ulysses III pela picape Mitsubishi Triton da Ulysses com mangueiras na caçamba (opção 1 das duas enviadas). Arquivo `atlas/revision/ulog-picape-triton-mangueiras-operacao-maritima-v2.webp` (1200×1600), recortado em quadrado por CSS (`.atlas-segment-structure__media--picape`). A linha anterior fica comentada com `ARQUIVADO 2026-11-26`.
- content(ulog): vídeo aéreo da base em Itaipu na coluna da esquerda de "O suporte que começa em terra". O original `video-base-ulysses.MP4` (HEVC 2158×3840, 60 fps, 243 MB, 67 s) virou `public/video/ulog-base-itaipu-vista-aerea.mp4` (H.264 432×768, 24 fps, CRF 32, sem áudio, 55 s, 2,1 MB, faststart); os 12 s finais mostravam o controle do drone e saíram. Pôster `ulog/ulog-base-itaipu-vista-aerea-poster.webp`. Novo componente reutilizável `components/ambient-video.ts` (Safe Widget): `preload="none"`, toca só quando aparece na tela, botão pausar/reproduzir, parado no pôster com `prefers-reduced-motion`, Save-Data ou sem IntersectionObserver; vídeo decorativo (`aria-hidden`) com legenda visível. Dados em `data/ulog-base-video.ts`.
- content(ulog): os cards de "Fabricação e lançamento de poitas" ganham as fotos do cliente: poitas recém-moldadas nas formas, na base (`ulog/ulog-poitas-concreto-formas-fabricacao-base.webp`, 736×460, sem versão 800 porque o original tem 736 px) e a equipe com as poitas no bote antes do lançamento (`ulog/ulog-poita-concreto-lancamento-bote-equipe.webp` 1200×750 + `-800`). Recortes 16:10, o formato do card. Etapa sem foto válida continua só com texto.
- content(ulog): na página ULOG o rodapé abre com "Sede e ULOG" (Itaipu) e o mapa mostra Itaipu; o Jurujuba Iate Clube vem em seguida como base de operações. Nas outras páginas o rodapé não muda. `renderSiteFooter({ focus: "sede" })`; título curto em `CONTACT_CONFIG.sedeName`. `verify-ulysses.mjs` checa a variante.
- content(turismo): na galeria de "História que navega com a gente", a foto da poita no bote dá lugar à lancha em passeio de turismo (`tourism/historia-lancha-passeio-turismo-baia-guanabara.webp`, 720×900, 109 KB, versão reduzida e renomeada de `historia-passeio.webp`, que fica porque `prepare-asset-compatibility.mjs` a usa). `historia-equipe-uniforme.webp` fica na pasta (soft delete) e a linha anterior está comentada com `ARQUIVADO 2026-11-26`.
- `verify-ulysses.mjs` passa a exigir os arquivos novos (vídeo, pôster, picape, poitas, lancha) e a ligação de `initAmbientVideos` no `main.ts`. PRs #93 a #98.
- Fotos do cliente não usadas nesta entrega: caminhão munck com poitas e boias (o caminhão é de terceiros, não pode ser legendado como frota ULOG) e a foto da poita no bote em pé (duplicaria a do lançamento).

### 2026-11-17 · Hero da home em resolução maior
- content(home): a foto da frota da Hero foi ampliada pelo cliente (upscale, 2000×1127) e entra como `atlas/hero-fleet-v7.webp` (1920×1082, WebP qualidade 80, cerca de 350 KB). Mesmo conteúdo da v6, sem o cursor. O card "Frota própria" de Operação acompanha.
- feat(og): imagem social regenerada como `public/img/og-image-rev15.jpg`; scripts, `verify-template.mjs`, os 19 shells e o shell arquivado de `/frota/sd-ceara` apontam para rev15. `hero-fleet-v6.webp` e `og-image-rev14.jpg` ficam na pasta (soft delete). Sai a pendência "pedir a Hero em alta resolução".

### 2026-11-17 · Nova foto de fundo da Hero da home
- content(home): a Hero usa a nova foto da frota enviada pelo cliente, com a frota reunida e a Ulysses III reformada (`atlas/hero-fleet-v6.webp`, 1672×942). O cursor do mouse que aparecia na captura foi apagado com textura da água ao lado. O original tem 1297×731: em telas grandes a foto é ampliada; pedir ao cliente o arquivo em alta resolução.
- content(operacao): o card "Frota própria" segue usando a mesma foto da Hero (pedido de 26/10), agora `hero-fleet-v6.webp`.
- feat(og): imagem social regenerada como `public/img/og-image-rev14.jpg` a partir da foto nova; `generate-og-image.py`, `generate-mpa-seo.mjs`, `verify-template.mjs` e os 19 shells apontam para rev14. `hero-fleet-v5.webp` e `og-image-rev13.jpg` ficam na pasta (soft delete).
- Resolve a pendência de 26/10 "a foto de fundo da Hero mostra o Caveirão de ré".

### 2026-11-17 · Enseada de Itaipu em Turismo
- content(turismo): o card "Itaipu" (destino 06) usa a vista aérea da enseada enviada pelo cliente, com a praia em destaque, os molhes de pedra, o costão e a ilha (`tourism/itaipu-enseada.webp`, 1448×1086, WebP). Nome novo porque `/img/*` tem cache imutável. `tourism/itaipu-praia.webp` fica na pasta (soft delete) e a linha anterior está comentada com `ARQUIVADO 2026-11-17` em `data/tourism.ts`. `verify-ulysses.mjs` exige o arquivo novo.
### 2026-11-16 · Fotos da seção História em Turismo
- content(turismo): a galeria de "História que navega com a gente" (`/turismo/#historia`) troca as duas fotos, como pediu o cliente: colaborador com o uniforme novo da Ulysses posicionando uma poita no Bote Caveirão (`tourism/historia-equipe-uniforme.webp`, de `Enviadas pelo cliente/OUTUBRO 2026 - fotos Ulysses III Novo reformado/IMG_6611.HEIC`) e canoas havaianas no dia do remo (`tourism/historia-dia-do-remo.webp`, quadro do vídeo `2024/ULYSSES/Mídias/4-DEZEMBRO/CANOAGEM/IMG_5215.MOV`). As duas têm 1080×1350. Script reprodutível: `scripts/prepare-historia-photos.py`.
- `historia-equipe.webp` e `historia-passeio.webp` ficam na pasta (soft delete); a marcação antiga está comentada com `ARQUIVADO 2026-11-16` em `segment-page.ts`. `verify-ulysses.mjs` passa a exigir os dois arquivos novos.
- Fotos com o uniforme antigo ("Ulysses Apoio Serviços Marítimos" ou "Ulysses Navegações") não entram, conforme o cliente.
- Itaipu (destino 06), Ulysses III reformada e foto 03 de "O suporte que começa em terra" já estavam publicadas na Vercel desde 27 e 28/10. O link `ulyssesapoiomaritimo.pages.dev` continua com a versão anterior a 27/10, porque a publicação automática da Cloudflare Pages foi desligada: conferir o site sempre por `ulyssesapoiomaritmo.vercel.app`.
- Continuam pendentes (fotos do cliente): Urca (destino 03) com o barco sem o toldo na frente e peças na caçamba da picape para o card "Suporte logístico". Não foram encontradas no Drive Impactei nem no acervo da ULOG.

### 2026-10-28 · Fotos novas da ULOG
- content(ulog): quatro fotos enviadas pelo cliente, otimizadas em WebP (versão grande e `-800`) em `public/img/ulysses/ulog/`:
  - card "Apoio terrestre": picape Ulysses e equipe levando carga ao navio no estaleiro (`ulog-triton-descarga-estaleiro`);
  - card "Suporte logístico": embarcação de apoio carregada de rancho à noite (`ulog-rancho-embarcacao-noite`);
  - "Equipe em campo", legenda "Manutenção de sinalização": técnico na boia amarela (`ulog-manutencao-boia-amarela`);
  - galeria "A base por dentro", categoria Operações: carga de lubrificantes no convés (`ulog-tambores-lubrificante-embarcacao`).
- As fotos de rancho e lubrificantes foram recortadas para tirar o carimbo de data e endereço do celular. As fotos anteriores ficam na pasta e comentadas com `ARQUIVADO 2026-10-28`.
- A foto do Mascote 5 com banhistas, enviada junto, não entrou na ULOG (decisão do cliente).
- Continuam pendentes: peças na caçamba da picape, poitas (fabricação e lançamento) e reunião de segurança com Michel e Bruno.

### 2026-10-27 · Deploy só na Vercel
- chore(deploy): a pedido do cliente, o site volta a ser publicado só pela Vercel (o deploy da Vercel não depende do GitHub Actions). A Cloudflare Pages deixa de publicar a cada push na `main`.
- `public/_headers`, `public/_redirects` e `.node-version` foram movidos para `archive/cloudflare-pages/` (soft delete), para a Vercel não servir esses arquivos como estáticos. Cabeçalhos e redirecionamentos continuam no `vercel.json`.

### 2026-10-27 · Ulysses III reformada
- content(frota): foto nova da Ulysses III reformada, enviada pelo cliente (`revision/ulysses-iii-reformado.webp`, 1792×1358). Entra no card e na página da embarcação em `/frota/`, na capa de `/sobre/` e na seção "Estrutura terrestre integrada ao mar" de `/operacao/`. A foto anterior (`revision/ulysses-iii-2026.webp`) fica na pasta (soft delete). Sai da lista de pendentes "Ulysses III reformado / após a docagem".

### 2026-10-27 — Foto da Praia de Itaipu em Turismo
- content(turismo): o card "Itaipu" (destino 06) usa a foto aérea da Praia de Itaipu enviada pelo cliente (`tourism/itaipu-praia.webp`, 1600×900). A foto anterior (`tourism/itaipu.webp`, que mostrava o canal) fica na pasta (soft delete). Sai da lista de fotos pendentes a "enseada de Itaipu com a pedra".

### 2026-10-26 — Deploy na Cloudflare Pages
- chore(deploy): o site também é publicado pela Cloudflare Pages, ligada ao repositório (branch de produção `main`). Configuração: comando `pnpm run build`, saída `dist`, Node 24 (`.node-version`).
- `public/_headers` repete os cabeçalhos de segurança e de cache do `vercel.json`; `public/_redirects` repete o 301 de `/frota/sd-ceara` para `/frota/caveirao-iii`. **Regra:** mudou cabeçalho ou redirecionamento no `vercel.json`, muda também nesses dois arquivos.
- A Pages serve `/politica-de-privacidade` a partir do `.html` e `/frota/` a partir do `index.html` da pasta, sem precisar dos rewrites do `vercel.json`.
- Canonical, Open Graph e sitemap continuam apontando para `ulyssesapoiomaritmo.vercel.app` até o cliente definir o domínio definitivo. (Atualizado em 2026-12-11: domínio definitivo `www.ulyssesapoio.com.br`.)

### 2026-10-26 — CEP da sede confirmado
- fix(endereco): CEP da sede em Itaipu (Rua Deputado Jorge Cury, Lote 18, Quadra 36) passa a 24320-330, confirmado pelo cliente. Atualizado em `CONTACT_CONFIG`, documentos legais, JSON-LD dos 19 shells e `replace-legacy-placeholders.mjs`; `verify-seo.mjs` exige o CEP novo e bloqueia o antigo 24346-098.

### 2026-10-26 — Mapa do Jurujuba Iate Clube
- fix(mapa): "Abrir no Google Maps" do rodapé e "Base de operações" do painel de contato usam o link enviado pelo cliente (`maps.app.goo.gl/qi9Bcfegoto1Hb386`). O mapa incorporado do rodapé centraliza nas coordenadas do clube (-22.9291922, -43.1151724).

### 2026-10-26 — Rancho na ULOG e em Operação
- content(ulog): card "Suporte logístico" passa a citar a entrega de rancho (alimentação) da terra aos navios, com veículos em terra e embarcações de apoio (informação do cliente: rancho = comida levada da terra aos navios maiores). Texto antigo comentado com `ARQUIVADO 2026-10-26`.
- content(operacao): a lista da seção ULOG ganhou o item "Entrega de rancho (alimentação) da terra aos navios, com veículos e embarcações de apoio".
- Pendente: foto de entrega de rancho (com a Jenifer, no Atendimento) e foto das peças na caçamba da picape para o card "Suporte logístico".

### 2026-10-26 — Ajustes da revisão de código
- fix(textos): só o que o cliente informou. Rodapé sem a frase "Daqui partem…"; poitas com "lançamento no local da operação"; seção ULOG de Operação cita "Itaipu, Niterói" em vez do endereço completo no meio da frase; "Estrutura terrestre integrada ao mar" fala da ULOG em Itaipu (base de operações = Iate Clube).
- fix(legal): Política de Cookies com data de atualização 26/10/2026, como Privacidade e Termos.
- chore(scripts): `replace-legacy-placeholders.mjs` usa a sede nova; `verify-ulysses.mjs` passa a conferir o título do rodapé, a linha "Sede e ULOG", a capa Oceanic de Turismo e a seção de poitas da ULOG.
- docs: nota de atualização em `docs/global-footer-map.md`; `<noscript>` da ULOG alinhado ao nome "Logística Terrestre".

### 2026-10-26 — Endereços sem palavra sozinha na última linha
- style(endereco): nos endereços de `CONTACT_CONFIG` e dos documentos legais, "– RJ" e "CEP 24346-098" usam espaço inquebrável (` ` / `&nbsp;`) e junção sem quebra depois do travessão (`⁠` / `&#8288;`). No celular, o CEP e a UF não ficam mais sozinhos na última linha (regra contra palavras viúvas). Conferido em 390 px no rodapé, no painel de contato e na página ULOG.

### 2026-10-26 — ULOG: Logística Terrestre, poitas e legendas
- content(ulog): a ULOG passa a se apresentar como "Logística Terrestre" (não "Integrada"): kicker do Hero, título do bloco "Da base ao mar", alt do logo, kicker da seção ULOG em Operação, `<title>` e descrição de SEO. O endereço de Itaipu continua; a ULOG é descrita como base terrestre na sede da empresa.
- feat(ulog): nova seção "Fabricação e lançamento de poitas" (`#poitas`), entre "Do pátio ao cais" e "Equipe em campo". Texto só com o que o cliente informou (poitas de concreto sob encomenda, conforme demanda e modelo, e lançamento no local). Dados em `data/ulog-poitas.ts`; cards de texto reaproveitam `.atlas-ulog-service-card`. Fotos das etapas aguardam o portfólio do cliente.
- content(ulog): "Equipe em campo" — legenda "Operação na boia" virou "Manutenção de sinalização".
- content(ulog): galeria "A base por dentro" — o card "Picape e bote no pátio" saiu (a Saveiro não faz mais parte da frota; linha comentada com `ARQUIVADO 2026-10-26`, arquivo mantido) e "Motor de popa na base" virou "Manutenção de motores na base".
- Etapa "Planejamento de operações" (reunião de operação antecipada, com foco em segurança) já escrita e comentada em `data/ulog-process.ts`; entra quando chegar a foto da reunião com Michel e Bruno.
- Pendente (fotos do cliente): Triton descarregando material no estaleiro (card 03, Apoio terrestre), peças na caçamba da picape (card 04, Suporte logístico), foto atualizada de manutenção de sinalização em boia (Equipe em campo), etapas de fabricação e lançamento de poitas e reunião de segurança.

### 2026-10-26 — Capa de Turismo com a Oceanic 32
- content(turismo): a Hero de `/turismo/` usa a foto da lancha Oceanic 32 (`revision/oceanic32-turismo.webp`, 1350×949), como pediu o cliente. `tourism/hero-baia.webp` fica na pasta (soft delete). `verify-ulysses.mjs` atualizado.
- A foto tem 1350 px de largura: em telas de 1920 px ela é ampliada. Pedir ao cliente o original em alta resolução.
- Pendente (fotos do cliente): enseada da Praia Vermelha (destino 01; a foto atual mostra embarcação errada), Urca (destino 03; o barco não tem mais o toldo na frente), enseada de Itaipu com a pedra (destino 06; a atual mostra o canal), Ulysses III reformado e duas fotos da equipe trabalhando com uniforme Ulysses para a seção História (dia do remo).

### 2026-10-26 — Diferenciais de Operação Marítima
- content(operacao): card "Frota própria" usa a foto da frota reunida da Hero da home (`hero-fleet-v5.webp`), como pediu o cliente. `frota-propria.webp` fica na pasta (soft delete).
- content(operacao): o card 03 deixou de ser "Estrutura terrestre" e passou a "Equipe multidisciplinar", com a descrição "Equipe especializada, com 20 anos de operações marítimas." (dado do cliente). Slug `equipe-multidisciplinar`; `verify-ulysses.mjs` atualizado.
- content(operacao): card "Conhecimento local" com o diferencial descrito pelo cliente: entrar em locais da Baía de Guanabara onde ninguém navega, como áreas assoreadas e de navegação difícil.
- Textos antigos comentados com `ARQUIVADO 2026-10-26` em `data/operation-differentials.ts`.
- Pendente (fotos do cliente): equipe especializada (card 03), área assoreada ou lagoa de navegação difícil (card 04), panorâmica da base de Itaipu (seção ULOG), Triton à beira da lagoa por drone (seção "Estrutura terrestre integrada ao mar"), Oceanic 32 em operação sem a boia de turismo e Ulysses III após a docagem.

### 2026-10-26 — Cards da Hero da home
- content(home): o rótulo acima de "Operação Marítima" passa a ser "Ulysses Comercial" (antes "Comercial").
- content(home): o card da ULOG passa a "Logística Terrestre" (antes "Logística Integrada"), conforme o nome da ULOG pedido pelo cliente.
- Pendente: a foto de fundo da Hero (`hero-fleet-v5.webp`) mostra o Caveirão de ré; trocar quando o cliente enviar a nova foto da frota.

### 2026-10-26 — Sede em Itaipu e base de operações no Jurujuba Iate Clube
- fix(endereco): regra do cliente "base é diferente de sede". **Sede** e ULOG: Rua Deputado Jorge Cury, Lote 18, Quadra 36 – Itaipu, Niterói – RJ (`CONTACT_CONFIG.location*`). **Base de operações**: Jurujuba Iate Clube (`CONTACT_CONFIG.baseName`, `baseCity`, `footer*`), também no mapa do rodapé.
- Rodapé: título "Jurujuba Iate Clube" (antes o endereço saía repetido no `h2` e no `p`) e linha "Sede e ULOG" com link para o mapa de Itaipu. Painel de contato: "Base de operações" e "Sede e ULOG".
- Política de Privacidade e Termos de Uso com a sede em Itaipu (data de atualização 26/10/2026). JSON-LD dos 19 shells regenerado; `verify-seo.mjs` exige a sede de Itaipu e falha se o endereço antigo (Tv. José Mauricio, 72) voltar.
- Pendente com o cliente: endereço completo do Jurujuba Iate Clube e confirmação do CEP 24346-098 para o lote 18, quadra 36. Detalhes em `docs/cookie-banner-e-sede.md`.

### 2026-10-16 — SD Ceará passa a se chamar Caveirão III
- content(frota): embarcação renomeada a pedido do cliente. Slug `sd-ceara` → `caveirao-iii` em `data/fleet.ts`, `data/landing-content.ts`, `vite.config.ts`, `scripts/generate-mpa-seo.mjs`, `verify-seo.mjs`, `verify-ulysses.mjs` e sitemap. Nova página `/frota/caveirao-iii`.
- Redirecionamento 301 de `/frota/sd-ceara` para `/frota/caveirao-iii` em `vercel.json` (preserva links e indexação).
- Soft delete: `frota/sd-ceara/index.html` fica no repositório, fora do build. A foto continua em `img/ulysses/atlas/sd-ceara.webp` (só o nome do arquivo é antigo). Especificações sem alteração.

### 2026-10-16 — Fotos retiradas da ULOG a pedido do cliente
- content(ulog): saem da galeria "A base por dentro" as fotos "A base vista de cima", "Pátio e galpões" e "Manutenção de âncora"; saem de "Equipe em campo" as fotos posadas "Galpão de embarcações" e "Oficina da base". As mesmas cenas saíram do mosaico do Hero e o diferencial "Estrutura terrestre" de Operação voltou à foto original (`atlas/operation-differentials/estrutura-terrestre.webp`, usada até 13/10). Soft delete: linhas comentadas com `ARQUIVADO 2026-10-16` em `data/ulog-photos.ts` e `data/ulog-team.ts`; arquivos WebP mantidos.
- fix(mosaico): faixas com poucas fotos repetem fotos em ciclo até 8 itens por metade do trilho (`photo-marquee.ts`), para o loop cobrir telas de 1920 px sem vão.
- "Equipe em campo" agora tem 2 fotos alinhadas à direita; texto ajustado para o que as fotos mostram (sinalização náutica).

### 2026-10-13 — Fotos reais 2025/2026 na frota e nos serviços (fase 1)
- content(frota): Caveirão II, Rinter II e Ulysses IV ganharam fotos reais do acervo do cliente (`public/img/ulysses/atlas/frota-2026/`, 1200×653). Origem: `G:\Meu Drive\2025\Ulysses\Embarcações`, `Mídias\4-outubro` e `G:\Meu Drive\2026\ULYSSES\mídias\3- Agosto`. Os WebP antigos ficam na pasta (soft delete).
- content(operacao): cards de Transporte, Mergulho e Sinalização com fotos reais de 2025/2026 (`atlas/services-2026/`, 1200×718) e `alt` descritivo (antes vazio). Diferencial "Estrutura terrestre" passou a usar a vista aérea da base ULOG.
- Script reprodutível: `scripts/prepare-site-photos-2026.py`. `verify-ulysses.mjs` aceita pasta de serviços datada (`services-AAAA`).
- Pendências (aguardando cliente): fotos de inspeção subaquática, batimetria/sondagem, monitoramento ambiental e rancho; divergências de especificação entre o site e o APT rev15.

### 2026-10-13 — Mosaico de fotos em movimento no Hero da ULOG
- feat(ulog): fundo do Hero de `/ulog-apoio-terrestre/` virou um mosaico de 4 faixas de fotos reais (equipe, operações e base) deslizando em sentidos alternados, sob véu navy. Componente genérico `components/photo-marquee.ts` (`renderPhotoMarquee` + `initPhotoMarquees`), dados em `data/ulog-hero-mosaic.ts`, tipo `DecorativeTile` no contrato.
- 24 miniaturas 400×300 (~12 KB cada, ~290 KB no total) em `public/img/ulysses/ulog/mosaico/`, geradas por `scripts/prepare-ulog-mosaic.py`.
- Acessibilidade e desempenho: faixas `aria-hidden`, botão pausar/retomar (WCAG 2.2.2; no celular fica no topo, fora da barra fixa), animação parada fora da tela e com `prefers-reduced-motion`, `fetchpriority="low"` nas miniaturas.
- **Regra:** a CSP do site (`default-src 'self' https:`) bloqueia atributo `style` inline. Componentes não usam `style=""`; variações vão para classes ou `:nth-child` no CSS.
- Sem o mosaico, a regra antiga do `::before` (foto do escritório) volta a valer (Safe Widget).

### 2026-10-13 — Fotos reais da base e das operações na ULOG
- docs(ulog): contrato de dados da página em `assets/js/contracts/ulog.contract.ts` (tipos `ResponsiveImage`, `UlogService`, `ProcessStep`, `GalleryPhoto`, `CaptionedImage` e validadores). Regras em `docs/contratos/ulog-pagina.md`. **Regra:** dado novo da ULOG entra primeiro no contrato; componente filtra a entrada com `validList(itens, isValidX)`.
- perf(ulog): 26 fotos do acervo `Fotos ULOG - organizadas` convertidas para `public/img/ulysses/ulog/` em duas larguras (`<slug>.webp` até 1600 px e ≤ 195 KB; `<slug>-800.webp` ≤ 70 KB) por `scripts/prepare-ulog-photos.py`. Placas legíveis pixelizadas em duas fotos. `ulog-patio-prancha-embarcacao` e `ulog-boias-galpao-detalhe` ficam de reserva (fora da página).
- feat(ulog): cards de "Apoio à mobilização" ganharam foto (`data/ulog-services.ts`). A lista antiga `services` em `ulog-page.ts` fica como fallback só texto (`@deprecated`).
- feat(ulog): novas seções "Da base ao cais" (4 etapas, fundo navy), "Equipe em campo" (4 fotos) e "A base por dentro" (galeria com filtro por categoria e lightbox), entre os serviços e o bloco editorial. Hero, Estrutura em Itaipu, editorial e contato não mudaram.
- feat(componentes): `responsive-image.ts`, `process-steps.ts`, `photo-gallery.ts` e `lightbox.ts`, genéricos e reutilizáveis em qualquer página; CSS em `assets/css/galeria.css` (classes `.etapas`, `.galeria`, `.lightbox`). Ícone `expand` no mapa de ícones.
- A galeria antiga "Operação em terra" continua desligada (`ULOG_GALLERY_ENABLED = false`).

### 2026-10-07 — Cards dos veículos em "Estrutura em Itaipu"
- feat(ulog): a imagem em grade `ulog-estrutura-itaipu.png` saiu da seção "Estrutura em Itaipu". No lugar, `renderFleetCards()` (em `assets/js/components/ulog-page.ts`) mostra um card por veículo, com foto e descrição abaixo: Fiat Strada (`ulog-carro-3d.webp`) e Mitsubishi Triton (`ulog-triton-3d.webp`).
- Dados em `assets/js/data/ulog-fleet.ts` (`ULOG_FLEET`). Lista vazia devolve `""` (SafeWidget). CSS `.atlas-ulog-fleet` / `.atlas-ulog-vehicle` em `assets/css/ulog.css`: 2 colunas no desktop, 1 coluna até 760px.
- `ulog-estrutura-itaipu.png` e as regras `.atlas-ulog-intro__media` permanecem (soft delete).

### 2026-10-07 — Foto do escritório na ULOG
- feat(ulog): `public/img/ulysses/atlas/ulog-escritorio-ulysses.webp` (2000×1500, ~100 KB, redimensionada de 4032×3024) é o fundo da Hero da página ULOG (`.atlas-ulog-hero::before` em `assets/css/ulog.css`) e a foto do bloco editorial "Da base ao mar".
- `ulog-caminhao-munck-transporte-bote-niteroi.webp` segue na galeria ULOG; `hero-fleet-v5.webp` segue na Hero da home e na OG. Nenhum arquivo removido.

### 2026-10-06 — Navy original restaurado como cor principal
- style(cores): os azuis royal/índigo da rev11 (`#0a1952`, `#10267a`, `#183b90`, `#0d2a78`, `#0d338c`, `#1d47a8`, `#1b2550` e os `rgba` derivados) voltaram ao navy original (`#061d34`, `#001e3b`, `#052b4d`, `#0a2945`, `#0d5790`, `#0a6d8d`, `#08243d`) em todos os CSS, em `DESIGN.md` e nos componentes. Só valores de cor mudaram; seletores e layout intactos.
- style(secoes-escuras): o gradiente oceano (ciano → índigo) das seções escuras foi desligado em `assets/css/brand-rev11.css`; elas usam navy sólido (`--brand-950`). A variável `--ocean-gradient` permanece definida para reativação.
- Acentos aqua/ciano, neutros e tipografia da rev11 não mudaram. OG não precisou ser regenerada: a foto, o véu neutro e o aqua do rótulo são os mesmos.

### 2026-10-06 — Foto da frota reunida v5 (substitui a v3)
- feat(frota): a foto definitiva do cliente é `public/img/ulysses/atlas/hero-fleet-v5.webp` (1672×941, convertida de RGBA para RGB). Usada na Hero da home e no bloco editorial "Da base ao mar" da ULOG, nos mesmos pontos da v3. A v3 permanece na pasta (soft delete).
- feat(og): OG regenerada como `public/img/og-image-rev13.jpg`; scripts de OG, SEO e validação apontam para rev13; 18 shells e sitemap regenerados.

### 2026-10-05 — Nova foto da frota reunida (v3)
- feat(home): a Hero da home usa `public/img/ulysses/atlas/hero-fleet-v3.webp` (1672×941), foto da frota Ulysses reunida na Baía de Guanabara entregue pelo cliente. `hero-fleet.webp` permanece na pasta (soft delete).
- feat(ulog): o bloco editorial "Da base ao mar" troca `ulog-frota-aerea.png` (6,7 MB) pela mesma `hero-fleet-v3.webp`.
- feat(og): OG regenerada com a nova foto como `public/img/og-image-rev12.jpg`; `generate-og-image.py`, `generate-mpa-seo.mjs` e `verify-template.mjs` apontam para rev12; os 18 shells e o sitemap foram regenerados por `pnpm run prepare:seo`.
- chore: `verify-ulysses.mjs` passa a exigir `hero-fleet-v3.webp` com `width="1672" height="941"` na Hero.

### 2026-10-05 — Hero da ULOG em coluna única
- feat(ulog): Hero de `/ulog-apoio-terrestre/` passou de duas colunas para coluna única, com texto, ações, veículos e endereço centralizados (mesmo padrão dos heróis de Operação e Turismo). Véu do fundo virou gradiente vertical.
- feat(ulog): a dupla de picapes é agora uma única imagem composta entregue pelo cliente, `public/img/ulysses/atlas/ulog-veiculos-duo-3d.webp` (2000×821), sem o espelhamento da Strada. As regras `.atlas-ulog-hero__visual--duo` foram substituídas; os ativos antigos permanecem na pasta. Detalhes em `docs/ulog-hero.md`.
- chore(ulog): seção "Operação em terra" (galeria) desligada por `ULOG_GALLERY_ENABLED = false` em `ulog-page.ts`. Soft delete: componente, dados, fotos e CSS permanecem; ver `docs/ulog-gallery.md`.
- style(tipografia): regra global contra palavras viúvas em `assets/css/design-system.css`: `p, figcaption, blockquote, dd { text-wrap: pretty }`. Nenhum parágrafo termina com uma palavra sozinha na última linha. Títulos seguem com `text-wrap: balance`.

### 2026-10-02 — Imagem Open Graph da identidade rev11
- feat(og): `scripts/generate-og-image.py` gera `public/img/og-image-rev11.jpg` (1200×630) com foto da frota, véu navy neutro, logo branco e título do APT rev11.
- feat(seo): os 18 shells apontam para a nova imagem e ganharam `og:image:secure_url`, `og:image:type`, `og:image:width`, `og:image:height` e texto alternativo descritivo; o JSON-LD usa a mesma URL.
- chore: script `pnpm run og`; `verify-template.mjs` aceita nomes versionados (`og-image-*.jpg`).

### 2026-10-02 — Ícones dos botões e menu em gaveta
- fix(botoes): a seta dos CTAs passou a ser SVG inline (`getIcon("arrow-right", 16, "u-btn-icone")`). A versão com `mask` CSS aparecia no Chrome headless, mas não no Chrome do Windows.
- fix(header): menu em gaveta até 1180 px (antes 900 px). Com 7 links, o menu encostava no logo entre 901 e 1180 px. O CTA do header não quebra mais em linhas.

### 2026-10-02 — Revisão "visual mais maduro"
- fix(hero): véus das fotos voltaram ao navy neutro original. O remapeamento de paleta os tinha deixado azuis.
- fix(hero): a home voltou às 3 colunas, sem a faixa de fatos sobreposta. O componente segue disponível, mas fora de uso.
- style(tipografia): títulos em Archivo 600, sem itálico, `font-stretch: 108%`, brancos sobre fundo escuro (o gradiente aqua foi removido); títulos do herói da home contidos em `clamp(1.75rem, 2.6vw, 2.5rem)`.
- style(ui): header em camada única (transparente no topo, faixa sólida ao rolar, sublinhado aqua no hover); botões com raio de 6 px e seta discreta; cards sem selo circular.
- style(componentes): raios menores e sem círculos em setores, cotação, faixa em movimento e barra mobile.
- fix(nav): links de âncora deixaram de receber `aria-current="page"`.

### 2026-10-02 — Componentes de UI/UX rev11
- feat(icones): `assets/js/utils/icons.ts` com mapa SVG único (`getIcon`).
- feat: novos SafeWidgets, cada um com CSS próprio em `assets/css/components/`: faixa de fatos, grade de setores, faixa em movimento, formulário de cotação via WhatsApp e barra de ações mobile.
- style(ui): `assets/css/brand-ui.css` com header em pílula, botões com chip de seta, cards arredondados com seta, marcador de título e revelação ao rolar.
- fix(nav): âncoras "Diferenciais" e "Contato" da home apontavam para seções inexistentes; o rodapé ganhou `id="rodape"`.
- fix(ui): botão "Conhecer a ULOG" ficava branco sobre fundo claro em Operação.
- docs: `docs/uiux-componentes.md`.

### 2026-10-02 — Identidade visual APT rev11
- chore(fonts): adicionada `@fontsource-variable/archivo` (autohospedada via Vite) para títulos h1/h2.
- style(cores): paleta navy remapeada para azul royal, índigo e oceano do APT rev11 em `design-system.css`, `style.css`, `atlas.css` e `ulog.css`, sem mudar seletores.
- style(identidade): nova camada independente `assets/css/brand-rev11.css` com títulos expandidos, gradiente oceano nas seções escuras, títulos aqua, molduras de foto e curva no herói.
- style(meta): `theme-color` unificado em `#10267a` nas 17 páginas.
- fix(scripts): validadores passaram a resolver a raiz com `fileURLToPath` (antes falhavam no Windows).
- docs: `docs/identidade-rev11.md` (regras, verificação e divergências de conteúdo PDF × site), `DESIGN.md` e `PRODUCT.md` atualizados. Elementor não alterado.

### 2026-08-16
- feat(design): adicionada camada `assets/css/design-system.css` com tokens em três níveis, direção editorial, foco visível, reduced motion e estados consistentes.
- feat(architecture): adicionados `safe-widget.ts`, `cookie-banner.ts`, `smooth-scroll.ts` e `site-config.ts`; entradas principal e legal passaram a compartilhar componentes isolados.
- docs(design): registrada a nova estratégia para reduzir IA slop sem remover o stylesheet legado ou conteúdo estrutural.
- docs(architecture): registrada a regra de isolamento SafeWidget e a composição de componentes reutilizáveis.
- fix(deploy): workflow cPanel passou a testar configuração e conexão FTP antes de instalar/deployar; template sem secrets executa somente build.
- docs(deploy): documentado o fluxo opcional e o resumo de execução do cPanel.
- chore(infra): adicionado gate de qualidade, package manager fixo, verificador estático, headers equivalentes Vercel/Apache e hosts Vite restritos.
- docs(infra): catalogado o hardening e os comandos de validação.
- fix(ci): cache do pnpm passou a ser resolvido depois da instalação da ferramenta, evitando falha do setup-node em runners limpos.
- fix(deps): Vite atualizado para 8.2.1 com lockfile regenerado; `pnpm audit --audit-level high` passou sem vulnerabilidades conhecidas.
- refactor(pages): quatro shells HTML passaram a compartilhar `main.ts`, `page-templates.ts` e o CSS global importado pela entrada JavaScript; `governance.ts` foi removido.
- feat(seo): metadata Open Graph/Twitter completa em todas as páginas, OG image padrão 1200×630 validada e rewrite Apache para URLs canônicas sem `.html`.
- feat(navbar): drawer mobile acessível com overlay, estados ativos por pathname, fechamento por Escape, retorno de foco, lock de scroll e variante opt-in `BRAND_CONFIG.logoShape = "round"`.
- docs(navbar): registrados o contrato de acessibilidade, a configuração de marca e os testes manuais de logo circular.
- feat(typography): padronizados títulos, botões, parágrafos, `line-height` e padding dos containers para desktop e mobile.
- chore(quality): adicionados contratos estáticos para proteger a escala tipográfica responsiva.

### 2026-07-12
- refactor: conteúdo de `artifacts/site-template/` movido para a raiz do repositório. O monorepo pnpm (Replit) mantinha o site dentro de subpasta, o que quebrava o build no GitHub Actions (`pnpm run build` na raiz esperava workspace com múltiplos pacotes). Repo agora contém apenas o site.
- chore: removidos do `main` — `lib/`, `scripts/`, `artifacts/api-server/`, `artifacts/mockup-sandbox/`, `pnpm-workspace.yaml`, arquivos de config Replit (`.replit`, `.replitignore`, `.agents/`, `.replit-artifact/`). Soft delete — snapshot completo preservado na branch `archived/monorepo-pre-flatten-20260712`.
- fix(build): `package.json` — removidas dependências `@replit/vite-plugin-*` (só funcionavam dentro do workspace pnpm original) e versões `catalog:` substituídas por versões fixas.
- fix(build): `vite.config.ts` — removido bloco condicional de plugins Replit-only.
- fix(build): `tsconfig.json`/`tsconfig.base.json` — `extends` corrigido para `./tsconfig.base.json` (era `../../`); removida `customCondition: "workspace"`.
- fix(deploy): `.github/workflows/deployCpanel.yml` — troca de `FTP-Deploy-Action` (ECONNRESET recorrente confirmado em runs anteriores) por `lftp` com mirror e retry configurável. Caminho de deploy agora `./dist/` (raiz), não mais `artifacts/site-template/dist/`.
