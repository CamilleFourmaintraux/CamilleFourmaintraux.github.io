import { useEffect, useState, type CSSProperties } from "react";
import { Trans, useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  faFish,
  faVolumeHigh,
  faVolumeXmark,
  faWater,
} from "@fortawesome/free-solid-svg-icons";
import Page from "@/ui/Page";
import Icon from "@/ui/Icon";
import "./pingu-quest.css";

/** Subset of the API exposed by public/js/pingu-quest.js (loaded from index.html). */
type QuestState = {
  status: "idle" | "running" | "paused" | "done";
  collected: number;
  total: number;
  muted: boolean;
  fish: { name: string; found: boolean }[];
};

type QuestApi = {
  state(): QuestState;
  start(): QuestApi;
  pause(): QuestApi;
  toggle(): QuestApi;
  reset(): QuestApi;
  setMuted(muted: boolean): QuestApi;
  atlas: { src: string; names: string[]; cell: number };
};

declare global {
  interface Window {
    PinguQuest?: QuestApi;
  }
}

function useQuest() {
  const [state, setState] = useState<QuestState | null>(
    () => window.PinguQuest?.state() ?? null,
  );
  useEffect(() => {
    const update = () => setState(window.PinguQuest?.state() ?? null);
    update();
    window.addEventListener("pingu-quest:change", update);
    return () => window.removeEventListener("pingu-quest:change", update);
  }, []);
  return state;
}

/** Pingu's family, from the tallest to the smallest. */
const FAMILY = [
  { left: 14, scale: 4, flip: false, delay: 0 },
  { left: 26, scale: 4, flip: true, delay: 0.4 },
  { left: 42, scale: 3, flip: false, delay: 0.2 },
  { left: 56, scale: 2, flip: true, delay: 0.7 },
  { left: 66, scale: 2, flip: false, delay: 0.1 },
  { left: 78, scale: 3, flip: true, delay: 0.5 },
];

/** The fish to find: found ones in color, the others as dark shapes. */
function FishList({ quest }: { quest: QuestState }) {
  const { t } = useTranslation();
  const atlas = window.PinguQuest?.atlas;
  if (!atlas) return null;
  return (
    <ul
      className="pq-fish-list"
      aria-label={t("pinguQuest.progress", {
        count: quest.collected,
        total: quest.total,
      })}
    >
      {quest.fish.map(({ name, found }) => (
        <li
          key={name}
          className={found ? "pq-found" : undefined}
          style={
            {
              backgroundImage: `url(${atlas.src})`,
              backgroundPosition: `${-atlas.names.indexOf(name) * 32}px 0`,
              backgroundSize: `${atlas.names.length * 32}px 32px`,
            } as CSSProperties
          }
          title={found ? t(`pinguQuest.fish.${name}`) : "?"}
        />
      ))}
    </ul>
  );
}

export default function PinguQuest() {
  const { t } = useTranslation();
  const quest = useQuest();
  const api = window.PinguQuest;

  if (!quest || !api) {
    return (
      <Page title={t("pinguQuest.title")} icon={faFish}>
        <p>{t("pinguQuest.missing")}</p>
      </Page>
    );
  }

  const done = quest.status === "done";
  const running = quest.status === "running";
  const started = quest.status !== "idle";

  const restart = () => {
    api.reset();
    api.start();
  };

  const page = (
    <Page
      title={t("pinguQuest.title")}
      icon={faFish}
      lead={<p>{done ? t("pinguQuest.doneLead") : t("pinguQuest.lead")}</p>}
    >
      <section className="section section-stacked pq-scene">
        {done ? (
          <p className="pq-message" aria-live="polite">
            {t("pinguQuest.doneText")}
          </p>
        ) : (
          <>
            <ul className="pq-rules">
              <li>{t("pinguQuest.rules.control")}</li>
              <li>{t("pinguQuest.rules.fish")}</li>
              <li>
                <Trans
                  i18nKey="pinguQuest.rules.ocean"
                  components={{ ocean: <Link to="/ocean" /> }}
                />
              </li>
              <li>{t("pinguQuest.rules.cans")}</li>
              <li>{t("pinguQuest.rules.bears")}</li>
              <li>{t("pinguQuest.rules.cheat")}</li>
            </ul>
            <p className="pq-message" aria-live="polite">
              {started
                ? t("pinguQuest.progress", {
                    count: quest.collected,
                    total: quest.total,
                  })
                : t("pinguQuest.notStarted")}
            </p>
          </>
        )}

        <div className="pq-buttons">
          {done ? (
            <button
              type="button"
              className="button button-primary"
              onClick={restart}
            >
              {t("pinguQuest.restart")}
            </button>
          ) : (
            <>
              <button
                type="button"
                className="button button-primary"
                onClick={() => api.toggle()}
                aria-pressed={running}
              >
                {running
                  ? t("pinguQuest.pause")
                  : started
                    ? t("pinguQuest.resume")
                    : t("pinguQuest.start")}
              </button>
              {started && (
                <button
                  type="button"
                  className="button"
                  onClick={() => api.reset()}
                >
                  {t("pinguQuest.reset")}
                </button>
              )}
            </>
          )}
          <button
            type="button"
            className="button"
            onClick={() => api.setMuted(!quest.muted)}
            aria-pressed={quest.muted}
          >
            <Icon icon={quest.muted ? faVolumeXmark : faVolumeHigh} />{" "}
            {t("pinguQuest.mute")}
          </button>
        </div>

        {started && <FishList quest={quest} />}
      </section>
    </Page>
  );

  return (
    <>
      {page}
      {/* The sea, full width down to the footer: its colors go on at the top
          of the ocean page, as if both pages were one. */}
      <div className="pq-sea">
        {/* Water is not a platform: Pingu sinks through it. */}
        <div className="pq-water" data-pingu="ignore" aria-hidden="true" />
        {/* The ice floe is a platform: Pingu can stand on it with his family. */}
        <div className="pq-floe">
          {done &&
            FAMILY.map((penguin, i) => (
              <span
                key={i}
                className="pq-penguin"
                data-pingu="ignore"
                aria-hidden="true"
                style={
                  {
                    left: `${penguin.left}%`,
                    "--s": penguin.scale,
                    animationDelay: `-${penguin.delay}s`,
                    transform: penguin.flip ? "scaleX(-1)" : undefined,
                  } as CSSProperties
                }
              />
            ))}
        </div>
        <p className="pq-dive">
          <Link to="/ocean" className="button">
            <Icon icon={faWater} />
            {t("pinguQuest.dive")}
          </Link>
        </p>
      </div>
    </>
  );
}
