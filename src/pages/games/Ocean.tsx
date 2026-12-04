import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import "./ocean.css";

/**
 * A playground for Pingu: open sea, ice floes and nothing else. Some floes
 * drift (horizontally or vertically, CSS animations that pingu.js follows
 * live). The quest hides more fish here, with more cans and killer whales.
 */

type Floe = {
  /** Left edge, % of the sea width. */
  left: number;
  /** Top edge, px from the top of the sea. */
  top: number;
  /** Width, px. */
  width: number;
  /** Drift: "x" or "y", distance in px (negative: left or up), seconds. */
  drift?: { axis: "x" | "y"; distance: number; duration: number };
};

const FLOES: Floe[] = [
  { left: 8, top: 120, width: 140 },
  { left: 62, top: 120, width: 160 },
  {
    left: 30,
    top: 230,
    width: 120,
    drift: { axis: "x", distance: 220, duration: 5 },
  },
  { left: 5, top: 340, width: 130 },
  { left: 72, top: 340, width: 120 },
  { left: 40, top: 450, width: 150 },
  {
    left: 15,
    top: 560,
    width: 110,
    drift: { axis: "y", distance: 220, duration: 6 },
  },
  {
    left: 72,
    top: 560,
    width: 130,
    drift: { axis: "x", distance: -200, duration: 4.5 },
  },
  { left: 45, top: 670, width: 120 },
  { left: 28, top: 780, width: 120 },
  { left: 80, top: 780, width: 110 },
  {
    left: 55,
    top: 890,
    width: 130,
    drift: { axis: "x", distance: -220, duration: 5.5 },
  },
  { left: 10, top: 1000, width: 150 },
  {
    left: 75,
    top: 1000,
    width: 120,
    drift: { axis: "y", distance: 220, duration: 5 },
  },
  { left: 38, top: 1110, width: 120 },
  {
    left: 18,
    top: 1220,
    width: 110,
    drift: { axis: "x", distance: 200, duration: 4 },
  },
  { left: 5, top: 1330, width: 120 },
  { left: 70, top: 1330, width: 140 },
  {
    left: 40,
    top: 1440,
    width: 110,
    drift: { axis: "y", distance: 240, duration: 6.5 },
  },
  { left: 8, top: 1550, width: 130 },
  { left: 80, top: 1550, width: 110 },
  {
    left: 58,
    top: 1660,
    width: 140,
    drift: { axis: "x", distance: -240, duration: 6 },
  },
  { left: 25, top: 1770, width: 120 },
  {
    left: 3,
    top: 1880,
    width: 110,
    drift: { axis: "x", distance: 180, duration: 4.5 },
  },
  { left: 70, top: 1880, width: 130 },
  { left: 42, top: 1990, width: 150 },
];

/** Height of the sea, seabed included. */
const DEPTH = 2200;

export default function Ocean() {
  const { t } = useTranslation();
  return (
    <section className="ocean" style={{ height: DEPTH }}>
      <h1 className="sr-only">{t("ocean.title")}</h1>
      {FLOES.map(({ left, top, width, drift }, i) => (
        <div
          key={i}
          className={"ocean-floe" + (drift ? ` ocean-drift-${drift.axis}` : "")}
          aria-hidden="true"
          style={
            {
              // Small screens: the floe stays inside the sea.
              left: `min(${left}%, calc(100% - ${width}px))`,
              top,
              width,
              "--distance": drift
                ? `clamp(-40vw, ${drift.distance}px, 40vw)`
                : undefined,
              animationDuration: drift ? `${drift.duration}s` : undefined,
              animationDelay: drift ? `${-i * 0.7}s` : undefined,
            } as CSSProperties
          }
        />
      ))}
      <div className="ocean-seabed" aria-hidden="true" />
    </section>
  );
}
