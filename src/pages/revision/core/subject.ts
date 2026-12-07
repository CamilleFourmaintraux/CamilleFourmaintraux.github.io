import { daysBetween } from "./dates";
import { count, field, isObject, SaveError, strings, text, DAY } from "./read";
import {
  advance,
  mergeStreaks,
  newStreak,
  readStreak,
  type Streak,
} from "./streak";

export const SUBJECT_VERSION = 1;
export const GOALS = [20, 50, 100] as const;

/**
 * Progress of one subject, stored on its own ("revision:<subject>") so that
 * restoring a subject never moves the others. The common part (XP, daily
 * goal, streak, badges) is handled here; `data` belongs to the subject.
 */
export type SubjectSave<D> = {
  format: "revision-subject";
  subject: string;
  version: typeof SUBJECT_VERSION;
  /** Version of `data`, upgraded by the subject itself. */
  dataVersion: number;
  createdAt: string;
  updatedAt: string;
  settings: { dailyGoal: number };
  streak: Streak;
  xp: { total: number; byDay: Record<string, number> };
  achievements: string[];
  data: D;
};

export type Badge<D> = {
  id: string;
  test: (save: SubjectSave<D>) => boolean;
};

/** What the hub shows about a subject. */
export type SubjectProgress = {
  /** Share of the subject mastered, 0 to 1. */
  share: number;
  /** Short words beside the bar, already translated ("C1"). */
  label?: string;
};

/** What a subject gives the hub so it can store, merge and show it. */
export type SubjectModule<D> = {
  id: string;
  dataVersion: number;
  newData(): D;
  /** Builds sound data from any value, upgrading older versions. */
  readData(value: unknown, version: number): D;
  /** Two devices: the best of both. */
  mergeData(a: D, b: D): D;
  progress(save: SubjectSave<D>): SubjectProgress;
  badges: Badge<D>[];
  /** Facts shown in the save manager: i18n key and value. */
  facts(save: SubjectSave<D>): { key: string; value: number }[];
  /** Saves from before the hub, if the subject had any. */
  legacy?: {
    storageKey: string;
    read(value: unknown): SubjectSave<D>;
  };
};

// The modules are stored side by side, whatever their data.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type AnyModule = SubjectModule<any>;
export type AnySave = SubjectSave<unknown>;

export function newSubjectSave<D>(
  module: Pick<SubjectModule<D>, "id" | "dataVersion" | "newData">,
  now = new Date(),
): SubjectSave<D> {
  const stamp = now.toISOString();
  return {
    format: "revision-subject",
    subject: module.id,
    version: SUBJECT_VERSION,
    dataVersion: module.dataVersion,
    createdAt: stamp,
    updatedAt: stamp,
    settings: { dailyGoal: GOALS[0] },
    streak: newStreak(),
    xp: { total: 0, byDay: {} },
    achievements: [],
    data: module.newData(),
  };
}

export function isSubjectSave(value: unknown): boolean {
  return isObject(value) && value.format === "revision-subject";
}

/**
 * Builds a valid save of `module` from any value: only known fields with
 * sound values are kept, so a damaged or edited file never breaks the app.
 */
export function readSubjectSave<D>(
  module: SubjectModule<D>,
  value: unknown,
): SubjectSave<D> {
  if (!isObject(value) || value.format !== "revision-subject")
    throw new SaveError("format");
  if (value.subject !== module.id) throw new SaveError("subject");
  if (typeof value.version !== "number") throw new SaveError("format");
  const dataVersion = count(value.dataVersion);
  if (value.version > SUBJECT_VERSION || dataVersion > module.dataVersion)
    throw new SaveError("future");

  const save = newSubjectSave(module);
  save.createdAt = text(value.createdAt, save.createdAt);
  save.updatedAt = text(value.updatedAt, save.updatedAt);
  const settings = field(value.settings);
  if (GOALS.includes(settings.dailyGoal as (typeof GOALS)[number]))
    save.settings.dailyGoal = settings.dailyGoal as number;
  save.streak = readStreak(value.streak);
  save.xp = readXp(value.xp);
  save.achievements = strings(value.achievements, 100);
  save.data = module.readData(value.data, dataVersion || 1);
  return save;
}

export function readXp(value: unknown): SubjectSave<unknown>["xp"] {
  const raw = field(value);
  const byDay: Record<string, number> = {};
  for (const [key, amount] of Object.entries(field(raw.byDay)))
    if (DAY.test(key) && count(amount) > 0) byDay[key] = count(amount);
  return { total: count(raw.total), byDay };
}

export const xpOn = (save: AnySave, day: string) => save.xp.byDay[day] ?? 0;

/**
 * Adds XP earned on `day` and moves the streak forward the first time the
 * daily goal is reached that day.
 */
export function addXp<D>(
  save: SubjectSave<D>,
  amount: number,
  day: string,
): SubjectSave<D> {
  if (amount <= 0) return save;
  const today = xpOn(save, day) + amount;
  const next: SubjectSave<D> = {
    ...save,
    xp: {
      total: save.xp.total + amount,
      byDay: { ...save.xp.byDay, [day]: today },
    },
  };
  if (today >= save.settings.dailyGoal) next.streak = advance(save.streak, day);
  return next;
}

/** True when the daily goal of the subject is reached on `day`. */
export const goalReached = (save: AnySave, day: string) =>
  save.streak.lastGoalDay === day;

export function withBadges<D>(
  module: SubjectModule<D>,
  save: SubjectSave<D>,
): SubjectSave<D> {
  const unlocked = module.badges
    .filter(
      (badge) => !save.achievements.includes(badge.id) && badge.test(save),
    )
    .map((badge) => badge.id);
  return unlocked.length
    ? { ...save, achievements: [...save.achievements, ...unlocked] }
    : save;
}

/**
 * Two saves of the same subject (two devices): best of each record, union
 * of what was done. The streak of the most recent one is kept.
 */
export function mergeSubjectSaves<D>(
  module: SubjectModule<D>,
  a: SubjectSave<D>,
  b: SubjectSave<D>,
): SubjectSave<D> {
  const newer = a.updatedAt >= b.updatedAt ? a : b;
  const byDay = { ...a.xp.byDay };
  for (const [key, amount] of Object.entries(b.xp.byDay))
    byDay[key] = Math.max(byDay[key] ?? 0, amount);
  return withBadges(module, {
    ...newer,
    createdAt: a.createdAt < b.createdAt ? a.createdAt : b.createdAt,
    streak: mergeStreaks(a.streak, b.streak),
    xp: {
      total: Math.max(
        a.xp.total,
        b.xp.total,
        Object.values(byDay).reduce((sum, amount) => sum + amount, 0),
      ),
      byDay,
    },
    achievements: [...new Set([...a.achievements, ...b.achievements])],
    data: module.mergeData(a.data, b.data),
  });
}

/** Number of days with some XP in the last `days` days, ending on `today`. */
export function activeDays(save: AnySave, today: string, days: number) {
  return Object.keys(save.xp.byDay).filter((key) => {
    const gap = daysBetween(key, today);
    return gap >= 0 && gap < days;
  }).length;
}
