# Canvas full-width em widescreen

Em viewports acima de 1440 px, a página deixa de ser limitada por um `body` centralizado. Fundos, Hero e superfícies agora preenchem 100% da largura disponível.

Os elementos de leitura permanecem alinhados por containers internos de no máximo 1440 px. O cabeçalho aplica espaçamento lateral calculado para manter marca, navegação e ação institucional dentro desse limite; as seções internas utilizam o mesmo cálculo de padding sem restringir seus fundos.

## Verificação

Em uma viewport de 2048 px, a Hero e o `body` ocuparam toda a largura útil de 2033 px (descontada a barra de rolagem), sem overflow ou faixas laterais. O conteúdo da Hero permaneceu em 1440 px e o cabeçalho computou 304 px de padding lateral, preservando seu alinhamento interno em 1440 px.
