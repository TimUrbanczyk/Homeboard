import { Sparkles } from "lucide-react";
import { fetchBriefing, type Briefing, type Meldung } from "../api/briefing";
import Card from "../components/Card";
import { useAsync } from "../hooks/useAsync";
import { formatToday } from "../utils/date";

export default function BriefingCard() {
  const state = useAsync(fetchBriefing);

  return (
    <Card title="Tagesbriefing" icon={Sparkles} span={2} className="card-briefing">
      {state.status === "loading" && <p className="muted" role="status">Lade …</p>}
      {state.status === "error" && <p className="muted" role="alert">{state.error}</p>}
      {state.status === "success" && <BriefingContent briefing={state.data} />}
    </Card>
  );
}

function BriefingContent({ briefing }: { briefing: Briefing }) {
  const [top, ...weitere] = briefing.meldungen;

  if (!top) return <p className="muted">Heute noch keine Meldungen.</p>;

  return (
    <>
      <div>
        <p className="briefing-eyebrow">
          {formatToday()} · {top.kategorie}
        </p>
        <h3 className="briefing-headline">{top.titel}</h3>
      </div>
      <p className="briefing-summary">{top.zusammenfassung}</p>
      <Quellen meldung={top} />

      {weitere.length > 0 && (
        <section className="briefing-more">
          <h4>Weitere Meldungen</h4>
          <ul className="briefing-news">
            {weitere.map((m) => (
              <li key={m.id}>
                <span>{m.titel}</span>
                <Quellen meldung={m} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {briefing.fehler.length > 0 && (
        <p className="briefing-tip muted">
          Nicht erreichbar: {briefing.fehler.map((f) => f.quelle).join(", ")}
        </p>
      )}
      <p className="briefing-stamp">KI · {briefing.erstelltUm}</p>
    </>
  );
}

function Quellen({ meldung }: { meldung: Meldung }) {
  return (
    <span className="muted briefing-quellen">
      {meldung.kategorie}
      {meldung.quellen.map((q) => (
        <a key={q.url} href={q.url} target="_blank" rel="noreferrer">
          {q.name}
        </a>
      ))}
    </span>
  );
}
