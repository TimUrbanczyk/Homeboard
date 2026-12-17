import { ArrowLeft, Sparkles } from "lucide-react";
import type { Briefing, Meldung } from "../api/briefing";
import { useAutoClose } from "../hooks/useAutoClose";
import { formatToday } from "../utils/date";

const WICHTIGKEIT_LABEL: Record<number, string> = {
  1: "Wichtig",
  2: "Relevant",
  3: "Am Rande",
};

export default function BriefingDetail({
  briefing,
  onClose,
}: {
  briefing: Briefing;
  onClose: () => void;
}) {
  useAutoClose(onClose);

  const gruppen = groupByWichtigkeit(briefing.meldungen);

  return (
    <div className="detail-backdrop" onClick={onClose}>
      <div
        className="detail-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Tagesbriefing – Details"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="detail-header">
          <button type="button" className="detail-back" onClick={onClose}>
            <ArrowLeft size={16} strokeWidth={1.75} />
            Zurück
          </button>
          <div className="detail-title">
            <Sparkles size={16} strokeWidth={1.75} />
            <h2>Tagesbriefing</h2>
          </div>
          <p className="muted detail-stamp">
            {formatToday()} · {briefing.erstelltUm} Uhr
          </p>
        </header>

        <div className="detail-body">
          {gruppen.map(([wichtigkeit, meldungen]) => (
            <section key={wichtigkeit} className="detail-group">
              <h3>
                {WICHTIGKEIT_LABEL[wichtigkeit] ?? `Stufe ${wichtigkeit}`}
                <span className="muted"> · {meldungen.length}</span>
              </h3>
              <ul className="detail-list">
                {meldungen.map((m) => (
                  <li key={m.id}>
                    <p className="detail-kategorie">{m.kategorie}</p>
                    <h4>{m.titel}</h4>
                    <p className="detail-text">{m.zusammenfassung}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {briefing.fehler.length > 0 && (
            <p className="muted detail-fehler">
              Nicht erreichbar: {briefing.fehler.map((f) => f.quelle).join(", ")}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/** Meldungen nach Wichtigkeit gebündelt, aufsteigend sortiert. */
function groupByWichtigkeit(meldungen: Meldung[]): [number, Meldung[]][] {
  const gruppen = new Map<number, Meldung[]>();
  for (const m of meldungen) {
    const bucket = gruppen.get(m.wichtigkeit);
    if (bucket) bucket.push(m);
    else gruppen.set(m.wichtigkeit, [m]);
  }
  return [...gruppen.entries()].sort(([a], [b]) => a - b);
}
