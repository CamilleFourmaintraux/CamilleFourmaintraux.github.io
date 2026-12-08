import type { Context, GraphFigure, ShortItem } from "../../practice/types";
import { mot } from "../maths/build";

/**
 * Writers shared by the graph courses: drawings of graphs and answers that
 * are sets of vertices or edges.
 */
type Extra = Omit<GraphFigure, "nodes" | "edges">;

/** A drawing: positions of the vertices, then the edges separated by commas. */
export const fig = (
  nodes: Record<string, [number, number]>,
  edges: string,
  extra: Extra = {},
): GraphFigure => ({
  nodes,
  edges: edges
    .split(",")
    .map((edge) => edge.trim())
    .filter(Boolean),
  ...extra,
});

/** The same drawing with something more: a name, bold edges, colours. */
export const withFig = (figure: GraphFigure, extra: Extra): GraphFigure => ({
  ...figure,
  ...extra,
});

/** Drawings shown with a question. */
export const show = (...graphs: GraphFigure[]): { context: Context } => ({
  context: { graphs },
});

type More = Parameters<typeof mot>[3];

/** A set to type, in any order: "a, c, d" = "d, a, c". */
export const ens = (
  prompt: string,
  answers: string[],
  why: string,
  more: More = {},
): ShortItem => ({
  ...mot(prompt, answers, why, {
    placeholder: "Ex. a, c, d",
    ...more,
  }),
  set: true,
});

/** Every way of writing a set of edges: "ab, cd", "ba, dc", "a-b, c-d"… */
export function edgeForms(edges: string): string[] {
  const pairs = edges.split(",").map((edge) => edge.replace(/[\s-]/g, ""));
  let forms: string[][] = [[]];
  for (const pair of pairs) {
    const [u, v] = [
      pair.slice(0, pair.length / 2),
      pair.slice(pair.length / 2),
    ];
    forms = forms.flatMap((form) => [
      [...form, `${u}${v}`],
      [...form, `${v}${u}`],
    ]);
  }
  return forms.flatMap((form) => [
    form.join(", "),
    form
      .map(
        (pair) =>
          `${pair.slice(0, pair.length / 2)}-${pair.slice(pair.length / 2)}`,
      )
      .join(", "),
  ]);
}

/** A set of edges to type, such as "ab, cd", in any order and direction. */
export const aretes = (
  prompt: string,
  edges: string,
  why: string,
  more: More = {},
): ShortItem =>
  ens(prompt, edgeForms(edges), why, { placeholder: "Ex. ab, cd", ...more });
