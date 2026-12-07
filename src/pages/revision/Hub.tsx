import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  faFloppyDisk,
  faSliders,
  faStar as faFollowed,
} from "@fortawesome/free-solid-svg-icons";
import Icon from "@/ui/Icon";
import { setFollowed, tierToday, type HubSave } from "./core/hub";
import { useHub, useStorageVersion, useToday } from "./core/hooks";
import { getSubject, setHub } from "./core/storage";
import { xpOn } from "./core/subject";
import {
  CATEGORIES,
  CATEGORY_ICONS,
  isAvailable,
  subjectsOf,
  type CategoryId,
  type SubjectInfo,
} from "./subjects/catalog";
import { findModule } from "./subjects/modules";
import StreakBadge from "./ui/StreakBadge";

/** The hub: overall streak, then every subject sorted by category. */
export default function Hub() {
  const { t } = useTranslation();
  const hub = useHub();
  const today = useToday();
  const [mine, setMine] = useState(false);
  const overall = tierToday(hub, "global", today);

  return (
    <div className="rv-hub">
      <section className="rv-overview" aria-labelledby="rv-overview-title">
        <h2 id="rv-overview-title" className="sr-only">
          {t("revision.overview.title")}
        </h2>
        <div className="rv-overview-streak">
          <StreakBadge streak={hub.global} today={today} large />
          <p className="rv-overview-label">{t("revision.overview.streak")}</p>
          <p className="rv-overview-today">
            {overall.required === 0
              ? t("revision.overview.none")
              : t("revision.overview.today", {
                  done: Math.min(overall.done.length, overall.required),
                  required: overall.required,
                  count: overall.required,
                })}
          </p>
        </div>
        <div className="rv-overview-actions">
          <Link to="/revisions/settings" className="button">
            <Icon icon={faSliders} />
            {t("revision.settings.title")}
          </Link>
          <Link to="/revisions/saves" className="button">
            <Icon icon={faFloppyDisk} />
            {t("revision.saves.all.title")}
          </Link>
        </div>
      </section>

      <div
        className="rv-chip-row rv-filter"
        role="group"
        aria-label={t("revision.filter.label")}
      >
        <button
          type="button"
          className="chip"
          aria-pressed={!mine}
          onClick={() => setMine(false)}
        >
          {t("revision.filter.all")}
        </button>
        <button
          type="button"
          className="chip"
          aria-pressed={mine}
          onClick={() => setMine(true)}
        >
          {t("revision.filter.mine")}
        </button>
      </div>

      {CATEGORIES.map((category) => (
        <CategorySection
          key={category}
          category={category}
          hub={hub}
          today={today}
          mine={mine}
        />
      ))}
    </div>
  );
}

function CategorySection({
  category,
  hub,
  today,
  mine,
}: {
  category: CategoryId;
  hub: HubSave;
  today: string;
  mine: boolean;
}) {
  const { t } = useTranslation();
  const state = tierToday(hub, category, today);
  const subjects = subjectsOf(category).filter(
    (subject) => !mine || hub.followed.includes(subject.id),
  );
  if (subjects.length === 0) return null;
  const groups = [...new Set(subjects.map((subject) => subject.group))];
  const titleId = `rv-cat-${category}`;

  return (
    <section className="rv-category" id={category} aria-labelledby={titleId}>
      <header className="rv-category-head">
        <h2 id={titleId} className="rv-category-title">
          <Icon icon={CATEGORY_ICONS[category]} />
          {t(`revision.categories.${category}`)}
        </h2>
        {state.required > 0 && (
          <>
            <StreakBadge streak={hub.categories[category]} today={today} />
            <span className="rv-category-today">
              {t("revision.category.today", {
                done: Math.min(state.done.length, state.required),
                required: state.required,
                count: state.required,
              })}
            </span>
          </>
        )}
        <Link to={`/revisions/saves/${category}`} className="link-button">
          <Icon icon={faFloppyDisk} />
          {t("revision.category.saves")}
        </Link>
      </header>
      {groups.map((group) => (
        <div key={group ?? "-"} className="rv-group">
          {group && (
            <h3 className="rv-group-title">{t(`revision.groups.${group}`)}</h3>
          )}
          <ul className="rv-subjects">
            {subjects
              .filter((subject) => subject.group === group)
              .map((subject) => (
                <li key={subject.id}>
                  <SubjectCard subject={subject} hub={hub} today={today} />
                </li>
              ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

function SubjectCard({
  subject,
  hub,
  today,
}: {
  subject: SubjectInfo;
  hub: HubSave;
  today: string;
}) {
  const { t } = useTranslation();
  useStorageVersion();
  const name = t(`revision.subjects.${subject.id}`);
  const module = findModule(subject.id);

  if (!isAvailable(subject) || !module) {
    return (
      <div className="rv-subject is-soon">
        <Icon icon={subject.icon} className="rv-subject-icon" />
        <span className="rv-subject-name">{name}</span>
        <span className="badge">{t("revision.soon")}</span>
      </div>
    );
  }

  const save = getSubject(module);
  const progress = module.progress(save);
  const percent = Math.round(progress.share * 100);
  const followed = hub.followed.includes(subject.id);
  const xp = xpOn(save, today);
  const goal = save.settings.dailyGoal;

  return (
    <div className={`rv-subject${followed ? " is-followed" : ""}`}>
      <Icon icon={subject.icon} className="rv-subject-icon" />
      <Link to={subject.path!} className="rv-subject-name rv-stretched">
        {name}
      </Link>
      <button
        type="button"
        className="icon-button rv-follow"
        aria-pressed={followed}
        aria-label={t("revision.follow", { name })}
        title={t(followed ? "revision.followed" : "revision.notFollowed")}
        onClick={() => setHub(setFollowed(hub, subject.id, !followed, today))}
      >
        <Icon icon={faFollowed} />
      </button>
      <span className="rv-subject-progress">
        <span className="rv-meter" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress.share})` }} />
        </span>
        <span>
          {progress.label ? `${progress.label} · ` : ""}
          {t("revision.progress", { percent })}
        </span>
      </span>
      <span className="rv-subject-meta">
        <StreakBadge streak={save.streak} today={today} />
        <span>{t("revision.todayXp", { xp, goal })}</span>
      </span>
    </div>
  );
}
