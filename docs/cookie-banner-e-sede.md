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

## Sede × base de operações

Regra do cliente (2026-10-26): **base é diferente de sede**.

| Papel | Endereço | Onde fica no código | Onde aparece |
|---|---|---|---|
| **Sede** da empresa e base terrestre da **ULOG** | Rua Deputado Jorge Cury, Lote 18, Quadra 36 – Itaipu, Niterói – RJ, CEP 24346-098 | `CONTACT_CONFIG.location*` / `map*` | Dados estruturados de SEO (`generate-mpa-seo.mjs`, validado por `verify-seo.mjs`), Política de Privacidade, Termos de Uso, rodapé ("Sede e ULOG"), painel de contato ("Sede e ULOG"), página ULOG e seção ULOG de Operação |
| **Base de operações** | Jurujuba Iate Clube – Jurujuba, Niterói – RJ | `CONTACT_CONFIG.baseName`, `baseCity`, `footer*` | Título e mapa do rodapé, painel de contato ("Base de operações") e mapa opcional do painel |

- O link do mapa é o enviado pelo cliente em 2026-10-26 (`https://maps.app.goo.gl/qi9Bcfegoto1Hb386`); o mapa incorporado do rodapé usa as coordenadas do mesmo ponto (-22.9291922, -43.1151724). Rua e número do clube não foram informados: o texto segue "Jurujuba Iate Clube – Jurujuba, Niterói – RJ".
- O CEP 24346-098 já era usado para a Rua Deputado Jorge Cury; o cliente informou o lote e a quadra sem CEP. Confirmar com o cliente.
- Endereço anterior (Tv. José Mauricio, 72 – Jurujuba, CEP 24370-195) saiu do site em 2026-10-26 a pedido do cliente; `verify-seo.mjs` falha se ele voltar.
