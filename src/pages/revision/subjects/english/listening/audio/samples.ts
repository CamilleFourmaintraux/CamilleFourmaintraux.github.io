import type { Accent, Gender } from "./accents";
import type { Line } from "./tts";

/**
 * Texts of the voice lab, written for it. Each one tests something the
 * listening paper relies on: natural rhythm, numbers and spelling, two
 * people talking, hesitations.
 */
export type SampleId = "sentence" | "numbers" | "dialogue" | "hesitation";

export const SAMPLE_IDS: SampleId[] = [
  "sentence",
  "numbers",
  "dialogue",
  "hesitation",
];

type Turn = { speaker: Gender; text: string };

const SAMPLES: Record<SampleId, Turn[]> = {
  sentence: [
    {
      speaker: "female",
      text: "I'd been meaning to call you, actually, but the week just ran away from me. Shall we grab a coffee on Thursday instead?",
    },
  ],
  numbers: [
    {
      speaker: "male",
      text: "The talk begins at a quarter to ten on the twenty-third of March. Tickets are thirty-seven pounds fifty, and the venue is on Wexford Road, that's W, E, X, F, O, R, D.",
    },
  ],
  dialogue: [
    {
      speaker: "female",
      text: "So, did the new timetable actually make a difference?",
    },
    {
      speaker: "male",
      text: "Honestly? Not as much as I'd hoped. We finish earlier, but the mornings are chaos.",
    },
    {
      speaker: "female",
      text: "Right, so it's swapped one problem for another.",
    },
    {
      speaker: "male",
      text: "Pretty much. Though I wouldn't go back to the old one, mind you.",
    },
  ],
  hesitation: [
    {
      speaker: "female",
      text: "Well, I mean... it's not that I disagree, exactly. It's more that, um, I'm not convinced we've really thought it through.",
    },
  ],
};

/** Lines of a sample read with an accent; `only` keeps a single voice. */
export function sampleLines(
  sample: SampleId,
  accent: Accent,
  only?: Gender,
): Line[] {
  return SAMPLES[sample].map(({ speaker, text }) => ({
    voice: accent.voices[only ?? speaker],
    text,
    pauseMs: 350,
  }));
}

/** Custom text typed in the lab, one voice. */
export const customLines = (text: string, accent: Accent, gender: Gender) => [
  { voice: accent.voices[gender], text: text.slice(0, 1000) },
];

/** The words of a sample, shown under the player once it has been heard. */
export const sampleText = (sample: SampleId) =>
  SAMPLES[sample].map((turn) => turn.text);
