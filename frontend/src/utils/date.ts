export const greeting = (date = new Date()) => {
  const h = date.getHours();
  return h < 11 ? "Guten Morgen" : h < 18 ? "Guten Tag" : "Guten Abend";
};

export const formatToday = (date = new Date()) =>
  date.toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" });

/** Lokales Datum als ISO-Tag (yyyy-MM-dd) – ohne UTC-Verschiebung wie bei toISOString(). */
export const toIsoDate = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;

export const todayIso = () => toIsoDate(new Date());

export const isoDatePlusDays = (days: number, from = new Date()) => {
  const date = new Date(from);
  date.setDate(date.getDate() + days);
  return toIsoDate(date);
};

/** Kurzform für Listen: "Heute", "Morgen", sonst "Mo, 22. Dez." */
export const formatDueDate = (iso: string) => {
  if (iso === todayIso()) return "Heute";
  if (iso === isoDatePlusDays(1)) return "Morgen";
  if (iso === isoDatePlusDays(-1)) return "Gestern";
  return new Date(`${iso}T00:00:00`).toLocaleDateString("de-DE", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
};
