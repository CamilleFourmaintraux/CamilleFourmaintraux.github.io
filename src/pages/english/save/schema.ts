import {
  AVAILABLE_LEVELS,
  LEVELS,
  PARTS,
  type Level,
  type PartId,
} from "../engine/types";

export const SAVE_VERSION = 1;
export const GOALS = [20, 50, 100] as const;
export const MAX_FREEZES = 2;
export const RUSH_TOP = 10;

export type ExerciseRecord = {
  attempts: number;
  /** Share of the points, 0 to 1. */
  bestScore: number;
  lastScore: number;
  lastDoneAt: string;
  /** Gaps missed at the last attempt, for review. */
  wrongItems: string[];
};

export type RushRecord = {
  score: number;
  maxCombo: number;
  correct: number;
  date: string;
};

/** Everything the app remembers, stored as one JSON value. */
export type Save = {
  version: typeof SAVE_VERSION;
  createdAt: string;
  updatedAt: string;
  settings: {
    level: Level;
    dailyGoal: number;
  };
  streak: {
    current: number;
    longest: number;
    /** Last local day ("2026-12-05") where the daily goal was reached. */
    lastGoalDay: string | null;
    /** A freeze keeps the streak alive over a missed day. */
    freezes: number;
  };
  xp: {
    total: number;
    byDay: Record<string, number>;
  };
  exercises: Record<string, ExerciseRecord>;
  parts: Record<PartId, { answered: number; correct: number }>;
  rush: {
    best: RushRecord[];
    gamesPlayed: number;
  };
  achievements: string[];
};

export function newSave(now = new Date()): Save {
  const stamp = now.toISOString();
  return {
    version: SAVE_VERSION,
    createdAt: stamp,
    updatedAt: stamp,
    settings: { level: AVAILABLE_LEVELS[0], dailyGoal: GOALS[0] },
    streak: { current: 0, longest: 0, lastGoalDay: null, freezes: 0 },
    xp: { total: 0, byDay: {} },
    exercises: {},
    parts: Object.fromEntries(
      PARTS.map((part) => [part, { answered: 0, correct: 0 }]),
    ) as Save["parts"],
    rush: { best: [], gamesPlayed: 0 },
    achievements: [],
  };
}

// ---------- Reading an unknown value (import, old or damaged storage) ----------

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const count = (value: unknown, max = 1e9) =>
  typeof value === "number" && Number.isFinite(value)
    ? Math.min(max, Math.max(0, Math.floor(value)))
    : 0;
const ratio = (value: unknown) =>
  typeof value === "number" && Number.isFinite(value)
    ? Math.min(1, Math.max(0, value))
    : 0;
const text = (value: unknown, fallback: string, max = 64) =>
  typeof value === "string" && value.length <= max ? value : fallback;
const day = (value: unknown) =>
  typeof value === "string" && DAY.test(value) ? value : null;
const strings = (value: unknown, limit = 500) =>
  Array.isArray(value)
    ? [
        ...new Set(
          value.filter(
            (item): item is string =>
              typeof item === "string" && item.length <= 64,
          ),
        ),
      ].slice(0, limit)
    : [];

export class SaveError extends Error {
  constructor(public reason: "format" | "future") {
    super(reason);
  }
}

/** Upgrades an older save, one version at a time. */
const MIGRATIONS: Record<
  number,
  (raw: Record<string, unknown>) => Record<string, unknown>
> = {
  // 1: (raw) => ({ ...raw, version: 2, newField: ... }),
};

/**
 * Builds a valid save from any value: only known fields with sound values
 * are kept, so a damaged or edited file never breaks the app.
 */
export function readSave(value: unknown): Save {
  if (!isObject(value) || typeof value.version !== "number")
    throw new SaveError("format");
  if (value.version > SAVE_VERSION) throw new SaveError("future");
  let raw = value;
  for (let version = value.version; version < SAVE_VERSION; version++) {
    const migrate = MIGRATIONS[version];
    if (!migrate) throw new SaveError("format");
    raw = migrate(raw);
  }

  const save = newSave();
  save.createdAt = text(raw.createdAt, save.createdAt);
  save.updatedAt = text(raw.updatedAt, save.updatedAt);

  const settings = isObject(raw.settings) ? raw.settings : {};
  if (LEVELS.includes(settings.level as Level))
    save.settings.level = settings.level as Level;
  if (GOALS.includes(settings.dailyGoal as (typeof GOALS)[number]))
    save.settings.dailyGoal = settings.dailyGoal as number;

  const streak = isObject(raw.streak) ? raw.streak : {};
  save.streak = {
    current: count(streak.current, 100_000),
    longest: count(streak.longest, 100_000),
    lastGoalDay: day(streak.lastGoalDay),
    freezes: count(streak.freezes, MAX_FREEZES),
  };
  save.streak.longest = Math.max(save.streak.longest, save.streak.current);

  const xp = isObject(raw.xp) ? raw.xp : {};
  const byDay = isObject(xp.byDay) ? xp.byDay : {};
  for (const [key, amount] of Object.entries(byDay))
    if (DAY.test(key) && count(amount) > 0) save.xp.byDay[key] = count(amount);
  save.xp.total = count(xp.total);

  const exercises = isObject(raw.exercises) ? raw.exercises : {};
  for (const [id, record] of Object.entries(exercises).slice(0, 5000)) {
    if (!isObject(record) || id.length > 64) continue;
    save.exercises[id] = {
      attempts: count(record.attempts),
      bestScore: ratio(record.bestScore),
      lastScore: ratio(record.lastScore),
      lastDoneAt: text(record.lastDoneAt, ""),
      wrongItems: strings(record.wrongItems, 100),
    };
  }

  const parts = isObject(raw.parts) ? raw.parts : {};
  for (const part of PARTS) {
    const stats = isObject(parts[part])
      ? (parts[part] as Record<string, unknown>)
      : {};
    const answered = count(stats.answered);
    save.parts[part] = {
      answered,
      correct: Math.min(answered, count(stats.correct)),
    };
  }

  const rush = isObject(raw.rush) ? raw.rush : {};
  save.rush.gamesPlayed = count(rush.gamesPlayed);
  save.rush.best = (Array.isArray(rush.best) ? rush.best : [])
    .filter(isObject)
    .map((record) => ({
      score: count(record.score),
      maxCombo: count(record.maxCombo),
      correct: count(record.correct),
      date: text(record.date, ""),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, RUSH_TOP);

  save.achievements = strings(raw.achievements, 100);
  return save;
}
