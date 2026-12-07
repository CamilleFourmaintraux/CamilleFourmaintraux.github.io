import { useRef, useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import {
  faCamera,
  faClockRotateLeft,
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
import {
  applyBundle,
  createSnapshot,
  deleteSnapshot,
  exportBundle,
  exportName,
  listSnapshots,
  makeBundle,
  MAX_SNAPSHOTS,
  modulesIn,
  readBundle,
  resetScope,
  restoreSnapshot,
  type Bundle,
  type Scope,
  type Snapshot,
} from "../core/bundle";
import { useStorageVersion, useStored, useToday } from "../core/hooks";
import { SaveError } from "../core/read";
import { getSubject, hasSubject } from "../core/storage";

type Status = { kind: "ok" | "error"; text: string } | null;

const MAX_IMPORT_BYTES = 5_000_000;

/**
 * Snapshots, files and reset for one scope: a subject, a category or the
 * whole hub. Only what the scope covers ever changes.
 */
export default function SaveCenter({ scope }: { scope: Scope }) {
  const { t, i18n } = useTranslation();
  const today = useToday();
  useStorageVersion(); // The facts below follow every change.
  const snapshots = useStored(() => listSnapshots(scope));
  const input = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [incoming, setIncoming] = useState<Bundle | null>(null);
  const [restoring, setRestoring] = useState<Snapshot | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [status, setStatus] = useState<Status>(null);
  const key = `revision.saves.${scope.kind}`;
  const when = new Intl.DateTimeFormat(i18n.language, {
    dateStyle: "medium",
    timeStyle: "short",
  });

  const fail = (error: unknown) => {
    const reason = error instanceof SaveError ? error.reason : "format";
    setStatus({ kind: "error", text: t(`revision.saves.error.${reason}`) });
  };

  const run = (action: () => void, message: string) => {
    try {
      action();
      setStatus({ kind: "ok", text: message });
    } catch (error) {
      fail(error);
    }
  };

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      if (file.size > MAX_IMPORT_BYTES) throw new SaveError("format");
      let value: unknown;
      try {
        value = JSON.parse(await file.text());
      } catch {
        throw new SaveError("format");
      }
      setIncoming(readBundle(value, scope));
      setStatus(null);
    } catch (error) {
      fail(error);
    } finally {
      if (input.current) input.current.value = "";
    }
  };

  const onSnapshot = (event: FormEvent) => {
    event.preventDefault();
    run(() => {
      createSnapshot(scope, name || when.format(new Date()));
      setName("");
    }, t("revision.saves.snapshotDone"));
  };

  const applyIncoming = (mode: "replace" | "merge") => {
    const bundle = incoming;
    setIncoming(null);
    if (!bundle) return;
    run(
      () => {
        if (mode === "replace") createSnapshot(scope, "", true);
        applyBundle(bundle, scope, mode);
      },
      t(mode === "merge" ? "revision.saves.merged" : "revision.saves.replaced"),
    );
  };

  const modules = modulesIn(scope);
  const stored = modules.filter((module) => hasSubject(module.id));
  const facts =
    scope.kind === "subject" && modules[0]
      ? (() => {
          const save = getSubject(modules[0]);
          return [
            { key: "revision.saves.facts.xp", value: save.xp.total },
            { key: "revision.saves.facts.longest", value: save.streak.longest },
            ...modules[0].facts(save),
          ];
        })()
      : [
          { key: "revision.saves.facts.subjects", value: stored.length },
          {
            key: "revision.saves.facts.xp",
            value: stored.reduce(
              (sum, module) => sum + getSubject(module).xp.total,
              0,
            ),
          },
        ];

  return (
    <div className="rv-saves">
      <p className="rv-lead">{t(`${key}.lead`)}</p>
      <dl className="rv-facts">
        {facts.map((fact) => (
          <div key={fact.key}>
            <dt>{t(fact.key)}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      <section aria-labelledby="rv-snapshots-title" className="rv-block">
        <h2 id="rv-snapshots-title" className="rv-block-title">
          {t("revision.saves.snapshots")}
        </h2>
        <p>
          {t("revision.saves.snapshotsLead", {
            count: MAX_SNAPSHOTS[scope.kind],
          })}
        </p>
        <form className="rv-snapshot-form" onSubmit={onSnapshot}>
          <div className="field">
            <label htmlFor="rv-snapshot-name">
              {t("revision.saves.snapshotName")}
            </label>
            <input
              id="rv-snapshot-name"
              value={name}
              maxLength={80}
              placeholder={t("revision.saves.snapshotPlaceholder")}
              onChange={(event) => setName(event.target.value)}
            />
          </div>
          <button type="submit" className="button button-primary">
            <Icon icon={faCamera} />
            {t("revision.saves.snapshotCreate")}
          </button>
        </form>
        {snapshots.length === 0 ? (
          <p className="empty">{t("revision.saves.noSnapshot")}</p>
        ) : (
          <ul className="rv-snapshots">
            {snapshots.map((snapshot) => (
              <li key={snapshot.id} className={snapshot.auto ? "is-auto" : ""}>
                <span className="rv-snapshot-name">
                  {snapshot.auto ? t("revision.saves.auto") : snapshot.name}
                </span>
                <span className="rv-snapshot-date">
                  {snapshot.createdAt &&
                    when.format(new Date(snapshot.createdAt))}
                </span>
                <span className="rv-snapshot-actions">
                  <button
                    type="button"
                    className="button button-small"
                    onClick={() => setRestoring(snapshot)}
                  >
                    <Icon icon={faClockRotateLeft} />
                    {t("revision.saves.restore")}
                  </button>
                  <button
                    type="button"
                    className="icon-button"
                    aria-label={t("revision.saves.delete", {
                      name: snapshot.auto
                        ? t("revision.saves.auto")
                        : snapshot.name,
                    })}
                    onClick={() =>
                      run(
                        () => deleteSnapshot(scope, snapshot.id),
                        t("revision.saves.deleted"),
                      )
                    }
                  >
                    <Icon icon={faTrashCan} />
                  </button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="rv-files-title" className="rv-block">
        <h2 id="rv-files-title" className="rv-block-title">
          {t("revision.saves.files")}
        </h2>
        <p>{t(`${key}.filesLead`)}</p>
        <div className="page-actions">
          <button
            type="button"
            className="button button-primary"
            onClick={() =>
              download(
                exportBundle(makeBundle(scope)),
                exportName(scope, today),
                "application/json",
              )
            }
          >
            <Icon icon={faDownload} />
            {t("revision.saves.export")}
          </button>
          <button
            type="button"
            className="button"
            onClick={() => input.current?.click()}
          >
            <Icon icon={faFileImport} />
            {t("revision.saves.import")}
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
            {t("revision.saves.reset")}
          </button>
        </div>
      </section>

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
        title={t("revision.saves.importTitle")}
      >
        {incoming && (
          <>
            <p>
              {t("revision.saves.importSummary", {
                subjects: Object.keys(incoming.subjects).length,
                xp: Object.values(incoming.subjects).reduce(
                  (sum, save) => sum + save.xp.total,
                  0,
                ),
                date: incoming.createdAt
                  ? when.format(new Date(incoming.createdAt))
                  : "?",
              })}
            </p>
            <p>
              {t(
                scope.kind === "subject"
                  ? "revision.saves.importChoice"
                  : `${key}.importReplace`,
              )}
            </p>
            <div className="page-actions">
              {scope.kind === "subject" && (
                <button
                  type="button"
                  className="button button-primary"
                  onClick={() => applyIncoming("merge")}
                >
                  <Icon icon={faCodeMerge} />
                  {t("revision.saves.merge")}
                </button>
              )}
              <button
                type="button"
                className={`button${scope.kind === "subject" ? "" : " button-primary"}`}
                onClick={() => applyIncoming("replace")}
              >
                <Icon icon={faRotateLeft} />
                {t("revision.saves.replace")}
              </button>
              <button
                type="button"
                className="button"
                onClick={() => setIncoming(null)}
              >
                <Icon icon={faXmark} />
                {t("revision.saves.cancel")}
              </button>
            </div>
          </>
        )}
      </Dialog>

      <Dialog
        open={restoring !== null}
        onClose={() => setRestoring(null)}
        title={t("revision.saves.restoreTitle")}
      >
        {restoring && (
          <>
            <p>
              {t(`${key}.restoreText`, {
                name: restoring.auto
                  ? t("revision.saves.auto")
                  : restoring.name,
              })}
            </p>
            <div className="page-actions">
              <button
                type="button"
                className="button button-primary"
                onClick={() => {
                  const id = restoring.id;
                  setRestoring(null);
                  run(
                    () => restoreSnapshot(scope, id),
                    t("revision.saves.restored"),
                  );
                }}
              >
                <Icon icon={faClockRotateLeft} />
                {t("revision.saves.restore")}
              </button>
              <button
                type="button"
                className="button"
                onClick={() => setRestoring(null)}
              >
                {t("revision.saves.cancel")}
              </button>
            </div>
          </>
        )}
      </Dialog>

      <Dialog
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        title={t("revision.saves.resetTitle")}
      >
        <p>{t(`${key}.resetText`)}</p>
        <div className="page-actions">
          <button
            type="button"
            className="button button-primary"
            onClick={() => {
              setConfirmReset(false);
              run(() => {
                createSnapshot(scope, "", true);
                resetScope(scope);
              }, t("revision.saves.resetDone"));
            }}
          >
            <Icon icon={faTrashCan} />
            {t("revision.saves.resetConfirm")}
          </button>
          <button
            type="button"
            className="button"
            onClick={() => setConfirmReset(false)}
          >
            {t("revision.saves.cancel")}
          </button>
        </div>
      </Dialog>
    </div>
  );
}
