import type { AnyModule } from "../core/subject";
import { englishModule } from "./english/module";
import { sqlModule } from "./sql/module";

/**
 * Subjects with content, as the hub stores and shows them. A new subject
 * adds its module here and its path in catalog.ts.
 */
export const MODULES: AnyModule[] = [englishModule, sqlModule];

export const findModule = (id: string) =>
  MODULES.find((module) => module.id === id);
