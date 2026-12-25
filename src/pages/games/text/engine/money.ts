// Coins: heaps that split and merge like any other heap. Prices are plain
// numbers in the engine, and words on the screen.

import {
  children,
  comp,
  countOf,
  destroy,
  has,
  mergeHeap,
  setComp,
  spawn,
  splitHeap,
  subtree,
  type Game,
} from "./world";
import { misfit } from "./verbs";
import type { Id, Msg } from "./types";

/** Every heap of coins on someone, or lying in a container. */
const heaps = (g: Game, root: Id): Id[] =>
  subtree(g, root).filter((id) => has(g, id, "money"));

export const coinsOf = (g: Game, root: Id): number =>
  heaps(g, root).reduce((sum, id) => sum + countOf(g, id), 0);

/** Moves `n` coins from one person to another. False if they fall short. */
export function pay(g: Game, from: Id, to: Id, n: number): boolean {
  if (n <= 0) return true;
  if (coinsOf(g, from) < n) return false;
  let left = n;
  let tpl = "";
  for (const id of heaps(g, from)) {
    if (left <= 0) break;
    tpl = g.st.ent[id].tpl;
    const count = comp(g, id, "count");
    const here = countOf(g, id);
    const taken = Math.min(here, left);
    left -= taken;
    if (taken === here || !count) destroy(g, id);
    else setComp(g, id, "count", { ...count, n: here - taken });
  }
  earn(g, to, tpl, n);
  return true;
}

/** Counts out `n` coins into a heap of their own, from every heap at hand. */
export function gather(g: Game, root: Id, n: number): Id | undefined {
  const all = heaps(g, root);
  const first = all.find((id) => countOf(g, id) >= n) ?? all[0];
  if (!first || n < 1 || coinsOf(g, root) < n) return undefined;
  for (const id of all) {
    const short = n - countOf(g, first);
    if (short <= 0) break;
    if (id === first) continue;
    const taken = Math.min(short, countOf(g, id));
    const here = comp(g, first, "count")!;
    setComp(g, first, "count", { ...here, n: here.n + taken });
    const there = comp(g, id, "count")!;
    if (taken === there.n) destroy(g, id);
    else setComp(g, id, "count", { ...there, n: there.n - taken });
  }
  return countOf(g, first) > n ? splitHeap(g, first, n) : first;
}

/** Coins put away: with other coins, else in a bag or a pocket. */
function earn(g: Game, person: Id, tpl: string, n: number) {
  const heap = heaps(g, person)[0];
  const add = (loc: Id) => {
    const id = spawn(g, tpl, loc);
    const count = comp(g, id, "count");
    if (count) setComp(g, id, "count", { ...count, n });
    return id;
  };
  if (heap) return void mergeHeap(g, add(g.st.ent[heap].loc!));
  const id = add(person);
  const store = subtree(g, person).find(
    (c) =>
      ["bag", "pocket"].includes(comp(g, c, "container")?.kind ?? "") &&
      !misfit(g, id, c),
  );
  const hand = children(g, person).find(
    (c) =>
      comp(g, c, "container")?.kind === "hand" && children(g, c).length === 0,
  );
  const home = store ?? hand;
  destroy(g, id);
  add(home ?? person);
}

/** "Three coppers": an amount as people say it. */
export const amount = (n: number): Msg =>
  n === 1 ? { k: "price.one" } : { k: "price.many", p: { n: number(n) } };

/** A number in words. Past twenty, nobody counts to the last coin. */
export const number = (n: number): Msg => ({
  k: n <= 20 ? `num.${n}` : n <= 40 ? "num.dozens" : "num.lots",
});
