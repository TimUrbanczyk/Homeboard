import { useState } from "react";
import { Sparkles } from "lucide-react";
import { fetchBriefing, type Briefing } from "../api/briefing";
import BriefingDetail from "../components/BriefingDetail";
import Card from "../components/Card";
import { useAsync } from "../hooks/useAsync";
import { formatToday } from "../utils/date";

/** Anzahl der Schlagzeilen, die neben der Topmeldung auf die Karte passen. */
const TEASER_COUNT = 6;

export default function BriefingCard() {
  const state = useAsync(fetchBriefing);
  const [detailOpen, setDetailOpen] = useState(false);

  const briefing = state.status === "success" ? state.data : undefined;
  const openable = Boolean(briefing?.meldungen.length);

  return (
    <>
      <Card
        title="Tagesbriefing"
        icon={Sparkles}
        span={2}
        className="card-briefing"
        onActivate={openable ? () => setDetailOpen(true) : undefined}
      >
        {state.status === "loading" && <p className="muted" role="status">Lade …</p>}
        {state.status === "error" && <p className="muted" role="alert">{state.error}</p>}
        {briefing && <BriefingSummary briefing={briefing} />}
      </Card>

      {detailOpen && briefing && (
        <BriefingDetail briefing={briefing} onClose={() => setDetailOpen(false)} />
      )}
    </>
  );
}

function BriefingSummary({ briefing }: { briefing: Briefing }) {
  const [top, ...weitere] = briefing.meldungen;

  if (!top) return <p className="muted">Heute noch keine Meldungen.</p>;

  return (
    <>
      <div className="briefing-top">
        <p className="briefing-eyebrow">
          {formatToday()} · {top.kategorie}
        </p>
        <h3 className="briefing-headline">{top.titel}</h3>
        <p className="briefing-summary">{top.zusammenfassung}</p>
      </div>

      {weitere.length > 0 && (
        <ul className="briefing-news">
          {weitere.slice(0, TEASER_COUNT).map((m) => (
            <li key={m.id}>
              <span className={`briefing-dot prio-${m.wichtigkeit}`} aria-hidden="true" />
              <span className="briefing-news-title">{m.titel}</span>
            </li>
          ))}
        </ul>
      )}

      <p className="briefing-stamp">
        {briefing.meldungen.length} Meldungen · {briefing.erstelltUm} Uhr · Tippen für Details
      </p>
    </>
  );
}
