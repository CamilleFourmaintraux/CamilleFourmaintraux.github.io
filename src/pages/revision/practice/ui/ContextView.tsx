import { useTranslation } from "react-i18next";
import type { Context, GraphFigure } from "../types";
import GraphView from "./GraphView";
import Rich from "./Rich";

/** Code and tables shown with a question. */
export default function ContextView({ context }: { context?: Context }) {
  const { t } = useTranslation();
  if (!context) return null;
  return (
    <div className="pr-context">
      {context.tables && (
        <div className="pr-tables">
          {context.tables.map((table) => (
            <div key={table.name} className="pr-table-wrap">
              <table className="pr-table">
                <caption>
                  <Rich text={table.name} />
                </caption>
                <thead>
                  <tr>
                    {table.columns.map((column) => (
                      <th key={column} scope="col">
                        <Rich text={column} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {table.rows.map((row, index) => (
                    <tr key={index}>
                      {row.map((value, column) => (
                        <td key={column}>
                          {value === null ? (
                            <span className="pr-null">NULL</span>
                          ) : (
                            <Rich text={String(value)} />
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      )}
      {context.graphs && <GraphList graphs={context.graphs} />}
      {context.code && (
        <pre className="pr-code" aria-label={t("revision.practice.code")}>
          <code>{context.code}</code>
        </pre>
      )}
    </div>
  );
}

/** Drawings of graphs side by side, such as G and its complement. */
export function GraphList({ graphs }: { graphs: GraphFigure[] }) {
  return (
    <div className="pr-graphs">
      {graphs.map((figure, index) => (
        <GraphView key={index} figure={figure} />
      ))}
    </div>
  );
}
