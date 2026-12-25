// How the people of a town behave: the innkeeper who runs his house, and
// the watch. The two first roles, robber and civilian, live in `npc.ts`.

import { inflict } from "./body";
import { emit, on, onScheduled, say, type Ctx } from "./core";
import { openAt } from "./routine";
import {
  charges,
  clearCrimes,
  giveBackTo,
  knownCrimes,
  pressCharges,
  totalFine,
  walkOut,
} from "./crime";
import { amount, coinsOf, pay } from "./money";
import {
  awakeHere,
  fightOrFold,
  mindOf,
  ROLES,
  rouse,
  setMind,
  startFight,
} from "./npc";
import { playerPlace } from "./systems";
import { describePlace } from "./verbs";
import {
  comp,
  conscious,
  move,
  patch,
  placeOf,
  ref,
  subtree,
  within,
  type Game,
} from "./world";
import type { Crime, Id } from "./types";

// ---------------------------------------------------------------------------
// The innkeeper.

/** The front door of the house: the one with opening hours that he locks. */
function frontDoor(g: Game, place: Id): { door: Id; to: Id } | undefined {
  const exit = comp(g, place, "place")?.exits.find(
    (e) =>
      e.door &&
      comp(g, e.door, "door")?.hours &&
      comp(g, e.to, "place")?.outdoor,
  );
  return exit && { door: exit.door!, to: exit.to };
}

const rentedKey = (g: Game) =>
  subtree(g, g.st.player).find((id) => comp(g, id, "rent"));

/** Someone with a room, or expected tonight, may stay after hours. */
function mayStay(g: Game, keeper: Id): boolean {
  const key = rentedKey(g);
  if (key && comp(g, key, "rent")!.until > g.st.clock) return true;
  const accepts = mindOf(g, keeper)?.accepts ?? {};
  return Object.values(accepts).some(({ flag }) => g.st.flags[flag]);
}

/** Shown the door, literally. */
function throwOut(ctx: Ctx, keeper: Id) {
  const g = ctx.g;
  const way = frontDoor(g, playerPlace(g));
  if (!way) return;
  walkOut(ctx);
  pressCharges(ctx, keeper);
  rouse(ctx);
  say(ctx, "keeper.throwsOut", { x: ref(g, keeper) });
  const from = playerPlace(g);
  delete g.st.enc[keeper];
  move(g, g.st.player, way.to);
  g.st.flags.prev = from;
  emit(ctx, { type: "moved", target: g.st.player, from, to: way.to });
  describePlace(ctx);
  ctx.interrupted = true;
}

/** The night is over: the key goes back behind the counter. */
function collectKey(ctx: Ctx, keeper: Id) {
  const g = ctx.g;
  const key = rentedKey(g);
  const rent = key ? comp(g, key, "rent") : undefined;
  // Never rented (until zero), it is a stolen key, not a late one.
  if (!key || !rent?.until || rent.from !== keeper) return;
  if (rent.until > g.st.clock) return;
  returnKey(ctx, keeper, key, "keeper.takesKey");
}

function returnKey(ctx: Ctx, keeper: Id, key: Id, said: string) {
  const g = ctx.g;
  const rent = comp(g, key, "rent")!;
  say(ctx, said, { x: ref(g, keeper), y: ref(g, key) });
  move(g, key, keeper);
  patch(g, key, "rent", { until: 0 });
  if (rent.door) patch(g, rent.door, "door", { open: false, locked: true });
}

// Noon: whoever overslept in a rented room is fetched.
onScheduled("rent.over", (ctx, event) => {
  const g = ctx.g;
  const key = event.target!;
  const rent = g.st.ent[key] ? comp(g, key, "rent") : undefined;
  if (!rent || !rent.until || rent.until > g.st.clock) return;
  if (!within(g, key, g.st.player) || !conscious(g, g.st.player)) return;
  const keeper = rent.from!;
  const mind = mindOf(g, keeper);
  if (!mind || mind.hostile || mind.surrendered || !conscious(g, keeper))
    return;
  const place = playerPlace(g);
  if (placeOf(g, keeper) === place) return collectKey(ctx, keeper);
  if (!rent.door || comp(g, rent.door, "door")?.bolt !== place) return;
  const exit = comp(g, place, "place")!.exits.find((e) => e.door === rent.door);
  if (!exit || placeOf(g, keeper) !== exit.to) return;
  rouse(ctx);
  returnKey(ctx, keeper, key, "keeper.knocks");
  move(g, g.st.player, exit.to);
  g.st.flags.prev = place;
  describePlace(ctx);
  ctx.interrupted = true;
});

const closed = (g: Game, place: Id) => {
  const way = frontDoor(g, place);
  return !!way && !openAt(comp(g, way.door, "door")!.hours!, g.st.clock);
};

ROLES.innkeeper = {
  // The key of the room, brought back before noon.
  receive(ctx, person, item) {
    const rent = comp(ctx.g, item, "rent");
    if (!rent?.until || rent.from !== person) return false;
    returnKey(ctx, person, item, "keeper.keyBack");
    return true;
  },
  meet(ctx, person) {
    const g = ctx.g;
    if (mindOf(g, person)?.hostile) {
      g.st.enc[person] = { mode: "fight" };
      return say(ctx, "keeper.resume", { x: ref(g, person) });
    }
    collectKey(ctx, person);
  },
  act(ctx, person) {
    const g = ctx.g;
    if (mindOf(g, person)?.hostile) return fightOrFold(ctx, person, ["", ""]);
    collectKey(ctx, person);
    if (!closed(g, playerPlace(g)) || mayStay(g, person)) return;
    const warned = Number(g.st.flags.closingWarned ?? -999);
    if (g.st.clock - warned > 12 * 60) {
      g.st.flags.closingWarned = g.st.clock;
      return say(ctx, "keeper.closing", { x: ref(g, person) });
    }
    // One last thing may be said or drunk, not two.
    if (g.st.clock - warned >= 4) throwOut(ctx, person);
  },
  // The last one to bed leaves no one behind in the room.
  leaving(ctx, person) {
    const g = ctx.g;
    const place = playerPlace(g);
    if (placeOf(g, person) !== place || !closed(g, place)) return;
    if (conscious(g, g.st.player) && !mayStay(g, person)) throwOut(ctx, person);
  },
};

// Closing time catches whoever is still at a table.
on("doorLocked", (ctx, event) => {
  const g = ctx.g;
  const place = playerPlace(g);
  if (frontDoor(g, place)?.door !== event.target) return;
  const keeper = keeperIn(g, place);
  if (!keeper || mayStay(g, keeper)) return;
  rouse(ctx);
  g.st.flags.closingWarned = g.st.clock;
  say(ctx, "keeper.closing", { x: ref(g, keeper) });
  ctx.interrupted = true;
});

const keeperIn = (g: Game, place: Id): Id | undefined =>
  subtree(g, place).find(
    (id) =>
      mindOf(g, id)?.role === "innkeeper" &&
      conscious(g, id) &&
      !mindOf(g, id)?.hostile,
  );

// ---------------------------------------------------------------------------
// The watch.

const murderer = (crimes: Crime[]) => crimes.some((c) => c.type === "murder");

/** "Halt": what the player is wanted for, and the price of peace. */
function stop(ctx: Ctx, guard: Id) {
  const g = ctx.g;
  const crimes = knownCrimes(g);
  if (crimes.length === 0 || g.st.enc[guard]?.question) return;
  if (!conscious(g, g.st.player)) return;
  rouse(ctx);
  g.st.enc[guard] = {
    mode: "talk",
    question: "fine",
    patience: 3,
    fresh: true,
  };
  ctx.interrupted = true;
  // Whoever was settling it with their fists leaves it to the watch.
  for (const id of awakeHere(g)) {
    if (id === guard || !mindOf(g, id)?.hostile) continue;
    if (mindOf(g, id)?.role === "robber") continue;
    setMind(g, id, { hostile: false });
    delete g.st.enc[id];
    say(ctx, "guard.partsThem", { x: ref(g, guard), y: ref(g, id) });
  }
  say(ctx, murderer(crimes) ? "guard.murder" : "guard.stop", {
    x: ref(g, guard),
    list: charges(crimes),
    price: amount(totalFine(crimes)),
  });
}

/** Stolen goods go back, and the slate is wiped clean. */
function settle(ctx: Ctx, guard: Id) {
  const g = ctx.g;
  const crimes = knownCrimes(g);
  const stolen = crimes.filter(
    (c) => c.item && g.st.ent[c.item] && within(g, c.item, g.st.player),
  );
  if (stolen.length > 0)
    say(ctx, "guard.confiscates", {
      x: ref(g, guard),
      list: stolen.map((c) => ref(g, c.item!)),
    });
  for (const crime of stolen) giveBackTo(g, crime);
  // Justice is done: those who had a grievance let it go.
  for (const { victim, witnesses } of crimes)
    for (const id of [victim, ...witnesses])
      if (id && mindOf(g, id)?.hostile && mindOf(g, id)?.role !== "robber") {
        setMind(g, id, { hostile: false });
        delete g.st.enc[id];
      }
  clearCrimes(g, (c) => !!c.known);
  setMind(g, guard, { hostile: false });
  delete g.st.enc[guard];
}

/** Judged on the spot: a small town has no prison to fill. */
function sentence(ctx: Ctx, guard: Id) {
  const g = ctx.g;
  const player = g.st.player;
  const crimes = knownCrimes(g);
  const x = ref(g, guard);
  if (murderer(crimes)) {
    say(ctx, "guard.hangs", { x });
    g.st.flags.dead = true;
    return;
  }
  const fine = totalFine(crimes);
  if (pay(g, player, guard, fine)) {
    say(ctx, "guard.paid", { x });
    return settle(ctx, guard);
  }
  // Whoever cannot pay with coins pays with their back.
  const had = coinsOf(g, player);
  if (had > 0) pay(g, player, guard, had);
  say(ctx, had > 0 ? "guard.whipsRest" : "guard.whips", { x });
  settle(ctx, guard);
  for (const sev of fine >= 7 ? ([2, 1, 1] as const) : ([1, 1] as const))
    if (inflict(ctx, player, "torso", "slash", sev) === "dead") {
      g.st.flags.dead = true;
      return say(ctx, "you.killed.trauma");
    }
}

ROLES.guard = {
  price: (g) =>
    knownCrimes(g).length > 0 && !murderer(knownCrimes(g))
      ? totalFine(knownCrimes(g))
      : undefined,
  // Arms down at last: the fine, or the whip, and no more blows.
  yield(ctx, person) {
    if (knownCrimes(ctx.g).length === 0) return false;
    setMind(ctx.g, person, { hostile: false });
    sentence(ctx, person);
    return true;
  },
  meet(ctx, person) {
    const g = ctx.g;
    if (mindOf(g, person)?.surrendered) return;
    if (mindOf(g, person)?.hostile) {
      g.st.enc[person] = { mode: "fight" };
      return say(ctx, "guard.resume", { x: ref(g, person) });
    }
    stop(ctx, person);
  },
  act(ctx, person) {
    const g = ctx.g;
    if (mindOf(g, person)?.surrendered) return;
    if (mindOf(g, person)?.hostile)
      return fightOrFold(ctx, person, ["", "", "torso"]);
    const enc = g.st.enc[person];
    if (enc?.question !== "fine") return stop(ctx, person);
    if (enc.fresh) return void delete enc.fresh;
    enc.patience = (enc.patience ?? 1) - 1;
    if (enc.patience > 0)
      return say(ctx, "guard.waiting", { x: ref(g, person) });
    this.answer!(ctx, person, false);
  },
  answer(ctx, person, yes) {
    if (yes) return sentence(ctx, person);
    say(ctx, "guard.refused", { x: ref(ctx.g, person) });
    startFight(ctx, person);
  },
  // Beaten senseless by the watch: justice is done while they sleep it off.
  fallen(ctx, person) {
    const g = ctx.g;
    if (placeOf(g, person) !== playerPlace(g)) return false;
    if (knownCrimes(g).length === 0) return false;
    if (murderer(knownCrimes(g))) {
      sentence(ctx, person);
      return true;
    }
    pay(g, g.st.player, person, coinsOf(g, g.st.player));
    settle(ctx, person);
    return true;
  },
};

// A guard can be talked out of a trifle, and paid to look elsewhere.
on("appeased", (ctx, event) => {
  const g = ctx.g;
  const guard = event.target!;
  if (mindOf(g, guard)?.role !== "guard" || event.how === "threat") return;
  const crimes = knownCrimes(g);
  if (crimes.length === 0) return;
  const x = ref(g, guard);
  const small = !murderer(crimes) && totalFine(crimes) <= 4;
  if (murderer(crimes) || (event.how === "persuade" && !small))
    return say(ctx, "guard.unmoved", { x });
  say(ctx, "guard.looksAway", { x });
  clearCrimes(g, (c) => !!c.known);
  setMind(g, guard, { hostile: false });
  delete g.st.enc[guard];
});
