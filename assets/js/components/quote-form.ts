/* ══════════════════════════════════════════════════════════════
   FORMULÁRIO DE COTAÇÃO VIA WHATSAPP — Safe Widget, reutilizável
   Uso: html += renderQuoteForm({ id: "cotacao" }); depois initQuoteForms();
   Sem backend e sem armazenamento: ao enviar, abre o WhatsApp com a
   mensagem pronta. Nenhum dado do usuário passa por innerHTML.
   initQuoteForms() é no-op quando não há form.u-cotacao no DOM.
   Estilos próprios importados abaixo: remover o componente remove o CSS.
══════════════════════════════════════════════════════════════ */
import "../../css/components/quote-form.css";
import { CONTACT_CONFIG } from "../config/site-config";
import { operationServices } from "../data/services";
import { getIcon } from "../utils/icons";
import { escapeHtml, safeInit } from "../utils/safe-widget";

type QuoteService = { slug: string; name: string };

type QuoteFormOptions = {
  id?: string;
  title?: string;
  services?: QuoteService[];
  extraOptions?: string[];
};

const LIMITS = { nome: 80, empresa: 80, mensagem: 600, total: 1200 } as const;
const DEFAULT_EXTRA_OPTIONS = ["Turismo náutico", "Apoio terrestre (ULOG)", "Outro"];

/* Restringe o id a caracteres seguros para atributos e seletores. */
function safeId(value: string | undefined): string {
  const cleaned = (value ?? "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 40);
  return cleaned || "cotacao";
}

export function renderQuoteForm(options: QuoteFormOptions = {}): string {
  const id = safeId(options.id ?? "cotacao");
  const title = options.title ?? "Solicite uma cotação";
  const services = options.services ?? operationServices;
  const extras = options.extraOptions ?? DEFAULT_EXTRA_OPTIONS;

  const names = [...services.map((service) => service.name), ...extras]
    .map((name) => String(name).trim())
    .filter((name, index, list) => name.length > 0 && list.indexOf(name) === index);

  const optionsHtml = names
    .map((name) => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`)
    .join("");

  const field = (key: string) => ({ input: `${id}-${key}`, erro: `${id}-${key}-erro` });
  const nome = field("nome");
  const empresa = field("empresa");
  const servico = field("servico");
  const mensagem = field("mensagem");
  const contador = `${id}-mensagem-contador`;
  const ajuda = `${id}-ajuda`;
  const titulo = `${id}-titulo`;

  return `<form class="u-cotacao" id="${id}" novalidate aria-labelledby="${titulo}" autocomplete="on">
  <h2 class="u-cotacao__titulo" id="${titulo}">${escapeHtml(title)}</h2>
  <div class="u-cotacao__grade">
    <div class="u-cotacao__campo">
      <label class="u-cotacao__rotulo" for="${nome.input}">Nome <span aria-hidden="true">*</span></label>
      <input class="u-cotacao__input" id="${nome.input}" name="nome" type="text" autocomplete="name" maxlength="${LIMITS.nome}" required aria-required="true" aria-describedby="${nome.erro}" data-campo="nome">
      <p class="u-cotacao__erro" id="${nome.erro}" hidden></p>
    </div>
    <div class="u-cotacao__campo">
      <label class="u-cotacao__rotulo" for="${empresa.input}">Empresa <span class="u-cotacao__opcional">(opcional)</span></label>
      <input class="u-cotacao__input" id="${empresa.input}" name="empresa" type="text" autocomplete="organization" maxlength="${LIMITS.empresa}" aria-describedby="${empresa.erro}" data-campo="empresa">
      <p class="u-cotacao__erro" id="${empresa.erro}" hidden></p>
    </div>
  </div>
  <div class="u-cotacao__campo">
    <label class="u-cotacao__rotulo" for="${servico.input}">Serviço <span aria-hidden="true">*</span></label>
    <select class="u-cotacao__input u-cotacao__select" id="${servico.input}" name="servico" required aria-required="true" aria-describedby="${servico.erro}" data-campo="servico">
      <option value="" disabled selected>Selecione</option>${optionsHtml}
    </select>
    <p class="u-cotacao__erro" id="${servico.erro}" hidden></p>
  </div>
  <div class="u-cotacao__campo">
    <label class="u-cotacao__rotulo" for="${mensagem.input}">Mensagem <span class="u-cotacao__opcional">(opcional)</span></label>
    <textarea class="u-cotacao__input u-cotacao__textarea" id="${mensagem.input}" name="mensagem" rows="4" maxlength="${LIMITS.mensagem}" aria-describedby="${contador} ${mensagem.erro}" data-campo="mensagem"></textarea>
    <p class="u-cotacao__contador" id="${contador}" aria-live="polite">0/${LIMITS.mensagem}</p>
    <p class="u-cotacao__erro" id="${mensagem.erro}" hidden></p>
  </div>
  <button class="u-cotacao__enviar" type="submit" aria-describedby="${ajuda}">
    <span>Enviar pelo WhatsApp</span>
    <span class="u-cotacao__enviar-icone" aria-hidden="true">${getIcon("arrow-right", 18)}</span>
  </button>
  <p class="u-cotacao__ajuda" id="${ajuda}">Ao enviar, o WhatsApp abre com sua mensagem pronta. Nenhum dado fica salvo no site.</p>
</form>`;
}

/* ── Sanitização de texto (nunca vai para o DOM como HTML) ── */
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/g;
const BIDI_AND_INVISIBLE = /[​-‏‪-‮⁠-⁩﻿]/g;

function cleanLine(value: string, max: number): string {
  return value
    .replace(/[\r\n\t]+/g, " ")
    .replace(CONTROL_CHARS, "")
    .replace(BIDI_AND_INVISIBLE, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max)
    .trim();
}

function cleanMultiline(value: string, max: number): string {
  return value
    .replace(/\r\n?/g, "\n")
    .replace(CONTROL_CHARS, "")
    .replace(BIDI_AND_INVISIBLE, "")
    .replace(/[^\S\n]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, max)
    .trim();
}

type FieldControl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

function setError(control: FieldControl, message: string): void {
  const erro = document.getElementById(`${control.id}-erro`);
  if (message) {
    control.setAttribute("aria-invalid", "true");
    if (erro) {
      erro.textContent = message;
      erro.hidden = false;
    }
  } else {
    control.removeAttribute("aria-invalid");
    if (erro) {
      erro.textContent = "";
      erro.hidden = true;
    }
  }
}

function openWhatsApp(text: string): void {
  const base = CONTACT_CONFIG.phoneHref;
  if (!/^https:\/\/wa\.me\/\d+$/.test(base)) return;
  const url = `${base}?text=${encodeURIComponent(text)}`;
  const popup = window.open(url, "_blank", "noopener,noreferrer");
  if (!popup) window.location.href = url;
}

function wireForm(form: HTMLFormElement): void {
  if (form.dataset.cotacaoPronto === "1") return;
  const nome = form.querySelector<HTMLInputElement>('[data-campo="nome"]');
  const empresa = form.querySelector<HTMLInputElement>('[data-campo="empresa"]');
  const servico = form.querySelector<HTMLSelectElement>('[data-campo="servico"]');
  const mensagem = form.querySelector<HTMLTextAreaElement>('[data-campo="mensagem"]');
  if (!nome || !servico) return;
  form.dataset.cotacaoPronto = "1";

  const contador = mensagem ? document.getElementById(`${mensagem.id}-contador`) : null;
  const max = mensagem?.maxLength && mensagem.maxLength > 0 ? mensagem.maxLength : LIMITS.mensagem;
  const updateCounter = () => {
    if (mensagem && contador) contador.textContent = `${mensagem.value.length}/${max}`;
  };

  [nome, empresa, servico, mensagem].forEach((control) => {
    if (!control) return;
    const clear = () => {
      if (control.getAttribute("aria-invalid") === "true") setError(control, "");
    };
    control.addEventListener("input", clear);
    control.addEventListener("change", clear);
  });
  mensagem?.addEventListener("input", updateCounter);
  form.addEventListener("reset", () => window.setTimeout(updateCounter, 0));
  updateCounter();

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nomeValor = cleanLine(nome.value, LIMITS.nome);
    const empresaValor = empresa ? cleanLine(empresa.value, LIMITS.empresa) : "";
    const opcao = servico.selectedIndex > 0 ? servico.options[servico.selectedIndex] : null;
    const servicoValor = opcao && !opcao.disabled ? cleanLine(opcao.value, 120) : "";
    const mensagemValor = mensagem ? cleanMultiline(mensagem.value, LIMITS.mensagem) : "";

    const invalid: FieldControl[] = [];
    if (nomeValor.length < 2) {
      setError(nome, "Informe seu nome (mínimo de 2 caracteres).");
      invalid.push(nome);
    } else setError(nome, "");
    if (!servicoValor) {
      setError(servico, "Selecione um serviço.");
      invalid.push(servico);
    } else setError(servico, "");

    if (invalid.length > 0) {
      invalid[0].focus();
      return;
    }

    const empresaTrecho = empresaValor ? ` (empresa ${empresaValor})` : "";
    const mensagemTrecho = mensagemValor ? `\n\n${mensagemValor}` : "";
    const text = `Olá, Ulysses! Meu nome é ${nomeValor}${empresaTrecho}. Tenho interesse em: ${servicoValor}.${mensagemTrecho}`.slice(
      0,
      LIMITS.total,
    );
    openWhatsApp(text);
  });
}

export function initQuoteForms(): void {
  safeInit("quote-form", () => {
    const forms = document.querySelectorAll<HTMLFormElement>("form.u-cotacao");
    if (forms.length === 0) return;
    forms.forEach(wireForm);
  });
}
