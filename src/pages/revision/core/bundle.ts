import { MODULES } from "../subjects/modules";
import { CATEGORIES, findSubject, type CategoryId } from "../subjects/catalog";
import { newTier, readHub, readTier, type HubSave, type Tier } from "./hub";
import { field, isObject, SaveError, text } from "./read";
import {
  clearHub,
  clearSubject,
  getHub,
  getSubject,
  getValue,
  hasSubject,
  PREFIX,
  setHub,
  setSubject,
  setValue,
} from "./storage";
import {
  mergeSubjectSaves,
  readSubjectSave,
  type AnyModule,
  type AnySave,
} from "./subject";

/**
 * A bundle is a copy of part of the progress: one subject, one category
 * (its subjects and its streak) or everything. Exported files and snapshots
 * kept in the browser are both bundles.
 */
export type Scope =
  | { kind: "subject"; id: string }
  | { kind: "category"; id: CategoryId }
  | { kind: "all" };

export const BUNDLE_VERSION = 1;

export type Bundle = {
  format: "revision-bundle";
  version: typeof BUNDLE_VERSION;
  scope: Scope;
  createdAt: string;
  /** Subjects that had progress, by id. */
  subjects: Record<string, AnySave>;
  /** Category streaks (category and global bundles). */
  categories: Partial<Record<CategoryId, Tier>>;
  /** Hub settings and overall streak (global bundles only). */
  hub?: HubSave;
};

export const modulesIn = (scope: Scope): AnyModule[] =>
  MODULES.filter((module) =>
    scope.kind === "all"
      ? true
      : scope.kind === "category"
        ? findSubject(module.id)?.category === scope.id
        : module.id === scope.id,
  );

export const scopeName = (scope: Scope) =>
  scope.kind === "all"
    ? "all"
    : scope.kind === "category"
      ? `category-${scope.id}`
      : scope.id;

/** File name of an export: revision-english-2026-12-05.json */
export const exportName = (scope: Scope, day: string) =>
  `revision-${scopeName(scope)}-${day}.json`;

export function makeBundle(scope: Scope, now = new Date()): Bundle {
  const subjects: Record<string, AnySave> = {};
  for (const module of modulesIn(scope))
    if (hasSubject(module.id)) subjects[module.id] = getSubject(module);
  const hub = getHub();
  return {
    format: "revision-bundle",
    version: BUNDLE_VERSION,
    scope,
    createdAt: now.toISOString(),
    subjects,
    categories:
      scope.kind === "category"
        ? { [scope.id]: hub.categories[scope.id] }
        : scope.kind === "all"
          ? hub.categories
          : {},
    hub: scope.kind === "all" ? hub : undefined,
  };
}

export const exportBundle = (bundle: Bundle) => JSON.stringify(bundle, null, 2);

function readScope(value: unknown): Scope {
  const raw = field(value);
  if (raw.kind === "all") return { kind: "all" };
  if (raw.kind === "category" && CATEGORIES.includes(raw.id as CategoryId))
    return { kind: "category", id: raw.id as CategoryId };
  if (
    raw.kind === "subject" &&
    typeof raw.id === "string" &&
    findSubject(raw.id)
  )
    return { kind: "subject", id: raw.id };
  throw new SaveError("format");
}

/** Can a file made for `from` restore `to`? A bigger copy holds a smaller one. */
function covers(from: Scope, to: Scope) {
  if (from.kind === "all") return true;
  if (to.kind === "subject")
    return from.kind === "subject"
      ? from.id === to.id
      : findSubject(to.id)?.category === from.id;
  return (
    to.kind === "category" && from.kind === "category" && from.id === to.id
  );
}

/**
 * Reads a bundle for `scope` from any value: an exported file, a snapshot,
 * or a save from before the hub. Throws a SaveError when it cannot be used.
 */
export function readBundle(value: unknown, scope: Scope): Bundle {
  if (!isObject(value)) throw new SaveError("format");
  if (value.format !== "revision-bundle") {
    // A save from before the hub, such as an English Training export.
    const module = scope.kind === "subject" ? modulesIn(scope)[0] : undefined;
    if (!module?.legacy) throw new SaveError("format");
    const save = module.legacy.read(value);
    return {
      format: "revision-bundle",
      version: BUNDLE_VERSION,
      scope,
      createdAt: save.updatedAt,
      subjects: { [module.id]: save },
      categories: {},
    };
  }
  if (typeof value.version !== "number") throw new SaveError("format");
  if (value.version > BUNDLE_VERSION) throw new SaveError("future");
  const from = readScope(value.scope);
  if (!covers(from, scope))
    throw new SaveError(scope.kind === "subject" ? "subject" : "scope");

  const subjects: Record<string, AnySave> = {};
  const stored = field(value.subjects);
  for (const module of modulesIn(scope))
    if (stored[module.id] !== undefined)
      subjects[module.id] = readSubjectSave(module, stored[module.id]);

  const hub = value.hub === undefined ? undefined : readHub(value.hub);
  const categories: Bundle["categories"] = {};
  const tiers = field(value.categories ?? hub?.categories);
  for (const category of CATEGORIES)
    if (
      tiers[category] !== undefined &&
      (scope.kind === "all" ||
        (scope.kind === "category" && scope.id === category))
    )
      categories[category] = readTier(tiers[category]);

  if (scope.kind === "subject" && !subjects[scope.id])
    throw new SaveError("subject");
  return {
    format: "revision-bundle",
    version: BUNDLE_VERSION,
    scope,
    createdAt: text(value.createdAt, ""),
    subjects,
    categories,
    hub: scope.kind === "all" ? hub : undefined,
  };
}

/**
 * Puts a bundle back. Only what `scope` covers changes: restoring a subject
 * leaves the other subjects and every streak of the hub alone; restoring a
 * category also brings back its streak, never the overall one.
 * A subject missing from the bundle had no progress then: it is cleared.
 */
export function applyBundle(
  bundle: Bundle,
  scope: Scope,
  mode: "replace" | "merge" = "replace",
) {
  for (const module of modulesIn(scope)) {
    const save = bundle.subjects[module.id];
    if (!save) clearSubject(module.id);
    else if (mode === "merge" && hasSubject(module.id))
      setSubject(module, mergeSubjectSaves(module, getSubject(module), save));
    else setSubject(module, save);
  }
  if (scope.kind === "category") {
    const hub = getHub();
    setHub({
      ...hub,
      categories: {
        ...hub.categories,
        [scope.id]: bundle.categories[scope.id] ?? {
          ...newTier(),
          required: hub.categories[scope.id].required,
        },
      },
    });
  } else if (scope.kind === "all") {
    if (bundle.hub) setHub(bundle.hub);
    else clearHub();
  }
}

/** Erases the progress `scope` covers. Thresholds of a category are kept. */
export function resetScope(scope: Scope) {
  applyBundle(
    {
      format: "revision-bundle",
      version: BUNDLE_VERSION,
      scope,
      createdAt: "",
      subjects: {},
      categories: {},
    },
    scope,
  );
}

// ---------- Snapshots kept in the browser ----------

export type Snapshot = {
  id: string;
  /** Name given by the user; empty for an automatic one. */
  name: string;
  /** Made automatically before a restore, an import or a reset. */
  auto: boolean;
  createdAt: string;
  bundle: unknown;
};

/** Named snapshots kept for each scope; one automatic one besides. */
export const MAX_SNAPSHOTS = { subject: 5, category: 5, all: 3 } as const;

const snapshotKey = (scope: Scope) => `${PREFIX}snapshots:${scopeName(scope)}`;

const readSnapshots = (value: unknown): Snapshot[] =>
  (Array.isArray(value) ? value : [])
    .filter(isObject)
    .map((raw) => ({
      id: text(raw.id, ""),
      name: text(raw.name, "", 80),
      auto: raw.auto === true,
      createdAt: text(raw.createdAt, ""),
      bundle: raw.bundle,
    }))
    .filter((snapshot) => snapshot.id && isObject(snapshot.bundle));

export const listSnapshots = (scope: Scope): Snapshot[] =>
  getValue(snapshotKey(scope), readSnapshots, () => []);

export function createSnapshot(
  scope: Scope,
  name: string,
  auto = false,
  now = new Date(),
) {
  const snapshot: Snapshot = {
    id: `${now.getTime().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    name: name.trim().slice(0, 80),
    auto,
    createdAt: now.toISOString(),
    bundle: makeBundle(scope, now),
  };
  const list = [snapshot, ...listSnapshots(scope)];
  const kept = [
    ...list.filter((item) => !item.auto).slice(0, MAX_SNAPSHOTS[scope.kind]),
    ...list.filter((item) => item.auto).slice(0, 1),
  ].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  setValue(snapshotKey(scope), kept);
  return snapshot;
}

export function deleteSnapshot(scope: Scope, id: string) {
  const list = listSnapshots(scope).filter((item) => item.id !== id);
  setValue(snapshotKey(scope), list.length ? list : undefined);
}

/** Restores a snapshot, after keeping the current state as an automatic one. */
export function restoreSnapshot(scope: Scope, id: string) {
  const snapshot = listSnapshots(scope).find((item) => item.id === id);
  if (!snapshot) throw new SaveError("format");
  const bundle = readBundle(snapshot.bundle, scope);
  createSnapshot(scope, "", true);
  applyBundle(bundle, scope);
}
