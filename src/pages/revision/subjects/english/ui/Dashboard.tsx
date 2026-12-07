import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  faBolt,
  faFire,
  faFloppyDisk,
  faSnowflake,
  faStar,
  faTrophy,
} from "@fortawesome/free-solid-svg-icons";
import Icon from "@/ui/Icon";
import { exercisesOf } from "../content";
import { AVAILABLE_LEVELS, LEVELS, PARTS, type Level } from "../engine/types";
import { ACHIEVEMENTS } from "../save/progress";
import { shiftDay } from "../../../core/dates";
import { streakStatus } from "../../../core/streak";
import { GOALS, xpOn } from "../../../core/subject";
import type { Save } from "../save/schema";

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
    <div className="en-dashboard">
      <section className="en-stats" aria-label={t("english.stats.label")}>
        <div className={`en-stat${streak.doneToday ? " is-done" : ""}`}>
          <Icon icon={faFire} className="en-stat-icon en-flame" />
          <p className="en-stat-value">{streak.days}</p>
          <p className="en-stat-label">
            {t("english.stats.streak", { count: streak.days })}
          </p>
          {save.streak.freezes > 0 && (
            <p className="en-stat-extra">
              <Icon icon={faSnowflake} />{" "}
              {t("english.stats.freezes", { count: save.streak.freezes })}
            </p>
          )}
        </div>
        <div className="en-stat">
          <GoalRing value={xpToday} goal={goal} />
          <p className="en-stat-label">
            {t("english.stats.today", { xp: xpToday, goal })}
          </p>
          <p className="en-stat-extra">
            {streak.doneToday
              ? t("english.stats.goalDone")
              : t("english.stats.goalLeft", { xp: goal - xpToday })}
          </p>
        </div>
        <div className="en-stat">
          <Icon icon={faStar} className="en-stat-icon" />
          <p className="en-stat-value">{save.xp.total}</p>
          <p className="en-stat-label">{t("english.stats.totalXp")}</p>
        </div>
        <div className="en-stat">
          <Icon icon={faTrophy} className="en-stat-icon" />
          <p className="en-stat-value">{save.data.rush.best[0]?.score ?? 0}</p>
          <p className="en-stat-label">{t("english.stats.bestRush")}</p>
        </div>
      </section>

      <Calendar save={save} today={today} />

      <section className="en-settings" aria-labelledby="en-settings-title">
        <h2 id="en-settings-title" className="sr-only">
          {t("english.settings.title")}
        </h2>
        <div className="en-setting">
          <p className="en-setting-label" id="en-level-label">
            {t("english.settings.level")}
          </p>
          <div
            className="en-chip-row"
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
        <div className="en-setting">
          <p className="en-setting-label" id="en-goal-label">
            {t("english.settings.goal")}
          </p>
          <div
            className="en-chip-row"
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
        <h2 id="en-paper-title" className="en-section-title">
          {t("english.paper.title")}
        </h2>
        <p className="en-section-lead">{t("english.paper.lead")}</p>
        <ul className="en-parts">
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
                  className="en-part"
                >
                  <span className="en-part-number">{part}</span>
                  <span className="en-part-name">
                    {t(`english.parts.${part}.name`)}
                  </span>
                  <span className="en-part-desc">
                    {t(`english.parts.${part}.desc`)}
                  </span>
                  <span className="en-part-meta">
                    {t("english.paper.done", { done, total: exercises.length })}
                    {rate !== null && ` · ${t("english.paper.rate", { rate })}`}
                  </span>
                  <span className="en-meter" aria-hidden="true">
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

      <section className="en-cards">
        <Link to="/revisions/english/rush" className="en-card en-card-rush">
          <Icon icon={faBolt} className="en-card-icon" />
          <span className="en-card-title">{t("english.rush.title")}</span>
          <span>{t("english.rush.teaser")}</span>
        </Link>
        <Link to="/revisions/english/save" className="en-card">
          <Icon icon={faFloppyDisk} className="en-card-icon" />
          <span className="en-card-title">{t("english.saveView.title")}</span>
          <span>{t("english.saveView.teaser")}</span>
        </Link>
      </section>

      <section aria-labelledby="en-badges-title">
        <h2 id="en-badges-title" className="en-section-title">
          {t("english.badges.title")}
        </h2>
        <ul className="en-badges">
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

function GoalRing({ value, goal }: { value: number; goal: number }) {
  const share = Math.min(1, value / goal);
  const radius = 26;
  const length = 2 * Math.PI * radius;
  return (
    <svg className="en-ring" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r={radius} className="en-ring-track" />
      <circle
        cx="32"
        cy="32"
        r={radius}
        className="en-ring-value"
        strokeDasharray={length}
        strokeDashoffset={length * (1 - share)}
      />
      <text x="32" y="37" textAnchor="middle">
        {Math.round(share * 100)}%
      </text>
    </svg>
  );
}

const WEEKS = 12;

/** The last 12 weeks, one square per day, darker with more XP. */
function Calendar({ save, today }: { save: Save; today: string }) {
  const { t, i18n } = useTranslation();
  const days = Array.from({ length: WEEKS * 7 }, (_, index) =>
    shiftDay(today, index - WEEKS * 7 + 1),
  );
  const format = new Intl.DateTimeFormat(i18n.language, {
    dateStyle: "medium",
    timeZone: "UTC",
  });
  const goal = save.settings.dailyGoal;
  const active = days.filter((day) => xpOn(save, day) > 0).length;
  return (
    <section className="en-calendar" aria-labelledby="en-calendar-title">
      <h2 id="en-calendar-title" className="en-calendar-title">
        {t("english.calendar.title", { count: active, weeks: WEEKS })}
      </h2>
      <div className="en-calendar-grid" aria-hidden="true">
        {days.map((day) => {
          const xp = xpOn(save, day);
          const level =
            xp === 0
              ? 0
              : xp < goal / 2
                ? 1
                : xp < goal
                  ? 2
                  : xp < goal * 2
                    ? 3
                    : 4;
          const label = `${format.format(new Date(`${day}T00:00:00Z`))} · ${t("english.calendar.xp", { xp })}`;
          return (
            <span
              key={day}
              className={`en-day en-day-${level}`}
              title={label}
            />
          );
        })}
      </div>
    </section>
  );
}
