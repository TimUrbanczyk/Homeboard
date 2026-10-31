import { Sparkles } from "lucide-react";
import { fetchBriefing, type Briefing } from "../api/briefing";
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
  const time = new Date(briefing.generatedAt).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });

  return (
    <>
      <div>
        <p className="briefing-eyebrow">
          {formatToday()} · {briefing.dayNote}
        </p>
        <h3 className="briefing-headline">{briefing.headline}</h3>
      </div>
      <p className="briefing-summary">{briefing.summary}</p>

      <div className="briefing-columns">
        <section>
          <h4>Kalender</h4>
          <ul className="briefing-plan">
            {briefing.calendar.map((p) => (
              <li key={p.id}>
                <time>{p.when}</time>
                <span>{p.text}</span>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h4>Nachrichten</h4>
          <ul className="briefing-news">
            {briefing.news.map((n) => (
              <li key={n.id}>
                <span>{n.title}</span>
                <span className="muted">
                  {n.source} · {n.age}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <p className="briefing-tip">{briefing.funFact}</p>
      <p className="briefing-stamp">KI · {time}</p>
    </>
  );
}
