---
name: Ulysses Apoio Marítimo
description: Inteligência operacional marítima com a linguagem visual do material institucional aprovado.
colors:
  navy-deep: "#00172e"
  navy-primary: "#001e3b"
  navy-raised: "#052b4d"
  ocean-blue: "#007bbd"
  signal-blue: "#0097d5"
  cyan-accent: "#00b8de"
  mist: "#e8f7fc"
  white: "#ffffff"
  ink: "#08243d"
  muted: "#446176"
  pdf-gray: "#3d3d3d"
  panel-blue: "#063b7b"
typography:
  display:
    fontFamily: "Montserrat, sans-serif"
    fontSize: "clamp(2.65rem, 5.2vw, 5.8rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Montserrat, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
rounded:
  control: "999px"
  panel: "1.5rem"
  vessel: "14rem"
spacing:
  xs: "0.5rem"
  sm: "1rem"
  md: "2rem"
  lg: "4rem"
  xl: "6rem"
components:
  button-primary:
    backgroundColor: "{colors.navy-primary}"
    textColor: "{colors.white}"
    rounded: "{rounded.control}"
    padding: "0.75rem 1.4rem"
  button-light:
    backgroundColor: "{colors.white}"
    textColor: "{colors.navy-deep}"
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

**The Deep Water Rule.** O azul-marinho sustenta navegação, hero e contato; branco e azul-neblina preservam leitura nas seções técnicas.

**The Signal Blue Rule.** Ciano aparece em palavras decisivas, estados de foco e pequenos marcadores, nunca como preenchimento indiscriminado.

## Typography

Montserrat é a única família tipográfica. Títulos combinam peso regular e extrabold para reproduzir a ênfase do PDF; corpo e especificações mantêm altura de linha 1.5.

**The Supplied Scale Rule.** No mobile, H1 usa 6vw, H2 5vw, H3 4,5vw e texto 4vw, conforme o padrão fornecido.

## Layout

Seções de tela cheia alternam conteúdo e fotografia. Em telas grandes, o grid divide imagem e informação; abaixo de 900px, a ordem se torna fotografia seguida de conteúdo, sem rolagem horizontal. No mobile, uma barra fixa oferece ligação e WhatsApp sem ocultar o conteúdo.

**The Approved Opening Rule.** No desktop, as quatro primeiras seções preservam integralmente a composição 16:9 das páginas 1–4 do PDF aprovado. No mobile, o mesmo conteúdo é recomposto com texto HTML legível, recortes fotográficos direcionados e alvos de toque adequados; nunca é apenas uma miniatura do slide.

**The Nineteen Sections Rule.** Cada página do PDF corresponde a uma seção identificável e navegável.

## Elevation & Depth

Sombras são reservadas às fotografias de embarcações e usam deslocamento vertical difuso (`0 24px 64px rgba(0, 23, 46, 0.18)`). A profundidade principal vem da sobreposição entre campos e imagens.

## Shapes

Diagonais conectam campos de cor e fotografia. Ondas aparecem nas transições de frota e estrutura. Recortes de embarcações usam curvas amplas; controles pequenos usam formato pill.

## Components

**Navigation.** Barra fixa transparente no hero e azul-marinho após rolagem; menu mobile abre em painel vertical e fecha por Escape.

**Vessel Section.** Título, tipo, descrição opcional e lista semântica de especificações dividem espaço com a fotografia limpa da embarcação, recortada dentro da moldura original do PDF.

**Contact Close.** O encerramento combina contatos clicáveis, CTA do WhatsApp, imagem operacional e links jurídicos.

## Do's and Don'ts

### Do:

- **Do** usar apenas fatos, contatos e especificações confirmados no PDF.
- **Do** preservar os contrastes azul-marinho, branco e ciano.
- **Do** manter imagens reais da operação como material principal.

### Don't:

- **Don't** inventar certificações, clientes, números ou promessas comerciais.
- **Don't** substituir Montserrat por fontes genéricas.
- **Don't** transformar as especificações em cartões decorativos repetitivos.
