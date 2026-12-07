import { MODULES } from "../subjects/modules";
import { findSubject } from "../subjects/catalog";
import { newHub } from "./hub";
import {
  getHub,
  hasSubject,
  HUB_KEY,
  readRaw,
  setHub,
  setSubject,
} from "./storage";

let done = false;

/**
 * Moves saves from before the hub (English Training stored everything under
 * "english-training") to their subject key, once. The old key is left in
 * place as a backup. The hub starts with the subject followed, and its
 * category and overall streaks equal to the subject's streak.
 */
export function migrateLegacy() {
  if (done || typeof localStorage === "undefined") return;
  done = true;
  for (const module of MODULES) {
    if (!module.legacy || hasSubject(module.id)) continue;
    const raw = readRaw(module.legacy.storageKey);
    if (raw === undefined) continue;
    let save;
    try {
      save = module.legacy.read(raw);
    } catch {
      continue;
    }
    setSubject(module, save);

    const info = findSubject(module.id);
    if (!info) continue;
    const hub = readRaw(HUB_KEY) === undefined ? newHub() : getHub();
    const goalDays = Object.entries(save.xp.byDay)
      .filter(([, xp]) => xp >= save.settings.dailyGoal)
      .map(([day]) => day);
    const category = hub.categories[info.category];
    const fresh = !category.lastGoalDay && !hub.global.lastGoalDay;
    const log = (tier: typeof category, member: string) => {
      const next = { ...tier.log };
      for (const day of goalDays)
        if (!next[day]?.includes(member))
          next[day] = [...(next[day] ?? []), member];
      return next;
    };
    setHub({
      ...hub,
      followed: hub.followed.includes(module.id)
        ? hub.followed
        : [...hub.followed, module.id],
      categories: {
        ...hub.categories,
        [info.category]: {
          ...category,
          ...(fresh ? save.streak : {}),
          log: log(category, module.id),
        },
      },
      global: {
        ...hub.global,
        ...(fresh ? save.streak : {}),
        log: log(hub.global, info.category),
      },
    });
  }
}
