import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  faBolt,
  faFire,
  faFloppyDisk,
  faHeadphones,
  faSnowflake,
  faStar,
  faTrophy,
} from "@fortawesome/free-solid-svg-icons";
import Icon from "@/ui/Icon";
import { exercisesOf } from "../content";
import { AVAILABLE_LEVELS, LEVELS, PARTS, type Level } from "../engine/types";
import { ACHIEVEMENTS } from "../save/progress";
import { streakStatus } from "../../../core/streak";
import { GOALS, xpOn } from "../../../core/subject";
import { Calendar, GoalRing } from "../../../ui/Activity";
import type { Save } from "../save/schema";
import ListeningSection from "../listening/ui/ListeningSection";

type Props = {
  save: Save;
  today: string;
  setLevel: (level: Level) => void;
  setGoal: (goal: number) => void;
};

export default function Dashboard({ save, today, setLevel, setGoal }: Props) {
  const { t } = useTranslation();
  const streak = streakStatus(save.streak, today);
  const xpToday = xpOn(save, today);
  const goal = save.settings.dailyGoal;
  const level = save.data.level;

  return (
    <div className="rv-dashboard">
      <section className="rv-stats" aria-label={t("english.stats.label")}>
        <div className={`rv-stat${streak.doneToday ? " is-done" : ""}`}>
          <Icon icon={faFire} className="rv-stat-icon rv-flame" />
          <p className="rv-stat-value">{streak.days}</p>
          <p className="rv-stat-label">
            {t("english.stats.streak", { count: streak.days })}
          </p>
          {save.streak.freezes > 0 && (
            <p className="rv-stat-extra">
              <Icon icon={faSnowflake} />{" "}
              {t("english.stats.freezes", { count: save.streak.freezes })}
            </p>
          )}
        </div>
        <div className="rv-stat">
          <GoalRing value={xpToday} goal={goal} />
          <p className="rv-stat-label">
            {t("english.stats.today", { xp: xpToday, goal })}
          </p>
          <p className="rv-stat-extra">
            {streak.doneToday
              ? t("english.stats.goalDone")
              : t("english.stats.goalLeft", { xp: goal - xpToday })}
          </p>
        </div>
        <div className="rv-stat">
          <Icon icon={faStar} className="rv-stat-icon" />
          <p className="rv-stat-value">{save.xp.total}</p>
          <p className="rv-stat-label">{t("english.stats.totalXp")}</p>
        </div>
        <div className="rv-stat">
          <Icon icon={faTrophy} className="rv-stat-icon" />
          <p className="rv-stat-value">{save.data.rush.best[0]?.score ?? 0}</p>
          <p className="rv-stat-label">{t("english.stats.bestRush")}</p>
        </div>
      </section>

      <Calendar save={save} today={today} />

      <section className="rv-settings" aria-labelledby="en-settings-title">
        <h2 id="en-settings-title" className="sr-only">
          {t("english.settings.title")}
        </h2>
        <div className="rv-setting">
          <p className="rv-setting-label" id="en-level-label">
            {t("english.settings.level")}
          </p>
          <div
            className="rv-chip-row"
            role="group"
            aria-labelledby="en-level-label"
          >
            {LEVELS.map((item) => {
              const available = AVAILABLE_LEVELS.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  className="chip"
                  aria-pressed={item === level}
                  disabled={!available}
                  title={available ? undefined : t("english.settings.soon")}
                  onClick={() => setLevel(item)}
                >
                  {item}
                  {!available && (
                    <span className="sr-only">
                      {" "}
                      ({t("english.settings.soon")})
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
        <div className="rv-setting">
          <p className="rv-setting-label" id="en-goal-label">
            {t("english.settings.goal")}
          </p>
          <div
            className="rv-chip-row"
            role="group"
            aria-labelledby="en-goal-label"
          >
            {GOALS.map((item) => (
              <button
                key={item}
                type="button"
                className="chip"
                aria-pressed={item === goal}
                onClick={() => setGoal(item)}
              >
                {t("english.settings.goalValue", { xp: item })}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="en-paper-title">
        <h2 id="en-paper-title" className="rv-section-title">
          {t("english.paper.title")}
        </h2>
        <p className="rv-section-lead">{t("english.paper.lead")}</p>
        <ul className="rv-parts">
          {PARTS.map((part) => {
            const stats = save.data.parts[part];
            const exercises = exercisesOf(part, level);
            const done = exercises.filter(
              (exercise) => save.data.exercises[exercise.id],
            ).length;
            const rate = stats.answered
              ? Math.round((stats.correct / stats.answered) * 100)
              : null;
            return (
              <li key={part}>
                <Link
                  to={`/revisions/english/part/${part}`}
                  className="rv-part"
                >
                  <span className="rv-part-number">{part}</span>
                  <span className="rv-part-name">
                    {t(`english.parts.${part}.name`)}
                  </span>
                  <span className="rv-part-desc">
                    {t(`english.parts.${part}.desc`)}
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
      </section>

      <ListeningSection save={save} />

      <section className="rv-cards">
        <Link to="/revisions/english/rush" className="rv-card rv-card-rush">
          <Icon icon={faBolt} className="rv-card-icon" />
          <span className="rv-card-title">{t("english.rush.title")}</span>
          <span>{t("english.rush.teaser")}</span>
        </Link>
        <Link to="/revisions/english/voices" className="rv-card">
          <Icon icon={faHeadphones} className="rv-card-icon" />
          <span className="rv-card-title">{t("english.voiceLab.title")}</span>
          <span>{t("english.voiceLab.teaser")}</span>
        </Link>
        <Link to="/revisions/english/save" className="rv-card">
          <Icon icon={faFloppyDisk} className="rv-card-icon" />
          <span className="rv-card-title">{t("english.saveView.title")}</span>
          <span>{t("english.saveView.teaser")}</span>
        </Link>
      </section>

      <section aria-labelledby="en-badges-title">
        <h2 id="en-badges-title" className="rv-section-title">
          {t("english.badges.title")}
        </h2>
        <ul className="rv-badges">
          {ACHIEVEMENTS.map((badge) => {
            const unlocked = save.achievements.includes(badge.id);
            return (
              <li key={badge.id} className={unlocked ? "is-unlocked" : ""}>
                <Icon icon={faTrophy} />
                <span>
                  <strong>{t(`english.badges.${badge.id}.name`)}</strong>
                  <span>{t(`english.badges.${badge.id}.desc`)}</span>
                  <span className="sr-only">
                    {" "}
                    (
                    {t(
                      unlocked
                        ? "english.badges.unlocked"
                        : "english.badges.locked",
                    )}
                    )
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
