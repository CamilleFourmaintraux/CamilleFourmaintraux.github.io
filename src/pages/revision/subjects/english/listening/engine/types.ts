import type { AccentId, Gender } from "../audio/accents";
import type { Level } from "../../engine/types";

/**
 * Listening exercises in the format of the Cambridge C1 Listening paper.
 * As for Reading, exercises are data: a script per audio track, written for
 * the app, read by the neural voices with an accent drawn at each attempt.
 */
export const LISTENING_PARTS = [1, 2, 3, 4] as const;
export type ListeningPart = (typeof LISTENING_PARTS)[number];

export type Speaker = {
  /** Short id used in the script: "a", "host", "maya". */
  id: string;
  gender: Gender;
  /** Name or role shown in the transcript: "Interviewer", "Maya". */
  name: string;
};

export type Turn = { speaker: string; text: string };

/** One audio: who speaks, what they say, and the context given before. */
export type Track = {
  /** Context read before listening, as in the exam. */
  intro: string;
  speakers: Speaker[];
  script: Turn[];
  /** Speaker whose accent is asked in the bonus question. */
  bonus: string;
};

export type ChoiceQuestion = {
  stem: string;
  options: string[];
  answer: number;
  why: string;
};

type Base = {
  /** Stable id: saves refer to it. */
  id: string;
  part: ListeningPart;
  level: Level;
  title: string;
};

/** Part 1: three short extracts, two questions each, three options. */
export type ListeningPart1 = Base & {
  kind: "lExtracts";
  extracts: { track: Track; questions: [ChoiceQuestion, ChoiceQuestion] }[];
};

/** Part 2: a monologue, sentences completed with words heard. */
export type ListeningPart2 = Base & {
  kind: "lSentences";
  track: Track;
  sentences: {
    before: string;
    after: string;
    /** Accepted answers, the first one is shown. */
    answers: string[];
    why: string;
  }[];
};

/** Part 3: an interview or discussion, multiple choice with four options. */
export type ListeningPart3 = Base & {
  kind: "lInterview";
  track: Track;
  questions: ChoiceQuestion[];
};

/** Part 4: five speakers, two matching tasks of eight options each. */
export type ListeningPart4 = Base & {
  kind: "lMatching";
  /** Context of the five extracts; each track intro is "Speaker n". */
  intro: string;
  tracks: Track[];
  tasks: {
    prompt: string;
    options: string[];
    /** Index in `options` for each speaker. */
    answers: number[];
    why: string[];
  }[];
};

export type ListeningExercise =
  | ListeningPart1
  | ListeningPart2
  | ListeningPart3
  | ListeningPart4;

/** Accent of every speaker of every track for one attempt. */
export type Cast = Record<string, AccentId>;
