/**
 * Helpers to read an unknown value (an imported file, an old or damaged
 * storage) field by field: a wrong value falls back to a safe default.
 */

export const DAY = /^\d{4}-\d{2}-\d{2}$/;

export const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** The value as a field object, or an empty one. */
export const field = (value: unknown): Record<string, unknown> =>
  isObject(value) ? value : {};

export const count = (value: unknown, max = 1e9) =>
  typeof value === "number" && Number.isFinite(value)
    ? Math.min(max, Math.max(0, Math.floor(value)))
    : 0;

export const ratio = (value: unknown) =>
  typeof value === "number" && Number.isFinite(value)
    ? Math.min(1, Math.max(0, value))
    : 0;

export const text = (value: unknown, fallback: string, max = 64) =>
  typeof value === "string" && value.length <= max ? value : fallback;

export const day = (value: unknown) =>
  typeof value === "string" && DAY.test(value) ? value : null;

export const strings = (value: unknown, limit = 500) =>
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

/** Why a value cannot be used as a save. */
export type SaveErrorReason = "format" | "future" | "subject" | "scope";

export class SaveError extends Error {
  constructor(public reason: SaveErrorReason) {
    super(reason);
  }
}
