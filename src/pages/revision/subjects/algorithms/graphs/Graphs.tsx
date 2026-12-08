import PracticeSubject from "../../../practice/ui/PracticeSubject";
import { GRAPHS_COURSE } from "./course";
import { graphsModule } from "./module";

/** Graphes, les bases: /revisions/graphs and its lessons. */
export default function Graphs() {
  return <PracticeSubject module={graphsModule} course={GRAPHS_COURSE} />;
}
