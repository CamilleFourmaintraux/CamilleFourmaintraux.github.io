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

/**
 * A small drawing of a graph. Coordinates are in grid units (one unit is
 * about 56 pixels), y goes down. An edge is written "a-b" (undirected) or
 * "a>b" (arc), optionally followed by a space and its label: "s>a 2/5".
 */
export type GraphFigure = {
  name?: string;
  nodes: Record<string, [number, number]>;
  edges: string[];
  /** Edges drawn thick, written exactly as in `edges` without the label. */
  bold?: string[];
  /** Edges drawn dashed, such as the arcs of a residual graph. */
  dashed?: string[];
  /** Colour number of some vertices, from 1 to 6, shown as a fill and a figure. */
  colors?: Record<string, number>;
  /** Vertices drawn with a thick ring, such as a chosen set. */
  ringed?: string[];
};

/** What the question is about: a piece of code, tables, drawings. */
export type Context = {
  code?: string;
  tables?: DataTable[];
  graphs?: GraphFigure[];
};

type Base = {
  prompt: string;
  context?: Context;
  /** Explanation shown after the answer. */
  why: string;
  /** Worked solution, one step per line, shown after the answer. */
  steps?: string[];
  /** A nudge the player can open before answering. */
  hint?: string;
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

/** Steps to put back in order; `order` is the right order. */
export type OrderItem = Base & { kind: "order"; order: string[] };

/**
 * A number typed in, as a fraction ("3/8"), a decimal ("0,375" or "0.375")
 * or a percentage ("37,5 %"). Right within `tolerance` (default 0.0005).
 */
export type NumberItem = Base & {
  kind: "number";
  value: number;
  tolerance?: number;
  /** The answer as written in the feedback, such as "3/8 = 0,375". */
  shown?: string;
};

export type Item =
  | ChoiceItem
  | TrueFalseItem
  | ShortItem
  | OrderItem
  | NumberItem;

/** An answer as the player gives it. */
export type Answer = number | number[] | boolean | string | string[];

/** What to know before the questions, shown first and kept at hand. */
export type Intro = {
  points: string[];
  /** Drawings shown under the key points. */
  graphs?: GraphFigure[];
  /** A worked example, step by step. */
  example?: { prompt: string; steps: string[] };
};

export type Lesson = {
  id: string;
  chapter: string;
  title: string;
  intro?: Intro;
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
  /**
   * Text uses the light maths writing of rich.ts: x^{2}, u_{n}, e^{-x}.
   * Off for courses where ^ and _ are plain characters (SQL).
   */
  math?: boolean;
};

/**
 * What the hub needs of a course: lesson ids with their chapter, and card
 * ids. Kept apart from the content so that the hub and the home page do not
 * load every question of every subject.
 */
export type Outline = {
  lessons: Record<string, string>;
  cards: string[];
};

export const outlineOf = (course: Course): Outline => ({
  lessons: Object.fromEntries(
    course.lessons.map((lesson) => [lesson.id, lesson.chapter]),
  ),
  cards: course.cards.map((card) => card.id),
});

export type ItemResult = {
  id: string;
  correct: boolean;
};

export const itemId = (lesson: string, index: number) =>
  `${lesson}-${index + 1}`;
