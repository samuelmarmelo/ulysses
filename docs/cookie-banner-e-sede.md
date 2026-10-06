# Banner de cookies e endereço da sede

## Banner de cookies (LGPD)

`assets/js/components/cookie-banner.ts` monta o aviso em todas as páginas (`mountCookieBanner()` em `initGlobalWidgets`, `main.ts`). Estilos em `assets/css/components/cookie-banner.css`.

- O aviso aparece até o visitante clicar em **Aceitar cookies** ou **Recusar**. Navegar não conta como consentimento.
- A escolha fica em `localStorage["cookie_consent"]` como `{ value, savedAt }` e vale 12 meses, conforme a Política de Cookies. Valor antigo, expirado ou ilegível faz o aviso reaparecer.
- O botão **Preferências de cookies**, no rodapé global, reabre o aviso para revogar ou alterar a escolha (`[data-cookie-preferences]`).
- Desktop: faixa navy centralizada de até 960 px no rodapé da tela. Mobile: acima da barra de ações (WhatsApp/cotação), botões lado a lado.
- `getCookieConsent()` devolve a escolha válida ou `null`. Cada decisão emite `window` `"ulysses:cookie-consent"` com `detail` `"accepted"` ou `"rejected"`.

### Google Ads (futuro)

Carregar a tag do Google com Consent Mode v2 negado por padrão, **antes** do `main.ts`:

```html
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" });
</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=AW-XXXXXXXXX"></script>
```

O banner já chama `gtag("consent", "update", …)` com `granted` ou `denied` quando `window.gtag` existe, inclusive no carregamento seguinte com escolha salva. A Content-Security-Policy de `vercel.json` precisa liberar o script inline ou receber hash/nonce na hora de ativar.

## Endereço da sede

Endereço oficial: **Tv. José Mauricio, 72 – Jurujuba, Niterói – RJ, CEP 24370-195** (`CONTACT_CONFIG.footer*` em `site-config.ts`). Aparece no rodapé, no painel de contato de Operação e Turismo (rótulo "Sede"), nos dados estruturados de SEO (`generate-mpa-seo.mjs`, validado por `verify-seo.mjs`) e na Política de Privacidade e nos Termos de Uso.

O endereço de Itaipu (`CONTACT_CONFIG.location*`/`map*`) continua só onde se refere à base ULOG: página `/ulog-apoio-terrestre/` e seção ULOG de Operação.

Políticas atualizadas em 6 de outubro de 2026. A seção "Consentimento" da Política de Cookies passou a descrever o funcionamento real do aviso (consentimento só por clique, validade de 12 meses, revogação pelo rodapé).
