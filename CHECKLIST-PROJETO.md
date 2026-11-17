# CHECKLIST DE ENTREGA — Template Base Site

> Use este checklist antes de entregar o site ao cliente ou subir para produção.
> ☐ = pendente | ☑ = concluído

---

## FASE 1 — Conteúdo

### Textos
- [ ] Título da página (`<title>`) personalizado e único
- [ ] Meta description personalizada (máx. 160 caracteres)
- [ ] H1 único e otimizado para SEO
- [ ] Todos os "Lorem ipsum" substituídos por conteúdo real
- [ ] Topbar com mensagem de urgência real
- [ ] Hero: título, subtítulo e CTAs com copy real
- [ ] Seção Serviços: nomes, descrições e preços reais
- [ ] Seção Sobre: história real da empresa/especialista
- [ ] MVV (Missão, Visão, Valores) preenchidos
- [ ] Diferenciais reais e específicos
- [ ] Planos com preços e funcionalidades reais
- [ ] FAQ com 5-10 perguntas reais dos clientes

### Mídia
- [ ] Logo da empresa (`.webp`, máx. 40px height)
- [ ] Foto do hero (`hero-foto.webp`, 4:5, ≥1200px)
- [ ] Imagem OG (`og-image.jpg`, 1200×630px)
- [ ] Foto da seção Sobre (`sobre.webp`, 4:3)
- [ ] Prints dos clientes atendidos (carrossel)
- [ ] Vídeo de apresentação (MP4) ou embed YouTube/Vimeo
- [ ] Thumbnail do vídeo (`video-thumb.webp`)
- [ ] Favicon (`favicon.ico`, `favicon.webp`, `apple-touch-icon.png`)

### Informações de Contato
- [ ] WhatsApp real configurado (topbar, flutuante, CTAs, footer)
- [ ] E-mail real configurado
- [ ] Endereço real configurado
- [ ] Horário de atendimento real
- [ ] Links das redes sociais reais (Instagram, LinkedIn, YouTube, etc.)
- [ ] Embed do Google Maps com localização real

---

## FASE 2 — Governança LGPD

### Documentos Legais
- [ ] Política de Privacidade com dados reais da empresa (CNPJ, endereço, e-mail DPO)
- [ ] Termos de Uso com dados reais
- [ ] Política de Cookies listando TODAS as ferramentas usadas
- [ ] Data de última atualização dos documentos correta

### Implementação LGPD
- [ ] Cookie banner presente em todas as páginas
- [ ] Cookie banner funciona: aceitar salva em `localStorage`
- [ ] Cookie banner funciona: recusar salva em `localStorage`
- [ ] Scripts de analytics/rastreamento carregam APENAS após aceite
- [ ] Formulário de contato com aviso de privacidade
- [ ] E-mail do encarregado de dados (DPO) configurado

---

## FASE 3 — SEO e Schema.org

### Meta Tags
- [ ] `<title>` único em cada página
- [ ] `<meta name="description">` único em cada página
- [ ] `<link rel="canonical">` com URL correta em cada página
- [ ] Open Graph: `og:title`, `og:description`, `og:image`, `og:url` em cada página
- [x] Imagem OG 1200×630 com a arte real do cliente (`og-image-rev15.jpg`, gerada por `pnpm run og`); regenerar com nome novo a cada mudança de identidade
- [ ] `og:image` usa URL absoluta e aponta para asset publicado
- [ ] Twitter Card configurado com `summary_large_image` e `twitter:image`
- [ ] Preview validado em WhatsApp/LinkedIn/Facebook/X após publicação
- [ ] `<meta name="robots" content="index, follow">`

### Schema.org
- [ ] Schema LocalBusiness preenchido com dados reais
- [ ] `name`, `url`, `telephone`, `email`, `address` reais
- [ ] `openingHoursSpecification` correto
- [ ] `sameAs` com links das redes sociais reais
- [ ] `logo` e `image` com URLs absolutas

### Sitemap
- [ ] `sitemap.xml` com `<loc>` usando domínio real
- [ ] `<lastmod>` atualizado
- [ ] Sitemap submetido no Google Search Console

---

## FASE 4 — Performance

### Imagens
- [ ] Todas as imagens em formato `.webp`
- [ ] Imagens com `loading="lazy"` (exceto hero)
- [ ] Hero com `loading="eager"` e `fetchpriority="high"`
- [ ] Atributos `width` e `height` em todas as `<img>`
- [ ] Imagens comprimidas (use squoosh.app ou imagemin)

### Fontes
- [ ] DM Sans auto-hospedada em `assets/fonts/`
- [ ] `@font-face` descomentado em `style.css`
- [ ] `<link rel="preload">` dos woff2 no HTML
- [ ] Removido o `<link>` do Google Fonts CDN
- [ ] `font-display: swap` no CSS

### Scripts e CSS
- [ ] Cache-bust `?v=X.X.X` em todos os assets
- [ ] Vídeo com `preload="none"` e overlay de play

### Ferramentas de Validação
- [ ] Google PageSpeed Insights: ≥ 90 em mobile
- [ ] Google PageSpeed Insights: ≥ 95 em desktop
- [ ] WebAIM Contrast Checker: aprovado
- [ ] W3C Validator: sem erros críticos

---

## FASE 5 — Segurança e Headers HTTP

### Vercel
- [ ] `vercel.json` com headers de cache configurados

### Apache (.htaccess)
- [ ] `Strict-Transport-Security` configurado
- [ ] `X-Content-Type-Options: nosniff`
- [ ] `X-Frame-Options: SAMEORIGIN`
- [ ] `X-XSS-Protection: 1; mode=block`
- [ ] `Referrer-Policy: no-referrer-when-downgrade`
- [ ] GZIP habilitado
- [ ] Redirecionamento HTTP → HTTPS ativo
- [ ] `Options -Indexes` (bloqueia listagem de diretórios)

---

## FASE 6 — Funcionalidade e QA

### Desktop (Chrome, Firefox, Safari, Edge)
- [ ] Navbar sticky funciona
- [ ] Escala tipográfica segue h1 2em, h2 1.5em, h3 1.2em, h4 1em semibold, botões/parágrafos 1em
- [ ] `line-height: 1.5em` e `.container { padding: 4em 1em; }` são aplicados
- [ ] Menu mobile abre e fecha em drawer lateral com overlay
- [ ] Drawer fecha por botão, overlay, link e tecla Escape
- [ ] Foco retorna ao botão de abertura e o scroll do body é bloqueado enquanto o drawer está aberto
- [ ] Estado ativo da rota é refletido nos links
- [ ] Variante `BRAND_CONFIG.logoShape = "round"` é verificada com uma logo circular real
- [ ] Smooth scroll para âncoras
- [ ] FAQ accordion abre e fecha corretamente (apenas um por vez)
- [ ] Carrossel navega com botões e dots
- [ ] Vídeo play overlay funciona
- [ ] Formulário de contato valida campos obrigatórios
- [ ] WhatsApp flutuante abre corretamente
- [ ] Cookie banner aparece na primeira visita
- [ ] Cookie banner não aparece após aceite (localStorage)
- [ ] Animações fade-in funcionam ao scroll

### Mobile (iOS Safari, Android Chrome)
- [ ] Escala tipográfica segue h1 6vw, h2 5vw, h3 4.5vw, h4 4vw, botões/parágrafos 4vw
- [ ] `.container { padding: 12vw 3vw; }` é aplicado
- [ ] Layout responsivo em 375px (iPhone SE)
- [ ] Layout responsivo em 390px (iPhone 14)
- [ ] Layout responsivo em 768px (iPad)
- [ ] Touch events funcionam no carrossel
- [ ] WhatsApp flutuante posicionado corretamente
- [ ] Formulário abre teclado sem causar zoom

### Acessibilidade
- [ ] Navegação por teclado (Tab) funciona em todos os elementos
- [ ] Screen reader: imagens com alt descritivo
- [ ] Screen reader: botões com aria-label
- [ ] Contraste de cores aprovado (WCAG 2.1 AA)

---

## FASE 7 — Deploy e Pós-entrega

### Antes do Deploy
- [ ] Domínio configurado no Vercel/hospedagem
- [ ] HTTPS ativo no domínio de produção
- [ ] Variáveis de ambiente configuradas (se houver)
- [ ] Build de produção testada localmente (`pnpm run serve`)

### Analytics e Tracking
- [ ] Google Analytics conectado e recebendo dados
- [ ] Google Search Console verificado
- [ ] Meta Pixel instalado (se solicitado)
- [ ] Eventos de conversão configurados (formulário, WhatsApp)

### Pós-entrega
- [ ] Sitemap submetido no Google Search Console
- [ ] URL submetida para indexação imediata no GSC
- [ ] Cliente treinado para atualizar conteúdo
- [ ] Credenciais de acesso entregues ao cliente
- [ ] Backup inicial realizado
