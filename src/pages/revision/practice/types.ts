/**
 * Generic exercises, shared by every subject that is not a language exam:
 * a course is data (chapters, lessons, flashcards) and the engine knows
 * nothing about a given subject.
 *
 * Ids are stored in saves: never change one once published. The id of an
 * item is built from its lesson id and its rank ("sql-select-3"), so new
 * items go at the end of a lesson.
 */

/** A small table shown with a question, such as the rows of a relation. */
export type DataTable = {
  name: string;
  columns: string[];
  rows: (string | number | null)[][];
};

/** What the question is about: a piece of code, tables, or both. */
export type Context = {
  code?: string;
  tables?: DataTable[];
};

type Base = {
  prompt: string;
  context?: Context;
  /** Explanation shown after the answer. */
  why: string;
};

/** One right option, or several (then every right one must be ticked). */
export type ChoiceItem = Base & {
  kind: "choice";
  options: string[];
  answer: number | number[];
};

export type TrueFalseItem = Base & { kind: "truefalse"; answer: boolean };

/**
 * A few words typed in. Case, accents, spaces and a final ";" are ignored.
 * With `set`, the answer is a list in any order ("A, B" = "B, A").
 */
export type ShortItem = Base & {
  kind: "short";
  answers: string[];
  set?: boolean;
  placeholder?: string;
};

/** Steps to put back in order; `steps` is the right order. */
export type OrderItem = Base & { kind: "order"; steps: string[] };

export type Item = ChoiceItem | TrueFalseItem | ShortItem | OrderItem;

/** An answer as the player gives it. */
export type Answer = number | number[] | boolean | string | string[];

export type Lesson = {
  id: string;
  chapter: string;
  title: string;
  items: Item[];
};

export type Chapter = {
  id: string;
  title: string;
  summary: string;
};

/** Flashcard, reviewed with spaced repetition. */
export type Card = {
  id: string;
  chapter: string;
  front: string;
  back: string;
  /** Optional code shown on the back. */
  code?: string;
};

export type Course = {
  chapters: Chapter[];
  lessons: Lesson[];
  cards: Card[];
};

export type ItemResult = {
  id: string;
  correct: boolean;
};

export const itemId = (lesson: string, index: number) =>
  `${lesson}-${index + 1}`;
