/**
 * SafeWidget — isolamento defensivo para componentes independentes.
 *
 * Um widget com erro deve degradar localmente. O restante da página continua
 * funcional, enquanto o modo de desenvolvimento mantém diagnóstico no console.
 */
export type WidgetResult<T> = T | null;
export type WidgetFallback<T> = (error: unknown) => T | null;

function reportWidgetError(name: string, error: unknown): void {
  if (import.meta.env.DEV) {
    console.warn(`[SafeWidget:${name}] falha isolada`, error);
  }
}

export function safeWidget<T>(
  name: string,
  render: () => T,
  fallback: WidgetFallback<T> = () => null,
): WidgetResult<T> {
  try {
    return render();
  } catch (error) {
    reportWidgetError(name, error);
    try {
      return fallback(error);
    } catch (fallbackError) {
      reportWidgetError(`${name}:fallback`, fallbackError);
      return null;
    }
  }
}

export async function safeWidgetAsync<T>(
  name: string,
  render: () => Promise<T>,
  fallback: WidgetFallback<T> = () => null,
): Promise<WidgetResult<T>> {
  try {
    return await render();
  } catch (error) {
    reportWidgetError(name, error);
    try {
      return await fallback(error);
    } catch (fallbackError) {
      reportWidgetError(`${name}:fallback`, fallbackError);
      return null;
    }
  }
}

export function safeInit(name: string, initialize: () => void): void {
  safeWidget(name, initialize);
}

export function safeAction(name: string, action: () => void): void {
  safeWidget(name, action);
}
