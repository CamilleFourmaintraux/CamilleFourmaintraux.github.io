import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { faBookOpen, faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import Icon from "@/ui/Icon";
import type { Save } from "../../save/schema";
import { listeningOf } from "../content";
import { listeningItemCount } from "../engine/listening";
import type { ListeningPart } from "../engine/types";

/** Exercises of one part of the Listening paper. */
export default function ListeningPartView({
  part,
  save,
}: {
  part: ListeningPart;
  save: Save;
}) {
  const { t } = useTranslation();
  const exercises = listeningOf(part, save.data.level);
  return (
    <div className="en-part-view">
      <p className="rv-section-lead">
        {t(`english.listening.parts.${part}.long`)}
      </p>
      <p className="rv-tip">
        <strong>{t("english.tip")}</strong>{" "}
        {t(`english.listening.parts.${part}.tip`)}
      </p>
      {exercises.length === 0 ? (
        <p>{t("english.noExercise")}</p>
      ) : (
        <ul className="rv-exercises">
          {exercises.map((exercise) => {
            const record = save.data.listening.exercises[exercise.id];
            return (
              <li key={exercise.id}>
                <Link
                  to={`/revisions/english/listening/exercise/${exercise.id}`}
                  className="rv-exercise"
                >
                  <Icon
                    icon={record ? faCircleCheck : faBookOpen}
                    className="en-exercise-icon"
                  />
                  <span className="rv-exercise-title">{exercise.title}</span>
                  <span className="rv-exercise-meta">
                    {exercise.level} ·{" "}
                    {t("english.items", {
                      count: listeningItemCount(exercise),
                    })}
                    {record &&
                      ` · ${t("english.best", { score: Math.round(record.bestScore * 100), attempts: record.attempts })}`}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
