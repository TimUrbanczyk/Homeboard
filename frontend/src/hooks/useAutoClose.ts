import { useEffect, useRef } from "react";

/** Nach dieser Zeit ohne Bedienung geht das Board zurück zur Übersicht. */
export const AUTO_CLOSE_MS = 5 * 60 * 1000;

/**
 * Schließt eine Detailansicht per Escape und nach einer Phase ohne Bedienung –
 * damit das Wandboard nicht dauerhaft in einem Overlay stehen bleibt.
 */
export function useAutoClose(onClose: () => void, delayMs = AUTO_CLOSE_MS) {
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    let timer = window.setTimeout(() => closeRef.current(), delayMs);
    const resetTimer = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => closeRef.current(), delayMs);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
      else resetTimer();
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", resetTimer);
    document.addEventListener("wheel", resetTimer, { passive: true });
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", resetTimer);
      document.removeEventListener("wheel", resetTimer);
    };
  }, [delayMs]);
}
