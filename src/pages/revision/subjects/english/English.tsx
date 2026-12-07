import { useCallback, useState, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  faArrowLeft,
  faBookOpen,
  faCircleCheck,
  faFire,
  faLanguage,
  faTriangleExclamation,
} from "@fortawesome/free-solid-svg-icons";
import Icon from "@/ui/Icon";
import Page from "@/ui/Page";
import { exercisesOf, findExercise } from "./content";
import { itemCount } from "./engine/grade";
import type { RushState } from "./engine/rush";
import { PARTS, type Exercise, type PartId, type Result } from "./engine/types";
import { useStorageOk, useSubject } from "../../core/hooks";
import { streakStatus } from "../../core/streak";
import SaveCenter from "../../ui/SaveCenter";
import SubjectTrail from "../../ui/SubjectTrail";
import { englishModule } from "./module";
import { recordExercise, recordListening, recordRush } from "./save/progress";
import { findListening } from "./listening/content";
import {
  LISTENING_PARTS,
  type ListeningExercise,
  type ListeningPart,
} from "./listening/engine/types";
import ListeningPlayer from "./listening/ui/ListeningPlayer";
import ListeningPartView from "./listening/ui/ListeningPartView";
import { listeningItemCount } from "./listening/engine/listening";
import type { Save } from "./save/schema";
import Dashboard from "./ui/Dashboard";
import Player, { type Mode } from "./ui/Player";
import Rush from "./ui/Rush";
import VoiceLab from "./listening/ui/VoiceLab";
import "../../revision.css";
import "./english.css";

/**
 * English Training, the first subject of the study hub: exam practice that
 * keeps its progress in the browser. Addresses: /revisions/english,
 * /revisions/english/part/3, /revisions/english/exercise/<id>,
 * /revisions/english/rush and /revisions/english/save. The voice lab of the
 * listening, /revisions/english/voices, has no link: its address is typed.
 */
export default function English() {
  const { t } = useTranslation();
  const { save, update, today } = useSubject(englishModule);
  const stored = useStorageOk();
  const path = (useParams()["*"] ?? "").split("/").filter(Boolean);

  const onResult = useCallback(
    (exercise: Exercise, result: Result) =>
      update((current) => recordExercise(current, exercise, result, today)),
    [update, today],
  );
  const onListening = useCallback(
    (
      exercise: ListeningExercise,
      result: Result,
      bonus: { right: number; total: number },
    ) =>
      update((current) =>
        recordListening(current, exercise, result, bonus, today),
      ),
    [update, today],
  );
  const onRush = useCallback(
    (state: RushState) =>
      update((current) => recordRush(current, state, today)),
    [update, today],
  );

  let title = t("english.title");
  let body: ReactNode;
  let isHome = false;
  const [view, param] = path;
  const part = Number(param) as PartId;
  const exercise = view === "exercise" ? findExercise(param ?? "") : undefined;
  // /revisions/english/listening/part/2, /revisions/english/listening/exercise/<id>
  const [, listeningView, listeningParam] = path;
  const listeningPart = Number(listeningParam) as ListeningPart;
  const listening =
    view === "listening" && listeningView === "exercise"
      ? findListening(listeningParam ?? "")
      : undefined;

  if (view === "part" && PARTS.includes(part)) {
    title = t("english.partTitle", {
      part,
      name: t(`english.parts.${part}.name`),
    });
    body = <PartView part={part} save={save} />;
  } else if (exercise) {
    title = exercise.title;
    body = (
      <ExerciseView key={exercise.id} exercise={exercise} onResult={onResult} />
    );
  } else if (view === "rush") {
    title = t("english.rush.title");
    body = <Rush best={save.data.rush.best} onFinish={onRush} />;
  } else if (
    view === "listening" &&
    listeningView === "part" &&
    LISTENING_PARTS.includes(listeningPart)
  ) {
    title = t("english.listening.partTitle", {
      part: listeningPart,
      name: t(`english.listening.parts.${listeningPart}.name`),
    });
    body = <ListeningPartView part={listeningPart} save={save} />;
  } else if (listening) {
    title = listening.title;
    body = (
      <ListeningExerciseView
        key={listening.id}
        exercise={listening}
        onResult={onListening}
      />
    );
  } else if (view === "voices") {
    title = t("english.voiceLab.title");
    body = <VoiceLab />;
  } else if (view === "save") {
    title = t("english.saveView.title");
    body = <SaveCenter scope={{ kind: "subject", id: englishModule.id }} />;
  } else {
    isHome = true;
    body = (
      <Dashboard
        save={save}
        today={today}
        setLevel={(level) =>
          update((current) => ({
            ...current,
            data: { ...current.data, level },
          }))
        }
        setGoal={(dailyGoal) =>
          update((current) => ({
            ...current,
            settings: { ...current.settings, dailyGoal },
          }))
        }
      />
    );
  }

  const streak = streakStatus(save.streak, today);

  return (
    <Page
      title={title}
      icon={faLanguage}
      lead={
        isHome ? (
          <>
            <p>{t("english.lead")}</p>
            <p className="form-note">{t("english.privacy")}</p>
          </>
        ) : undefined
      }
    >
      <div className="english">
        <SubjectTrail subject={englishModule.id} />
        {!isHome && (
          <nav className="rv-topline" aria-label={t("english.nav.label")}>
            <Link
              to={
                exercise
                  ? `/revisions/english/part/${exercise.part}`
                  : listening
                    ? `/revisions/english/listening/part/${listening.part}`
                    : "/revisions/english"
              }
              className="link-button"
            >
              <Icon icon={faArrowLeft} />
              {exercise
                ? t("english.nav.backPart", { part: exercise.part })
                : listening
                  ? t("english.listening.backPart", { part: listening.part })
                  : t("english.nav.home")}
            </Link>
            <span
              className={`rv-mini-streak${streak.doneToday ? " is-done" : ""}`}
            >
              <Icon icon={faFire} /> {streak.days}{" "}
              {t("english.stats.streak", { count: streak.days })}
            </span>
          </nav>
        )}
        {!stored && (
          <p className="rv-warning" role="alert">
            <Icon icon={faTriangleExclamation} /> {t("english.storageError")}
          </p>
        )}
        {body}
      </div>
    </Page>
  );
}

function PartView({ part, save }: { part: PartId; save: Save }) {
  const { t } = useTranslation();
  const exercises = exercisesOf(part, save.data.level);
  return (
    <div className="en-part-view">
      <p className="rv-section-lead">{t(`english.parts.${part}.long`)}</p>
      <p className="rv-tip">
        <strong>{t("english.tip")}</strong> {t(`english.parts.${part}.tip`)}
      </p>
      {exercises.length === 0 ? (
        <p>{t("english.noExercise")}</p>
      ) : (
        <ul className="rv-exercises">
          {exercises.map((exercise) => {
            const record = save.data.exercises[exercise.id];
            return (
              <li key={exercise.id}>
                <Link
                  to={`/revisions/english/exercise/${exercise.id}`}
                  className="rv-exercise"
                >
                  <Icon
                    icon={record ? faCircleCheck : faBookOpen}
                    className="en-exercise-icon"
                  />
                  <span className="rv-exercise-title">{exercise.title}</span>
                  <span className="rv-exercise-meta">
                    {exercise.level} ·{" "}
                    {t("english.items", { count: itemCount(exercise) })}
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

function ExerciseView({
  exercise,
  onResult,
}: {
  exercise: Exercise;
  onResult: (exercise: Exercise, result: Result) => void;
}) {
  const { t } = useTranslation();
  const [mode, setMode] = useState<Mode | null>(null);

  if (!mode) {
    return (
      <div className="en-mode">
        <p className="rv-section-lead">
          {t("english.partTitle", {
            part: exercise.part,
            name: t(`english.parts.${exercise.part}.name`),
          })}
          {" · "}
          {t("english.items", { count: itemCount(exercise) })}
        </p>
        <p>{t("english.mode.question")}</p>
        <div className="rv-cards">
          <button
            type="button"
            className="rv-card"
            onClick={() => setMode("practice")}
          >
            <span className="rv-card-title">{t("english.mode.practice")}</span>
            <span>{t("english.mode.practiceText")}</span>
          </button>
          <button
            type="button"
            className="rv-card"
            onClick={() => setMode("exam")}
          >
            <span className="rv-card-title">{t("english.mode.exam")}</span>
            <span>{t("english.mode.examText")}</span>
          </button>
        </div>
      </div>
    );
  }
  return (
    <Player
      exercise={exercise}
      mode={mode}
      onResult={(result) => onResult(exercise, result)}
    />
  );
}

function ListeningExerciseView({
  exercise,
  onResult,
}: {
  exercise: ListeningExercise;
  onResult: (
    exercise: ListeningExercise,
    result: Result,
    bonus: { right: number; total: number },
  ) => void;
}) {
  const { t } = useTranslation();
  const [mode, setMode] = useState<Mode | null>(null);

  if (!mode) {
    return (
      <div className="en-mode">
        <p className="rv-section-lead">
          {t("english.listening.partTitle", {
            part: exercise.part,
            name: t(`english.listening.parts.${exercise.part}.name`),
          })}
          {" · "}
          {t("english.items", { count: listeningItemCount(exercise) })}
        </p>
        <p>{t("english.mode.question")}</p>
        <div className="rv-cards">
          <button
            type="button"
            className="rv-card"
            onClick={() => setMode("practice")}
          >
            <span className="rv-card-title">{t("english.mode.practice")}</span>
            <span>{t("english.listening.practiceText")}</span>
          </button>
          <button
            type="button"
            className="rv-card"
            onClick={() => setMode("exam")}
          >
            <span className="rv-card-title">{t("english.mode.exam")}</span>
            <span>{t("english.listening.examText")}</span>
          </button>
        </div>
      </div>
    );
  }
  return (
    <ListeningPlayer
      exercise={exercise}
      mode={mode}
      onResult={(result, bonus) => onResult(exercise, result, bonus)}
    />
  );
}
