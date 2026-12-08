import PracticeSubject from "../../../practice/ui/PracticeSubject";
import { COLORING_COURSE } from "./course";
import { coloringModule } from "./module";

/** Stables, cliques et coloration: /revisions/coloring and its lessons. */
export default function Coloring() {
  return <PracticeSubject module={coloringModule} course={COLORING_COURSE} />;
}
