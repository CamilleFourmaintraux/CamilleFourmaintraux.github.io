import type { Exercise, Result } from "../engine/types";
import type { RushState } from "../engine/rush";
import { PARTS } from "../engine/types";
import { RUSH_TOP, type Save } from "./schema";
import { addXp, daysBetween } from "./streak";

/** XP of a finished exercise: one per point, plus a bonus for a perfect one. */
export const exerciseXp = (result: Result) =>
  result.points + (result.max > 0 && result.points === result.max ? 5 : 0);

/** XP of a timed game: one per correct answer, plus a share of the score. */
export const rushXp = (state: RushState) =>
  state.history.filter((entry) => entry.correct).length +
  Math.floor(state.score / 100);

export function recordExercise(
  save: Save,
  exercise: Exercise,
  result: Result,
  now: Date,
  day: string,
): Save {
  const previous = save.exercises[exercise.id];
  const score = result.max ? result.points / result.max : 0;
  const parts = { ...save.parts };
  const stats = parts[exercise.part];
  parts[exercise.part] = {
    answered: stats.answered + result.max,
    correct: stats.correct + result.points,
  };
  const next: Save = {
    ...save,
    updatedAt: now.toISOString(),
    exercises: {
      ...save.exercises,
      [exercise.id]: {
        attempts: (previous?.attempts ?? 0) + 1,
        bestScore: Math.max(previous?.bestScore ?? 0, score),
        lastScore: score,
        lastDoneAt: now.toISOString(),
        wrongItems: result.items
          .filter((item) => item.points < item.max)
          .map((item) => item.id),
      },
    },
    parts,
  };
  return withAchievements(addXp(next, exerciseXp(result), day));
}

export function recordRush(
  save: Save,
  state: RushState,
  now: Date,
  day: string,
): Save {
  const record = {
    score: state.score,
    maxCombo: state.maxCombo,
    correct: state.history.filter((entry) => entry.correct).length,
    date: now.toISOString(),
  };
  const next: Save = {
    ...save,
    updatedAt: now.toISOString(),
    rush: {
      gamesPlayed: save.rush.gamesPlayed + 1,
      best: [...save.rush.best, record]
        .sort((a, b) => b.score - a.score)
        .slice(0, RUSH_TOP),
    },
  };
  return withAchievements(addXp(next, rushXp(state), day));
}

/** Badges, each with the test that unlocks it. */
export const ACHIEVEMENTS: { id: string; test: (save: Save) => boolean }[] = [
  { id: "first", test: (s) => Object.keys(s.exercises).length > 0 },
  {
    id: "perfect",
    test: (s) => Object.values(s.exercises).some((e) => e.bestScore === 1),
  },
  {
    id: "allParts",
    test: (s) => PARTS.every((part) => s.parts[part].answered > 0),
  },
  { id: "streak7", test: (s) => s.streak.longest >= 7 },
  { id: "streak30", test: (s) => s.streak.longest >= 30 },
  { id: "rush100", test: (s) => (s.rush.best[0]?.score ?? 0) >= 100 },
  { id: "rush500", test: (s) => (s.rush.best[0]?.score ?? 0) >= 500 },
  { id: "xp1000", test: (s) => s.xp.total >= 1000 },
];

export function withAchievements(save: Save): Save {
  const unlocked = ACHIEVEMENTS.filter(
    (badge) => !save.achievements.includes(badge.id) && badge.test(save),
  ).map((badge) => badge.id);
  return unlocked.length
    ? { ...save, achievements: [...save.achievements, ...unlocked] }
    : save;
}

/**
 * Two saves of the same person (two devices): best of each record, union of
 * what was done. The streak of the most recent one is kept.
 */
export function mergeSaves(a: Save, b: Save): Save {
  const newer = a.updatedAt >= b.updatedAt ? a : b;
  const byDay = { ...a.xp.byDay };
  for (const [key, amount] of Object.entries(b.xp.byDay))
    byDay[key] = Math.max(byDay[key] ?? 0, amount);

  const exercises = { ...a.exercises };
  for (const [id, record] of Object.entries(b.exercises)) {
    const other = exercises[id];
    if (!other) {
      exercises[id] = record;
      continue;
    }
    const latest = other.lastDoneAt >= record.lastDoneAt ? other : record;
    exercises[id] = {
      ...latest,
      attempts: Math.max(other.attempts, record.attempts),
      bestScore: Math.max(other.bestScore, record.bestScore),
    };
  }

  const parts = { ...a.parts };
  for (const part of PARTS)
    parts[part] =
      b.parts[part].answered > a.parts[part].answered
        ? b.parts[part]
        : a.parts[part];

  const seen = new Set<string>();
  const best = [...a.rush.best, ...b.rush.best]
    .filter((record) => {
      const key = `${record.date}:${record.score}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((x, y) => (x.score === y.score ? 0 : y.score - x.score))
    .slice(0, RUSH_TOP);

  const streakOf = (save: Save) => save.streak.lastGoalDay ?? "";
  const streak =
    streakOf(a) === streakOf(b)
      ? a.streak.current >= b.streak.current
        ? a.streak
        : b.streak
      : streakOf(a) > streakOf(b)
        ? a.streak
        : b.streak;

  return withAchievements({
    ...newer,
    createdAt: a.createdAt < b.createdAt ? a.createdAt : b.createdAt,
    streak: {
      ...streak,
      longest: Math.max(a.streak.longest, b.streak.longest),
    },
    xp: {
      total: Math.max(
        a.xp.total,
        b.xp.total,
        Object.values(byDay).reduce((s, n) => s + n, 0),
      ),
      byDay,
    },
    exercises,
    parts,
    rush: {
      gamesPlayed: Math.max(a.rush.gamesPlayed, b.rush.gamesPlayed),
      best,
    },
    achievements: [...new Set([...a.achievements, ...b.achievements])],
  });
}

/** Number of days with some XP in the last `days` days, ending on `today`. */
export function activeDays(save: Save, today: string, days: number): number {
  return Object.keys(save.xp.byDay).filter((key) => {
    const gap = daysBetween(key, today);
    return gap >= 0 && gap < days;
  }).length;
}
