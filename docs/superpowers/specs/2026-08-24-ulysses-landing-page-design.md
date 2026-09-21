# Landing Page Ulysses — Especificação de Design

## Objetivo

Transformar as 19 páginas do PDF “APT - ULYSSES 2026 rev5” em uma landing page única, responsiva e semanticamente acessível. Cada página do material corresponde a uma seção na mesma ordem, preservando identidade, conteúdo e hierarquia visual, com correções ortográficas autorizadas.

## Escopo

- Substituir integralmente o frontend visual do template atual.
- Preservar a infraestrutura existente de Vite, TypeScript, deploy, segurança, LGPD e documentação.
- Usar somente HTML, CSS, JavaScript Vanilla e TypeScript.
- Manter dependências de produção em zero; Vite e TypeScript permanecem apenas como ferramentas de desenvolvimento.
- Extrair do PDF as fotografias necessárias, recortá-las e otimizá-las para web.
- Auto-hospedar Montserrat em formatos WOFF2.
- Implementar 19 seções, uma por página do PDF.
- Corrigir erros ortográficos sem alterar dados técnicos, contatos ou afirmações comerciais.

## Conteúdo e ordem das seções

1. Hero — Operações marítimas.
2. Nossos diferenciais.
3. Como atuamos — Logística Integrada.
4. Nossa frota.
5. Bote Caveirão.
6. Dona Laura VIII.
7. Lancha Oceanic 32.
8. Mascote / Traineira — especificação histórica; conteúdo atualmente arquivado fora do site publicado.
9. Rinter II / Traineira.
10. SD Ceará.
11. Caveirão II / Traineira.
12. Ulysses III / Traineira.
13. Ulysses IV.
14. Ulysses Open.
15. Ulysses V.
16. Nossa estrutura terrestre.
17. Setores em que atuamos.
18. Nossa trajetória.
19. Contato.

## Direção visual

O visual segue o PDF: azul-marinho profundo, azul oceano, ciano, branco e cinzas neutros. Títulos usam Montserrat em peso semibold ou bold, preferencialmente itálico quando o PDF assim indicar. Fundos da frota usam textura oceânica derivada do próprio material. Fotografias recebem recortes com cantos arredondados e bordas claras.

O desktop preserva a composição horizontal 16:9 do material sem transformar a seção inteira em imagem. O mobile reorganiza cada seção em fluxo vertical: título, texto, especificações e imagem, sem corte de conteúdo ou rolagem horizontal.

## Tipografia e espaçamento

- Fonte global: Montserrat auto-hospedada.
- Line-height global de textos: 1.5.
- H1: 2em no desktop e 6vw no mobile.
- H2: 1.5em no desktop e 5vw no mobile.
- H3: 1.2em no desktop e 4.5vw no mobile.
- H4: 1em semibold no desktop e 4vw semibold no mobile.
- Botões e parágrafos: 1em no desktop e 4vw no mobile.
- Seções estruturais: padding 4em 1em no desktop e 6vw 4vw no mobile.
- Limites mínimos e máximos com `clamp()` evitam texto excessivamente pequeno ou grande.

## Arquitetura

### Shell

`index.html` mantém metadados SEO, dados estruturados, favicons, preloads críticos e o ponto de montagem `#app`. O conteúdo visual é renderizado por TypeScript para preservar o padrão atual.

### Dados

`assets/js/data/landing-content.ts` centraliza textos, especificações técnicas, contatos e caminhos de imagens. Dados da frota usam uma interface única para eliminar repetição e impedir divergência entre seções.

### Componentes

- `site-header.ts`: navegação, menu mobile, acessibilidade e CTA.
- `hero-section.ts`: primeira dobra.
- `content-section.ts`: seções editoriais reutilizáveis.
- `fleet-overview.ts`: mosaico da frota.
- `vessel-section.ts`: componente reutilizável para as 11 embarcações.
- `contact-section.ts`: telefones, WhatsApp, e-mail, localização e site.
- `site-footer.ts`: identidade, links legais e ano.
- `safe-widget.ts`: isolamento de renderização e ações.

O orquestrador `main.ts` apenas compõe componentes, monta a página e inicializa comportamentos. Nenhuma regra comercial fica no orquestrador.

## Imagens

O PDF contém uma imagem JPEG achatada de 1920 × 1080 por página. As fotografias serão recortadas dessas imagens, sem reaproveitar texto rasterizado. Os recortes serão salvos em `public/img/ulysses/`, com nomes descritivos, dimensões explícitas e compressão apropriada.

Imagens abaixo da primeira dobra usam `loading="lazy"` e `decoding="async"`. O hero usa preload e prioridade alta. A página reserva largura e altura para reduzir deslocamento de layout.

## Responsividade

- Mobile-first.
- Breakpoint principal em 768 px.
- Nenhum tamanho estrutural fixo em pixels quando impedir adaptação.
- Imagens usam `object-fit: cover` e pontos focais por seção.
- Painéis horizontais do PDF tornam-se colunas no mobile.
- Áreas interativas possuem pelo menos 44 × 44 px.
- Navegação mobile fecha por botão, link, overlay e tecla Escape, com retorno de foco e bloqueio de rolagem.

## Comportamento

- Rolagem suave somente quando o usuário não solicitar movimento reduzido.
- Links de navegação apontam para IDs estáveis das seções.
- Telefones usam `tel:`; e-mail usa `mailto:`; WhatsApp usa URL oficial `wa.me`.
- A estrutura e o conteúdo permanecem legíveis caso um comportamento JavaScript falhe; aprimoramentos degradam localmente.
- Não há carrosséis, bibliotecas de animação, analytics ou formulários remotos neste escopo.

## SafeWidget e tolerância a falhas

Cada componente possui guard clause para dados ausentes. O orquestrador envolve mounts e interações com `safeWidget`, `safeInit` ou `safeAction`. Uma seção defeituosa retorna string vazia ou fallback local, sem interromper as demais.

## Acessibilidade

- HTML semântico com um único H1 e hierarquia sequencial.
- Link “Pular para o conteúdo”.
- Navegação por teclado e foco visível.
- Contraste mínimo WCAG 2.1 AA.
- Textos alternativos descrevem função e conteúdo das fotografias.
- Ícones decorativos usam `aria-hidden="true"`.
- Preferência `prefers-reduced-motion` desativa transições não essenciais.
- Zoom do navegador nunca é bloqueado.

## SEO e segurança

- Atualizar título, descrição, canonical, Open Graph, Twitter Card e Schema.org com dados da Ulysses.
- Manter `.htaccess`, `vercel.json`, CSP e demais headers; liberar apenas recursos locais necessários.
- Atualizar sitemap e robots para o domínio `ulyssesapoio.com.br`.
- Não incluir segredos, tokens ou dados privados no frontend.
- Imagem social local em 1200 × 630.

## Testes e verificação

- Testes unitários para renderização dos dados da frota e guard clauses.
- Testes de integração para garantir 19 seções, um H1 e links de contato corretos.
- Typecheck TypeScript sem erros.
- Validador estrutural atualizado para o novo conteúdo.
- Build Vite de produção.
- Auditoria visual em desktop e mobile.
- Verificação de console, overflow horizontal, foco por teclado, movimento reduzido e imagens ausentes.
- Execução do gate `pnpm run check`.

## Estratégia Git

- Branch: `feat/landing-page-ulysses-pdf`.
- Commit 1: especificação e plano.
- Commit 2: testes e arquitetura de conteúdo/componentes.
- Commit 3: imagens extraídas, tipografia e design responsivo.
- Commit 4: comportamento, acessibilidade, SEO e segurança.
- Commit 5: documentação e verificação final.

Cada commit deve ser independente, revisável e enviado ao GitHub. A branch não será mesclada automaticamente.

## Critérios de aceite

- As 19 páginas aparecem como 19 seções na ordem correta.
- O desktop é visualmente fiel ao PDF.
- O mobile preserva todo o conteúdo sem cortes.
- Montserrat é servida localmente.
- Fotografias são extraídas do PDF e otimizadas.
- Erros ortográficos evidentes estão corrigidos.
- Não há dependências de produção adicionais.
- Typecheck, testes, validador e build terminam sem falhas.
- A página opera por teclado, respeita movimento reduzido e não apresenta erros no console.
- A branch remota contém commits separados e está pronta para revisão.
