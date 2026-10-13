# Componentes de UI/UX — rev11

Melhoria de UI/UX sobre a identidade visual do APT rev11 (ver `identidade-rev11.md`). O Elementor não foi alterado.

## Referências e o que foi aproveitado

| Referência | Padrão aproveitado |
| --- | --- |
| Shipex (template de logística) | Navegação em pílula de vidro, CTA com chip circular de seta, faixa de texto em movimento |
| Transocean | Pílulas de navegação, cards com seta, tipografia grande |
| TK Elevator | Faixa de números ("facts and figures"), marcador gráfico antes do título |
| Camorim | Números institucionais logo após o herói, cards de frota com seta |
| Thony Dedetizadora | Grade de setores com ícones, formulário de cotação na própria página |
| Ambipar (apoio marítimo) | Contato com formulário ao lado do conteúdo |
| Landing de iates / casas modulares | Chip de seta sobre a foto do card, cartões arredondados |

O pacote `ui-ux-pro-max` recomendou o padrão "Confiança e autoridade + conversão": herói, prova (números), visão das soluções e caminho claro até o contato. Também reforçou o checklist de acessibilidade: contraste AA, foco visível, alvos de 44 px, `prefers-reduced-motion` e nenhum emoji como ícone. A paleta e as fontes sugeridas pelo pacote foram descartadas, porque a identidade do PDF prevalece.

## Componentes (SafeWidget, um arquivo cada)

Cada componente importa o próprio CSS (`assets/css/components/*.css`). Se o componente não for usado, o CSS dele também não entra. Funções de renderização são puras e retornam `""` sem dados. As funções `init`/`mount` são no-op quando o elemento não existe e rodam dentro de `safeInit`.

| Componente | Arquivo | Uso |
| --- | --- | --- |
| Ícones SVG | `assets/js/utils/icons.ts` | `getIcon(nome, tamanho)`, com traço 1.8 e `currentColor`; ícone desconhecido retorna `""` |
| Faixa de fatos | `components/facts-strip.ts` + `data/facts.ts` | Herói da home (variante `glass`). Os números saem dos dados (frota, serviços), sem nada inventado |
| Grade de setores | `components/sectors-grid.ts` + `data/sectors.ts` | Os 5 setores do slide "Setores em que atuamos", na página de Operação |
| Faixa em movimento | `components/marquee-band.ts` | As soluções do slide "Como atuamos", na página de Operação. Tem botão de pausa (WCAG 2.2.2), pausa fora da tela e fica estática com movimento reduzido |
| Formulário de cotação | `components/quote-form.ts` | Entra pela seção `#cotacao` de `contact-panel.ts` em Operação, Turismo e Sobre. Abre o WhatsApp com a mensagem pronta e não guarda nenhum dado |
| Barra de ações mobile | `components/mobile-action-bar.ts` | Global (≤ 760 px), com WhatsApp e "Pedir cotação". Some quando `#cotacao` ou `#contato` está visível e quando o menu está aberto |
| Camada global de UI | `assets/css/brand-ui.css` | Header em pílula, botões com chip de seta, cards arredondados, marcador de título e revelação ao rolar |

## Segurança do formulário

- Nenhuma entrada do usuário passa por `innerHTML`. Mensagens e contador usam `textContent`.
- Remove caracteres de controle, de largura zero e de direção bidi; recolhe espaços e limita os tamanhos (80/80/600, total 1.200).
- Só abre o link se `CONTACT_CONFIG.phoneHref` corresponder a `^https://wa.me/<dígitos>$`.
- Abre com `noopener,noreferrer`. Se o pop-up for bloqueado, usa `location.href`.
- Sem `fetch`, armazenamento ou cookies.

Testado no navegador: envio vazio mostra os dois erros e foca "Nome"; envio válido gera a mensagem com o caractere bidi removido e as linhas em branco recolhidas.

## Revisão "visual mais maduro" (2026-10-02)

O cliente achou a primeira versão infantilizada: dois menus sobrepostos, círculos brancos vazios (a máscara com `mask-composite` falhou no Chrome), véu azul no herói e títulos grandes em itálico 800. Regras atuais:

- **Header:** camada única, sem pílula de vidro.
- **Botões:** raio de 6 px e seta em SVG inline com `getIcon("arrow-right", 16, "u-btn-icone")`. Não usar `mask` CSS para ícones (não renderizou no Chrome do Windows) nem círculo com seta.
- **Menu:** gaveta até 1180 px.
- **Títulos:** Archivo 600, sem itálico, 108%. Em fundo escuro, branco sólido, sem gradiente no texto.
- **Fotos:** véu navy neutro (`rgba(3,18,31,…)`), nunca azul royal.
- **Home:** somente as 3 colunas no herói.
- **Raios:** 10 px nos cards e 6 px nos controles.

## Regras novas

- **Botões não levam "→" no texto.** O chip de seta vem do CSS (`::after`), e uma seta no texto ficaria duplicada.
- **Novo CTA** usa `.atlas-segment-button` (sobre foto ou fundo escuro), `.atlas-segment-button--dark` (sólido branco) ou `.atlas-button` (sólido ciano).
- **Revelação ao rolar:** a classe `js-reveal` só entra no `<html>` depois que o IntersectionObserver é criado. Sem JS, todo o conteúdo fica visível.
- **Âncoras da home:** "Diferenciais" aponta para `/operacao/#diferenciais` e "Contato" para `#rodape` (o rodapé global ganhou `id="rodape"`). Antes as âncoras apontavam para seções que não existem na home.
- **Cotação no Turismo:** usa `quoteVariant: "tourism"`, com as opções tiradas do texto da página (passeio, grupo, evento).

## Verificação

- `pnpm run check`: typecheck, build, `validate:ulysses` PASS e `validate:seo` PASS.
- Capturas de página inteira em 1440 e 390 px de Home, Operação, Turismo, Sobre, Frota, embarcação e ULOG.
- `scrollWidth == clientWidth` em todas as 7 páginas nas duas larguras. A faixa em movimento passa da tela, mas é recortada pelo próprio contêiner.

## Componentes de mídia (2026-10-13)

| Componente | Arquivo | Uso |
|---|---|---|
| Imagem responsiva | `assets/js/components/responsive-image.ts` | `renderResponsiveImage(img, { sizes })`: `srcset` 800w + original, `width`/`height`, lazy por padrão |
| Etapas de processo | `assets/js/components/process-steps.ts` | `renderProcessSteps(etapas, rótulo)`: lista ordenada com foto, número, título e texto |
| Galeria filtrável | `assets/js/components/photo-gallery.ts` | `renderPhotoGallery({ id, label, items, categories })` + `initPhotoGallery()` |
| Mosaico em movimento | `assets/js/components/photo-marquee.ts` | `renderPhotoMarquee(faixas)` + `initPhotoMarquees()`: fundo de Hero com faixas de fotos, pausa e reduced-motion |
| Lightbox | `assets/js/components/lightbox.ts` | `initLightbox()`: abre links `a[data-lightbox="grupo"]` num `<dialog>` |

Todos validam a entrada pelo contrato (`assets/js/contracts/ulog.contract.ts`) e devolvem `""` sem dados válidos. CSS em `assets/css/galeria.css`, com cores por custom properties (`--etapas-*`, `--galeria-*`) para adaptar a fundos claros ou escuros. Filtros são abas retangulares com sublinhado, sem pílulas; botões do lightbox têm raio de 6 px.
