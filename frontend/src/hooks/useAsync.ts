import { useCallback, useEffect, useState } from "react";

export type AsyncState<T> =
  | { status: "loading" }
  | { status: "error"; error: string }
  | { status: "success"; data: T };

/**
 * Lädt Daten beim Mount und refresht optional in einem Intervall.
 * `reload` holt die Daten sofort neu, ohne währenddessen in den Ladezustand zu fallen.
 */
export function useAsync<T>(
  load: (signal: AbortSignal) => Promise<T>,
  refreshMs?: number,
): AsyncState<T> & { reload: () => void } {
  const [state, setState] = useState<AsyncState<T>>({ status: "loading" });
  const [nonce, setNonce] = useState(0);
  const reload = useCallback(() => setNonce((n) => n + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    const run = () =>
      load(controller.signal)
        .then((data) => setState({ status: "success", data }))
        .catch((e: Error) => {
          if (e.name !== "AbortError") setState({ status: "error", error: e.message });
        });

    run();
    const id = refreshMs ? setInterval(run, refreshMs) : undefined;
    return () => {
      controller.abort();
      if (id) clearInterval(id);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nonce]);

  return { ...state, reload };
}
