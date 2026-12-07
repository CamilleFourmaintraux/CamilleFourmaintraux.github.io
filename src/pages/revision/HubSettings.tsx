import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { faFloppyDisk } from "@fortawesome/free-solid-svg-icons";
import Icon from "@/ui/Icon";
import {
  activeCategories,
  followedIn,
  setFollowed,
  setRequired,
  type HubSave,
  type Required,
} from "./core/hub";
import { useHub, useToday } from "./core/hooks";
import { setHub } from "./core/storage";
import {
  CATEGORIES,
  CATEGORY_ICONS,
  isAvailable,
  subjectsOf,
  type CategoryId,
} from "./subjects/catalog";

/**
 * Thresholds of the streaks: for each category, how many of its subjects
 * must reach their goal; overall, how many categories.
 */
export default function HubSettings() {
  const { t } = useTranslation();
  const hub = useHub();
  const today = useToday();
  const change = (target: CategoryId | "global", required: Required) =>
    setHub(setRequired(hub, target, required, today));

  return (
    <div className="rv-settings-page">
      <p className="rv-lead">{t("revision.settings.lead")}</p>

      <section className="rv-block" aria-labelledby="rv-global-title">
        <h2 id="rv-global-title" className="rv-block-title">
          {t("revision.settings.global")}
        </h2>
        <Threshold
          id="rv-global-required"
          label={t("revision.settings.globalRequired")}
          members={activeCategories(hub).length}
          value={hub.global.required}
          unit="categories"
          onChange={(required) => change("global", required)}
        />
        <Link to="/revisions/saves" className="link-button">
          <Icon icon={faFloppyDisk} />
          {t("revision.saves.all.title")}
        </Link>
      </section>

      {CATEGORIES.map((category) => (
        <CategorySettings
          key={category}
          category={category}
          hub={hub}
          today={today}
          onRequired={(required) => change(category, required)}
        />
      ))}
    </div>
  );
}

function CategorySettings({
  category,
  hub,
  today,
  onRequired,
}: {
  category: CategoryId;
  hub: HubSave;
  today: string;
  onRequired: (required: Required) => void;
}) {
  const { t } = useTranslation();
  const subjects = subjectsOf(category).filter(isAvailable);
  const titleId = `rv-settings-${category}`;
  return (
    <section className="rv-block" aria-labelledby={titleId}>
      <h2 id={titleId} className="rv-block-title">
        <Icon icon={CATEGORY_ICONS[category]} />{" "}
        {t(`revision.categories.${category}`)}
      </h2>
      <Threshold
        id={`${titleId}-required`}
        label={t("revision.settings.categoryRequired")}
        members={followedIn(hub, category).length}
        value={hub.categories[category].required}
        unit="subjects"
        onChange={onRequired}
      />
      {subjects.length > 0 && (
        <fieldset className="rv-follow-list">
          <legend>{t("revision.settings.followed")}</legend>
          {subjects.map((subject) => (
            <label key={subject.id} className="rv-check">
              <input
                type="checkbox"
                checked={hub.followed.includes(subject.id)}
                onChange={(event) =>
                  setHub(
                    setFollowed(hub, subject.id, event.target.checked, today),
                  )
                }
              />
              {t(`revision.subjects.${subject.id}`)}
            </label>
          ))}
        </fieldset>
      )}
      <Link to={`/revisions/saves/${category}`} className="link-button">
        <Icon icon={faFloppyDisk} />
        {t("revision.category.saves")}
      </Link>
    </section>
  );
}

/** Chips 1, 2, ... up to the members there are, then "All". */
function Threshold({
  id,
  label,
  members,
  value,
  unit,
  onChange,
}: {
  id: string;
  label: string;
  members: number;
  value: Required;
  unit: "subjects" | "categories";
  onChange: (required: Required) => void;
}) {
  const { t } = useTranslation();
  if (members === 0)
    return <p className="empty">{t(`revision.settings.no_${unit}`)}</p>;
  const numbers = Array.from(
    { length: Math.max(0, members - 1) },
    (_, i) => i + 1,
  );
  const isAll = value === "all" || value >= members;
  return (
    <div className="rv-setting">
      <p className="rv-setting-label" id={id}>
        {label}
      </p>
      <div className="rv-chip-row" role="group" aria-labelledby={id}>
        {numbers.map((number) => (
          <button
            key={number}
            type="button"
            className="chip"
            aria-pressed={!isAll && value === number}
            onClick={() => onChange(number)}
          >
            {number}
          </button>
        ))}
        <button
          type="button"
          className="chip"
          aria-pressed={isAll}
          onClick={() => onChange("all")}
        >
          {t("revision.settings.all", { count: members })}
        </button>
      </div>
      <p className="form-note">
        {t(`revision.settings.explain_${unit}`, {
          count: isAll ? members : (value as number),
        })}
      </p>
    </div>
  );
}
