import "../css/style.css";
import "../css/design-system.css";
import { initCookieBanner } from "./components/cookie-banner";
import { initNavbarComponent } from "./components/navbar";
import { renderPage, type PageKey } from "./pages/page-templates";
import { safeAction, safeInit } from "./utils/safe-widget";
import { initSmoothScroll } from "./utils/smooth-scroll";

function getPageKey(): PageKey {
  const page = document.documentElement.dataset.page;
  if (page === "privacy" || page === "cookies" || page === "terms") return page;
  return "home";
}

/** Renderiza o conteúdo da rota dentro do shell HTML gerado pelo Vite. */
function renderCurrentPage(): void {
  const mount = document.getElementById("app");
  if (!mount) return;
  mount.innerHTML = renderPage(getPageKey());
}

function initCurrentYear(): void {
  const year = document.getElementById("ano-atual");
  if (year) year.textContent = String(new Date().getFullYear());
}

/** Accordion FAQ: cada item mantém seu estado e seus atributos ARIA sincronizados. */
function initFaq(): void {
  const items = document.querySelectorAll<HTMLElement>(".faq__item");
  if (!items.length) return;

  items.forEach((item, index) => {
    const trigger = item.querySelector<HTMLButtonElement>(".faq__trigger");
    const answer = item.querySelector<HTMLElement>(".faq__answer");
    if (!trigger || !answer) return;

    const answerId = answer.id || `faq-answer-${index + 1}`;
    answer.id = answerId;
    trigger.setAttribute("aria-controls", answerId);
    trigger.setAttribute("aria-expanded", String(item.classList.contains("open")));

    const toggleItem = (): void => {
      const isOpen = item.classList.contains("open");
      items.forEach((current) => {
        current.classList.remove("open");
        current.querySelector<HTMLButtonElement>(".faq__trigger")?.setAttribute("aria-expanded", "false");
      });
      item.classList.toggle("open", !isOpen);
      trigger.setAttribute("aria-expanded", String(!isOpen));
    };

    trigger.addEventListener("click", () => {
      safeAction(`faq:${index + 1}:click`, toggleItem);
    });
  });
}

function initVideoOverlay(): void {
  const overlay = document.getElementById("video-overlay");
  const video = document.getElementById("video-main") as HTMLVideoElement | null;
  if (!overlay || !video) return;

  let isPlaying = false;
  const showOverlay = (): void => {
    isPlaying = false;
    overlay.classList.remove("is-hidden", "is-fading");
  };

  const hideOverlayAndPlay = (): void => {
    if (isPlaying) return;
    safeAction("video:play", () => {
      overlay.classList.add("is-fading");
      const hideTimer = window.setTimeout(() => overlay.classList.add("is-hidden"), 260);
      if (video.readyState === 0) video.load();
      const result = video.play();
      if (result !== undefined) {
        result.then(() => { isPlaying = true; }).catch(() => {
          window.clearTimeout(hideTimer);
          showOverlay();
        });
      } else {
        isPlaying = true;
      }
    });
  };

  overlay.addEventListener("click", (event) => {
    event.preventDefault();
    hideOverlayAndPlay();
  });
  overlay.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      hideOverlayAndPlay();
    }
  });
  video.addEventListener("play", () => {
    safeAction("video:state", () => {
      isPlaying = true;
      overlay.classList.add("is-hidden");
    });
  });
  video.addEventListener("ended", showOverlay);
}

function initCarousel(): void {
  document.querySelectorAll<HTMLElement>("[data-carousel]").forEach((container, carouselIndex) => {
    const track = container.querySelector<HTMLElement>(".carousel-track");
    const prev = container.querySelector<HTMLButtonElement>("[data-carousel-prev]");
    const next = container.querySelector<HTMLButtonElement>("[data-carousel-next]");
    const dots = container.querySelectorAll<HTMLButtonElement>(".carousel-dot");
    const items = track?.querySelectorAll<HTMLElement>(".carousel-item");
    if (!track || !items?.length) return;

    let current = 0;
    const getItemWidth = (): number => {
      const item = items.item(0);
      const gap = Number.parseFloat(getComputedStyle(track).columnGap || "0");
      return item.getBoundingClientRect().width + gap;
    };
    const goTo = (index: number): void => {
      current = Math.max(0, Math.min(index, items.length - 1));
      track.style.transform = `translateX(-${current * getItemWidth()}px)`;
      dots.forEach((dot, dotIndex) => {
        dot.classList.toggle("active", dotIndex === current);
        dot.setAttribute("aria-current", dotIndex === current ? "true" : "false");
      });
    };

    prev?.addEventListener("click", () => safeAction(`carousel:${carouselIndex}:previous`, () => goTo(current - 1)));
    next?.addEventListener("click", () => safeAction(`carousel:${carouselIndex}:next`, () => goTo(current + 1)));
    dots.forEach((dot, dotIndex) => dot.addEventListener("click", () => safeAction(`carousel:${carouselIndex}:dot`, () => goTo(dotIndex))));
    window.addEventListener("resize", () => safeAction(`carousel:${carouselIndex}:resize`, () => goTo(current)));
    goTo(0);
  });
}

function initFadeIn(): void {
  const targets = document.querySelectorAll<HTMLElement>(".fade-in");
  if (!targets.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    targets.forEach((element) => element.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
  targets.forEach((element) => observer.observe(element));
}

function boot(): void {
  renderCurrentPage();
  initCurrentYear();
  safeInit("navbar", initNavbarComponent);
  safeInit("faq", initFaq);
  safeInit("video-overlay", initVideoOverlay);
  safeInit("carousel", initCarousel);
  safeInit("cookie-banner", initCookieBanner);
  safeInit("fade-in", initFadeIn);
  safeInit("smooth-scroll", initSmoothScroll);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}
