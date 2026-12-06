import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  faCodeMerge,
  faDownload,
  faFileImport,
  faRotateLeft,
  faTrashCan,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import Dialog from "@/ui/Dialog";
import Icon from "@/ui/Icon";
import { download } from "../../cv/files";
import { mergeSaves } from "../save/progress";
import { newSave, SaveError, type Save } from "../save/schema";
import { exportName, exportSave, importSave } from "../save/storage";

type Props = {
  save: Save;
  today: string;
  replace: (save: Save) => void;
};

type Status = { kind: "ok" | "error"; text: string } | null;

export default function SaveManager({ save, today, replace }: Props) {
  const { t } = useTranslation();
  const input = useRef<HTMLInputElement>(null);
  const [incoming, setIncoming] = useState<Save | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [status, setStatus] = useState<Status>(null);

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      setIncoming(await importSave(file));
      setStatus(null);
    } catch (error) {
      const reason = error instanceof SaveError ? error.reason : "format";
      setStatus({ kind: "error", text: t(`english.saveView.error.${reason}`) });
    } finally {
      if (input.current) input.current.value = "";
    }
  };

  const apply = (next: Save, message: string) => {
    replace(next);
    setIncoming(null);
    setStatus({ kind: "ok", text: message });
  };

  const exercisesDone = Object.keys(save.exercises).length;

  return (
    <div className="en-save">
      <p>{t("english.saveView.lead")}</p>
      <dl className="en-save-facts">
        <div>
          <dt>{t("english.saveView.exercises")}</dt>
          <dd>{exercisesDone}</dd>
        </div>
        <div>
          <dt>{t("english.saveView.xp")}</dt>
          <dd>{save.xp.total}</dd>
        </div>
        <div>
          <dt>{t("english.saveView.longest")}</dt>
          <dd>{save.streak.longest}</dd>
        </div>
        <div>
          <dt>{t("english.saveView.games")}</dt>
          <dd>{save.rush.gamesPlayed}</dd>
        </div>
      </dl>

      <div className="page-actions">
        <button
          type="button"
          className="button button-primary"
          onClick={() =>
            download(exportSave(save), exportName(today), "application/json")
          }
        >
          <Icon icon={faDownload} />
          {t("english.saveView.export")}
        </button>
        <button
          type="button"
          className="button"
          onClick={() => input.current?.click()}
        >
          <Icon icon={faFileImport} />
          {t("english.saveView.import")}
        </button>
        <input
          ref={input}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={(event) => onFile(event.target.files?.[0])}
        />
        <button
          type="button"
          className="button"
          onClick={() => setConfirmReset(true)}
        >
          <Icon icon={faTrashCan} />
          {t("english.saveView.reset")}
        </button>
      </div>

      <div aria-live="polite" className="form-status-region">
        {status && (
          <p
            className={`form-status${status.kind === "error" ? " is-error" : " is-success"}`}
          >
            {status.text}
          </p>
        )}
      </div>

      <Dialog
        open={incoming !== null}
        onClose={() => setIncoming(null)}
        title={t("english.saveView.importTitle")}
      >
        {incoming && (
          <>
            <p>
              {t("english.saveView.importSummary", {
                exercises: Object.keys(incoming.exercises).length,
                xp: incoming.xp.total,
                streak: incoming.streak.current,
              })}
            </p>
            <p>{t("english.saveView.importChoice")}</p>
            <div className="page-actions">
              <button
                type="button"
                className="button button-primary"
                onClick={() =>
                  apply(
                    mergeSaves(save, incoming),
                    t("english.saveView.merged"),
                  )
                }
              >
                <Icon icon={faCodeMerge} />
                {t("english.saveView.merge")}
              </button>
              <button
                type="button"
                className="button"
                onClick={() => apply(incoming, t("english.saveView.replaced"))}
              >
                <Icon icon={faRotateLeft} />
                {t("english.saveView.replace")}
              </button>
              <button
                type="button"
                className="button"
                onClick={() => setIncoming(null)}
              >
                <Icon icon={faXmark} />
                {t("english.saveView.cancel")}
              </button>
            </div>
          </>
        )}
      </Dialog>

      <Dialog
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        title={t("english.saveView.resetTitle")}
      >
        <p>{t("english.saveView.resetText")}</p>
        <div className="page-actions">
          <button
            type="button"
            className="button button-primary"
            onClick={() => {
              setConfirmReset(false);
              apply(newSave(), t("english.saveView.resetDone"));
            }}
          >
            <Icon icon={faTrashCan} />
            {t("english.saveView.resetConfirm")}
          </button>
          <button
            type="button"
            className="button"
            onClick={() => setConfirmReset(false)}
          >
            {t("english.saveView.cancel")}
          </button>
        </div>
      </Dialog>
    </div>
  );
}
