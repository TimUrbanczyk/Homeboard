import { CircleAlert, CircleCheck, TrainFront } from "lucide-react";
import { fetchDepartures, type Departure } from "../api/stops";
import Card from "../components/Card";
import { useAsync } from "../hooks/useAsync";
import { useNow } from "../hooks/useNow";

/**
 * Wie oft die Echtzeitdaten vom VRR geholt werden. Die Nutzungsvereinbarung
 * erlaubt nur Live-Einzelabfragen, keine Serienabfragen – eine Abfrage pro
 * Minute, und nur bei sichtbarem Board, bleibt im Rahmen.
 */
const REFRESH_MS = 60 * 1000;
/** Wie oft die Countdowns zwischen zwei Abfragen neu gerechnet werden. */
const TICK_MS = 10 * 1000;
/** So lange bleibt eine Abfahrt nach ihrer Zeit noch stehen. */
const KEEP_AFTER_MS = 60 * 1000;

const formatTime = (date: Date) =>
  date.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });

const minutesUntil = (target: Date, now: Date) =>
  Math.round((target.getTime() - now.getTime()) / 60000);

export default function TrainCard() {
  const state = useAsync(fetchDepartures, REFRESH_MS);
  const now = useNow(TICK_MS);

  return (
    <Card title="Abfahrten" icon={TrainFront} className="card-departures">
      {state.status === "loading" && <p className="muted">Lade …</p>}
      {state.status === "error" && <p className="muted">{state.error}</p>}
      {state.status === "success" && (
        <>
          <DepartureList departures={state.data} now={now} />
          <p className="departure-stamp muted">
            {state.stale
              ? `Keine Verbindung · Stand ${state.updatedAt ? formatTime(state.updatedAt) : "–"} Uhr`
              : "Live"}
            {" · "}
            {/* Quellenangabe nach § 4.3 der Nutzungsvereinbarung. */}
            <a href="https://www.vrr.de" target="_blank" rel="noreferrer">VRR</a>, alle Angaben ohne
            Gewähr
          </p>
        </>
      )}
    </Card>
  );
}

function DepartureList({ departures, now }: { departures: Departure[]; now: Date }) {
  const upcoming = departures
    .filter((d) => d.estimatedTime.getTime() > now.getTime() - KEEP_AFTER_MS)
    .sort((a, b) => a.estimatedTime.getTime() - b.estimatedTime.getTime());

  if (upcoming.length === 0) return <p className="muted">Keine Abfahrten</p>;

  return (
    <ul className="list">
      {upcoming.map((d, i) => {
        const minutes = minutesUntil(d.estimatedTime, now);
        const delay = minutesUntil(d.estimatedTime, d.plannedTime);
        return (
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
              <span className="departure-countdown">
                {minutes <= 0 ? "jetzt" : `${minutes} min`}
              </span>
              <span className="muted">
                {formatTime(d.plannedTime)}
                {d.delayed && <span className="bad"> +{delay}</span>}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
