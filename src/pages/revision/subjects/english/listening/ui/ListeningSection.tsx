import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import type { Save } from "../../save/schema";
import { listeningOf } from "../content";
import { LISTENING_PARTS } from "../engine/types";

/** Listening paper on the dashboard: one card per part. */
export default function ListeningSection({ save }: { save: Save }) {
  const { t } = useTranslation();
  const { listening, level } = save.data;
  return (
    <section aria-labelledby="en-listening-title">
      <h2 id="en-listening-title" className="rv-section-title">
        {t("english.listening.title")}
      </h2>
      <p className="rv-section-lead">{t("english.listening.lead")}</p>
      <ul className="rv-parts">
        {LISTENING_PARTS.map((part) => {
          const stats = listening.parts[part];
          const exercises = listeningOf(part, level);
          const done = exercises.filter(
            (exercise) => listening.exercises[exercise.id],
          ).length;
          const rate = stats.answered
            ? Math.round((stats.correct / stats.answered) * 100)
            : null;
          return (
            <li key={part}>
              <Link
                to={`/revisions/english/listening/part/${part}`}
                className="rv-part"
              >
                <span className="rv-part-number">{part}</span>
                <span className="rv-part-name">
                  {t(`english.listening.parts.${part}.name`)}
                </span>
                <span className="rv-part-desc">
                  {t(`english.listening.parts.${part}.desc`)}
                </span>
                <span className="rv-part-meta">
                  {t("english.paper.done", { done, total: exercises.length })}
                  {rate !== null && ` · ${t("english.paper.rate", { rate })}`}
                </span>
                <span className="rv-meter" aria-hidden="true">
                  <span
                    style={{
                      transform: `scaleX(${exercises.length ? done / exercises.length : 0})`,
                    }}
                  />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      {listening.accents.total > 0 && (
        <p className="form-note">
          {t("english.listening.bonus.total", listening.accents)}
        </p>
      )}
    </section>
  );
}
