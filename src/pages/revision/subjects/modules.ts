import type { AnyModule } from "../core/subject";
import { englishModule } from "./english/module";

/**
 * Subjects with content, as the hub stores and shows them. A new subject
 * adds its module here and its path in catalog.ts.
 */
export const MODULES: AnyModule[] = [englishModule];

export const findModule = (id: string) =>
  MODULES.find((module) => module.id === id);
