export function safeInit(name: string, initializer: () => void): void {
  try {
    initializer();
  } catch (error) {
    console.error(`[${name}] inicialização isolada`, error);
  }
}

export function escapeHtml(value: string): string {
  const entities: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
  return value.replace(/[&<>"']/g, (character) => entities[character]);
}
