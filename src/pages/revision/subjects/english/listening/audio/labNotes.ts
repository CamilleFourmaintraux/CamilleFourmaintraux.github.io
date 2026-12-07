import { ACCENTS, type AccentId } from "./accents";

/**
 * Marks given in the voice lab, from 1 to 5, per accent and per kind of
 * voice. They only serve to choose the voices of the exercises, so they
 * stay outside the subject save (no XP, no streak, not in the exports).
 */
export type VoiceKind = "neural" | "browser";
export type LabNotes = Partial<
  Record<AccentId, Partial<Record<VoiceKind, number>>>
>;

export const LAB_KEY = "english-voice-lab";

export function readNotes(): LabNotes {
  try {
    const raw = JSON.parse(localStorage.getItem(LAB_KEY) ?? "{}");
    return cleanNotes(raw);
  } catch {
    return {};
  }
}

export function writeNotes(notes: LabNotes) {
  try {
    localStorage.setItem(LAB_KEY, JSON.stringify(notes));
  } catch {
    // Storage full or blocked: the marks stay for this visit only.
  }
}

/** Keeps known accents and marks 1 to 5 only. */
export function cleanNotes(raw: unknown): LabNotes {
  const notes: LabNotes = {};
  if (!raw || typeof raw !== "object") return notes;
  for (const accent of ACCENTS) {
    const entry = (raw as Record<string, unknown>)[accent.id];
    if (!entry || typeof entry !== "object") continue;
    for (const kind of ["neural", "browser"] as const) {
      const mark = (entry as Record<string, unknown>)[kind];
      if (
        Number.isInteger(mark) &&
        (mark as number) >= 1 &&
        (mark as number) <= 5
      )
        (notes[accent.id] ??= {})[kind] = mark as number;
    }
  }
  return notes;
}

export function setMark(
  notes: LabNotes,
  accent: AccentId,
  kind: VoiceKind,
  mark: number | null,
): LabNotes {
  const entry = { ...notes[accent] };
  if (mark === null) delete entry[kind];
  else entry[kind] = mark;
  return { ...notes, [accent]: entry };
}

/**
 * Plain text summary to paste in a message, one accent per line:
 * "en-IE  Azure 4/5  browser 2/5".
 */
export function summary(
  notes: LabNotes,
  blind: { right: number; total: number },
  browserVoices: string[],
) {
  const lines = ACCENTS.filter((accent) => notes[accent.id]).map((accent) => {
    const entry = notes[accent.id] ?? {};
    const mark = (kind: VoiceKind) => (entry[kind] ? `${entry[kind]}/5` : "-");
    return `${accent.locale}  Azure ${mark("neural")}  browser ${mark("browser")}`;
  });
  if (blind.total) lines.push(`Blind test: ${blind.right}/${blind.total}`);
  if (browserVoices.length)
    lines.push(`Browser voices: ${browserVoices.join(", ")}`);
  return lines.join("\n");
}
