/* ══════════════════════════════════════════════════════════════
   BARRA DE AÇÕES MOBILE — Safe Widget, reutilizável
   Uso: mountMobileActionBar()  ou  mountMobileActionBar({ quoteHref: "#cotacao" })
   renderMobileActionBar(options) retorna "" sem link de WhatsApp (entry guard).
   Some enquanto #cotacao/#contato estiver ≥ 30% visível ou o menu mobile estiver aberto.
══════════════════════════════════════════════════════════════ */
import "../../css/components/mobile-action-bar.css";
import { CONTACT_CONFIG } from "../config/site-config";
import { getIcon } from "../utils/icons";
import { escapeHtml, safeInit } from "../utils/safe-widget";

export type MobileActionBarOptions = {
  whatsappHref?: string;
  quoteHref?: string;
  whatsappLabel?: string;
  quoteLabel?: string;
};

const DEFAULT_QUOTE_HREF = "#cotacao";
const DEFAULT_QUOTE_LABEL = "Pedir cotação";
const FALLBACK_QUOTE_LABEL = "Falar com a equipe";

export function renderMobileActionBar(options: MobileActionBarOptions = {}): string {
  const whatsappHref = options.whatsappHref ?? CONTACT_CONFIG.phoneHref;
  if (!whatsappHref) return "";

  const whatsappLabel = options.whatsappLabel ?? "WhatsApp";
  const quoteHref = options.quoteHref ?? DEFAULT_QUOTE_HREF;
  const quoteLabel = options.quoteLabel ?? DEFAULT_QUOTE_LABEL;
  const quoteIsExternal = /^https?:\/\//i.test(quoteHref);
  const quoteTarget = quoteIsExternal ? ` target="_blank" rel="noopener noreferrer"` : "";

  return `
    <nav class="u-acoes" aria-label="Ações rápidas">
      <a class="u-acoes__link u-acoes__link--whatsapp" href="${escapeHtml(whatsappHref)}" target="_blank" rel="noopener noreferrer">
        ${getIcon("message", 20, "u-acoes__icon")}
        <span>${escapeHtml(whatsappLabel)}</span>
      </a>
      <a class="u-acoes__link u-acoes__link--cotacao" href="${escapeHtml(quoteHref)}"${quoteTarget}>
        ${getIcon("calendar", 20, "u-acoes__icon")}
        <span>${escapeHtml(quoteLabel)}</span>
      </a>
    </nav>`;
}

function hasAnchorTarget(href: string): boolean {
  if (!href.startsWith("#") || href.length < 2) return false;
  try {
    return document.getElementById(decodeURIComponent(href.slice(1))) !== null;
  } catch {
    return false;
  }
}

function resolveOptions(options: MobileActionBarOptions): MobileActionBarOptions {
  const whatsappHref = options.whatsappHref ?? CONTACT_CONFIG.phoneHref;
  let quoteHref = options.quoteHref ?? DEFAULT_QUOTE_HREF;
  let quoteLabel = options.quoteLabel;

  if (quoteHref.startsWith("#") && !hasAnchorTarget(quoteHref)) {
    if (hasAnchorTarget("#contato")) {
      quoteHref = "#contato";
    } else {
      quoteHref = whatsappHref;
      quoteLabel = FALLBACK_QUOTE_LABEL;
    }
  }

  return { ...options, whatsappHref, quoteHref, quoteLabel };
}

export function mountMobileActionBar(options: MobileActionBarOptions = {}): void {
  safeInit("mobile-action-bar", () => {
    if (document.querySelector(".u-acoes")) return;

    const markup = renderMobileActionBar(resolveOptions(options));
    if (!markup) return;

    document.body.insertAdjacentHTML("beforeend", markup);
    const bar = document.querySelector<HTMLElement>(".u-acoes");
    if (!bar) return;
    document.body.classList.add("has-acoes-mobile");

    let contactVisible = false;
    let menuOpen = false;
    const sync = (): void => {
      const hidden = contactVisible || menuOpen;
      bar.classList.toggle("is-hidden", hidden);
      if (hidden) bar.setAttribute("aria-hidden", "true");
      else bar.removeAttribute("aria-hidden");
      bar.querySelectorAll("a").forEach((link) => {
        if (hidden) link.setAttribute("tabindex", "-1");
        else link.removeAttribute("tabindex");
      });
    };

    // Formulário de contato/cotação visível → a barra recua para não cobri-lo.
    const targets = ["cotacao", "contato"]
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (targets.length > 0 && "IntersectionObserver" in window) {
      const visibleTargets = new Set<Element>();
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.3) visibleTargets.add(entry.target);
            else visibleTargets.delete(entry.target);
          });
          contactVisible = visibleTargets.size > 0;
          sync();
        },
        { threshold: [0, 0.3] },
      );
      targets.forEach((target) => observer.observe(target));
    }

    // Menu mobile aberto → barra oculta.
    const header = document.querySelector<HTMLElement>(".atlas-header");
    if (header && "MutationObserver" in window) {
      const readMenu = (): void => {
        menuOpen = header.classList.contains("is-open");
        sync();
      };
      new MutationObserver(readMenu).observe(header, { attributes: true, attributeFilter: ["class"] });
      readMenu();
    }
  });
}
