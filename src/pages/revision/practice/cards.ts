import { daysBetween, shiftDay } from "../core/dates";

/**
 * Leitner boxes: a card known moves up a box and comes back later, a card
 * missed goes back to box 1 and comes back the next day.
 */
export const BOX_DAYS = [1, 2, 4, 8, 16] as const;
export const MAX_BOX = BOX_DAYS.length;
/** A card counts as learnt from this box. */
export const LEARNT_BOX = 4;

export type CardRecord = {
  box: number;
  /** First day the card is shown again. */
  due: string;
  reviews: number;
};

export function reviewCard(
  record: CardRecord | undefined,
  known: boolean,
  day: string,
): CardRecord {
  const box = known ? Math.min(MAX_BOX, (record?.box ?? 0) + 1) : 1;
  return {
    box,
    due: shiftDay(day, known ? BOX_DAYS[box - 1] : 1),
    reviews: (record?.reviews ?? 0) + 1,
  };
}

/** New cards are always due; others once their day has come. */
export const isDue = (record: CardRecord | undefined, day: string) =>
  !record || daysBetween(record.due, day) >= 0;
