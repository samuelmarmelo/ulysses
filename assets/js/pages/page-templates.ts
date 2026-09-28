/**
 * Conteúdo de página compartilhado.
 *
 * Os HTMLs na raiz são shells de entrada do Vite; conteúdo, componentes e
 * estrutura vivem aqui para que todas as páginas sejam editadas pelo mesmo
 * pipeline JavaScript/TypeScript.
 */

import { renderSiteFooter } from "../components/site-footer";

export type PageKey = "home" | "privacy" | "cookies" | "terms";

const HOME_BODY = String.raw`
<!-- ══════════════════════════════════════════════════════════
     COOKIE BANNER LGPD
══════════════════════════════════════════════════════════ -->
<div id="cookie-banner" class="cookie-banner" role="dialog" aria-label="Aviso de cookies">
  <p class="cookie-banner__text">
    Usamos cookies para melhorar sua experiência. Ao continuar navegando, você concorda com nossa
    <a href="/politica-de-cookies">Política de Cookies</a> e
    <a href="/politica-de-privacidade">Política de Privacidade</a>.
  </p>
  <div class="cookie-banner__actions">
    <button id="cookie-reject" class="cookie-banner__reject">Recusar</button>
    <button id="cookie-accept" class="cookie-banner__accept">Aceitar Cookies</button>
  </div>
</div>

<!-- ══════════════════════════════════════════════════════════
     WHATSAPP FLUTUANTE
══════════════════════════════════════════════════════════ -->
<div class="wa-float">
  <span class="wa-float__label">Fale pelo WhatsApp</span>
  <a
    href="https://wa.me/5521980306966?text=Olá,%20vim%20pelo%20site%20e%20gostaria%20de%20mais%20informações."
    target="_blank"
    rel="noopener noreferrer"
    class="wa-float__btn"
    aria-label="Contato pelo WhatsApp"
  >
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
  </a>
</div>

<!-- ══════════════════════════════════════════════════════════
     1. TOPBAR
══════════════════════════════════════════════════════════ -->
<div class="topbar" role="banner">
  <div class="topbar__inner">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>
    <span>TEXTO DA TOPBAR – Urgência, benefício ou garantia em destaque aqui</span>
  </div>
</div>

<!-- ══════════════════════════════════════════════════════════
     2. NAVBAR – componente reutilizável (assets/js/components/navbar.ts)
══════════════════════════════════════════════════════════ -->
<div id="site-navbar"></div>

<!-- ══════════════════════════════════════════════════════════
     3. HERO
══════════════════════════════════════════════════════════ -->
<section class="hero" aria-labelledby="hero-title">
  <div class="hero__inner">
    <div class="hero__text">
      <span class="hero__eyebrow">Uma presença digital com intenção</span>
      <h1 class="hero__title" id="hero-title">
        Uma marca clara para
        <span class="gradient-text"> decisões mais confiantes</span>
      </h1>
      <p class="hero__desc">
        Apresente, em poucas linhas, o que torna o seu trabalho relevante. Mostre o problema
        que você resolve, para quem e qual mudança o cliente pode esperar ao escolher você.
      </p>
      <div class="hero__actions">
        <a href="#planos" class="btn btn--primary">
          Vamos conversar
          <svg class="arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
        <a href="#sobre" class="btn btn--ghost">Saiba Mais</a>
      </div>
      <div class="hero__badges">
        <span class="hero__badge">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          Prova social que você pode verificar
        </span>
        <span class="hero__badge">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>
          Processo transparente
        </span>
        <span class="hero__badge">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          Próximo passo sem fricção
        </span>
      </div>
    </div>

    <div class="hero__image">
      <div class="hero__img-placeholder" role="img" aria-label="Foto do especialista ou da empresa">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
        <span>Foto do especialista<br/>ou imagem hero<br/>(4:5 recomendado)</span>
      </div>
      <!-- Descomente e substitua quando tiver a imagem real:
      <img src="/img/hero-foto.webp" alt="[Nome] – [Especialidade]" width="600" height="750" />
      -->
    </div>
  </div>
</section>

<!-- ══════════════════════════════════════════════════════════
     4. MARQUEE – Parceiros / Logos
══════════════════════════════════════════════════════════ -->
<section class="marquee-section" aria-label="Parceiros e certificações">
  <p class="marquee-label">Parceiros &amp; Certificações</p>
  <div class="marquee-track" aria-hidden="true">
    <div class="marquee-item"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/></svg> Parceiro 1</div>
    <div class="marquee-item"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg> Parceiro 2</div>
    <div class="marquee-item"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg> Parceiro 3</div>
    <div class="marquee-item"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg> Parceiro 4</div>
    <div class="marquee-item"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> Parceiro 5</div>
    <div class="marquee-item"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/></svg> Parceiro 6</div>
    <!-- duplicata para loop contínuo -->
    <div class="marquee-item"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/></svg> Parceiro 1</div>
    <div class="marquee-item"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg> Parceiro 2</div>
    <div class="marquee-item"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg> Parceiro 3</div>
    <div class="marquee-item"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg> Parceiro 4</div>
    <div class="marquee-item"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> Parceiro 5</div>
    <div class="marquee-item"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/></svg> Parceiro 6</div>
  </div>
</section>

<!-- ══════════════════════════════════════════════════════════
     5. VÍDEO
══════════════════════════════════════════════════════════ -->
<section class="video-section" id="video" aria-labelledby="video-title">
  <div class="container container--narrow">
    <div class="video-section__header fade-in">
      <span class="section-label">Conheça Nosso Trabalho</span>
      <h2 id="video-title">Veja como podemos te ajudar</h2>
      <p class="text-muted" style="margin-top:0.75em">Lorem ipsum dolor sit amet – assista ao vídeo e entenda nossa metodologia.</p>
    </div>
    <div class="video-wrapper fade-in">
      <!-- OPÇÃO A: Vídeo MP4 local -->
      <!--
      <video id="video-main" preload="none" playsinline poster="/img/video-thumb.webp" aria-label="Vídeo de apresentação">
        <source src="assets/media/apresentacao.mp4" type="video/mp4" />
      </video>
      <div id="video-overlay" class="video-overlay" role="button" tabindex="0" aria-label="Reproduzir vídeo">
        <div class="video-overlay__btn">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        </div>
      </div>
      -->
      <!-- OPÇÃO B: Embed YouTube -->
      <!--
      <iframe src="https://www.youtube.com/embed/SEU_VIDEO_ID?rel=0" title="Vídeo de apresentação" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen loading="lazy" style="position:absolute;inset:0;width:100%;height:100%"></iframe>
      -->
      <!-- PLACEHOLDER – remova quando adicionar vídeo real -->
      <div class="video-placeholder" role="img" aria-label="Placeholder de vídeo">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        <span>Adicione seu vídeo aqui<br/>(MP4 local ou embed YouTube/Vimeo)</span>
      </div>
    </div>
  </div>
</section>

<!-- ══════════════════════════════════════════════════════════
     6. SERVIÇOS
══════════════════════════════════════════════════════════ -->
<section class="services-section" id="servicos" aria-labelledby="servicos-title">
  <div class="container">
    <div class="services-section__header fade-in">
      <span class="section-label">O Que Oferecemos</span>
      <h2 id="servicos-title">Nossos Serviços</h2>
      <p class="text-muted" style="margin-top:0.75em;max-width:560px;margin-left:auto;margin-right:auto">Escolha o plano ideal para suas necessidades. Todos incluem suporte dedicado.</p>
    </div>
    <div class="services-grid">
      <article class="service-card fade-in fade-in-delay-1">
        <div class="service-card__icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg></div>
        <h3 class="service-card__name">Serviço Básico</h3>
        <p class="service-card__desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Descrição breve do serviço.</p>
        <div class="service-card__price">R$ 197 <span>/ único</span></div>
        <ul class="service-card__items">
          <li class="service-card__item"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Item incluído 1</li>
          <li class="service-card__item"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Item incluído 2</li>
          <li class="service-card__item"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Item incluído 3</li>
        </ul>
        <a href="#contato" class="btn btn--outline service-card__cta">Quero Este</a>
      </article>
      <article class="service-card service-card--highlight fade-in fade-in-delay-2">
        <div class="service-card__icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg></div>
        <h3 class="service-card__name">Serviço Completo</h3>
        <p class="service-card__desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Descrição do serviço mais completo.</p>
        <div class="service-card__price">R$ 397 <span>/ único</span></div>
        <ul class="service-card__items">
          <li class="service-card__item"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Tudo do Básico +</li>
          <li class="service-card__item"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Item exclusivo 1</li>
          <li class="service-card__item"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Item exclusivo 2</li>
          <li class="service-card__item"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Item exclusivo 3</li>
        </ul>
        <a href="#contato" class="btn btn--primary service-card__cta">Quero Este</a>
      </article>
      <article class="service-card fade-in fade-in-delay-3">
        <div class="service-card__icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg></div>
        <h3 class="service-card__name">Serviço Premium</h3>
        <p class="service-card__desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Serviço completo com acompanhamento.</p>
        <div class="service-card__price">R$ 797 <span>/ único</span></div>
        <ul class="service-card__items">
          <li class="service-card__item"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Tudo do Completo +</li>
          <li class="service-card__item"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Consultoria individual</li>
          <li class="service-card__item"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Suporte prioritário 30 dias</li>
        </ul>
        <a href="#contato" class="btn btn--outline service-card__cta">Quero Este</a>
      </article>
    </div>
  </div>
</section>

<!-- ══════════════════════════════════════════════════════════
     7. SOBRE + MISSÃO VISÃO VALORES
══════════════════════════════════════════════════════════ -->
<section class="about-section" id="sobre" aria-labelledby="sobre-title">
  <div class="container">
    <div class="about-grid">
      <div class="about-image fade-in">
        <div class="about-image__placeholder" role="img" aria-label="Foto da equipe ou empresa">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          <span>Foto da equipe ou empresa<br/>(4:3 recomendado)</span>
        </div>
        <!-- <img src="/img/sobre.webp" alt="Equipe [Nome]" width="600" height="450" loading="lazy" /> -->
      </div>
      <div class="about-text fade-in">
        <span class="section-label">Sobre Nós</span>
        <h2 id="sobre-title">Quem somos e por que fazemos isso</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Conte a história da empresa, quando foi fundada, qual o propósito e a paixão por trás do negócio.</p>
        <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Use esta seção para humanizar a marca e criar conexão com o potencial cliente.</p>
        <div class="mvv-grid">
          <div class="mvv-card"><div class="mvv-card__label">Missão</div><div class="mvv-card__text">O que fazemos e para quem fazemos, de forma clara e inspiradora.</div></div>
          <div class="mvv-card"><div class="mvv-card__label">Visão</div><div class="mvv-card__text">Onde queremos chegar. O futuro que queremos construir juntos.</div></div>
          <div class="mvv-card"><div class="mvv-card__label">Valores</div><div class="mvv-card__text">Os princípios que guiam nossas decisões e comportamentos.</div></div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ══════════════════════════════════════════════════════════
     8. DIFERENCIAIS
══════════════════════════════════════════════════════════ -->
<section class="diferenciais-section" aria-labelledby="diferenciais-title">
  <div class="container">
    <div class="diferenciais-section__header fade-in">
      <span class="section-label">Por Que Somos Diferentes</span>
      <h2 id="diferenciais-title">Nossos Diferenciais</h2>
      <p>Lorem ipsum dolor sit amet – o que nos torna a melhor escolha.</p>
    </div>
    <div class="diferenciais-grid">
      <div class="diferencial-card fade-in fade-in-delay-1">
        <div class="diferencial-card__icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg></div>
        <h3 class="diferencial-card__title">Diferencial 1</h3>
        <p class="diferencial-card__desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Explique o diferencial em 2 frases.</p>
      </div>
      <div class="diferencial-card fade-in fade-in-delay-2">
        <div class="diferencial-card__icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></div>
        <h3 class="diferencial-card__title">Diferencial 2</h3>
        <p class="diferencial-card__desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Explique o diferencial em 2 frases.</p>
      </div>
      <div class="diferencial-card fade-in fade-in-delay-3">
        <div class="diferencial-card__icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg></div>
        <h3 class="diferencial-card__title">Diferencial 3</h3>
        <p class="diferencial-card__desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Explique o diferencial em 2 frases.</p>
      </div>
      <div class="diferencial-card fade-in fade-in-delay-4">
        <div class="diferencial-card__icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg></div>
        <h3 class="diferencial-card__title">Diferencial 4</h3>
        <p class="diferencial-card__desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Explique o diferencial em 2 frases.</p>
      </div>
    </div>
  </div>
</section>

<!-- ══════════════════════════════════════════════════════════
     9. CLIENTES ATENDIDOS – Carrossel
══════════════════════════════════════════════════════════ -->
<section class="clientes-section" aria-labelledby="clientes-title">
  <div class="container">
    <div class="clientes-section__header fade-in">
      <span class="section-label">Prova Social</span>
      <h2 id="clientes-title">O que nossos clientes estão falando</h2>
      <p class="text-muted" style="margin-top:0.75em">Prints reais de resultados e conversas com clientes atendidos.</p>
    </div>
    <div class="carousel-container fade-in" data-carousel>
      <div class="carousel-track">
        <div class="carousel-item"><div class="cliente-card"><div class="cliente-card__img-placeholder" role="img" aria-label="Print resultado cliente 1"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg><span>Print do cliente 1</span></div></div></div>
        <div class="carousel-item"><div class="cliente-card"><div class="cliente-card__img-placeholder" role="img" aria-label="Print resultado cliente 2"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg><span>Print do cliente 2</span></div></div></div>
        <div class="carousel-item"><div class="cliente-card"><div class="cliente-card__img-placeholder" role="img" aria-label="Print resultado cliente 3"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg><span>Print do cliente 3</span></div></div></div>
        <div class="carousel-item"><div class="cliente-card"><div class="cliente-card__img-placeholder" role="img" aria-label="Print resultado cliente 4"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg><span>Print do cliente 4</span></div></div></div>
      </div>
      <div class="carousel-controls">
        <button class="carousel-btn" data-carousel-prev aria-label="Anterior"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button>
        <div class="carousel-dots">
          <button class="carousel-dot active" aria-label="Item 1"></button>
          <button class="carousel-dot" aria-label="Item 2"></button>
          <button class="carousel-dot" aria-label="Item 3"></button>
          <button class="carousel-dot" aria-label="Item 4"></button>
        </div>
        <button class="carousel-btn" data-carousel-next aria-label="Próximo"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg></button>
      </div>
    </div>
  </div>
</section>

<!-- ══════════════════════════════════════════════════════════
     10. DEPOIMENTOS
══════════════════════════════════════════════════════════ -->
<section class="depoimentos-section" id="depoimentos" aria-labelledby="depoimentos-title">
  <div class="container">
    <div class="depoimentos-section__header fade-in">
      <span class="section-label">Depoimentos</span>
      <h2 id="depoimentos-title">O que dizem nossos clientes</h2>
    </div>
    <div class="depoimentos-grid">
      <article class="depoimento-card fade-in fade-in-delay-1">
        <div class="depoimento-card__stars" aria-label="5 estrelas"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></div>
        <blockquote class="depoimento-card__text">"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Resultado que o cliente obteve com o serviço."</blockquote>
        <div class="depoimento-card__author"><div class="depoimento-card__avatar" aria-hidden="true">JD</div><div><div class="depoimento-card__name">João da Silva</div><div class="depoimento-card__role">Profissão – Cidade, UF</div></div></div>
      </article>
      <article class="depoimento-card fade-in fade-in-delay-2">
        <div class="depoimento-card__stars" aria-label="5 estrelas"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></div>
        <blockquote class="depoimento-card__text">"Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Resultado específico e mensurável."</blockquote>
        <div class="depoimento-card__author"><div class="depoimento-card__avatar" aria-hidden="true">MS</div><div><div class="depoimento-card__name">Maria Souza</div><div class="depoimento-card__role">Profissão – Cidade, UF</div></div></div>
      </article>
      <article class="depoimento-card fade-in fade-in-delay-3">
        <div class="depoimento-card__stars" aria-label="5 estrelas"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></div>
        <blockquote class="depoimento-card__text">"Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Transformação ou resultado obtido pelo cliente."</blockquote>
        <div class="depoimento-card__author"><div class="depoimento-card__avatar" aria-hidden="true">PO</div><div><div class="depoimento-card__name">Pedro Oliveira</div><div class="depoimento-card__role">Profissão – Cidade, UF</div></div></div>
      </article>
    </div>
  </div>
</section>

<!-- ══════════════════════════════════════════════════════════
     11. POR QUE NOS ESCOLHER
══════════════════════════════════════════════════════════ -->
<section class="porque-section" aria-labelledby="porque-title">
  <div class="container">
    <div class="porque-grid">
      <div class="fade-in">
        <span class="section-label">Motivos</span>
        <h2 id="porque-title" style="margin-bottom:1.5em">Por que nos escolher?</h2>
        <ul class="porque-list">
          <li class="porque-item"><div class="porque-item__icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></div><div><div class="porque-item__title">Resultado Comprovado</div><p class="porque-item__desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Evidência ou resultado específico que comprove.</p></div></li>
          <li class="porque-item"><div class="porque-item__icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg></div><div><div class="porque-item__title">Segurança e Garantia</div><p class="porque-item__desc">Ut enim ad minim veniam. Explique a garantia e por que o cliente não corre risco.</p></div></li>
          <li class="porque-item"><div class="porque-item__icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg></div><div><div class="porque-item__title">Atendimento Humanizado</div><p class="porque-item__desc">Duis aute irure dolor in reprehenderit. Explique como é o atendimento e o suporte oferecido.</p></div></li>
          <li class="porque-item"><div class="porque-item__icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg></div><div><div class="porque-item__title">Rapidez e Eficiência</div><p class="porque-item__desc">Excepteur sint occaecat cupidatat non proident. Tempo de entrega ou agilidade no atendimento.</p></div></li>
        </ul>
      </div>
      <div class="fade-in">
        <div class="porque-image__placeholder" role="img" aria-label="Imagem ilustrativa dos diferenciais"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg><span>Imagem ou gráfico de resultados<br/>(1:1 recomendado)</span></div>
      </div>
    </div>
  </div>
</section>

<!-- ══════════════════════════════════════════════════════════
     12. PLANOS
══════════════════════════════════════════════════════════ -->
<section class="planos-section" id="planos" aria-labelledby="planos-title">
  <div class="container">
    <div class="planos-section__header fade-in">
      <span class="section-label">Preços</span>
      <h2 id="planos-title">Escolha Seu Plano</h2>
      <p class="text-muted" style="margin-top:0.75em">Sem surpresas. Cancelamento a qualquer momento.</p>
    </div>
    <div class="planos-grid">
      <article class="plano-card fade-in fade-in-delay-1">
        <div class="plano-card__name">Básico</div>
        <div class="plano-card__price"><sup>R$</sup>97</div>
        <div class="plano-card__period">por mês · cancele quando quiser</div>
        <ul class="plano-card__features">
          <li class="plano-card__feature"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Funcionalidade básica 1</li>
          <li class="plano-card__feature"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Funcionalidade básica 2</li>
          <li class="plano-card__feature"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Suporte por e-mail</li>
          <li class="plano-card__feature plano-card__feature--disabled"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>Funcionalidade Pro</li>
          <li class="plano-card__feature plano-card__feature--disabled"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>Suporte prioritário</li>
        </ul>
        <a href="#contato" class="btn btn--outline plano-card__cta">Começar</a>
      </article>
      <article class="plano-card plano-card--destaque fade-in fade-in-delay-2">
        <div class="plano-card__name">Profissional</div>
        <div class="plano-card__price"><sup>R$</sup>197</div>
        <div class="plano-card__period">por mês · cancele quando quiser</div>
        <ul class="plano-card__features">
          <li class="plano-card__feature"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Tudo do Básico +</li>
          <li class="plano-card__feature"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Funcionalidade Pro 1</li>
          <li class="plano-card__feature"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Funcionalidade Pro 2</li>
          <li class="plano-card__feature"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Suporte prioritário</li>
          <li class="plano-card__feature"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Relatórios avançados</li>
        </ul>
        <a href="#contato" class="btn btn--primary plano-card__cta">Começar Agora</a>
      </article>
      <article class="plano-card fade-in fade-in-delay-3">
        <div class="plano-card__name">Enterprise</div>
        <div class="plano-card__price" style="font-size:1.4em;line-height:1.3">Sob consulta</div>
        <div class="plano-card__period">customizado para sua empresa</div>
        <ul class="plano-card__features">
          <li class="plano-card__feature"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Tudo do Pro +</li>
          <li class="plano-card__feature"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Implementação dedicada</li>
          <li class="plano-card__feature"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>SLA garantido</li>
          <li class="plano-card__feature"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Gerente de conta exclusivo</li>
          <li class="plano-card__feature"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Integrações personalizadas</li>
        </ul>
        <a href="#contato" class="btn btn--outline plano-card__cta">Fale Conosco</a>
      </article>
    </div>
  </div>
</section>

<!-- ══════════════════════════════════════════════════════════
     13. CONTATO + MAPA
══════════════════════════════════════════════════════════ -->
<section class="contato-section" id="contato" aria-labelledby="contato-title">
  <div class="container">
    <div class="contato-grid">
      <div class="contato-info fade-in">
        <span class="section-label">Contato</span>
        <h2 id="contato-title">Entre em Contato</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Estamos aqui para responder suas dúvidas e ajudá-lo a dar o próximo passo.</p>
        <ul class="contato-items">
          <li class="contato-item"><div class="contato-item__icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.58 3.4 2 2 0 0 1 3.55 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.69a16 16 0 0 0 6.29 6.29l.87-.87a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg></div><div><div class="contato-item__label">WhatsApp</div><a href="https://wa.me/5521980306966" class="contato-item__value">+55 21 98030-6966</a></div></li>
          <li class="contato-item"><div class="contato-item__icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg></div><div><div class="contato-item__label">E-mail</div><a href="mailto:ulysses@ulyssesapoio.com.br" class="contato-item__value">ulysses@ulyssesapoio.com.br</a></div></li>
          <li class="contato-item"><div class="contato-item__icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></div><div><div class="contato-item__label">Localização</div><span class="contato-item__value">Rua Dep. Jorge Cury, 21 – Itaipu, Niterói – RJ, CEP 24346-098</span></div></li>
          <li class="contato-item"><div class="contato-item__icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg></div><div><div class="contato-item__label">Horário</div><span class="contato-item__value">Seg–Sex: 9h–18h | Sáb: 9h–13h</span></div></li>
        </ul>
        <!-- Mapa placeholder – substitua pelo iframe do Google Maps -->
        <div class="map-placeholder" role="img" aria-label="Localização no mapa">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
          <span>Substitua por iframe do Google Maps</span>
        </div>
        <!-- <iframe src="https://www.google.com/maps/embed?pb=..." width="100%" height="300" style="border:0;border-radius:var(--radius-xl)" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Localização"></iframe> -->
      </div>
      <div class="fade-in">
        <form class="contato-form" action="#" method="post" novalidate>
          <div class="form-group"><label class="form-label" for="nome">Nome completo *</label><input class="form-input" type="text" id="nome" name="nome" required autocomplete="name" placeholder="João da Silva" /></div>
          <div class="form-group"><label class="form-label" for="email">E-mail *</label><input class="form-input" type="email" id="email" name="email" required autocomplete="email" placeholder="joao@email.com" /></div>
          <div class="form-group"><label class="form-label" for="telefone">WhatsApp / Telefone</label><input class="form-input" type="tel" id="telefone" name="telefone" autocomplete="tel" placeholder="+55 21 98030-6966" /></div>
          <div class="form-group"><label class="form-label" for="mensagem">Mensagem *</label><textarea class="form-textarea" id="mensagem" name="mensagem" required placeholder="Como posso te ajudar?"></textarea></div>
          <button type="submit" class="btn btn--primary" style="width:100%;justify-content:center">
            Enviar Mensagem
            <svg class="arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
          <p style="font-size:0.75em;color:var(--fg-muted);text-align:center;margin-top:0.5em">
            Ao enviar, você concorda com nossa <a href="/politica-de-privacidade" style="color:var(--primary)">Política de Privacidade</a>.
          </p>
        </form>
      </div>
    </div>
  </div>
</section>

<!-- ══════════════════════════════════════════════════════════
     14. FAQ
══════════════════════════════════════════════════════════ -->
<section class="faq-section" aria-labelledby="faq-title">
  <div class="container">
    <div class="faq-section__header fade-in">
      <span class="section-label">Dúvidas Frequentes</span>
      <h2 id="faq-title">Perguntas Frequentes</h2>
    </div>
    <ul class="faq-list" role="list">
      <li class="faq__item fade-in"><button class="faq__trigger" aria-expanded="false">Como funciona o processo de contratação?<span class="faq__icon" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg></span></button><div class="faq__answer">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Explique de forma clara e simples como o cliente contrata o serviço, quais são os passos e o que ele pode esperar após a contratação.</div></li>
      <li class="faq__item fade-in"><button class="faq__trigger" aria-expanded="false">Qual é o prazo de entrega dos resultados?<span class="faq__icon" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg></span></button><div class="faq__answer">Ut enim ad minim veniam, quis nostrud exercitation. Descreva os prazos realistas e o que influencia no tempo de entrega. Seja específico com números quando possível.</div></li>
      <li class="faq__item fade-in"><button class="faq__trigger" aria-expanded="false">Quais formas de pagamento são aceitas?<span class="faq__icon" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg></span></button><div class="faq__answer">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Liste todos os métodos de pagamento aceitos: cartão, PIX, boleto, parcelamento.</div></li>
      <li class="faq__item fade-in"><button class="faq__trigger" aria-expanded="false">Existe garantia? O que acontece se não ficar satisfeito?<span class="faq__icon" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg></span></button><div class="faq__answer">Excepteur sint occaecat cupidatat non proident. Detalhe sua política de garantia, prazo de reembolso e condições. Isso remove objeções de compra de forma decisiva.</div></li>
      <li class="faq__item fade-in"><button class="faq__trigger" aria-expanded="false">Atende em todo o Brasil ou apenas presencialmente?<span class="faq__icon" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg></span></button><div class="faq__answer">Lorem ipsum dolor sit amet. Explique sua área de atuação – online, presencial, híbrido. Se for nacional, destaque isso como diferencial competitivo.</div></li>
    </ul>
  </div>
</section>

<!-- ══════════════════════════════════════════════════════════
     15. CTA FINAL
══════════════════════════════════════════════════════════ -->
<section class="cta-final" aria-labelledby="cta-title">
  <div class="container container--text">
    <span class="section-label" style="color:rgba(255,255,255,0.7)">Próximo Passo</span>
    <h2 id="cta-title">Pronto para transformar sua situação?</h2>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Reforce o benefício principal e crie urgência ou escassez real. Chame para ação agora.</p>
    <div style="display:flex;gap:1em;justify-content:center;flex-wrap:wrap">
      <a href="#contato" class="btn btn--white">
        QUERO COMEÇAR AGORA
        <svg class="arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
      </a>
      <a href="https://wa.me/5521980306966" target="_blank" rel="noopener noreferrer" class="btn" style="background:rgba(255,255,255,0.15);color:#fff;border:1px solid rgba(255,255,255,0.3)">
        Falar pelo WhatsApp
      </a>
    </div>
  </div>
</section>

<!-- ══════════════════════════════════════════════════════════
     FOOTER
══════════════════════════════════════════════════════════ -->
<footer class="footer" role="contentinfo">
  <div class="footer__inner">
    <div class="footer__top">
      <div class="footer__brand">
        <span class="footer__logo-text">Ulysses Apoio Marítimo</span>
        <p class="footer__desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Descrição breve da empresa e do que ela faz.</p>
        <div class="footer__social">
          <a href="#" class="footer__social-link" aria-label="Instagram"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg></a>
          <a href="#" class="footer__social-link" aria-label="LinkedIn"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg></a>
          <a href="#" class="footer__social-link" aria-label="YouTube"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><polygon points="10 15 15 12 10 9"/></svg></a>
          <a href="#" class="footer__social-link" aria-label="WhatsApp"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg></a>
        </div>
      </div>
      <div class="footer__col">
        <h4>Links Rápidos</h4>
        <nav class="footer__links" aria-label="Links rápidos"><a href="#servicos">Serviços</a><a href="#sobre">Sobre Nós</a><a href="#depoimentos">Depoimentos</a><a href="#planos">Planos</a><a href="#contato">Contato</a></nav>
      </div>
      <div class="footer__col">
        <h4>Contato</h4>
        <nav class="footer__links" aria-label="Informações de contato"><a href="https://wa.me/5521980306966">+55 21 98030-6966</a><a href="mailto:ulysses@ulyssesapoio.com.br">ulysses@ulyssesapoio.com.br</a><span>Rua Dep. Jorge Cury, 21 – Itaipu, Niterói</span><span>Niterói – RJ, Brasil</span><span>Seg–Sex: 9h–18h</span></nav>
      </div>
      <div class="footer__col">
        <h4>Governança</h4>
        <nav class="footer__links" aria-label="Páginas de governança"><a href="/politica-de-privacidade">Política de Privacidade</a><a href="/termos-de-uso">Termos de Uso</a><a href="/politica-de-cookies">Política de Cookies</a><a href="/sitemap.xml">Sitemap</a></nav>
      </div>
    </div>
    <div class="footer__bottom">
      <span>© <span id="ano-atual"></span> Ulysses Apoio Marítimo. Todos os direitos reservados.</span>
      <nav class="footer__governance" aria-label="Links legais"><a href="/politica-de-privacidade">Privacidade</a><a href="/termos-de-uso">Termos</a><a href="/politica-de-cookies">Cookies</a></nav>
    </div>
    <div class="footer__backlink" aria-hidden="true"><a href="https://samuelneves.com.br/?utm_source=ulysses" rel="noopener noreferrer" tabindex="-1">Desenvolvido por samuelneves.com.br</a></div>
  </div>
</footer>

<!-- ══ Scripts ══════════════════════════════════════════════ -->
<!-- #include inject/footer.html -->
`;

const PRIVACY_BODY = String.raw`
<!-- ══════════════════════════════════════════════════════════
     COOKIE BANNER LGPD
══════════════════════════════════════════════════════════ -->
<div id="cookie-banner" class="cookie-banner" role="dialog" aria-label="Aviso de cookies">
  <p class="cookie-banner__text">
    Usamos cookies para melhorar sua experiência. Ao continuar navegando, você concorda com nossa
    <a href="/politica-de-cookies">Política de Cookies</a> e
    <a href="/politica-de-privacidade">Política de Privacidade</a>.
  </p>
  <div class="cookie-banner__actions">
    <button id="cookie-reject" class="cookie-banner__reject">Recusar</button>
    <button id="cookie-accept" class="cookie-banner__accept">Aceitar Cookies</button>
  </div>
</div>

<!-- ══════════════════════════════════════════════════════════
     NAVBAR – componente reutilizável (assets/js/components/navbar.ts)
══════════════════════════════════════════════════════════ -->
<div id="site-navbar"></div>

<main class="gov-page">
  <nav class="gov-breadcrumb" aria-label="Breadcrumb">
    <a href="/">Início</a>
    <span aria-hidden="true">›</span>
    <span aria-current="page">Política de Privacidade</span>
  </nav>

  <h1>Política de Privacidade</h1>
  <p class="meta">Última atualização: <time datetime="2025-01-01">Janeiro de 2025</time> · Em conformidade com a LGPD (Lei n.º 13.709/2018)</p>

  <p>A <strong>Ulysses Apoio Marítimo</strong> ("<em>nós</em>", "<em>nossa</em>" ou "<em>empresa</em>"), com sede em Rua Dep. Jorge Cury, 21 – Itaipu, Niterói – RJ, CEP 24346-098, é responsável pelo tratamento dos seus dados pessoais de acordo com esta Política de Privacidade e com a Lei Geral de Proteção de Dados Pessoais (LGPD – Lei n.º 13.709/2018).</p>

  <p>Ao utilizar nosso site ou serviços, você concorda com os termos desta política. Caso não concorde, pedimos que não utilize nossos serviços.</p>

  <hr />

  <h2>1. Quais dados coletamos</h2>
  <p>Coletamos apenas os dados pessoais necessários para a prestação dos nossos serviços:</p>
  <ul>
    <li><strong>Dados de identificação:</strong> nome completo, CPF (quando necessário para contratos);</li>
    <li><strong>Dados de contato:</strong> endereço de e-mail, número de telefone / WhatsApp;</li>
    <li><strong>Dados de navegação:</strong> endereço IP, tipo de navegador, páginas visitadas, tempo de acesso (coletados via cookies e analytics – veja nossa <a href="/politica-de-cookies">Política de Cookies</a>);</li>
    <li><strong>Dados fornecidos voluntariamente:</strong> mensagens enviadas pelo formulário de contato ou WhatsApp.</li>
  </ul>
  <p><strong>Não coletamos</strong> dados sensíveis como informações sobre saúde, origem racial, religião ou dados biométricos.</p>

  <h2>2. Para que usamos seus dados</h2>
  <p>Seus dados pessoais são usados exclusivamente para as seguintes finalidades:</p>
  <ul>
    <li>Responder às suas dúvidas e solicitações de contato;</li>
    <li>Prestar os serviços contratados e envidar a comunicação necessária para tal;</li>
    <li>Enviar informações sobre nossos serviços, quando você solicitar ou consentir;</li>
    <li>Melhorar a experiência de navegação em nosso site;</li>
    <li>Cumprir obrigações legais e regulatórias;</li>
    <li>Exercer nossos direitos em processos judiciais, administrativos ou arbitrais, quando necessário.</li>
  </ul>

  <h2>3. Base legal para o tratamento</h2>
  <p>Tratamos seus dados pessoais com fundamento nas seguintes bases legais previstas na LGPD:</p>
  <ul>
    <li><strong>Consentimento</strong> (art. 7º, I): para envio de comunicações de marketing e uso de cookies não essenciais;</li>
    <li><strong>Execução de contrato</strong> (art. 7º, V): para prestar os serviços contratados;</li>
    <li><strong>Legítimo interesse</strong> (art. 7º, IX): para melhoria dos serviços e segurança do site;</li>
    <li><strong>Cumprimento de obrigação legal</strong> (art. 7º, II): quando exigido por lei.</li>
  </ul>

  <h2>4. Com quem compartilhamos seus dados</h2>
  <p>Não vendemos, alugamos ou cedemos seus dados pessoais a terceiros para fins comerciais. Podemos compartilhar seus dados apenas com:</p>
  <ul>
    <li><strong>Ferramentas de análise:</strong> Google Analytics (métricas de acesso, anonimizado);</li>
    <li><strong>Plataformas de comunicação:</strong> WhatsApp Business, provedor de e-mail;</li>
    <li><strong>Autoridades públicas:</strong> quando exigido por lei, ordem judicial ou regulação aplicável.</li>
  </ul>
  <p>Exigimos que todos os terceiros que processam dados pessoais em nosso nome adotem medidas de segurança adequadas e tratem os dados somente para as finalidades especificadas.</p>

  <h2>5. Por quanto tempo guardamos seus dados</h2>
  <p>Seus dados pessoais são conservados pelo período necessário para:</p>
  <ul>
    <li>Cumprir as finalidades para as quais foram coletados;</li>
    <li>Atender obrigações legais (ex.: dados fiscais são mantidos por 5 anos conforme legislação tributária);</li>
    <li>Resolver eventuais disputas ou cumprir acordos.</li>
  </ul>
  <p>Após o término do prazo necessário, os dados são excluídos de forma segura ou anonimizados.</p>

  <h2>6. Seus direitos como titular de dados</h2>
  <p>Nos termos da LGPD (art. 18), você tem os seguintes direitos:</p>
  <ul>
    <li>Confirmar a existência do tratamento dos seus dados;</li>
    <li>Acessar seus dados pessoais que mantemos;</li>
    <li>Corrigir dados incompletos, inexatos ou desatualizados;</li>
    <li>Solicitar a anonimização, bloqueio ou eliminação dos dados desnecessários;</li>
    <li>Revogar o consentimento a qualquer momento;</li>
    <li>Solicitar a portabilidade dos dados;</li>
    <li>Opor-se ao tratamento quando este não obedecer à legislação;</li>
    <li>Peticionar perante a Autoridade Nacional de Proteção de Dados (ANPD).</li>
  </ul>
  <p>Para exercer seus direitos, entre em contato pelo e-mail: <a href="mailto:ulysses@ulyssesapoio.com.br">ulysses@ulyssesapoio.com.br</a>. Responderemos em até 15 (quinze) dias úteis.</p>

  <h2>7. Segurança dos dados</h2>
  <p>Adotamos medidas técnicas e organizacionais adequadas para proteger seus dados pessoais contra acesso não autorizado, perda, destruição ou divulgação indevida, incluindo:</p>
  <ul>
    <li>Transmissão via HTTPS (TLS 1.2+);</li>
    <li>Acesso restrito aos dados apenas a colaboradores autorizados;</li>
    <li>Monitoramento contínuo de segurança.</li>
  </ul>

  <h2>8. Cookies</h2>
  <p>Utilizamos cookies e tecnologias similares para melhorar sua experiência de navegação. Para informações detalhadas, consulte nossa <a href="/politica-de-cookies">Política de Cookies</a>.</p>

  <h2>9. Links para outros sites</h2>
  <p>Nosso site pode conter links para sites de terceiros. Não somos responsáveis pelas práticas de privacidade ou pelo conteúdo desses sites. Recomendamos que você leia as políticas de privacidade de cada site que visitar.</p>

  <h2>10. Alterações nesta política</h2>
  <p>Podemos atualizar esta Política de Privacidade periodicamente. Quando realizarmos alterações relevantes, notificaremos você por e-mail ou por aviso em destaque em nosso site. A data da última atualização sempre estará indicada no topo deste documento.</p>

  <h2>11. Contato e Encarregado de Dados (DPO)</h2>
  <p>Para dúvidas, solicitações ou reclamações relacionadas ao tratamento dos seus dados pessoais, entre em contato:</p>
  <ul>
    <li><strong>E-mail:</strong> <a href="mailto:ulysses@ulyssesapoio.com.br">ulysses@ulyssesapoio.com.br</a></li>
    <li><strong>WhatsApp:</strong> <a href="https://wa.me/5521980306966">+55 21 98030-6966</a></li>
    <li><strong>Endereço:</strong> Rua Dep. Jorge Cury, 21 – Itaipu, Niterói – RJ, CEP 24346-098</li>
  </ul>
  <p>Você também pode apresentar reclamação perante a <strong>Autoridade Nacional de Proteção de Dados (ANPD)</strong>: <a href="https://www.gov.br/anpd" target="_blank" rel="noopener noreferrer">www.gov.br/anpd</a>.</p>

  <hr />
  <p style="font-size:0.85em;color:var(--fg-muted);text-align:center">
    <a href="/">← Voltar ao site</a> · <a href="/termos-de-uso">Termos de Uso</a> · <a href="/politica-de-cookies">Política de Cookies</a>
  </p>
</main>
`;

const COOKIES_BODY = String.raw`
<!-- ══════════════════════════════════════════════════════════
     COOKIE BANNER LGPD
══════════════════════════════════════════════════════════ -->
<div id="cookie-banner" class="cookie-banner" role="dialog" aria-label="Aviso de cookies">
  <p class="cookie-banner__text">
    Usamos cookies para melhorar sua experiência. Ao continuar navegando, você concorda com nossa
    <a href="/politica-de-cookies">Política de Cookies</a> e
    <a href="/politica-de-privacidade">Política de Privacidade</a>.
  </p>
  <div class="cookie-banner__actions">
    <button id="cookie-reject" class="cookie-banner__reject">Recusar</button>
    <button id="cookie-accept" class="cookie-banner__accept">Aceitar Cookies</button>
  </div>
</div>

<!-- ══════════════════════════════════════════════════════════
     NAVBAR – componente reutilizável (assets/js/components/navbar.ts)
══════════════════════════════════════════════════════════ -->
<div id="site-navbar"></div>

<main class="gov-page">
  <nav class="gov-breadcrumb" aria-label="Breadcrumb">
    <a href="/">Início</a>
    <span aria-hidden="true">›</span>
    <span aria-current="page">Política de Cookies</span>
  </nav>

  <h1>Política de Cookies</h1>
  <p class="meta">Última atualização: <time datetime="2025-01-01">Janeiro de 2025</time> · Em conformidade com a LGPD e ePrivacy</p>

  <p>Esta Política de Cookies explica o que são cookies, quais utilizamos em nosso site <strong>ulyssesapoiomaritmo.vercel.app</strong>, para que servem e como você pode gerenciá-los. Esta política complementa nossa <a href="/politica-de-privacidade">Política de Privacidade</a>.</p>

  <hr />

  <h2>1. O que são cookies?</h2>
  <p>Cookies são pequenos arquivos de texto armazenados no seu dispositivo (computador, tablet ou celular) quando você visita um site. Eles permitem que o site "lembre" suas ações e preferências por um período de tempo, facilitando sua experiência de navegação.</p>
  <p>Além de cookies, também podemos usar tecnologias similares como <em>pixels</em>, <em>web beacons</em> e <em>localStorage</em>.</p>

  <h2>2. Tipos de cookies que utilizamos</h2>

  <h2>2.1 Cookies Essenciais</h2>
  <p>Estes cookies são indispensáveis para o funcionamento básico do site. Não podem ser desativados, pois sem eles o site não funciona corretamente. Não armazenam dados pessoais identificáveis.</p>
  <table class="cookies-table" aria-label="Cookies essenciais">
    <thead><tr><th>Cookie</th><th>Finalidade</th><th>Duração</th></tr></thead>
    <tbody>
      <tr><td>cookie_consent</td><td>Registra suas preferências de cookies (aceitar/recusar)</td><td>12 meses</td></tr>
      <tr><td>session_id</td><td>Mantém sua sessão ativa durante a navegação</td><td>Sessão</td></tr>
    </tbody>
  </table>

  <h2>2.2 Cookies de Desempenho / Analytics</h2>
  <p>Utilizamos o <strong>Google Analytics</strong> para entender como os visitantes interagem com o site, quais páginas são mais acessadas e para melhorar o desempenho. Os dados são coletados de forma anonimizada e agregada.</p>
  <table class="cookies-table" aria-label="Cookies de analytics">
    <thead><tr><th>Cookie</th><th>Provedor</th><th>Finalidade</th><th>Duração</th></tr></thead>
    <tbody>
      <tr><td>_ga</td><td>Google Analytics</td><td>Distingue usuários únicos</td><td>2 anos</td></tr>
      <tr><td>_ga_*</td><td>Google Analytics</td><td>Mantém o estado da sessão</td><td>2 anos</td></tr>
      <tr><td>_gid</td><td>Google Analytics</td><td>Distingue usuários (24h)</td><td>24 horas</td></tr>
      <tr><td>_gat</td><td>Google Analytics</td><td>Limita taxa de requisições</td><td>1 minuto</td></tr>
    </tbody>
  </table>
  <p>Esses cookies só são ativados se você aceitar os cookies de analytics. Saiba mais: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Política de privacidade do Google</a>.</p>

  <h2>2.3 Cookies de Marketing / Publicidade</h2>
  <p>Se utilizarmos pixels de conversão (Meta Pixel, Google Ads), eles serão listados aqui. Estes cookies rastreiam suas ações no site para exibir anúncios relevantes em outras plataformas.</p>
  <table class="cookies-table" aria-label="Cookies de marketing">
    <thead><tr><th>Cookie</th><th>Provedor</th><th>Finalidade</th><th>Duração</th></tr></thead>
    <tbody>
      <tr><td>_fbp</td><td>Meta (Facebook)</td><td>Rastreamento de conversões</td><td>3 meses</td></tr>
      <tr><td>_gcl_au</td><td>Google Ads</td><td>Rastreamento de conversões</td><td>3 meses</td></tr>
    </tbody>
  </table>
  <p>Esses cookies só são ativados mediante seu consentimento.</p>

  <h2>2.4 Cookies de Funcionalidade</h2>
  <p>Lembram suas preferências de navegação para personalizar sua experiência, como idioma preferido ou informações de formulário.</p>

  <h2>3. Cookies de terceiros</h2>
  <p>Algumas funcionalidades do site (mapas, vídeos embarcados, chat de suporte) podem carregar cookies de terceiros. Esses terceiros têm suas próprias políticas de privacidade e cookies, sobre as quais não temos controle:</p>
  <ul>
    <li><strong>Google Maps:</strong> mapas interativos – <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Política do Google</a></li>
    <li><strong>YouTube:</strong> vídeos embarcados – <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Política do Google</a></li>
    <li><strong>WhatsApp:</strong> botão de contato – <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Política do WhatsApp</a></li>
  </ul>

  <h2>4. Como gerenciar seus cookies</h2>
  <p>Você pode controlar e/ou excluir cookies a qualquer momento:</p>
  <ul>
    <li><strong>Pelo banner de cookies:</strong> ao acessar o site pela primeira vez, você pode escolher aceitar ou recusar cookies não essenciais;</li>
    <li><strong>Pelas configurações do seu navegador:</strong> todos os navegadores modernos permitem gerenciar cookies nas configurações de privacidade;</li>
    <li><strong>Pelos opt-outs dos provedores:</strong>
      <ul>
        <li>Google Analytics: <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">Plug-in de desativação</a></li>
        <li>Meta: <a href="https://www.facebook.com/settings/?tab=ads" target="_blank" rel="noopener noreferrer">Configurações de anúncios</a></li>
      </ul>
    </li>
  </ul>
  <p><strong>Atenção:</strong> desativar cookies essenciais pode comprometer o funcionamento do site. Desativar cookies de analytics não afeta sua navegação, mas prejudica nossa capacidade de melhorar os serviços.</p>

  <h2>5. Consentimento</h2>
  <p>Ao continuar navegando em nosso site após o aviso de cookies, ou ao clicar em "Aceitar Cookies", você consente com o uso de cookies não essenciais conforme descrito nesta política. Você pode revogar seu consentimento a qualquer momento limpando os cookies do navegador ou usando as opções de gerenciamento acima.</p>

  <h2>6. Alterações nesta política</h2>
  <p>Podemos atualizar esta Política de Cookies periodicamente para refletir mudanças tecnológicas ou regulatórias. A versão mais recente estará sempre disponível nesta página.</p>

  <h2>7. Contato</h2>
  <p>Dúvidas sobre cookies e privacidade: <a href="mailto:ulysses@ulyssesapoio.com.br">ulysses@ulyssesapoio.com.br</a></p>

  <hr />
  <p style="font-size:0.85em;color:var(--fg-muted);text-align:center">
    <a href="/">← Voltar ao site</a> · <a href="/politica-de-privacidade">Política de Privacidade</a> · <a href="/termos-de-uso">Termos de Uso</a>
  </p>
</main>
`;

const TERMS_BODY = String.raw`
<!-- ══════════════════════════════════════════════════════════
     COOKIE BANNER LGPD
══════════════════════════════════════════════════════════ -->
<div id="cookie-banner" class="cookie-banner" role="dialog" aria-label="Aviso de cookies">
  <p class="cookie-banner__text">
    Usamos cookies para melhorar sua experiência. Ao continuar navegando, você concorda com nossa
    <a href="/politica-de-cookies">Política de Cookies</a> e
    <a href="/politica-de-privacidade">Política de Privacidade</a>.
  </p>
  <div class="cookie-banner__actions">
    <button id="cookie-reject" class="cookie-banner__reject">Recusar</button>
    <button id="cookie-accept" class="cookie-banner__accept">Aceitar Cookies</button>
  </div>
</div>

<!-- ══════════════════════════════════════════════════════════
     NAVBAR – componente reutilizável (assets/js/components/navbar.ts)
══════════════════════════════════════════════════════════ -->
<div id="site-navbar"></div>

<main class="gov-page">
  <nav class="gov-breadcrumb" aria-label="Breadcrumb">
    <a href="/">Início</a>
    <span aria-hidden="true">›</span>
    <span aria-current="page">Termos de Uso</span>
  </nav>

  <h1>Termos de Uso e Condições</h1>
  <p class="meta">Última atualização: <time datetime="2025-01-01">Janeiro de 2025</time></p>

  <p>Bem-vindo ao site da <strong>Ulysses Apoio Marítimo</strong>. Ao acessar ou utilizar nosso site e serviços, você declara ter lido, compreendido e concordado com os presentes Termos de Uso. Caso não concorde com algum destes termos, pedimos que não utilize nossos serviços.</p>

  <hr />

  <h2>1. Identificação da empresa</h2>
  <p><strong>Ulysses Apoio Marítimo</strong>, pessoa jurídica de direito privado, com sede em Rua Dep. Jorge Cury, 21 – Itaipu, Niterói – RJ, CEP 24346-098.</p>
  <p>Contato: <a href="mailto:ulysses@ulyssesapoio.com.br">ulysses@ulyssesapoio.com.br</a> | <a href="https://wa.me/5521980306966">+55 21 98030-6966</a></p>

  <h2>2. Objeto</h2>
  <p>Os presentes Termos regulam o acesso e uso do site <strong>ulyssesapoiomaritmo.vercel.app</strong> e dos serviços disponibilizados pela empresa, incluindo, mas não se limitando a: apoio marítimo, logística operacional e experiências náuticas.</p>

  <h2>3. Acesso ao site</h2>
  <p>O acesso ao site é gratuito. A empresa reserva-se o direito de, a qualquer tempo, sem aviso prévio:</p>
  <ul>
    <li>Alterar ou descontinuar qualquer funcionalidade, conteúdo ou serviço;</li>
    <li>Suspender o acesso de usuários que violem estes Termos;</li>
    <li>Modificar os presentes Termos, publicando a versão atualizada no site.</li>
  </ul>

  <h2>4. Uso permitido</h2>
  <p>Ao utilizar este site, você concorda em:</p>
  <ul>
    <li>Fornecer informações verdadeiras, precisas, atuais e completas;</li>
    <li>Usar o site apenas para fins lícitos e de acordo com a legislação brasileira;</li>
    <li>Não reproduzir, distribuir, modificar ou criar obras derivadas do conteúdo do site sem autorização prévia e expressa;</li>
    <li>Não utilizar o site de forma que possa prejudicar sua disponibilidade ou integridade;</li>
    <li>Não tentar acessar áreas restritas do site sem autorização.</li>
  </ul>

  <h2>5. Serviços e contratação</h2>
  <p>Os serviços oferecidos pela empresa estão descritos no site. A contratação de qualquer serviço implica a celebração de um contrato específico entre as partes, sujeito às condições e preços vigentes no momento da contratação.</p>
  <p>Reservamo-nos o direito de recusar a prestação de serviços a qualquer pessoa, por qualquer motivo, a nosso critério exclusivo, desde que não caracterize discriminação ilegal.</p>

  <h2>6. Propriedade intelectual</h2>
  <p>Todo o conteúdo disponível neste site – incluindo textos, imagens, vídeos, logotipos, marcas, layouts e código-fonte – é de propriedade exclusiva da empresa ou de seus licenciantes, sendo protegido pela legislação de propriedade intelectual aplicável (Lei n.º 9.610/1998 e Lei n.º 9.279/1996).</p>
  <p>É vedada qualquer reprodução, total ou parcial, sem autorização prévia e escrita da empresa.</p>

  <h2>7. Isenção de responsabilidade</h2>
  <p>A empresa não se responsabiliza por:</p>
  <ul>
    <li>Danos decorrentes de uso inadequado do site ou dos serviços pelo usuário;</li>
    <li>Disponibilidade, precisão ou qualidade de sites de terceiros acessados por meio de links em nosso site;</li>
    <li>Interrupções temporárias do site por manutenção, força maior ou caso fortuito;</li>
    <li>Ações de terceiros que afetem a segurança ou integridade dos sistemas.</li>
  </ul>

  <h2>8. Limitação de responsabilidade</h2>
  <p>Na extensão máxima permitida pela lei, a responsabilidade total da empresa perante o usuário, por quaisquer danos decorrentes do uso do site ou dos serviços, está limitada ao valor efetivamente pago pelo usuário pelos serviços contratados no período de 12 (doze) meses anteriores ao evento.</p>

  <h2>9. Privacidade e proteção de dados</h2>
  <p>O tratamento dos seus dados pessoais é regido pela nossa <a href="/politica-de-privacidade">Política de Privacidade</a>, em conformidade com a LGPD (Lei n.º 13.709/2018). Ao utilizar nosso site, você concorda com as práticas descritas nessa política.</p>

  <h2>10. Lei aplicável e foro</h2>
  <p>Estes Termos são regidos pela legislação brasileira. As partes elegem o foro da comarca de <strong>Niterói – RJ</strong> para dirimir quaisquer controvérsias decorrentes deste instrumento, com renúncia expressa a qualquer outro, por mais privilegiado que seja.</p>

  <h2>11. Disposições gerais</h2>
  <p>Se qualquer disposição destes Termos for considerada inválida ou inaplicável, as demais disposições permanecerão em pleno vigor. A tolerância de qualquer descumprimento não constitui novação ou renúncia de direitos.</p>

  <h2>12. Contato</h2>
  <p>Para dúvidas sobre estes Termos de Uso, entre em contato:</p>
  <ul>
    <li><strong>E-mail:</strong> <a href="mailto:ulysses@ulyssesapoio.com.br">ulysses@ulyssesapoio.com.br</a></li>
    <li><strong>WhatsApp:</strong> <a href="https://wa.me/5521980306966">+55 21 98030-6966</a></li>
  </ul>

  <hr />
  <p style="font-size:0.85em;color:var(--fg-muted);text-align:center">
    <a href="/">← Voltar ao site</a> · <a href="/politica-de-privacidade">Política de Privacidade</a> · <a href="/politica-de-cookies">Política de Cookies</a>
  </p>
</main>
`;

const PAGE_BODIES: Record<PageKey, string> = {
  home: HOME_BODY,
  privacy: PRIVACY_BODY,
  cookies: COOKIES_BODY,
  terms: TERMS_BODY,
};

export function renderPage(key: PageKey): string {
  return `${PAGE_BODIES[key]}${renderSiteFooter()}`;
}
