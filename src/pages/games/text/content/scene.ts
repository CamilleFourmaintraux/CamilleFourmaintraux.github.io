// The lower town: the dark alley where the game opens, the streets around it
// and the One-Eyed Boar, the tavern of Marrec.
// Templates hold what never changes; entities place instances in the world.

import type { Components, Template } from "../engine/types";
import { comp, fuelLeft, within, type Game } from "../engine/world";

const START = 7 * 60 + 40; // Day 0 (Lundas), 7:40 am.

const hand = (side: "left" | "right"): Template => ({
  c: {
    part: { side },
    container: { kind: "hand", maxWeight: 999, maxVolume: 999, opening: 999 },
  },
});

const pocket: Template = {
  c: {
    container: { kind: "pocket", maxWeight: 1, maxVolume: 0.5, opening: 15 },
  },
};

/** Weight kg, volume L, size cm, grip. */
const thing = (
  weight: number,
  volume: number,
  size: number,
  grip: "one" | "two" = "one",
  more: Components = {},
): Template => ({ c: { physical: { weight, volume, size, grip }, ...more } });

/** Hours of the day, in minutes. */
const h = (hour: number, minute = 0) => hour * 60 + minute;

/** The day of the tavern: Marrec is up before it opens, and in bed last. */
const HOURS = { up: h(10, 30), open: h(11), close: h(23), bed: h(23, 30) };

const coinHeap = (n: number): Components => ({
  money: { yes: true },
  count: { n, one: "coin", many: "coins" },
});

/** An ordinary living body. */
const person: Components = {
  body: { blood: 5, at: START, wounds: [], profile: "living" },
};

const scenery: Components = { scenery: { listed: false } };

/** Ordinary clothes stop little. */
const CLOTH = { slash: 0.5, pierce: 0.2, blunt: 0.3 };

interface EntityDef {
  id: string;
  tpl: string;
  loc: string | null;
  c?: Components;
}

export const templates: Record<string, Template> = {
  // Places.
  alley: {
    c: {
      place: {
        outdoor: true,
        ground: "cobbles",
        town: true,
        dark: "evening",
        exits: [
          { dir: "n", to: "tanners", minutes: 2 },
          { dir: "e", to: "yard", minutes: 1 },
          { dir: "w", to: "tavern", minutes: 1, door: "tavern-door" },
        ],
      },
    },
  },
  tanners: {
    c: {
      place: {
        outdoor: true,
        ground: "cobbles",
        town: true,
        dark: "night",
        exits: [
          { dir: "s", to: "alley", minutes: 2 },
          { dir: "w", to: "square", minutes: 2 },
        ],
      },
    },
  },
  yard: {
    c: {
      place: {
        outdoor: true,
        ground: "planks",
        dark: "evening",
        exits: [{ dir: "w", to: "alley", minutes: 1 }],
      },
    },
  },
  tavern: {
    c: {
      place: {
        outdoor: false,
        ground: "floor",
        dark: "always",
        owner: "marrec",
        pass: "letter.shown",
        exits: [
          { dir: "w", to: "taproom", minutes: 1 },
          { dir: "e", to: "alley", minutes: 1, door: "tavern-door" },
          { dir: "down", to: "cellar", minutes: 1, door: "trapdoor" },
        ],
      },
      story: { enter: "tavern.enter" },
    },
  },
  "tavern-door": {
    c: {
      door: { open: false, locked: true, key: "tavern-key", bolt: "tavern" },
      ...scenery,
    },
  },

  // The One-Eyed Boar, from the square to the room under the roof.
  square: {
    c: {
      place: {
        outdoor: true,
        ground: "cobbles",
        town: true,
        dark: "night",
        exits: [
          { dir: "e", to: "tanners", minutes: 2 },
          { dir: "s", to: "taproom", minutes: 1, door: "front-door" },
        ],
      },
    },
  },
  taproom: {
    c: {
      place: {
        outdoor: false,
        ground: "floor",
        dark: "evening",
        exits: [
          { dir: "n", to: "square", minutes: 1, door: "front-door" },
          { dir: "e", to: "tavern", minutes: 1 },
          { dir: "up", to: "room", minutes: 1, door: "room-door" },
        ],
      },
    },
  },
  room: {
    c: {
      place: {
        outdoor: false,
        ground: "bed",
        dark: "evening",
        exits: [{ dir: "down", to: "taproom", minutes: 1, door: "room-door" }],
      },
    },
  },
  cellar: {
    c: {
      place: {
        outdoor: false,
        ground: "dirt",
        dark: "always",
        owner: "marrec",
        pass: "letter.shown",
        exits: [{ dir: "up", to: "tavern", minutes: 1, door: "trapdoor" }],
      },
      story: { enter: "chapter.end" },
    },
  },
  // Home, or wherever people are when they are nowhere to be seen.
  away: {
    c: { place: { outdoor: false, dark: "never", exits: [] } },
  },
  "front-door": {
    c: {
      door: {
        open: false,
        locked: true,
        bolt: "taproom",
        hours: { open: HOURS.open, close: HOURS.close, by: "marrec" },
      },
      ...scenery,
    },
  },
  "room-door": {
    c: {
      door: { open: false, locked: true, key: "room-key", bolt: "room" },
      ...scenery,
    },
  },
  trapdoor: {
    c: {
      door: {
        open: false,
        locked: true,
        bolt: "cellar",
        hours: { open: HOURS.bed, close: h(3) },
      },
      ...scenery,
    },
  },

  // The player's body and clothes.
  player: {
    c: {
      actor: {
        strength: 5,
        endurance: 5,
        agility: 5,
        dexterity: 5,
        skills: {
          shortBlades: 2,
          longBlades: 2,
          axesMaces: 2,
          unarmed: 2,
          throwing: 2,
          eloquence: 3,
          healing: 2,
        },
      },
      physical: { weight: 70, volume: 70, size: 175, grip: "none" },
      body: { blood: 5, at: START, wounds: [], profile: "living" },
      needs: {
        hunger: 0.62,
        thirst: 0.64,
        sleep: 0.35,
        fatigue: 0.3,
        stomach: 0.2,
        water: 0,
        at: START,
        mode: "awake",
      },
    },
  },
  "hand-right": hand("right"),
  "hand-left": hand("left"),
  trousers: thing(0.6, 1, 100, "one", {
    wearable: {
      zone: "legs",
      layer: "clothes",
      covers: ["legL", "legR"],
      protection: CLOTH,
    },
  }),
  shirt: thing(0.3, 0.8, 80, "one", {
    wearable: {
      zone: "torso",
      layer: "clothes",
      covers: ["torso", "armL", "armR"],
      protection: CLOTH,
    },
    cloth: { strips: 3, makes: "strip" },
  }),
  "pocket-left": pocket,
  "pocket-right": pocket,
  purse: thing(0.05, 0.2, 10, "one", {
    container: { kind: "bag", maxWeight: 1, maxVolume: 0.3, opening: 8 },
  }),
  coins: thing(0.01, 0.002, 2, "one", coinHeap(4)),
  coin: thing(0.01, 0.002, 2, "one", coinHeap(1)),
  torch: thing(0.6, 0.5, 50, "one", {
    burn: { lit: false, fuel: 1, rate: 0.25, since: 0, gen: 0 },
    value: { n: 2 },
  }),

  // Things in the alley.
  barrel: thing(25, 60, 80, "two", {
    container: { kind: "open", maxWeight: 60, maxVolume: 50, opening: 50 },
  }),
  letter: thing(0.01, 0.01, 20, "one", { destructible: { by: "hands" } }),
  apple: thing(0.2, 0.25, 8, "one", {
    edible: { food: 0.15, leaves: "apple-core" },
  }),
  "apple-core": thing(0.02, 0.03, 5, "one", { edible: { food: 0.01 } }),
  strip: thing(0.02, 0.02, 5, "one", { cloth: { strips: 1 } }),
  crate: thing(90, 80, 70, "two", { stock: { tpl: "nail", count: 200 } }),
  nail: thing(0.01, 0.005, 6, "one", {
    weapon: { type: "pierce", power: 1, skill: "shortBlades" },
  }),
  wall: { c: scenery },
  sconce: { c: scenery },
  sky: { c: { ...scenery, sky: { yes: true } } },
  roofs: { c: scenery },
  stalls: { c: scenery },
  planks: { c: scenery },
  cobbles: { c: scenery },

  // Tanners' Street.
  dagger: thing(0.4, 0.2, 30, "one", {
    weapon: { type: "pierce", power: 4, skill: "shortBlades" },
    value: { n: 4 },
  }),
  stone: thing(0.5, 0.2, 10, "one", {
    weapon: { type: "blunt", power: 3, skill: "throwing", thrown: true },
  }),
  fountain: { c: { ...scenery, drinkable: {} } },

  // Back yard.
  brazier: {
    c: {
      ...scenery,
      burn: { lit: true, fuel: 1, rate: 0, since: 0, gen: 0 },
      fire: { always: true },
      heats: { yes: true },
    },
  },
  mushroom: thing(0.05, 0.05, 6, "one", {
    edible: { dubious: true, effect: "nausea", food: 0.02 },
  }),
  sword: thing(1.4, 1, 100, "one", {
    weapon: { type: "slash", power: 7, skill: "longBlades" },
    value: { n: 12 },
  }),

  // Rask, the robber who waits in the alley.
  bandit: {
    c: {
      actor: {
        strength: 6,
        endurance: 5,
        agility: 5,
        dexterity: 4,
        skills: { axesMaces: 3, unarmed: 3 },
      },
      physical: { weight: 75, volume: 75, size: 180, grip: "none" },
      body: { blood: 5, at: START, wounds: [], profile: "living" },
      mind: {
        role: "robber",
        attitude: -40,
        morale: 55,
        traits: ["greedy", "cruel"],
        topics: {
          self: { say: "rask.self" },
          letter: { say: "rask.letter", surrendered: true },
          tavern: { say: "rask.tavern", surrendered: true },
          key: { say: "rask.key", surrendered: true, give: "tavern-key" },
        },
      },
    },
  },
  cudgel: thing(1.2, 1, 70, "one", {
    weapon: { type: "blunt", power: 5, skill: "axesMaces" },
    value: { n: 2 },
  }),
  jerkin: thing(2, 3, 70, "one", {
    wearable: {
      zone: "torso",
      layer: "armor",
      covers: ["torso"],
      protection: { slash: 2, pierce: 1.5, blunt: 1.5 },
    },
    value: { n: 8 },
  }),
  pouch: thing(0.1, 0.4, 15, "one", {
    container: { kind: "bag", maxWeight: 2, maxVolume: 0.6, opening: 10 },
  }),
  key: thing(0.05, 0.01, 8),

  // The drunk tanner: by day in Tanners' Street, in the evening at the Boar,
  // then on his unsteady way home.
  tanner: {
    c: {
      routine: {
        steps: [
          { from: h(7), to: "tanners" },
          { from: h(18), to: "taproom" },
          { from: h(22, 30), to: "tanners" },
          { from: h(23, 50), to: "away" },
        ],
      },
      actor: { strength: 4, endurance: 4, agility: 3, dexterity: 4 },
      physical: { weight: 65, volume: 65, size: 170, grip: "none" },
      body: { blood: 5, at: START, wounds: [], profile: "living" },
      mind: {
        role: "civilian",
        attitude: 20,
        morale: 20,
        traits: ["fearful", "drunk", "hungry"],
        topics: {
          tavern: { say: "tanner.tavern" },
          bandit: { say: "tanner.bandit" },
          letter: { say: "tanner.letter" },
          key: { say: "tanner.key", min: 50 },
          self: { say: "tanner.self" },
          town: { say: "tanner.town" },
          help: { say: "tanner.help" },
          stranger: { say: "tanner.stranger" },
        },
      },
    },
  },
  bottle: thing(0.8, 1, 30, "one", { drinkable: { litres: 0 } }),
  apron: thing(1, 2, 90, "one", {
    wearable: {
      zone: "torso",
      layer: "clothes",
      covers: ["torso", "legL", "legR"],
      protection: { slash: 1, pierce: 0.5, blunt: 0.5 },
    },
  }),

  // Around and inside the tavern.
  "boar-sign": { c: scenery },
  bench: { c: scenery },
  hearth: {
    c: {
      ...scenery,
      burn: { lit: true, fuel: 1, rate: 0, since: 0, gen: 0 },
      fire: { always: true },
      heats: { yes: true },
    },
  },
  counter: { c: scenery },
  tables: { c: scenery },
  bed: { c: scenery },
  window: { c: scenery },
  kegs: { c: { ...scenery, drinkable: {}, value: { n: 1 } } },
  "cellar-crates": { c: scenery },
  soup: thing(0.6, 0.5, 18, "one", {
    edible: { food: 0.35, leaves: "soup-bowl" },
    value: { n: 3 },
  }),
  "soup-bowl": thing(0.2, 0.4, 18),
  bread: thing(0.5, 0.9, 25, "one", {
    edible: { food: 0.25 },
    value: { n: 2 },
  }),
  ale: thing(0.8, 0.8, 15, "one", {
    drinkable: { litres: 0.5, vessel: "mug" },
    value: { n: 1 },
  }),
  ham: thing(3, 3, 35, "one", { edible: { food: 0.5 }, value: { n: 8 } }),
  tankard: thing(0.7, 1.2, 22, "one", { value: { n: 6 } }),
  "room-key": thing(0.05, 0.02, 12, "one", {
    rent: { until: 0, from: "marrec", door: "room-door" },
  }),

  // Marrec, landlord of the One-Eyed Boar.
  marrec: {
    c: {
      ...person,
      actor: {
        strength: 7,
        endurance: 6,
        agility: 4,
        dexterity: 5,
        skills: { unarmed: 4, axesMaces: 4 },
      },
      physical: { weight: 100, volume: 100, size: 182, grip: "none" },
      routine: {
        steps: [
          { from: HOURS.up, to: "taproom" },
          { from: HOURS.bed, to: "away" },
        ],
      },
      trade: {
        at: "taproom",
        stash: "tavern",
        offers: [
          { ware: "ale", price: 1 },
          { ware: "bread", price: 2 },
          { ware: "soup", price: 3 },
          { ware: "torch", price: 2 },
          { ware: "lodging", price: 5, item: "room-key", rent: true },
        ],
      },
      mind: {
        role: "innkeeper",
        attitude: 0,
        morale: 70,
        traits: ["greedy", "haggler", "brave"],
        accepts: {
          letter: { say: "marrec.letterShown", flag: "letter.shown" },
        },
        topics: {
          tavern: { say: "marrec.tavern" },
          room: { say: "marrec.room" },
          letter: {
            say: "marrec.letter",
            after: { flag: "letter.shown", say: "marrec.letterAfter" },
          },
          cellar: { say: "marrec.cellar" },
          bandit: { say: "marrec.bandit" },
          key: { say: "marrec.key" },
          watch: { say: "marrec.watch" },
          self: { say: "marrec.self" },
          town: { say: "marrec.town" },
          help: { say: "marrec.help" },
          stranger: { say: "marrec.stranger" },
        },
      },
    },
  },

  // Lise, who serves at the tables and sees more than she says.
  lise: {
    c: {
      ...person,
      actor: { strength: 4, endurance: 6, agility: 6, dexterity: 6 },
      physical: { weight: 60, volume: 60, size: 168, grip: "none" },
      routine: {
        steps: [
          { from: HOURS.open, to: "taproom" },
          { from: HOURS.close, to: "away" },
        ],
      },
      mind: {
        role: "civilian",
        boss: "marrec",
        attitude: 10,
        morale: 40,
        traits: [],
        topics: {
          tavern: { say: "lise.tavern" },
          room: { say: "lise.room" },
          cellar: { say: "lise.cellar", min: 10 },
          letter: { say: "lise.letter" },
          bandit: { say: "lise.bandit" },
          watch: { say: "lise.watch" },
          self: { say: "lise.self" },
          town: { say: "lise.town" },
          help: { say: "lise.help" },
          stranger: { say: "lise.stranger" },
        },
      },
    },
  },
  smock: thing(0.5, 1, 90, "one", {
    wearable: {
      zone: "torso",
      layer: "clothes",
      covers: ["torso", "legL", "legR"],
      protection: CLOTH,
    },
  }),

  // The watchman, who walks the square and drinks at the Boar.
  watchman: {
    c: {
      ...person,
      actor: {
        strength: 6,
        endurance: 6,
        agility: 6,
        dexterity: 5,
        skills: { longBlades: 5, unarmed: 4 },
      },
      physical: { weight: 85, volume: 85, size: 176, grip: "none" },
      routine: {
        steps: [
          { from: h(6, 30), to: "square" },
          { from: h(12), to: "tanners" },
          { from: h(14), to: "square" },
          { from: h(18, 30), to: "taproom" },
          { from: h(20, 30), to: "square" },
          { from: h(22), to: "tanners" },
          { from: h(23), to: "square" },
          { from: h(2), to: "away" },
        ],
      },
      mind: {
        role: "guard",
        attitude: 0,
        morale: 80,
        traits: ["brave"],
        topics: {
          watch: { say: "watchman.watch" },
          bandit: { say: "watchman.bandit" },
          tavern: { say: "watchman.tavern" },
          cellar: { say: "watchman.cellar" },
          letter: { say: "watchman.letter" },
          self: { say: "watchman.self" },
          town: { say: "watchman.town" },
          help: { say: "watchman.help" },
          stranger: { say: "watchman.stranger" },
        },
      },
    },
  },
  "short-sword": thing(1, 0.8, 70, "one", {
    weapon: { type: "slash", power: 6, skill: "longBlades" },
    value: { n: 10 },
  }),
  mail: thing(9, 6, 80, "one", {
    wearable: {
      zone: "torso",
      layer: "armor",
      covers: ["torso", "armL", "armR"],
      protection: { slash: 4, pierce: 3, blunt: 1.5 },
    },
    value: { n: 20 },
  }),
};

const hands = (owner: string): EntityDef[] => [
  { id: `${owner}-hand-right`, tpl: "hand-right", loc: owner },
  { id: `${owner}-hand-left`, tpl: "hand-left", loc: owner },
];

const MARRECS: Components = { owned: { by: "marrec" } };

export const entities: EntityDef[] = [
  { id: "alley", tpl: "alley", loc: null },
  { id: "tanners", tpl: "tanners", loc: null },
  { id: "yard", tpl: "yard", loc: null },
  { id: "tavern", tpl: "tavern", loc: null },
  { id: "tavern-door", tpl: "tavern-door", loc: "alley" },

  { id: "player", tpl: "player", loc: "alley" },
  { id: "player-hand-right", tpl: "hand-right", loc: "player" },
  { id: "player-hand-left", tpl: "hand-left", loc: "player" },
  { id: "shirt", tpl: "shirt", loc: "player" },
  { id: "trousers", tpl: "trousers", loc: "player" },
  { id: "pocket-left", tpl: "pocket-left", loc: "trousers" },
  { id: "pocket-right", tpl: "pocket-right", loc: "trousers" },
  { id: "purse", tpl: "purse", loc: "pocket-left" },
  { id: "coin", tpl: "coin", loc: "purse" },

  { id: "wall", tpl: "wall", loc: "alley" },
  { id: "sconce", tpl: "sconce", loc: "alley" },
  { id: "torch", tpl: "torch", loc: "alley" },
  { id: "alley-sky", tpl: "sky", loc: "alley" },
  { id: "alley-roofs", tpl: "roofs", loc: "alley" },
  { id: "tanners-sky", tpl: "sky", loc: "tanners" },
  { id: "tanners-roofs", tpl: "roofs", loc: "tanners" },
  { id: "tanners-cobbles", tpl: "cobbles", loc: "tanners" },
  { id: "stalls", tpl: "stalls", loc: "tanners" },
  { id: "yard-sky", tpl: "sky", loc: "yard" },
  { id: "planks", tpl: "planks", loc: "yard" },
  { id: "cobbles", tpl: "cobbles", loc: "alley" },
  { id: "barrel", tpl: "barrel", loc: "alley" },
  { id: "letter", tpl: "letter", loc: "barrel" },
  { id: "apple", tpl: "apple", loc: "alley" },
  { id: "crate", tpl: "crate", loc: "alley" },

  { id: "fountain", tpl: "fountain", loc: "tanners" },
  { id: "dagger", tpl: "dagger", loc: "tanners" },
  { id: "stone", tpl: "stone", loc: "tanners" },

  { id: "brazier", tpl: "brazier", loc: "yard" },
  { id: "mushroom", tpl: "mushroom", loc: "yard" },
  { id: "sword", tpl: "sword", loc: "yard" },

  // Rask arrives a little after the player, out of nowhere.
  { id: "bandit", tpl: "bandit", loc: null },
  { id: "bandit-hand-right", tpl: "hand-right", loc: "bandit" },
  { id: "bandit-hand-left", tpl: "hand-left", loc: "bandit" },
  { id: "cudgel", tpl: "cudgel", loc: "bandit-hand-right" },
  { id: "jerkin", tpl: "jerkin", loc: "bandit" },
  { id: "pouch", tpl: "pouch", loc: "bandit" },
  { id: "bandit-coins", tpl: "coins", loc: "pouch" },
  { id: "tavern-key", tpl: "key", loc: "pouch" },

  { id: "tanner", tpl: "tanner", loc: "tanners" },
  { id: "tanner-hand-right", tpl: "hand-right", loc: "tanner" },
  { id: "tanner-hand-left", tpl: "hand-left", loc: "tanner" },
  { id: "bottle", tpl: "bottle", loc: "tanner-hand-right" },
  { id: "apron", tpl: "apron", loc: "tanner" },

  { id: "square", tpl: "square", loc: null },
  { id: "taproom", tpl: "taproom", loc: null },
  { id: "room", tpl: "room", loc: null },
  { id: "cellar", tpl: "cellar", loc: null },
  { id: "away", tpl: "away", loc: null },
  { id: "front-door", tpl: "front-door", loc: "square" },
  { id: "room-door", tpl: "room-door", loc: "taproom" },
  { id: "trapdoor", tpl: "trapdoor", loc: "tavern" },

  { id: "square-sky", tpl: "sky", loc: "square" },
  { id: "square-roofs", tpl: "roofs", loc: "square" },
  { id: "square-cobbles", tpl: "cobbles", loc: "square" },
  { id: "boar-sign", tpl: "boar-sign", loc: "square" },
  { id: "bench", tpl: "bench", loc: "square" },

  { id: "hearth", tpl: "hearth", loc: "taproom" },
  { id: "counter", tpl: "counter", loc: "taproom" },
  { id: "tables", tpl: "tables", loc: "taproom" },
  { id: "loaf", tpl: "bread", loc: "taproom", c: MARRECS },
  { id: "tankard", tpl: "tankard", loc: "taproom", c: MARRECS },
  { id: "kegs", tpl: "kegs", loc: "tavern", c: MARRECS },
  { id: "ham", tpl: "ham", loc: "tavern", c: MARRECS },
  { id: "bed", tpl: "bed", loc: "room" },
  { id: "window", tpl: "window", loc: "room" },
  { id: "cellar-crates", tpl: "cellar-crates", loc: "cellar" },

  { id: "marrec", tpl: "marrec", loc: "away" },
  ...hands("marrec"),
  { id: "marrec-pouch", tpl: "pouch", loc: "marrec" },
  {
    id: "marrec-coins",
    tpl: "coins",
    loc: "marrec-pouch",
    c: coinHeap(25),
  },
  { id: "room-key", tpl: "room-key", loc: "marrec-pouch" },

  { id: "lise", tpl: "lise", loc: "away" },
  ...hands("lise"),
  { id: "smock", tpl: "smock", loc: "lise" },
  { id: "lise-coins", tpl: "coins", loc: "lise", c: coinHeap(3) },

  { id: "watchman", tpl: "watchman", loc: "square" },
  ...hands("watchman"),
  { id: "short-sword", tpl: "short-sword", loc: "watchman-hand-right" },
  { id: "mail", tpl: "mail", loc: "watchman" },
  { id: "watchman-coins", tpl: "coins", loc: "watchman", c: coinHeap(5) },
];

/** The people crimes are reported to. */
export const watch = ["watchman"];

/** Who works for whom. */
export const staff = { marrec: ["lise"] };

export const schedule = [
  { at: START + 25, type: "arrive", target: "bandit", to: "alley" },
];

export const SCENE = {
  start: START,
  player: "player",
  worldSeed: 0x5eed1e55,
  version: 5,
};

/** The opening lines. */
export const intro = ["intro.1", "intro.2", "intro.3", "intro.4", "intro.5"];

/** What "status" adds about the player in this scene. */
export const status: { key: string; when: (g: Game) => boolean }[] = [
  {
    key: "status.rags",
    when: (g) =>
      within(g, "shirt", g.st.player) || within(g, "trousers", g.st.player),
  },
  { key: "status.stink", when: () => true },
];

/** "Think": what the character might do next in this scene, first match. */
const doorLocked = (g: Game) => !!comp(g, "tavern-door", "door")?.locked;
const hasKey = (g: Game) =>
  !!g.st.ent["tavern-key"] && within(g, "tavern-key", g.st.player);
const been = (g: Game, place: string) => (g.st.visited ?? []).includes(place);
export const hints: { key: string; when: (g: Game) => boolean }[] = [
  {
    key: "hint.torch",
    when: (g) =>
      !!g.st.ent.torch &&
      within(g, "torch", g.st.player) &&
      fuelLeft(g, "torch") <= 0 &&
      (g.st.visited ?? []).includes("yard"),
  },
  { key: "hint.done", when: (g) => !!g.st.flags["story.cellar"] },
  { key: "hint.letter", when: (g) => !g.st.flags["seen.letter"] },
  {
    key: "hint.trapdoor",
    when: (g) => been(g, "tavern") && !!comp(g, "trapdoor", "door")?.locked,
  },
  { key: "hint.curfew", when: (g) => been(g, "taproom") },
  { key: "hint.square", when: (g) => been(g, "square") },
  { key: "hint.key", when: (g) => doorLocked(g) && hasKey(g) },
  {
    key: "hint.robber",
    when: (g) =>
      doorLocked(g) &&
      !!g.st.ent.bandit?.loc &&
      !!g.st.ent["tavern-key"] &&
      within(g, "tavern-key", "bandit"),
  },
  { key: "hint.tanner", when: (g) => !g.st.flags["talked.tanner"] },
  { key: "hint.door", when: (g) => doorLocked(g) },
  { key: "hint.inside", when: () => true },
];
