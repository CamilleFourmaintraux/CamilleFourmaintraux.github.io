// Buying, selling, bartering and haggling.
//
// All of it is one bargain: the player gives a thing or not, gets a thing or
// not, and coins make up the difference one way or the other. The merchant
// names a price, the player argues or makes an offer, and each refusal wears
// their patience a little thinner.

import { say, schedule, type Ctx } from "./core";
import {
  clearCrimes,
  crimeById,
  refuse,
  staffOf,
  answerReturn,
  makeAmends,
} from "./crime";
import { amount, coinsOf, pay } from "./money";
import { awakeHere, handToPlayer, mindOf, speech, wits } from "./npc";
import { runRandom, worldRandom } from "./rng";
import { playerPlace } from "./systems";
import { day, DAY, minuteOfDay } from "./time";
import {
  bare,
  comp,
  countOf,
  fuelLeft,
  has,
  move,
  patch,
  ref,
  setComp,
  spawn,
  within,
  type Game,
} from "./world";
import type { Deal, Id, Intent, Msg, NameRef, Offer } from "./types";

const PATIENCE = 3;
/** The hour a rented room must be given back, in minutes. */
const CHECKOUT = 12 * 60;

/** People here who sell things, whether or not they feel like it. */
export const sellersHere = (g: Game): Id[] =>
  awakeHere(g).filter((id) => has(g, id, "trade"));

const offersOf = (g: Game, seller: Id): Offer[] =>
  (comp(g, seller, "trade")?.offers ?? []).filter(
    (offer) =>
      !offer.item || (!!g.st.ent[offer.item] && within(g, offer.item, seller)),
  );

const wareRef = (offer: { ware: string }): NameRef => ({ n: offer.ware });

const closedFlag = (seller: Id) => `trade.closed.${seller}`;

/** Why this person will not trade now, if they will not. */
function unwilling(g: Game, seller: Id): string | undefined {
  const mind = mindOf(g, seller)!;
  if (mind.hostile) return "talk.fighting";
  if (mind.surrendered) return "trade.scared";
  if (comp(g, seller, "trade")!.at !== playerPlace(g)) return "trade.notHere";
  if (mind.attitude <= -50) return "trade.banned";
  if (g.st.flags[closedFlag(seller)] === day(g.st.clock)) return "trade.done";
  return undefined;
}

/** What a merchant asks for something today, for this customer. */
export function priceOf(g: Game, seller: Id, offer: Offer): number {
  const attitude = mindOf(g, seller)?.attitude ?? 0;
  let price = offer.price;
  // Dear things go up and down from one day to the next, for everyone.
  if (price >= 4) {
    const roll = worldRandom(
      g.content.worldSeed,
      "price",
      offer.ware,
      day(g.st.clock),
    );
    price += roll < 0.25 ? -1 : roll > 0.75 ? 1 : 0;
  }
  if (attitude >= 40 && price >= 2) price -= 1;
  if (attitude <= -20) price += 1;
  return price;
}

/** An empty mug, a dead torch: worth nothing any more. */
const usedUp = (g: Game, item: Id): boolean =>
  comp(g, item, "drinkable")?.litres === 0 ||
  ((comp(g, item, "burn")?.rate ?? 0) > 0 && fuelLeft(g, item) <= 0);

/** What a merchant gives for a thing: about half of what it is worth. */
export function worthTo(g: Game, seller: Id, item: Id): number {
  const value = (comp(g, item, "value")?.n ?? 0) * countOf(g, item);
  if (value <= 0 || usedUp(g, item)) return 0;
  const owner = comp(g, item, "owned")?.by;
  // Stolen goods go for less, no questions asked.
  const share = owner && owner !== seller ? 0.3 : 0.5;
  const liked = (mindOf(g, seller)?.attitude ?? 0) >= 40 ? 0.1 : 0;
  return Math.max(1, Math.round(value * (share + liked)));
}

/** How far a merchant can be pushed on this bargain. */
function limitOf(g: Game, seller: Id, price: number, size: number): number {
  const traits = mindOf(g, seller)?.traits ?? [];
  const give =
    0.3 +
    (traits.includes("haggler") ? 0.1 : 0) -
    (traits.includes("greedy") ? 0.1 : 0);
  const limit = price - Math.round(size * give);
  return price > 0 ? Math.max(1, limit) : limit;
}

/** The list of what is for sale, with prices, or the price of one ware. */
export function showWares(ctx: Ctx, seller: Id, ware?: string) {
  const g = ctx.g;
  const why = unwilling(g, seller);
  if (why) return say(ctx, why, { x: ref(g, seller) });
  const asked = offersOf(g, seller).find((offer) => offer.ware === ware);
  if (ware && !asked) return say(ctx, "trade.soldOut", { x: ref(g, seller) });
  if (asked)
    return say(ctx, "trade.ask.buy", {
      x: ref(g, seller),
      y: wareRef(asked),
      price: amount(priceOf(g, seller, asked)),
    });
  const list: Msg[] = offersOf(g, seller).map((offer) => ({
    k: "trade.item",
    p: { x: wareRef(offer), price: amount(priceOf(g, seller, offer)) },
  }));
  if (list.length === 0)
    return say(ctx, "trade.nothing", { x: ref(g, seller) });
  say(ctx, "trade.wares", { x: ref(g, seller), list });
}

/** Refusals a merchant already bore today, whatever the bargain. */
const wornFlag = (seller: Id) => `trade.worn.${seller}`;
/** Kept as the day and the count together, so that a new day resets it. */
const wornToday = (g: Game, seller: Id) => {
  const [on, n] = String(g.st.flags[wornFlag(seller)] ?? "").split(":");
  return n && Number(on) === day(g.st.clock) ? Number(n) : 0;
};

/** A bargain that led nowhere is off the table when another one starts. */
const dropDeal = (g: Game, seller: Id) => {
  if (g.st.enc[seller]?.deal) delete g.st.enc[seller];
};

/** Puts a bargain on the table and says its price. */
function open(ctx: Ctx, seller: Id, deal: Deal) {
  ctx.g.st.enc[seller] = {
    mode: "trade",
    question: "deal",
    // Starting over does not make them more patient.
    patience: Math.max(1, PATIENCE - wornToday(ctx.g, seller)),
    deal,
  };
}

function askPrice(ctx: Ctx, seller: Id, deal: Deal) {
  const g = ctx.g;
  const p = {
    x: ref(g, seller),
    price: amount(Math.abs(deal.price)),
    y: deal.ware ? wareRef({ ware: deal.ware }) : "",
    z: deal.item ? bare(g, deal.item) : "",
  };
  if (deal.item && deal.ware)
    return say(
      ctx,
      deal.price > 0
        ? "trade.ask.barter"
        : deal.price < 0
          ? "trade.ask.barterChange"
          : "trade.ask.barterEven",
      p,
    );
  say(ctx, deal.price < 0 ? "trade.ask.sell" : "trade.ask.buy", p);
}

/** The merchant to deal with: named, already bargaining, or the only one. */
export function merchantFor(ctx: Ctx, intent: Intent): Id | undefined {
  const g = ctx.g;
  const here = sellersHere(g);
  const named = [intent.ind, ...(intent.obj ?? [])].find(
    (id): id is Id => !!id && has(g, id, "actor") && id !== g.st.player,
  );
  if (named && !has(g, named, "trade")) {
    // The serving girl passes the order on to her master.
    const boss = mindOf(g, named)?.boss;
    if (boss && here.includes(boss)) return boss;
    say(ctx, "trade.notSeller", { x: ref(g, named) });
    return undefined;
  }
  const seller = named ?? here.find((id) => g.st.enc[id]?.deal) ?? here[0];
  if (!seller) {
    say(ctx, awakeHere(g).length ? "trade.noSeller" : "talk.nobody");
    return undefined;
  }
  const why = unwilling(g, seller);
  if (why) {
    say(ctx, why, { x: ref(g, seller) });
    return undefined;
  }
  return seller;
}

/** Finishes an unpaid bill before anything new is discussed. */
const owes = (g: Game, seller: Id) =>
  g.st.enc[seller]?.deal?.crime !== undefined ||
  g.st.enc[seller]?.question === "return";

/** Several of the same are bought one after the other, up to a tableful. */
const TABLEFUL = 5;

export function buy(ctx: Ctx, intent: Intent) {
  const g = ctx.g;
  const { quantity, ...one } = intent;
  if (quantity && quantity > 1 && intent.price === undefined) {
    for (let i = 0; i < Math.min(quantity, TABLEFUL); i++) {
      const coins = coinsOf(g, g.st.player);
      buy(ctx, one);
      // The only one there is, refused, or short of money: no point in asking again.
      if (coinsOf(g, g.st.player) === coins) return;
      const unique = sellersHere(g).some((id) =>
        comp(g, id, "trade")?.offers.some(
          (offer) => offer.ware === one.ware && offer.item,
        ),
      );
      if (unique) return;
    }
    return;
  }
  const seller = merchantFor(ctx, intent);
  if (!seller) return;
  if (owes(g, seller)) return say(ctx, "owner.first", { x: ref(g, seller) });
  if (!intent.ware) {
    if (intent.words) say(ctx, "trade.notSold", { x: ref(g, seller) });
    return showWares(ctx, seller);
  }
  const offer = offersOf(g, seller).find((o) => o.ware === intent.ware);
  if (!offer) return say(ctx, "trade.soldOut", { x: ref(g, seller) });
  const price = priceOf(g, seller, offer);
  const deal: Deal = {
    ware: offer.ware,
    price,
    limit: limitOf(g, seller, price, price),
  };
  open(ctx, seller, deal);
  if (intent.words) say(ctx, "trade.oneByOne", { x: ref(g, seller) });
  if (intent.price !== undefined) return offerPrice(ctx, seller, intent.price);
  // "Buy the soup" with enough in hand is a yes to the asking price.
  if (coinsOf(g, g.st.player) >= price) return complete(ctx, seller);
  askPrice(ctx, seller, deal);
  say(ctx, "trade.short", { x: ref(g, seller) });
}

/** What the merchant thinks of a thing the player puts on the counter. */
function valued(ctx: Ctx, seller: Id, item: Id): number {
  const g = ctx.g;
  const p = { x: ref(g, seller), y: ref(g, item) };
  if (!within(g, item, g.st.player) || has(g, item, "part")) {
    say(ctx, "drop.notCarried", { x: ref(g, item) });
    return 0;
  }
  if (has(g, item, "money")) {
    say(ctx, "trade.coins", p);
    return 0;
  }
  const owner = comp(g, item, "owned")?.by;
  if (owner && staffOf(g, owner, seller)) {
    say(ctx, "trade.recognized", p);
    const mind = mindOf(g, seller)!;
    patch(g, seller, "mind", { attitude: mind.attitude - 25 });
    // Handed back on the spot, one way or the other.
    delete g.st.enc[seller];
    setComp(g, item, "owned", { by: owner });
    clearCrimes(g, (c) => c.item === item && !c.known);
    move(g, item, comp(g, seller, "trade")?.stash ?? seller);
    return 0;
  }
  const price = worthTo(g, seller, item);
  if (price === 0) say(ctx, "trade.worthless", p);
  // Nobody buys back what they sell: that would only be a game of coins.
  else if (offersOf(g, seller).some((o) => o.ware === g.st.ent[item].tpl)) {
    say(ctx, "trade.ownWare", p);
    return 0;
  }
  return price;
}

export function sell(ctx: Ctx, intent: Intent) {
  const g = ctx.g;
  const seller = merchantFor(ctx, { ...intent, obj: [] });
  if (!seller) return;
  if (owes(g, seller)) return say(ctx, "owner.first", { x: ref(g, seller) });
  dropDeal(g, seller);
  const item = intent.obj![0];
  const price = valued(ctx, seller, item);
  if (price === 0) return;
  if (coinsOf(g, seller) < 1)
    return say(ctx, "trade.broke", { x: ref(g, seller) });
  const deal: Deal = {
    item,
    price: -Math.min(price, coinsOf(g, seller)),
    limit: 0,
  };
  deal.limit = Math.max(
    limitOf(g, seller, deal.price, -deal.price),
    -coinsOf(g, seller),
  );
  open(ctx, seller, deal);
  if (intent.price !== undefined) return offerPrice(ctx, seller, intent.price);
  askPrice(ctx, seller, deal);
}

export function barter(ctx: Ctx, intent: Intent) {
  const g = ctx.g;
  const seller = merchantFor(ctx, { ...intent, obj: [] });
  if (!seller) return;
  if (owes(g, seller)) return say(ctx, "owner.first", { x: ref(g, seller) });
  // Nothing named in return: it is a sale.
  if (!intent.ware) {
    if (intent.words) return say(ctx, "trade.notSold", { x: ref(g, seller) });
    return sell(ctx, intent);
  }
  const offer = offersOf(g, seller).find((o) => o.ware === intent.ware);
  if (!offer) return say(ctx, "trade.soldOut", { x: ref(g, seller) });
  dropDeal(g, seller);
  const item = intent.obj![0];
  const value = valued(ctx, seller, item);
  if (value === 0) return;
  const asked = priceOf(g, seller, offer);
  // A little more generous than two separate sales, or why barter at all.
  const price = asked - value - (asked - value > 1 ? 1 : 0);
  const deal: Deal = {
    item,
    ware: offer.ware,
    price: Math.max(price, -coinsOf(g, seller)),
    limit: 0,
  };
  deal.limit = Math.max(
    limitOf(g, seller, deal.price, asked),
    deal.price > 0 ? 0 : -coinsOf(g, seller),
  );
  open(ctx, seller, deal);
  askPrice(ctx, seller, deal);
}

/** The bargain is struck, if both sides can pay for it. */
function complete(ctx: Ctx, seller: Id) {
  const g = ctx.g;
  const player = g.st.player;
  const deal = g.st.enc[seller].deal!;
  const x = ref(g, seller);
  const short = deal.price > 0 && coinsOf(g, player) < deal.price;
  if (short) {
    g.st.enc[seller].question = "deal";
    return say(ctx, "trade.short", { x });
  }
  if (deal.item && (!g.st.ent[deal.item] || !within(g, deal.item, player))) {
    delete g.st.enc[seller];
    return say(ctx, "trade.gone", { x });
  }
  const offer = deal.ware
    ? offersOf(g, seller).find((o) => o.ware === deal.ware)
    : undefined;
  if (deal.ware && !offer) {
    delete g.st.enc[seller];
    return say(ctx, "trade.soldOut", { x });
  }
  delete g.st.enc[seller];
  if (deal.price > 0) pay(g, player, seller, deal.price);
  if (deal.price < 0) pay(g, seller, player, -deal.price);
  if (deal.crime !== undefined) {
    clearCrimes(g, (c) => c.id === deal.crime);
    return say(ctx, "owner.paid", { x });
  }
  const p = {
    x,
    price: amount(Math.abs(deal.price)),
    y: offer ? wareRef(offer) : "",
    z: deal.item ? bare(g, deal.item) : "",
  };
  if (deal.item) {
    setComp(g, deal.item, "owned", { by: seller });
    move(g, deal.item, comp(g, seller, "trade")?.stash ?? seller);
  }
  say(
    ctx,
    deal.item && offer
      ? "trade.bartered"
      : deal.item
        ? "trade.sold"
        : offer?.rent
          ? "trade.hired"
          : "trade.bought",
    p,
  );
  if (offer) deliver(ctx, seller, offer);
  const mind = mindOf(g, seller);
  if (mind && mind.attitude < 40)
    patch(g, seller, "mind", { attitude: mind.attitude + 2 });
}

/** The ware changes hands. */
function deliver(ctx: Ctx, seller: Id, offer: Offer) {
  const g = ctx.g;
  const item = offer.item ?? spawn(g, offer.ware, seller);
  if (offer.rent) {
    const clock = g.st.clock;
    // Until noon, and never less than a real night.
    let until = clock - minuteOfDay(clock) + CHECKOUT;
    while (until < clock + 8 * 60) until += DAY;
    patch(g, item, "rent", { until, from: seller });
    setComp(g, item, "owned", undefined);
    schedule(g, { at: until, type: "rent.over", target: item });
    say(ctx, "trade.rented", { x: ref(g, seller), y: ref(g, item) });
  }
  handToPlayer(ctx, item);
  g.st.it = [item];
}

/** One more refusal than they can bear ends business for the day. */
function wear(ctx: Ctx, seller: Id, key: string, price?: number) {
  const g = ctx.g;
  const enc = g.st.enc[seller];
  const deal = enc.deal!;
  enc.patience = (enc.patience ?? PATIENCE) - 1;
  g.st.flags[wornFlag(seller)] =
    `${day(g.st.clock)}:${wornToday(g, seller) + 1}`;
  if (enc.patience <= 0) {
    delete g.st.enc[seller];
    g.st.flags[closedFlag(seller)] = day(g.st.clock);
    return say(ctx, "haggle.ends", { x: ref(g, seller) });
  }
  if (price !== undefined) deal.price = price;
  enc.question = "deal";
  say(ctx, key, {
    x: ref(g, seller),
    price: amount(Math.abs(deal.price)),
  });
}

/** "Two coins": the player names a price for the bargain on the table. */
export function offerPrice(ctx: Ctx, seller: Id, coins: number) {
  const g = ctx.g;
  const { deal } = g.st.enc[seller];
  if (!deal) return say(ctx, "haggle.nothing", { x: ref(g, seller) });
  // A debt for something already eaten is not up for discussion.
  if (deal.crime !== undefined && coins < deal.price)
    return say(ctx, "haggle.debt", { x: ref(g, seller) });
  // When the merchant is the one paying, offers count the other way.
  const n = deal.price < 0 ? -coins : coins;
  if (n >= deal.price) return complete(ctx, seller);
  if (n < deal.limit)
    return wear(
      ctx,
      seller,
      deal.price < 0 ? "haggle.tooHigh" : "haggle.tooLow",
    );
  const span = deal.price - deal.limit + 1;
  if (runRandom(g.st) < 0.3 + (0.5 * (n - deal.limit)) / span) {
    deal.price = n;
    return complete(ctx, seller);
  }
  const counter = Math.max(deal.limit, Math.ceil((deal.price + n) / 2));
  if (counter <= n) {
    deal.price = n;
    return complete(ctx, seller);
  }
  wear(ctx, seller, "haggle.counter", counter);
}

/** "Haggle", "too expensive": talking the price down without a figure. */
export function haggle(ctx: Ctx, seller: Id) {
  const g = ctx.g;
  const deal = g.st.enc[seller]?.deal;
  const x = ref(g, seller);
  if (!deal) return say(ctx, "haggle.nothing", { x });
  if (deal.crime !== undefined) return say(ctx, "haggle.debt", { x });
  if (deal.price <= deal.limit) return wear(ctx, seller, "haggle.floor");
  const mind = mindOf(g, seller)!;
  const fond = mind.traits.includes("haggler") ? 2 : 0;
  if (speech(g) + fond + mind.attitude / 20 <= wits(g, seller))
    return wear(ctx, seller, "haggle.fails");
  deal.price -= 1;
  g.st.enc[seller].question = "deal";
  if (deal.price === 0) return say(ctx, "haggle.even", { x });
  say(ctx, "haggle.works", { x, price: amount(Math.abs(deal.price)) });
}

/** Yes or no to the price on the table. */
export function answerDeal(ctx: Ctx, seller: Id, yes: boolean) {
  const g = ctx.g;
  const deal = g.st.enc[seller]?.deal;
  if (!deal) return;
  const crime = deal.crime !== undefined ? crimeById(g, deal.crime) : undefined;
  if (yes) {
    const coins = coinsOf(g, g.st.player);
    if (crime && coins < deal.price) {
      if (coins === 0) return refuse(ctx, seller, crime);
      // Not enough, but an honest try: they take it all and let it go.
      pay(g, g.st.player, seller, coins);
      delete g.st.enc[seller];
      clearCrimes(g, (c) => c === crime);
      return say(ctx, "owner.takesAll", { x: ref(g, seller) });
    }
    return complete(ctx, seller);
  }
  if (crime) return refuse(ctx, seller, crime);
  delete g.st.enc[seller];
  say(ctx, "trade.declined", { x: ref(g, seller) });
}

/** "Pay": whatever is owed right here, a bargain or a stolen meal. */
export function payUp(ctx: Ctx, person: Id) {
  const enc = ctx.g.st.enc[person];
  if (enc?.deal) return answerDeal(ctx, person, true);
  if (enc?.question === "return") return answerReturn(ctx, person, true);
  if (makeAmends(ctx, person)) return;
  say(ctx, "pay.nothing", { x: ref(ctx.g, person) });
}
