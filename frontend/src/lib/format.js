export const formatNumber = (n) => new Intl.NumberFormat("ru-RU").format(Math.round(n));

export const formatDate = (iso) =>
  new Date(iso + "T00:00:00").toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" });
