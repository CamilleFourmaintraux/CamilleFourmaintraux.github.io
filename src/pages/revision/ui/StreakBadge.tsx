import { useTranslation } from "react-i18next";
import { faFire, faSnowflake } from "@fortawesome/free-solid-svg-icons";
import Icon from "@/ui/Icon";
import { streakStatus, type Streak } from "../core/streak";

/** Flame with the days of a streak, lit once today's goal is reached. */
export default function StreakBadge({
  streak,
  today,
  large,
}: {
  streak: Streak;
  today: string;
  large?: boolean;
}) {
  const { t } = useTranslation();
  const status = streakStatus(streak, today);
  return (
    <span
      className={`rv-streak${status.doneToday ? " is-done" : ""}${large ? " is-large" : ""}`}
    >
      <Icon icon={faFire} className="rv-flame" />
      <span className="rv-streak-days">{status.days}</span>
      <span className="rv-streak-label">
        {t("revision.streak.days", { count: status.days })}
      </span>
      {streak.freezes > 0 && status.alive && (
        <span
          className="rv-streak-freezes"
          title={t("revision.streak.freezes", { count: streak.freezes })}
        >
          <Icon icon={faSnowflake} />
          <span className="sr-only">
            {t("revision.streak.freezes", { count: streak.freezes })}
          </span>
          <span aria-hidden="true">{streak.freezes}</span>
        </span>
      )}
    </span>
  );
}
