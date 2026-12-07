import type { Level } from "../../engine/types";
import type { ListeningExercise, ListeningPart } from "../engine/types";
import { part1 } from "./part1";
import { part2 } from "./part2";
import { part3 } from "./part3";
import { part4 } from "./part4";

export const LISTENING: ListeningExercise[] = [
  ...part1,
  ...part2,
  ...part3,
  ...part4,
];

export const listeningOf = (part: ListeningPart, level: Level) =>
  LISTENING.filter(
    (exercise) => exercise.part === part && exercise.level === level,
  );

export const findListening = (id: string) =>
  LISTENING.find((exercise) => exercise.id === id);
