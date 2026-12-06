import type { Answers, Exercise, ItemResult, Result } from "./types";

/** Id of the gap or question `index` (0 based) of an exercise. */
export const itemId = (exerciseId: string, index: number) =>
  `${exerciseId}-${index + 1}`;

export type TextPiece = string | { gap: number };

/** "a [[1]] b" -> ["a ", { gap: 0 }, " b"] (gap indexes start at 0). */
export function splitGaps(text: string): TextPiece[] {
  return text
    .split(/\[\[(\d+)\]\]/)
    .map((piece, i) => (i % 2 ? { gap: Number(piece) - 1 } : piece))
    .filter((piece) => piece !== "");
}

const CONTRACTIONS: [RegExp, string][] = [
  [/\bcan't\b/g, "cannot"],
  [/\bwon't\b/g, "will not"],
  [/\bshan't\b/g, "shall not"],
  [/\b(\w+)n't\b/g, "$1 not"],
  [/\b(\w+)'ve\b/g, "$1 have"],
  [/\b(\w+)'re\b/g, "$1 are"],
  [/\b(\w+)'ll\b/g, "$1 will"],
  [/\bi'm\b/g, "i am"],
];

/**
 * Lower case, straight apostrophes, single spaces, no final punctuation.
 * With `expand`, contractions are written in full ("didn't" -> "did not"),
 * as Cambridge counts them in Part 4.
 */
export function normalize(value: string, expand = false): string {
  let text = value
    .toLowerCase()
    .replace(/[‘’ʼ`]/g, "'")
    .replace(/[.,!?;:"]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (expand) {
    for (const [pattern, full] of CONTRACTIONS)
      text = text.replace(pattern, full);
  }
  return text;
}

/** Words as Cambridge counts them: contractions count as two words. */
export const countWords = (value: string) =>
  normalize(value, true).split(" ").filter(Boolean).length;

const matches = (value: unknown, accepted: string[]) =>
  typeof value === "string" &&
  accepted.some((answer) => normalize(answer) === normalize(value));

/**
 * Part 4: each segment found in order gives a point. The key word must be
 * there unchanged and the answer must be 3 to 6 words long.
 */
export function gradeTransformation(
  value: string,
  keyword: string,
  segments: [string[], string[]],
): { points: number; note?: ItemResult["note"] } {
  const answer = ` ${normalize(value, true)} `;
  const words = countWords(value);
  if (!answer.includes(` ${normalize(keyword, true)} `))
    return { points: 0, note: "keyword" };
  if (words < 3 || words > 6) return { points: 0, note: "length" };
  let from = 0;
  let points = 0;
  for (const forms of segments) {
    let found = -1;
    for (const form of forms) {
      const at = answer.indexOf(` ${normalize(form, true)} `, from);
      if (at >= 0 && (found < 0 || at < found)) found = at;
    }
    if (found >= 0) {
      points += 1;
      from = found;
    }
  }
  return { points };
}

const LETTERS = "ABCDEFGHIJ";
export const letter = (index: number) => LETTERS[index] ?? "?";

/** Points for every gap or question of an exercise. */
export function grade(exercise: Exercise, answers: Answers): Result {
  const id = (i: number) => itemId(exercise.id, i);
  let items: ItemResult[];
  switch (exercise.kind) {
    case "mcCloze":
      items = exercise.gaps.map((gap, i) => ({
        id: id(i),
        points: answers[id(i)] === gap.answer ? 1 : 0,
        max: 1,
        expected: `${letter(gap.answer)} ${gap.options[gap.answer]}`,
        why: gap.why,
      }));
      break;
    case "openCloze":
    case "wordFormation":
      items = exercise.gaps.map((gap, i) => ({
        id: id(i),
        points: matches(answers[id(i)], gap.answers) ? 1 : 0,
        max: 1,
        expected: gap.answers.join(" / "),
        why: gap.why,
      }));
      break;
    case "transformation":
      items = exercise.items.map((item, i) => {
        const value = answers[id(i)];
        const { points, note } =
          typeof value === "string" && value.trim()
            ? gradeTransformation(value, item.keyword, item.segments)
            : { points: 0, note: undefined };
        return {
          id: id(i),
          points,
          max: 2,
          expected: `${item.segments[0][0]} ${item.segments[1][0]}`,
          why: item.why,
          note,
        };
      });
      break;
    case "readingMc":
      items = exercise.questions.map((question, i) => ({
        id: id(i),
        points: answers[id(i)] === question.answer ? 1 : 0,
        max: 1,
        expected: `${letter(question.answer)} ${question.options[question.answer]}`,
        why: question.why,
      }));
      break;
    case "crossText":
    case "multipleMatching":
      items = exercise.questions.map((question, i) => ({
        id: id(i),
        points: answers[id(i)] === question.answer ? 1 : 0,
        max: 1,
        expected: letter(question.answer),
        why: question.why,
      }));
      break;
    case "gappedText":
      items = exercise.answers.map((answer, i) => ({
        id: id(i),
        points: answers[id(i)] === answer ? 1 : 0,
        max: 1,
        expected: letter(answer),
        why: exercise.why[i],
      }));
      break;
  }
  return {
    items,
    points: items.reduce((sum, item) => sum + item.points, 0),
    max: items.reduce((sum, item) => sum + item.max, 0),
  };
}

/** Number of gaps or questions. */
export function itemCount(exercise: Exercise): number {
  switch (exercise.kind) {
    case "mcCloze":
    case "openCloze":
    case "wordFormation":
      return exercise.gaps.length;
    case "transformation":
      return exercise.items.length;
    case "gappedText":
      return exercise.answers.length;
    default:
      return exercise.questions.length;
  }
}
