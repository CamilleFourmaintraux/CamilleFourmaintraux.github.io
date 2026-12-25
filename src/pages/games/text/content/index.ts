import type { Content } from "../engine/world";
import { en } from "./en";
import { fr } from "./fr";
import {
  SCENE,
  entities,
  hints,
  intro,
  schedule,
  staff,
  status,
  templates,
  watch,
} from "./scene";

export const content: Content = {
  version: SCENE.version,
  worldSeed: SCENE.worldSeed,
  start: SCENE.start,
  player: SCENE.player,
  templates,
  entities,
  schedule,
  hints,
  intro,
  status,
  staff,
  watch,
  langs: { fr, en },
};
