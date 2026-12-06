import { MAX_FREEZES, type Save } from "./schema";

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

export const xpOn = (save: Save, day: string) => save.xp.byDay[day] ?? 0;

/**
 * Adds XP earned on `day` and moves the streak forward the first time the
 * daily goal is reached that day. Days missed in between use up freezes;
 * with not enough freezes the streak starts again at 1.
 * A freeze is earned every 7 days of streak, MAX_FREEZES at most.
 */
export function addXp(save: Save, amount: number, day: string): Save {
  if (amount <= 0) return save;
  const today = xpOn(save, day) + amount;
  const next: Save = {
    ...save,
    xp: {
      total: save.xp.total + amount,
      byDay: { ...save.xp.byDay, [day]: today },
    },
  };
  const { streak } = save;
  if (today < save.settings.dailyGoal || streak.lastGoalDay === day)
    return next;

  let current = 1;
  let freezes = streak.freezes;
  if (streak.lastGoalDay) {
    const missed = daysBetween(streak.lastGoalDay, day) - 1;
    if (missed < 0) return next; // Clock moved backwards: change nothing.
    if (missed <= freezes) {
      current = streak.current + 1;
      freezes -= missed;
    }
  }
  if (current % 7 === 0) freezes = Math.min(MAX_FREEZES, freezes + 1);
  next.streak = {
    current,
    longest: Math.max(streak.longest, current),
    lastGoalDay: day,
    freezes,
  };
  return next;
}

/**
 * Streak as shown on `day`: still alive while the missed days can be covered
 * by freezes. "pending" means today's goal is not reached yet.
 */
export function streakStatus(save: Save, day: string) {
  const { current, lastGoalDay, freezes } = save.streak;
  if (!lastGoalDay) return { days: 0, doneToday: false, alive: false };
  const gap = daysBetween(lastGoalDay, day);
  if (gap <= 0) return { days: current, doneToday: true, alive: true };
  const alive = gap - 1 <= freezes;
  return { days: alive ? current : 0, doneToday: false, alive };
}
