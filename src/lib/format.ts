export const TODAY_LABEL = "Kamis, 10 Desember 2026";
export const TODAY_SHORT = "10 Des 2026";
export const WEEK_LABEL = "minggu 50";

const NBSP = "\u00a0";

export function formatCount(n: number): string {
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function formatRating(n: number): string {
  return n.toFixed(1).replace(".", ",");
}

export function plural(n: number, word: string): string {
  return `${formatCount(n)}${NBSP}${word}`;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

export function formatDay(iso: string): string {
  const d = new Date(new Date(iso).getTime() + 7 * 3600 * 1000);
  return `${d.getUTCDate()}${NBSP}${MONTHS[d.getUTCMonth()]}`;
}
