/* ══════════════════════════════════════════════════════════
   LIGHTBOX — Safe Widget, reutilizável
   O que faz: abre as fotos de links [data-lightbox="grupo"] num <dialog>
   nativo, com legenda, contador, setas, teclado (← → Esc) e gesto de arrastar.
   Uso: initLightbox() depois de renderizar a página.
   Marcação: <a href="foto-grande.webp" data-lightbox="grupo" data-caption="Legenda"><img alt="…"></a>
   Sem <dialog> ou sem links: não faz nada e o link abre a foto direto.
════════════════════════════════════════════════════════════ */
import { getIcon } from "../utils/icons";

const DIALOG_ID = "lightbox";
let bound = false;

function isVisible(link: HTMLElement): boolean {
  return !link.closest("[hidden]");
}

function buildDialog(): HTMLDialogElement {
  const dialog = document.createElement("dialog");
  dialog.id = DIALOG_ID;
  dialog.className = "lightbox";
  dialog.setAttribute("aria-label", "Visualizador de fotos");
  dialog.innerHTML = `<div class="lightbox__barra"><span class="lightbox__contador" aria-live="polite"></span><button type="button" class="lightbox__botao lightbox__fechar" aria-label="Fechar visualizador">${getIcon("close", 22)}</button></div><figure class="lightbox__figura"><img class="lightbox__img" alt="" decoding="async"><figcaption class="lightbox__legenda"></figcaption></figure><button type="button" class="lightbox__botao lightbox__nav lightbox__nav--anterior" aria-label="Foto anterior">${getIcon("arrow-left", 22)}</button><button type="button" class="lightbox__botao lightbox__nav lightbox__nav--proxima" aria-label="Próxima foto">${getIcon("arrow-right", 22)}</button>`;
  document.body.appendChild(dialog);
  return dialog;
}

export function initLightbox(scope: ParentNode = document): void {
  if (bound || typeof HTMLDialogElement === "undefined") return;
  if (!scope.querySelector("[data-lightbox]")) return;

  const dialog = (document.getElementById(DIALOG_ID) as HTMLDialogElement | null) ?? buildDialog();
  if (typeof dialog.showModal !== "function") return;
  const img = dialog.querySelector<HTMLImageElement>(".lightbox__img");
  const caption = dialog.querySelector<HTMLElement>(".lightbox__legenda");
  const counter = dialog.querySelector<HTMLElement>(".lightbox__contador");
  if (!img || !caption || !counter) return;
  bound = true;

  let items: HTMLAnchorElement[] = [];
  let index = 0;
  let origin: HTMLElement | null = null;

  const show = (next: number): void => {
    if (!items.length) return;
    index = (next + items.length) % items.length;
    const link = items[index];
    img.src = link.href;
    img.alt = link.querySelector("img")?.alt ?? "";
    caption.textContent = link.dataset.caption ?? "";
    counter.textContent = `${index + 1} de ${items.length}`;
    dialog.classList.toggle("lightbox--unica", items.length < 2);
  };

  document.addEventListener("click", (event) => {
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[data-lightbox]");
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    const group = link.dataset.lightbox ?? "";
    items = Array.from(document.querySelectorAll<HTMLAnchorElement>("a[data-lightbox]")).filter((item) => item.dataset.lightbox === group && isVisible(item));
    origin = link;
    show(Math.max(0, items.indexOf(link)));
    document.documentElement.classList.add("lightbox-aberto");
    dialog.showModal();
  });

  dialog.querySelector(".lightbox__fechar")?.addEventListener("click", () => dialog.close());
  dialog.querySelector(".lightbox__nav--anterior")?.addEventListener("click", () => show(index - 1));
  dialog.querySelector(".lightbox__nav--proxima")?.addEventListener("click", () => show(index + 1));
  // Clique no fundo (fora da foto, da legenda e dos botões) fecha; o clique que encerra um arrasto não conta.
  let swiped = false;
  dialog.addEventListener("click", (event) => {
    if (swiped) { swiped = false; return; }
    const target = event.target as Element | null;
    if (target?.closest(".lightbox__img, .lightbox__legenda, .lightbox__botao, .lightbox__contador")) return;
    dialog.close();
  });
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") { event.preventDefault(); show(index - 1); }
    if (event.key === "ArrowRight") { event.preventDefault(); show(index + 1); }
  });
  dialog.addEventListener("close", () => {
    document.documentElement.classList.remove("lightbox-aberto");
    img.removeAttribute("src");
    origin?.focus();
  });

  // Gesto de arrastar (celular): 50 px na horizontal troca a foto.
  let startX: number | null = null;
  dialog.addEventListener("pointerdown", (event) => { startX = event.clientX; });
  dialog.addEventListener("pointerup", (event) => {
    if (startX === null) return;
    const delta = event.clientX - startX;
    startX = null;
    if (Math.abs(delta) > 50) {
      swiped = true;
      setTimeout(() => { swiped = false; }, 0);
      show(delta < 0 ? index + 1 : index - 1);
    }
  });
}
