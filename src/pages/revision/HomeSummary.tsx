import { useTranslation } from "react-i18next";
import { tierToday } from "./core/hub";
import { useHub, useToday } from "./core/hooks";
import { CATEGORIES, SUBJECTS } from "./subjects/catalog";
import StreakBadge from "./ui/StreakBadge";
import "./revision.css";

/**
 * Line of the home page section: the overall streak once there is some
 * progress, else what the hub holds. Loaded apart from the home page.
 */
export default function HomeSummary() {
  const { t } = useTranslation();
  const hub = useHub();
  const today = useToday();
  const overall = tierToday(hub, "global", today);

  if (overall.required === 0)
    return (
      <p className="rv-home-summary">
        {t("revision.home.catalog", {
          subjects: SUBJECTS.length,
          categories: CATEGORIES.length,
        })}
      </p>
    );
  return (
    <p className="rv-home-summary">
      <StreakBadge streak={hub.global} today={today} />
      <span>
        {t("revision.overview.today", {
          done: Math.min(overall.done.length, overall.required),
          required: overall.required,
          count: overall.required,
        })}
      </span>
    </p>
  );
}
