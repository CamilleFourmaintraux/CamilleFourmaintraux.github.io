import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import Icon from "@/ui/Icon";
import { findSubject, HUB_ICON } from "../subjects/catalog";

/** Hub › Category › Subject, above every subject page. */
export default function SubjectTrail({ subject }: { subject: string }) {
  const { t } = useTranslation();
  const info = findSubject(subject);
  if (!info) return null;
  return (
    <nav className="rv-trail" aria-label={t("revision.trail")}>
      <ol>
        <li>
          <Link to="/revisions">
            <Icon icon={HUB_ICON} /> {t("revision.title")}
          </Link>
        </li>
        <li>
          <Icon icon={faChevronRight} className="rv-trail-sep" />
          <Link to={`/revisions#${info.category}`}>
            {t(`revision.categories.${info.category}`)}
          </Link>
        </li>
        <li aria-current="page">
          <Icon icon={faChevronRight} className="rv-trail-sep" />
          {t(`revision.subjects.${subject}`)}
        </li>
      </ol>
    </nav>
  );
}
