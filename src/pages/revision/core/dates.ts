/** Local day of a date: "2026-12-05". */
export function dayKey(date = new Date()): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

const toUtc = (key: string) => {
  const [year, month, date] = key.split("-").map(Number);
  return Date.UTC(year, month - 1, date);
};

/** Whole days from `from` to `to` (both "YYYY-MM-DD"). */
export const daysBetween = (from: string, to: string) =>
  Math.round((toUtc(to) - toUtc(from)) / 86_400_000);

/** Day key `offset` days after `key`. */
export function shiftDay(key: string, offset: number): string {
  const date = new Date(toUtc(key) + offset * 86_400_000);
  return date.toISOString().slice(0, 10);
}
