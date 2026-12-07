import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  faCircleCheck,
  faCircleXmark,
  faCopy,
  faHeadphones,
  faPlay,
  faShuffle,
  faStop,
  faTrashCan,
} from "@fortawesome/free-solid-svg-icons";
import Icon from "@/ui/Icon";
import {
  ACCENTS,
  MAIN_ACCENTS,
  accentOfVoice,
  voiceName,
  type Accent,
  type AccentId,
  type Gender,
} from "../audio/accents";
import { clearClips, clipCount } from "../audio/cache";
import {
  readNotes,
  setMark,
  summary,
  writeNotes,
  type LabNotes,
  type VoiceKind,
} from "../audio/labNotes";
import {
  SAMPLE_IDS,
  customLines,
  sampleLines,
  sampleText,
  type SampleId,
} from "../audio/samples";
import {
  browserSpeechAvailable,
  browserVoices,
  speak,
  wakeBackend,
  type BackendState,
  type Line,
  type Mode,
  type Source,
} from "../audio/tts";
import "../listening.css";

const RATES = [0.85, 1, 1.15];
const GENDERS: Gender[] = ["female", "male"];
type Choice = SampleId | "custom";

type Heard = { accent: Accent; voice: string; source: Source };
type Blind = {
  accent: Accent;
  gender: Gender;
  sample: SampleId;
  guess?: AccentId;
};

const pick = <T,>(items: T[]) =>
  items[Math.floor(Math.random() * items.length)];

/**
 * Voice lab (phase L0 of the listening plan): the same texts read in every
 * accent by the neural voices of the backend and by the browser, a mark
 * from 1 to 5 for each, and a blind test. The marks choose the voices of
 * the listening exercises.
 */
export default function VoiceLab() {
  const { t } = useTranslation();
  const [backend, setBackend] = useState<BackendState>("waking");
  const [choice, setChoice] = useState<Choice>("sentence");
  const [custom, setCustom] = useState("");
  const [rate, setRate] = useState(1);
  const [showText, setShowText] = useState(false);
  const [playing, setPlaying] = useState<string | null>(null);
  const [heard, setHeard] = useState<Heard | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notes, setNotes] = useState<LabNotes>(readNotes);
  const [clips, setClips] = useState(0);
  const [voices, setVoices] = useState<string[]>([]);
  const [blind, setBlind] = useState<Blind | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const [copied, setCopied] = useState(false);
  const controller = useRef<AbortController | null>(null);

  useEffect(() => {
    let alive = true;
    void wakeBackend().then((state) => alive && setBackend(state));
    void clipCount().then((count) => alive && setClips(count));
    void browserVoices().then(
      (list) =>
        alive &&
        setVoices(
          list
            .filter((voice) => /^en/i.test(voice.lang))
            .map((voice) => `${voice.name} (${voice.lang})`),
        ),
    );
    return () => {
      alive = false;
      controller.current?.abort();
    };
  }, []);

  const stop = useCallback(() => {
    controller.current?.abort();
    controller.current = null;
    setPlaying(null);
  }, []);

  const play = useCallback(
    async (key: string, lines: Line[], mode: Mode) => {
      controller.current?.abort();
      const current = new AbortController();
      controller.current = current;
      setPlaying(key);
      setError(null);
      setHeard(null);
      const accent = accentOfVoice(lines[0].voice);
      try {
        const source = await speak(lines, {
          rate,
          mode,
          signal: current.signal,
          onStart: (started) => {
            if (accent && !key.startsWith("blind") && !current.signal.aborted)
              setHeard({ accent, voice: lines[0].voice, source: started });
          },
        });
        if (source.kind === "neural" && !source.cached)
          void clipCount().then(setClips);
      } catch {
        if (!current.signal.aborted)
          setError(
            mode === "browser"
              ? t("english.voiceLab.errorBrowser")
              : t("english.voiceLab.errorNeural"),
          );
      } finally {
        if (controller.current === current) {
          controller.current = null;
          setPlaying(null);
        }
      }
    },
    [rate, t],
  );

  const linesFor = (accent: Accent, gender?: Gender): Line[] =>
    choice === "custom"
      ? customLines(custom.trim(), accent, gender ?? "female")
      : sampleLines(choice, accent, choice === "dialogue" ? undefined : gender);

  const mark = (accent: AccentId, kind: VoiceKind, value: number) => {
    const next = setMark(
      notes,
      accent,
      kind,
      notes[accent]?.[kind] === value ? null : value,
    );
    setNotes(next);
    writeNotes(next);
  };

  const newBlind = () => {
    const round: Blind = {
      accent: pick(MAIN_ACCENTS),
      gender: pick(GENDERS),
      sample: pick<SampleId>(["sentence", "numbers", "hesitation"]),
    };
    setBlind(round);
    void play(
      "blind",
      sampleLines(round.sample, round.accent, round.gender),
      "auto",
    );
  };

  const guess = (id: AccentId) => {
    if (!blind || blind.guess) return;
    setBlind({ ...blind, guess: id });
    setScore((old) => ({
      right: old.right + (id === blind.accent.id ? 1 : 0),
      total: old.total + 1,
    }));
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary(notes, score, voices));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const canPlay = choice !== "custom" || custom.trim().length > 0;
  const neuralOff = backend === "off" || backend === "unreachable";
  const speechOk = browserSpeechAvailable();

  const row = (accent: Accent) => {
    const entry = notes[accent.id] ?? {};
    const neuralButtons =
      choice === "dialogue" ? [undefined] : GENDERS.map((gender) => gender);
    return (
      <li key={accent.id} className="li-accent">
        <p className="li-accent-name">
          <strong>{t(`english.accents.${accent.id}`)}</strong>{" "}
          <span className="li-locale">{accent.locale}</span>
        </p>
        <div className="li-accent-play">
          {neuralButtons.map((gender) => {
            const key = `${accent.id}-neural-${gender ?? "duo"}`;
            const label = gender
              ? t(`english.voiceLab.play.${gender}`, {
                  name: voiceName(accent.voices[gender]),
                })
              : t("english.voiceLab.play.azure");
            return (
              <button
                key={key}
                type="button"
                className="button"
                disabled={!canPlay || neuralOff}
                aria-pressed={playing === key}
                onClick={() =>
                  playing === key
                    ? stop()
                    : void play(key, linesFor(accent, gender), "neural")
                }
              >
                <Icon icon={playing === key ? faStop : faPlay} /> {label}
              </button>
            );
          })}
          <button
            type="button"
            className="button"
            disabled={!canPlay || !speechOk}
            aria-pressed={playing === `${accent.id}-browser`}
            onClick={() =>
              playing === `${accent.id}-browser`
                ? stop()
                : void play(`${accent.id}-browser`, linesFor(accent), "browser")
            }
          >
            <Icon icon={playing === `${accent.id}-browser` ? faStop : faPlay} />{" "}
            {t("english.voiceLab.play.browser")}
          </button>
        </div>
        <div className="li-marks">
          {(["neural", "browser"] as const).map((kind) => (
            <Marks
              key={kind}
              label={t(`english.voiceLab.mark.${kind}`)}
              value={entry[kind]}
              onMark={(value) => mark(accent.id, kind, value)}
            />
          ))}
        </div>
      </li>
    );
  };

  return (
    <div className="li-lab">
      <p className="rv-section-lead">{t("english.voiceLab.lead")}</p>
      {!voices.some((name) => /online.*natural/i.test(name)) && (
        <p className="rv-tip">{t("english.voiceLab.edgeTip")}</p>
      )}

      <p className={`li-status is-${backend}`} role="status">
        <Icon icon={faHeadphones} /> {t(`english.voiceLab.status.${backend}`)}
        {" · "}
        {t("english.voiceLab.cache", { count: clips })}
        {clips > 0 && (
          <button
            type="button"
            className="link-button"
            onClick={() => void clearClips().then(() => setClips(0))}
          >
            <Icon icon={faTrashCan} /> {t("english.voiceLab.clearCache")}
          </button>
        )}
      </p>

      <section className="rv-block" aria-labelledby="li-text-title">
        <h2 id="li-text-title" className="rv-block-title">
          {t("english.voiceLab.textTitle")}
        </h2>
        <div
          className="rv-chip-row"
          role="group"
          aria-labelledby="li-text-title"
        >
          {[...SAMPLE_IDS, "custom" as const].map((id) => (
            <button
              key={id}
              type="button"
              className="chip"
              aria-pressed={choice === id}
              onClick={() => setChoice(id)}
            >
              {t(`english.voiceLab.samples.${id}`)}
            </button>
          ))}
        </div>
        {choice === "custom" ? (
          <label className="li-custom">
            <span>{t("english.voiceLab.customLabel")}</span>
            <textarea
              value={custom}
              maxLength={1000}
              rows={3}
              lang="en"
              placeholder={t("english.voiceLab.customPlaceholder")}
              onChange={(event) => setCustom(event.target.value)}
            />
          </label>
        ) : (
          <details
            className="li-text"
            open={showText}
            onToggle={(event) => setShowText(event.currentTarget.open)}
          >
            <summary>{t("english.voiceLab.showText")}</summary>
            {sampleText(choice).map((text, index) => (
              <p key={index} lang="en">
                {text}
              </p>
            ))}
          </details>
        )}
        <div
          className="rv-chip-row"
          role="group"
          aria-label={t("english.voiceLab.speed")}
        >
          <span className="rv-setting-label">
            {t("english.voiceLab.speed")}
          </span>
          {RATES.map((value) => (
            <button
              key={value}
              type="button"
              className="chip"
              aria-pressed={rate === value}
              onClick={() => setRate(value)}
            >
              ×{value}
            </button>
          ))}
        </div>
      </section>

      {(heard || error) && (
        <p className={`li-heard${error ? " is-error" : ""}`} role="status">
          {error ??
            (heard &&
              (heard.source.kind === "neural"
                ? t("english.voiceLab.source.neural", {
                    accent: t(`english.accents.${heard.accent.id}`),
                    name: voiceName(heard.voice),
                  }) +
                  (heard.source.cached
                    ? t("english.voiceLab.source.cached")
                    : "")
                : heard.source.twin
                  ? t("english.voiceLab.source.twin", {
                      names: heard.source.voices.join(", "),
                    })
                  : heard.source.voices.length
                    ? t("english.voiceLab.source.browser", {
                        names: heard.source.voices.join(", "),
                      })
                    : t("english.voiceLab.source.browserNone")))}
        </p>
      )}

      <section aria-labelledby="li-accents-title">
        <h2 id="li-accents-title" className="rv-section-title">
          {t("english.voiceLab.accentsTitle")}
        </h2>
        <p className="rv-section-lead">{t("english.voiceLab.accentsLead")}</p>
        <ul className="li-accents">{MAIN_ACCENTS.map(row)}</ul>
        <details className="li-more">
          <summary>{t("english.voiceLab.moreAccents")}</summary>
          <ul className="li-accents">
            {ACCENTS.filter((accent) => !accent.main).map(row)}
          </ul>
        </details>
      </section>

      <section className="rv-block" aria-labelledby="li-blind-title">
        <h2 id="li-blind-title" className="rv-block-title">
          <Icon icon={faShuffle} /> {t("english.voiceLab.blind.title")}
        </h2>
        <p className="rv-section-lead">{t("english.voiceLab.blind.lead")}</p>
        <div className="page-actions">
          <button
            type="button"
            className="button button-primary"
            onClick={newBlind}
            disabled={!speechOk && neuralOff}
          >
            <Icon icon={faPlay} />{" "}
            {t(
              blind
                ? "english.voiceLab.blind.next"
                : "english.voiceLab.blind.start",
            )}
          </button>
          {blind && (
            <button
              type="button"
              className="button"
              onClick={() =>
                void play(
                  "blind",
                  sampleLines(blind.sample, blind.accent, blind.gender),
                  "auto",
                )
              }
            >
              {t("english.voiceLab.blind.again")}
            </button>
          )}
        </div>
        {blind && (
          <>
            <p id="li-blind-question">{t("english.voiceLab.blind.question")}</p>
            <div
              className="rv-chip-row"
              role="group"
              aria-labelledby="li-blind-question"
            >
              {MAIN_ACCENTS.map((accent) => {
                const state = !blind.guess
                  ? ""
                  : accent.id === blind.accent.id
                    ? " is-right"
                    : accent.id === blind.guess
                      ? " is-wrong"
                      : "";
                return (
                  <button
                    key={accent.id}
                    type="button"
                    className={`chip${state}`}
                    disabled={Boolean(blind.guess)}
                    onClick={() => guess(accent.id)}
                  >
                    {t(`english.accents.${accent.id}`)}
                  </button>
                );
              })}
            </div>
            {blind.guess && (
              <p className="li-blind-result" role="status">
                <Icon
                  icon={
                    blind.guess === blind.accent.id
                      ? faCircleCheck
                      : faCircleXmark
                  }
                />{" "}
                {t(
                  blind.guess === blind.accent.id
                    ? "english.voiceLab.blind.right"
                    : "english.voiceLab.blind.wrong",
                  {
                    accent: t(`english.accents.${blind.accent.id}`),
                    name: voiceName(blind.accent.voices[blind.gender]),
                  },
                )}
              </p>
            )}
            <p className="form-note">
              {t("english.voiceLab.blind.score", score)}
            </p>
          </>
        )}
      </section>

      <section className="rv-block" aria-labelledby="li-copy-title">
        <h2 id="li-copy-title" className="rv-block-title">
          {t("english.voiceLab.copyTitle")}
        </h2>
        <p className="rv-section-lead">{t("english.voiceLab.copyLead")}</p>
        <button type="button" className="button" onClick={() => void copy()}>
          <Icon icon={faCopy} />{" "}
          {t(copied ? "english.voiceLab.copied" : "english.voiceLab.copy")}
        </button>
        <details className="li-text">
          <summary>
            {t("english.voiceLab.browserList", { count: voices.length })}
          </summary>
          {voices.length ? (
            <ul>
              {voices.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          ) : (
            <p>{t("english.voiceLab.browserNone")}</p>
          )}
        </details>
      </section>
    </div>
  );
}

function Marks({
  label,
  value,
  onMark,
}: {
  label: string;
  value?: number;
  onMark: (value: number) => void;
}) {
  const { t } = useTranslation();
  return (
    <div className="li-mark" role="group" aria-label={label}>
      <span className="li-mark-label">{label}</span>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          className={`li-mark-dot${value !== undefined && n <= value ? " is-on" : ""}`}
          aria-pressed={value === n}
          aria-label={t("english.voiceLab.markValue", { mark: n })}
          onClick={() => onMark(n)}
        >
          {n}
        </button>
      ))}
    </div>
  );
}
