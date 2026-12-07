import type { Answer, Item } from "./types";

/**
 * Text as compared: lower case, no accents, single spaces, no spaces around
 * punctuation, straight quotes, no final semicolon or full stop.
 */
export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[‘’`´]/g, "'")
    .replace(/[“”«»]/g, '"')
    .replace(/\s+/g, " ")
    .replace(/\s*([(),=<>{}+*/;:-])\s*/g, "$1")
    .replace(/[;.]+$/, "")
    .trim();
}

/** Items of a list typed as "A, B; C" or "{A, B}", in any order. */
export const toSet = (text: string) =>
  [
    ...new Set(
      normalize(text)
        .replace(/[{}]/g, "")
        .split(/[,;]/)
        .map((part) => part.trim())
        .filter(Boolean),
    ),
  ].sort();

const sameSet = (a: string[], b: string[]) =>
  a.length === b.length && a.every((value, index) => value === b[index]);

/** Shuffled copy, from a seed so that a lesson shows the same order. */
export function shuffle<T>(values: T[], seed: number): T[] {
  const copy = [...values];
  let state = seed || 1;
  for (let index = copy.length - 1; index > 0; index--) {
    state = (state * 1103515245 + 12345) % 2 ** 31;
    const other = state % (index + 1);
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }
  return copy;
}

export function isCorrect(item: Item, answer: Answer | undefined): boolean {
  if (answer === undefined) return false;
  switch (item.kind) {
    case "choice": {
      const expected = Array.isArray(item.answer)
        ? [...item.answer].sort()
        : [item.answer];
      const given = (Array.isArray(answer) ? answer : [answer])
        .filter((value): value is number => typeof value === "number")
        .sort();
      return (
        given.length === expected.length &&
        given.every((value, index) => value === expected[index])
      );
    }
    case "truefalse":
      return answer === item.answer;
    case "short": {
      if (typeof answer !== "string") return false;
      if (item.set) {
        const given = toSet(answer);
        return item.answers.some((right) => sameSet(toSet(right), given));
      }
      const given = normalize(answer);
      return item.answers.some((right) => normalize(right) === given);
    }
    case "order":
      return (
        Array.isArray(answer) &&
        answer.length === item.steps.length &&
        answer.every((step, index) => step === item.steps[index])
      );
  }
}

/** The right answer, written out for the feedback. */
export function rightAnswer(item: Item): string {
  switch (item.kind) {
    case "choice":
      return (Array.isArray(item.answer) ? item.answer : [item.answer])
        .map((index) => item.options[index])
        .join(" · ");
    case "truefalse":
      return item.answer ? "true" : "false";
    case "short":
      return item.answers[0];
    case "order":
      return item.steps.join(" → ");
  }
}
