# Layout do mapa no rodapé

O rodapé usa uma grade de duas colunas no desktop. A grade agora usa `minmax(0, ...)` nas duas colunas e os blocos de conteúdo/mapa aceitam `min-width: 0`, permitindo que a coluna textual encolha sem invadir a coluna do mapa ou do `iframe`.

O título do endereço não força mais uma única linha: o espaço em branco é normal e `overflow-wrap: anywhere` oferece uma quebra segura quando a largura disponível é menor. Os links institucionais também podem quebrar palavras longas. A regra permanece isolada nos seletores `.atlas-site-footer*`; em telas de até 760 px a grade continua empilhada, preservando o comportamento mobile existente.

A correção não oculta texto, não altera a tipografia global de `h2`, o conteúdo factual do endereço ou a acessibilidade do mapa. O `iframe` mantém largura fluida, altura mínima e o título acessível já fornecido pelo componente.
