import type { SubjectModule } from "../core/subject";
import {
  DATA_VERSION,
  mergeData,
  newData,
  practiceBadges,
  progress,
  readData,
  type PracticeData,
} from "./data";
import type { Outline } from "./types";

/**
 * The hub module of a subject made of lessons and flashcards. It takes the
 * outline of the course, not its content (see Outline).
 */
export function practiceModule(
  id: string,
  outline: Outline,
): SubjectModule<PracticeData> {
  return {
    id,
    dataVersion: DATA_VERSION,
    newData,
    readData,
    mergeData,
    badges: practiceBadges(outline),
    progress: (save) => ({ share: progress(outline, save).share }),
    facts: (save) => [
      {
        key: "revision.practice.facts.lessons",
        value: Object.keys(save.data.lessons).length,
      },
      {
        key: "revision.practice.facts.cards",
        value: Object.values(save.data.cards).reduce(
          (sum, card) => sum + card.reviews,
          0,
        ),
      },
    ],
  };
}
