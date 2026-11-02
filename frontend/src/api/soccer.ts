export type Team = {
  id: number;
  name: string;
  iconUrl: string;
};

export type Score = { home: number; away: number };

export type Match = {
  kickoff: Date;
  league: string;
  home: Team;
  away: Team;
  finished: boolean;
  /** Endstand, bei laufenden Spielen der aktuelle Stand, sonst null. */
  score: Score | null;
  halfTime: Score | null;
};

export type Overview = { last: Match | null; next: Match | null };

type TeamDto = { teamId: number; teamName: string; shortName: string; teamIconUrl: string };
type ResultDto = { pointsTeam1: number; pointsTeam2: number; resultTypeID: number };
type GoalDto = { scoreTeam1: number; scoreTeam2: number };
type MatchDto = {
  matchDateTimeUTC: string;
  leagueName: string;
  team1: TeamDto;
  team2: TeamDto;
  matchIsFinished: boolean;
  matchResults: ResultDto[] | null;
  goals: GoalDto[] | null;
};
type OverviewDto = { last: MatchDto | null; next: MatchDto | null };

const RESULT_HALFTIME = 1;
const RESULT_FINAL = 2;

const toTeam = (t: TeamDto): Team => ({
  id: t.teamId,
  name: t.shortName || t.teamName,
  iconUrl: t.teamIconUrl,
});

const resultOf = (results: ResultDto[], typeId: number): Score | null => {
  const r = results.find((x) => x.resultTypeID === typeId);
  return r ? { home: r.pointsTeam1, away: r.pointsTeam2 } : null;
};

function toMatch(dto: MatchDto): Match {
  const kickoff = new Date(dto.matchDateTimeUTC);
  const results = dto.matchResults ?? [];
  const goals = dto.goals ?? [];
  const lastGoal = goals[goals.length - 1];

  let score = resultOf(results, RESULT_FINAL);
  if (!score && lastGoal) score = { home: lastGoal.scoreTeam1, away: lastGoal.scoreTeam2 };
  if (!score && kickoff.getTime() <= Date.now()) score = { home: 0, away: 0 };

  return {
    kickoff,
    league: dto.leagueName,
    home: toTeam(dto.team1),
    away: toTeam(dto.team2),
    finished: dto.matchIsFinished,
    score,
    halfTime: resultOf(results, RESULT_HALFTIME),
  };
}

export async function fetchOverview(team: string, signal?: AbortSignal): Promise<Overview> {
  const res = await fetch(`/soccermatch/${encodeURIComponent(team)}/overview`, { signal });
  if (!res.ok) throw new Error(`Spiele nicht verfügbar (${res.status})`);
  const dto: OverviewDto = await res.json();
  return {
    last: dto.last ? toMatch(dto.last) : null,
    next: dto.next ? toMatch(dto.next) : null,
  };
}
