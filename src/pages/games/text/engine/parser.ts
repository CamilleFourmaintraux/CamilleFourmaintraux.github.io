// From typed text to an intent: which verb, which objects, which direction
// or duration. The parser reads French and English, whatever the language
// of the interface, and looks for names among what the player can perceive.

import {
  comp,
  children,
  conscious,
  hands,
  has,
  heldIn,
  nameKey,
  nameState,
  placeOf,
  subtree,
  within,
  type Game,
} from "./world";
import { isDark } from "./systems";
import type { LangData } from "./lang";
import type { Id, Intent, Lang, Pending } from "./types";

/** What each verb expects after it. */
export const VERBS: Record<
  string,
  {
    obj?: "one" | "many";
    ind?: boolean;
    dir?: boolean;
    duration?: boolean;
    /** The object may be left out: the verb finds the obvious one. */
    optional?: boolean;
    /** A body part can be named ("at the head"). */
    aim?: boolean;
    /** About a person, with an optional topic. */
    people?: boolean;
  }
> = {
  look: {},
  examine: { obj: "one" },
  go: { dir: true },
  exits: {},
  take: { obj: "many", ind: true },
  drop: { obj: "many", ind: true },
  put: { obj: "many", ind: true },
  inventory: {},
  wait: { duration: true },
  rest: { duration: true },
  time: {},
  status: {},
  help: {},
  light: { obj: "one", ind: true },
  extinguish: { obj: "one" },
  eat: { obj: "one" },
  destroy: { obj: "one" },
  open: { obj: "one" },
  close: { obj: "one" },
  attack: { obj: "one", ind: true, aim: true, optional: true },
  defend: {},
  throw: { obj: "one", ind: true, aim: true },
  bandage: { obj: "one", aim: true, optional: true },
  wear: { obj: "one" },
  takeoff: { obj: "one" },
  give: { obj: "one", ind: true },
  shout: {},
  talk: { people: true },
  ask: { people: true },
  threaten: { people: true },
  persuade: { people: true },
  lie: { people: true },
  beg: { people: true },
  insult: { people: true },
  bribe: { people: true },
  flee: {},
  spare: { people: true },
  surrender: {},
  apologize: { people: true },
  thank: { people: true },
  drink: { obj: "one", optional: true },
  sleep: {},
  cauterize: { obj: "one", aim: true, optional: true },
  burn: { obj: "one" },
  tear: { obj: "one", optional: true },
  wrap: { obj: "one", ind: true },
  swap: {},
  load: {},
  use: { obj: "one", ind: true },
  steal: { obj: "one", ind: true, optional: true },
  climb: { obj: "one", optional: true },
  push: { obj: "one" },
  lookDown: {},
  glanceBack: {},
  again: {},
  request: { obj: "one", ind: true, optional: true },
  giveBack: {},
  think: {},
  listen: {},
  hide: {},
  search: { obj: "one", optional: true },
  where: {},
  playDead: {},
  despair: {},
  pray: {},
  sing: {},
  dance: {},
  heat: { obj: "one", ind: true, optional: true },
  meta: {},
  buy: {},
  sell: { obj: "one", ind: true },
  barter: { obj: "one" },
  haggle: {},
  wares: {},
  pay: {},
  show: { obj: "one", ind: true },
};

export type Parsed =
  | { kind: "empty" }
  | { kind: "yes" }
  | { kind: "no" }
  | { kind: "intent"; intent: Intent }
  | { kind: "unknownVerb"; word: string }
  | { kind: "unknownWord"; word: string }
  | { kind: "notHere"; dark: boolean }
  | { kind: "noExit"; dir?: string }
  | { kind: "question" }
  | { kind: "notYet"; word: string }
  | { kind: "relative" }
  | { kind: "meta" }
  | { kind: "mood"; mood: string }
  | { kind: "impossible" }
  | { kind: "giveOrGet" }
  | { kind: "askFor" }
  | { kind: "narrator"; key: string }
  | { kind: "far"; place?: Id }
  | { kind: "farWhich"; places: Id[] }
  | { kind: "which"; intent: Intent; slot: "obj" | "ind"; options: Id[] }
  | { kind: "what"; intent: Intent; slot: "obj" | "ind" };

// ---------------------------------------------------------------------------
// Words.

const fold = (text: string) =>
  text
    .toLowerCase()
    .replace(/[’`´]/g, "'")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae");

/** Light stemming so that plurals match: "pommes" -> "pomme". */
const stem = (word: string) =>
  word.length > 3 && /[sx]$/.test(word) ? word.slice(0, -1) : word;

export function tokenize(L: LangData[], text: string): string[] {
  // English contractions: "don't" -> "do not", "let's" -> "let us".
  let folded = fold(text)
    .replace(/n't\b/g, " not")
    .replace(/\b(let)'s\b/g, "$1 us")
    // "The landlord's purse" is no "is".
    .replace(
      /\b(?!(?:it|that|what|where|who|here|there|he|she|how|when)')([a-z]+)'s(?=\s+[a-z])/g,
      "$1",
    )
    .replace(/'(s|re|ll|d|ve|m)\b/g, " $1");
  // Elisions: "l'épée" -> "le epee", "jusqu'au" -> "jusque au".
  folded = folded.replace(/\b([a-z]+)'/g, (_whole, word: string) => {
    for (const lang of L) {
      if (lang.elisions[word]) return ` ${lang.elisions[word]} `;
    }
    return ` ${word} `;
  });
  return folded
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

const normalized = new WeakMap<LangData, LangData>();

/** The word lists of a language, folded like typed text (no accents). */
function normalize(L: LangData): LangData {
  const cached = normalized.get(L);
  if (cached) return cached;
  const words = (list: string[]) => list.map(fold);
  const keys = <T>(record: Record<string, T>) =>
    Object.fromEntries(
      Object.entries(record).map(([k, v]) => [fold(k), v]),
    ) as Record<string, T>;
  const lists = (record: Record<string, string[]>) =>
    Object.fromEntries(Object.entries(record).map(([k, v]) => [k, words(v)]));
  const out: LangData = {
    ...L,
    stop: words(L.stop),
    pronouns: words(L.pronouns),
    all: words(L.all),
    yes: words(L.yes),
    no: words(L.no),
    until: words(L.until),
    preps: lists(L.preps),
    softPreps: lists(L.softPreps),
    topics: lists(L.topics),
    questions: words(L.questions),
    later: words(L.later),
    relative: words(L.relative),
    back: words(L.back),
    fillers: words(L.fillers),
    copulas: words(L.copulas),
    meta: words(L.meta),
    impossible: words(L.impossible),
    andWords: words(L.andWords),
    moods: lists(L.moods),
    lots: words(L.lots),
    sip: words(L.sip),
    questionLeads: words(L.questionLeads),
    selfWords: words(L.selfWords),
    giveWords: words(L.giveWords),
    receiveWords: words(L.receiveWords),
    bodyWords: words(L.bodyWords),
    purpose: words(L.purpose),
    forWords: words(L.forWords),
    priceWords: words(L.priceWords),
    wantWords: words(L.wantWords),
    returnWords: words(L.returnWords),
    coinWords: words(L.coinWords),
    leaveWords: words(L.leaveWords),
    enterWords: words(L.enterWords),
    goFillers: words(L.goFillers),
    narrator: {
      names: words(L.narrator.names),
      self: words(L.narrator.self),
      you: words(L.narrator.you),
      past: words(L.narrator.past),
      be: words(L.narrator.be),
      qtypes: lists(L.narrator.qtypes) as LangData["narrator"]["qtypes"],
      topics: lists(L.narrator.topics) as LangData["narrator"]["topics"],
    },
    dirs: lists(L.dirs),
    numbers: keys(L.numbers),
    units: keys(L.units),
    times: keys(L.times),
    ordinals: keys(L.ordinals),
    elisions: Object.fromEntries(
      Object.entries(L.elisions).map(([k, v]) => [fold(k), fold(v)]),
    ),
  };
  normalized.set(L, out);
  return out;
}

/** The languages to read with: the interface one first, then the other. */
export function langsFor(g: Game, lang: Lang): LangData[] {
  const other: Lang = lang === "fr" ? "en" : "fr";
  return [normalize(g.content.langs[lang]), normalize(g.content.langs[other])];
}

function wordSet(L: LangData[], words: string[]): Set<string> {
  return new Set(words.flatMap((w) => tokenize(L, w)).map(stem));
}

/** Every word for a name of the language files, in both languages. */
function wordsFor(L: LangData[], key: string): Set<string> {
  const words = L.flatMap((lang) => {
    const def = lang.names[key];
    return def ? [def.n, ...(def.w ?? [])] : [];
  });
  const stop = new Set(L.flatMap((lang) => lang.stop));
  return new Set([...wordSet(L, words)].filter((word) => !stop.has(word)));
}

/** Every word that names this entity, in both languages. */
function namesOf(g: Game, L: LangData[], id: Id): Set<string> {
  const key = nameKey(g, id);
  const state = nameState(g, id);
  const words: string[] = [];
  for (const lang of L) {
    const def = lang.names[key];
    if (!def) continue;
    words.push(def.n, ...(def.w ?? []));
    if (state && def.adj?.[state]) words.push(def.adj[state]);
  }
  // Someone lying senseless or dead is also "the body".
  if (has(g, id, "actor") && !conscious(g, id))
    for (const lang of L) words.push(...lang.bodyWords);
  const stop = new Set(L.flatMap((lang) => lang.stop));
  return new Set([...wordSet(L, words)].filter((w) => !stop.has(w)));
}

/** Everything the player can refer to right now. */
export function scope(g: Game): Id[] {
  const player = g.st.player;
  const own = subtree(g, player);
  const place = placeOf(g, player);
  // In the dark, people nearby are still heard, and what lies on the
  // ground can be found by feeling around, the pockets of someone lying
  // there too. Not the belongings of someone standing.
  if (isDark(g, place)) {
    const near = children(g, place).filter(
      (id) =>
        id !== player &&
        (has(g, id, "actor") ||
          (!has(g, id, "scenery") && !has(g, id, "place"))),
    );
    const onBodies = near
      .filter((id) => has(g, id, "actor") && !conscious(g, id))
      .flatMap((id) =>
        subtree(g, id).filter((x) => x !== id && !has(g, x, "part")),
      );
    // The ways out are felt along the walls, and so are their doors.
    const doors = (comp(g, place, "place")?.exits ?? []).flatMap((exit) =>
      exit.door ? [exit.door] : [],
    );
    return [...new Set([...own, ...near, ...onBodies, ...doors])];
  }
  const seen = new Set(own);
  const visit = (id: Id) => {
    if (seen.has(id)) return;
    seen.add(id);
    // Someone awake shows what they hold and wear, not their pockets.
    if (has(g, id, "actor") && id !== player) {
      const open = !conscious(g, id) || comp(g, id, "mind")?.surrendered;
      for (const child of children(g, id)) {
        if (open) visit(child);
        else if (has(g, child, "wearable")) seen.add(child);
        else if (comp(g, child, "container")?.kind === "hand") {
          for (const held of children(g, child)) seen.add(held);
        }
      }
      return;
    }
    for (const child of children(g, id)) visit(child);
  };
  visit(place);
  for (const exit of comp(g, place, "place")?.exits ?? []) {
    if (exit.door) seen.add(exit.door);
  }
  // Other people's hands are not things to name.
  return [...seen].filter(
    (id) => id !== player && (!has(g, id, "part") || within(g, id, player)),
  );
}

// ---------------------------------------------------------------------------
// Parsing.

interface Words {
  L: LangData[];
  stop: Set<string>;
}

function matchPhrase(tokens: string[], phrases: string[], L: LangData[]) {
  let best = 0;
  for (const phrase of phrases) {
    const words = tokenize(L, phrase);
    if (words.length > best && words.every((w, i) => tokens[i] === w)) {
      best = words.length;
    }
  }
  return best;
}

/** Finds the verb at the start of the sentence, in either language. */
function findVerb(L: LangData[], tokens: string[]) {
  let rest = tokens;
  // "je prends", "I take", "let's go", "je vais prendre", "please".
  const filler = (t: string) =>
    ["je", "i"].includes(t) || L.some((lang) => lang.fillers.includes(t));
  while (rest.length > 1 && filler(rest[0])) rest = rest.slice(1);
  while (rest.length > 1 && filler(rest[rest.length - 1]))
    rest = rest.slice(0, -1);
  for (const lang of L) {
    let best: { verb: string; length: number } | undefined;
    for (const [verb, phrases] of Object.entries(lang.verbs)) {
      const length = matchPhrase(rest, phrases, L);
      if (length > (best?.length ?? 0)) best = { verb, length };
    }
    if (best) return { verb: best.verb, rest: rest.slice(best.length), lang };
  }
  return undefined;
}

function findDir(L: LangData[], tokens: string[]): string | undefined {
  for (const lang of L) {
    for (const [dir, words] of Object.entries(lang.dirs)) {
      if (tokens.some((t) => words.map(fold).includes(t))) return dir;
    }
  }
  return undefined;
}

function splitAnd(L: LangData[], tokens: string[]): string[][] {
  const parts: string[][] = [[]];
  for (const t of tokens) {
    if (L.some((l) => l.andWords.includes(t))) parts.push([]);
    else parts[parts.length - 1].push(t);
  }
  return parts.filter((part) => part.length > 0);
}

const isAll = (L: LangData[], tokens: string[]) => {
  const stop = new Set(L.flatMap((l) => l.stop));
  const content = tokens.filter((t) => !stop.has(t));
  return (
    content.length > 0 &&
    content.every((t) => L.some((lang) => lang.all.includes(t)))
  );
};

const isPronoun = (L: LangData[], t: string) =>
  L.some((lang) => lang.pronouns.includes(t));

/** Splits "the apple in the barrel" around its preposition. */
function splitPrep(L: LangData[], tokens: string[]) {
  for (let i = 0; i < tokens.length; i++) {
    // "take a nail": a first word that is also an article ("a", the French
    // "à" once accents are folded away) is not a preposition.
    if (i === 0 && L.some((lang) => lang.stop.includes(tokens[0]))) continue;
    for (const lang of L) {
      for (const [prep, words] of Object.entries(lang.preps)) {
        if (words.includes(tokens[i])) {
          return { obj: tokens.slice(0, i), prep, ind: tokens.slice(i + 1) };
        }
      }
    }
  }
  return { obj: tokens, prep: undefined, ind: [] as string[] };
}

/** Levenshtein distance, stopping early above 1. */
/** Edit distance with swaps of two neighbours (Damerau), capped. */
export function distance(a: string, b: string, cap = 2): number {
  if (Math.abs(a.length - b.length) > cap) return cap + 1;
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(
        d[i - 1][j] + 1,
        d[i][j - 1] + 1,
        d[i - 1][j - 1] + cost,
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
}

/** How many typos a word of this length may carry. */
const allowed = (word: string) =>
  word.length >= 8 ? 2 : word.length >= 4 ? 1 : 0;

/** Same word, the start of it, or one typo away. */
function close(word: string, name: string): boolean {
  if (word === name) return true;
  if (word.length >= 3 && name.startsWith(word)) return true;
  return word.length >= 5 && distance(word, name) <= allowed(word);
}

/** Every word that names something in the game, in both languages. */
/** Something that knows whether it holds a word. */
interface WordSet {
  has(word: string): boolean;
}

/** Built once per language and kept: the names change only with content. */
const VOCABULARY = new WeakMap<LangData, Set<string>>();
const KNOWN = new WeakMap<LangData, Set<string>>();

const union = (sets: Set<string>[]): WordSet => ({
  has: (word) => sets.some((set) => set.has(word)),
});

/** Every word that names a thing, in the languages being read. */
function vocabulary(w: Words): WordSet {
  return union(
    w.L.map((lang) => {
      let set = VOCABULARY.get(lang);
      if (!set) {
        set = new Set(
          Object.values(lang.names)
            .flatMap((def) => [
              def.n,
              ...(def.w ?? []),
              ...Object.values(def.adj ?? {}),
            ])
            .flatMap((word) => tokenize([lang], word))
            .map(stem),
        );
        VOCABULARY.set(lang, set);
      }
      return set;
    }),
  );
}

function splitSoft(L: LangData[], tokens: string[]) {
  for (let i = tokens.length - 2; i > 0; i--) {
    if (
      L.some((lang) =>
        Object.values(lang.softPreps).some((words) =>
          words.includes(tokens[i]),
        ),
      )
    ) {
      return { obj: tokens.slice(0, i), ind: tokens.slice(i + 1) };
    }
  }
  return undefined;
}

type Resolved =
  | { ok: Id[] }
  | { none: "unknown"; word: string }
  | { none: "notHere" }
  | { many: Id[] }
  | { empty: true };

/** Finds the entities a phrase names among `candidates`. */
export function resolve(
  g: Game,
  w: Words,
  tokens: string[],
  candidates: Id[],
): Resolved {
  const content = tokens.filter((t) => !w.stop.has(t) && !isPronoun(w.L, t));
  if (content.length === 0) {
    if (tokens.some((t) => isPronoun(w.L, t))) {
      const it = g.st.it.filter((id) => candidates.includes(id));
      if (it.length > 0) return { ok: it };
    }
    return { empty: true };
  }
  const wanted = content.map(stem);
  const found = candidates.filter((id) => {
    const names = namesOf(g, w.L, id);
    return wanted.every((word) => names.has(word));
  });
  if (found.length === 0) {
    // A typo or a word cut short ("mush"): close enough, if only one fits.
    const fuzzy = candidates.filter((id) => {
      const names = [...namesOf(g, w.L, id)];
      return wanted.every((word) => names.some((name) => close(word, name)));
    });
    found.push(...fuzzy);
  }
  // "Tanneur" names the tanner before Tanners' Street.
  if (found.length > 1 && found.some((id) => !has(g, id, "place"))) {
    const things = found.filter((id) => !has(g, id, "place"));
    found.length = 0;
    found.push(...things);
  }
  // "The mug" is the full one, when there is one.
  const full = found.filter((id) => nameState(g, id) !== "empty");
  if (full.length > 0 && full.length < found.length) {
    found.length = 0;
    found.push(...full);
  }
  if (found.length === 1) return { ok: found };
  if (found.length > 1) {
    // Identical things (two apples) do not need a question.
    const same = new Set(
      found.map(
        (id) =>
          `${comp(g, id, "count")?.many ?? nameKey(g, id)}/${nameState(g, id) ?? ""}`,
      ),
    );
    // Of two loaves, the one that nobody else owns.
    return same.size === 1
      ? { ok: [found.find((id) => !has(g, id, "owned")) ?? found[0]] }
      : { many: found };
  }
  // Is every word known somewhere in the game? Then it is just not here.
  const known = vocabulary(w);
  const unknown = wanted.find((word) => !known.has(word));
  // Words the game does not know are ignored if the rest still names
  // something: "throw it like Donkey Kong" throws it.
  if (unknown) {
    const kept = content.filter((_, i) => known.has(wanted[i]));
    if (kept.length > 0) {
      const retry = resolve(g, w, kept, candidates);
      if ("ok" in retry || "many" in retry) return retry;
    } else if (tokens.some((t) => isPronoun(w.L, t))) {
      const it = g.st.it.filter((id) => candidates.includes(id));
      if (it.length > 0) return { ok: it };
    }
  }
  return unknown
    ? { none: "unknown", word: content[wanted.indexOf(unknown)] }
    : { none: "notHere" };
}

/** "Until 9pm", "jusqu'à 21h30", "until nine in the evening". */
function clockTime(L: LangData[], tokens: string[]): number | undefined {
  for (const [i, t] of tokens.entries()) {
    const digits = /^(\d{1,2})(h|am|pm)?(\d{2})?$/.exec(t);
    const word = L.map((lang) => lang.numbers[t]).find((n) => n !== undefined);
    // "Until a customer comes": articles are numbers too.
    const spelled = word !== undefined && word > 1 ? word : undefined;
    let hour = digits ? Number(digits[1]) : spelled;
    if (hour === undefined || hour > 24) continue;
    const after = tokens.slice(i + 1);
    const minutes = digits?.[3] ?? after.find((x) => /^\d{2}$/.test(x)) ?? 0;
    const late = [digits?.[2], ...after].some(
      (x) => x === "pm" || (x && L.some((lang) => (lang.times[x] ?? 0) >= 720)),
    );
    if (late && hour < 12) hour += 12;
    // "Et quart", "moins le quart", "half past", "quarter to".
    const all = tokens.join(" ");
    const part = /\b(quart|quarter)\b/.test(all)
      ? 15
      : /\b(demie?|half)\b/.test(all)
        ? 30
        : 0;
    const before = /\bmoins\b|\bquarter to\b/.test(all) ? -part : part;
    return (hour * 60 + Math.min(Number(minutes), 59) + before + 1440) % 1440;
  }
  return undefined;
}

function parseDuration(
  L: LangData[],
  tokens: string[],
): { minutes?: number; until?: number } {
  const lookup = <T>(
    pick: (lang: LangData) => Record<string, T>,
    t: string,
  ) => {
    for (const lang of L) if (pick(lang)[t] !== undefined) return pick(lang)[t];
    return undefined;
  };
  if (tokens.some((t) => L.some((lang) => lang.until.includes(t)))) {
    const clock = clockTime(L, tokens);
    if (clock !== undefined) return { until: clock };
    for (const t of tokens) {
      const minute = lookup((lang) => lang.times, t);
      if (minute !== undefined) return { until: minute };
    }
  }
  for (const t of tokens) {
    const minute = lookup((lang) => lang.times, t);
    if (minute !== undefined && !lookup((lang) => lang.units, t))
      return { until: minute };
  }
  let total = 0;
  let number: number | undefined;
  let factor = 1;
  let lastUnit = 0;
  for (const t of tokens) {
    const glued = /^(\d+)h(\d+)?$/.exec(t) ?? /^(\d+)(min|mn|m)$/.exec(t);
    // "Wait 14h" names an hour of the day; "wait 2h", a length of time.
    if (
      glued &&
      t.includes("h") &&
      Number(glued[1]) >= 10 &&
      Number(glued[1]) < 24
    )
      return { until: Number(glued[1]) * 60 + Number(glued[2] ?? 0) };
    if (glued) {
      if (glued[2] && /^\d+$/.test(glued[2]))
        total += Number(glued[1]) * 60 + Number(glued[2]);
      else total += Number(glued[1]) * (t.endsWith("h") ? 60 : 1);
      continue;
    }
    if (/^\d+$/.test(t)) {
      number = Number(t);
      continue;
    }
    if (t === "demi" || t === "half") factor = 0.5;
    else if (t === "quart" || t === "quarter") factor = 0.25;
    const num = lookup((lang) => lang.numbers, t);
    if (num !== undefined) number = num;
    const unit = lookup((lang) => lang.units, t);
    if (unit !== undefined) {
      total += (number ?? 1) * unit * factor;
      lastUnit = unit;
      number = undefined;
      factor = 1;
    }
  }
  // "une heure 30": a bare number after hours counts as minutes.
  if (number !== undefined)
    total += lastUnit === 60 ? number : number * (lastUnit || 1);
  return total > 0 ? { minutes: Math.round(total) } : {};
}

/** Exits of the current place, with every word that names each one. */
function exitWords(g: Game, w: Words) {
  const place = placeOf(g, g.st.player);
  return (comp(g, place, "place")?.exits ?? []).map((exit) => {
    const words = new Set(namesOf(g, w.L, exit.to));
    if (exit.door)
      for (const word of namesOf(g, w.L, exit.door)) words.add(word);
    return words;
  });
}

/**
 * Places the player knows by name: those visited, and those seen from there
 * (the ends of their exits). Never the whole world: in a city of hundreds of
 * streets, "the street" means one of the few the player has walked.
 */
function knownPlaces(g: Game): Id[] {
  const out = new Set<Id>();
  for (const id of [...(g.st.visited ?? []), placeOf(g, g.st.player)]) {
    out.add(id);
    for (const exit of comp(g, id, "place")?.exits ?? []) {
      out.add(exit.to);
      if (exit.door) out.add(exit.door);
    }
  }
  return [...out];
}

/** A known place named by these words, not next to here; or several. */
function farOrNot(
  g: Game,
  w: Words,
  wanted: string[],
  otherwise: "noExit" | "notHere",
): Parsed {
  const matches = knownPlaces(g).filter(
    (id) =>
      g.st.ent[id] && wanted.every((word) => namesOf(g, w.L, id).has(word)),
  );
  if (matches.length === 1) return { kind: "far", place: matches[0] };
  if (matches.length > 1) return { kind: "farWhich", places: matches };
  return otherwise === "noExit"
    ? { kind: "noExit" }
    : { kind: "notHere", dark: isDark(g, placeOf(g, g.st.player)) };
}

/** The exit from indoors to outdoors, or the other way round, or -1. */
function threshold(g: Game, dir: "in" | "out"): number {
  const place = comp(g, placeOf(g, g.st.player), "place");
  if (!place || place.outdoor === (dir === "out")) return -1;
  return place.exits.findIndex(
    (exit) => comp(g, exit.to, "place")?.outdoor === (dir === "out"),
  );
}

function parseGo(g: Game, w: Words, tokens: string[]): Parsed {
  const exits = comp(g, placeOf(g, g.st.player), "place")?.exits ?? [];
  const dir = findDir(w.L, tokens);
  if (dir) {
    const index = exits.findIndex((exit) => exit.dir === dir);
    // "Outside", "inside": the first way that leads there.
    if (index < 0 && (dir === "out" || dir === "in")) {
      const way = threshold(g, dir);
      if (way >= 0)
        return { kind: "intent", intent: { verb: "go", exit: way } };
    }
    return index < 0
      ? { kind: "noExit", dir }
      : { kind: "intent", intent: { verb: "go", dir, exit: index } };
  }
  // "Go forward", "go left": no such thing as forward in a text.
  if (tokens.some((t) => w.L.some((l) => l.relative.includes(t))))
    return { kind: "relative" };
  const number = tokens.find((t) => /^\d+$/.test(t));
  if (number) {
    const index = Number(number) - 1;
    return exits[index]
      ? { kind: "intent", intent: { verb: "go", exit: index } }
      : { kind: "noExit" };
  }
  const preps = new Set(w.L.flatMap((l) => Object.values(l.preps).flat()));
  const fillers = new Set(w.L.flatMap((l) => l.goFillers));
  const wanted = tokens
    .filter(
      (t) =>
        !w.stop.has(t) &&
        !preps.has(t) &&
        !fillers.has(t) &&
        !w.L.some((l) => l.back.includes(t)),
    )
    .map(stem);
  const goingBack = tokens.some((t) => w.L.some((l) => l.back.includes(t)));
  if (wanted.length === 0) {
    if (goingBack)
      return { kind: "intent", intent: { verb: "go", dir: "back" } };
    return { kind: "what", intent: { verb: "go" }, slot: "obj" };
  }
  const lists = exitWords(g, w);
  const index = lists.findIndex((words) =>
    wanted.every((word) => words.has(word)),
  );
  if (index < 0 && goingBack) {
    return { kind: "intent", intent: { verb: "go", dir: "back" } };
  }
  if (index < 0) return farOrNot(g, w, wanted, "noExit");
  return { kind: "intent", intent: { verb: "go", exit: index } };
}

const FROM_HAND = new Set(["give", "sell", "barter", "show", "drop"]);

/** Fills the object or indirect slot of an intent from words. */
export function fillSlot(
  g: Game,
  w: Words,
  intent: Intent,
  slot: "obj" | "ind",
  tokens: string[],
  candidates = scope(g),
): Parsed | undefined {
  if (slot === "obj" && isAll(w.L, tokens)) {
    // "Burn everything" means nothing a single blow or flame can do: only
    // verbs made for several things accept "all".
    if (VERBS[intent.verb]?.obj !== "many")
      return { kind: "unknownVerb", word: tokens[0] };
    intent.all = true;
    intent.obj = [];
    return undefined;
  }
  // "the dagger and the stone": each part names one thing.
  const parts = splitAnd(w.L, tokens);
  if (slot === "obj" && parts.length > 1) {
    intent.obj = [];
    for (const part of parts) {
      const one = resolve(g, w, part, candidates);
      if ("ok" in one) intent.obj.push(...one.ok);
      else if ("many" in one)
        return { kind: "which", intent, slot, options: one.many };
      else if ("none" in one && one.none === "unknown")
        return { kind: "unknownWord", word: one.word };
      else if ("none" in one)
        return { kind: "notHere", dark: isDark(g, placeOf(g, g.st.player)) };
    }
    return undefined;
  }
  // Taking means something not yet in hand, when there is one like it.
  const outside =
    slot === "obj" && intent.verb === "take" && !intent.prep
      ? resolve(
          g,
          w,
          tokens,
          candidates.filter((id) => !within(g, id, g.st.player)),
        )
      : undefined;
  // Giving, selling or showing means something one has.
  const inside =
    slot === "obj" && FROM_HAND.has(intent.verb)
      ? resolve(
          g,
          w,
          tokens,
          candidates.filter((id) => within(g, id, g.st.player)),
        )
      : undefined;
  const found =
    outside && "ok" in outside && comp(g, outside.ok[0], "count")
      ? outside
      : inside && ("ok" in inside || "many" in inside)
        ? inside
        : resolve(g, w, tokens, candidates);
  if ("ok" in found) {
    if (slot === "obj") {
      intent.obj = found.ok;
      // "A nail" from the crate of nails: one from the stock, not the crate.
      if (found.ok.length === 1 && fromStock(g, w, found.ok[0], tokens))
        intent.stock = true;
    } else intent.ind = found.ok[0];
    return undefined;
  }
  if ("many" in found) {
    // "The nail" with a nail in hand and the crate of nails nearby: the
    // nail in hand, unless taking one (then a fresh one from the crate).
    const sources = found.many.filter((id) => fromStock(g, w, id, tokens));
    if (slot === "obj" && sources.length === 1) {
      const real = found.many.filter((id) => id !== sources[0]);
      const choice =
        intent.verb === "take"
          ? real.filter((id) => !within(g, id, g.st.player))
          : real;
      if (choice.length === 0) {
        intent.obj = sources;
        intent.stock = true;
        return undefined;
      }
      if (choice.length === 1) {
        intent.obj = choice;
        return undefined;
      }
    }
    return { kind: "which", intent, slot, options: found.many };
  }
  if ("empty" in found) return { kind: "what", intent, slot };
  if (found.none === "unknown")
    return { kind: "unknownWord", word: found.word };
  return { kind: "notHere", dark: isDark(g, placeOf(g, g.st.player)) };
}

export function parse(g: Game, lang: Lang, text: string): Parsed {
  const L = langsFor(g, lang);
  const w: Words = { L, stop: new Set(L.flatMap((l) => l.stop)) };
  const tokens = tokenize(L, text);
  const early =
    offerIn(g, w, tokens) ??
    returning(g, w, tokens) ??
    business(g, w, tokens, text.includes("?"));
  if (early) return early;
  const parsed = parseCommand(g, lang, text);
  // "Take the money from the landlord": his, not mine.
  if (
    parsed.kind === "intent" &&
    parsed.intent.verb === "take" &&
    parsed.intent.obj?.length &&
    parsed.intent.obj.every((id) => within(g, id, g.st.player)) &&
    personIn(g, w, tokens).person
  )
    return parseSteal(g, w, findVerb(L, tokens)?.rest ?? tokens);
  if (parsed.kind === "intent" && parsed.intent.verb === "bribe")
    parsed.intent.price = priceIn(w, tokens).price;
  if (parsed.kind === "intent") countIn(g, w, parsed.intent, tokens);
  return orWare(g, w, tokens, parsed) ?? parsed;
}

function parseCommand(g: Game, lang: Lang, text: string): Parsed {
  const L = langsFor(g, lang);
  const w: Words = { L, stop: new Set(L.flatMap((l) => l.stop)) };
  if (text.trim() === "?") return { kind: "intent", intent: { verb: "help" } };
  const tokens = tokenize(L, text);
  if (tokens.length === 0) return { kind: "empty" };
  const says = (list: (lang: LangData) => string[]) =>
    tokens.length <= 2 &&
    L.some((l) => list(l).includes(tokens[0]) || list(l).includes(tokens[1]));
  if (says((l) => l.yes)) return { kind: "yes" };
  if (says((l) => l.no) || L.some((l) => l.no.includes(tokens.join(" "))))
    return { kind: "no" };

  // A bare direction or exit number.
  if (tokens.length === 1 && /^\d+$/.test(tokens[0]))
    return parseGo(g, w, tokens);
  // A direction, or one with a small word before it: "en bas", "to the south".
  const heading = tokens.filter(
    (t, i) =>
      i === tokens.length - 1 ||
      !(
        w.stop.has(t) || L.some((l) => l.goFillers.includes(t) || inPreps(l, t))
      ),
  );
  if (heading.length === 1 && findDir(L, heading))
    return parseGo(g, w, heading);

  // "La manger", "le prendre": a French pronoun comes before its verb.
  if (
    tokens.length > 1 &&
    isPronoun(L, tokens[0]) &&
    startsWithVerb(L, tokens.slice(1))
  ) {
    return parse(g, lang, [...tokens.slice(1), tokens[0]].join(" "));
  }
  // The narrator answers when named, and to a few questions about oneself.
  const told = narrator(g, w, tokens, text.includes("?"));
  if (told) return told;
  // "Bandit, give me the key": a command addressed to someone.
  const addressed = addressee(g, w, tokens);
  if (addressed) {
    const inner = parse(g, lang, addressed.rest.join(" "));
    if (inner.kind === "intent") {
      const it = inner.intent;
      if (it.verb === "request" || it.verb === "give")
        it.ind ??= addressed.person;
      else if (VERBS[it.verb]?.people && !it.obj?.length)
        it.obj = [addressed.person];
    }
    return inner;
  }
  let found = findVerb(L, tokens);
  if (!found) {
    const special = specialWords(g, w, tokens);
    if (special) return special;
    // A typo in the verb. A single word is only fixed into a verb that
    // needs nothing more: "road" is not "read".
    const fixed = corrected(g, w, tokens);
    const needs = fixed ? (VERBS[fixed.verb] ?? {}) : {};
    const alone =
      !needs.obj ||
      needs.optional ||
      needs.people ||
      needs.dir ||
      needs.duration;
    // A longer word cut or mistyped ("htrow") is a verb all the same.
    if (fixed && (tokens.length > 1 || alone || tokens[0].length >= 5))
      found = findVerb(L, fixed.tokens);
  }
  // "You still there, tanner?": a question mark makes it a question.
  if (!found && text.trim().endsWith("?")) {
    const words = tokens.filter(
      (t) => !["i", "je"].includes(t) && !L.some((l) => l.fillers.includes(t)),
    );
    return question(g, w, words);
  }
  if (!found) return fallback(g, w, tokens);
  let { verb } = found;
  let { rest } = found;
  rest = fixNouns(g, w, rest);
  // "Use the brazier to light the torch": the second verb says what to do,
  // and the first thing is what to do it with.
  if (verb === "use") {
    const to = rest.findIndex((t) => L.some((l) => l.purpose.includes(t)));
    const after = to >= 0 ? rest.slice(to + 1) : [];
    const words =
      after.length === 0 || findVerb(L, after)
        ? after
        : (corrected(g, w, after)?.tokens ?? after);
    const then = to >= 0 ? findVerb(L, words) : undefined;
    if (then) {
      const tool = rest.slice(0, to);
      const inner = parse(g, lang, words.join(" "));
      if (inner.kind === "intent" && tool.length > 0) {
        const found = resolve(g, w, tool, scope(g));
        if ("ok" in found && !inner.intent.ind) inner.intent.ind = found.ok[0];
      }
      return inner;
    }
  }
  const has = (list: (lang: LangData) => string[], t: string) =>
    L.some((l) => list(l).includes(t));
  // "Swap the dagger for a soup" is no matter of hands.
  if (verb === "swap" && rest.some((t) => has((l) => l.forWords, t)))
    verb = "barter";
  if (verb === "buy" || verb === "haggle" || verb === "wares")
    return parseBuy(g, w, verb, rest);
  if (verb === "barter") return parseBarter(g, w, rest);
  if (verb === "pay") {
    // "Pay three coins" gives them; "pay" settles what is owed.
    if (priceIn(w, rest).price !== undefined) verb = "give";
    else return parsePay(g, w, rest);
  }
  let price: number | undefined;
  if (verb === "sell") ({ price, rest } = priceIn(w, rest));
  // "Leave", "go in", said with nothing else or with the name of this place.
  if (verb === "go") {
    const here = namesOf(g, L, placeOf(g, g.st.player));
    const vague = rest.every((t) => w.stop.has(t) || here.has(stem(t)));
    for (const [dir, list] of [
      ["out", (l: LangData) => l.leaveWords],
      ["in", (l: LangData) => l.enterWords],
    ] as const) {
      const way = threshold(g, dir);
      const said = tokens.some((t) => has(list, t));
      if (said && way >= 0 && vague)
        return { kind: "intent", intent: { verb: "go", exit: way } };
    }
  }
  // "Give the key": mine to give, or someone's to ask for.
  if (verb === "steal") return parseSteal(g, w, rest);
  if (verb === "give" || verb === "request") {
    const giving = parseGive(g, w, rest, verb === "request");
    if (giving) return giving;
  }
  const spec = VERBS[verb] ?? {};

  if (spec.dir) return parseGo(g, w, rest);
  if (verb === "flee") {
    const where = parseGo(g, w, rest);
    const intent: Intent = { verb: "flee" };
    if (where.kind === "intent")
      Object.assign(intent, where.intent, { verb: "flee" });
    return { kind: "intent", intent };
  }
  if (spec.people) return parsePeople(g, w, verb, rest);
  if (verb === "shout") return { kind: "intent", intent: { verb } };
  let aim: string | undefined;
  if (spec.aim) ({ aim, rest } = extractAim(L, rest));
  if (spec.duration)
    return { kind: "intent", intent: { verb, ...parseDuration(L, rest) } };

  // "regarder la torche" is examining it.
  const meaningful = rest.filter((t) => !w.stop.has(t));
  if (verb === "look" && meaningful.length > 0) verb = "examine";
  const finalSpec = VERBS[verb] ?? {};
  const intent: Intent = { verb };
  if (aim) intent.aim = aim;
  if (price !== undefined) intent.price = price;
  if (verb === "drink") {
    // "A sip", "everything": how much, not what.
    const lots = rest.some((t) =>
      L.some((l) => l.all.includes(t) || l.lots.includes(t)),
    );
    const sip = rest.some((t) => L.some((l) => l.sip.includes(t)));
    if (lots) intent.amount = "lots";
    else if (sip) intent.amount = "sip";
    rest = rest.filter(
      (t) =>
        !L.some(
          (l) => l.all.includes(t) || l.lots.includes(t) || l.sip.includes(t),
        ),
    );
  }
  if (!finalSpec.obj) return { kind: "intent", intent };
  if (
    finalSpec.optional &&
    rest.every((t) => w.stop.has(t) || isPronoun(L, t))
  ) {
    return { kind: "intent", intent };
  }

  const split = splitPrep(L, rest);
  const { prep } = split;
  let { obj, ind } = split;
  // "Drink from the fountain": a verb with a single object takes it even
  // behind a preposition.
  if (obj.every((t) => w.stop.has(t)) && ind.length > 0 && !finalSpec.ind) {
    obj = ind;
    ind = [];
  }
  if (prep) intent.prep = prep;
  const first = fillSlot(g, w, intent, "obj", obj);
  // Words that name nothing, after a verb that can do without an object,
  // mean the obvious target: "panser ma blessure", "fight back".
  // Not for a blow, though: "attack rack" must not hit whoever is nearest.
  if (
    first &&
    finalSpec.optional &&
    first.kind === "unknownWord" &&
    verb !== "attack"
  ) {
    delete intent.obj;
    return { kind: "intent", intent };
  }
  // "la pomme du tonneau": "du" may also belong to a name, so it splits
  // the sentence only when the whole phrase names nothing.
  if (
    first &&
    !prep &&
    ["notHere", "unknownWord", "which"].includes(first.kind)
  ) {
    const soft = splitSoft(L, obj);
    if (soft) {
      const trial: Intent = { verb };
      if (
        !fillSlot(g, w, trial, "obj", soft.obj) &&
        !fillSlot(g, w, trial, "ind", soft.ind)
      ) {
        return { kind: "intent", intent: { ...trial, prep: "from" } };
      }
    }
  }
  // "Throw like Donkey Kong": with one thing in hand, that is what flies.
  if (
    first &&
    verb === "throw" &&
    ["notHere", "unknownWord"].includes(first.kind)
  ) {
    const inHand = Object.values(hands(g, g.st.player))
      .map((hand) => (hand ? heldIn(g, hand) : undefined))
      .filter((id): id is Id => !!id);
    const unique = [...new Set(inHand)];
    if (unique.length === 1) {
      return { kind: "intent", intent: { ...intent, obj: unique } };
    }
  }
  // "Take a strip", "get some cloth": none is lying about, so tear one.
  if (
    first &&
    ["take", "use"].includes(verb) &&
    ["notHere", "unknownWord"].includes(first.kind) &&
    obj.some((t) => stripWords(L).has(stem(t)))
  ) {
    return { kind: "intent", intent: { verb: "tear" } };
  }
  if (first) {
    if (first.kind === "which" || first.kind === "what") intent.indWords = ind;
    return first;
  }
  if (finalSpec.ind && ind.length > 0) {
    const second = fillSlot(g, w, intent, "ind", ind);
    if (second) return second;
  }
  return { kind: "intent", intent };
}

/** The words name what a stock holds ("nail"), not its box ("crate"). */
function fromStock(g: Game, w: Words, id: Id, tokens: string[]): boolean {
  const stock = comp(g, id, "stock");
  if (!stock) return false;
  const item = new Set(
    w.L.flatMap((lang) => {
      const def = lang.names[stock.tpl];
      return def ? [def.n, ...(def.w ?? [])] : [];
    })
      .flatMap((word) => tokenize(w.L, word))
      .map(stem),
  );
  const own = [...namesOf(g, w.L, id)].filter((word) => !item.has(word));
  const words = tokens.map(stem);
  return words.some((t) => item.has(t)) && !words.some((t) => own.includes(t));
}

/** "Rask, give me the key": a person's name, then a command. */
function addressee(
  g: Game,
  w: Words,
  tokens: string[],
): { person: Id; rest: string[] } | undefined {
  if (findVerb(w.L, tokens) && startsWithVerb(w.L, tokens)) return undefined;
  // Anyone here, awake or not: speaking to a senseless man gets its answer.
  const people = children(g, placeOf(g, g.st.player)).filter(
    (id) => id !== g.st.player && has(g, id, "actor"),
  );
  if (people.length === 0) return undefined;
  for (const cut of [1, 2]) {
    const rest = tokens.slice(cut);
    if (rest.length === 0 || !startsWithVerb(w.L, rest)) continue;
    const found = resolve(g, w, tokens.slice(0, cut), people);
    if ("ok" in found && found.ok.length === 1)
      return { person: found.ok[0], rest };
  }
  return undefined;
}

/**
 * "Give the apple" gives what the player has. "Give the key" when someone
 * here has it, or "give me the key", asks them for it. "Give" alone asks
 * which of the two is meant.
 */
function parseGive(
  g: Game,
  w: Words,
  rest: string[],
  asking = false,
): Parsed | undefined {
  const self = new Set(w.L.flatMap((l) => l.selfWords));
  const forMe = asking || rest.some((t) => self.has(t));
  const words = rest.filter((t) => !self.has(t) && !w.stop.has(t));
  if (words.length === 0) {
    return forMe ? { kind: "askFor" } : { kind: "giveOrGet" };
  }
  let { obj } = splitPrep(w.L, words);
  const here = children(g, placeOf(g, g.st.player)).filter(
    (id) => id !== g.st.player && has(g, id, "actor"),
  );
  // "Give me key bandit": a name at either end says whom it is asked of.
  let asked: Id | undefined;
  for (const [take, keep] of [
    [obj.slice(-1), obj.slice(0, -1)],
    [obj.slice(0, 1), obj.slice(1)],
  ]) {
    if (keep.length === 0) continue;
    const who = resolve(g, w, take, here);
    if ("ok" in who && who.ok.length === 1) {
      asked = who.ok[0];
      obj = keep;
      break;
    }
  }
  if (!forMe && !asked) {
    const mine = resolve(g, w, obj, subtree(g, g.st.player));
    if ("ok" in mine) return undefined;
  }
  if (!forMe && asked) {
    // "Give apple tanner": mine, to him.
    const mine = resolve(g, w, obj, subtree(g, g.st.player));
    if ("ok" in mine)
      return {
        kind: "intent",
        intent: { verb: "give", obj: mine.ok, ind: asked },
      };
  }
  // Whoever here carries it, in sight or not: they will answer for it.
  for (const person of asked ? [asked] : here) {
    const theirs = subtree(g, person).filter((id) => !has(g, id, "part"));
    const found = resolve(g, w, obj, theirs);
    if ("ok" in found && found.ok[0] !== person)
      return {
        kind: "intent",
        intent: { verb: "request", obj: [found.ok[0]], ind: person },
      };
  }
  if (!forMe && !asked) return undefined;
  return {
    kind: "intent",
    intent: { verb: "request", ind: asked, words: obj.join(" ") },
  };
}

/**
 * "Steal the key from the bandit", "rob the tanner": the thing, if named,
 * is looked for on that person, in sight or not.
 */
function parseSteal(g: Game, w: Words, rest: string[]): Parsed {
  const here = children(g, placeOf(g, g.st.player)).filter(
    (id) => id !== g.st.player && has(g, id, "actor"),
  );
  const words = rest.filter((t) => !w.stop.has(t));
  const { obj, ind } = splitPrep(w.L, words);
  let person: Id | undefined;
  let thing = obj;
  if (ind.length > 0) {
    const who = resolve(g, w, ind, here);
    if ("ok" in who) person = who.ok[0];
    else return { kind: "notHere", dark: isDark(g, placeOf(g, g.st.player)) };
  } else if (obj.length > 0) {
    const who = resolve(g, w, obj, here);
    if ("ok" in who) {
      person = who.ok[0];
      thing = [];
    } else {
      // "La bouteille du tanneur": the owner named at the end.
      for (let cut = 1; cut < obj.length && !person; cut++) {
        const end = resolve(g, w, obj.slice(cut), here);
        if ("ok" in end && end.ok.length === 1) {
          person = end.ok[0];
          thing = obj.slice(0, cut);
        }
      }
    }
  }
  if (thing.length === 0)
    return person
      ? { kind: "intent", intent: { verb: "steal", ind: person } }
      : { kind: "what", intent: { verb: "steal" }, slot: "obj" };
  for (const owner of person ? [person] : here) {
    const theirs = subtree(g, owner).filter(
      (id) => id !== owner && !has(g, id, "part"),
    );
    const found = resolve(g, w, thing, theirs);
    if ("ok" in found)
      return {
        kind: "intent",
        intent: { verb: "steal", obj: [found.ok[0]], ind: owner },
      };
  }
  // Nobody's: lying about, it is simply taken.
  if (!person) {
    const loose = resolve(g, w, thing, scope(g));
    if ("ok" in loose && !here.some((p) => within(g, loose.ok[0], p)))
      return {
        kind: "intent",
        intent: { verb: "take", obj: loose.ok, stealing: true },
      };
  }
  return {
    kind: "intent",
    intent: { verb: "steal", ind: person ?? here[0], words: thing.join(" ") },
  };
}

const inPreps = (l: LangData, token: string) =>
  Object.values(l.preps).some((list) => list.includes(token));

/** Reading the answer to "Which one?" or "What do you want to take?". */
export function answer(
  g: Game,
  lang: Lang,
  text: string,
  pending: Pending,
): Parsed | undefined {
  if (
    pending.kind === "confirm" ||
    pending.kind === "giveOrGet" ||
    pending.kind === "prefix"
  )
    return undefined;
  const L = langsFor(g, lang);
  const w: Words = { L, stop: new Set(L.flatMap((l) => l.stop)) };
  const tokens = tokenize(L, text);
  const intent: Intent = structuredClone(pending.intent);
  if (intent.verb === "go") {
    const parsed = parseGo(g, w, tokens);
    return parsed.kind === "intent" ? parsed : undefined;
  }
  let result: Parsed | undefined;
  if (pending.kind === "which") {
    const ordinal = tokens
      .map(
        (t) =>
          L.find((l) => l.ordinals[t] !== undefined)?.ordinals[t] ??
          (/^\d+$/.test(t) ? Number(t) : undefined),
      )
      .find((n) => n !== undefined);
    // "Wait 1 hour" is a new command, not the first of the list.
    if (ordinal !== undefined && startsWithVerb(L, tokens)) return undefined;
    if (pending.slot === "obj" && isAll(L, tokens)) {
      // "Both", "the two of them".
      intent.obj = [...pending.options];
    } else if (ordinal !== undefined && pending.options[ordinal - 1]) {
      if (pending.slot === "obj") intent.obj = [pending.options[ordinal - 1]];
      else intent.ind = pending.options[ordinal - 1];
    } else {
      result = fillSlot(g, w, intent, pending.slot, tokens, pending.options);
      if (result) return result.kind === "which" ? result : undefined;
    }
  } else {
    result = fillSlot(g, w, intent, pending.slot, tokens);
    // Not a name at all: the player moved on to another command.
    if (result && result.kind !== "which") return undefined;
    if (result) return result;
  }
  if (pending.slot === "obj" && intent.indWords && intent.indWords.length > 0) {
    const second = fillSlot(g, w, intent, "ind", intent.indWords);
    delete intent.indWords;
    if (second) return second;
  }
  delete intent.indWords;
  return { kind: "intent", intent };
}

// ---------------------------------------------------------------------------
// Forgiveness: what to do with words that start with no known verb.

/** The first word with one typo fixed, if it then names a verb. */
/** Every word the game knows, in names, directions and special lists. */
function knownWords(g: Game, w: Words): WordSet {
  void g;
  const sets = w.L.map((lang) => {
    let known = KNOWN.get(lang);
    if (!known) {
      known = new Set<string>();
      const lists = [
        lang.stop,
        lang.questions,
        lang.later,
        lang.relative,
        lang.back,
        lang.yes,
        lang.no,
        lang.all,
        lang.pronouns,
        lang.fillers,
        lang.copulas,
        lang.meta,
        lang.impossible,
        ...Object.values(lang.moods),
        ...Object.values(lang.dirs),
        ...Object.values(lang.topics),
      ];
      for (const list of lists) for (const word of list) known.add(stem(word));
      KNOWN.set(lang, known);
    }
    return known;
  });
  const names = vocabulary(w);
  return {
    has: (word) => names.has(word) || sets.some((set) => set.has(word)),
  };
}

/** The first word with one typo fixed, if it then names a verb. */
function corrected(
  g: Game,
  w: Words,
  tokens: string[],
): { tokens: string[]; verb: string } | undefined {
  const L = w.L;
  const first = tokens[0];
  if (!first) return undefined;
  // A word the game knows is no typo ("back" is not "pack").
  if (first.length < 4 || knownWords(g, w).has(stem(first))) return undefined;
  // The language of the interface first; a word cut short ("threat")
  // before a word one letter away ("treat").
  for (const lang of L) {
    const prefix = new Map<string, string>();
    const typo = new Map<string, string>();
    for (const [verb, phrases] of Object.entries(lang.verbs)) {
      for (const phrase of phrases) {
        const word = tokenize(L, phrase);
        if (word.length !== 1 || word[0].length < 4) continue;
        if (word[0].startsWith(first)) prefix.set(verb, word[0]);
        else if (distance(first, word[0]) <= allowed(word[0]))
          typo.set(verb, word[0]);
      }
    }
    for (const found of [prefix, typo]) {
      if (found.size === 1) {
        const [[verb, word]] = [...found];
        return { tokens: [word, ...tokens.slice(1)], verb };
      }
      if (found.size > 1) return undefined;
    }
  }
  return undefined;
}

/** Words for a strip of cloth, which can be torn when none exists. */
function stripWords(L: LangData[]): Set<string> {
  const words = L.flatMap((l) => [
    l.names.strip?.n ?? "",
    ...(l.names.strip?.w ?? []),
  ]);
  return new Set(
    words
      .filter(Boolean)
      .flatMap((word) => tokenize(L, word))
      .map(stem),
  );
}

/** Mistyped names of things around ("brzier") become the right ones. */
function fixNouns(g: Game, w: Words, tokens: string[]): string[] {
  const known = vocabulary(w);
  const ids = scope(g);
  const near = [...new Set(ids.flatMap((id) => [...namesOf(g, w.L, id)]))];
  const people = new Set(
    ids
      .filter((id) => has(g, id, "actor"))
      .flatMap((id) => [...namesOf(g, w.L, id)]),
  );
  return tokens.map((t) => {
    if (t.length < 4 || known.has(stem(t)) || knownWords(g, w).has(stem(t)))
      return t;
    // Short words are corrected only for two swapped letters ("ocin") or a
    // person's name ("rack" for Rask): "kong" must not become "long".
    const close = near.filter((word) => {
      if (word.length < 4) return false;
      const d = distance(t, word, 3);
      if (t.length >= 5) return d <= allowed(word);
      return d === 1 && (people.has(word) || swapped(t, word));
    });
    return close.length === 1 ? close[0] : t;
  });
}

/** Same letters, two neighbours swapped. */
function swapped(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  const diff = [...a]
    .map((c, i) => (c !== b[i] ? i : -1))
    .filter((i) => i >= 0);
  return (
    diff.length === 2 &&
    diff[1] === diff[0] + 1 &&
    a[diff[0]] === b[diff[1]] &&
    a[diff[1]] === b[diff[0]]
  );
}

/** "torch brazier": two things here, each named on its own. */
function pairOf(g: Game, w: Words, content: string[]): [Id, Id] | undefined {
  if (content.length < 2 || content.length > 4) return undefined;
  for (let cut = 1; cut < content.length; cut++) {
    const a = resolve(g, w, content.slice(0, cut), scope(g));
    const b = resolve(g, w, content.slice(cut), scope(g));
    if ("ok" in a && "ok" in b && a.ok[0] !== b.ok[0])
      return [a.ok[0], b.ok[0]];
  }
  return undefined;
}

/**
 * Splits "take a strip, put it on the torch" into two commands. A comma or
 * "and" splits only when a verb follows; "then", ";" and full stops always.
 */
export function splitCommands(g: Game, lang: Lang, text: string): string[] {
  const L = langsFor(g, lang);
  // A question stays whole: "Do I wear it like a hat?" is not two orders.
  if (text.includes("?")) return [text];
  const pieces = text
    .split(/[;.]+|\b(?:and then|then|et puis|puis|ensuite)\b/i)
    .map((s) => s.trim())
    .filter(Boolean);
  // "Marrec, give me an ale": the name says who is spoken to.
  const w: Words = { L, stop: new Set(L.flatMap((l) => l.stop)) };
  const calls = (part: string) => {
    const { person, rest } = personIn(g, w, tokenize(L, part));
    return !!person && meaningOf(w, rest).length === 0;
  };
  const out: string[] = [];
  for (const piece of pieces) {
    const parts = piece.split(/(,|\band\b|\bet\b)/i);
    let current = parts[0];
    for (let i = 1; i < parts.length; i += 2) {
      const next = parts[i + 1] ?? "";
      if (startsWithVerb(L, tokenize(L, next)) && !calls(current)) {
        out.push(current.trim());
        current = next;
      } else current += parts[i] + next;
    }
    out.push(current.trim());
  }
  return out.filter(Boolean);
}

/** The first real word is a verb ("put it on", not "the stone"). */
function startsWithVerb(L: LangData[], tokens: string[]): boolean {
  if (tokens.length > 1 && isPronoun(L, tokens[0]))
    return startsWithVerb(L, tokens.slice(1));
  const found = findVerb(L, tokens);
  if (!found) return false;
  return found.rest.length < tokens.length;
}

/**
 * The voice telling the story. Named ("narrator", "voice in my head"), it
 * answers what it is asked about itself. Unnamed, it answers a few
 * questions the player asks about themselves ("who am I", "who was I"),
 * and wonders aloud when a question to "you" falls on an empty street.
 */
function narrator(
  g: Game,
  w: Words,
  tokens: string[],
  marked: boolean,
): Parsed | undefined {
  const L = w.L;
  const any = (pick: (n: LangData["narrator"]) => string[]) =>
    tokens.some((t) => L.some((l) => pick(l.narrator).includes(t)));
  const qtypes = Object.keys(L[0].narrator.qtypes) as Array<
    keyof LangData["narrator"]["qtypes"]
  >;
  const qtype = qtypes.find((q) => any((n) => n.qtypes[q]));
  const lead = L.some(
    (l) =>
      l.questionLeads.includes(tokens[0] ?? "") ||
      l.narrator.past.includes(tokens[0] ?? ""),
  );
  const asking = !!qtype || lead || marked;
  const being = any((n) => n.be);
  const about = (topic: keyof LangData["narrator"]["topics"]) =>
    any((n) => n.topics[topic]);
  const said = (key: string): Parsed => ({ kind: "narrator", key });
  if (any((n) => n.names)) {
    if (about("ghost")) return said("narrator.ghost");
    // "Do you exist?", "can you think?": not "what do you think?".
    if (!qtype && about("exist")) return said("narrator.exist");
    if (!qtype && about("think")) return said("narrator.think");
    return said(qtype ? `narrator.${qtype}` : "narrator.other");
  }
  if (!asking || !being) return undefined;
  if (any((n) => n.self)) {
    if (about("beggar")) return said("narrator.beggar");
    if (qtype === "who")
      return said(any((n) => n.past) ? "narrator.wasWho" : "narrator.whoAmI");
    if (qtype === "when") return said("narrator.whenAmI");
    return undefined;
  }
  if (qtype && any((n) => n.you) && awakePeople(g).length === 0)
    return said("question.unless");
  return undefined;
}

/** Words that are not verbs but still mean something. */
function specialWords(g: Game, w: Words, tokens: string[]): Parsed | undefined {
  const L = w.L;
  const has = (list: (lang: LangData) => string[], t: string) =>
    L.some((l) => list(l).includes(t));
  const words = tokens.filter(
    (t) => !["i", "je"].includes(t) && !has((l) => l.fillers, t),
  );
  const first =
    words.find((t) => !w.stop.has(t) && !has((l) => l.copulas, t)) ??
    words[0] ??
    tokens[0];
  if (tokens.some((t) => has((l) => l.meta, t)) && tokens.length <= 3)
    return { kind: "meta" };
  if (has((l) => l.questions, first)) return question(g, w, words);
  // "Are you a ghost", "is he still there": a question by its word order,
  // when someone is there to hear it.
  const lead = words[0] ?? tokens[0];
  if (
    words.length >= 3 &&
    has((l) => l.questionLeads, lead) &&
    awakePeople(g).length > 0
  )
    return question(g, w, words);
  for (const lang of L) {
    for (const [mood, list] of Object.entries(lang.moods)) {
      const head = words.length <= 4 ? words : words.slice(0, 2);
      if (head.some((t) => list.includes(t))) return { kind: "mood", mood };
    }
  }
  if (has((l) => l.later, first)) return { kind: "notYet", word: first };
  if (has((l) => l.impossible, first)) return { kind: "impossible" };
  if (has((l) => l.relative, first) && tokens.length <= 2)
    return { kind: "relative" };
  return undefined;
}

/** "What is a prowler?", "who wrote the letter?": a question. */
function question(g: Game, w: Words, asked: string[]): Parsed {
  const L = w.L;
  // "Lise, what do you know about the cellar?": the first word names her.
  const named = personIn(g, w, asked.slice(0, 1)).person;
  const awake = !!named && conscious(g, named);
  const words = awake ? asked.slice(1) : asked;
  const glue = new Set(
    L.flatMap((l) => [...l.questions, ...l.stop, ...l.fillers, ...l.copulas]),
  );
  const content = words.filter((t) => !glue.has(t));
  const person = awake ? named : listener(g);
  // Someone who can answer: the question goes to them.
  if (person) {
    const topic = topicOf(w, content) ?? "unknown";
    return { kind: "intent", intent: { verb: "ask", obj: [person], topic } };
  }
  // Alone: a thing in sight can be looked at; anything else stays a thought.
  if (
    content.length > 0 &&
    content.length <= 3 &&
    content.every((t) => vocabulary(w).has(stem(t)))
  ) {
    const found = resolve(g, w, content, scope(g));
    if ("ok" in found)
      return { kind: "intent", intent: { verb: "examine", obj: found.ok } };
  }
  return { kind: "question" };
}

/** The conversation subject named by some words, if any. */
function topicOf(w: Words, content: string[]): string | undefined {
  const named: string[] = [];
  for (const lang of w.L) {
    for (const [topic, list] of Object.entries(lang.topics)) {
      const set = new Set(
        list.flatMap((word) => tokenize(w.L, word)).map(stem),
      );
      if (content.some((t) => set.has(stem(t)))) named.push(topic);
    }
  }
  return named.find((topic) => !VAGUE.has(topic)) ?? named[0];
}

/** "What do you know about the cellar?" is about the cellar, not the "you". */
const VAGUE = new Set(["stranger", "self", "help"]);

/** Who hears a question: the one last spoken to, if still around. */
function listener(g: Game): Id | undefined {
  const awake = awakePeople(g);
  return awake.find((id) => id === g.st.flags.lastPerson) ?? awake[0];
}

const awakePeople = (g: Game) =>
  scope(g).filter((id) => isPerson(g, id) && conscious(g, id));

function fallback(g: Game, w: Words, tokens: string[]): Parsed {
  const L = w.L;
  const glue = new Set(
    L.flatMap((l) => [...l.fillers, ...l.stop, ...l.copulas]),
  );
  const words = tokens.filter((t) => !["i", "je"].includes(t));
  const first = words[0] ?? tokens[0];
  if (L.some((l) => l.back.includes(first))) return parseGo(g, w, tokens);
  // A bare name, and nothing else the game does not know: look at the
  // thing, or walk to the place. A whole sentence is not a bare name.
  const content = fixNouns(
    g,
    w,
    words.filter((t) => !glue.has(t)),
  );
  const known = vocabulary(w);
  // Two things named side by side, "torch brazier": use one with the other.
  const pair = pairOf(g, w, content);
  if (pair) {
    return {
      kind: "intent",
      intent: { verb: "use", obj: [pair[0]], ind: pair[1] },
    };
  }
  if (
    content.length > 0 &&
    content.length <= 3 &&
    content.every((t) => known.has(stem(t)))
  ) {
    const found = resolve(g, w, content, scope(g));
    if ("ok" in found)
      return { kind: "intent", intent: { verb: "examine", obj: found.ok } };
    if ("many" in found) {
      return {
        kind: "which",
        intent: { verb: "examine" },
        slot: "obj",
        options: found.many,
      };
    }
    // Talking with someone, a bare subject is a question to them.
    const person = listener(g);
    if (person) {
      const topic = topicOf(w, content);
      if (topic)
        return {
          kind: "intent",
          intent: { verb: "ask", obj: [person], topic },
        };
    }
    const go = parseGo(g, w, content);
    if (go.kind === "intent") return go;
    // A place known but not next to here.
    const far = farOrNot(g, w, content.map(stem), "notHere");
    if (far.kind !== "notHere") return far;
    return { kind: "notHere", dark: isDark(g, placeOf(g, g.st.player)) };
  }
  return { kind: "unknownVerb", word: first };
}

/** Finds a body part in the words ("at the head") and removes it. */
function extractAim(
  L: LangData[],
  tokens: string[],
): { aim?: string; rest: string[] } {
  const stems = tokens.map(stem);
  let best: { key: string; at: number; length: number } | undefined;
  for (const lang of L) {
    for (const [key, def] of Object.entries(lang.names)) {
      if (!key.startsWith("part.")) continue;
      for (const phrase of [def.n, ...(def.w ?? [])]) {
        const words = tokenize(L, phrase).map(stem);
        for (let at = 0; at + words.length <= stems.length; at++) {
          if (
            words.every((word, i) => stems[at + i] === word) &&
            words.length > (best?.length ?? 0)
          ) {
            best = { key, at, length: words.length };
          }
        }
      }
    }
  }
  if (!best) return { rest: tokens };
  // Drop the little words before the part: "à la", "in the".
  let start = best.at;
  const little = new Set(
    L.flatMap((l) => [
      ...l.stop,
      ...Object.values(l.preps).flat(),
      ...Object.values(l.softPreps).flat(),
    ]),
  );
  while (start > 0 && little.has(tokens[start - 1])) start--;
  return {
    aim: best.key.slice("part.".length),
    rest: [...tokens.slice(0, start), ...tokens.slice(best.at + best.length)],
  };
}

const isPerson = (g: Game, id: Id) => id !== g.st.player && has(g, id, "actor");

/** "Ask the tanner about the tavern", "threaten him", "talk". */
function parsePeople(g: Game, w: Words, verb: string, rest: string[]): Parsed {
  const L = w.L;
  const intent: Intent = { verb };
  const stems = rest.map(stem);
  const used = new Set<number>();
  // A word naming someone here is that person, not a topic.
  const present = scope(g).filter((id) => isPerson(g, id));
  const names = new Set(present.flatMap((id) => [...namesOf(g, L, id)]));
  for (const lang of L) {
    for (const [topic, words] of Object.entries(lang.topics)) {
      const set = new Set(words.flatMap((word) => tokenize(L, word)).map(stem));
      stems.forEach((word, i) => {
        if (!set.has(word) || names.has(word)) return;
        if (!intent.topic || VAGUE.has(intent.topic)) intent.topic = topic;
        used.add(i);
      });
    }
  }
  const preps = new Set(
    L.flatMap((l) => [
      ...Object.values(l.preps).flat(),
      ...Object.values(l.softPreps).flat(),
    ]),
  );
  const content = rest.filter(
    (t, i) => !used.has(i) && !w.stop.has(t) && !preps.has(t),
  );
  if (content.length === 0) return { kind: "intent", intent };
  const all = scope(g);
  const people = all.filter((id) => isPerson(g, id));
  // Words that name a person here; the others may be an unknown topic.
  const personWords = content.filter((t) =>
    people.some((id) => namesOf(g, L, id).has(stem(t))),
  );
  const leftover = content.filter(
    (t) => !personWords.includes(t) && !isPronoun(L, t),
  );
  if (personWords.length > 0) {
    const found = resolve(g, w, personWords, people);
    if ("ok" in found) intent.obj = found.ok;
    else if ("many" in found)
      return { kind: "which", intent, slot: "obj", options: found.many };
  } else if (leftover.length > 0 && !intent.topic) {
    // "Talk to the barrel": a thing, not a person.
    const thing = resolve(g, w, leftover, all);
    if ("ok" in thing) {
      intent.obj = thing.ok;
      return { kind: "intent", intent };
    }
  }
  if (
    leftover.length > 0 &&
    !intent.topic &&
    (verb === "ask" || verb === "talk")
  )
    intent.topic = "unknown";
  return { kind: "intent", intent };
}

// ---------------------------------------------------------------------------
// Coins and prices: "two coins", "for three", "swap this for that".

/** A number written in digits or in letters. "A", "une" are articles. */
function numberOf(
  w: Words,
  token: string | undefined,
): { n: number; article: boolean } | undefined {
  if (!token) return undefined;
  if (/^\d{1,4}$/.test(token)) return { n: Number(token), article: false };
  for (const lang of w.L)
    if (lang.numbers[token] !== undefined)
      return { n: lang.numbers[token], article: w.stop.has(token) };
  return undefined;
}

const isCoinWord = (w: Words, token: string | undefined) =>
  !!token &&
  w.L.some((l) => l.coinWords.some((word) => stem(word) === stem(token)));
const isFor = (w: Words, token: string | undefined) =>
  !!token && w.L.some((l) => l.forWords.includes(token));

/** Takes "for three coins" out of a sentence, and says how many. */
function priceIn(
  w: Words,
  tokens: string[],
): { price?: number; rest: string[] } {
  for (let i = 0; i < tokens.length; i++) {
    const number = numberOf(w, tokens[i]);
    if (!number) continue;
    let end = i + 1;
    while (
      isCoinWord(w, tokens[end]) ||
      (end > i + 1 && w.stop.has(tokens[end]) && isCoinWord(w, tokens[end + 1]))
    )
      end++;
    const start = isFor(w, tokens[i - 1]) ? i - 1 : i;
    // "For two", but not "for two nights".
    const next = tokens[end];
    const alone =
      !next || w.stop.has(next) || w.L.some((l) => inPreps(l, next));
    const said = end > i + 1 || (start < i && !number.article && alone);
    if (!said) continue;
    return {
      price: number.n,
      rest: [...tokens.slice(0, start), ...tokens.slice(end)],
    };
  }
  return { rest: tokens };
}

const peopleHere = (g: Game) =>
  children(g, placeOf(g, g.st.player)).filter((id) => isPerson(g, id));

/** Someone here named in the sentence, and the words left without them. */
function personIn(
  g: Game,
  w: Words,
  tokens: string[],
): { person?: Id; rest: string[] } {
  for (const id of peopleHere(g)) {
    const names = namesOf(g, w.L, id);
    if (tokens.some((t) => names.has(stem(t))))
      return { person: id, rest: tokens.filter((t) => !names.has(stem(t))) };
  }
  return { rest: tokens };
}

/** What someone here sells that these words name. */
function wareIn(g: Game, w: Words, tokens: string[]): string | undefined {
  const words = tokens.filter((t) => !w.stop.has(t)).map(stem);
  let best: { ware: string; hits: number } | undefined;
  for (const id of peopleHere(g)) {
    for (const { ware } of comp(g, id, "trade")?.offers ?? []) {
      const names = [...wordsFor(w.L, ware)];
      const hits = words.filter((word) =>
        names.some(
          (name) =>
            name === word || (word.length >= 5 && distance(word, name) <= 1),
        ),
      ).length;
      if (hits > (best?.hits ?? 0)) best = { ware, hits };
    }
  }
  return best?.ware;
}

/** The words that carry meaning, for "is there anything left to say?". */
const meaningOf = (w: Words, tokens: string[]) =>
  tokens.filter(
    (t) =>
      !w.stop.has(t) &&
      !isPronoun(w.L, t) &&
      !w.L.some(
        (l) =>
          l.fillers.includes(t) ||
          l.copulas.includes(t) ||
          Object.values(l.preps).some((list) => list.includes(t)),
      ),
  );

/** "Buy a soup from Marrec for two coins", "haggle over the bread". */
function parseBuy(g: Game, w: Words, verb: string, tokens: string[]): Parsed {
  const { price, rest } = priceIn(w, tokens);
  const { person, rest: words } = personIn(g, w, rest);
  const intent: Intent = { verb };
  if (person) intent.ind = person;
  const bare = numberOf(
    w,
    words.find((t) => numberOf(w, t)?.article === false),
  );
  const coins = price ?? (verb === "haggle" ? bare?.n : undefined);
  if (coins !== undefined) intent.price = coins;
  else if (verb === "buy" && bare) intent.quantity = bare.n;
  const ware = wareIn(g, w, words);
  // "A soup and an ale": the first now, the second in a moment.
  const wares = new Set(
    splitAnd(w.L, words).flatMap((part) => wareIn(g, w, part) ?? []),
  );
  if (wares.size > 1) intent.words = words.join(" ");
  if (ware) intent.ware = ware;
  else {
    const left = meaningOf(w, words);
    if (left.length > 0 && verb === "buy") intent.words = left.join(" ");
  }
  return { kind: "intent", intent };
}

/** "Swap the dagger for a soup". */
function parseBarter(g: Game, w: Words, tokens: string[]): Parsed {
  const { price, rest } = priceIn(w, tokens);
  const cut = rest.findIndex((t) => isFor(w, t));
  const intent: Intent = { verb: price === undefined ? "barter" : "sell" };
  if (price !== undefined) intent.price = price;
  const mine = cut < 0 ? rest : rest.slice(0, cut);
  const { person, rest: theirs } = personIn(
    g,
    w,
    cut < 0 ? [] : rest.slice(cut + 1),
  );
  const { obj, ind } = splitPrep(w.L, mine);
  const seller = person ?? personIn(g, w, ind).person;
  if (seller) intent.ind = seller;
  const ware = wareIn(g, w, theirs);
  if (ware) intent.ware = ware;
  else if (meaningOf(w, theirs).length > 0)
    intent.words = meaningOf(w, theirs).join(" ");
  const failed = fillSlot(g, w, intent, "obj", obj);
  return failed ?? { kind: "intent", intent };
}

/** "Pay", "pay Marrec", "pay for the soup". */
function parsePay(g: Game, w: Words, tokens: string[]): Parsed {
  const { person, rest } = personIn(g, w, tokens);
  const owed =
    Object.values(g.st.enc).some((enc) => enc.question) ||
    (g.st.crimes ?? []).some((c) => c.type === "theft" && !c.known);
  const ware = owed ? undefined : wareIn(g, w, rest);
  const intent: Intent = ware ? { verb: "buy", ware } : { verb: "pay" };
  if (person) intent.ind = person;
  return { kind: "intent", intent };
}

/** "Put it back", "return the bread": while someone here waits for it. */
function returning(g: Game, w: Words, tokens: string[]): Parsed | undefined {
  if (!tokens.some((t) => w.L.some((l) => l.returnWords.includes(t))))
    return undefined;
  if (
    findVerb(w.L, tokens)?.verb === "go" ||
    personIn(g, w, tokens).rest.length < 1
  )
    return undefined;
  const back: Parsed = { kind: "intent", intent: { verb: "giveBack" } };
  if (peopleHere(g).some((id) => g.st.enc[id]?.question === "return"))
    return tokens.length === 1 && w.L.some((l) => l.back[0] === tokens[0])
      ? undefined
      : back;
  if (tokens.length < 2) return undefined;
  // Later on, only when the words are about the stolen thing or a rented key.
  const names = (id: Id) =>
    tokens.some((t) => namesOf(g, w.L, id).has(stem(t)) || isPronoun(w.L, t));
  const theirs = subtree(g, g.st.player).filter(
    (id) => comp(g, id, "owned") || comp(g, id, "rent")?.until,
  );
  return theirs.some(names) ? back : undefined;
}

/**
 * Sentences about money and wares that a verb alone does not tell: "how much
 * is the soup?", "three coins for the room", "I would like an ale".
 */
function business(
  g: Game,
  w: Words,
  tokens: string[],
  asking: boolean,
): Parsed | undefined {
  const any = (list: (lang: LangData) => string[], t: string) =>
    w.L.some((l) => list(l).includes(t));
  const intentOf = (intent: Intent): Parsed => ({ kind: "intent", intent });
  const mine = subtree(g, g.st.player).filter((id) => !has(g, id, "part"));
  const verb = findVerb(w.L, tokens)?.verb;
  const price =
    verb !== "haggle" && tokens.some((t) => any((l) => l.priceWords, t));
  const trading = peopleHere(g).some((id) => has(g, id, "trade"));
  if (price) {
    const heap = mine.find((id) => has(g, id, "money"));
    const about = tokens.filter((t) => !any((l) => l.priceWords, t));
    if (heap && about.some((t) => isCoinWord(w, t)))
      return intentOf({ verb: "examine", obj: [heap] });
    if (!trading) return undefined;
    const item = mine.find(
      (id) =>
        comp(g, id, "value") &&
        about.some((t) => !w.stop.has(t) && namesOf(g, w.L, id).has(stem(t))),
    );
    if (item) return intentOf({ verb: "sell", obj: [item] });
    const ware = wareIn(g, w, about);
    return ware ? intentOf({ verb: "wares", ware }) : undefined;
  }
  if (!trading) return undefined;
  const said = priceIn(w, tokens);
  const { person, rest } = personIn(g, w, said.rest);
  const ware = wareIn(g, w, rest);
  if (!ware) return undefined;
  // "Two coins for the bread", "I'll give you two coins for it".
  if (
    said.price !== undefined &&
    (tokens.some((t) => isFor(w, t)) || any((l) => l.wantWords, tokens[0])) &&
    (!verb || ["give", "haggle", "request", "pay"].includes(verb))
  )
    return intentOf({ verb: "haggle", ware, price: said.price, ind: person });
  const want = tokens.findIndex((t) => any((l) => l.wantWords, t));
  if (want >= 0 && want <= 3) {
    const wish = tokens.slice(want + 1);
    const then = startsWithVerb(w.L, wish) ? findVerb(w.L, wish)?.verb : "buy";
    if (then === "buy" || then === "take") return parseBuy(g, w, "buy", wish);
  }
  // "Marrec, an ale!"
  if (
    !verb &&
    !asking &&
    person &&
    has(g, person, "trade") &&
    meaningOf(w, rest).length <= 2
  )
    return parseBuy(g, w, "buy", tokens);
  return undefined;
}

/** A bare amount while a price is being discussed: "two", "3 coins". */
function offerIn(g: Game, w: Words, tokens: string[]): Parsed | undefined {
  const pressed = (id: Id) =>
    ["fine", "return"].includes(g.st.enc[id]?.question ?? "");
  const seller =
    peopleHere(g).find((id) => g.st.enc[id]?.deal) ??
    peopleHere(g).find(pressed);
  if (!seller || tokens.length === 0) return undefined;
  const offering = new Set(
    w.L.flatMap((l) => [
      ...(l.verbs.give ?? []),
      ...(l.verbs.pay ?? []),
      ...(l.verbs.haggle ?? []),
      ...l.selfWords,
    ]).flatMap((phrase) => tokenize(w.L, phrase)),
  );
  const words = tokens.filter(
    (t) =>
      !offering.has(t) &&
      !["i", "je", "te", "you"].includes(t) &&
      !w.L.some((l) => l.fillers.includes(t)),
  );
  const numbers = words
    .map((t) => numberOf(w, t))
    .filter((n) => n !== undefined);
  const rest = words.filter(
    (t) => !numberOf(w, t) && !isCoinWord(w, t) && !w.stop.has(t),
  );
  const coins = words.some((t) => isCoinWord(w, t));
  if (numbers.length !== 1 || rest.length > 0) return undefined;
  if (numbers[0].article && !coins) return undefined;
  return {
    kind: "intent",
    intent: {
      verb: pressed(seller) ? "bribe" : "haggle",
      ...(pressed(seller) ? { obj: [seller] } : { ind: seller }),
      price: numbers[0].n,
    },
  };
}

const COUNTED = new Set([
  "take",
  "drop",
  "put",
  "give",
  "throw",
  "steal",
  "show",
]);

/** "Two coins", "a coin": how many of a heap the sentence is about. */
function countIn(g: Game, w: Words, intent: Intent, tokens: string[]) {
  const heap = intent.obj?.[0];
  if (!heap || intent.obj!.length > 1 || !COUNTED.has(intent.verb)) return;
  const count = comp(g, heap, "count");
  if (!count || intent.quantity) return;
  const at = tokens.findIndex(
    (t, i) => numberOf(w, t) && isCoinWord(w, tokens[i + 1]),
  );
  if (at >= 0) {
    intent.quantity = numberOf(w, tokens[at])!.n;
    return;
  }
  const single = new Set(
    w.L.flatMap((l) => l.names[count.one]?.one ?? []).flatMap((word) =>
      tokenize(w.L, word),
    ),
  );
  if (tokens.some((t) => single.has(t))) intent.quantity = 1;
  // "All my coins", wherever they are.
  else if (
    intent.verb !== "take" &&
    isAll(w.L, tokens) &&
    within(g, heap, g.st.player)
  )
    intent.quantity = Infinity;
}

/** Verbs that, said of something only a merchant has, mean buying it. */
const WANTING = new Set(["take", "eat", "drink", "use", "request", "examine"]);

/**
 * "Take a soup", "drink an ale", "soup": when nothing here is called that
 * but someone sells it, that is an order.
 */
function orWare(
  g: Game,
  w: Words,
  tokens: string[],
  parsed: Parsed,
): Parsed | undefined {
  const lost =
    ["notHere", "unknownWord", "unknownVerb", "far", "noExit"].includes(
      parsed.kind,
    ) ||
    (parsed.kind === "intent" &&
      ((parsed.intent.verb === "request" && !parsed.intent.obj?.length) ||
        (parsed.intent.verb === "drink" && !parsed.intent.obj?.length) ||
        (["take", "request"].includes(parsed.intent.verb) &&
          parsed.intent.obj?.every((id) => has(g, id, "place"))) ||
        parsed.intent.topic === "unknown"));
  if (!lost || !peopleHere(g).some((id) => has(g, id, "trade")))
    return undefined;
  const found = findVerb(w.L, tokens);
  const words = found ? found.rest : tokens;
  const ware = wareIn(g, w, words);
  if (!ware) return undefined;
  if (found && !WANTING.has(found.verb))
    return ["ask", "talk", "sell", "go"].includes(found.verb)
      ? { kind: "intent", intent: { verb: "wares" } }
      : undefined;
  if (found?.verb === "examine")
    return { kind: "intent", intent: { verb: "wares" } };
  // A whole sentence that happens to mention bread is not an order.
  if (!found && meaningOf(w, words).length > 3) return undefined;
  return parseBuy(g, w, "buy", words);
}
