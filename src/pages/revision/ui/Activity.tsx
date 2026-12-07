import { useTranslation } from "react-i18next";
import { shiftDay } from "../core/dates";
import { xpOn, type AnySave } from "../core/subject";

/** Share of today's XP goal, as a ring. */
export function GoalRing({ value, goal }: { value: number; goal: number }) {
  const share = Math.min(1, value / goal);
  const radius = 26;
  const length = 2 * Math.PI * radius;
  return (
    <svg className="rv-ring" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r={radius} className="rv-ring-track" />
      <circle
        cx="32"
        cy="32"
        r={radius}
        className="rv-ring-value"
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
export function Calendar({ save, today }: { save: AnySave; today: string }) {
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
    <section className="en-calendar" aria-labelledby="rv-calendar-title">
      <h2 id="rv-calendar-title" className="rv-calendar-title">
        {t("revision.calendar.title", { count: active, weeks: WEEKS })}
      </h2>
      <div className="rv-calendar-grid" aria-hidden="true">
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
          const label = `${format.format(new Date(`${day}T00:00:00Z`))} · ${t("revision.calendar.xp", { xp })}`;
          return (
            <span
              key={day}
              className={`rv-day en-day-${level}`}
              title={label}
            />
          );
        })}
      </div>
    </section>
  );
}
