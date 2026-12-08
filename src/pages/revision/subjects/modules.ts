import type { AnyModule } from "../core/subject";
import { coloringModule } from "./algorithms/coloring/module";
import { complexityModule } from "./algorithms/complexity/module";
import { flowsModule } from "./algorithms/flows/module";
import { graphsModule } from "./algorithms/graphs/module";
import { matchingModule } from "./algorithms/matching/module";
import { npModule } from "./algorithms/np/module";
import { treesModule } from "./algorithms/trees/module";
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
  complexityModule,
  graphsModule,
  treesModule,
  coloringModule,
  matchingModule,
  flowsModule,
  npModule,
  algebraModule,
  functionsModule,
  calculusModule,
  probabilityModule,
  simulationModule,
];

export const findModule = (id: string) =>
  MODULES.find((module) => module.id === id);
