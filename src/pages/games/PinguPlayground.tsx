import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { useTranslation } from "react-i18next";
import { faGamepad } from "@fortawesome/free-solid-svg-icons";
import Page, { Section } from "@/ui/Page";
import "./pingu.css";

/** Subset of the API exposed by public/js/pingu.js (loaded from index.html). */
type PinguState = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  grounded: boolean;
  gliding: boolean;
  flapsLeft: number;
  controlled: boolean;
  anim: string;
  sleeping: boolean;
  platforms: number;
  scanMs: number;
  ground: string | null;
};

type PinguApi = {
  spawn(options?: Record<string, unknown>): PinguApi;
  destroy(): void;
  setControl(on: boolean): PinguApi;
  debug(on: boolean): PinguApi;
  readonly controlled: boolean;
  state(): PinguState;
};

declare global {
  interface Window {
    Pingu?: PinguApi;
  }
}

const READOUT_INTERVAL = 250;

/** A ledge of a course: horizontal position in %, height from the floor in px. */
type Ledge = { left: number; bottom: number; width: number };

const STAIRS: Ledge[] = [
  { left: 4, bottom: 70, width: 16 },
  { left: 22, bottom: 160, width: 16 },
  { left: 40, bottom: 250, width: 16 },
  { left: 58, bottom: 340, width: 16 },
  { left: 76, bottom: 430, width: 16 },
];

// Gaps of ~180 px: a full jump (~125 px) is not enough, one flap is.
const TOWER: Ledge[] = [
  { left: 8, bottom: 170, width: 22 },
  { left: 38, bottom: 350, width: 22 },
  { left: 68, bottom: 530, width: 22 },
];

// Climb the stack on the left, then glide across the gap to the right.
const GLIDE: Ledge[] = [
  { left: 2, bottom: 120, width: 18 },
  { left: 2, bottom: 250, width: 18 },
  { left: 2, bottom: 380, width: 18 },
  { left: 56, bottom: 180, width: 22 },
];

function Course({ ledges, height }: { ledges: Ledge[]; height: number }) {
  return (
    <div className="pingu-course" style={{ height }} aria-hidden="true">
      {ledges.map((ledge, i) => (
        <div
          key={i}
          className="pingu-ledge"
          style={
            {
              left: `${ledge.left}%`,
              bottom: `${ledge.bottom}px`,
              width: `${ledge.width}%`,
            } as CSSProperties
          }
        />
      ))}
      <div className="pingu-floor" />
    </div>
  );
}

/**
 * Same look as the site sections, without the fade-in of <Section>: a course
 * hidden at opacity 0 has no platforms yet, and Pingu would fall through it.
 */
function CourseSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="section section-stacked">
      <h2 className="section-title">
        <span>{title}</span>
      </h2>
      <div className="section-body">{children}</div>
    </section>
  );
}

/** A button Pingu can bump or press: counts the hits and shows the last one. */
function ActionTarget() {
  const { t } = useTranslation();
  const [hits, setHits] = useState(0);
  const [last, setLast] = useState("");
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = ref.current;
    if (!button) return;
    const onBump = () => setLast(t("pingu.actions.bumped"));
    const onPress = () => setLast(t("pingu.actions.pressed"));
    button.addEventListener("pingu:bump", onBump);
    button.addEventListener("pingu:press", onPress);
    return () => {
      button.removeEventListener("pingu:bump", onBump);
      button.removeEventListener("pingu:press", onPress);
    };
  }, [t]);

  // The button hangs above a floor: bump it from the floor, or land on it
  // and press down.
  return (
    <>
      <div className="pingu-course pingu-target-zone">
        {/* A plain button: no attribute, Pingu finds it on his own. */}
        <button
          ref={ref}
          type="button"
          className="button button-primary pingu-target"
          onClick={() => setHits((n) => n + 1)}
        >
          {t("pingu.actions.target", { count: hits })}
        </button>
        <label className="pingu-target pingu-target-check">
          <input type="checkbox" /> {t("pingu.actions.checkbox")}
        </label>
        <button
          type="button"
          className="button pingu-target pingu-target-off"
          data-pingu-action="none"
          onClick={() => setLast(t("pingu.actions.mouseOnly"))}
        >
          {t("pingu.actions.ignored")}
        </button>
        <div className="pingu-floor" aria-hidden="true" />
      </div>
      <p className="pingu-target-status" aria-live="polite">
        {last}
      </p>
    </>
  );
}

function usePinguState() {
  const [state, setState] = useState<PinguState | null>(null);
  useEffect(() => {
    const id = window.setInterval(() => {
      setState(window.Pingu ? window.Pingu.state() : null);
    }, READOUT_INTERVAL);
    return () => window.clearInterval(id);
  }, []);
  return state;
}

export default function PinguPlayground() {
  const { t } = useTranslation();
  const state = usePinguState();
  const [debug, setDebug] = useState(false);

  // Leave the platform overlay off on the other pages.
  useEffect(() => () => void window.Pingu?.debug(false), []);

  const toggleDebug = () => {
    window.Pingu?.debug(!debug);
    setDebug(!debug);
  };

  const toggleControl = () => {
    const pingu = window.Pingu;
    if (pingu) pingu.setControl(!pingu.controlled);
  };

  const dropHere = () => {
    const pingu = window.Pingu;
    if (!pingu) return;
    pingu.destroy();
    pingu.spawn({ y: window.scrollY + 40 });
    pingu.setControl(true);
    if (debug) pingu.debug(true);
  };

  const round = (n: number) => Math.round(n);

  return (
    <Page
      title={t("pingu.title")}
      icon={faGamepad}
      lead={<p>{t("pingu.lead")}</p>}
    >
      <Section title={t("pingu.controls.title")}>
        <ul className="pingu-keys">
          <li>
            <kbd>←</kbd> <kbd>→</kbd> {t("pingu.controls.walk")}
          </li>
          <li>
            <kbd>↑</kbd> {t("pingu.controls.jump")}
          </li>
          <li>
            <kbd>↑</kbd> {t("pingu.controls.flap")}
          </li>
          <li>
            <kbd>↑</kbd> {t("pingu.controls.glide")}
          </li>
          <li>
            <kbd>↓</kbd> {t("pingu.controls.crouch")}
          </li>
          <li>
            <kbd>↓</kbd>
            <kbd>↓</kbd> / <kbd>↓</kbd>+<kbd>↑</kbd> {t("pingu.controls.drop")}
          </li>
          <li>
            <kbd>P</kbd> / <kbd>Esc</kbd> {t("pingu.controls.toggle")}
          </li>
          <li>
            <kbd>{t("pingu.controls.mouse")}</kbd> {t("pingu.controls.drag")}
          </li>
        </ul>
        <div className="pingu-actions">
          <button
            type="button"
            className="button button-primary"
            onClick={dropHere}
          >
            {t("pingu.actions.drop")}
          </button>
          <button type="button" className="button" onClick={toggleControl}>
            {state?.controlled
              ? t("pingu.actions.release")
              : t("pingu.actions.control")}
          </button>
          <button
            type="button"
            className="button"
            onClick={toggleDebug}
            aria-pressed={debug}
          >
            {debug
              ? t("pingu.actions.hidePlatforms")
              : t("pingu.actions.showPlatforms")}
          </button>
        </div>
        {state ? (
          <dl className="pingu-readout">
            <dt>{t("pingu.state.position")}</dt>
            <dd>
              {round(state.x)}, {round(state.y)}
            </dd>
            <dt>{t("pingu.state.speed")}</dt>
            <dd>
              {round(state.vx)}, {round(state.vy)}
            </dd>
            <dt>{t("pingu.state.animation")}</dt>
            <dd>
              {state.anim}
              {state.sleeping ? ` (${t("pingu.state.asleep")})` : ""}
            </dd>
            <dt>{t("pingu.state.flaps")}</dt>
            <dd>{state.flapsLeft}</dd>
            <dt>{t("pingu.state.ground")}</dt>
            <dd>
              <code>{state.ground ?? t("pingu.state.floor")}</code>
            </dd>
            <dt>{t("pingu.state.platforms")}</dt>
            <dd>
              {state.platforms} ({state.scanMs.toFixed(1)} ms)
            </dd>
          </dl>
        ) : (
          <p>{t("pingu.state.missing")}</p>
        )}
      </Section>

      <CourseSection title={t("pingu.stairs.title")}>
        <p>{t("pingu.stairs.text")}</p>
        <Course ledges={STAIRS} height={520} />
      </CourseSection>

      <CourseSection title={t("pingu.tower.title")}>
        <p>{t("pingu.tower.text")}</p>
        <Course ledges={TOWER} height={620} />
      </CourseSection>

      <CourseSection title={t("pingu.glide.title")}>
        <p>{t("pingu.glide.text")}</p>
        <Course ledges={GLIDE} height={620} />
      </CourseSection>

      <CourseSection title={t("pingu.interact.title")}>
        <p>{t("pingu.interact.text")}</p>
        <ActionTarget />
        <p>{t("pingu.interact.top")}</p>
      </CourseSection>

      <CourseSection title={t("pingu.special.title")}>
        <p>{t("pingu.special.clip")}</p>
        <div className="pingu-clip" aria-hidden="true">
          <div className="pingu-clip-bar" />
        </div>
        <p>{t("pingu.special.moving")}</p>
        <div className="pingu-mover" aria-hidden="true" />
        <div className="pingu-ignored" data-pingu="ignore">
          {t("pingu.special.ignored")}
        </div>
        <div className="pingu-course pingu-course-low" aria-hidden="true">
          <div className="pingu-floor" />
        </div>
      </CourseSection>
    </Page>
  );
}
