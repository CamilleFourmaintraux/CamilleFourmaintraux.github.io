/**
 * Exercises are data. The engine and the interface know nothing about a
 * given text: adding an exercise means adding an object to content/.
 *
 * Texts with gaps use numbered markers: "It was [[1]] the best idea".
 * The gap ids are built from the exercise id and the number ("p1-ex01-3"),
 * so a save keeps pointing to the right gap when the content is reordered.
 */

/** CEFR levels, to extend the app beyond C1 later. */
export const LEVELS = ["A2", "B1", "B2", "C1", "C2"] as const;
export type Level = (typeof LEVELS)[number];

/** Levels that already have content. */
export const AVAILABLE_LEVELS: Level[] = ["C1"];

/** The 8 parts of the Reading and Use of English paper. */
export const PARTS = [1, 2, 3, 4, 5, 6, 7, 8] as const;
export type PartId = (typeof PARTS)[number];

type Base = {
  /** Stable id: never change it once published, saves refer to it. */
  id: string;
  part: PartId;
  level: Level;
  /** Exam the format comes from. */
  exam: "cambridge";
  title: string;
};

/** Part 1: four options for each gap. */
export type MultipleChoiceCloze = Base & {
  kind: "mcCloze";
  text: string;
  gaps: {
    options: [string, string, string, string];
    answer: number;
    why: string;
  }[];
};

/** Part 2: one word per gap. */
export type OpenCloze = Base & {
  kind: "openCloze";
  text: string;
  gaps: { answers: string[]; why: string }[];
};

/** Part 3: the word in capitals must change form. */
export type WordFormation = Base & {
  kind: "wordFormation";
  text: string;
  gaps: { stem: string; answers: string[]; why: string }[];
};

/**
 * Part 4: rewrite with the key word, in 3 to 6 words. Each answer has two
 * marked segments, one point each, and each segment lists its accepted forms.
 */
export type KeyWordTransformation = Base & {
  kind: "transformation";
  items: {
    first: string;
    keyword: string;
    before: string;
    after: string;
    segments: [string[], string[]];
    why: string;
  }[];
};

export type Question = {
  stem: string;
  options: string[];
  answer: number;
  why: string;
};

/** Part 5: long text and multiple choice questions. */
export type ReadingMultipleChoice = Base & {
  kind: "readingMc";
  heading: string;
  paragraphs: string[];
  questions: Question[];
};

/** Part 6: four writers on one subject; which one shares or contradicts. */
export type CrossTextMatching = Base & {
  kind: "crossText";
  heading: string;
  texts: { author: string; paragraphs: string[] }[];
  questions: { prompt: string; answer: number; why: string }[];
};

/**
 * Part 7: paragraphs taken out of a text, plus one that does not fit.
 * In `paragraphs`, a number stands for the gap of that number.
 */
export type GappedText = Base & {
  kind: "gappedText";
  heading: string;
  paragraphs: (string | number)[];
  options: string[];
  /** Index in `options` of the paragraph of each gap, in gap order. */
  answers: number[];
  why: string[];
};

/** Part 8: which section says what. Answers are indexes in `sections`. */
export type MultipleMatching = Base & {
  kind: "multipleMatching";
  heading: string;
  sections: { title: string; paragraphs: string[] }[];
  questions: { prompt: string; answer: number; why: string }[];
};

export type Exercise =
  | MultipleChoiceCloze
  | OpenCloze
  | WordFormation
  | KeyWordTransformation
  | ReadingMultipleChoice
  | CrossTextMatching
  | GappedText
  | MultipleMatching;

/** What the learner typed or picked, by gap id. */
export type Answers = Record<string, string | number | undefined>;

export type ItemResult = {
  id: string;
  points: number;
  max: number;
  /** Correct answer, as shown to the learner. */
  expected: string;
  why: string;
  /** Short reason when no point is given (Part 4 rules). */
  note?: "keyword" | "length";
};

export type Result = {
  items: ItemResult[];
  points: number;
  max: number;
};

/** Short question of the timed game. */
export type RushQuestion = {
  id: string;
  /** 1 easy, 2 medium, 3 hard. */
  difficulty: 1 | 2 | 3;
  topic:
    | "collocation"
    | "phrasal"
    | "formation"
    | "grammar"
    | "idiom"
    | "linker";
  /** Sentence with "___" where the answer goes. */
  prompt: string;
  options: string[];
  answer: number;
  why: string;
};
