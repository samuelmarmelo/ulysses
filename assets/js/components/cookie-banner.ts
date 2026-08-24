import { STORAGE_KEYS, type CookieConsent } from "../config/site-config";
import { safeInit } from "../utils/safe-widget";

/** Inicializa o consentimento sem presumir que o banner exista no DOM. */
export function initCookieBanner(): void {
  safeInit("cookie-banner", () => {
    const banner = document.getElementById("cookie-banner");
    if (!banner) return;

    const accept = document.getElementById("cookie-accept");
    const reject = document.getElementById("cookie-reject");
    const stored = window.localStorage.getItem(STORAGE_KEYS.cookieConsent) as CookieConsent | null;

    if (stored === "accepted" || stored === "rejected") {
      banner.classList.add("is-hidden");
      return;
    }

    const saveConsent = (value: CookieConsent): void => {
      window.localStorage.setItem(STORAGE_KEYS.cookieConsent, value);
      banner.classList.add("is-hidden");
    };

    accept?.addEventListener("click", () => saveConsent("accepted"));
    reject?.addEventListener("click", () => saveConsent("rejected"));
  });
}
