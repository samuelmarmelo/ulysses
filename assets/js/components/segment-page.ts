/**
 * Arquivo preservado para histórico da tentativa de segmentação Operação/Turismo.
 * A versão restaurada não registra essas rotas; este fallback mantém o módulo
 * isolado e compatível com a compilação sem reintroduzir a arquitetura revertida.
 */
export function renderSegmentPage(_segment: "operation" | "tourism"): string {
  return `<main class="atlas-not-found"><a href="/">Voltar à página inicial</a><h1>Página não disponível.</h1></main>`;
}
