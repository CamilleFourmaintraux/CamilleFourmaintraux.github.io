import type { ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import Icon from "@/ui/Icon";
import Page from "@/ui/Page";
import type { Scope } from "./core/bundle";
import { useStorageOk } from "./core/hooks";
import Hub from "./Hub";
import HubSettings from "./HubSettings";
import { CATEGORIES, HUB_ICON, type CategoryId } from "./subjects/catalog";
import SaveCenter from "./ui/SaveCenter";
import "./revision.css";

/**
 * Study hub. Addresses: /revisions, /revisions/settings, /revisions/saves
 * (everything) and /revisions/saves/<category>. Each subject has its own
 * page under /revisions/<subject>.
 */
export default function Revision() {
  const { t } = useTranslation();
  const stored = useStorageOk();
  const [view, param] = (useParams()["*"] ?? "").split("/").filter(Boolean);

  let title = t("revision.title");
  let body: ReactNode = <Hub />;
  let isHome = false;
  if (view === "settings") {
    title = t("revision.settings.title");
    body = <HubSettings />;
  } else if (view === "saves") {
    const category = CATEGORIES.includes(param as CategoryId)
      ? (param as CategoryId)
      : undefined;
    const scope: Scope = category
      ? { kind: "category", id: category }
      : { kind: "all" };
    title = category
      ? t("revision.saves.category.title", {
          name: t(`revision.categories.${category}`),
        })
      : t("revision.saves.all.title");
    body = <SaveCenter key={category ?? "all"} scope={scope} />;
  } else {
    isHome = true;
  }

  return (
    <Page
      title={title}
      icon={HUB_ICON}
      lead={
        isHome ? (
          <>
            <p>{t("revision.lead")}</p>
            <p className="form-note">{t("revision.privacy")}</p>
          </>
        ) : undefined
      }
    >
      <div className="revision">
        {!isHome && (
          <nav aria-label={t("revision.trail")}>
            <Link to="/revisions" className="link-button">
              <Icon icon={faArrowLeft} />
              {t("revision.back")}
            </Link>
          </nav>
        )}
        {!stored && (
          <p className="rv-warning" role="alert">
            {t("revision.storageError")}
          </p>
        )}
        {body}
      </div>
    </Page>
  );
}
