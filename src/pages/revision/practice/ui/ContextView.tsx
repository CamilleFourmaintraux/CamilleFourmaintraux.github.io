import { useTranslation } from "react-i18next";
import type { Context } from "../types";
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
      {context.code && (
        <pre className="pr-code" aria-label={t("revision.practice.code")}>
          <code>{context.code}</code>
        </pre>
      )}
    </div>
  );
}
