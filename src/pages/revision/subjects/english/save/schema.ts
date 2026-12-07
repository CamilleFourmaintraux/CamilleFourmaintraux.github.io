import {
  count,
  field,
  isObject,
  ratio,
  SaveError,
  strings,
  text,
} from "../../../core/read";
import { readStreak } from "../../../core/streak";
import {
  GOALS,
  newSubjectSave,
  readXp,
  type SubjectSave,
} from "../../../core/subject";
import {
  AVAILABLE_LEVELS,
  LEVELS,
  PARTS,
  type Level,
  type PartId,
} from "../engine/types";

/** Version of the English data inside the subject save. */
export const DATA_VERSION = 1;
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

/** What English adds to the common subject save. */
export type EnglishData = {
  level: Level;
  exercises: Record<string, ExerciseRecord>;
  parts: Record<PartId, { answered: number; correct: number }>;
  rush: {
    best: RushRecord[];
    gamesPlayed: number;
  };
};

export type Save = SubjectSave<EnglishData>;

export function newData(): EnglishData {
  return {
    level: AVAILABLE_LEVELS[0],
    exercises: {},
    parts: Object.fromEntries(
      PARTS.map((part) => [part, { answered: 0, correct: 0 }]),
    ) as EnglishData["parts"],
    rush: { best: [], gamesPlayed: 0 },
  };
}

/** Upgrades older English data, one version at a time. */
const MIGRATIONS: Record<
  number,
  (raw: Record<string, unknown>) => Record<string, unknown>
> = {
  // 1: (raw) => ({ ...raw, newField: ... }),
};

/**
 * Builds sound English data from any value: only known fields with sound
 * values are kept, so a damaged or edited file never breaks the app.
 */
export function readData(value: unknown, version: number): EnglishData {
  let raw = field(value);
  for (let from = version; from < DATA_VERSION; from++) {
    const migrate = MIGRATIONS[from];
    if (!migrate) throw new SaveError("format");
    raw = migrate(raw);
  }
  const data = newData();
  if (LEVELS.includes(raw.level as Level)) data.level = raw.level as Level;

  for (const [id, record] of Object.entries(field(raw.exercises)).slice(
    0,
    5000,
  )) {
    if (!isObject(record) || id.length > 64) continue;
    data.exercises[id] = {
      attempts: count(record.attempts),
      bestScore: ratio(record.bestScore),
      lastScore: ratio(record.lastScore),
      lastDoneAt: text(record.lastDoneAt, ""),
      wrongItems: strings(record.wrongItems, 100),
    };
  }

  const parts = field(raw.parts);
  for (const part of PARTS) {
    const stats = field(parts[part]);
    const answered = count(stats.answered);
    data.parts[part] = {
      answered,
      correct: Math.min(answered, count(stats.correct)),
    };
  }

  const rush = field(raw.rush);
  data.rush.gamesPlayed = count(rush.gamesPlayed);
  data.rush.best = (Array.isArray(rush.best) ? rush.best : [])
    .filter(isObject)
    .map((record) => ({
      score: count(record.score),
      maxCombo: count(record.maxCombo),
      correct: count(record.correct),
      date: text(record.date, ""),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, RUSH_TOP);
  return data;
}

/** Storage key and format of English Training before the hub. */
export const LEGACY_KEY = "english-training";

/**
 * Reads a save of English Training from before the hub (version 1, stored
 * under "english-training" or exported as english-training-save-*.json).
 */
export function readLegacy(value: unknown): Save {
  if (!isObject(value) || typeof value.version !== "number")
    throw new SaveError("format");
  if (value.version > 1) throw new SaveError("format");
  const settings = field(value.settings);
  const save = newSubjectSave({
    id: "english",
    dataVersion: DATA_VERSION,
    newData,
  });
  save.createdAt = text(value.createdAt, save.createdAt);
  save.updatedAt = text(value.updatedAt, save.updatedAt);
  if (GOALS.includes(settings.dailyGoal as (typeof GOALS)[number]))
    save.settings.dailyGoal = settings.dailyGoal as number;
  save.streak = readStreak(value.streak);
  save.xp = readXp(value.xp);
  save.achievements = strings(value.achievements, 100);
  save.data = readData(
    {
      level: settings.level,
      exercises: value.exercises,
      parts: value.parts,
      rush: value.rush,
    },
    1,
  );
  return save;
}
