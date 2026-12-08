import type { GraphFigure } from "./types";

/**
 * Reading of the drawings of graphs (GraphFigure): edges are short strings
 * such as "a-b", "a>b" or "s>a 2/5", so that a lesson stays readable.
 */
export type FigureEdge = {
  key: string;
  from: string;
  to: string;
  directed: boolean;
  label?: string;
};

const EDGE = /^\s*([^\s>-]+)\s*([->])\s*([^\s>-]+)\s*(?:\s(.+))?$/u;

export function parseEdge(text: string): FigureEdge | undefined {
  const match = EDGE.exec(text);
  if (!match) return undefined;
  const [, from, sign, to, label] = match;
  return {
    key: `${from}${sign}${to}`,
    from,
    to,
    directed: sign === ">",
    label: label?.trim() || undefined,
  };
}

/** Every edge of the figure, or the text of the first one that is wrong. */
export function figureEdges(figure: GraphFigure): FigureEdge[] {
  return figure.edges.map((text) => {
    const edge = parseEdge(text);
    if (!edge || !(edge.from in figure.nodes) || !(edge.to in figure.nodes))
      throw new Error(`Arête illisible « ${text} »`);
    return edge;
  });
}

/** The same edge, whichever way an undirected one is written. */
export const sameEdge = (edge: FigureEdge, key: string) => {
  if (edge.key === key) return true;
  if (edge.directed) return false;
  return key === `${edge.to}-${edge.from}`;
};

/** The figure in words, for screen readers. */
export function describeFigure(figure: GraphFigure): string {
  const vertices = Object.keys(figure.nodes).join(", ");
  const edges = figureEdges(figure)
    .map((edge) => {
      const link = `${edge.from}${edge.directed ? " → " : " – "}${edge.to}`;
      return edge.label ? `${link} (${edge.label})` : link;
    })
    .join(", ");
  const colors = figure.colors
    ? ` Couleurs : ${Object.entries(figure.colors)
        .map(([vertex, color]) => `${vertex} = ${color}`)
        .join(", ")}.`
    : "";
  return `${figure.name ? `${figure.name}. ` : ""}Sommets ${vertices}. ${
    edges ? `Arêtes ${edges}.` : "Aucune arête."
  }${colors}`;
}
