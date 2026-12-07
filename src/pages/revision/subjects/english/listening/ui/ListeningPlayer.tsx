import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import {
  faCircleCheck,
  faCircleXmark,
  faEye,
  faFlagCheckered,
  faPlay,
  faRotateLeft,
  faSpellCheck,
  faStop,
} from "@fortawesome/free-solid-svg-icons";
import Icon from "@/ui/Icon";
import { letter } from "../../engine/grade";
import type { ItemResult, Result } from "../../engine/types";
import Choices from "../../ui/Choices";
import { Feedback, Mark, type Mode } from "../../ui/Player";
import {
  MAIN_ACCENTS,
  findAccent,
  voiceName,
  type AccentId,
} from "../audio/accents";
import { speak, type Source } from "../audio/tts";
import {
  accentXp,
  castAccents,
  castKey,
  gradeAccents,
  gradeListening,
  listeningItemId,
  trackLines,
  tracksOf,
  type AccentGuesses,
  type ListeningAnswers,
} from "../engine/listening";
import type { ChoiceQuestion, ListeningExercise, Track } from "../engine/types";
import "../listening.css";

/** Each audio is heard twice in the exam. */
const EXAM_PLAYS = 2;

type Props = {
  exercise: ListeningExercise;
  mode: Mode;
  /** Called once per attempt, the first time the answers are checked. */
  onResult: (result: Result, bonus: { right: number; total: number }) => void;
};

const newSeed = () => Math.floor(Math.random() * 2 ** 31);

const markClass = (item: ItemResult | undefined) =>
  !item ? "" : item.points === item.max ? " is-right" : " is-wrong";

export default function ListeningPlayer({ exercise, mode, onResult }: Props) {
  const { t } = useTranslation();
  const [seed, setSeed] = useState(newSeed);
  const cast = useMemo(() => castAccents(exercise, seed), [exercise, seed]);
  const tracks = tracksOf(exercise);
  const [answers, setAnswers] = useState<ListeningAnswers>({});
  const [guesses, setGuesses] = useState<AccentGuesses>({});
  const [plays, setPlays] = useState<Record<number, number>>({});
  const [sources, setSources] = useState<Record<number, Source>>({});
  const [playing, setPlaying] = useState<number | null>(null);
  const [failed, setFailed] = useState<number | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [recorded, setRecorded] = useState(false);
  const controller = useRef<AbortController | null>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => controller.current?.abort(), []);

  // An audio really had its accent with Azure or the same voices in Edge.
  const trusted = Object.fromEntries(
    tracks.map((_, index) => {
      const source = sources[index];
      return [
        index,
        source?.kind === "neural" ||
          (source?.kind === "browser" && source.twin),
      ];
    }),
  );

  const byId = useMemo(
    () => new Map(result?.items.map((item) => [item.id, item]) ?? []),
    [result],
  );
  const id = (index: number) => listeningItemId(exercise.id, index);
  const mark = (index: number) => byId.get(id(index));
  const set = (key: string, value: string | number) => {
    setAnswers((previous) => ({ ...previous, [key]: value }));
    if (result && !revealed) setResult(null);
  };

  const stop = () => {
    controller.current?.abort();
    controller.current = null;
    setPlaying(null);
  };

  const play = async (index: number) => {
    controller.current?.abort();
    const current = new AbortController();
    controller.current = current;
    setPlaying(index);
    setFailed(null);
    setPlays((old) => ({ ...old, [index]: (old[index] ?? 0) + 1 }));
    try {
      await speak(trackLines(tracks[index], index, cast), {
        signal: current.signal,
        onStart: (source) => setSources((old) => ({ ...old, [index]: source })),
      });
    } catch {
      if (!current.signal.aborted) setFailed(index);
    } finally {
      if (controller.current === current) {
        controller.current = null;
        setPlaying(null);
      }
    }
  };

  const bonus = gradeAccents(exercise, cast, guesses, trusted);

  const check = (reveal: boolean) => {
    stop();
    const next = gradeListening(exercise, answers);
    setResult(next);
    setRevealed(reveal);
    if (!recorded && reveal) {
      setRecorded(true);
      onResult(next, bonus);
    }
    requestAnimationFrame(() => summaryRef.current?.focus());
  };

  const restart = () => {
    stop();
    setSeed(newSeed());
    setAnswers({});
    setGuesses({});
    setPlays({});
    setSources({});
    setResult(null);
    setRevealed(false);
    setRecorded(false);
  };

  const trackBlock = (index: number, heading?: string) => {
    const track = tracks[index];
    const count = plays[index] ?? 0;
    const left = mode === "exam" ? EXAM_PLAYS - count : Infinity;
    const source = sources[index];
    const bonusSpeaker = track.speakers.find((s) => s.id === track.bonus);
    const accent = cast[castKey(index, track.bonus)];
    return (
      <section className="li-track" aria-label={heading ?? track.intro}>
        {heading && <h3 className="li-track-title">{heading}</h3>}
        {heading !== track.intro && (
          <p className="li-track-intro" lang="en">
            {track.intro}
          </p>
        )}
        <div className="li-track-controls">
          {playing === index ? (
            <button type="button" className="button" onClick={stop}>
              <Icon icon={faStop} /> {t("english.listening.stop")}
            </button>
          ) : (
            <button
              type="button"
              className="button button-primary"
              disabled={left <= 0 || revealed || playing !== null}
              onClick={() => void play(index)}
            >
              <Icon icon={faPlay} />{" "}
              {mode === "exam"
                ? t("english.listening.playExam", {
                    n: Math.min(count + 1, EXAM_PLAYS),
                    max: EXAM_PLAYS,
                  })
                : t(
                    count
                      ? "english.listening.playAgain"
                      : "english.listening.play",
                  )}
            </button>
          )}
          {source && (
            <span className="li-source">
              {source.kind === "neural" || source.twin
                ? t("english.listening.sourceNeural")
                : t("english.listening.sourceBrowser")}
            </span>
          )}
        </div>
        {failed === index && (
          <p className="rv-warning" role="alert">
            {t("english.listening.failed")}
          </p>
        )}

        {count > 0 && !revealed && (
          <div className="li-bonus">
            {trusted[index] ? (
              <>
                <p className="li-bonus-label" id={`li-bonus-${index}`}>
                  {t("english.listening.bonus.question", {
                    name: bonusSpeaker?.name,
                  })}
                </p>
                <div
                  className="rv-chip-row"
                  role="group"
                  aria-labelledby={`li-bonus-${index}`}
                >
                  {MAIN_ACCENTS.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      className="chip"
                      aria-pressed={guesses[index] === option.id}
                      onClick={() =>
                        setGuesses((old) => ({
                          ...old,
                          [index]:
                            old[index] === option.id ? undefined : option.id,
                        }))
                      }
                    >
                      {t(`english.accents.${option.id}`)}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              source && (
                <p className="form-note">
                  {t("english.listening.bonus.unavailable")}
                </p>
              )
            )}
          </div>
        )}

        {revealed && (
          <>
            {trusted[index] && guesses[index] !== undefined && (
              <p className="li-bonus-result">
                <Icon
                  icon={
                    guesses[index] === accent ? faCircleCheck : faCircleXmark
                  }
                />{" "}
                {t(
                  guesses[index] === accent
                    ? "english.listening.bonus.right"
                    : "english.listening.bonus.wrong",
                  {
                    name: bonusSpeaker?.name,
                    accent: t(`english.accents.${accent}`),
                  },
                )}
              </p>
            )}
            <Transcript track={track} index={index} cast={cast} />
          </>
        )}
      </section>
    );
  };

  const choiceQuestion = (question: ChoiceQuestion, index: number) => (
    <li key={index} className={markClass(mark(index))}>
      <p className="en-stem-text" lang="en">
        {question.stem} <Mark item={mark(index)} />
      </p>
      <Choices
        label={t("english.listening.question", { n: index + 1 })}
        count={question.options.length}
        texts={question.options}
        value={answers[id(index)] as number | undefined}
        onChange={(value) => set(id(index), value)}
        disabled={revealed}
        expected={revealed ? question.answer : undefined}
      />
    </li>
  );

  let body: ReactNode;
  switch (exercise.kind) {
    case "lExtracts":
      body = exercise.extracts.map((extract, e) => (
        <div key={e} className="li-block">
          {trackBlock(e, t("english.listening.extract", { n: e + 1 }))}
          <ol className="en-questions" start={e * 2 + 1} lang="en">
            {extract.questions.map((question, q) =>
              choiceQuestion(question, e * 2 + q),
            )}
          </ol>
        </div>
      ));
      break;
    case "lInterview":
      body = (
        <div className="li-block">
          {trackBlock(0)}
          <ol className="en-questions" lang="en">
            {exercise.questions.map(choiceQuestion)}
          </ol>
        </div>
      );
      break;
    case "lSentences":
      body = (
        <div className="li-block">
          {trackBlock(0)}
          <ol className="li-sentences" lang="en">
            {exercise.sentences.map((sentence, index) => {
              const value = answers[id(index)];
              return (
                <li key={index} className={markClass(mark(index))}>
                  {sentence.before}{" "}
                  <input
                    type="text"
                    className="li-gap"
                    aria-label={t("english.listening.question", {
                      n: index + 1,
                    })}
                    value={typeof value === "string" ? value : ""}
                    disabled={revealed}
                    autoComplete="off"
                    spellCheck={false}
                    onChange={(event) => set(id(index), event.target.value)}
                  />{" "}
                  {sentence.after} <Mark item={mark(index)} />
                </li>
              );
            })}
          </ol>
        </div>
      );
      break;
    case "lMatching": {
      let offset = 0;
      body = (
        <>
          <p className="rv-section-lead" lang="en">
            {exercise.intro}
          </p>
          <div className="li-speakers">
            {exercise.tracks.map((_, index) => (
              <div key={index}>{trackBlock(index, `Speaker ${index + 1}`)}</div>
            ))}
          </div>
          {exercise.tasks.map((task, taskIndex) => {
            const start = offset;
            offset += task.answers.length;
            return (
              <section key={taskIndex} className="li-task" lang="en">
                <h3 className="li-track-title">{task.prompt}</h3>
                <ol className="li-task-options">
                  {task.options.map((option, o) => (
                    <li key={o}>
                      <span className="en-choice-letter">{letter(o)}</span>{" "}
                      {option}
                    </li>
                  ))}
                </ol>
                <ul className="li-task-answers">
                  {task.answers.map((_, speaker) => {
                    const index = start + speaker;
                    const value = answers[id(index)];
                    return (
                      <li key={speaker} className={markClass(mark(index))}>
                        <label>
                          <span>Speaker {speaker + 1}</span>
                          <select
                            value={typeof value === "number" ? value : ""}
                            disabled={revealed}
                            onChange={(event) =>
                              set(id(index), Number(event.target.value))
                            }
                          >
                            <option value="" disabled>
                              …
                            </option>
                            {task.options.map((_, o) => (
                              <option key={o} value={o}>
                                {letter(o)}
                              </option>
                            ))}
                          </select>
                        </label>
                        <Mark item={mark(index)} />
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </>
      );
      break;
    }
  }

  return (
    <div className={`en-player li-player li-kind-${exercise.kind}`}>
      <p className="en-instructions">
        {t(`english.listening.instructions.${exercise.kind}`)}
      </p>
      <p className="form-note">
        {t(
          mode === "exam"
            ? "english.listening.examNote"
            : "english.listening.practiceNote",
        )}
      </p>

      {body}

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
              {revealed && result.points === result.max && (
                <span className="badge">{t("english.player.perfect")}</span>
              )}
            </p>
            {revealed && bonus.total > 0 && (
              <p>
                {t("english.listening.bonus.summary", {
                  right: bonus.right,
                  total: bonus.total,
                  xp: accentXp(bonus),
                })}
              </p>
            )}
            {!revealed && <p>{t("english.player.retryHint")}</p>}
            {revealed && <Feedback items={result.items} t={t} />}
          </div>
        )}
      </div>
    </div>
  );
}

/** Words of a track, with each speaker's name and accent of the attempt. */
function Transcript({
  track,
  index,
  cast,
}: {
  track: Track;
  index: number;
  cast: Record<string, AccentId>;
}) {
  const { t } = useTranslation();
  return (
    <details className="li-text li-transcript">
      <summary>{t("english.listening.transcript")}</summary>
      <dl>
        {track.script.map((turn, n) => {
          const speaker = track.speakers.find((s) => s.id === turn.speaker);
          const accent = findAccent(cast[castKey(index, turn.speaker)] ?? "gb");
          return (
            <div key={n} className="li-turn">
              <dt>
                {speaker?.name}
                {accent && (
                  <span className="li-locale">
                    {" "}
                    {t(`english.accents.${accent.id}`)},{" "}
                    {voiceName(accent.voices[speaker?.gender ?? "female"])}
                  </span>
                )}
              </dt>
              <dd lang="en">{turn.text}</dd>
            </div>
          );
        })}
      </dl>
    </details>
  );
}
