export type Quelle = { name: string; url: string };

export type Meldung = {
  id: number;
  titel: string;
  zusammenfassung: string;
  kategorie: string;
  /** 1 (sehr wichtig) bis 3 (weniger wichtig) */
  wichtigkeit: number;
  quellen: Quelle[];
};

/** Quelle, die beim Erstellen des Briefings nicht erreichbar war. */
export type Fehler = { quelle: string; grund: string };

export type Briefing = {
  datum: string;
  /** Uhrzeit der Erstellung als "HH:MM". */
  erstelltUm: string;
  meldungen: Meldung[];
  fehler: Fehler[];
};

type MeldungDto = Omit<Meldung, "quellen"> & { quellen: Quelle[] | null };
type BriefingDto = {
  datum: string;
  erstellt_um: string;
  anzahl_meldungen: number;
  meldungen: MeldungDto[] | null;
  fehler: Fehler[] | null;
};

const toMeldung = (dto: MeldungDto): Meldung => ({ ...dto, quellen: dto.quellen ?? [] });

export async function fetchBriefing(signal?: AbortSignal): Promise<Briefing> {
  const res = await fetch("/briefing", { signal });
  if (!res.ok) throw new Error(`Briefing nicht verfügbar (${res.status})`);
  const dto: BriefingDto = await res.json();
  return {
    datum: dto.datum,
    erstelltUm: dto.erstellt_um,
    meldungen: (dto.meldungen ?? []).map(toMeldung).sort((a, b) => a.wichtigkeit - b.wichtigkeit),
    fehler: dto.fehler ?? [],
  };
}
