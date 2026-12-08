import { useId } from "react";
import { describeFigure, figureEdges, sameEdge } from "../figure";
import type { GraphFigure } from "../types";
import Rich from "./Rich";

const UNIT = 56;
const RADIUS = 15;
const PAD = 26;

/** A small drawing of a graph, with its description for screen readers. */
export default function GraphView({ figure }: { figure: GraphFigure }) {
  const marker = useId().replace(/:/g, "");
  const edges = figureEdges(figure);
  const points = Object.values(figure.nodes);
  const xs = points.map(([x]) => x * UNIT);
  const ys = points.map(([, y]) => y * UNIT);
  const minX = Math.min(...xs) - PAD;
  const minY = Math.min(...ys) - PAD;
  const width = Math.max(...xs) - minX + PAD;
  const height = Math.max(...ys) - minY + PAD;
  const at = (id: string) => {
    const [x, y] = figure.nodes[id];
    return [x * UNIT, y * UNIT];
  };
  const is = (list: string[] | undefined, index: number) =>
    (list ?? []).some((item) => sameEdge(edges[index], item.split(" ")[0]));
  const keys = new Set(edges.map((edge) => edge.key));

  return (
    <figure className="pr-graph">
      <svg
        viewBox={`${minX} ${minY} ${width} ${height}`}
        width={width}
        height={height}
        role="img"
        aria-label={describeFigure(figure)}
      >
        <defs>
          <marker
            id={marker}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="11"
            markerHeight="11"
            markerUnits="userSpaceOnUse"
            orient="auto-start-reverse"
          >
            <path d="M0,0 L10,5 L0,10 z" className="pr-graph-arrow" />
          </marker>
        </defs>
        {edges.map((edge, index) => {
          const [x1, y1] = at(edge.from);
          const [x2, y2] = at(edge.to);
          const length = Math.hypot(x2 - x1, y2 - y1) || 1;
          const ux = (x2 - x1) / length;
          const uy = (y2 - y1) / length;
          // Two opposite arcs are drawn as two curves.
          const twin = edge.directed && keys.has(`${edge.to}>${edge.from}`);
          const bend = twin ? 14 : 0;
          const nx = -uy * bend;
          const ny = ux * bend;
          const sx = x1 + ux * RADIUS + nx * 0.4;
          const sy = y1 + uy * RADIUS + ny * 0.4;
          const ex = x2 - ux * (RADIUS + (edge.directed ? 2 : 0)) + nx * 0.4;
          const ey = y2 - uy * (RADIUS + (edge.directed ? 2 : 0)) + ny * 0.4;
          const cx = (x1 + x2) / 2 + nx;
          const cy = (y1 + y2) / 2 + ny;
          const classes = ["pr-graph-edge"];
          if (is(figure.bold, index)) classes.push("is-bold");
          if (is(figure.dashed, index)) classes.push("is-dashed");
          // The label sits beside the middle of the edge.
          const side = twin ? 1.9 : 1;
          const lx = (x1 + x2) / 2 + (nx || -uy * 10) * side;
          const ly = (y1 + y2) / 2 + (ny || ux * 10) * side;
          return (
            <g key={index}>
              <path
                d={`M${sx},${sy} Q${cx},${cy} ${ex},${ey}`}
                className={classes.join(" ")}
                markerEnd={edge.directed ? `url(#${marker})` : undefined}
              />
              {edge.label && (
                <text
                  x={lx}
                  y={ly}
                  className="pr-graph-label"
                  textAnchor="middle"
                  dominantBaseline="middle"
                >
                  {edge.label}
                </text>
              )}
            </g>
          );
        })}
        {Object.keys(figure.nodes).map((id) => {
          const [x, y] = at(id);
          const color = figure.colors?.[id];
          const classes = ["pr-graph-node"];
          if (color) classes.push(`is-color-${color}`);
          if (figure.ringed?.includes(id)) classes.push("is-ringed");
          return (
            <g key={id}>
              <circle cx={x} cy={y} r={RADIUS} className={classes.join(" ")} />
              <text
                x={x}
                y={y}
                className="pr-graph-name"
                textAnchor="middle"
                dominantBaseline="central"
              >
                {id}
              </text>
              {color && (
                <text
                  x={x + RADIUS * 0.85}
                  y={y - RADIUS * 0.85}
                  className="pr-graph-color"
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  {color}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      {figure.name && (
        <figcaption>
          <Rich text={figure.name} />
        </figcaption>
      )}
    </figure>
  );
}
