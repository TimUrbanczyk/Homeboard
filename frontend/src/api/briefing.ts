export type CalendarItem = { id: string; when: string; text: string };
export type NewsItem = { id: string; title: string; source: string; age: string };

export type Briefing = {
  generatedAt: string;
  dayNote: string;
  headline: string;
  summary: string;
  calendar: CalendarItem[];
  news: NewsItem[];
  funFact: string;
};

/**
 * Platzhalter – wird später durch einen Backend-Aufruf (KI-Briefing) ersetzt.
 * Bewusst KEINE Inhalte, die schon eigene Karten haben (Wetter, Bahn, Aufgaben).
 */
export async function fetchBriefing(): Promise<Briefing> {
  return {
    generatedAt: new Date().toISOString(),
    dayNote: "Halloween",
    headline: "Morgen ist Allerheiligen – Feiertag in NRW.",
    summary: "Läden, Banken und Ämter bleiben geschlossen. Wer noch etwas braucht, besorgt es heute.",
    calendar: [
      { id: "c1", when: "Heute", text: "Halloween" },
      { id: "c2", when: "Morgen", text: "Allerheiligen (Feiertag)" },
      { id: "c3", when: "Mo", text: "Allerseelen" },
    ],
    news: [
      { id: "n1", title: "Bundestag beschließt Klimapaket", source: "Tagesschau", age: "2 h" },
      { id: "n2", title: "A40 bei Bochum am Wochenende gesperrt", source: "WAZ", age: "4 h" },
      { id: "n3", title: "VfL Bochum gewinnt Heimspiel mit 2:1", source: "kicker", age: "6 h" },
    ],
    funFact: "Wusstest du? Der Kürbis ist botanisch eine Beere.",
  };
}
