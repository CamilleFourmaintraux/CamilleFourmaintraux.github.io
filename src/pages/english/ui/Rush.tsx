import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  faBolt,
  faCircleCheck,
  faCircleXmark,
  faPlay,
  faRotateLeft,
  faTrophy,
} from "@fortawesome/free-solid-svg-icons";
import Icon from "@/ui/Icon";
import {
  RUSH,
  answer,
  comboFactor,
  currentQuestion,
  pause,
  resume,
  startRush,
  tick,
  timeLeft,
  type RushState,
} from "../engine/rush";
import { RUSH_BANK } from "../content";
import type { RushRecord } from "../save/schema";

type Props = {
  best: RushRecord[];
  /** Called once when a game ends. */
  onFinish: (state: RushState) => void;
};

type Flash = { correct: boolean; delta: number; key: number };

export default function Rush({ best, onFinish }: Props) {
  const { t } = useTranslation();
  const [game, setGame] = useState<RushState | null>(null);
  const [now, setNow] = useState(() => performance.now());
  const [flash, setFlash] = useState<Flash | null>(null);
  const finished = useRef(false);
  const questionRef = useRef<HTMLHeadingElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);

  const start = () => {
    finished.current = false;
    const time = performance.now();
    setGame(startRush(RUSH_BANK, Math.floor(Math.random() * 2 ** 31), time));
    setNow(time);
    setFlash(null);
  };

  // The clock: one frame at a time while a game runs.
  const running = game !== null && !game.over;
  useEffect(() => {
    if (!running) return;
    let frame = 0;
    const loop = () => {
      const time = performance.now();
      setNow(time);
      setGame((state) => (state ? tick(state, time) : state));
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [running]);

  // A hidden page stops the clock instead of losing the game.
  useEffect(() => {
    if (!running) return;
    const onVisibility = () => {
      const time = performance.now();
      setGame((state) =>
        state
          ? document.hidden
            ? pause(state, time)
            : resume(state, time)
          : state,
      );
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [running]);

  useEffect(() => {
    if (game?.over && !finished.current) {
      finished.current = true;
      onFinish(game);
      resultRef.current?.focus();
    }
  }, [game, onFinish]);

  const pick = useCallback((choice: number) => {
    const time = performance.now();
    setGame((state) => {
      if (!state || state.over) return state;
      const next = answer(state, choice, time);
      const last = next.history[next.history.length - 1];
      if (last)
        setFlash({ correct: last.correct, delta: last.delta, key: next.index });
      return next;
    });
    questionRef.current?.focus();
  }, []);

  // Keys 1 to 4 answer, as on the buttons.
  useEffect(() => {
    if (!running) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const index = Number(event.key) - 1;
      if (index >= 0 && index < 4) {
        event.preventDefault();
        pick(index);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [running, pick]);

  if (!game) {
    return (
      <div className="en-rush en-rush-intro">
        <p>{t("english.rush.rules")}</p>
        <ul>
          <li>
            {t("english.rush.ruleFast", {
              seconds: RUSH.fast.bonus / 1000,
              within: RUSH.fast.within / 1000,
            })}
          </li>
          <li>
            {t("english.rush.ruleMedium", {
              seconds: RUSH.medium.bonus / 1000,
              within: RUSH.medium.within / 1000,
            })}
          </li>
          <li>
            {t("english.rush.ruleWrong", { seconds: RUSH.penaltyMs / 1000 })}
          </li>
          <li>{t("english.rush.ruleCombo")}</li>
          <li>{t("english.rush.ruleKeys")}</li>
        </ul>
        <button type="button" className="button button-primary" onClick={start}>
          <Icon icon={faPlay} />
          {t("english.rush.start")}
        </button>
        <BestScores best={best} />
      </div>
    );
  }

  if (game.over) {
    const correct = game.history.filter((entry) => entry.correct).length;
    const mistakes = game.history.filter((entry) => !entry.correct);
    const record =
      best[0]?.score === game.score && game.score > 0 && best.length > 0;
    return (
      <div className="en-rush en-rush-end">
        <h3 ref={resultRef} tabIndex={-1}>
          {t("english.rush.over")}
        </h3>
        <p className="en-rush-final">
          <span>{t("english.rush.finalScore", { score: game.score })}</span>
          {record && (
            <span className="badge">
              <Icon icon={faTrophy} /> {t("english.rush.record")}
            </span>
          )}
        </p>
        <p>
          {t("english.rush.summary", {
            correct,
            total: game.history.length,
            combo: game.maxCombo,
          })}
        </p>
        <button type="button" className="button button-primary" onClick={start}>
          <Icon icon={faRotateLeft} />
          {t("english.rush.again")}
        </button>
        {mistakes.length > 0 && (
          <>
            <h4>{t("english.rush.mistakes")}</h4>
            <ul className="en-feedback">
              {mistakes.map((entry, index) => (
                <li key={index} className="is-wrong">
                  <p>
                    {entry.question.prompt.replace(
                      "___",
                      `[${entry.question.options[entry.question.answer]}]`,
                    )}
                  </p>
                  <p className="en-why">{entry.question.why}</p>
                </li>
              ))}
            </ul>
          </>
        )}
        <BestScores best={best} />
      </div>
    );
  }

  const question = currentQuestion(game);
  const left = timeLeft(game, now);
  const share = Math.min(1, left / RUSH.startMs);
  const factor = comboFactor(game.combo);
  const [before, after] = question.prompt.split("___");

  return (
    <div className="en-rush en-rush-play">
      <div className="en-rush-bar">
        <div
          className={`en-rush-time${left < 10_000 ? " is-low" : ""}`}
          role="progressbar"
          aria-label={t("english.rush.timeLeft")}
          aria-valuemin={0}
          aria-valuemax={RUSH.maxMs / 1000}
          aria-valuenow={Math.ceil(left / 1000)}
        >
          <span style={{ transform: `scaleX(${share})` }} />
        </div>
        <p className="en-rush-numbers">
          <span>{(left / 1000).toFixed(1)} s</span>
          <span>{t("english.rush.score", { score: game.score })}</span>
          <span className={factor > 1 ? "en-combo is-on" : "en-combo"}>
            <Icon icon={faBolt} /> ×{factor}
          </span>
        </p>
      </div>

      <div className="en-rush-flash" aria-live="polite">
        {flash && (
          <span
            key={flash.key}
            className={flash.correct ? "is-right" : "is-wrong"}
          >
            <Icon icon={flash.correct ? faCircleCheck : faCircleXmark} />{" "}
            {flash.delta > 0 ? "+" : "−"}
            {Math.abs(flash.delta / 1000)} s
          </span>
        )}
      </div>

      <h3
        className="en-rush-question"
        ref={questionRef}
        tabIndex={-1}
        key={game.index}
      >
        {before}
        <span className="en-blank">_____</span>
        {after}
      </h3>
      <div className="en-rush-options">
        {question.options.map((option, index) => (
          <button
            key={index}
            type="button"
            className="button"
            onClick={() => pick(index)}
          >
            <kbd>{index + 1}</kbd> {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function BestScores({ best }: { best: RushRecord[] }) {
  const { t, i18n } = useTranslation();
  if (!best.length) return null;
  const format = new Intl.DateTimeFormat(i18n.language, {
    dateStyle: "medium",
  });
  return (
    <div className="en-best">
      <h4>{t("english.rush.best")}</h4>
      <ol>
        {best.map((record, index) => (
          <li key={index}>
            <strong>{record.score}</strong>{" "}
            <span>
              {t("english.rush.bestLine", {
                correct: record.correct,
                combo: record.maxCombo,
                date: record.date ? format.format(new Date(record.date)) : "",
              })}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
