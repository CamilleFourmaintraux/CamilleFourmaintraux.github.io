import { useCallback, useMemo, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  faArrowLeft,
  faBookOpen,
  faCircleCheck,
  faClone,
  faFire,
  faFloppyDisk,
  faListCheck,
  faStar,
  faTrophy,
  faTriangleExclamation,
  faSnowflake,
  faGraduationCap,
} from "@fortawesome/free-solid-svg-icons";
import Icon from "@/ui/Icon";
import Page from "@/ui/Page";
import { useStorageOk, useSubject } from "../../core/hooks";
import { streakStatus } from "../../core/streak";
import { GOALS, xpOn, type SubjectModule } from "../../core/subject";
import { findSubject } from "../../subjects/catalog";
import { Calendar, GoalRing } from "../../ui/Activity";
import SaveCenter from "../../ui/SaveCenter";
import SubjectTrail from "../../ui/SubjectTrail";
import {
  dueCards,
  pendingMistakes,
  practiceBadges,
  progress,
  recordCard,
  recordLesson,
  recordReview,
  XP,
  type PracticeData,
  type PracticeSave,
} from "../data";
import { itemId, outlineOf, type Course, type ItemResult } from "../types";
import CardReview from "./CardReview";
import LessonPlayer, { type PlayItem } from "./LessonPlayer";
import { MathText } from "./MathText";
import Rich from "./Rich";
import "../../revision.css";
import "../practice.css";

/** Most mistakes replayed in one go. */
const REVIEW_SIZE = 15;

type Props = {
  module: SubjectModule<PracticeData>;
  course: Course;
};

/**
 * Page of a practice subject. Addresses after its path: lesson/<id>,
 * review (mistakes), cards (flashcards) and save.
 */
export default function PracticeSubject({ module, course }: Props) {
  const { t } = useTranslation();
  const info = findSubject(module.id)!;
  const base = info.path!;
  const { save, update, today } = useSubject(module);
  const stored = useStorageOk();
  const [view, param] = (useParams()["*"] ?? "").split("/").filter(Boolean);

  const items = useMemo(() => {
    const map = new Map<string, PlayItem & { lesson: string }>();
    for (const lesson of course.lessons)
      lesson.items.forEach((item, index) => {
        const id = itemId(lesson.id, index);
        map.set(id, { id, item, lesson: lesson.id });
      });
    return map;
  }, [course]);
  const chapterTitle = (id: string) =>
    course.chapters.find((chapter) => chapter.id === id)?.title ?? "";

  const onLesson = useCallback(
    (lessonId: string, results: ItemResult[]) => {
      const lesson = course.lessons.find((other) => other.id === lessonId);
      if (lesson)
        update((current) => recordLesson(current, lesson, results, today));
    },
    [course, update, today],
  );

  const name = t(`revision.subjects.${module.id}`);
  let title = name;
  let body: ReactNode;
  let isHome = false;
  const lesson =
    view === "lesson"
      ? course.lessons.find((other) => other.id === param)
      : undefined;

  if (lesson) {
    title = lesson.title;
    body = (
      <LessonPlayer
        key={lesson.id}
        intro={lesson.intro}
        items={lesson.items.map((item, index) => ({
          id: itemId(lesson.id, index),
          item,
        }))}
        xpFor={(results) => {
          const right = results.filter((r) => r.correct).length;
          return right * XP.item + (right === results.length ? XP.perfect : 0);
        }}
        onFinish={(results) => onLesson(lesson.id, results)}
        backTo={base}
      />
    );
  } else if (view === "review") {
    title = t("revision.practice.mistakes");
    const play = pendingMistakes(course, save)
      .slice(0, REVIEW_SIZE)
      .flatMap((id) => {
        const found = items.get(id);
        return found ? [{ id, item: found.item }] : [];
      });
    body = (
      <LessonPlayer
        key="review"
        items={play}
        xpFor={(results) => results.filter((r) => r.correct).length * XP.item}
        onFinish={(results) =>
          update((current) =>
            recordReview(
              current,
              results,
              (id) => items.get(id)?.lesson,
              today,
            ),
          )
        }
        backTo={base}
      />
    );
  } else if (view === "cards") {
    title = t("revision.practice.cards");
    body = (
      <CardReview
        cards={dueCards(course, save, today)}
        chapterTitle={chapterTitle}
        onReview={(card, known) =>
          update((current) => recordCard(current, card.id, known, today))
        }
        backTo={base}
      />
    );
  } else if (view === "save") {
    title = t("revision.common.saveTitle");
    body = <SaveCenter scope={{ kind: "subject", id: module.id }} />;
  } else {
    isHome = true;
    body = (
      <Dashboard
        course={course}
        save={save}
        today={today}
        base={base}
        setGoal={(dailyGoal) =>
          update((current) => ({ ...current, settings: { dailyGoal } }))
        }
      />
    );
  }

  const streak = streakStatus(save.streak, today);
  return (
    <Page
      title={title}
      icon={info.icon}
      lead={
        isHome ? (
          <>
            <p>{t(`revision.practice.lead.${module.id}`)}</p>
            <p className="form-note">{t("revision.privacy")}</p>
          </>
        ) : undefined
      }
    >
      <MathText.Provider value={Boolean(course.math)}>
        <div className="revision pr-subject">
          <SubjectTrail subject={module.id} />
          {!isHome && (
            <nav className="rv-topline" aria-label={t("revision.trail")}>
              <Link to={base} className="link-button">
                <Icon icon={faArrowLeft} />
                {name}
              </Link>
              <span
                className={`rv-mini-streak${streak.doneToday ? " is-done" : ""}`}
              >
                <Icon icon={faFire} /> {streak.days}{" "}
                {t("revision.streak.days", { count: streak.days })}
              </span>
            </nav>
          )}
          {!stored && (
            <p className="rv-warning" role="alert">
              <Icon icon={faTriangleExclamation} /> {t("revision.storageError")}
            </p>
          )}
          {body}
        </div>
      </MathText.Provider>
    </Page>
  );
}

function Dashboard({
  course,
  save,
  today,
  base,
  setGoal,
}: {
  course: Course;
  save: PracticeSave;
  today: string;
  base: string;
  setGoal: (goal: number) => void;
}) {
  const { t } = useTranslation();
  const streak = streakStatus(save.streak, today);
  const xpToday = xpOn(save, today);
  const goal = save.settings.dailyGoal;
  const state = progress(outlineOf(course), save);
  const due = dueCards(course, save, today).length;
  const mistakes = pendingMistakes(course, save).length;

  return (
    <div className="rv-dashboard">
      <section className="rv-stats" aria-label={t("revision.practice.stats")}>
        <div className={`rv-stat${streak.doneToday ? " is-done" : ""}`}>
          <Icon icon={faFire} className="rv-stat-icon rv-flame" />
          <p className="rv-stat-value">{streak.days}</p>
          <p className="rv-stat-label">
            {t("revision.common.streak", { count: streak.days })}
          </p>
          {save.streak.freezes > 0 && (
            <p className="rv-stat-extra">
              <Icon icon={faSnowflake} />{" "}
              {t("revision.common.freezes", { count: save.streak.freezes })}
            </p>
          )}
        </div>
        <div className="rv-stat">
          <GoalRing value={xpToday} goal={goal} />
          <p className="rv-stat-label">
            {t("revision.common.today", { xp: xpToday, goal })}
          </p>
          <p className="rv-stat-extra">
            {streak.doneToday
              ? t("revision.common.goalDone")
              : t("revision.common.goalLeft", { xp: goal - xpToday })}
          </p>
        </div>
        <div className="rv-stat">
          <Icon icon={faStar} className="rv-stat-icon" />
          <p className="rv-stat-value">{save.xp.total}</p>
          <p className="rv-stat-label">{t("revision.common.totalXp")}</p>
        </div>
        <div className="rv-stat">
          <Icon icon={faGraduationCap} className="rv-stat-icon" />
          <p className="rv-stat-value">{Math.round(state.share * 100)} %</p>
          <p className="rv-stat-label">
            {t("revision.practice.mastered", {
              lessons: state.mastered,
              cards: state.learnt,
            })}
          </p>
        </div>
      </section>

      <Calendar save={save} today={today} />

      <section className="rv-settings" aria-labelledby="pr-goal-label">
        <div className="rv-setting">
          <p className="rv-setting-label" id="pr-goal-label">
            {t("revision.common.goal")}
          </p>
          <div
            className="rv-chip-row"
            role="group"
            aria-labelledby="pr-goal-label"
          >
            {GOALS.map((item) => (
              <button
                key={item}
                type="button"
                className="chip"
                aria-pressed={item === goal}
                onClick={() => setGoal(item)}
              >
                {t("revision.common.goalValue", { xp: item })}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="rv-cards">
        <Link to={`${base}/cards`} className="rv-card rv-card-rush">
          <Icon icon={faClone} className="rv-card-icon" />
          <span className="rv-card-title">{t("revision.practice.cards")}</span>
          <span>
            {due > 0
              ? t("revision.practice.cardsDue", { count: due })
              : t("revision.practice.cardsNone")}
          </span>
        </Link>
        <Link to={`${base}/review`} className="rv-card">
          <Icon icon={faListCheck} className="rv-card-icon" />
          <span className="rv-card-title">
            {t("revision.practice.mistakes")}
          </span>
          <span>
            {mistakes > 0
              ? t("revision.practice.mistakesCount", { count: mistakes })
              : t("revision.practice.mistakesNone")}
          </span>
        </Link>
        <Link to={`${base}/save`} className="rv-card">
          <Icon icon={faFloppyDisk} className="rv-card-icon" />
          <span className="rv-card-title">
            {t("revision.common.saveTitle")}
          </span>
          <span>{t("revision.common.saveTeaser")}</span>
        </Link>
      </section>

      {course.chapters.map((chapter, number) => {
        const lessons = course.lessons.filter((l) => l.chapter === chapter.id);
        if (lessons.length === 0) return null;
        return (
          <section
            key={chapter.id}
            className="pr-chapter"
            aria-labelledby={`pr-ch-${chapter.id}`}
          >
            <h2 id={`pr-ch-${chapter.id}`} className="rv-section-title">
              <span className="rv-part-number">{number + 1}</span>
              <Rich text={chapter.title} />
            </h2>
            <p className="rv-section-lead">
              <Rich text={chapter.summary} />
            </p>
            <ul className="rv-exercises">
              {lessons.map((lesson) => {
                const record = save.data.lessons[lesson.id];
                return (
                  <li key={lesson.id}>
                    <Link
                      to={`${base}/lesson/${lesson.id}`}
                      className="rv-exercise"
                    >
                      <Icon
                        icon={record ? faCircleCheck : faBookOpen}
                        className="rv-exercise-icon"
                      />
                      <span className="rv-exercise-title">
                        <Rich text={lesson.title} />
                      </span>
                      <span className="rv-exercise-meta">
                        {t(
                          lesson.intro
                            ? "revision.practice.withCourse"
                            : "revision.practice.questions",
                          { count: lesson.items.length },
                        )}
                        {record &&
                          ` · ${t("revision.common.best", {
                            score: Math.round(record.bestScore * 100),
                            attempts: record.attempts,
                          })}`}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}

      <Badges
        save={save}
        ids={practiceBadges(outlineOf(course)).map((b) => b.id)}
      />
    </div>
  );
}

function Badges({ save, ids }: { save: PracticeSave; ids: string[] }) {
  const { t } = useTranslation();
  return (
    <section aria-labelledby="pr-badges-title">
      <h2 id="pr-badges-title" className="rv-section-title">
        {t("revision.common.badges")}
      </h2>
      <ul className="rv-badges">
        {ids.map((id) => {
          const unlocked = save.achievements.includes(id);
          return (
            <li key={id} className={unlocked ? "is-unlocked" : ""}>
              <Icon icon={faTrophy} />
              <span>
                <strong>{t(`revision.practice.badges.${id}.name`)}</strong>
                <span>{t(`revision.practice.badges.${id}.desc`)}</span>
                <span className="sr-only">
                  {" "}
                  (
                  {t(
                    unlocked
                      ? "revision.common.unlocked"
                      : "revision.common.locked",
                  )}
                  )
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
