/* Atlas Náutico – Página institucional: história, missão, visão, valores e operação da Ulysses Apoio Marítimo. */
import { renderContactPanel } from "./contact-panel";
import { renderSiteFooter } from "./site-footer";
import { renderSiteHeader } from "./site-header";
import { getIcon } from "../utils/icons";

export function renderSobrePage(): string {
  return `${renderSiteHeader("home")}<main id="conteudo">
<section class="atlas-segment-hero atlas-segment-hero--tourism">
  <img src="/img/ulysses/atlas/revision/ulysses-iii-reformado.webp" alt="Embarcação Ulysses III reformada, com a marca Ulysses Apoio Marítimo no casco, atracada no cais" fetchpriority="high">
  <div class="atlas-segment-hero__veil"></div>
  <div class="atlas-segment-hero__content">
    <a href="/" class="atlas-back">← Voltar ao início</a>
    <h1>Mais de 15 anos no mar.</h1>
    <p>Inovando soluções marítimas integradas na Baía de Guanabara desde 2013, com frota própria, estrutura terrestre e equipe especializada em Itaipu.</p>
    <a class="atlas-segment-button" href="#historia">Conhecer nossa história${getIcon("arrow-right", 16, "u-btn-icone")}</a>
  </div>
</section>

<section class="atlas-segment-intro" id="historia">
  <div>
    <p class="atlas-contact-panel__label">Quem somos</p>
    <h2>Uma história que começa com a primeira embarcação.</h2>
    <p>Desde 2013, navegamos com paixão e dedicação pela Baía de Guanabara. Nossa trajetória começou com a Ulysses, a primeira embarcação, dando início a uma família de soluções marítimas que conecta pessoas, operações e experiências ao mar.</p>
    <p>Hoje oferecemos operação marítima integrada, turismo náutico, apoio logístico e serviços especializados para clientes de diferentes setores – sempre com a mesma base de segurança, profissionalismo e respeito ao meio ambiente.</p>
  </div>
  <div class="atlas-segment-stat-grid">
    <article><h3>2013</h3><p>Fundação da operação marítima em Itaipu, Niterói.</p></article>
    <article><h3>+15 anos</h3><p>De atuação contínua na Baía de Guanabara e entorno.</p></article>
    <article><h3>10 embarcações</h3><p>Frota própria para operação, turismo e apoio especializado.</p></article>
    <article><h3>Itaipu</h3><p>Base terrestre integrada com mobilização, equipamentos e equipe.</p></article>
  </div>
</section>

<section class="atlas-segment-services" id="atuacao">
  <div class="atlas-segment-services__intro">
    <h2>Operação e turismo em frentes integradas.</h2>
    <p>Atuamos com a mesma frota em duas frentes que se complementam: a operação marítima, com serviços especializados para clientes corporativos, e o turismo náutico, com experiências e roteiros pela Baía.</p>
  </div>
  <div class="atlas-segment-services__content">
    <ul class="atlas-segment-services__cards">
      <li><strong>Transporte</strong> – embarcações para transporte de equipes, materiais e passageiros.</li>
      <li><strong>Mergulho</strong> – apoio a operações submersas com equipe especializada.</li>
      <li><strong>Salvatagem</strong> – resposta ágil em ocorrências náuticas.</li>
      <li><strong>Monitoramento</strong> – acompanhamento e presença em atividades marítimas.</li>
      <li><strong>Batimetria</strong> – mapeamento de profundidade e leito marinho.</li>
      <li><strong>Sinalização</strong> – implantação e manutenção de boias e sinais náuticos.</li>
    </ul>
    <a class="atlas-segment-button atlas-segment-services__cta" href="/operacao/">Conhecer Operação Marítima${getIcon("arrow-right", 16, "u-btn-icone")}</a>
  </div>
</section>

<section class="atlas-segment-experience" id="diferenciais">
  <img src="/img/ulysses/atlas/revision/operacao-plataforma.webp" alt="Embarcação Ulysses em operação junto a uma plataforma" loading="lazy">
  <div>
    <h2>Os valores que sustentam a operação.</h2>
    <p>Profundo conhecimento da Baía, atendimento rápido e valorização do tempo do cliente, segurança operacional consolidada em mais de uma década de atividades.</p>
    <a class="atlas-segment-button atlas-segment-button--dark" href="/frota/">Conhecer a frota${getIcon("arrow-right", 16, "u-btn-icone")}</a>
  </div>
</section>

${renderContactPanel()}
</main>${renderSiteFooter()}`;
}
