import type { Outline } from "../../../practice/types";

/** Lesson and card ids of the course, for the hub. Checked by the tests. */
export const FLOWS_OUTLINE: Outline = {
  lessons: {
    "fl-def": "network",
    "fl-cut": "cuts",
    "fl-residual": "residual",
    "fl-ff": "ford",
    "fl-mincut": "ford",
    "fl-apps": "apps",
    "fl-exam": "exam",
  },
  cards: [
    "fl-card-flow",
    "fl-card-val",
    "fl-card-cut",
    "fl-card-weak",
    "fl-card-res",
    "fl-card-ff",
    "fl-card-maxmin",
    "fl-card-cert",
    "fl-card-int",
  ],
};
