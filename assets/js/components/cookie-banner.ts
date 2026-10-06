/* ══════════════════════════════════════════════════════════
   BANNER DE COOKIES (LGPD) — Safe Widget, global
   Uso: mountCookieBanner() em main.ts, depois do render da página.
   Mostra o aviso até o visitante aceitar ou recusar; a escolha vale
   12 meses (Política de Cookies). Qualquer elemento [data-cookie-preferences]
   reabre o banner para revogar ou alterar o consentimento.

   Google Ads (futuro): carregar a tag com Consent Mode v2 em "denied"
   por padrão. Este módulo chama gtag("consent", "update", …) quando a
   função existir e emite o evento "ulysses:cookie-consent" com a escolha.
════════════════════════════════════════════════════════════ */
import "../../css/components/cookie-banner.css";
import { STORAGE_KEYS, type CookieConsent } from "../config/site-config";
import { safeInit } from "../utils/safe-widget";

const CONSENT_TTL_MS = 365 * 24 * 60 * 60 * 1000;
export const COOKIE_CONSENT_EVENT = "ulysses:cookie-consent";

type StoredConsent = { value: CookieConsent; savedAt: number };
type Gtag = (command: "consent", action: "update", params: Record<string, "granted" | "denied">) => void;

/** Escolha válida do visitante, ou null quando ausente, expirada ou ilegível. */
export function getCookieConsent(): CookieConsent | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.cookieConsent);
    if (!raw) return null;
    const stored = JSON.parse(raw) as Partial<StoredConsent>;
    if (stored.value !== "accepted" && stored.value !== "rejected") return null;
    if (typeof stored.savedAt !== "number" || Date.now() - stored.savedAt > CONSENT_TTL_MS) return null;
    return stored.value;
  } catch {
    return null;
  }
}

function applyConsent(value: CookieConsent): void {
  const state = value === "accepted" ? "granted" : "denied";
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag === "function") {
    gtag("consent", "update", { ad_storage: state, ad_user_data: state, ad_personalization: state, analytics_storage: state });
  }
  window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_EVENT, { detail: value }));
}

function renderCookieBanner(): string {
  return `<section id="cookie-banner" class="cookie-banner" role="region" aria-label="Aviso de cookies" hidden>
    <p class="cookie-banner__text">Usamos cookies essenciais para o funcionamento do site e, com a sua permissão, cookies de medição e publicidade. Saiba mais na <a href="/politica-de-cookies">Política de Cookies</a> e na <a href="/politica-de-privacidade">Política de Privacidade</a>.</p>
    <div class="cookie-banner__actions">
      <button type="button" class="cookie-banner__button" data-cookie-choice="rejected">Recusar</button>
      <button type="button" class="cookie-banner__button cookie-banner__button--primary" data-cookie-choice="accepted">Aceitar cookies</button>
    </div>
  </section>`;
}

export function mountCookieBanner(): void {
  safeInit("cookie-banner", () => {
    if (document.getElementById("cookie-banner")) return;
    document.body.insertAdjacentHTML("beforeend", renderCookieBanner());
    const banner = document.getElementById("cookie-banner");
    if (!banner) return;

    const show = (): void => {
      banner.hidden = false;
      document.body.classList.add("has-cookie-banner");
    };
    const hide = (): void => {
      banner.hidden = true;
      document.body.classList.remove("has-cookie-banner");
    };

    const current = getCookieConsent();
    if (current) applyConsent(current);
    else show();

    banner.querySelectorAll<HTMLButtonElement>("[data-cookie-choice]").forEach((button) => {
      button.addEventListener("click", () => {
        const value = button.dataset.cookieChoice as CookieConsent;
        try {
          window.localStorage.setItem(STORAGE_KEYS.cookieConsent, JSON.stringify({ value, savedAt: Date.now() } satisfies StoredConsent));
        } catch {
          // Armazenamento bloqueado: a escolha vale só para esta visita.
        }
        applyConsent(value);
        hide();
      });
    });

    document.querySelectorAll<HTMLElement>("[data-cookie-preferences]").forEach((trigger) => {
      trigger.addEventListener("click", (event) => {
        event.preventDefault();
        show();
        banner.querySelector<HTMLButtonElement>("[data-cookie-choice]")?.focus();
      });
    });
  });
}
