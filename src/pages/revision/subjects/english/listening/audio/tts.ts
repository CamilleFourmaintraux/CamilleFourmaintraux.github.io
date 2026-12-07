import { API_URL } from "../../../../../../lib/utils";
import { accentOfVoice, voiceName } from "./accents";
import { readClip, storeClip } from "./cache";

/**
 * Reads English texts aloud. First choice, the neural voices of the backend
 * (Azure, through POST /tts), kept in IndexedDB once fetched. When the
 * backend is slow, refuses (quota reached) or is not configured, the voices
 * of the browser read the same lines.
 */
export type Line = {
  /** Azure voice name, "en-GB-SoniaNeural". */
  voice: string;
  text: string;
  /** Silence after the line. */
  pauseMs?: number;
};

export type Source =
  | { kind: "neural"; cached: boolean }
  /** `twin`: Edge has the very same voices as Azure, read for free. */
  | { kind: "browser"; voices: string[]; twin: boolean };

export type Mode = "auto" | "neural" | "browser";

export type BackendState = "waking" | "ready" | "off" | "unreachable";

/** Waiting longer than this in auto mode switches to the browser voices. */
const AUTO_TIMEOUT_MS = 8_000;
/** A sleeping free Render service can take close to a minute to wake. */
const WAKE_TIMEOUT_MS = 70_000;

function withTimeout(ms: number, signal?: AbortSignal) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  const stop = () => controller.abort();
  signal?.addEventListener("abort", stop, { once: true });
  return {
    signal: controller.signal,
    done: () => {
      clearTimeout(timer);
      signal?.removeEventListener("abort", stop);
    },
  };
}

/** Same normalisation as the backend, so that both caches agree. */
export function normalise(lines: Line[], rate: number) {
  return {
    lines: lines.map(({ voice, text, pauseMs = 0 }) => ({
      voice,
      text: text.trim().replace(/\s+/g, " "),
      pauseMs,
    })),
    rate: Math.round(rate * 100) / 100,
  };
}

async function keyOf(body: ReturnType<typeof normalise>) {
  const bytes = new TextEncoder().encode(JSON.stringify(body));
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
}

/** Asks the backend whether the neural voices are ready; wakes it up. */
export async function wakeBackend(): Promise<BackendState> {
  const timeout = withTimeout(WAKE_TIMEOUT_MS);
  try {
    const response = await fetch(`${API_URL}/tts/status`, {
      cache: "no-store",
      signal: timeout.signal,
    });
    if (!response.ok) return "unreachable";
    const status = (await response.json()) as { enabled?: boolean };
    return status.enabled ? "ready" : "off";
  } catch {
    return "unreachable";
  } finally {
    timeout.done();
  }
}

/** The MP3 of the lines, from IndexedDB or from the backend. */
export async function neuralAudio(
  lines: Line[],
  rate: number,
  {
    timeoutMs = AUTO_TIMEOUT_MS,
    signal,
  }: { timeoutMs?: number; signal?: AbortSignal } = {},
): Promise<{ blob: Blob; cached: boolean }> {
  const body = normalise(lines, rate);
  const key = await keyOf(body).catch(() => null);
  if (key) {
    const stored = await readClip(key);
    if (stored) return { blob: stored, cached: true };
  }
  const timeout = withTimeout(timeoutMs, signal);
  try {
    const response = await fetch(`${API_URL}/tts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: timeout.signal,
    });
    if (!response.ok) throw new Error(`TTS ${response.status}`);
    const blob = await response.blob();
    if (key) void storeClip(key, blob);
    return { blob, cached: false };
  } finally {
    timeout.done();
  }
}

/** Plays an audio file to the end, or until `signal` aborts. */
export function playBlob(
  blob: Blob,
  signal?: AbortSignal,
  onPlaying?: () => void,
): Promise<void> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    const end = () => {
      audio.pause();
      URL.revokeObjectURL(url);
      signal?.removeEventListener("abort", end);
      resolve();
    };
    audio.onended = end;
    audio.onplaying = () => onPlaying?.();
    audio.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Audio could not be played"));
    };
    signal?.addEventListener("abort", end, { once: true });
    audio.play().catch((error) => {
      URL.revokeObjectURL(url);
      reject(error);
    });
  });
}

// ----- Voices of the browser -----

export const browserSpeechAvailable = () =>
  typeof window !== "undefined" && "speechSynthesis" in window;

/** The voices of the browser, which some browsers only list after a while. */
export function browserVoices(): Promise<SpeechSynthesisVoice[]> {
  if (!browserSpeechAvailable()) return Promise.resolve([]);
  const now = speechSynthesis.getVoices();
  if (now.length) return Promise.resolve(now);
  return new Promise((resolve) => {
    const done = () => resolve(speechSynthesis.getVoices());
    speechSynthesis.addEventListener("voiceschanged", done, { once: true });
    setTimeout(done, 1500);
  });
}

const langOf = (voice: SpeechSynthesisVoice) => voice.lang.replace("_", "-");

/** Natural sounding voices first: Edge "Online (Natural)", then Google. */
const quality = (voice: SpeechSynthesisVoice) =>
  /natural|neural/i.test(voice.name)
    ? 2
    : /google|premium|enhanced/i.test(voice.name)
      ? 1
      : 0;

/**
 * The browser voice closest to a locale: same locale, else British English,
 * else any English. `speaker` takes another voice of the same locale for
 * the second person of a dialogue, when there is one.
 */
export function pickBrowserVoice(
  voices: SpeechSynthesisVoice[],
  locale: string,
  speaker = 0,
) {
  const english = voices.filter((voice) => /^en/i.test(langOf(voice)));
  for (const wanted of [locale, "en-GB", "en"]) {
    const matches = english
      .filter((voice) => langOf(voice).startsWith(wanted))
      .sort((a, b) => quality(b) - quality(a));
    if (matches.length) return matches[speaker % matches.length];
  }
  return undefined;
}

/**
 * The browser twin of an Azure voice: Edge lists the same neural voices,
 * "Microsoft Ryan Online (Natural) - English (United Kingdom)", for free.
 */
export function findTwin(voices: SpeechSynthesisVoice[], azureVoice: string) {
  const locale = accentOfVoice(azureVoice)?.locale;
  const name = voiceName(azureVoice);
  return voices.find(
    (voice) =>
      langOf(voice) === locale &&
      new RegExp(`\\b${name}\\b.*online`, "i").test(voice.name),
  );
}

/** One browser voice per line, and whether they are all Azure twins. */
export function planBrowser(lines: Line[], voices: SpeechSynthesisVoice[]) {
  const speakers = [...new Set(lines.map((line) => line.voice))];
  const twins = speakers.map((voice) => findTwin(voices, voice));
  const twin = twins.every(Boolean);
  const plan = lines.map((line) => {
    const speaker = speakers.indexOf(line.voice);
    return twin
      ? twins[speaker]
      : pickBrowserVoice(
          voices,
          accentOfVoice(line.voice)?.locale ?? "en-GB",
          speaker,
        );
  });
  const names = [
    ...new Set(plan.flatMap((voice) => (voice ? [voice.name] : []))),
  ];
  return { plan, names, twin };
}

/** Reads the lines with the voices of the browser. */
export async function speakWithBrowser(
  lines: Line[],
  rate: number,
  {
    signal,
    onStart,
  }: { signal?: AbortSignal; onStart?: (source: Source) => void } = {},
): Promise<Source> {
  if (!browserSpeechAvailable()) throw new Error("No speech synthesis");
  const { plan, names, twin } = planBrowser(lines, await browserVoices());
  const source: Source = { kind: "browser", voices: names, twin };
  speechSynthesis.cancel();
  onStart?.(source);
  for (const [index, line] of lines.entries()) {
    if (signal?.aborted) break;
    const voice = plan[index];
    const locale = accentOfVoice(line.voice)?.locale ?? "en-GB";
    await new Promise<void>((resolve) => {
      const utterance = new SpeechSynthesisUtterance(line.text);
      utterance.lang = voice ? langOf(voice) : locale;
      if (voice) utterance.voice = voice;
      utterance.rate = rate;
      const stop = () => {
        speechSynthesis.cancel();
        resolve();
      };
      utterance.onend = () => {
        signal?.removeEventListener("abort", stop);
        resolve();
      };
      utterance.onerror = utterance.onend;
      signal?.addEventListener("abort", stop, { once: true });
      speechSynthesis.speak(utterance);
    });
    if (line.pauseMs && !signal?.aborted)
      await new Promise((resolve) => setTimeout(resolve, line.pauseMs));
  }
  return source;
}

/**
 * Reads the lines. "auto" uses the Azure twins of the browser when it has
 * them all (Edge), else the neural voices of the backend, else the other
 * browser voices. "neural" waits for the backend however long it takes to
 * wake. `onStart` tells which voices are used as soon as the audio starts.
 */
export async function speak(
  lines: Line[],
  {
    rate = 1,
    mode = "auto",
    signal,
    onStart,
  }: {
    rate?: number;
    mode?: Mode;
    signal?: AbortSignal;
    onStart?: (source: Source) => void;
  } = {},
): Promise<Source> {
  if (mode === "auto" && browserSpeechAvailable()) {
    const { twin } = planBrowser(lines, await browserVoices());
    if (twin) return speakWithBrowser(lines, rate, { signal, onStart });
  }
  if (mode !== "browser") {
    try {
      const { blob, cached } = await neuralAudio(lines, rate, {
        timeoutMs: mode === "neural" ? WAKE_TIMEOUT_MS : AUTO_TIMEOUT_MS,
        signal,
      });
      const source: Source = { kind: "neural", cached };
      if (!signal?.aborted)
        await playBlob(blob, signal, () => onStart?.(source));
      return source;
    } catch (error) {
      if (mode === "neural" || signal?.aborted) throw error;
    }
  }
  return speakWithBrowser(lines, rate, { signal, onStart });
}
