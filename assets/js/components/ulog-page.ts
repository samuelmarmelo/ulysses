import { CONTACT_CONFIG } from "../config/site-config";
import { ULOG_FLEET } from "../data/ulog-fleet";
import { ULOG_GALLERY } from "../data/ulog-gallery";
import { escapeHtml } from "../utils/safe-widget";
import { renderMediaMosaic } from "./media-mosaic";
import { renderSiteFooter } from "./site-footer";
import { renderSiteHeader } from "./site-header";
import { getIcon } from "../utils/icons";
import { isValidCaptionedImage, isValidImage, isValidService, validList } from "../contracts/ulog.contract";
import { ULOG_SERVICES } from "../data/ulog-services";
import { ULOG_PROCESS } from "../data/ulog-process";
import { ULOG_TEAM } from "../data/ulog-team";
import { ULOG_PHOTOS, ULOG_PHOTO_CATEGORIES } from "../data/ulog-photos";
import { renderResponsiveImage } from "./responsive-image";
import { renderProcessSteps } from "./process-steps";
import { renderPhotoGallery } from "./photo-gallery";
import { renderPhotoMarquee } from "./photo-marquee";
import { ULOG_HERO_MOSAIC } from "../data/ulog-hero-mosaic";
import { ULOG_POITAS_INTRO, ULOG_POITAS_STEPS } from "../data/ulog-poitas";
import { renderAmbientVideo } from "./ambient-video";
import { ULOG_BASE_VIDEO } from "../data/ulog-base-video";

const ULOG_ADDRESS = CONTACT_CONFIG.locationLabel;

/** @deprecated Substituído por ULOG_SERVICES (data/ulog-services.ts), com foto. Mantido como fallback textual. */
const services = [
  {
    title: "Armazenamento de equipamentos",
    description: "Espaço de apoio para organizar equipamentos antes da mobilização das operações marítimas.",
  },
  {
    title: "Transporte terrestre",
    description: "Apoio ao deslocamento terrestre de equipamentos e recursos entre a base e os pontos de operação.",
  },
  {
    title: "Apoio terrestre",
    description: "Suporte em terra para preparar recursos e conectar a rotina da base às necessidades da operação.",
  },
  {
    title: "Suporte logístico",
    description: "Organização logística para mobilização e preparação das operações marítimas da Ulysses.",
  },
] as const;

/** Seção "Operação em terra" (galeria). Desligada em 2026-10-05 a pedido do cliente; o componente, os dados e o CSS permanecem para reativação. */
const ULOG_GALLERY_ENABLED = false;

function renderGallerySection(): string {
  const mosaic = renderMediaMosaic(ULOG_GALLERY, "Registros da operação terrestre");
  if (!mosaic) return "";
  return `<section class="atlas-ulog-gallery" aria-labelledby="ulog-gallery-title"><div class="atlas-ulog-section-heading"><p class="atlas-ulog-kicker">Operação em terra</p><h2 id="ulog-gallery-title">Mobilização que começa na base.</h2><p>Transporte, içamento e preparação de embarcações conduzidos pela equipe em terra.</p></div>${mosaic}</section>`;
}

/** Cards de serviço com foto (contrato UlogService). Sem dados válidos, cai para a versão só texto. */
function renderServiceCards(): string {
  const withPhotos = validList(ULOG_SERVICES, isValidService);
  if (withPhotos.length) {
    return withPhotos
      .map(
        (service, index) => `<article class="atlas-ulog-service-card atlas-ulog-service-card--foto"><figure class="atlas-ulog-service-card__media">${renderResponsiveImage(service.image, { sizes: "(max-width: 600px) 100vw, (max-width: 900px) 50vw, 30vw" })}</figure><div class="atlas-ulog-service-card__body"><span class="atlas-ulog-service-card__index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span><h3>${escapeHtml(service.title)}</h3><p>${escapeHtml(service.description)}</p></div></article>`,
      )
      .join("");
  }
  return services
    .map(
      (service, index) => `<article class="atlas-ulog-service-card"><span class="atlas-ulog-service-card__index" aria-hidden="true">0${index + 1}</span><h3>${escapeHtml(service.title)}</h3><p>${escapeHtml(service.description)}</p></article>`,
    )
    .join("");
}

/* ══════════════════════════════════════════════════════════
   DA BASE AO CAIS — etapas da mobilização (Safe Widget)
════════════════════════════════════════════════════════════ */
function renderProcessSection(): string {
  const steps = renderProcessSteps(ULOG_PROCESS, "Etapas da mobilização em terra");
  if (!steps) return "";
  return `<section class="atlas-ulog-process" id="da-base-ao-cais" aria-labelledby="ulog-process-title"><div class="atlas-ulog-process__heading"><p class="atlas-ulog-kicker">Operação em terra</p><h2 id="ulog-process-title">Do pátio ao cais, cada etapa acompanhada.</h2><p>Registros reais da ULOG mostram como a embarcação sai da base e chega ao ponto de operação.</p></div>${steps}</section>`;
}

/* ══════════════════════════════════════════════════════════
   EQUIPE EM CAMPO (Safe Widget)
════════════════════════════════════════════════════════════ */
function renderTeamSection(): string {
  const photos = validList(ULOG_TEAM, isValidCaptionedImage);
  if (!photos.length) return "";
  const figures = photos
    .map((photo) => `<figure class="atlas-ulog-team__foto">${renderResponsiveImage(photo, { sizes: "(max-width: 600px) 50vw, 22vw" })}<figcaption>${escapeHtml(photo.caption)}</figcaption></figure>`)
    .join("");
  return `<section class="atlas-ulog-team" aria-labelledby="ulog-team-title"><div class="atlas-ulog-team__copy"><p class="atlas-ulog-kicker">Equipe em campo</p><h2 id="ulog-team-title">Gente preparada, do galpão ao mar.</h2><p>Nas operações de sinalização náutica, a equipe trabalha uniformizada, com colete salva-vidas e equipamentos de proteção individual.</p></div><div class="atlas-ulog-team__grade">${figures}</div></section>`;
}

/* ══════════════════════════════════════════════════════════
   A BASE POR DENTRO — galeria filtrável com lightbox (Safe Widget)
════════════════════════════════════════════════════════════ */
function renderPhotosSection(): string {
  const gallery = renderPhotoGallery({ id: "galeria-ulog", label: "Fotos da base e das operações da ULOG", items: ULOG_PHOTOS, categories: ULOG_PHOTO_CATEGORIES });
  if (!gallery) return "";
  return `<section class="atlas-ulog-photos" id="galeria" aria-labelledby="ulog-photos-title"><div class="atlas-ulog-section-heading"><p class="atlas-ulog-kicker">A base por dentro</p><h2 id="ulog-photos-title">Estrutura e operação, como elas são.</h2><p>Pátio, galpões, escritório e operações externas registrados pela equipe. Toque em uma foto para ampliar.</p></div>${gallery}</section>`;
}

/* ══════════════════════════════════════════════════════════
   FABRICAÇÃO E LANÇAMENTO DE POITAS — serviço sob encomenda (Safe Widget)
   Sem etapas válidas, a seção não é emitida. Fotos do cliente (2026-11-26); etapa sem foto vira card só com texto.
════════════════════════════════════════════════════════════ */
function renderPoitasSection(): string {
  const steps = ULOG_POITAS_STEPS.filter((step) => step?.title?.trim() && step?.description?.trim());
  if (!steps.length) return "";
  const cards = steps
    .map((step, index) => {
      const number = String(index + 1).padStart(2, "0");
      // Com foto válida, mesmo card dos serviços (foto + texto); sem foto, card só com texto.
      if (step.image && isValidImage(step.image)) {
        return `<article class="atlas-ulog-service-card atlas-ulog-service-card--foto"><figure class="atlas-ulog-service-card__media">${renderResponsiveImage(step.image, { sizes: "(max-width: 600px) 100vw, (max-width: 900px) 50vw, 30vw" })}</figure><div class="atlas-ulog-service-card__body"><span class="atlas-ulog-service-card__index" aria-hidden="true">${number}</span><h3>${escapeHtml(step.title)}</h3><p>${escapeHtml(step.description)}</p></div></article>`;
      }
      return `<article class="atlas-ulog-service-card"><span class="atlas-ulog-service-card__index" aria-hidden="true">${number}</span><h3>${escapeHtml(step.title)}</h3><p>${escapeHtml(step.description)}</p></article>`;
    })
    .join("");
  return `<section class="atlas-ulog-services atlas-ulog-poitas" id="poitas" aria-labelledby="ulog-poitas-title"><div class="atlas-ulog-section-heading"><p class="atlas-ulog-kicker">Sob encomenda</p><h2 id="ulog-poitas-title">Fabricação e lançamento de poitas.</h2><p>${escapeHtml(ULOG_POITAS_INTRO)}</p></div><div class="atlas-ulog-service-grid">${cards}</div></section>`;
}

function renderFleetCards(): string {
  if (!ULOG_FLEET.length) return "";
  const cards = ULOG_FLEET.map(
    (vehicle) => `<figure class="atlas-ulog-vehicle"><div class="atlas-ulog-vehicle__media"><img src="${escapeHtml(vehicle.src)}" alt="${escapeHtml(vehicle.alt)}" loading="lazy" decoding="async" width="${vehicle.width}" height="${vehicle.height}"></div><figcaption><strong>${escapeHtml(vehicle.name)}</strong><span>${escapeHtml(vehicle.description)}</span></figcaption></figure>`,
  ).join("");
  return `<div class="atlas-ulog-fleet">${cards}</div>`;
}

export function renderUlogPage(): string {
  const address = escapeHtml(ULOG_ADDRESS);
  const mapHref = escapeHtml(CONTACT_CONFIG.mapHref);
  const phoneHref = escapeHtml(CONTACT_CONFIG.phoneHref);
  const phoneDisplay = escapeHtml(CONTACT_CONFIG.phoneDisplay);
  const email = escapeHtml(CONTACT_CONFIG.email);
  // Mosaico de fotos reais em movimento no fundo do Hero (Safe Widget: sem fotos, volta o fundo do escritório).
  const heroMosaic = renderPhotoMarquee(ULOG_HERO_MOSAIC);

  return `${renderSiteHeader("ulog")}<main id="conteudo" class="atlas-ulog-page"><section class="atlas-ulog-hero${heroMosaic ? " atlas-ulog-hero--mosaico" : ""}" aria-labelledby="ulog-title"><div class="atlas-ulog-hero__content"><a href="/" class="atlas-back">← Voltar ao início</a><p class="atlas-ulog-kicker">ULOG · Logística Terrestre</p><h1 id="ulog-title">Apoio terrestre para operações marítimas.</h1><p class="atlas-ulog-hero__lede">A ULOG organiza o que acontece em terra para que a mobilização e a preparação das operações marítimas tenham uma base terrestre dedicada.</p><div class="atlas-ulog-actions"><a class="atlas-button" href="#servicos">Conhecer o apoio${getIcon("arrow-right", 16, "u-btn-icone")}</a><a class="atlas-ulog-text-link" href="${mapHref}" target="_blank" rel="noopener noreferrer">Ver localização <span aria-hidden="true">↗</span></a></div></div><div class="atlas-ulog-hero__visual"><img class="atlas-ulog-hero__vehicles" src="/img/ulysses/atlas/ulog-veiculos-duo-3d.webp" alt="Picapes Mitsubishi Triton e Fiat Strada da ULOG, apoio terrestre da Ulysses Apoio Marítimo" loading="eager" decoding="async" width="2000" height="821"></div><div class="atlas-ulog-hero__address"><span>Onde estamos</span><strong>${address}</strong></div>${heroMosaic}</section><section class="atlas-ulog-intro" aria-labelledby="ulog-base-title"><div><p class="atlas-ulog-kicker">Estrutura em Itaipu</p><h2 id="ulog-base-title">Uma base para mobilizar, preparar e apoiar.</h2></div><div class="atlas-ulog-intro__copy"><p>A ULOG é a base terrestre da Ulysses, na sede da empresa: ${address}. É onde a estrutura terrestre se conecta ao planejamento e à preparação das operações marítimas.</p><p>Seu apoio reúne armazenamento de equipamentos, transporte terrestre, apoio terrestre e suporte logístico, sem separar a operação em terra do trabalho realizado no mar.</p></div>${renderFleetCards()}</section><section class="atlas-ulog-services" id="servicos" aria-labelledby="ulog-services-title"><div class="atlas-ulog-services__aside"><div class="atlas-ulog-section-heading"><p class="atlas-ulog-kicker">Apoio à mobilização</p><h2 id="ulog-services-title">O suporte que começa em terra.</h2><p>Uma frente de apoio logístico para preparar os recursos necessários às operações marítimas.</p></div>${renderAmbientVideo(ULOG_BASE_VIDEO)}</div><div class="atlas-ulog-service-grid">${renderServiceCards()}</div></section>${renderProcessSection()}${renderPoitasSection()}${renderTeamSection()}${renderPhotosSection()}${ULOG_GALLERY_ENABLED ? renderGallerySection() : ""}<section class="atlas-ulog-editorial" aria-labelledby="ulog-editorial-title"><div class="atlas-ulog-editorial__media"><img src="/img/ulysses/atlas/ulog-escritorio-ulysses.webp" alt="Escritório do Grupo UBM com as marcas Ulysses e ULOG na parede azul" loading="lazy" decoding="async" width="2000" height="1500"><span>Escritório Ulysses e ULOG</span></div><div class="atlas-ulog-editorial__copy"><p class="atlas-ulog-kicker">Da base ao mar</p><h2 id="ulog-editorial-title">Logística terrestre para a preparação da operação.</h2><p>A ULOG apoia a mobilização e a preparação das operações marítimas a partir de Itaipu, Niterói, conectando a estrutura terrestre à frota Ulysses reunida.</p><a class="atlas-ulog-text-link atlas-ulog-text-link--dark" href="#contato">Falar com a equipe <span aria-hidden="true">→</span></a></div></section><section class="atlas-ulog-contact" id="contato" aria-labelledby="ulog-contact-title"><div><p class="atlas-ulog-kicker">Converse com a Ulysses</p><h2 id="ulog-contact-title">Planeje o próximo movimento da sua operação.</h2><p>Para entender como o apoio terrestre e logístico pode participar da sua mobilização, fale com a equipe.</p></div><div class="atlas-ulog-contact__links"><a href="${phoneHref}" target="_blank" rel="noopener noreferrer"><span>WhatsApp</span><strong>${phoneDisplay} ↗</strong></a><a href="mailto:${email}"><span>E-mail</span><strong>${email}</strong></a><a href="${mapHref}" target="_blank" rel="noopener noreferrer"><span>Sede e base terrestre</span><strong>${address} ↗</strong></a></div></section></main>${renderSiteFooter({ focus: "sede" })}`;
}
