# Ulysses Apoio Marítimo — documentação da landing page

## Estrutura

- `index.html`: shell, SEO, Open Graph e dados estruturados.
- `assets/js/data/landing-content.ts`: conteúdo factual das 19 seções.
- `assets/js/components/landing.ts`: componentes reutilizáveis da página.
- `assets/js/main.ts`: montagem e comportamentos isolados.
- `assets/css/design-system.css`: fontes, tokens e regras globais.
- `assets/css/style.css`: composição responsiva das seções.
- `public/img/ulysses/`: recortes extraídos do PDF e proveniência.

## Validação

Execute `pnpm run check`. O comando realiza typecheck, build Vite e validação das 19 seções, SEO, contatos e ativos essenciais.

## Conteúdo

Para alterar textos ou especificações, edite apenas `landing-content.ts`. Não inclua certificações, métricas, clientes ou promessas que não estejam confirmados em fonte aprovada.

