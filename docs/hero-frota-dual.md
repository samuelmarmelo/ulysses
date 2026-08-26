# Hero com frota Ulysses

A Hero usa a fotografia WebP fornecida pelo cliente em `/img/ulysses/atlas/hero-fleet.webp`. O ativo foi redimensionado sem recorte de **2048 × 877 px** para **1920 × 822 px** e recomprimido em WebP de alta qualidade, resultando em **154.188 bytes**. A composição preserva uma única cena de fundo da frota navegando na Baía de Guanabara e apresenta duas decisões comerciais independentes: **Operação Marítima** à esquerda e **Turismo** à direita.

O gradiente escuro assegura contraste sobre o horizonte e a água. Os dois links continuam apontando para as respectivas rotas de categoria, e o comportamento mobile empilha as decisões sem alterar a fotografia de fundo.

## Validação

Em desktop, a fotografia atualizada preserva o horizonte, a frota e o contraste das duas decisões comerciais. Em 390 px, a Hero usa o mesmo ativo com `object-fit: cover`, ocupa 390 × 844 px e não apresenta overflow horizontal.
