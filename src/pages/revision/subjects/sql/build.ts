import type {
  ChoiceItem,
  Context,
  OrderItem,
  ShortItem,
  TrueFalseItem,
} from "../../practice/types";

/** Short writers for course items, so that the content reads like a list. */
export const choice = (
  prompt: string,
  options: string[],
  answer: number | number[],
  why: string,
  context?: Context,
): ChoiceItem => ({ kind: "choice", prompt, options, answer, why, context });

export const tf = (
  prompt: string,
  answer: boolean,
  why: string,
  context?: Context,
): TrueFalseItem => ({ kind: "truefalse", prompt, answer, why, context });

export const short = (
  prompt: string,
  answers: string[],
  why: string,
  context?: Context,
  set = false,
): ShortItem => ({ kind: "short", prompt, answers, why, context, set });

/** A list typed in any order. */
export const list = (
  prompt: string,
  answers: string[],
  why: string,
  context?: Context,
): ShortItem => short(prompt, answers, why, context, true);

export const order = (
  prompt: string,
  steps: string[],
  why: string,
  context?: Context,
): OrderItem => ({ kind: "order", prompt, order: steps, why, context });
