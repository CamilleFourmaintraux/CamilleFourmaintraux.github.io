import { MAIN_ACCENTS, findAccent, type AccentId } from "../audio/accents";
import type { Line } from "../audio/tts";
import { letter, normalize } from "../../engine/grade";
import { seededRandom } from "../../engine/random";
import type { ItemResult, Result } from "../../engine/types";
import type { Cast, ChoiceQuestion, ListeningExercise, Track } from "./types";

/** Every audio track of an exercise, in order. */
export function tracksOf(exercise: ListeningExercise): Track[] {
  switch (exercise.kind) {
    case "lExtracts":
      return exercise.extracts.map((extract) => extract.track);
    case "lSentences":
    case "lInterview":
      return [exercise.track];
    case "lMatching":
      return exercise.tracks;
  }
}

/** Number of marked questions, without the accent bonus. */
export function listeningItemCount(exercise: ListeningExercise): number {
  switch (exercise.kind) {
    case "lExtracts":
      return exercise.extracts.length * 2;
    case "lSentences":
      return exercise.sentences.length;
    case "lInterview":
      return exercise.questions.length;
    case "lMatching":
      return exercise.tasks.reduce((sum, task) => sum + task.answers.length, 0);
  }
}

/** British English is the most frequent accent of the exam. */
const WEIGHTS: Partial<Record<AccentId, number>> = { gb: 4, us: 2 };

/** Key of a speaker of a track in a cast: "0:host". */
export const castKey = (track: number, speaker: string) =>
  `${track}:${speaker}`;

/**
 * Draws an accent for every speaker, the same for a given seed. Two people
 * of the same track never share an accent, so their voices differ.
 */
export function castAccents(exercise: ListeningExercise, seed: number): Cast {
  const random = seededRandom(seed);
  const cast: Cast = {};
  const pool = MAIN_ACCENTS.flatMap((accent) =>
    Array<AccentId>(WEIGHTS[accent.id] ?? 1).fill(accent.id),
  );
  tracksOf(exercise).forEach((track, index) => {
    const used = new Set<AccentId>();
    for (const speaker of track.speakers) {
      const free = pool.filter((id) => !used.has(id));
      const accent = free[Math.floor(random() * free.length)] ?? "gb";
      used.add(accent);
      cast[castKey(index, speaker.id)] = accent;
    }
  });
  return cast;
}

/** Lines sent to the voices for a track, with the cast of the attempt. */
export function trackLines(track: Track, index: number, cast: Cast): Line[] {
  return track.script.map((turn) => {
    const speaker = track.speakers.find((s) => s.id === turn.speaker);
    const accent =
      findAccent(cast[castKey(index, turn.speaker)] ?? "gb") ?? MAIN_ACCENTS[0];
    return {
      voice: accent.voices[speaker?.gender ?? "female"],
      text: turn.text,
      pauseMs: 450,
    };
  });
}

/** Id of item `index` (0 based) of an exercise. */
export const listeningItemId = (exerciseId: string, index: number) =>
  `${exerciseId}-${index + 1}`;

/** Answers by item id; accent guesses by track index. */
export type ListeningAnswers = Record<string, string | number | undefined>;
export type AccentGuesses = Record<number, AccentId | undefined>;

const choiceItem = (
  id: string,
  question: ChoiceQuestion,
  value: unknown,
): ItemResult => ({
  id,
  points: value === question.answer ? 1 : 0,
  max: 1,
  expected: `${letter(question.answer)} ${question.options[question.answer]}`,
  why: question.why,
});

/** Marks of an attempt; the accent bonus is apart, it never lowers a score. */
export function gradeListening(
  exercise: ListeningExercise,
  answers: ListeningAnswers,
): Result {
  const items: ItemResult[] = [];
  const id = (index: number) => listeningItemId(exercise.id, index);
  switch (exercise.kind) {
    case "lExtracts":
      exercise.extracts.forEach((extract, e) =>
        extract.questions.forEach((question, q) => {
          const index = e * 2 + q;
          items.push(choiceItem(id(index), question, answers[id(index)]));
        }),
      );
      break;
    case "lInterview":
      exercise.questions.forEach((question, index) =>
        items.push(choiceItem(id(index), question, answers[id(index)])),
      );
      break;
    case "lSentences":
      exercise.sentences.forEach((sentence, index) => {
        const value = answers[id(index)];
        const right =
          typeof value === "string" &&
          sentence.answers.some(
            (answer) => normalize(answer) === normalize(value.trim()),
          );
        items.push({
          id: id(index),
          points: right ? 1 : 0,
          max: 1,
          expected: sentence.answers[0],
          why: sentence.why,
        });
      });
      break;
    case "lMatching": {
      let index = 0;
      for (const task of exercise.tasks)
        task.answers.forEach((answer, speaker) => {
          items.push({
            id: id(index),
            points: answers[id(index)] === answer ? 1 : 0,
            max: 1,
            expected: `${letter(answer)} ${task.options[answer]}`,
            why: task.why[speaker],
          });
          index++;
        });
      break;
    }
  }
  return {
    items,
    points: items.reduce((sum, item) => sum + item.points, 0),
    max: items.length,
  };
}

/**
 * Accent bonus: one guess per track, counted only for tracks whose audio
 * had the real accent (Azure or Edge, not another browser voice).
 */
export function gradeAccents(
  exercise: ListeningExercise,
  cast: Cast,
  guesses: AccentGuesses,
  trusted: Record<number, boolean>,
) {
  let right = 0;
  let total = 0;
  tracksOf(exercise).forEach((track, index) => {
    if (!trusted[index] || guesses[index] === undefined) return;
    total++;
    if (guesses[index] === cast[castKey(index, track.bonus)]) right++;
  });
  return { right, total };
}

/** XP of the accent bonus: two per accent recognised. */
export const accentXp = (bonus: { right: number }) => bonus.right * 2;
