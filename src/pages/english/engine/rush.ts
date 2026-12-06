import { seededRandom, shuffle } from "./random";
import type { RushQuestion } from "./types";

/**
 * Rules of the timed game. No React and no real clock: every function
 * receives the current time, so a whole game can be simulated in tests.
 */
export const RUSH = {
  startMs: 60_000,
  maxMs: 90_000,
  /** Answer time limits (ms) and the time each one gives back. */
  fast: { within: 3_000, bonus: 5_000 },
  medium: { within: 6_000, bonus: 3_000 },
  slowBonus: 1_000,
  penaltyMs: 5_000,
  basePoints: 10,
  /** Score multiplier by number of correct answers in a row. */
  combo: [
    { from: 0, factor: 1 },
    { from: 3, factor: 1.5 },
    { from: 6, factor: 2 },
    { from: 10, factor: 3 },
  ],
} as const;

export type RushAnswer = {
  question: RushQuestion;
  picked: number;
  correct: boolean;
  /** Time won (positive) or lost (negative), in ms. */
  delta: number;
  points: number;
  ms: number;
};

export type RushState = {
  queue: RushQuestion[];
  index: number;
  /** Time at which the clock reaches zero. */
  deadline: number;
  /** When the current question was shown. */
  askedAt: number;
  /** Set while the game is paused (page hidden). */
  pausedAt: number | null;
  score: number;
  combo: number;
  maxCombo: number;
  history: RushAnswer[];
  over: boolean;
};

export const comboFactor = (combo: number) =>
  RUSH.combo.reduce(
    (factor, step) => (combo >= step.from ? step.factor : factor),
    1,
  );

/**
 * Questions get harder as the game goes on: easy ones first, then medium,
 * then hard, each group shuffled. The bank is reused when it runs out.
 */
export function buildQueue(
  bank: readonly RushQuestion[],
  seed: number,
): RushQuestion[] {
  const random = seededRandom(seed);
  const byLevel = ([1, 2, 3] as const).map((level) =>
    shuffle(
      bank.filter((question) => question.difficulty === level),
      random,
    ),
  );
  return byLevel.flat();
}

export function startRush(
  bank: readonly RushQuestion[],
  seed: number,
  now: number,
): RushState {
  return {
    queue: buildQueue(bank, seed),
    index: 0,
    deadline: now + RUSH.startMs,
    askedAt: now,
    pausedAt: null,
    score: 0,
    combo: 0,
    maxCombo: 0,
    history: [],
    over: false,
  };
}

export const currentQuestion = (state: RushState) =>
  state.queue[state.index % state.queue.length];

export const timeLeft = (state: RushState, now: number) =>
  Math.max(0, state.deadline - (state.pausedAt ?? now));

/** Ends the game when the clock is at zero. */
export function tick(state: RushState, now: number): RushState {
  if (state.over || state.pausedAt !== null) return state;
  return timeLeft(state, now) <= 0 ? { ...state, over: true } : state;
}

export function answer(
  state: RushState,
  picked: number,
  now: number,
): RushState {
  const checked = tick(state, now);
  if (checked.over || checked.pausedAt !== null) return checked;
  const question = currentQuestion(checked);
  const ms = now - checked.askedAt;
  const correct = picked === question.answer;
  let delta: number;
  let points = 0;
  let combo = 0;
  if (correct) {
    delta =
      ms <= RUSH.fast.within
        ? RUSH.fast.bonus
        : ms <= RUSH.medium.within
          ? RUSH.medium.bonus
          : RUSH.slowBonus;
    combo = checked.combo + 1;
    points = Math.round(
      RUSH.basePoints * question.difficulty * comboFactor(checked.combo),
    );
  } else {
    delta = -RUSH.penaltyMs;
  }
  // The clock never goes past maxMs, and a penalty can end the game.
  const deadline = Math.min(checked.deadline + delta, now + RUSH.maxMs);
  return {
    ...checked,
    index: checked.index + 1,
    deadline,
    askedAt: now,
    score: checked.score + points,
    combo,
    maxCombo: Math.max(checked.maxCombo, combo),
    history: [
      ...checked.history,
      { question, picked, correct, delta, points, ms },
    ],
    over: deadline <= now,
  };
}

/** Stops the clock, for example while the page is hidden. */
export function pause(state: RushState, now: number): RushState {
  return state.over || state.pausedAt !== null
    ? state
    : { ...state, pausedAt: now };
}

/** Starts the clock again where it stopped. */
export function resume(state: RushState, now: number): RushState {
  if (state.pausedAt === null) return state;
  const paused = now - state.pausedAt;
  return {
    ...state,
    pausedAt: null,
    deadline: state.deadline + paused,
    askedAt: state.askedAt + paused,
  };
}
