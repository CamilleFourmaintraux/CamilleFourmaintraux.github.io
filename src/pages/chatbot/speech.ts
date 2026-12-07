/**
 * Reads a bot answer aloud with the voices of the browser (speechSynthesis).
 * Nothing goes through the backend.
 */
export type SpeechLang = "fr" | "en";

export const speechAvailable = () =>
  typeof window !== "undefined" && "speechSynthesis" in window;

const FRENCH =
  /\b(le|la|les|des|une|est|et|je|il|vous|pour|dans|avec|sur|qui|que|pas|son|ses|aussi|mais)\b|[éèêàùçœ]/gi;
const ENGLISH =
  /\b(the|and|is|are|you|of|to|in|for|with|on|who|that|not|his|he|also|but|has|was)\b/gi;

/** French or English, from the words of the text; `fallback` when unsure. */
export function detectLang(text: string, fallback: SpeechLang): SpeechLang {
  const fr = text.match(FRENCH)?.length ?? 0;
  const en = text.match(ENGLISH)?.length ?? 0;
  if (fr === en) return fallback;
  return fr > en ? "fr" : "en";
}

/** Links keep their label, raw URLs and Markdown marks are not read. */
function toSpeech(text: string): string {
  return text
    .replace(/\[([^\]\n]+)\]\([^)\s]+\)/g, "$1")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/[*_#`>]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Chrome stops long utterances after about 15 s: read sentence by sentence. */
function chunks(text: string): string[] {
  return text.match(/[^.!?…]+[.!?…]*\s*/g)?.map((s) => s.trim()) ?? [text];
}

const quality = (voice: SpeechSynthesisVoice) =>
  /natural|neural/i.test(voice.name)
    ? 2
    : /google|premium|enhanced/i.test(voice.name)
      ? 1
      : 0;

function pickVoice(lang: SpeechLang) {
  return speechSynthesis
    .getVoices()
    .filter((voice) => voice.lang.toLowerCase().startsWith(lang))
    .sort((a, b) => quality(b) - quality(a))[0];
}

let reading = 0;

/** Stops what is being read; the pending `onEnd` is not called. */
export function stopSpeaking() {
  reading++;
  if (speechAvailable()) speechSynthesis.cancel();
}

/** Reads `text`, then calls `onEnd` unless another reading took over. */
export function speak(text: string, lang: SpeechLang, onEnd: () => void) {
  stopSpeaking();
  const id = reading;
  const voice = pickVoice(lang);
  const parts = chunks(toSpeech(text)).filter(Boolean);
  if (parts.length === 0) return onEnd();
  parts.forEach((part, i) => {
    const utterance = new SpeechSynthesisUtterance(part);
    utterance.lang = voice?.lang ?? (lang === "fr" ? "fr-FR" : "en-GB");
    if (voice) utterance.voice = voice;
    if (i === parts.length - 1) {
      utterance.onend = utterance.onerror = () => {
        if (id === reading) onEnd();
      };
    }
    speechSynthesis.speak(utterance);
  });
}
