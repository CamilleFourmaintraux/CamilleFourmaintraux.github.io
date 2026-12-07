import type { AnyModule } from "../core/subject";
import { englishModule } from "./english/module";
import { algebraModule } from "./maths/algebra/module";
import { calculusModule } from "./maths/calculus/module";
import { functionsModule } from "./maths/functions/module";
import { probabilityModule } from "./maths/probability/module";
import { simulationModule } from "./maths/simulation/module";
import { sqlModule } from "./sql/module";

/**
 * Subjects with content, as the hub stores and shows them. A new subject
 * adds its module here and its path in catalog.ts.
 */
export const MODULES: AnyModule[] = [
  englishModule,
  sqlModule,
  algebraModule,
  functionsModule,
  calculusModule,
  probabilityModule,
  simulationModule,
];

export const findModule = (id: string) =>
  MODULES.find((module) => module.id === id);
