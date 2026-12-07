import { CATEGORIES, findSubject, type CategoryId } from "../subjects/catalog";
import { daysBetween } from "./dates";
import { count, field, isObject, SaveError, strings, text, DAY } from "./read";
import { advance, newStreak, readStreak, type Streak } from "./streak";

export const HUB_VERSION = 1;
/** Days kept in the logs, enough for a year of history. */
const LOG_DAYS = 400;

/** How many members must reach their goal: a number, or all of them. */
export type Required = number | "all";

/**
 * A streak built from other streaks: a category follows its subjects, the
 * overall streak follows the categories. The log keeps, for each day, the
 * members that reached their goal. It is stored, not computed, so that
 * restoring a subject never rewrites a category or the overall streak.
 */
export type Tier = Streak & {
  required: Required;
  log: Record<string, string[]>;
};

/** Everything the hub remembers besides the subjects. Key "revision:hub". */
export type HubSave = {
  format: "revision-hub";
  version: typeof HUB_VERSION;
  createdAt: string;
  updatedAt: string;
  /** Subjects studied: only those count for the category streaks. */
  followed: string[];
  categories: Record<CategoryId, Tier>;
  global: Tier;
};

export const newTier = (): Tier => ({ ...newStreak(), required: 1, log: {} });

export function newHub(now = new Date()): HubSave {
  const stamp = now.toISOString();
  return {
    format: "revision-hub",
    version: HUB_VERSION,
    createdAt: stamp,
    updatedAt: stamp,
    followed: [],
    categories: Object.fromEntries(
      CATEGORIES.map((category) => [category, newTier()]),
    ) as HubSave["categories"],
    global: newTier(),
  };
}

const readRequired = (value: unknown): Required =>
  value === "all" ? "all" : Math.max(1, count(value, 100)) || 1;

export function readTier(value: unknown): Tier {
  const raw = field(value);
  const log: Record<string, string[]> = {};
  for (const [key, members] of Object.entries(field(raw.log)).slice(-LOG_DAYS))
    if (DAY.test(key)) log[key] = strings(members, 50);
  return { ...readStreak(raw), required: readRequired(raw.required), log };
}

export function isHubSave(value: unknown): boolean {
  return isObject(value) && value.format === "revision-hub";
}

export function readHub(value: unknown): HubSave {
  if (!isHubSave(value)) throw new SaveError("format");
  const raw = value as Record<string, unknown>;
  if (typeof raw.version !== "number") throw new SaveError("format");
  if (raw.version > HUB_VERSION) throw new SaveError("future");
  const hub = newHub();
  hub.createdAt = text(raw.createdAt, hub.createdAt);
  hub.updatedAt = text(raw.updatedAt, hub.updatedAt);
  hub.followed = strings(raw.followed, 100).filter((id) => findSubject(id));
  const categories = field(raw.categories);
  for (const category of CATEGORIES)
    hub.categories[category] = readTier(categories[category]);
  hub.global = readTier(raw.global);
  return hub;
}

// ---------- Thresholds ----------

/** The threshold actually used: at least 1, at most the members there are. */
export function effectiveRequired(required: Required, members: number) {
  if (members <= 0) return 0;
  return required === "all"
    ? members
    : Math.min(Math.max(1, required), members);
}

export const followedIn = (hub: HubSave, category: CategoryId) =>
  hub.followed.filter((id) => findSubject(id)?.category === category);

/** Categories with at least one followed subject. */
export const activeCategories = (hub: HubSave) =>
  CATEGORIES.filter((category) => followedIn(hub, category).length > 0);

/** Where a category or the overall streak stands on `day`. */
export function tierToday(
  hub: HubSave,
  target: CategoryId | "global",
  day: string,
) {
  if (target === "global") {
    const members = activeCategories(hub);
    const done = (hub.global.log[day] ?? []).filter((id) =>
      members.includes(id as CategoryId),
    );
    return {
      done,
      members,
      required: effectiveRequired(hub.global.required, members.length),
    };
  }
  const members = followedIn(hub, target);
  const done = (hub.categories[target].log[day] ?? []).filter((id) =>
    members.includes(id),
  );
  return {
    done,
    members,
    required: effectiveRequired(
      hub.categories[target].required,
      members.length,
    ),
  };
}

// ---------- Changes ----------

const prune = (log: Record<string, string[]>, day: string) =>
  Object.fromEntries(
    Object.entries(log).filter(([key]) => daysBetween(key, day) < LOG_DAYS),
  );

const logged = (tier: Tier, day: string, member: string): Tier =>
  tier.log[day]?.includes(member)
    ? tier
    : {
        ...tier,
        log: prune(
          { ...tier.log, [day]: [...(tier.log[day] ?? []), member] },
          day,
        ),
      };

/**
 * Moves the category streaks and the overall streak forward when their
 * threshold is reached on `day`. Safe to call any number of times.
 */
export function settle(hub: HubSave, day: string): HubSave {
  let next = hub;
  for (const category of CATEGORIES) {
    const tier = next.categories[category];
    const { done, required } = tierToday(next, category, day);
    if (required === 0 || done.length < required || tier.lastGoalDay === day)
      continue;
    const moved = advance(tier, day);
    if (moved === tier) continue; // Clock moved backwards.
    next = {
      ...next,
      categories: { ...next.categories, [category]: { ...tier, ...moved } },
      global: logged(next.global, day, category),
    };
  }
  const { done, required } = tierToday(next, "global", day);
  if (
    required > 0 &&
    done.length >= required &&
    next.global.lastGoalDay !== day
  ) {
    const moved = advance(next.global, day);
    if (moved !== next.global)
      next = { ...next, global: { ...next.global, ...moved } };
  }
  return next;
}

/** A subject reached its daily goal on `day`. */
export function recordGoal(
  hub: HubSave,
  subject: string,
  day: string,
): HubSave {
  const info = findSubject(subject);
  if (!info) return hub;
  const tier = hub.categories[info.category];
  const next = logged(tier, day, subject);
  return settle(
    next === tier
      ? hub
      : { ...hub, categories: { ...hub.categories, [info.category]: next } },
    day,
  );
}

export function setFollowed(
  hub: HubSave,
  subject: string,
  followed: boolean,
  day: string,
): HubSave {
  if (!findSubject(subject) || hub.followed.includes(subject) === followed)
    return hub;
  return settle(
    {
      ...hub,
      followed: followed
        ? [...hub.followed, subject]
        : hub.followed.filter((id) => id !== subject),
    },
    day,
  );
}

/** A new threshold counts from `day` on: days already won stay won. */
export function setRequired(
  hub: HubSave,
  target: CategoryId | "global",
  required: Required,
  day: string,
): HubSave {
  const next =
    target === "global"
      ? { ...hub, global: { ...hub.global, required } }
      : {
          ...hub,
          categories: {
            ...hub.categories,
            [target]: { ...hub.categories[target], required },
          },
        };
  return settle(next, day);
}
