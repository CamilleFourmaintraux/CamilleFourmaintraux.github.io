import { newSave, readSave, SaveError, type Save } from "./schema";

export const STORAGE_KEY = "english-training";

/** Saved progress, or a new save when there is none or it cannot be read. */
export function loadSave(): Save {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? readSave(JSON.parse(stored)) : newSave();
  } catch {
    return newSave();
  }
}

/** False when the browser refuses to store (private mode, full storage). */
export function storeSave(save: Save): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
    return true;
  } catch {
    return false;
  }
}

export function clearSave(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing stored: nothing to remove.
  }
}

/** File name of an export: english-training-save-2026-12-05.json */
export const exportName = (day: string) => `english-training-save-${day}.json`;

export const exportSave = (save: Save) => JSON.stringify(save, null, 2);

const MAX_IMPORT_BYTES = 2_000_000;

/** Reads an imported file. Throws a SaveError when it is not a save. */
export async function importSave(file: Blob): Promise<Save> {
  if (file.size > MAX_IMPORT_BYTES) throw new SaveError("format");
  let value: unknown;
  try {
    value = JSON.parse(await file.text());
  } catch {
    throw new SaveError("format");
  }
  return readSave(value);
}
