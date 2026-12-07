import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { dayKey } from "./dates";
import { migrateLegacy } from "./migrate";
import { updateSubject } from "./progress";
import {
  getHub,
  getSubject,
  getVersion,
  storageFailed,
  subscribe,
} from "./storage";
import type { SubjectModule, SubjectSave } from "./subject";

/**
 * React views of the stored saves. Every change is written at once and
 * shown in every component and every tab of the site.
 */
// Saves from before the hub are moved before anything is read.
if (typeof window !== "undefined") migrateLegacy();

export function useSubject<D>(module: SubjectModule<D>) {
  const save = useSyncExternalStore(subscribe, () => getSubject(module));
  const today = useToday();
  const update = useCallback(
    (change: (save: SubjectSave<D>) => SubjectSave<D>) =>
      updateSubject(module, change, today),
    [module, today],
  );
  return { save, update, today };
}

export function useHub() {
  return useSyncExternalStore(subscribe, getHub);
}

/** Any value read through the shared cache, such as a list of snapshots. */
export const useStored = <T>(read: () => T) =>
  useSyncExternalStore(subscribe, read);

/** Changes at every stored change: for views that read several saves. */
export const useStorageVersion = () =>
  useSyncExternalStore(subscribe, getVersion);

/** False after the browser refused to store (private mode, full storage). */
export const useStorageOk = () =>
  !useSyncExternalStore(subscribe, storageFailed);

/** Today's local day, refreshed when the page comes back after midnight. */
export function useToday(): string {
  const [today, setToday] = useState(dayKey);
  useEffect(() => {
    const refresh = () => setToday(dayKey());
    const timer = window.setInterval(refresh, 60_000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return today;
}
