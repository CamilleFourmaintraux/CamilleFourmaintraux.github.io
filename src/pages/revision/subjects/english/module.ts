import type { SubjectModule } from "../../core/subject";
import { EXERCISES } from "./content";
import { ACHIEVEMENTS, mergeData } from "./save/progress";
import {
  DATA_VERSION,
  LEGACY_KEY,
  newData,
  readData,
  readLegacy,
  type EnglishData,
} from "./save/schema";

/** An exercise counts as mastered from this share of the points. */
const MASTERED = 0.8;

export const englishModule: SubjectModule<EnglishData> = {
  id: "english",
  dataVersion: DATA_VERSION,
  newData,
  readData,
  mergeData,
  badges: ACHIEVEMENTS,
  progress(save) {
    const { level, exercises } = save.data;
    const ofLevel = EXERCISES.filter((exercise) => exercise.level === level);
    const mastered = ofLevel.filter(
      (exercise) => (exercises[exercise.id]?.bestScore ?? 0) >= MASTERED,
    ).length;
    return {
      share: ofLevel.length ? mastered / ofLevel.length : 0,
      label: level,
    };
  },
  facts: (save) => [
    {
      key: "english.saveView.exercises",
      value: Object.keys(save.data.exercises).length,
    },
    { key: "english.saveView.games", value: save.data.rush.gamesPlayed },
    {
      key: "english.saveView.listening",
      value: Object.keys(save.data.listening.exercises).length,
    },
  ],
  legacy: { storageKey: LEGACY_KEY, read: readLegacy },
};
