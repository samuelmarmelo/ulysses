import { safeInit } from "./safe-widget";

export function initSmoothScroll(): void {
  safeInit("smooth-scroll", () => {
    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (event) => {
        const href = anchor.getAttribute("href");
        if (!href || href === "#") return;

        try {
          const target = document.querySelector(href);
          if (!target) return;
          event.preventDefault();
          const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        } catch {
          // Hash malformado não deve interromper os demais links da página.
        }
      });
    });
  });
}
