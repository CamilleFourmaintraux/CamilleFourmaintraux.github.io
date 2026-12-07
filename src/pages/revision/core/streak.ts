import { daysBetween } from "./dates";
import { count, day, field } from "./read";

/**
 * A run of days where a goal was reached. The same rules hold for a subject
 * (its daily XP goal), a category (enough of its subjects) and the overall
 * streak (enough categories).
 */
export type Streak = {
  current: number;
  longest: number;
  /** Last local day ("2026-12-05") where the goal was reached. */
  lastGoalDay: string | null;
  /** A freeze keeps the streak alive over a missed day. */
  freezes: number;
};

export const MAX_FREEZES = 2;
/** A freeze is earned every FREEZE_EVERY days of streak. */
export const FREEZE_EVERY = 7;

export const newStreak = (): Streak => ({
  current: 0,
  longest: 0,
  lastGoalDay: null,
  freezes: 0,
});

/**
 * The goal was reached on `day`: the streak moves forward, once a day.
 * Days missed in between use up freezes; with not enough freezes the streak
 * starts again at 1.
 */
export function advance(streak: Streak, day: string): Streak {
  if (streak.lastGoalDay === day) return streak;
  let current = 1;
  let freezes = streak.freezes;
  if (streak.lastGoalDay) {
    const missed = daysBetween(streak.lastGoalDay, day) - 1;
    if (missed < 0) return streak; // Clock moved backwards: change nothing.
    if (missed <= freezes) {
      current = streak.current + 1;
      freezes -= missed;
    }
  }
  if (current % FREEZE_EVERY === 0)
    freezes = Math.min(MAX_FREEZES, freezes + 1);
  return {
    current,
    longest: Math.max(streak.longest, current),
    lastGoalDay: day,
    freezes,
  };
}

/**
 * Streak as shown on `day`: still alive while the missed days can be covered
 * by freezes. `doneToday` is false while today's goal is not reached yet.
 */
export function streakStatus(streak: Streak, day: string) {
  const { current, lastGoalDay, freezes } = streak;
  if (!lastGoalDay) return { days: 0, doneToday: false, alive: false };
  const gap = daysBetween(lastGoalDay, day);
  if (gap <= 0) return { days: current, doneToday: true, alive: true };
  const alive = gap - 1 <= freezes;
  return { days: alive ? current : 0, doneToday: false, alive };
}

export function readStreak(value: unknown): Streak {
  const raw = field(value);
  const streak = {
    current: count(raw.current, 100_000),
    longest: count(raw.longest, 100_000),
    lastGoalDay: day(raw.lastGoalDay),
    freezes: count(raw.freezes, MAX_FREEZES),
  };
  streak.longest = Math.max(streak.longest, streak.current);
  return streak;
}

/** Two devices: the most recent streak wins, the record is the best one. */
export function mergeStreaks(a: Streak, b: Streak): Streak {
  const lastOf = (streak: Streak) => streak.lastGoalDay ?? "";
  const latest =
    lastOf(a) === lastOf(b)
      ? a.current >= b.current
        ? a
        : b
      : lastOf(a) > lastOf(b)
        ? a
        : b;
  return { ...latest, longest: Math.max(a.longest, b.longest) };
}
