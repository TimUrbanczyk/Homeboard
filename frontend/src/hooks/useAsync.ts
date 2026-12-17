import { useCallback, useEffect, useRef, useState } from "react";

export type AsyncState<T> =
  | { status: "loading" }
  | { status: "error"; error: string }
  | { status: "success"; data: T };

export type AsyncResult<T> = AsyncState<T> & {
  /** Holt die Daten sofort neu, ohne in den Ladezustand zu fallen. */
  reload: () => void;
  /** Zeitpunkt des letzten erfolgreichen Ladens. */
  updatedAt?: Date;
  /** Der letzte Refresh ist fehlgeschlagen, angezeigt werden ältere Daten. */
  stale: boolean;
};

/**
 * Lädt Daten beim Mount und refresht optional in einem Intervall.
 *
 * Schlägt ein Refresh fehl, bleiben die zuletzt geladenen Daten stehen und
 * werden nur als `stale` markiert – eine kurze Störung soll die Karte auf dem
 * Board nicht leeren. Erst wenn noch nie Daten da waren, wird ein Fehler
 * angezeigt.
 */
export function useAsync<T>(
  load: (signal: AbortSignal) => Promise<T>,
  refreshMs?: number,
): AsyncResult<T> {
  const [state, setState] = useState<AsyncState<T>>({ status: "loading" });
  const [updatedAt, setUpdatedAt] = useState<Date>();
  const [stale, setStale] = useState(false);
  const [nonce, setNonce] = useState(0);
  const reload = useCallback(() => setNonce((n) => n + 1), []);

  // Damit der Effekt nicht bei jedem Render neu startet, wenn `load` inline ist.
  const loadRef = useRef(load);
  loadRef.current = load;
  const hasData = useRef(false);

  const lastRun = useRef(0);

  useEffect(() => {
    const controller = new AbortController();
    const run = () => {
      lastRun.current = Date.now();
      return loadRef
        .current(controller.signal)
        .then((data) => {
          hasData.current = true;
          setState({ status: "success", data });
          setUpdatedAt(new Date());
          setStale(false);
        })
        .catch((e: Error) => {
          if (e.name === "AbortError") return;
          if (hasData.current) setStale(true);
          else setState({ status: "error", error: e.message });
        });
    };

    // Solange niemand auf das Board schaut, wird nicht gepollt – unsichtbare
    // Dauerabfragen wären gegenüber den Datenquellen unnötige Last.
    const tick = () => {
      if (!document.hidden) run();
    };
    const onVisibilityChange = () => {
      if (!document.hidden && refreshMs && Date.now() - lastRun.current >= refreshMs) run();
    };

    run();
    const id = refreshMs ? setInterval(tick, refreshMs) : undefined;
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      controller.abort();
      if (id) clearInterval(id);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [nonce, refreshMs]);

  return { ...state, reload, updatedAt, stale };
}
