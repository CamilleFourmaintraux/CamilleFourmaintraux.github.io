import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import {
  faCircleCheck,
  faCircleXmark,
  faEye,
  faFlagCheckered,
  faRotateLeft,
  faSpellCheck,
} from "@fortawesome/free-solid-svg-icons";
import Icon from "@/ui/Icon";
import { grade, itemId, letter, splitGaps } from "../engine/grade";
import type { Answers, Exercise, ItemResult, Result } from "../engine/types";
import Choices from "./Choices";

export type Mode = "practice" | "exam";

/** Suggested time in the real exam, in minutes (90 minutes for 56 questions). */
const EXAM_MINUTES: Record<Exercise["kind"], number> = {
  mcCloze: 8,
  openCloze: 10,
  wordFormation: 10,
  transformation: 12,
  readingMc: 15,
  crossText: 12,
  gappedText: 15,
  multipleMatching: 15,
};

type Props = {
  exercise: Exercise;
  mode: Mode;
  /** Called once per attempt, the first time the answers are checked. */
  onResult: (result: Result) => void;
};

export default function Player({ exercise, mode, onResult }: Props) {
  const { t } = useTranslation();
  const [answers, setAnswers] = useState<Answers>({});
  /** Result shown on the page: marks only, or marks and answers. */
  const [result, setResult] = useState<Result | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [recorded, setRecorded] = useState(false);
  const elapsed = useElapsed(!revealed);
  const summaryRef = useRef<HTMLDivElement>(null);

  const byId = useMemo(
    () => new Map(result?.items.map((item) => [item.id, item]) ?? []),
    [result],
  );
  const id = (index: number) => itemId(exercise.id, index);
  const set = (key: string, value: string | number) => {
    setAnswers((previous) => ({ ...previous, [key]: value }));
    // Changing an answer hides its old mark in practice mode.
    if (result && !revealed) setResult(null);
  };

  const check = (reveal: boolean) => {
    const next = grade(exercise, answers);
    setResult(next);
    setRevealed(reveal);
    if (!recorded) {
      setRecorded(true);
      onResult(next);
    }
    requestAnimationFrame(() => summaryRef.current?.focus());
  };

  const restart = () => {
    setAnswers({});
    setResult(null);
    setRevealed(false);
    setRecorded(false);
  };

  const ctx: Ctx = {
    t,
    answers,
    set,
    id,
    locked: revealed,
    mark: (index) => byId.get(id(index)),
    revealed,
  };

  const minutes = EXAM_MINUTES[exercise.kind];
  const overTime = elapsed > minutes * 60;

  return (
    <div className={`en-player en-kind-${exercise.kind}`}>
      <p className="en-instructions">
        {t(`english.instructions.${exercise.kind}`)}
      </p>
      {mode === "exam" && !revealed && (
        <p
          className={`en-clock${overTime ? " is-over" : ""}`}
          role="timer"
          aria-live="off"
        >
          {t("english.player.clock", { time: formatTime(elapsed), minutes })}
        </p>
      )}

      {renderExercise(exercise, ctx)}

      <div className="en-player-actions">
        {!revealed && mode === "practice" && (
          <button type="button" className="button" onClick={() => check(false)}>
            <Icon icon={faSpellCheck} />
            {t("english.player.check")}
          </button>
        )}
        {!revealed && (
          <button
            type="button"
            className={mode === "exam" ? "button button-primary" : "button"}
            onClick={() => check(true)}
          >
            <Icon icon={mode === "exam" ? faFlagCheckered : faEye} />
            {t(
              mode === "exam"
                ? "english.player.finish"
                : "english.player.reveal",
            )}
          </button>
        )}
        {revealed && (
          <button type="button" className="button" onClick={restart}>
            <Icon icon={faRotateLeft} />
            {t("english.player.again")}
          </button>
        )}
      </div>

      <div className="en-summary-region" aria-live="polite">
        {result && (
          <div className="en-summary" ref={summaryRef} tabIndex={-1}>
            <p className="en-score">
              {t("english.player.score", {
                points: result.points,
                max: result.max,
              })}
              {recorded && result.points === result.max && (
                <span className="badge">{t("english.player.perfect")}</span>
              )}
            </p>
            {!revealed && <p>{t("english.player.retryHint")}</p>}
            {revealed && <Feedback items={result.items} t={t} />}
          </div>
        )}
      </div>
    </div>
  );
}

export type T = ReturnType<typeof useTranslation>["t"];

/** What every renderer needs. */
type Ctx = {
  t: T;
  answers: Answers;
  set: (key: string, value: string | number) => void;
  id: (index: number) => string;
  locked: boolean;
  revealed: boolean;
  mark: (index: number) => ItemResult | undefined;
};

const markClass = (item: ItemResult | undefined) =>
  !item
    ? ""
    : item.points === item.max
      ? " is-right"
      : item.points > 0
        ? " is-partial"
        : " is-wrong";

export function Mark({ item }: { item: ItemResult | undefined }) {
  const { t } = useTranslation();
  if (!item) return null;
  const right = item.points === item.max;
  return (
    <Icon
      icon={right ? faCircleCheck : faCircleXmark}
      className="en-mark"
      label={t(right ? "english.player.right" : "english.player.wrong")}
    />
  );
}

export function Feedback({ items, t }: { items: ItemResult[]; t: T }) {
  return (
    <ol className="en-feedback">
      {items.map((item) => (
        <li key={item.id} className={markClass(item)}>
          <p>
            <Mark item={item} /> <strong>{item.expected}</strong>
            {item.max > 1 && (
              <span className="en-points">
                {" "}
                {t("english.player.points", {
                  points: item.points,
                  max: item.max,
                })}
              </span>
            )}
          </p>
          {item.note && (
            <p className="en-note">{t(`english.player.note.${item.note}`)}</p>
          )}
          <p className="en-why">{item.why}</p>
        </li>
      ))}
    </ol>
  );
}

function renderExercise(exercise: Exercise, ctx: Ctx): ReactNode {
  const { t, answers, set, id, locked, mark, revealed } = ctx;
  const gapLabel = (index: number) => t("english.player.gap", { n: index + 1 });

  switch (exercise.kind) {
    case "mcCloze":
      return (
        <GapText
          text={exercise.text}
          renderGap={(index) => {
            const gap = exercise.gaps[index];
            const value = answers[id(index)];
            return (
              <span className={`en-gap${markClass(mark(index))}`}>
                <span className="en-gap-number">{index + 1}</span>
                <select
                  aria-label={gapLabel(index)}
                  value={typeof value === "number" ? value : ""}
                  disabled={locked}
                  onChange={(event) =>
                    set(id(index), Number(event.target.value))
                  }
                >
                  <option value="" disabled>
                    …
                  </option>
                  {gap.options.map((option, i) => (
                    <option key={i} value={i}>
                      {letter(i)} {option}
                    </option>
                  ))}
                </select>
                <Mark item={mark(index)} />
              </span>
            );
          }}
        />
      );

    case "openCloze":
    case "wordFormation":
      return (
        <GapText
          text={exercise.text}
          renderGap={(index) => {
            const stem =
              exercise.kind === "wordFormation"
                ? exercise.gaps[index].stem
                : null;
            return (
              <span className={`en-gap${markClass(mark(index))}`}>
                <span className="en-gap-number">{index + 1}</span>
                <input
                  type="text"
                  aria-label={
                    stem ? `${gapLabel(index)}, ${stem}` : gapLabel(index)
                  }
                  value={String(answers[id(index)] ?? "")}
                  readOnly={locked}
                  autoCapitalize="off"
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  size={stem ? 13 : 9}
                  onChange={(event) => set(id(index), event.target.value)}
                />
                {stem && <span className="en-stem">{stem}</span>}
                <Mark item={mark(index)} />
              </span>
            );
          }}
        />
      );

    case "transformation":
      return (
        <ol className="en-transformations">
          {exercise.items.map((item, index) => (
            <li
              key={index}
              className={`en-transformation${markClass(mark(index))}`}
            >
              <p>{item.first}</p>
              <p className="en-keyword">{item.keyword}</p>
              <p className="en-rewrite">
                <span>{item.before}</span>{" "}
                <input
                  type="text"
                  aria-label={t("english.player.rewrite", {
                    n: index + 1,
                    keyword: item.keyword,
                  })}
                  value={String(answers[id(index)] ?? "")}
                  readOnly={locked}
                  autoCapitalize="off"
                  autoComplete="off"
                  spellCheck={false}
                  onChange={(event) => set(id(index), event.target.value)}
                />{" "}
                <span>{item.after}</span> <Mark item={mark(index)} />
              </p>
            </li>
          ))}
        </ol>
      );

    case "readingMc":
      return (
        <div className="en-split">
          <article className="en-reading">
            <h3>{exercise.heading}</h3>
            {exercise.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </article>
          <ol className="en-questions">
            {exercise.questions.map((question, index) => (
              <li key={index} className={markClass(mark(index))}>
                <p className="en-stem-text">{question.stem}</p>
                <Choices
                  label={t("english.player.question", { n: index + 1 })}
                  count={question.options.length}
                  texts={question.options}
                  value={answers[id(index)] as number | undefined}
                  onChange={(value) => set(id(index), value)}
                  disabled={locked}
                  expected={revealed ? question.answer : undefined}
                />
              </li>
            ))}
          </ol>
        </div>
      );

    case "crossText":
    case "multipleMatching": {
      const blocks =
        exercise.kind === "crossText"
          ? exercise.texts.map((text) => ({
              title: text.author,
              paragraphs: text.paragraphs,
            }))
          : exercise.sections;
      return (
        <div className="en-split">
          <article className="en-reading">
            <h3>{exercise.heading}</h3>
            {blocks.map((block, index) => (
              <section key={index} className="en-reading-section">
                <h4>
                  {exercise.kind === "crossText" ? `${letter(index)}, ` : ""}
                  {block.title}
                </h4>
                {block.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </section>
            ))}
          </article>
          <div>
            {exercise.kind === "multipleMatching" && (
              <p className="en-question-lead">
                {t("english.player.whichSection")}
              </p>
            )}
            <ol className="en-questions">
              {exercise.questions.map((question, index) => (
                <li key={index} className={markClass(mark(index))}>
                  <p className="en-stem-text">{question.prompt}</p>
                  <Choices
                    label={t("english.player.question", { n: index + 1 })}
                    count={blocks.length}
                    value={answers[id(index)] as number | undefined}
                    onChange={(value) => set(id(index), value)}
                    disabled={locked}
                    expected={revealed ? question.answer : undefined}
                  />
                </li>
              ))}
            </ol>
          </div>
        </div>
      );
    }

    case "gappedText": {
      const used = new Set(
        Object.values(answers).filter((value) => typeof value === "number"),
      );
      return (
        <div className="en-split">
          <article className="en-reading">
            <h3>{exercise.heading}</h3>
            {exercise.paragraphs.map((paragraph, index) => {
              if (typeof paragraph === "string")
                return <p key={index}>{paragraph}</p>;
              const gap = paragraph - 1;
              const value = answers[id(gap)];
              return (
                <p
                  key={index}
                  className={`en-paragraph-gap${markClass(mark(gap))}`}
                >
                  <span className="en-gap-number">{paragraph}</span>
                  <select
                    aria-label={gapLabel(gap)}
                    value={typeof value === "number" ? value : ""}
                    disabled={locked}
                    onChange={(event) =>
                      set(id(gap), Number(event.target.value))
                    }
                  >
                    <option value="" disabled>
                      {t("english.player.pickParagraph")}
                    </option>
                    {exercise.options.map((_, i) => (
                      <option key={i} value={i}>
                        {t("english.player.paragraph", { letter: letter(i) })}
                      </option>
                    ))}
                  </select>
                  <Mark item={mark(gap)} />
                  {typeof value === "number" && (
                    <span className="en-paragraph-preview">
                      {exercise.options[value]}
                    </span>
                  )}
                </p>
              );
            })}
          </article>
          <div>
            <p className="en-question-lead">{t("english.player.removed")}</p>
            <ol className="en-removed">
              {exercise.options.map((option, index) => (
                <li key={index} className={used.has(index) ? "is-used" : ""}>
                  <span className="en-choice-letter">{letter(index)}</span>
                  <p>{option}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      );
    }
  }
}

function GapText({
  text,
  renderGap,
}: {
  text: string;
  renderGap: (index: number) => ReactNode;
}) {
  const pieces = useMemo(() => splitGaps(text), [text]);
  return (
    <p className="en-gap-text">
      {pieces.map((piece, index) =>
        typeof piece === "string" ? (
          <span key={index}>{piece}</span>
        ) : (
          <span key={index}>{renderGap(piece.gap)}</span>
        ),
      )}
    </p>
  );
}

/** Seconds since the exercise was opened, while `running`. */
function useElapsed(running: boolean): number {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(
      () => setSeconds((value) => value + 1),
      1000,
    );
    return () => window.clearInterval(timer);
  }, [running]);
  return seconds;
}

const formatTime = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
