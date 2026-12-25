// Daily routines: where people are at each hour, and the doors that open
// and close with the day. Only the next change of each one is scheduled, so
// a person costs nothing between two moves.

import { emit, onScheduled, say, schedule, type Ctx } from "./core";
import { ROLES } from "./npc";
import { perceives, playerPlace } from "./systems";
import { DAY, minuteOfDay, minutesUntil, weekday } from "./time";
import {
  bare,
  comp,
  conscious,
  move,
  patch,
  placeOf,
  ref,
  vital,
  type Game,
} from "./world";
import type { Door, Id, Routine } from "./types";

/** Someone busy (a fight, an open question) leaves a little later. */
const BUSY_DELAY = 10;

type Step = Routine["steps"][number];

const stepsOf = (routine: Routine, d: number): Step[] =>
  routine.steps
    .filter((step) => !step.days || step.days.includes(d))
    .sort((a, b) => a.from - b.from);

/** Where the routine says to be at this time. */
export function routinePlace(routine: Routine, clock: number): Id | undefined {
  const minute = minuteOfDay(clock);
  const today = stepsOf(routine, weekday(clock));
  const now = today.filter((step) => step.from <= minute).pop();
  if (now) return now.to;
  // Before the first step of the day: still where yesterday ended.
  for (let back = 1; back <= 7; back++) {
    const before = stepsOf(routine, (weekday(clock) + 7 - back) % 7);
    if (before.length > 0) return before[before.length - 1].to;
  }
  return undefined;
}

function nextChange(routine: Routine, clock: number): number | undefined {
  const minute = minuteOfDay(clock);
  for (let ahead = 0; ahead <= 7; ahead++) {
    const next = stepsOf(routine, (weekday(clock) + ahead) % 7).find(
      (step) => ahead > 0 || step.from > minute,
    );
    if (next) return clock - minute + ahead * DAY + next.from;
  }
  return undefined;
}

function plan(g: Game, id: Id) {
  const at = nextChange(comp(g, id, "routine")!, g.st.clock);
  if (at !== undefined) replan(g, id, at);
}

/** One planned move per person, never two. */
function replan(g: Game, id: Id, at: number) {
  g.st.queue = g.st.queue.filter(
    (e) => e.type !== "routine" || e.target !== id,
  );
  schedule(g, { at, type: "routine", target: id });
}

/** How long a fright lasts before someone goes back to their day. */
const FRIGHT = 45;

/** Someone who ran away comes back later, if they have a place to be. */
export function comeBackLater(g: Game, id: Id) {
  const routine = comp(g, id, "routine");
  if (!routine) return;
  const next = nextChange(routine, g.st.clock) ?? Infinity;
  replan(g, id, Math.min(next, g.st.clock + FRIGHT));
}

export function busy(g: Game, id: Id): boolean {
  if (!conscious(g, id)) return true;
  const enc = g.st.enc[id];
  const near = placeOf(g, id) === playerPlace(g);
  return near && (enc?.mode === "fight" || !!enc?.question);
}

/** The way from one place to a neighbour, for "leaves to the north". */
function wayTo(g: Game, from: Id, to: Id): string | undefined {
  return comp(g, from, "place")?.exits.find((exit) => exit.to === to)?.dir;
}

/** Someone goes where their day takes them. */
function goTo(ctx: Ctx, id: Id, to: Id) {
  const g = ctx.g;
  const from = placeOf(g, id);
  // A new part of the day: whoever ran away or gave up is over it.
  const mind = comp(g, id, "mind");
  if (mind && (mind.fled || mind.surrendered || mind.hostile))
    patch(g, id, "mind", { fled: false, surrendered: false, hostile: false });
  if (from === to) return;
  if (mind && conscious(g, id)) ROLES[mind.role]?.leaving?.(ctx, id);
  delete g.st.enc[id];
  const dir = wayTo(g, from, to);
  if (perceives(g, id))
    say(ctx, dir ? "routine.leavesTo" : "routine.leaves", {
      x: ref(g, id),
      dir: dir ? { k: `dirTo.${dir}` } : "",
    });
  emit(ctx, { type: "departed", target: id, from, to });
  move(g, id, to);
  if (perceives(g, id)) say(ctx, "routine.arrives", { x: ref(g, id) });
}

onScheduled("routine", (ctx, event) => {
  const g = ctx.g;
  const id = event.target!;
  const routine = g.st.ent[id] && comp(g, id, "routine");
  if (!routine || vital(g, id) === "dead") return;
  if (busy(g, id)) return replan(g, id, g.st.clock + BUSY_DELAY);
  const to = routinePlace(routine, g.st.clock);
  if (to) goTo(ctx, id, to);
  plan(g, id);
});

// ---------------------------------------------------------------------------
// Doors with opening hours.

export function openAt(hours: NonNullable<Door["hours"]>, clock: number) {
  const m = minuteOfDay(clock);
  return hours.open <= hours.close
    ? m >= hours.open && m < hours.close
    : m >= hours.open || m < hours.close;
}

function setDoor(g: Game, id: Id) {
  const door = comp(g, id, "door")!;
  const locked = !openAt(door.hours!, g.st.clock);
  if (door.locked !== locked || (locked && door.open))
    patch(g, id, "door", { locked, open: locked ? false : door.open });
}

function planDoor(g: Game, id: Id) {
  const { open, close } = comp(g, id, "door")!.hours!;
  const clock = g.st.clock;
  const wait = Math.min(minutesUntil(clock, open), minutesUntil(clock, close));
  schedule(g, { at: clock + wait, type: "door.hours", target: id });
}

onScheduled("door.hours", (ctx, event) => {
  const g = ctx.g;
  const id = event.target!;
  const hours = g.st.ent[id] && comp(g, id, "door")?.hours;
  if (!hours) return;
  // A door whose keeper is dead stays as it is.
  if (hours.by && vital(g, hours.by) === "dead") return;
  setDoor(g, id);
  planDoor(g, id);
  const locked = comp(g, id, "door")!.locked;
  const near = comp(g, playerPlace(g), "place")?.exits.some(
    (exit) => exit.door === id,
  );
  if (near && comp(g, g.st.player, "needs")?.mode !== "asleep")
    say(ctx, locked ? "door.locks" : "door.unlocks", { x: bare(g, id) });
  emit(ctx, { type: locked ? "doorLocked" : "doorUnlocked", target: id });
});

/**
 * Gives a first event to every routine that has none: at the start of a
 * game, or when an old save meets people who did not exist yet.
 */
export function startRoutines(g: Game) {
  const planned = new Set(
    g.st.queue
      .filter((e) => e.type === "routine" || e.type === "door.hours")
      .map((e) => e.target),
  );
  for (const id of Object.keys(g.st.ent)) {
    if (planned.has(id)) continue;
    const routine = comp(g, id, "routine");
    if (routine && vital(g, id) !== "dead") {
      const to = routinePlace(routine, g.st.clock);
      if (to && g.st.ent[id].loc !== to && conscious(g, id) && !g.st.enc[id])
        move(g, id, to);
      plan(g, id);
    }
    if (comp(g, id, "door")?.hours) {
      setDoor(g, id);
      planDoor(g, id);
    }
  }
}
