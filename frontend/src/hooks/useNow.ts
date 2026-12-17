import { useEffect, useState } from "react";

/**
 * Tickende Uhr für Live-Anzeigen wie "in 3 min".
 * Rendert die Komponente im angegebenen Intervall neu.
 */
export function useNow(intervalMs = 1000): Date {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return now;
}
