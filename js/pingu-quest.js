/*! pingu-quest.js - "Pingu is hungry": a fish hunt across a whole site, on top of pingu.js.
 *
 * Usage (after pingu.js):
 *   <script src="/js/pingu-quest.js" data-skip-pages="quest" defer></script>
 *
 * The page the visitor is on is read from <html data-page="...">, which the
 * site sets on every navigation (single-page apps change pages without
 * reloading).
 *
 * The quest does nothing until it is started (PinguQuest.start(), usually
 * from a button on a dedicated page). While it runs and the player controls
 * Pingu:
 * - the first visit of a page hides one of the fish still to find there
 *   (the sea page hides 3 to 5), and a few rusty cans show up on platforms;
 *   a page whose fish was eaten gets no other one, so the player has to
 *   explore the site;
 * - a fish is collected by touching it, a counter shows up above Pingu;
 * - a can makes Pingu drop one fish (it goes back to its page) and goes
 *   away;
 * - clicking a fish or a can with the mouse does the same as touching it;
 * - now and then one, rarely two or three polar bears walk across the
 *   screen (killer whales on the sea page, more often). A bear steals every
 *   fish: the hunt starts over, and the fish hide again anywhere.
 * When every fish is collected, the cans and bears are gone and the quest is
 * "done" (the dedicated page shows the ending). Progress is kept in
 * localStorage.
 *
 * Pingu's interactions with the page (a click by a head bump or a press)
 * play a small sound, quest or not.
 *
 * API: window.PinguQuest = { state(), start(), pause(), toggle(), reset(),
 *   setMuted(muted), bears(count), atlas }. Every change dispatches
 *   "pingu-quest:change" on window.
 *
 * Optional attributes on the script tag:
 *   data-fish-pages   pages that may hide a fish (default: every page)
 *   data-skip-pages   pages with no fish and no can (the quest page...)
 *   data-cans         cans per page (default 2)
 *   data-bear         bear picture (default "/img/pingu/polar-bear.webp")
 *   data-sea-page     the sea page: more fish, more cans, killer whales
 *   data-sea-bear     killer whale picture (default "/img/pingu/orca.webp")
 *   data-sounds       folder of the sounds (default "/sfx/pingu/")
 *   data-reveal       selector of the content hidden until it is scrolled
 *                     into view (opacity 0), which may hold items too
 */
(() => {
  "use strict";
  if (window.PinguQuest) return;

  // 16x16 pixel art, one texture per cell: every fish, then the can (last).
  const ITEMS = {
    src: "data:image/png;base64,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",
    names: [
      "angelfish",
      "bass",
      "goldfish",
      "trout",
      "anchovy",
      "catfish",
      "clownfish",
      "crab",
      "pufferfish",
      "surgeonfish",
      "can",
    ],
  };
  const CELL = 16;
  const SCALE = 2;
  const SIZE = CELL * SCALE; // displayed size of an item, px
  const FISH = ITEMS.names.slice(0, -1);
  const CAN_INDEX = ITEMS.names.length - 1;
  const TOTAL = FISH.length;

  const STORAGE_KEY = "pingu-quest";
  const MUTED_KEY = "pingu-muted";
  const INTERACTIVE =
    "a, button, summary, label, input, select, textarea, [role], [data-pingu-action]";
  const PICK_RADIUS = 30; // px between Pingu's body center and an item center
  const ITEM_GAP = 44; // px: min distance between two items
  const HURT_COOLDOWN = 1.5; // s of invulnerability after a hit
  const KNOCKBACK_X = 380;
  const KNOCKBACK_Y = -480;
  const BUBBLE_TIME = 2.4; // s
  const MIN_LEDGE = 48; // px: narrower platforms get no item
  const MIN_TOP = 60; // px: nothing hides in the very top band of the page
  const SAFE_DISTANCE = 140; // px: no item spawns that close to Pingu
  const SETTLE = 0.7; // s after a page change before items are placed
  const BEAR_DELAY = [25, 60]; // s of play between two bear attacks
  const SEA_DELAY = [10, 24]; // the same at sea: killer whales, 2 to 3x as often
  const SEA_FISH = [3, 5]; // fish hidden at sea
  const SEA_CANS = 6;
  const BEAR_CROSSING = [7, 10]; // s to cross the screen
  const BEAR_HEIGHT = 130; // px
  const BEAR_WOBBLE = 40; // px: the path is not a straight line
  const TWO_BEARS = 0.15; // chance that an attack has two bears
  const THREE_BEARS = 0.04; // chance that it has three
  const VOLUME = 0.5;

  const script = document.currentScript;
  const attr = (name, fallback) => {
    const value = script && script.getAttribute(name);
    return value === null || value === undefined ? fallback : value;
  };
  const words = (name) => attr(name, "").split(/\s+/).filter(Boolean);
  const fishPages = words("data-fish-pages");
  const skipPages = words("data-skip-pages");
  const canCount = parseInt(attr("data-cans", "2"), 10) || 0;
  const bearSrc = attr("data-bear", "/img/pingu/polar-bear.webp");
  const seaPage = attr("data-sea-page", "");
  const orcaSrc = attr("data-sea-bear", "/img/pingu/orca.webp");
  const soundBase = attr("data-sounds", "/sfx/pingu/");
  const revealSelector = attr("data-reveal", "");
  const reducedMotion = !!(
    window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  // What Pingu says, in the page language.
  const TEXT = {
    en: {
      count: (n) => n + "/" + TOTAL + " fish",
      done: "All the fish! Let's bring them home!",
      dropped: (n) => "Ouch! I dropped a fish (" + n + "/" + TOTAL + ")",
      ouch: "Ouch!",
      bear: "A bear!",
      bears: "Bears!",
      stolen: "Oh no! The bear stole all my fish!",
      orca: "A killer whale!",
      orcas: "Killer whales!",
      orcaStole: "Oh no! The killer whale stole all my fish!",
    },
    fr: {
      count: (n) => n + "/" + TOTAL + " poissons",
      done: "Tous les poissons ! Rentrons à la maison !",
      dropped: (n) => "Aïe ! J'ai perdu un poisson (" + n + "/" + TOTAL + ")",
      ouch: "Aïe !",
      bear: "Un ours !",
      bears: "Des ours !",
      stolen: "Oh non ! L'ours a volé tous mes poissons !",
      orca: "Une orque !",
      orcas: "Des orques !",
      orcaStole: "Oh non ! L'orque a volé tous mes poissons !",
    },
  };
  const text = () =>
    /^fr/i.test(document.documentElement.lang) ? TEXT.fr : TEXT.en;

  const CSS = `
.pq-layer { position: absolute; left: 0; top: 0; width: 0; height: 0; z-index: 2147483646; pointer-events: none; }
.pq-layer[hidden] { display: none; }
.pq-item {
  position: absolute; left: 0; top: 0; width: ${SIZE}px; height: ${SIZE}px;
  pointer-events: auto; cursor: pointer; touch-action: none;
  background: url(${ITEMS.src}) 0 0 / ${SIZE * ITEMS.names.length}px ${SIZE}px no-repeat;
  image-rendering: pixelated;
  filter: drop-shadow(0 0 3px rgba(255, 255, 255, 0.6));
}
.pq-fish { animation: pq-bob 1.6s ease-in-out infinite; }
.pq-can { filter: drop-shadow(0 0 3px rgba(255, 70, 70, 0.75)); }
@keyframes pq-bob { 50% { translate: 0 -5px; } }
.pq-bubble {
  position: absolute; left: 0; top: 0; padding: 4px 10px; white-space: nowrap;
  font: 700 13px/1.3 system-ui, sans-serif; color: #0b0e14; background: #f8fafc;
  border: 2px solid #0b0e14; border-radius: 8px; box-shadow: 0 3px 0 rgba(0, 0, 0, 0.35);
}
.pq-bubble[hidden] { display: none; }
.pq-bubble.pq-bad { background: #fecaca; }
.pq-bear {
  position: fixed; left: 0; top: 0; height: ${BEAR_HEIGHT}px; width: auto;
  z-index: 2147483645; pointer-events: none; transform-origin: 50% 100%;
}
@media (prefers-reduced-motion: reduce) { .pq-fish { animation: none; } }
`;

  // --- Saved state ------------------------------------------------------------------

  // status: "idle" (never started or reset), "running", "paused", "done".
  let status = "idle";
  const collected = new Set();
  // Where each fish hides once a page has been visited: { fish: page }.
  // A page keeps its fish after it is eaten, so it never hides another one.
  let hidden = {};
  let seaFish = 0; // fish the sea page hides this time (picked on first visit)
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (["running", "paused", "done"].includes(saved.status))
      status = saved.status;
    if (Array.isArray(saved.collected)) {
      for (const name of saved.collected)
        if (FISH.includes(name)) collected.add(name);
    }
    if (saved.hidden && typeof saved.hidden === "object") {
      for (const name of FISH)
        if (typeof saved.hidden[name] === "string")
          hidden[name] = saved.hidden[name];
    }
    seaFish = saved.seaFish | 0;
  } catch {
    // Storage disabled or corrupted: a fresh quest.
  }

  function save() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ status, collected: [...collected], hidden, seaFish }),
      );
    } catch {
      // Storage disabled: progress lasts for this visit.
    }
    window.dispatchEvent(new CustomEvent("pingu-quest:change"));
  }

  // --- Sounds ---------------------------------------------------------------------------

  const audio = {};
  let muted = false;
  try {
    muted = localStorage.getItem(MUTED_KEY) === "1";
  } catch {
    // Storage disabled: sounds on.
  }

  // Audio files are only downloaded the first time they play.
  function play(name) {
    if (muted) return;
    let a = audio[name];
    if (!a) {
      a = audio[name] = new Audio(soundBase + name + ".mp3");
      a.volume = VOLUME;
    }
    a.currentTime = 0;
    a.play().catch(() => {}); // refused before any interaction with the page
  }

  // --- Items --------------------------------------------------------------------------------

  const items = []; // { kind: "fish" | "can", name, el, anchor, frac, x, y }
  let layer = null,
    bubble = null,
    bubbleUntil = 0,
    lastHurt = -1e9,
    candidates = [],
    page = "",
    placeAt = 0, // time to (re)place the items of the page, 0 = nothing to do
    nextAnchorCheck = 0;

  const playing = () =>
    status === "running" && window.Pingu && window.Pingu.controlled;

  // Platforms that can hold an item: wide enough, not at the very top, not
  // fixed, not moving forever (an item would float while its platform moves)
  // and not inside a link or a button (jumping there would click it).
  function findCandidates() {
    const spots = window.Pingu.platforms().concat(hiddenSpots());
    return spots.filter((p) => {
      if (p.fixed || p.right - p.left < MIN_LEDGE || p.top < MIN_TOP)
        return false;
      if (p.el.closest(INTERACTIVE)) return false;
      for (let e = p.el; e && e !== document.body; e = e.parentElement) {
        if (e.getAnimations().some(loops)) return false;
      }
      return true;
    });
  }

  const loops = (a) =>
    a.playState === "running" &&
    a.effect &&
    a.effect.getTiming().iterations === Infinity;

  // Content revealed on scroll is not a platform yet (Pingu ignores what has
  // opacity 0), but it will be once the visitor gets there: it can hide an
  // item too. Without this, items would pile up in the first screen.
  function hiddenSpots() {
    if (!revealSelector) return [];
    const spots = [];
    for (const root of document.querySelectorAll(revealSelector)) {
      for (const el of [root, ...root.querySelectorAll("*")]) {
        if (el.closest('[data-pingu="ignore"]') || !looksSolid(el)) continue;
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        spots.push({
          el,
          left: r.left + window.scrollX,
          right: r.right + window.scrollX,
          top: r.top + window.scrollY,
          fixed: false,
        });
      }
    }
    return spots;
  }

  // Roughly what Pingu stands on: text, media, or a visible box.
  function looksSolid(el) {
    if (/^(IMG|CANVAS|VIDEO|SVG|HR)$/i.test(el.tagName)) return true;
    for (const node of el.childNodes) {
      if (node.nodeType === 3 && node.data.trim()) return true;
    }
    const cs = getComputedStyle(el);
    return (
      cs.backgroundColor !== "rgba(0, 0, 0, 0)" ||
      (parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== "none")
    );
  }

  function shuffle(list) {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }

  function anchorPosition(item) {
    if (!item.anchor || !item.anchor.isConnected) return false;
    const r = item.anchor.getBoundingClientRect();
    if (r.width === 0) return false;
    item.x = r.left + window.scrollX + SIZE / 2 + (r.width - SIZE) * item.frac;
    item.y = r.top + window.scrollY - SIZE / 2 - 2;
    item.el.style.transform =
      "translate(" +
      Math.round(item.x - SIZE / 2) +
      "px," +
      Math.round(item.y - SIZE / 2) +
      "px)";
    return true;
  }

  function crowded(item) {
    for (const other of items) {
      if (
        other !== item &&
        other.anchor &&
        Math.hypot(other.x - item.x, other.y - item.y) < ITEM_GAP
      )
        return true;
    }
    return false;
  }

  // Put an item on a platform, away from the others and from Pingu (he would
  // eat a fish, or hurt himself on a can, as soon as it shows up).
  function place(item, used) {
    const p = window.Pingu.position();
    const pool = shuffle(candidates.slice());
    pool.sort((a, b) => (used.has(a.el) ? 1 : 0) - (used.has(b.el) ? 1 : 0));
    for (const c of pool) {
      item.anchor = c.el;
      for (let attempt = 0; attempt < 6; attempt++) {
        item.frac = Math.random();
        if (!anchorPosition(item)) break;
        if (Math.hypot(item.x - p.x, item.y - p.y) < SAFE_DISTANCE) continue;
        if (crowded(item)) continue;
        used.add(c.el);
        return true;
      }
    }
    item.anchor = null;
    return false;
  }

  function spawn(kind, name, used) {
    const el = document.createElement("div");
    el.className = "pq-item " + (kind === "can" ? "pq-can" : "pq-fish");
    el.style.backgroundPosition =
      -(kind === "can" ? CAN_INDEX : ITEMS.names.indexOf(name)) * SIZE + "px 0";
    el.style.animationDelay = -Math.random() * 1.6 + "s";
    layer.appendChild(el);
    const item = { kind, name, el, anchor: null, frac: 0, x: 0, y: 0 };
    items.push(item);
    // A click does what Pingu's touch does (handy, if a bit of a cheat).
    el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      touch(item);
    });
    el.addEventListener("click", (e) => e.stopPropagation());
    if (place(item, used)) return true;
    items.pop();
    el.remove();
    return false;
  }

  function clearItems() {
    for (const item of items) item.el.remove();
    items.length = 0;
  }

  const itemsAllowed = (name) => !!name && !skipPages.includes(name);
  const fishAllowed = (name) =>
    itemsAllowed(name) && (!fishPages.length || fishPages.includes(name));

  // The fish this page hides (a first visit hides new ones), and the cans.
  function fillPage() {
    clearItems();
    if (status !== "running" || !itemsAllowed(page)) return;
    candidates = findCandidates();
    const used = new Set();
    const mine = FISH.filter((name) => hidden[name] === page);
    if (fishAllowed(page)) {
      // The sea keeps its share of the fish, whenever the player gets there.
      if (fishAllowed(seaPage) && !seaFish)
        seaFish =
          SEA_FISH[0] +
          Math.floor(Math.random() * (SEA_FISH[1] - SEA_FISH[0] + 1));
      const onLand = FISH.filter(
        (name) => hidden[name] && hidden[name] !== seaPage,
      ).length;
      const room =
        page === seaPage
          ? seaFish
          : Math.min(
              1,
              TOTAL -
                (fishAllowed(seaPage) ? seaFish : 0) -
                onLand +
                mine.length,
            );
      const free = shuffle(
        FISH.filter((name) => !hidden[name] && !collected.has(name)),
      );
      while (mine.length < room && free.length) {
        const name = free.pop();
        hidden[name] = page;
        mine.push(name);
      }
    }
    for (const name of mine) {
      // No room for it here after all: it may hide on another page.
      if (!collected.has(name) && !spawn("fish", name, used))
        delete hidden[name];
    }
    save();
    const cans = page === seaPage ? SEA_CANS : canCount;
    for (let i = 0; i < cans; i++) spawn("can", "can", used);
  }

  function schedulePlacement() {
    clearItems();
    placeAt = performance.now() / 1000 + SETTLE;
  }

  // --- Feedback -----------------------------------------------------------------------------

  function say(message, bad, time) {
    bubble.textContent = message;
    bubble.className = "pq-bubble" + (bad ? " pq-bad" : "");
    bubble.hidden = false;
    bubbleUntil = performance.now() / 1000 + (time || BUBBLE_TIME);
  }

  function moveBubble(p) {
    const w = bubble.offsetWidth;
    const bx = Math.max(
      4,
      Math.min(document.documentElement.clientWidth - w - 4, p.x - w / 2),
    );
    bubble.style.transform =
      "translate(" +
      Math.round(bx) +
      "px," +
      Math.round(p.y - p.height - 44) +
      "px)";
  }

  function pop(el) {
    el.style.pointerEvents = "none";
    if (reducedMotion || !el.animate) return el.remove();
    el.animate(
      [
        { transform: el.style.transform + " scale(1)", opacity: 1 },
        { transform: el.style.transform + " scale(1.8)", opacity: 0 },
      ],
      { duration: 250, easing: "ease-out" },
    ).onfinish = () => el.remove();
  }

  // --- Game rules ---------------------------------------------------------------------------

  function collect(item) {
    items.splice(items.indexOf(item), 1);
    pop(item.el);
    collected.add(item.name);
    play("fish");
    if (collected.size >= TOTAL) {
      status = "done";
      clearItems(); // the cans go away too
      // No more attacks. A bear already on screen finishes its crossing,
      // harmless; the ones still waiting to come in stay away.
      const now = performance.now() / 1000;
      for (let i = bears.length - 1; i >= 0; i--) {
        if (bears[i].start > now) {
          bears[i].el.remove();
          bears.splice(i, 1);
        }
      }
      say(text().done, false, 4);
    } else {
      say(text().count(collected.size));
    }
    save();
  }

  // An item clicked with the mouse.
  function touch(item) {
    if (!items.includes(item) || status !== "running") return;
    if (item.kind === "fish") collect(item);
    else hitCan(item, window.Pingu.position(), performance.now() / 1000);
  }

  function knock(dir, now, jump) {
    lastHurt = now;
    play("can");
    window.Pingu.impulse(dir * KNOCKBACK_X, jump);
  }

  // A can: Pingu is knocked back, the can goes away and one fish goes back
  // to its page (right away if it is this one).
  function hitCan(can, p, now) {
    knock(p.x >= can.x ? 1 : -1, now, KNOCKBACK_Y);
    items.splice(items.indexOf(can), 1);
    pop(can.el);
    if (collected.size === 0) return say(text().ouch, true);
    const lost = [...collected][Math.floor(Math.random() * collected.size)];
    collected.delete(lost);
    if (hidden[lost] === page) {
      candidates = findCandidates();
      spawn("fish", lost, new Set(items.map((i) => i.anchor)));
    }
    say(text().dropped(collected.size), true);
    save();
  }

  // A bear: every fish is stolen, the hunt starts over.
  function hitBear(bear, now) {
    knock(-bear.dir, now, -720); // thrown over the bear's back
    if (collected.size === 0) return say(text().ouch, true);
    collected.clear();
    hidden = {}; // the fish hide again, anywhere
    seaFish = 0;
    say(bear.orca ? text().orcaStole : text().stolen, true, 3.5);
    save();
    fillPage(); // this page hides a fish again
  }

  // --- Polar bears ------------------------------------------------------------------------------

  const bears = []; // { el, dir, y0, y1, phase, start, duration, width }
  let nextAttack = 0;

  function scheduleAttack(now) {
    const delay = page === seaPage ? SEA_DELAY : BEAR_DELAY;
    nextAttack = now + delay[0] + Math.random() * (delay[1] - delay[0]);
  }

  function endBears() {
    for (const bear of bears) bear.el.remove();
    bears.length = 0;
  }

  // One, two or three bears, each in its own horizontal band of the screen
  // so that their paths do not overlap.
  function attack(now, forced) {
    const orca = !!seaPage && page === seaPage;
    const r = Math.random();
    const count =
      forced || (r < THREE_BEARS ? 3 : r < THREE_BEARS + TWO_BEARS ? 2 : 1);
    const vh = window.innerHeight;
    const band = Math.max(0, vh - BEAR_HEIGHT) / count;
    const lanes = shuffle([...Array(count).keys()]);
    for (let i = 0; i < count; i++) {
      const el = document.createElement("img");
      el.src = orca ? orcaSrc : bearSrc;
      el.alt = "";
      el.className = "pq-bear";
      // Inline: site rules such as img { height: auto } must not resize it.
      el.style.height = BEAR_HEIGHT + "px";
      el.style.width = "auto";
      el.style.maxWidth = "none";
      el.setAttribute("data-pingu", "ignore");
      el.setAttribute("aria-hidden", "true");
      document.body.appendChild(el);
      // Room left in the lane once the bear and its wave fit inside.
      const top = lanes[i] * band + BEAR_WOBBLE;
      const room = Math.max(0, band - BEAR_HEIGHT - 2 * BEAR_WOBBLE);
      bears.push({
        el,
        orca,
        dir: Math.random() < 0.5 ? 1 : -1,
        y0: top + Math.random() * room,
        y1: top + Math.random() * room,
        phase: Math.random() * Math.PI * 2,
        start: now + i * 0.8,
        duration:
          BEAR_CROSSING[0] +
          Math.random() * (BEAR_CROSSING[1] - BEAR_CROSSING[0]),
        width: BEAR_HEIGHT,
      });
    }
    play("bear-roar");
    const t = text();
    say(
      orca ? (count > 1 ? t.orcas : t.orca) : count > 1 ? t.bears : t.bear,
      true,
    );
  }

  function moveBears(now, p) {
    const vw = document.documentElement.clientWidth;
    const px = p.x - window.scrollX,
      feet = p.y - window.scrollY;
    for (let i = bears.length - 1; i >= 0; i--) {
      const bear = bears[i];
      const t = (now - bear.start) / bear.duration;
      if (t < 0) {
        bear.el.style.visibility = "hidden";
        continue;
      }
      if (t >= 1) {
        bear.el.remove();
        bears.splice(i, 1);
        continue;
      }
      bear.el.style.visibility = "";
      if (bear.el.offsetWidth) bear.width = bear.el.offsetWidth;
      const from = bear.dir === 1 ? -bear.width : vw;
      const to = bear.dir === 1 ? vw : -bear.width;
      const bx = from + (to - from) * t;
      // Not a straight line: a slow wave around the line between y0 and y1.
      const by =
        bear.y0 +
        (bear.y1 - bear.y0) * t +
        Math.sin(t * Math.PI * 3 + bear.phase) * BEAR_WOBBLE;
      // Walking: a slight left-right tilt, and a small bounce on each step.
      const step = reducedMotion ? 0 : Math.sin(now * 7 + bear.phase);
      bear.el.style.transform =
        "translate(" +
        Math.round(bx) +
        "px," +
        Math.round(by - Math.abs(step) * 4) +
        "px) rotate(" +
        (step * 4).toFixed(2) +
        "deg)" +
        (bear.dir === 1 ? " scaleX(-1)" : "");

      if (
        status === "running" &&
        !p.dragging &&
        now - lastHurt > HURT_COOLDOWN &&
        px > bx + bear.width * 0.15 &&
        px < bx + bear.width * 0.85 &&
        feet > by + BEAR_HEIGHT * 0.2 &&
        feet - p.height < by + BEAR_HEIGHT
      ) {
        hitBear(bear, now);
      }
    }
  }

  // --- Main loop -----------------------------------------------------------------------------

  let shown = false;

  function tick() {
    requestAnimationFrame(tick);
    const now = performance.now() / 1000;
    const on = playing();
    if (on !== shown) {
      shown = on;
      layer.hidden = !on;
      if (on) {
        if (!items.length) placeAt = now; // first time, or back from a pause
        if (!nextAttack) scheduleAttack(now);
      } else {
        if (status !== "done") endBears();
        nextAttack = 0;
      }
    }
    if (!on) {
      // The last bears of a finished quest walk to the end of the screen.
      if (bears.length && status === "done")
        moveBears(now, window.Pingu.position());
      return;
    }

    if (placeAt && now >= placeAt) {
      placeAt = 0;
      fillPage();
      nextAnchorCheck = now + 1;
    }
    // Pages re-render: put back the items whose platform went away.
    if (now >= nextAnchorCheck) {
      nextAnchorCheck = now + 1;
      if (items.some((item) => !anchorPosition(item))) fillPage();
    }

    const p = window.Pingu.position();
    const cx = p.x,
      cy = p.y - p.height / 2;
    if (!p.dragging) {
      for (let i = items.length - 1; i >= 0; i--) {
        const item = items[i];
        if (
          Math.abs(item.x - cx) > PICK_RADIUS ||
          Math.abs(item.y - cy) > PICK_RADIUS
        )
          continue;
        if (item.kind === "fish") collect(item);
        else if (now - lastHurt > HURT_COOLDOWN) hitCan(item, p, now);
        else continue;
        if (status !== "running") return;
      }
    }

    if (status === "running" && !bears.length && now >= nextAttack) {
      attack(now);
      scheduleAttack(now);
    }
    if (bears.length) moveBears(now, p);

    if (!bubble.hidden) {
      if (now > bubbleUntil) bubble.hidden = true;
      else moveBubble(p);
    }
  }

  // Bubbles outlive the quest (the "done" message is said as it ends).
  function tickBubble() {
    requestAnimationFrame(tickBubble);
    if (shown || bubble.hidden) return;
    if (performance.now() / 1000 > bubbleUntil) bubble.hidden = true;
    else moveBubble(window.Pingu.position());
  }

  // --- API ---------------------------------------------------------------------------------------

  const api = {
    /** { status, collected, total, muted, fish: [{ name, found }] } */
    state() {
      return {
        status,
        collected: collected.size,
        total: TOTAL,
        muted,
        fish: FISH.map((name) => ({ name, found: collected.has(name) })),
      };
    },
    /** Pixel art of the items: { src, names, cell }, one 16x16 cell per name. */
    atlas: { src: ITEMS.src, names: ITEMS.names, cell: CELL },
    start() {
      if (status === "done") return api;
      status = "running";
      if (window.Pingu) window.Pingu.setControl(true);
      save();
      return api;
    },
    pause() {
      if (status !== "running") return api;
      status = "paused";
      clearItems();
      endBears();
      save();
      return api;
    },
    toggle() {
      return status === "running" ? api.pause() : api.start();
    },
    /** Forget every fish: the quest can start over from zero. */
    reset() {
      status = "idle";
      collected.clear();
      hidden = {};
      seaFish = 0;
      clearItems();
      endBears();
      save();
      return api;
    },
    /** Send 1 to 3 bears right now (testing), only while the quest is played. */
    bears(count) {
      if (playing() && !bears.length)
        attack(performance.now() / 1000, Math.min(3, Math.max(1, count | 0)));
      return api;
    },
    /** Mute or unmute every sound (remembered). */
    setMuted(on) {
      muted = !!on;
      try {
        localStorage.setItem(MUTED_KEY, muted ? "1" : "0");
      } catch {
        // Storage disabled: the choice lasts for this visit.
      }
      window.dispatchEvent(new CustomEvent("pingu-quest:change"));
      return api;
    },
  };
  window.PinguQuest = api;

  // --- Start -------------------------------------------------------------------------------------

  function init() {
    const style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);

    layer = document.createElement("div");
    layer.className = "pq-layer";
    layer.setAttribute("data-pingu", "ignore"); // items are not platforms
    layer.setAttribute("aria-hidden", "true");
    layer.hidden = true;
    bubble = document.createElement("div");
    bubble.className = "pq-bubble";
    bubble.hidden = true;
    document.documentElement.appendChild(layer);
    // The bubble lives outside the item layer: it can talk while items are hidden.
    const talk = document.createElement("div");
    talk.className = "pq-layer";
    talk.setAttribute("data-pingu", "ignore");
    talk.setAttribute("aria-hidden", "true");
    talk.appendChild(bubble);
    document.documentElement.appendChild(talk);

    // Follow the pages of the site.
    const readPage = () => {
      const next = document.documentElement.dataset.page || "";
      if (next === page) return;
      page = next;
      schedulePlacement();
      // Killer whales do not wait for the next bear.
      const now = performance.now() / 1000;
      if (nextAttack && page === seaPage && nextAttack - now > SEA_DELAY[1])
        scheduleAttack(now);
    };
    new MutationObserver(readPage).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-page"],
    });
    readPage();

    let resizeTimer = 0;
    window.addEventListener(
      "resize",
      () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(schedulePlacement, 150);
      },
      { passive: true },
    );
    // Pingu clicked something on the page (the event bubbles up from it).
    const interact = (e) => e.defaultPrevented || play("interact");
    window.addEventListener("pingu:bump", interact);
    window.addEventListener("pingu:press", interact);

    requestAnimationFrame(tick);
    requestAnimationFrame(tickBubble);
    window.dispatchEvent(new CustomEvent("pingu-quest:change"));
  }

  // Wait for Pingu (pingu.js spawns him once the page has loaded).
  const wait = setInterval(() => {
    const pingu = window.Pingu;
    if (pingu && pingu.platforms && pingu.position().width > 0) {
      clearInterval(wait);
      init();
    }
  }, 200);
})();
