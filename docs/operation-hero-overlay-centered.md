# Hero de Operação: sobreposição e composição centralizada

A Hero de Operação preserva a fotografia institucional e passa a usar um véu contínuo, aplicado por toda a superfície da imagem. O contraste é uniforme entre a área esquerda, o centro e a borda direita da cena.

Em desktop, a composição de navegação de retorno, título, texto de apoio e ação é centralizada em um container de até 1200 px. O título remove o limite de caracteres que provocava quebras artificiais e permanece em uma linha enquanto houver largura suficiente. Em telas abaixo de 900 px, a quebra volta a ser natural e equilibrada para preservar legibilidade.

## Verificação

Em desktop, a medição confirmou que o véu possui a mesma largura e altura da Hero, o conteúdo e o título estão geometricamente centralizados e o título ocupa uma única linha com `white-space: nowrap`.

Em `390 px`, o véu continuou cobrindo toda a Hero, a composição permaneceu centralizada, o título voltou a quebrar naturalmente em três linhas e a largura do documento permaneceu igual à viewport, sem overflow horizontal.
