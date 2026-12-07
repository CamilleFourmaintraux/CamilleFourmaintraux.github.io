import type { Badge } from "../../../core/subject";
import { addXp } from "../../../core/subject";
import type { RushState } from "../engine/rush";
import { PARTS, type Exercise, type Result } from "../engine/types";
import { RUSH_TOP, type EnglishData, type Save } from "./schema";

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
  day: string,
  now = new Date(),
): Save {
  const { data } = save;
  const previous = data.exercises[exercise.id];
  const score = result.max ? result.points / result.max : 0;
  const parts = { ...data.parts };
  const stats = parts[exercise.part];
  parts[exercise.part] = {
    answered: stats.answered + result.max,
    correct: stats.correct + result.points,
  };
  const next: Save = {
    ...save,
    data: {
      ...data,
      exercises: {
        ...data.exercises,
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
    },
  };
  return addXp(next, exerciseXp(result), day);
}

export function recordRush(
  save: Save,
  state: RushState,
  day: string,
  now = new Date(),
): Save {
  const { rush } = save.data;
  const record = {
    score: state.score,
    maxCombo: state.maxCombo,
    correct: state.history.filter((entry) => entry.correct).length,
    date: now.toISOString(),
  };
  const next: Save = {
    ...save,
    data: {
      ...save.data,
      rush: {
        gamesPlayed: rush.gamesPlayed + 1,
        best: [...rush.best, record]
          .sort((a, b) => b.score - a.score)
          .slice(0, RUSH_TOP),
      },
    },
  };
  return addXp(next, rushXp(state), day);
}

/** Badges, each with the test that unlocks it. Ids are stored in saves. */
export const ACHIEVEMENTS: Badge<EnglishData>[] = [
  { id: "first", test: (s) => Object.keys(s.data.exercises).length > 0 },
  {
    id: "perfect",
    test: (s) => Object.values(s.data.exercises).some((e) => e.bestScore === 1),
  },
  {
    id: "allParts",
    test: (s) => PARTS.every((part) => s.data.parts[part].answered > 0),
  },
  { id: "streak7", test: (s) => s.streak.longest >= 7 },
  { id: "streak30", test: (s) => s.streak.longest >= 30 },
  { id: "rush100", test: (s) => (s.data.rush.best[0]?.score ?? 0) >= 100 },
  { id: "rush500", test: (s) => (s.data.rush.best[0]?.score ?? 0) >= 500 },
  { id: "xp1000", test: (s) => s.xp.total >= 1000 },
];

/**
 * English data of two devices: best of each record, union of what was done.
 */
export function mergeData(a: EnglishData, b: EnglishData): EnglishData {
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
    .sort((x, y) => y.score - x.score)
    .slice(0, RUSH_TOP);

  return {
    ...a,
    exercises,
    parts,
    rush: {
      gamesPlayed: Math.max(a.rush.gamesPlayed, b.rush.gamesPlayed),
      best,
    },
  };
}
