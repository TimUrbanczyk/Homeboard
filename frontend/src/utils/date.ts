export const greeting = (date = new Date()) => {
  const h = date.getHours();
  return h < 11 ? "Guten Morgen" : h < 18 ? "Guten Tag" : "Guten Abend";
};

export const formatToday = (date = new Date()) =>
  date.toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" });
