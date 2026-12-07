import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  faArrowRight,
  faCheck,
  faCircleCheck,
  faCircleXmark,
  faRotateLeft,
} from "@fortawesome/free-solid-svg-icons";
import Icon from "@/ui/Icon";
import { isCorrect, rightAnswer, shuffle } from "../grade";
import type { Answer, Item, ItemResult } from "../types";
import ContextView from "./ContextView";
import ItemInput from "./ItemInput";

export type PlayItem = { id: string; item: Item };

type Props = {
  items: PlayItem[];
  /** XP earned for these results, shown at the end. */
  xpFor: (results: ItemResult[]) => number;
  /** Called once, when the last answer is checked. */
  onFinish: (results: ItemResult[]) => void;
  backTo: string;
};

/** One question at a time, with the answer and its explanation right away. */
export default function LessonPlayer({
  items,
  xpFor,
  onFinish,
  backTo,
}: Props) {
  const { t } = useTranslation();
  const [round, setRound] = useState(0);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<Answer | undefined>(undefined);
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<ItemResult[]>([]);
  const [replay, setReplay] = useState<PlayItem[] | null>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const questionRef = useRef<HTMLHeadingElement>(null);

  const list = replay ?? items;
  const done = index >= list.length;
  const current = list[index];

  // Steps of an ordering item start in a mixed order that is never the right one.
  const initialOrder = useMemo(() => {
    if (!current || current.item.kind !== "order") return undefined;
    const steps = current.item.steps;
    for (let seed = index + 7 + round; seed < index + 50 + round; seed++) {
      const mixed = shuffle(steps, seed);
      if (mixed.some((step, rank) => step !== steps[rank])) return mixed;
    }
    return [...steps].reverse();
  }, [current, index, round]);

  if (list.length === 0)
    return <p className="empty">{t("revision.practice.nothing")}</p>;

  const given =
    answer === undefined && current?.item.kind === "order"
      ? initialOrder
      : answer;
  const correct = checked && current ? isCorrect(current.item, given) : false;

  const check = () => {
    if (checked || !current || given === undefined) return;
    if (typeof given === "string" && !given.trim()) return;
    setChecked(true);
    const next = [
      ...results,
      { id: current.id, correct: isCorrect(current.item, given) },
    ];
    setResults(next);
    // Results of a first pass are recorded; a replay of mistakes is practice.
    if (index === list.length - 1 && !replay) onFinish(next);
    requestAnimationFrame(() => feedbackRef.current?.focus());
  };

  const next = () => {
    setIndex(index + 1);
    setAnswer(undefined);
    setChecked(false);
    requestAnimationFrame(() => questionRef.current?.focus());
  };

  const restart = (subset: PlayItem[] | null) => {
    setReplay(subset);
    setRound(round + 1);
    setIndex(0);
    setAnswer(undefined);
    setChecked(false);
    setResults([]);
  };

  if (done) {
    const right = results.filter((result) => result.correct).length;
    const missed = list.filter(
      (play) => !results.find((result) => result.id === play.id)?.correct,
    );
    return (
      <div className="pr-summary" tabIndex={-1} ref={feedbackRef}>
        <p className="pr-score">
          {t("revision.practice.score", { right, total: list.length })}
        </p>
        {!replay && (
          <p className="pr-xp">
            {t("revision.practice.xpEarned", { xp: xpFor(results) })}
          </p>
        )}
        {missed.length > 0 && (
          <>
            <h2 className="rv-section-title">
              {t("revision.practice.missed")}
            </h2>
            <ul className="pr-missed">
              {missed.map((play) => (
                <li key={play.id}>{play.item.prompt}</li>
              ))}
            </ul>
          </>
        )}
        <div className="page-actions">
          {missed.length > 0 && (
            <button
              type="button"
              className="button button-primary"
              onClick={() => restart(missed)}
            >
              <Icon icon={faRotateLeft} />
              {t("revision.practice.replayMissed")}
            </button>
          )}
          <button
            type="button"
            className="button"
            onClick={() => restart(null)}
          >
            <Icon icon={faRotateLeft} />
            {t("revision.practice.again")}
          </button>
          <Link to={backTo} className="button">
            {t("revision.practice.back")}
          </Link>
        </div>
      </div>
    );
  }

  const { item } = current;
  return (
    <div className="pr-player">
      <div className="pr-progress">
        <span className="rv-meter" aria-hidden="true">
          <span style={{ transform: `scaleX(${index / list.length})` }} />
        </span>
        <span>
          {t("revision.practice.step", {
            index: index + 1,
            total: list.length,
          })}
          {replay && ` · ${t("revision.practice.replay")}`}
        </span>
      </div>

      <h2 className="pr-prompt" tabIndex={-1} ref={questionRef}>
        {item.prompt}
      </h2>
      <ContextView context={item.context} />
      <ItemInput
        key={`${round}-${index}`}
        item={item}
        value={answer}
        onChange={setAnswer}
        locked={checked}
        onSubmit={check}
        initialOrder={initialOrder}
      />

      <div aria-live="polite">
        {checked && (
          <div
            className={`pr-feedback ${correct ? "is-right" : "is-wrong"}`}
            tabIndex={-1}
            ref={feedbackRef}
          >
            <p className="pr-verdict">
              <Icon icon={correct ? faCircleCheck : faCircleXmark} />
              {t(
                correct ? "revision.practice.right" : "revision.practice.wrong",
              )}
            </p>
            {!correct && (
              <p>
                <strong>{t("revision.practice.expected")}</strong>{" "}
                <span className="pr-expected">
                  {item.kind === "truefalse"
                    ? t(`revision.practice.${item.answer}`)
                    : rightAnswer(item)}
                </span>
              </p>
            )}
            <p className="pr-why">{item.why}</p>
          </div>
        )}
      </div>

      <div className="page-actions">
        {checked ? (
          <button
            type="button"
            className="button button-primary"
            onClick={next}
          >
            <Icon icon={faArrowRight} />
            {index === list.length - 1
              ? t("revision.practice.finish")
              : t("revision.practice.next")}
          </button>
        ) : (
          <button
            type="button"
            className="button button-primary"
            onClick={check}
            disabled={
              given === undefined ||
              (typeof given === "string" && !given.trim()) ||
              (Array.isArray(given) && given.length === 0)
            }
          >
            <Icon icon={faCheck} />
            {t("revision.practice.check")}
          </button>
        )}
      </div>
    </div>
  );
}
