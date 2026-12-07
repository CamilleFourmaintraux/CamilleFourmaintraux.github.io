import type {
  Card,
  ChoiceItem,
  Context,
  Intro,
  Item,
  Lesson,
  NumberItem,
  OrderItem,
  ShortItem,
  TrueFalseItem,
} from "../../practice/types";

/**
 * Short writers for maths items, so that a lesson reads like a list of
 * exercises. Text uses the maths writing of practice/rich.ts.
 */
type More = { steps?: string[]; hint?: string; context?: Context };

/** Multiple choice: the index of the right option, or of each right one. */
export const qcm = (
  prompt: string,
  options: string[],
  answer: number | number[],
  why: string,
  more: More = {},
): ChoiceItem => ({ kind: "choice", prompt, options, answer, why, ...more });

export const vf = (
  prompt: string,
  answer: boolean,
  why: string,
  more: More = {},
): TrueFalseItem => ({ kind: "truefalse", prompt, answer, why, ...more });

/** A number to type, as a fraction or a decimal. */
export const num = (
  prompt: string,
  value: number,
  why: string,
  more: More & { shown?: string; tolerance?: number } = {},
): NumberItem => ({ kind: "number", prompt, value, why, ...more });

/** A few words to type. */
export const mot = (
  prompt: string,
  answers: string[],
  why: string,
  more: More & { placeholder?: string } = {},
): ShortItem => ({ kind: "short", prompt, answers, why, ...more });

/** Steps to put back in order, given in the right order. */
export const ordre = (
  prompt: string,
  order: string[],
  why: string,
  more: More = {},
): OrderItem => ({ kind: "order", prompt, order, why, ...more });

export const lesson = (
  id: string,
  chapter: string,
  title: string,
  intro: Intro,
  items: Item[],
): Lesson => ({ id, chapter, title, intro, items });

export const card = (
  id: string,
  chapter: string,
  front: string,
  back: string,
): Card => ({ id, chapter, front, back });
