---
name: Ulysses Apoio Marítimo
description: Inteligência operacional marítima com a linguagem visual do APT rev11 (navy original, seções escuras sólidas e títulos expandidos).
colors:
  brand-950: "#061d34"
  brand-900: "#001e3b"
  brand-800: "#0d5790"
  brand-ink: "#0a2945"
  brand-600: "#0a6d8d"
  ocean-600: "#008cc0"
  ocean-500: "#00add7"
  aqua-300: "#8accde"
  mist: "#f3f6fc"
  white: "#ffffff"
  ink: "#08243d"
  muted: "#4a5163"
typography:
  display:
    fontFamily: "Archivo Variable, Montserrat, sans-serif"
    fontStyle: "normal"
    fontStretch: "108%"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.022em"
  body:
    fontFamily: "Montserrat, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
rounded:
  control: "999px"
  vessel: "14rem"
spacing:
  xs: "0.5rem"
  sm: "1rem"
  md: "2rem"
  lg: "4rem"
  xl: "6rem"
components:
  button-primary:
    backgroundColor: "{colors.brand-800}"
    textColor: "{colors.white}"
    rounded: "{rounded.control}"
    padding: "0.75rem 1.4rem"
  button-light:
    backgroundColor: "{colors.white}"
    textColor: "{colors.brand-950}"
    rounded: "{rounded.control}"
    padding: "0.75rem 1.4rem"
---

## Overview

**Creative North Star: "Baía em movimento"**

A identidade usa o contraste entre campos azul-marinho e fotografias reais da operação. Diagonais, ondas e grandes recortes curvos traduzem a linguagem náutica do PDF sem transformar a interface em um catálogo genérico.

**Key Characteristics:**

- Fotografia operacional em escala.
- Azul-marinho como campo de autoridade e ciano como sinal.
- Tipografia Montserrat, conforme o material fornecido.
- Alternância entre blocos densos e passagens visuais amplas.

## Colors

**The Solid Navy Rule (2026-10-06).** Seções escuras usam navy sólido `#061d34` (`--brand-950`). O gradiente oceano da rev11 (ciano `#00add7` para índigo) fica desligado; a variável `--ocean-gradient` permanece em `brand-rev11.css` para reativação. Branco e azul-neblina `#f3f6fc` preservam a leitura nas seções técnicas.

**The Royal Title Rule (rev11).** Em fundo claro, títulos usam azul royal `#0d5790`; em fundo escuro, branco sólido. Fotos usam véu navy neutro, nunca azul.

**The Signal Blue Rule.** Ciano aparece em palavras decisivas, estados de foco e pequenos marcadores, nunca como preenchimento indiscriminado.

## Typography

Títulos h1 e h2 usam Archivo Variable 600, sem itálico, com `font-stretch: 108%`. A versão itálica 800 a 125% do APT rev11 foi recusada pelo cliente como infantilizada. Corpo, h3, botões e especificações seguem em Montserrat, com altura de linha 1.5. Detalhes em `docs/identidade-rev11.md`.

**The Supplied Scale Rule.** No mobile, H1 usa 6vw, H2 5vw, H3 4,5vw e texto 4vw, conforme o padrão fornecido.

## Layout

Seções de tela cheia alternam conteúdo e fotografia. Em telas grandes, o grid divide imagem e informação; abaixo de 900px, a ordem se torna fotografia seguida de conteúdo, sem rolagem horizontal. No mobile, uma barra fixa oferece ligação e WhatsApp sem ocultar o conteúdo.

**The Nineteen Sections Rule.** Cada página do PDF corresponde a uma seção identificável e navegável.

## Elevation & Depth

Fotografias de embarcações usam moldura aqua de 3 px, raio 22 px e brilho ciano (`0 18px 48px rgba(0, 173, 215, .28)`), como nos slides de frota. A profundidade principal vem da sobreposição entre campos e imagens.

## Shapes

Curvas brancas recortam a base dos heróis (slides 1 e 12). Diagonais conectam campos de cor e fotografia. Ondas aparecem nas transições de frota e estrutura. Recortes de embarcações usam curvas amplas; controles pequenos usam formato pill.

## Components

**Navigation.** Barra fixa transparente no hero e azul-marinho após rolagem; menu mobile abre em painel vertical e fecha por Escape.

**Vessel Section.** Título, tipo, descrição opcional e lista semântica de especificações dividem espaço com a fotografia limpa da embarcação, recortada dentro da moldura original do PDF.

**Contact Close.** O encerramento combina contatos clicáveis, CTA do WhatsApp, imagem operacional e links jurídicos.

**Facts Strip, Sectors Grid, Marquee Band, Quote Form, Mobile Action Bar (rev11).** Componentes SafeWidget documentados em `docs/uiux-componentes.md`. CTAs têm raio de 6 px e seta discreta via CSS, sem "→" no texto e sem círculos.

## Do's and Don'ts

### Do:

- **Do** usar apenas fatos, contatos e especificações confirmados no PDF.
- **Do** preservar os contrastes azul-marinho, branco e ciano.
- **Do** manter imagens reais da operação como material principal.

### Don't:

- **Don't** inventar certificações, clientes, números ou promessas comerciais.
- **Don't** substituir Montserrat no corpo nem usar a fonte display fora de h1/h2.
- **Don't** transformar as especificações em cartões decorativos repetitivos.
