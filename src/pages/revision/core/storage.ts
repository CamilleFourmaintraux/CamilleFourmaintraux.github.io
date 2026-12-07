import { newHub, readHub, type HubSave } from "./hub";
import {
  newSubjectSave,
  readSubjectSave,
  type SubjectModule,
  type SubjectSave,
} from "./subject";

/**
 * Every save of the hub lives in localStorage under "revision:...": one key
 * per subject, one for the hub, one per set of snapshots. Values are read
 * once and kept in memory, so React gets the same object until it changes.
 * Nothing is written while a visitor only looks around.
 */
export const PREFIX = "revision:";
export const HUB_KEY = `${PREFIX}hub`;
export const subjectKey = (subject: string) => `${PREFIX}${subject}`;

const cache = new Map<string, unknown>();
const listeners = new Set<() => void>();
let writeFailed = false;
/** Grows at every change, for views that read several saves. */
let version = 0;

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const notify = () => {
  version++;
  listeners.forEach((listener) => listener());
};

export const getVersion = () => version;

/** Forgets what was read, so that the next read comes from the storage. */
export function reload() {
  cache.clear();
  notify();
}

// Another tab of the site changed a save.
if (typeof window !== "undefined")
  window.addEventListener("storage", (event) => {
    if (event.key === null) reload();
    else if (event.key.startsWith(PREFIX)) {
      cache.delete(event.key);
      notify();
    }
  });

/** The stored JSON value of `key`, or undefined. */
export function readRaw(key: string): unknown {
  try {
    const stored = localStorage.getItem(key);
    return stored === null ? undefined : JSON.parse(stored);
  } catch {
    return undefined;
  }
}

/** False when the browser refuses to store (private mode, full storage). */
export function writeRaw(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeRaw(key: string) {
  try {
    localStorage.removeItem(key);
  } catch {
    // Nothing stored: nothing to remove.
  }
}

/** True after the browser refused a write, until one succeeds. */
export const storageFailed = () => writeFailed;

function cached<T>(
  key: string,
  read: (value: unknown) => T,
  fallback: () => T,
): T {
  if (cache.has(key)) return cache.get(key) as T;
  const stored = readRaw(key);
  let value: T;
  try {
    value = stored === undefined ? fallback() : read(stored);
  } catch {
    value = fallback();
  }
  cache.set(key, value);
  return value;
}

function put(key: string, value: unknown | undefined) {
  if (value === undefined) {
    removeRaw(key);
    cache.delete(key);
  } else {
    writeFailed = !writeRaw(key, value);
    cache.set(key, value);
  }
  notify();
}

/** True when the subject has a save in this browser. */
export const hasSubject = (subject: string) =>
  readRaw(subjectKey(subject)) !== undefined;

export function getSubject<D>(module: SubjectModule<D>): SubjectSave<D> {
  return cached(
    subjectKey(module.id),
    (value) => readSubjectSave(module, value),
    () => newSubjectSave(module),
  );
}

export function setSubject<D>(module: SubjectModule<D>, save: SubjectSave<D>) {
  put(subjectKey(module.id), save);
}

export const clearSubject = (subject: string) =>
  put(subjectKey(subject), undefined);

export const getHub = (): HubSave => cached(HUB_KEY, readHub, () => newHub());

export const setHub = (hub: HubSave) => put(HUB_KEY, hub);

export const clearHub = () => put(HUB_KEY, undefined);

/** Raw JSON of other keys (snapshots), through the same cache. */
export function getValue<T>(
  key: string,
  read: (value: unknown) => T,
  fallback: () => T,
) {
  return cached(key, read, fallback);
}

export const setValue = (key: string, value: unknown | undefined) =>
  put(key, value);
