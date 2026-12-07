import {
  count,
  day,
  field,
  isObject,
  ratio,
  strings,
  text,
} from "../core/read";
import { addXp, type Badge, type SubjectSave } from "../core/subject";
import {
  isDue,
  LEARNT_BOX,
  MAX_BOX,
  reviewCard,
  type CardRecord,
} from "./cards";
import type { Course, ItemResult, Lesson, Outline } from "./types";

export const DATA_VERSION = 1;
/** A lesson counts as mastered from this share of right answers. */
export const MASTERED = 0.8;
/** XP of a right answer, of a perfect lesson, of a reviewed card. */
export const XP = { item: 2, perfect: 5, card: 1 } as const;

export type LessonRecord = {
  attempts: number;
  bestScore: number;
  lastScore: number;
  lastDoneAt: string;
  /** Items missed and not answered right since, for review. */
  wrongItems: string[];
};

/** What a practice subject adds to the common subject save. */
export type PracticeData = {
  lessons: Record<string, LessonRecord>;
  cards: Record<string, CardRecord>;
};

export type PracticeSave = SubjectSave<PracticeData>;

export const newData = (): PracticeData => ({ lessons: {}, cards: {} });

export function readData(value: unknown): PracticeData {
  const raw = field(value);
  const data = newData();
  for (const [id, record] of Object.entries(field(raw.lessons)).slice(
    0,
    2000,
  )) {
    if (!isObject(record) || id.length > 64) continue;
    data.lessons[id] = {
      attempts: count(record.attempts),
      bestScore: ratio(record.bestScore),
      lastScore: ratio(record.lastScore),
      lastDoneAt: text(record.lastDoneAt, ""),
      wrongItems: strings(record.wrongItems, 200),
    };
  }
  for (const [id, record] of Object.entries(field(raw.cards)).slice(0, 5000)) {
    const due = isObject(record) ? day(record.due) : null;
    if (!isObject(record) || !due || id.length > 64) continue;
    data.cards[id] = {
      box: Math.max(1, count(record.box, MAX_BOX)),
      due,
      reviews: count(record.reviews),
    };
  }
  return data;
}

export function mergeData(a: PracticeData, b: PracticeData): PracticeData {
  const lessons = { ...a.lessons };
  for (const [id, record] of Object.entries(b.lessons)) {
    const other = lessons[id];
    if (!other) {
      lessons[id] = record;
      continue;
    }
    const latest = other.lastDoneAt >= record.lastDoneAt ? other : record;
    lessons[id] = {
      ...latest,
      attempts: Math.max(other.attempts, record.attempts),
      bestScore: Math.max(other.bestScore, record.bestScore),
    };
  }
  const cards = { ...a.cards };
  for (const [id, record] of Object.entries(b.cards))
    if (!cards[id] || record.reviews > cards[id].reviews) cards[id] = record;
  return { lessons, cards };
}

/** A lesson played to the end. */
export function recordLesson(
  save: PracticeSave,
  lesson: Lesson,
  results: ItemResult[],
  day: string,
  now = new Date(),
): PracticeSave {
  const right = results.filter((result) => result.correct).length;
  const score = results.length ? right / results.length : 0;
  const previous = save.data.lessons[lesson.id];
  const next: PracticeSave = {
    ...save,
    data: {
      ...save.data,
      lessons: {
        ...save.data.lessons,
        [lesson.id]: {
          attempts: (previous?.attempts ?? 0) + 1,
          bestScore: Math.max(previous?.bestScore ?? 0, score),
          lastScore: score,
          lastDoneAt: now.toISOString(),
          wrongItems: results.filter((r) => !r.correct).map((r) => r.id),
        },
      },
    },
  };
  const perfect = results.length > 0 && right === results.length;
  return addXp(next, right * XP.item + (perfect ? XP.perfect : 0), day);
}

/**
 * Mistakes replayed: a right answer takes the item off its lesson's list.
 * `lessonOf` gives the lesson of an item id.
 */
export function recordReview(
  save: PracticeSave,
  results: ItemResult[],
  lessonOf: (itemId: string) => string | undefined,
  day: string,
): PracticeSave {
  const lessons = { ...save.data.lessons };
  for (const result of results) {
    const id = lessonOf(result.id);
    const record = id ? lessons[id] : undefined;
    if (!id || !record || !result.correct) continue;
    lessons[id] = {
      ...record,
      wrongItems: record.wrongItems.filter((item) => item !== result.id),
    };
  }
  const right = results.filter((result) => result.correct).length;
  return addXp(
    { ...save, data: { ...save.data, lessons } },
    right * XP.item,
    day,
  );
}

export function recordCard(
  save: PracticeSave,
  card: string,
  known: boolean,
  day: string,
): PracticeSave {
  const next: PracticeSave = {
    ...save,
    data: {
      ...save.data,
      cards: {
        ...save.data.cards,
        [card]: reviewCard(save.data.cards[card], known, day),
      },
    },
  };
  return addXp(next, XP.card, day);
}

/** Cards to review on `day`, those seen before first. */
export function dueCards(course: Course, save: PracticeSave, day: string) {
  const { cards } = save.data;
  return course.cards
    .filter((card) => isDue(cards[card.id], day))
    .sort((a, b) => Number(!cards[a.id]) - Number(!cards[b.id]));
}

/** Item ids missed in every lesson, in course order. */
export const pendingMistakes = (course: Course, save: PracticeSave) =>
  course.lessons.flatMap(
    (lesson) => save.data.lessons[lesson.id]?.wrongItems ?? [],
  );

export function progress(outline: Outline, save: PracticeSave) {
  const { lessons, cards } = save.data;
  const ids = Object.keys(outline.lessons);
  const mastered = ids.filter(
    (id) => (lessons[id]?.bestScore ?? 0) >= MASTERED,
  ).length;
  const learnt = outline.cards.filter(
    (id) => (cards[id]?.box ?? 0) >= LEARNT_BOX,
  ).length;
  const total = ids.length + outline.cards.length;
  return { mastered, learnt, share: total ? (mastered + learnt) / total : 0 };
}

/** Badges of every practice subject. Ids are stored in saves. */
export function practiceBadges(outline: Outline): Badge<PracticeData>[] {
  const lessons = Object.entries(outline.lessons);
  const chapters = [...new Set(lessons.map(([, chapter]) => chapter))];
  return [
    { id: "first", test: (s) => Object.keys(s.data.lessons).length > 0 },
    {
      id: "perfect",
      test: (s) => Object.values(s.data.lessons).some((l) => l.bestScore === 1),
    },
    {
      id: "allChapters",
      test: (s) =>
        chapters.every((chapter) =>
          lessons.some(
            ([id, other]) => other === chapter && s.data.lessons[id],
          ),
        ),
    },
    {
      id: "cards50",
      test: (s) =>
        Object.values(s.data.cards).reduce((sum, c) => sum + c.reviews, 0) >=
        50,
    },
    { id: "streak7", test: (s) => s.streak.longest >= 7 },
    { id: "streak30", test: (s) => s.streak.longest >= 30 },
    { id: "xp1000", test: (s) => s.xp.total >= 1000 },
  ];
}
