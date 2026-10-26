/* ══════════════════════════════════════════════════════════
   PÁGINAS DE GOVERNANÇA — privacidade, cookies, termos e mapa do site
   Renderizadas por main.ts (data-page="privacy" | "cookies" | "terms" | "sitemap")
   com o cabeçalho e o rodapé globais do site. Os textos legais são estáticos
   e confiáveis; dados dinâmicos (frota) passam por escapeHtml.
════════════════════════════════════════════════════════════ */
import { renderSiteFooter } from "../components/site-footer";
import { renderSiteHeader } from "../components/site-header";
import { fleet } from "../data/fleet";
import { escapeHtml } from "../utils/safe-widget";

export type PageKey = "privacy" | "cookies" | "terms" | "sitemap";
type LegalKey = Exclude<PageKey, "sitemap">;

interface LegalDocument {
  href: string;
  label: string;
  title: string;
  meta: string;
  content: string;
}

const PRIVACY_CONTENT = String.raw`
<p>A <strong>Ulysses Apoio Marítimo</strong> ("<em>nós</em>", "<em>nossa</em>" ou "<em>empresa</em>"), com sede em Rua Deputado Jorge Cury, Lote 18, Quadra 36 – Itaipu, Niterói –&#8288;&nbsp;RJ, CEP&nbsp;24320-330, é responsável pelo tratamento dos seus dados pessoais de acordo com esta Política de Privacidade e com a Lei Geral de Proteção de Dados Pessoais (LGPD – Lei n.º 13.709/2018).</p>

<p>Ao utilizar nosso site ou serviços, você concorda com os termos desta política. Caso não concorde, pedimos que não utilize nossos serviços.</p>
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
  <li><strong>Endereço:</strong> Rua Deputado Jorge Cury, Lote 18, Quadra 36 – Itaipu, Niterói –&#8288;&nbsp;RJ, CEP&nbsp;24320-330</li>
</ul>
<p>Você também pode apresentar reclamação perante a <strong>Autoridade Nacional de Proteção de Dados (ANPD)</strong>: <a href="https://www.gov.br/anpd" target="_blank" rel="noopener noreferrer">www.gov.br/anpd</a>.</p>
`;

const COOKIES_CONTENT = String.raw`
<p>Esta Política de Cookies explica o que são cookies, quais utilizamos em nosso site <strong>ulyssesapoiomaritmo.vercel.app</strong>, para que servem e como você pode gerenciá-los. Esta política complementa nossa <a href="/politica-de-privacidade">Política de Privacidade</a>.</p>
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
<p>Cookies não essenciais só são utilizados depois que você clica em "Aceitar cookies" no aviso exibido ao acessar o site. Ao clicar em "Recusar", apenas os cookies essenciais permanecem ativos. Sua escolha é registrada por 12 meses. Você pode revogar ou alterar seu consentimento a qualquer momento pelo link "Preferências de cookies", no rodapé de todas as páginas, limpando os cookies do navegador ou usando as opções de gerenciamento acima.</p>

<h2>6. Alterações nesta política</h2>
<p>Podemos atualizar esta Política de Cookies periodicamente para refletir mudanças tecnológicas ou regulatórias. A versão mais recente estará sempre disponível nesta página.</p>

<h2>7. Contato</h2>
<p>Dúvidas sobre cookies e privacidade: <a href="mailto:ulysses@ulyssesapoio.com.br">ulysses@ulyssesapoio.com.br</a></p>
`;

const TERMS_CONTENT = String.raw`
<p>Bem-vindo ao site da <strong>Ulysses Apoio Marítimo</strong>. Ao acessar ou utilizar nosso site e serviços, você declara ter lido, compreendido e concordado com os presentes Termos de Uso. Caso não concorde com algum destes termos, pedimos que não utilize nossos serviços.</p>
<h2>1. Identificação da empresa</h2>
<p><strong>Ulysses Apoio Marítimo</strong>, pessoa jurídica de direito privado, com sede em Rua Deputado Jorge Cury, Lote 18, Quadra 36 – Itaipu, Niterói –&#8288;&nbsp;RJ, CEP&nbsp;24320-330.</p>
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
`;

const LEGAL_DOCUMENTS: Record<LegalKey, LegalDocument> = {
  privacy: { href: "/politica-de-privacidade", label: "Política de Privacidade", title: "Política de Privacidade", meta: "Última atualização: <time datetime=\"2026-10-26\">Outubro de 2026</time> · Em conformidade com a LGPD (Lei n.º 13.709/2018)", content: PRIVACY_CONTENT },
  cookies: { href: "/politica-de-cookies", label: "Política de Cookies", title: "Política de Cookies", meta: "Última atualização: <time datetime=\"2026-10-26\">Outubro de 2026</time> · Em conformidade com a LGPD e ePrivacy", content: COOKIES_CONTENT },
  terms: { href: "/termos-de-uso", label: "Termos de Uso", title: "Termos de Uso e Condições", meta: "Última atualização: <time datetime=\"2026-10-26\">Outubro de 2026</time>", content: TERMS_CONTENT },
};

const slugify = (text: string): string => text
  .normalize("NFD")
  .replace(/[̀-ͯ]/g, "")
  .toLowerCase()
  .replace(/^\d+(\.\d+)*\s*/, "")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");

/* Subseções numeradas "2.1 …" viram h3; cada h2 ganha id para o índice lateral. */
function prepareContent(content: string): { html: string; toc: string } {
  const items: string[] = [];
  const html = content
    .replace(/<h2>(\d+\.\d+[^<]*)<\/h2>/g, "<h3>$1</h3>")
    .replace(/<h2>([^<]+)<\/h2>/g, (_match, title: string) => {
      const id = slugify(title);
      items.push(`<li><a href="#${id}">${title}</a></li>`);
      return `<h2 id="${id}">${title}</h2>`;
    });
  return { html, toc: items.join("") };
}

function renderHero(title: string, meta: string): string {
  return `<section class="atlas-legal__hero"><div class="atlas-legal__inner"><nav class="atlas-legal__breadcrumb" aria-label="Trilha de navegação"><a href="/">Início</a><span aria-hidden="true">/</span><span aria-current="page">${title}</span></nav><h1>${title}</h1>${meta ? `<p class="atlas-legal__meta">${meta}</p>` : ""}</div></section>`;
}

function renderOtherDocuments(current: PageKey): string {
  const links = (Object.keys(LEGAL_DOCUMENTS) as LegalKey[])
    .filter((key) => key !== current)
    .map((key) => `<li><a href="${LEGAL_DOCUMENTS[key].href}">${LEGAL_DOCUMENTS[key].label}</a></li>`);
  if (current !== "sitemap") links.push(`<li><a href="/mapa-do-site">Mapa do site</a></li>`);
  return `<nav class="atlas-legal__nav" aria-label="Outros documentos"><p class="atlas-legal__nav-title">Outros documentos</p><ul>${links.join("")}</ul></nav>`;
}

function renderLegalDocument(key: LegalKey): string {
  const legal = LEGAL_DOCUMENTS[key];
  const { html, toc } = prepareContent(legal.content);
  return `<main id="conteudo" class="atlas-legal">${renderHero(legal.title, legal.meta)}<section class="atlas-legal__body"><div class="atlas-legal__layout"><aside class="atlas-legal__aside"><nav class="atlas-legal__nav" aria-label="Nesta página"><p class="atlas-legal__nav-title">Nesta página</p><ol>${toc}</ol></nav>${renderOtherDocuments(key)}</aside><article class="atlas-legal__article">${html}</article></div></section></main>`;
}

/* ══════════════════════════════════════════════════════════
   MAPA DO SITE — gerado das rotas ativas e dos dados da frota
════════════════════════════════════════════════════════════ */
function renderSitemap(): string {
  const groups: Array<{ title: string; links: Array<[string, string]> }> = [
    { title: "Institucional", links: [["/", "Início"], ["/sobre/", "Sobre a Ulysses"], ["/operacao/", "Operação marítima"], ["/turismo/", "Turismo náutico"], ["/ulog-apoio-terrestre/", "ULOG Apoio Terrestre"], ["/#rodape", "Contato"]] },
    { title: "Frota", links: [["/frota/", "Frota completa"], ...fleet.map((vessel): [string, string] => [`/frota/${vessel.slug}`, vessel.name])] },
    { title: "Documentos legais", links: (Object.keys(LEGAL_DOCUMENTS) as LegalKey[]).map((key): [string, string] => [LEGAL_DOCUMENTS[key].href, LEGAL_DOCUMENTS[key].label]) },
  ];
  const columns = groups
    .map((group) => `<section class="atlas-sitemap__group" aria-labelledby="mapa-${slugify(group.title)}"><h2 id="mapa-${slugify(group.title)}">${escapeHtml(group.title)}</h2><ul>${group.links.map(([href, label]) => `<li><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></li>`).join("")}</ul></section>`)
    .join("");
  return `<main id="conteudo" class="atlas-legal atlas-legal--sitemap">${renderHero("Mapa do site", "Todas as páginas do site da Ulysses Apoio Marítimo.")}<section class="atlas-legal__body"><div class="atlas-sitemap">${columns}</div></section></main>`;
}

export function renderPage(key: PageKey): string {
  const main = key === "sitemap" ? renderSitemap() : renderLegalDocument(key);
  return `${renderSiteHeader("legal")}${main}${renderSiteFooter()}`;
}
