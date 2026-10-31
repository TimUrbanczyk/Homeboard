import { CircleAlert, CircleCheck, TrainFront } from "lucide-react";
import { fetchDepartures, type Departure } from "../api/stops";
import Card from "../components/Card";
import { useAsync } from "../hooks/useAsync";

const REFRESH_MS = 15 * 60 * 1000;

const formatTime = (date: Date) =>
  date.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });

export default function TrainCard() {
  const state = useAsync(fetchDepartures, REFRESH_MS);

  return (
    <Card title="Abfahrten" icon={TrainFront} className="card-departures">
      {state.status === "loading" && <p className="muted">Lade …</p>}
      {state.status === "error" && <p className="muted">{state.error}</p>}
      {state.status === "success" && <DepartureList departures={state.data} />}
    </Card>
  );
}

function DepartureList({ departures }: { departures: Departure[] }) {
  if (departures.length === 0) return <p className="muted">Keine Abfahrten</p>;

  return (
    <ul className="list">
      {departures.map((d, i) => (
        <li key={`${d.plannedTime.getTime()}-${d.destination}-${i}`}>
          {d.delayed ? (
            <CircleAlert size={18} className="departure-status bad" aria-label="Verspätet" />
          ) : (
            <CircleCheck size={18} className="departure-status good" aria-label="Pünktlich" />
          )}
          <div className="departure-content">
            <h3>{d.destination}</h3>
            <span className="muted">{d.stop}</span>
          </div>
          <div className="departure-time">
            <span>{formatTime(d.plannedTime)}</span>
            {d.delayed && <span className="bad">{formatTime(d.estimatedTime)}</span>}
          </div>
        </li>
      ))}
    </ul>
  );
}
