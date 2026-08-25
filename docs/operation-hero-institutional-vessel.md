# Hero de Operação — embarcação institucional

A Hero de `/operacao/` passa a utilizar `operacao-institucional.webp`, uma cópia WebP da fotografia pública empregada como fundo na página de Operação Marítima do site institucional anterior. O arquivo anterior `operacao-plataforma.webp` foi mantido intacto para preservar o histórico de ativos e permitir reversão não destrutiva.

A implementação se limita ao `src` da imagem prioritária no renderizador reutilizável de páginas de segmento. A camada de contraste existente permanece sem alterações, mantendo o texto, os controles e a leitura visual consistentes em desktop e mobile.

## Verificação prevista

As verificações confirmaram que o novo ativo existe, que a página de Operação o referencia e que o build e as rotas MPA continuam válidos. Na prévia desktop, a foto ocupa integralmente a Hero e o véu existente mantém o conteúdo legível. Em `390 × 844 px`, a Hero ocupou `390 × 643 px`, a imagem carregou corretamente e não houve overflow horizontal.
