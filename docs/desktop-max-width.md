# Canvas desktop de 1440 px

Acima de `1440 px` de viewport, o `body` passa a ocupar um canvas centralizado de `1440 px`. O `html` recebe uma superfície externa neutra e o cabeçalho fixo é centralizado na mesma largura, evitando que a navegação se desalinhe do conteúdo.

As seções continuam com seus próprios fundos e imagens dentro do canvas. A regra só começa em `1441 px`; por isso, laptops, tablets e celulares seguem fluidos, sem barra de rolagem horizontal ou redução artificial de largura.

## Verificação

Em viewport de `1600 px`, o corpo, a Hero de Operação e o cabeçalho fixo mediram `1440 px` e ficaram centralizados, sem overflow horizontal. Em `390 px`, corpo e cabeçalho mediram `390 px`, também sem overflow horizontal.
