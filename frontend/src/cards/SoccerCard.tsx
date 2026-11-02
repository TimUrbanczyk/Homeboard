import { Trophy } from "lucide-react";
import { fetchOverview, type Match, type Overview, type Team } from "../api/soccer";
import Card from "../components/Card";
import { useAsync } from "../hooks/useAsync";

const TEAM_NAME = "VfL Bochum";
const TEAM_ID = 129;
// Kurz genug, damit ein Live-Stand halbwegs aktuell bleibt
const REFRESH_MS = 2 * 60 * 1000;
// So lange nach Anpfiff wird das Ergebnis noch groß angezeigt
const RESULT_VISIBLE_MS = 48 * 60 * 60 * 1000;

const loadOverview = (signal: AbortSignal) => fetchOverview(TEAM_NAME, signal);

type Mode = "live" | "result" | "upcoming";

const TITLES: Record<Mode, string> = {
  live: "Live",
  result: "Letztes Spiel",
  upcoming: "Nächstes Spiel",
};

function pickMode({ last, next }: Overview, now = Date.now()): Mode | null {
  if (next && next.kickoff.getTime() <= now) return "live";
  if (last && now - last.kickoff.getTime() < RESULT_VISIBLE_MS) return "result";
  if (next) return "upcoming";
  if (last) return "result";
  return null;
}

export default function SoccerCard() {
  const state = useAsync(loadOverview, REFRESH_MS);
  const mode = state.status === "success" ? pickMode(state.data) : null;

  return (
    <Card title={mode ? TITLES[mode] : "Fußball"} icon={Trophy} className="card-soccer">
      {state.status === "loading" && <p className="muted">Lade …</p>}
      {state.status === "error" && <p className="muted">{state.error}</p>}
      {state.status === "success" &&
        (mode ? <OverviewContent overview={state.data} mode={mode} /> : <p className="muted">Keine Spiele gefunden</p>)}
    </Card>
  );
}

function OverviewContent({ overview, mode }: { overview: Overview; mode: Mode }) {
  const { last, next } = overview;
  const main = mode === "result" ? last! : next!;
  const footer = mode === "upcoming" ? last : mode === "result" ? next : null;

  return (
    <>
      <div className="match">
        <TeamBadge team={main.home} />
        <div className="match-score">
          {mode === "upcoming" ? <Kickoff date={main.kickoff} /> : <ScoreView match={main} live={mode === "live"} />}
        </div>
        <TeamBadge team={main.away} />
      </div>
      <p className="muted match-meta">{footer ? <FooterLine match={footer} /> : main.league}</p>
    </>
  );
}

function ScoreView({ match, live }: { match: Match; live: boolean }) {
  return (
    <>
      {live && <span className="live-badge">LIVE</span>}
      <span className={`value ${live ? "" : outcome(match)}`.trim()}>{formatScore(match)}</span>
      {!live && match.halfTime && (
        <span className="muted">
          HZ {match.halfTime.home} : {match.halfTime.away}
        </span>
      )}
    </>
  );
}

function Kickoff({ date }: { date: Date }) {
  return (
    <>
      <span className="value">{formatTime(date)}</span>
      <span className="muted">
        {formatWeekday(date)} · {relativeDays(date)}
      </span>
    </>
  );
}

/** Kleine Zeile unten: das jeweils andere Spiel. */
function FooterLine({ match }: { match: Match }) {
  const opponent = match.home.id === TEAM_ID ? match.away : match.home;
  const where = match.home.id === TEAM_ID ? "vs" : "in";
  if (match.finished) {
    return (
      <>
        Zuletzt <span className={outcome(match)}>{formatScore(match)}</span> {where} {opponent.name}
      </>
    );
  }
  return (
    <>
      Nächstes: {formatWeekday(match.kickoff)} {formatTime(match.kickoff)} {where} {opponent.name}
    </>
  );
}

function TeamBadge({ team }: { team: Team }) {
  return (
    <div className="match-team">
      <img src={team.iconUrl} alt="" loading="lazy" />
      <span>{team.name}</span>
    </div>
  );
}

/** Aus Bochum-Sicht: gewonnen, verloren oder unentschieden. */
function outcome(match: Match): "good" | "bad" | "" {
  if (!match.score) return "";
  const { home, away } = match.score;
  if (home === away) return "";
  return home > away === (match.home.id === TEAM_ID) ? "good" : "bad";
}

const formatScore = (m: Match) => (m.score ? `${m.score.home} : ${m.score.away}` : "– : –");

const formatTime = (d: Date) => d.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });

const formatWeekday = (d: Date) =>
  d.toLocaleDateString("de-DE", { weekday: "short", day: "2-digit", month: "2-digit" });

const rtf = new Intl.RelativeTimeFormat("de-DE", { numeric: "auto" });

/** "heute", "morgen", "in 5 Tagen" – nach Kalendertagen, nicht nach 24-h-Blöcken. */
function relativeDays(d: Date) {
  const startOfDay = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const days = Math.round((startOfDay(d) - startOfDay(new Date())) / 86_400_000);
  return rtf.format(days, "day");
}
