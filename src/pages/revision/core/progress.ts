import { recordGoal, setFollowed } from "./hub";
import { getHub, getSubject, setHub, setSubject } from "./storage";
import {
  goalReached,
  withBadges,
  type SubjectModule,
  type SubjectSave,
} from "./subject";

/**
 * Changes a subject and tells the hub: the first XP of a subject makes it
 * followed, and reaching its daily goal counts for its category.
 */
export function updateSubject<D>(
  module: SubjectModule<D>,
  change: (save: SubjectSave<D>) => SubjectSave<D>,
  day: string,
  now = new Date(),
) {
  const previous = getSubject(module);
  const changed = change(previous);
  if (changed === previous) return;
  const next = withBadges(module, { ...changed, updatedAt: now.toISOString() });
  setSubject(module, next);

  const hub = getHub();
  let after = hub;
  if (previous.xp.total === 0 && next.xp.total > 0)
    after = setFollowed(after, module.id, true, day);
  if (goalReached(next, day) && !goalReached(previous, day))
    after = recordGoal(after, module.id, day);
  if (after !== hub) setHub({ ...after, updatedAt: now.toISOString() });
}
