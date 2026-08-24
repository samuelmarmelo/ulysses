import { sections, type LandingSection } from "../data/landing-content";
import { escapeHtml } from "../utils/safe-widget";

const navItems = [
  ["inicio", "Início"], ["atuacao", "Atuação"], ["frota", "Frota"],
  ["estrutura", "Estrutura"], ["trajetoria", "Trajetória"], ["contato", "Contato"],
];

function picture(section: LandingSection, eager = false): string {
  const isVessel = section.kind === "vessel";
  const dimensions = isVessel ? 'width="842" height="458"' : 'width="1600" height="900"';
  return `<div class="section-media${isVessel ? " section-media--vessel" : ""}"><img src="${escapeHtml(section.image)}" alt="${escapeHtml(section.title)}" ${dimensions} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></div>`;
}

function renderSpecs(section: LandingSection): string {
  return `<dl class="specs">${(section.specs ?? []).map(([label, value]) => `<div class="specs__item"><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}</dl>`;
}

function approvedPage(name: "hero" | "features" | "solutions" | "fleet"): string {
  const images = {
    hero: "/img/ulysses/page-01-approved.webp",
    features: "/img/ulysses/page-02-approved.webp",
    solutions: "/img/ulysses/page-03-approved.webp",
    fleet: "/img/ulysses/page-04-approved.webp",
  };
  const transparentPixel = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";
  const corrections = {
    hero: "",
    features: `<div class="approved-correction approved-correction--features"><p>Mais do que disponibilizar embarcações, a Ulysses reúne estrutura,<br>recursos e conhecimento operacional para atender diferentes<br>demandas marítimas na Baía de Guanabara.</p></div>`,
    solutions: `<div class="approved-correction approved-correction--solutions"><p>A Ulysses centraliza diferentes soluções<br>marítimas em uma única operação, reunindo<br>recursos, embarcações e apoio técnico conforme<br>a necessidade de cada projeto.</p><p>Essa atuação proporciona maior integração entre<br>as atividades e um único ponto de contato durante<br>toda a execução.</p></div>`,
    fleet: `<div class="approved-correction approved-correction--fleet"><p>A frota da Ulysses permite atender operações de apoio marítimo, transporte<br>de passageiros, apoio logístico e serviços técnicos, oferecendo flexibilidade<br>para diferentes necessidades operacionais.</p></div>`,
  };
  const priority = name === "hero" ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
  return `<div class="approved-page approved-page--${name}" aria-hidden="true"><picture><source media="(max-width: 900px)" srcset="${transparentPixel}"><img class="approved-page__image" src="${images[name]}" alt="" width="1920" height="1080" ${priority} decoding="async"></picture>${corrections[name]}</div>`;
}

function paragraphs(value = ""): string {
  return value.split("\n\n").map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("");
}

function renderFeatureDetails(section: LandingSection): string {
  return `<dl class="feature-list">${(section.details ?? []).map(([title, description]) => `<div><dt>${escapeHtml(title)}</dt><dd>${escapeHtml(description)}</dd></div>`).join("")}</dl>`;
}

function renderFleetMosaic(): string {
  const vessels = [
    ["/img/ulysses/mascote.webp", "Mascote"],
    ["/img/ulysses/dona-laura-viii.webp", "Dona Laura VIII"],
    ["/img/ulysses/oceanic-32.webp", "Lancha Oceanic 32"],
    ["/img/ulysses/ulysses-iii.webp", "Ulysses III"],
  ];
  return `<div class="fleet-mosaic">${vessels.map(([src, alt]) => `<img src="${src}" alt="${alt}" width="842" height="458" loading="lazy" decoding="async">`).join("")}</div>`;
}

function desktopSemantic(content: string): string {
  return `<div class="approved-desktop-semantic">${content}</div>`;
}

function renderSection(section: LandingSection, index: number): string {
  const title = escapeHtml(section.title);
  const subtitle = escapeHtml(section.subtitle ?? "");
  if (section.kind === "hero") return `<section class="hero approved-section" id="${section.id}">${approvedPage("hero")}${desktopSemantic(`<h1>${title}<strong>${subtitle}</strong></h1>`)}<div class="hero__mobile"><div class="hero__media-mobile"><picture><source media="(min-width: 901px)" srcset="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=="><img src="/img/ulysses/hero-mobile.webp" alt="Vista aérea da Baía de Guanabara" width="760" height="480" fetchpriority="high" decoding="async"></picture></div><div class="hero__copy"><h1>${title}<strong>${subtitle}</strong></h1><a class="button button--light" href="#atuacao">Conheça nossa operação</a></div></div><span class="scroll-cue" aria-hidden="true">Role para explorar</span></section>`;
  if (section.kind === "features") return `<section class="section section--features approved-section" id="${section.id}">${approvedPage("features")}${desktopSemantic(`<h2>${title}</h2><p>${subtitle}</p><p>${escapeHtml(section.description ?? "")}</p>${renderFeatureDetails(section)}`)}<div class="approved-section__live">${picture(section)}<div class="section__content"><h2>${title}</h2><p class="section-lead">${subtitle}</p><p>${escapeHtml(section.description ?? "")}</p>${renderFeatureDetails(section)}</div></div></section>`;
  if (section.kind === "solutions") return `<section class="section section--solutions approved-section" id="${section.id}">${approvedPage("solutions")}${desktopSemantic(`<h2>${title}</h2><p>${subtitle}</p>${paragraphs(section.description)}<h3>Soluções oferecidas</h3><ul>${section.items?.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`)}<div class="approved-section__live"><div class="section__content"><h2>${title}<strong>${subtitle}</strong></h2><div class="solutions-copy">${paragraphs(section.description)}</div><h3>Soluções oferecidas</h3><ul class="solution-list">${section.items?.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></div>${picture(section)}</div></section>`;
  if (section.kind === "fleet-intro") return `<section class="fleet-intro approved-section" id="${section.id}">${approvedPage("fleet")}${desktopSemantic(`<h2>${title}</h2><p>${subtitle}</p><p>${escapeHtml(section.description ?? "")}</p>`)}<div class="fleet-intro__mobile"><div class="fleet-intro__title"><div><h2>${title}</h2><p class="section-lead">${subtitle}</p><p>${escapeHtml(section.description ?? "")}</p></div><a class="button" href="#bote-caveirao">Ver embarcações</a></div>${renderFleetMosaic()}</div></section>`;
  if (section.kind === "vessel") return `<section class="section section--vessel ${index % 2 === 0 ? "section--reverse" : ""}" id="${section.id}"><div class="section__content vessel-copy"><p class="vessel-type">${subtitle || "Embarcação"}</p><h2>${title}</h2>${section.description ? `<p class="vessel-description">${escapeHtml(section.description)}</p>` : ""}${renderSpecs(section)}</div>${picture(section)}</section>`;
  if (section.kind === "structure") return `<section class="structure" id="${section.id}"><div class="structure__copy"><h2>${title}</h2><p>${escapeHtml(section.description ?? "")}</p></div>${picture(section)}</section>`;
  if (section.kind === "sectors") return `<section class="section section--sectors" id="${section.id}"><div class="section__content"><h2>${title}</h2><ul class="sector-list">${section.items?.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></div>${picture(section)}</section>`;
  if (section.kind === "history") return `<section class="history" id="${section.id}">${picture(section)}<div class="history__copy"><h2>${title}</h2><p>${escapeHtml(section.description ?? "")}</p><p class="history__year">Desde 2013</p></div></section>`;
  const contactItems = (section.items ?? []).map(escapeHtml);
  return `<section class="contact" id="${section.id}"><div class="contact__copy"><img class="contact__logo" src="/img/ulysses/logo-ulysses.webp" alt="Ulysses Apoio Marítimo" width="218" height="71"><h2>${title}</h2><a href="tel:+5521970153751">${contactItems[0] ?? ""}</a><a class="button button--whatsapp" href="https://wa.me/5521980306966" target="_blank" rel="noopener noreferrer">WhatsApp ${contactItems[1] ?? ""}</a><a href="mailto:ulysses@ulyssesapoio.com.br">${contactItems[2] ?? ""}</a><p>${contactItems[3] ?? ""}</p><a href="https://ulyssesapoio.com.br/" target="_blank" rel="noopener noreferrer">${contactItems[4] ?? ""}</a></div>${picture(section)}<footer><span>© 2026 Ulysses Apoio Marítimo</span><span><a href="/politica-de-privacidade">Privacidade</a> · <a href="/termos-de-uso">Termos</a></span></footer></section>`;
}

export function renderLandingPage(): string {
  return `<header class="navbar"><a class="navbar__brand" href="#inicio" aria-label="Ulysses Apoio Marítimo — início"><img src="/img/ulysses/logo-ulysses.webp" alt="" width="218" height="71"></a><button class="navbar__toggle" type="button" aria-expanded="false" aria-controls="primary-nav"><span></span><span></span><span></span><span class="sr-only">Abrir menu</span></button><nav id="primary-nav" class="navbar__nav" aria-label="Navegação principal">${navItems.map(([id, label]) => `<a href="#${id}">${label}</a>`).join("")}<a class="navbar__cta" href="https://wa.me/5521980306966" target="_blank" rel="noopener noreferrer">Fale conosco</a></nav></header><main id="conteudo">${sections.map(renderSection).join("")}</main><aside class="mobile-contact-bar" aria-label="Contato rápido"><a href="tel:+5521970153751">Ligar</a><a href="https://wa.me/5521980306966" target="_blank" rel="noopener noreferrer">WhatsApp</a></aside>`;
}
