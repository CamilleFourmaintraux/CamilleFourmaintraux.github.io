// Property, witnesses and what the watch comes to know.
//
// A crime is an event like any other, sent by the action that commits it.
// This file decides who saw it, and what they do: the owner of a stolen
// thing asks for it back first, anyone else goes and tells the watch after
// a while. Until then a witness can be paid, talked round or scared off.
// A crime nobody saw never comes back to the player.

import { on, onScheduled, say, schedule, type Ctx } from "./core";
import { awakeHere, flee, mindOf, startFight } from "./npc";
import { runInt, runRandom } from "./rng";
import { isDark, playerPlace } from "./systems";
import {
  bare,
  comp,
  conscious,
  countOf,
  has,
  mergeHeap,
  move,
  patch,
  placeOf,
  ref,
  setComp,
  vital,
  within,
  type Game,
} from "./world";
import type { Crime, CrimeType, Id, Msg } from "./types";
import { amount, pay } from "./money";

const FINES: Record<CrimeType, number> = {
  theft: 2,
  trespass: 2,
  assault: 5,
  murder: 50,
};
/** The second time, a warning is no longer enough. */
const WARNED = (owner: Id) => `trespass.${owner}`;

const crimesOf = (g: Game) => (g.st.crimes ??= []);

/** Crimes the watch has heard about. */
export const knownCrimes = (g: Game) =>
  (g.st.crimes ?? []).filter((crime) => crime.known);

export const clearCrimes = (g: Game, gone: (crime: Crime) => boolean) => {
  if (g.st.crimes) g.st.crimes = g.st.crimes.filter((c) => !gone(c));
};

const isWatch = (g: Game, id: Id) =>
  (g.content.watch ?? []).includes(id) || mindOf(g, id)?.role === "guard";

/** An outlaw neither complains nor reports anything. */
const outlaw = (g: Game, id: Id) => mindOf(g, id)?.role === "robber";

/** Works for this person, or is this person. */
export const staffOf = (g: Game, id: Id, owner: Id) =>
  id === owner || mindOf(g, id)?.boss === owner;

/** Everyone here who can see what the player does. */
export function onlookers(g: Game): Id[] {
  if (isDark(g, playerPlace(g))) return [];
  return awakeHere(g).filter((id) => !outlaw(g, id));
}

/** Whoever watches over someone's goods right now, the owner first. */
export function keeperHere(g: Game, owner: Id): Id | undefined {
  const staff = onlookers(g).filter((id) => staffOf(g, id, owner));
  return staff.includes(owner) ? owner : staff[0];
}

/** Can the player come in? A private place may have let them. */
export const welcome = (g: Game, place: Id): boolean => {
  const info = comp(g, place, "place");
  return !info?.owner || (!!info.pass && !!g.st.flags[info.pass]);
};

function witnesses(g: Game, sly: boolean): Id[] {
  return onlookers(g).filter((id) => {
    const drunk = mindOf(g, id)?.traits.includes("drunk");
    const miss = 1 - (1 - (drunk ? 0.5 : 0)) * (1 - (sly ? 0.4 : 0));
    return runRandom(g.st) >= miss;
  });
}

function record(ctx: Ctx, crime: Omit<Crime, "id" | "at" | "place">): Crime {
  const g = ctx.g;
  const full: Crime = {
    ...crime,
    id: g.st.seq++,
    at: g.st.clock,
    place: playerPlace(g),
  };
  crimesOf(g).push(full);
  return full;
}

/** The crime will be told, sooner or later, by those who saw it. */
function willReport(ctx: Ctx, crime: Crime) {
  const g = ctx.g;
  if (crime.told || crime.known) return;
  crime.told = true;
  if (crime.witnesses.some((id) => isWatch(g, id))) {
    crime.known = true;
    return;
  }
  for (const id of crime.witnesses)
    schedule(g, {
      at: g.st.clock + 20 + runInt(g.st, 25),
      type: "report",
      target: id,
      gen: crime.id,
    });
}

onScheduled("report", (ctx, event) => {
  const g = ctx.g;
  const crime = crimesOf(g).find((c) => c.id === event.gen);
  const id = event.target!;
  if (!crime || crime.known || !crime.witnesses.includes(id)) return;
  if (!g.st.ent[id] || vital(g, id) === "dead") return;
  // Out cold: they will talk once they come to.
  if (!conscious(g, id)) return schedule(g, { ...event, at: g.st.clock + 30 });
  crime.known = true;
  // The watch comes and has a look, if anyone is free to.
  const guard = (g.content.watch ?? []).find(
    (w) =>
      g.st.ent[w] &&
      conscious(g, w) &&
      !g.st.enc[w] &&
      placeOf(g, w) !== crime.place,
  );
  if (guard)
    schedule(g, {
      at: g.st.clock + 10,
      type: "arrive",
      target: guard,
      to: crime.place,
    });
});

/** What the thief is asked to pay for something: its price, at least one. */
const worth = (g: Game, item: Id) =>
  Math.max(1, (comp(g, item, "value")?.n ?? 1) * countOf(g, item));

/** The keeper of stolen goods speaks up before calling anyone. */
function confront(ctx: Ctx, keeper: Id, crime: Crime, used: boolean) {
  const g = ctx.g;
  const x = ref(g, keeper);
  if (used) {
    const price = crime.fine - FINES.theft;
    g.st.enc[keeper] = {
      mode: "trade",
      question: "deal",
      patience: 1,
      deal: { price, limit: price, crime: crime.id },
    };
    return say(ctx, "owner.payUp", { x, price: amount(price) });
  }
  g.st.enc[keeper] = {
    mode: "talk",
    question: "return",
    patience: 2,
    fresh: true,
  };
  say(ctx, "owner.caught", { x, y: bare(g, crime.item!) });
}

/** A thing changes hands without its owner's leave. */
function theft(
  ctx: Ctx,
  item: Id,
  owner: Id,
  from: Id | undefined,
  options: {
    sly?: boolean;
    used?: boolean;
    robbed?: boolean;
    /** Taken from someone with their hands up, who sees it all. */
    open?: boolean;
  } = {},
) {
  const g = ctx.g;
  if (outlaw(g, owner) || vital(g, owner) === "dead") return;
  const seen = witnesses(g, !!options.sly).filter(
    // Robbed without noticing: the victim is the last one to know.
    (id) => !(options.robbed && id === owner),
  );
  if (options.open && !seen.includes(owner) && conscious(g, owner))
    seen.push(owner);
  if (seen.length === 0) {
    if (!options.robbed) say(ctx, "theft.unseen");
    return;
  }
  const crime = record(ctx, {
    type: "theft",
    fine: FINES.theft + worth(g, item),
    victim: owner,
    item,
    from,
    witnesses: seen,
  });
  // Nobody argues with a robber: the watch will hear of it, that is all.
  if (options.open) return willReport(ctx, crime);
  const keeper =
    seen.find((id) => id === owner) ?? seen.find((id) => staffOf(g, id, owner));
  if (keeper && !mindOf(g, keeper)?.hostile && !isWatch(g, keeper))
    return confront(ctx, keeper, crime, !!options.used);
  say(ctx, "crime.witness", { x: ref(g, seen[0]) });
  willReport(ctx, crime);
}

/**
 * Something owned is about to be eaten or drunk where it stands. Returns what
 * the people around have to say, for after the meal is told.
 */
export function consumeOwned(ctx: Ctx, item: Id): Msg[] {
  const owner = comp(ctx.g, item, "owned")?.by;
  if (!owner) return [];
  // Already stolen once: that crime stands, there is no second one.
  if (within(ctx.g, item, ctx.g.st.player)) return [];
  const told = ctx.out.length;
  theft(ctx, item, owner, ctx.g.st.ent[item].loc ?? undefined, { used: true });
  return ctx.out.splice(told);
}

on("moved", (ctx, event) => {
  const g = ctx.g;
  const item = event.target;
  if (!item || item === g.st.player || !g.st.ent[item]) return;
  const player = g.st.player;
  const holds = within(g, item, player);
  const owner = comp(g, item, "owned")?.by;
  const held = !!event.from && within(g, event.from, player);
  if (owner && holds && !held)
    theft(ctx, item, owner, event.from ?? undefined, { sly: event.sly });
  // Put back before anyone went to the watch: no harm done.
  if (owner && !holds && held && !has(g, event.to ?? "", "actor"))
    putBack(ctx, item);
  if (g.st.ent[item] && has(g, item, "count")) mergeHeap(g, item);
});

function putBack(ctx: Ctx, item: Id) {
  const g = ctx.g;
  const crime = crimesOf(g).find(
    (c) => c.item === item && !c.known && c.place === playerPlace(g),
  );
  if (!crime) return;
  clearCrimes(g, (c) => c === crime);
  const keeper = askingBack(g);
  if (!keeper || openThefts(g, keeper).some((c) => carried(g, c.item))) return;
  delete g.st.enc[keeper];
  shift(g, keeper, -5);
  say(ctx, "owner.satisfied", { x: ref(g, keeper) });
}

const shift = (g: Game, id: Id, by: number) => {
  const mind = mindOf(g, id);
  if (mind) patch(g, id, "mind", { attitude: mind.attitude + by });
};

const askingBack = (g: Game): Id | undefined =>
  awakeHere(g).find((id) => g.st.enc[id]?.question === "return");

/** The thefts this person saw, which the watch has not heard about yet. */
const openThefts = (g: Game, keeper: Id) =>
  crimesOf(g).filter(
    (c) => c.type === "theft" && !c.known && c.witnesses.includes(keeper),
  );

const carried = (g: Game, item: Id | undefined): item is Id =>
  !!item && !!g.st.ent[item] && within(g, item, g.st.player);

/** Done waiting: whatever this person still held back goes to the watch. */
export function pressCharges(ctx: Ctx, keeper: Id) {
  for (const crime of openThefts(ctx.g, keeper)) willReport(ctx, crime);
}

/** Something stolen from here that the player could still hand back. */
export function stolenHere(g: Game): { item: Id; keeper: Id } | undefined {
  for (const { item, victim } of crimesOf(g)) {
    if (!carried(g, item) || !victim) continue;
    const keeper = awakeHere(g).find((id) => staffOf(g, id, victim));
    if (keeper) return { item, keeper };
  }
  return undefined;
}

/**
 * Coming back to make up for a theft before the watch hears of it: the thing
 * itself if it still exists, its price otherwise.
 */
export function makeAmends(ctx: Ctx, person: Id): boolean {
  const g = ctx.g;
  const saw = [person, mindOf(g, person)?.boss, ...staffIds(g, person)];
  const crimes = crimesOf(g).filter(
    (c) =>
      c.type === "theft" &&
      !c.known &&
      c.witnesses.some((id) => saw.includes(id)),
  );
  if (crimes.length === 0) return false;
  const x = ref(g, person);
  const held = crimes.filter((c) => carried(g, c.item));
  const price = crimes
    .filter((c) => !held.includes(c))
    .reduce((sum, c) => sum + c.fine - FINES.theft, 0);
  if (price > 0 && !pay(g, g.st.player, person, price)) {
    say(ctx, "owner.stillOwed", { x, price: amount(price) });
    return true;
  }
  for (const crime of held) {
    say(ctx, "owner.givenBack", { x, y: bare(g, crime.item!) });
    giveBackTo(g, crime);
  }
  if (price > 0) say(ctx, "owner.paid", { x });
  clearCrimes(g, (c) => crimes.includes(c));
  delete g.st.enc[person];
  return true;
}

const staffIds = (g: Game, owner: Id) => g.content.staff?.[owner] ?? [];

/** "Put that back!": yes, or no. */
export function answerReturn(ctx: Ctx, keeper: Id, yes: boolean) {
  const g = ctx.g;
  delete g.st.enc[keeper];
  // Everything they saw go, not only the last thing.
  const open = openThefts(g, keeper);
  if (open.length === 0) return;
  const held = open.filter((c) => carried(g, c.item));
  if (!yes || held.length === 0) {
    refuse(ctx, keeper, open[open.length - 1]);
    return pressCharges(ctx, keeper);
  }
  for (const crime of held) {
    say(ctx, "owner.givenBack", {
      x: ref(g, keeper),
      y: bare(g, crime.item!),
    });
    giveBackTo(g, crime);
  }
  clearCrimes(g, (c) => held.includes(c));
  pressCharges(ctx, keeper);
  shift(g, keeper, -5);
}

/** A stolen thing goes back where it was, or to its owner. */
export function giveBackTo(g: Game, crime: Crime) {
  const item = crime.item;
  if (!item || !g.st.ent[item] || !within(g, item, g.st.player)) return;
  const home =
    crime.from && g.st.ent[crime.from] ? crime.from : (crime.victim ?? null);
  // Back on its owner, it is an ordinary belonging again.
  if (home && !has(g, home, "place") && crime.victim)
    if (within(g, home, crime.victim)) setComp(g, item, "owned", undefined);
  move(g, item, home);
}

/** Someone who wanted their goods back gives up asking. */
export function refuse(ctx: Ctx, keeper: Id, crime: Crime) {
  const g = ctx.g;
  delete g.st.enc[keeper];
  shift(g, keeper, -30);
  say(ctx, "owner.calls", { x: ref(g, keeper) });
  willReport(ctx, crime);
}

export const crimeById = (g: Game, id: number) =>
  crimesOf(g).find((c) => c.id === id);

/** Each round someone waits for their goods. */
export function waitReturn(ctx: Ctx, keeper: Id) {
  const g = ctx.g;
  const enc = g.st.enc[keeper];
  if (enc.fresh) return void delete enc.fresh;
  enc.patience = (enc.patience ?? 1) - 1;
  if (enc.patience > 0) return say(ctx, "owner.waiting", { x: ref(g, keeper) });
  answerReturn(ctx, keeper, false);
}

/** Walking out on someone who wants to be paid or given back. */
export function walkOut(ctx: Ctx) {
  const g = ctx.g;
  for (const id of awakeHere(g)) {
    const enc = g.st.enc[id];
    if (enc?.question === "return") answerReturn(ctx, id, false);
    else if (enc?.deal) {
      const crime =
        enc.deal.crime !== undefined && crimeById(g, enc.deal.crime);
      delete g.st.enc[id];
      if (crime) refuse(ctx, id, crime);
      pressCharges(ctx, id);
    }
  }
}

// ---------------------------------------------------------------------------
// Going where one is not welcome.

on("moved", (ctx, event) => {
  const g = ctx.g;
  if (event.target !== g.st.player || !event.to || !event.from) return;
  const { from, to } = event;
  const owner =
    (!welcome(g, to) && comp(g, to, "place")?.owner) ||
    (!welcome(g, from) && comp(g, from, "place")?.owner);
  if (!owner) return;
  const inPlace = (place: Id) => (id: Id) =>
    placeOf(g, id) === place && conscious(g, id) && staffOf(g, id, owner);
  // Seen going in from the room behind, or coming out into it.
  const staff = [owner, ...(g.content.staff?.[owner] ?? [])].filter(
    (id) => g.st.ent[id],
  );
  const seen = staff.filter(
    (id) =>
      (inPlace(from)(id) && !isDark(g, from)) ||
      (inPlace(to)(id) && !isDark(g, to)),
  );
  if (seen.length === 0) return;
  const x = ref(g, seen[0]);
  // Walking out is what was asked: no new grievance.
  if (welcome(g, to) && g.st.flags[WARNED(owner)]) return;
  shift(g, seen[0], -10);
  if (!g.st.flags[WARNED(owner)]) {
    g.st.flags[WARNED(owner)] = true;
    return say(ctx, "trespass.first", { x });
  }
  say(ctx, "trespass.again", { x });
  willReport(
    ctx,
    record(ctx, {
      type: "trespass",
      fine: FINES.trespass,
      victim: owner,
      witnesses: seen,
    }),
  );
});

// ---------------------------------------------------------------------------
// Violence.

on("attacked", (ctx, event) => {
  const g = ctx.g;
  const victim = event.target;
  if (event.actor !== g.st.player || !victim || !mindOf(g, victim)) return;
  // Hitting back, or hitting an outlaw, is nobody's business.
  if (event.fighting || outlaw(g, victim)) return;
  // Fists have replaced words: unsettled thefts go to the watch as well.
  for (const id of awakeHere(g)) pressCharges(ctx, id);
  const recent = crimesOf(g).some(
    (c) =>
      c.type === "assault" && c.victim === victim && g.st.clock - c.at < 60,
  );
  if (recent) return;
  const seen = witnesses(g, false);
  if (!seen.includes(victim) && !isDark(g, playerPlace(g))) seen.push(victim);
  if (seen.length === 0) return;
  willReport(
    ctx,
    record(ctx, {
      type: "assault",
      fine: FINES.assault,
      victim,
      witnesses: seen,
    }),
  );
  // Nobody lays a hand on the people of the house in front of their master.
  const boss = mindOf(g, victim)?.boss;
  if (boss && seen.includes(boss) && !mindOf(g, boss)?.hostile) {
    startFight(ctx, boss);
    say(ctx, "owner.defends", { x: ref(g, boss) });
  }
});

on("killed", (ctx, event) => {
  const g = ctx.g;
  const victim = event.target;
  if (event.actor !== g.st.player || !victim || outlaw(g, victim)) return;
  // The blows that led here, now or an hour ago, were a murder.
  for (const crime of crimesOf(g))
    if (crime.type === "assault" && crime.victim === victim) {
      crime.type = "murder";
      crime.fine = FINES.murder;
    }
  // The dead tell no tales: their own complaint dies with them.
  for (const crime of crimesOf(g))
    crime.witnesses = crime.witnesses.filter((id) => id !== victim);
  clearCrimes(g, (c) => !c.known && c.witnesses.length === 0);
  if (placeOf(g, victim) !== playerPlace(g)) return;
  const seen = witnesses(g, false).filter((id) => id !== victim);
  if (seen.length === 0) return;
  say(ctx, "crime.scream", { x: ref(g, seen[0]) });
  // Those with neither a weapon nor a reason to stay run for their lives.
  for (const id of seen) if (mindOf(g, id)?.role === "civilian") flee(ctx, id);
  if (crimesOf(g).some((c) => c.type === "murder" && c.victim === victim))
    return;
  willReport(
    ctx,
    record(ctx, {
      type: "murder",
      fine: FINES.murder,
      victim,
      witnesses: seen,
    }),
  );
});

/** Lifted from someone's pocket (see `stealFrom`). */
on("pickpocketed", (ctx, event) => {
  const g = ctx.g;
  const { item, target } = event;
  if (!item || !target || !g.st.ent[item]) return;
  if (outlaw(g, target)) return;
  setComp(g, item, "owned", { by: target });
  if (vital(g, target) !== "dead")
    theft(ctx, item, target, event.from ?? undefined, {
      sly: event.sly,
      robbed: true,
      open: event.how === "robbery",
    });
});

// ---------------------------------------------------------------------------
// Buying silence.

on("appeased", (ctx, event) => {
  const g = ctx.g;
  const id = event.target!;
  if (isWatch(g, id)) return;
  const enc = g.st.enc[id];
  if (enc?.question === "return" || enc?.deal?.crime !== undefined)
    delete g.st.enc[id];
  const saw = crimesOf(g).filter((c) => !c.known && c.witnesses.includes(id));
  if (saw.length === 0) return;
  for (const crime of saw)
    crime.witnesses = crime.witnesses.filter((w) => w !== id);
  clearCrimes(g, (c) => !c.known && c.witnesses.length === 0);
  say(ctx, "crime.silenced", { x: ref(g, id) });
});

/** What the watch holds against the player, for "wanted for theft". */
export const charges = (crimes: Crime[]): Msg[] =>
  [...new Set(crimes.map((c) => c.type))].map((type) => ({
    k: `crime.${type}`,
  }));

export const totalFine = (crimes: Crime[]) =>
  crimes.reduce((sum, c) => sum + c.fine, 0);
