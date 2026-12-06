import { useCallback, useEffect, useRef, useState } from "react";
import type { Save } from "./schema";
import { STORAGE_KEY, loadSave, storeSave } from "./storage";
import { dayKey } from "./streak";

/**
 * The save as React state. Every change is written to localStorage at once;
 * `stored` turns false when the browser refuses (private mode, full storage).
 * Another tab of the app keeps this one up to date through the storage event.
 */
export function useSave() {
  const [save, setSave] = useState(loadSave);
  const [stored, setStored] = useState(true);

  const loaded = useRef(true);

  const update = useCallback((change: (save: Save) => Save) => {
    setSave(change);
  }, []);

  // Written after each change, but not on the first visit, so that a
  // visitor who only looks around leaves nothing behind.
  useEffect(() => {
    if (loaded.current) {
      loaded.current = false;
      return;
    }
    setStored(storeSave(save));
  }, [save]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) setSave(loadSave());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return { save, update, stored };
}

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
