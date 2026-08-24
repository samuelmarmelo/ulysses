import { sections, type LandingSection } from "../data/landing-content";
import { escapeHtml } from "../utils/safe-widget";

const navItems = [
  ["inicio", "Início"], ["atuacao", "Atuação"], ["frota", "Frota"],
  ["estrutura", "Estrutura"], ["trajetoria", "Trajetória"], ["contato", "Contato"],
];

const heroFleet = sections.filter((section) => section.kind === "vessel").slice(0, 8);

function renderHeroMarqueeGroup(decorative = false): string {
  return `<ul class="hero-marquee__group"${decorative ? ' aria-hidden="true"' : ' aria-label="Embarcações da frota Ulysses"'}>${heroFleet.map((vessel) => `<li class="hero-marquee__item"><figure><img src="${escapeHtml(vessel.image)}" alt="${decorative ? "" : `Embarcação ${escapeHtml(vessel.title)}`}" width="842" height="458" decoding="async"><figcaption>${escapeHtml(vessel.title)}</figcaption></figure></li>`).join("")}</ul>`;
}

function renderHeroMarquee(): string {
  return `<div class="hero-marquee"><div class="hero-marquee__track">${renderHeroMarqueeGroup()}${renderHeroMarqueeGroup(true)}</div></div>`;
}

function picture(section: LandingSection, eager = false): string {
  const isVessel = section.kind === "vessel";
  const dimensions = isVessel ? 'width="842" height="458"' : 'width="1600" height="900"';
  return `<div class="section-media${isVessel ? " section-media--vessel" : ""}"><img src="${escapeHtml(section.image)}" alt="${escapeHtml(section.title)}" ${dimensions} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></div>`;
}

function renderSpecs(section: LandingSection): string {
  return `<dl class="specs">${(section.specs ?? []).map(([label, value]) => `<div class="specs__item"><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}</dl>`;
}

function renderSection(section: LandingSection, index: number): string {
  if (section.kind === "hero") return `<section class="hero" id="${section.id}" aria-labelledby="hero-title"><div class="hero__background" aria-hidden="true"><img src="/img/ulysses/hero-baia-clean.webp" alt="" width="1672" height="941" fetchpriority="high" decoding="async"></div><div class="hero__copy"><h1 id="hero-title">${escapeHtml(section.title)}<strong>${escapeHtml(section.subtitle ?? "")}</strong></h1><a class="button button--light" href="#atuacao">Conheça nossa operação</a></div>${renderHeroMarquee()}</section>`;
  if (section.kind === "features") return `<section class="section section--features" id="${section.id}">${picture(section)}<div class="section__content"><h2>${section.title}</h2><ul class="feature-list">${section.items?.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></div></section>`;
  if (section.kind === "solutions") return `<section class="section section--solutions" id="${section.id}"><div class="section__content"><h2>${section.title}<strong>${section.subtitle}</strong></h2><ul class="solution-list">${section.items?.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></div>${picture(section)}</section>`;
  if (section.kind === "fleet-intro") return `<section class="fleet-intro" id="${section.id}" aria-labelledby="fleet-title"><div class="fleet-intro__title"><h2 id="fleet-title">${section.title}</h2><a class="button" href="#bote-caveirao">Ver embarcações</a></div>${picture(section)}</section>`;
  if (section.kind === "vessel") return `<section class="section section--vessel ${index % 2 === 0 ? "section--reverse" : ""}" id="${section.id}"><div class="section__content vessel-copy"><p class="vessel-type">${escapeHtml(section.subtitle ?? "Embarcação")}</p><h2>${section.title}</h2>${section.description ? `<p class="vessel-description">${escapeHtml(section.description)}</p>` : ""}${renderSpecs(section)}</div>${picture(section)}</section>`;
  if (section.kind === "structure") return `<section class="structure" id="${section.id}"><div class="structure__copy"><h2>${section.title}</h2><p>${escapeHtml(section.description ?? "")}</p></div>${picture(section)}</section>`;
  if (section.kind === "sectors") return `<section class="section section--sectors" id="${section.id}"><div class="section__content"><h2>${section.title}</h2><ul class="sector-list">${section.items?.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></div>${picture(section)}</section>`;
  if (section.kind === "history") return `<section class="history" id="${section.id}">${picture(section)}<div class="history__copy"><h2>${section.title}</h2><p>${escapeHtml(section.description ?? "")}</p><p class="history__year">Desde 2013</p></div></section>`;
  return `<section class="contact" id="${section.id}"><div class="contact__copy"><img class="contact__logo" src="/img/ulysses/logo-ulysses.webp" alt="Ulysses Apoio Marítimo" width="218" height="71"><h2>${section.title}</h2><a href="tel:+5521970153751">${section.items?.[0]}</a><a class="button button--whatsapp" href="https://wa.me/5521980306966" target="_blank" rel="noopener noreferrer">WhatsApp ${section.items?.[1]}</a><a href="mailto:ulysses@ulyssesapoio.com.br">${section.items?.[2]}</a><p>${section.items?.[3]}</p><a href="https://ulyssesapoio.com.br/" target="_blank" rel="noopener noreferrer">${section.items?.[4]}</a></div>${picture(section)}<footer><span>© 2026 Ulysses Apoio Marítimo</span><span><a href="/politica-de-privacidade">Privacidade</a> · <a href="/termos-de-uso">Termos</a></span></footer></section>`;
}

export function renderLandingPage(): string {
  return `<header class="navbar"><a class="navbar__brand" href="#inicio" aria-label="Ulysses Apoio Marítimo — início"><img src="/img/ulysses/logo-ulysses.webp" alt="" width="218" height="71"></a><button class="navbar__toggle" type="button" aria-expanded="false" aria-controls="primary-nav"><span></span><span></span><span></span><span class="sr-only">Abrir menu</span></button><nav id="primary-nav" class="navbar__nav" aria-label="Navegação principal">${navItems.map(([id, label]) => `<a href="#${id}">${label}</a>`).join("")}<a class="navbar__cta" href="https://wa.me/5521980306966" target="_blank" rel="noopener noreferrer">Fale conosco</a></nav></header><main id="conteudo">${sections.map(renderSection).join("")}</main><aside class="mobile-contact-bar" aria-label="Contato rápido"><a href="tel:+5521970153751">Ligar</a><a href="https://wa.me/5521980306966" target="_blank" rel="noopener noreferrer">WhatsApp</a></aside>`;
}
