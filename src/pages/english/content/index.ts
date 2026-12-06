import type { Exercise, Level, PartId } from "../engine/types";
import { part1, part2, part3, part4 } from "./useOfEnglish";
import { part5, part6, part7, part8 } from "./reading";

export { RUSH_BANK } from "./rush";

export const EXERCISES: Exercise[] = [
  ...part1,
  ...part2,
  ...part3,
  ...part4,
  ...part5,
  ...part6,
  ...part7,
  ...part8,
];

export const exercisesOf = (part: PartId, level: Level) =>
  EXERCISES.filter(
    (exercise) => exercise.part === part && exercise.level === level,
  );

export const findExercise = (id: string) =>
  EXERCISES.find((exercise) => exercise.id === id);
