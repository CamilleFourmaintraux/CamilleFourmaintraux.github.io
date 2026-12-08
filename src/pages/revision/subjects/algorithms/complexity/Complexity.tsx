import PracticeSubject from "../../../practice/ui/PracticeSubject";
import { COMPLEXITY_COURSE } from "./course";
import { complexityModule } from "./module";

/** Complexité algorithmique: /revisions/complexity and its lessons. */
export default function Complexity() {
  return (
    <PracticeSubject module={complexityModule} course={COMPLEXITY_COURSE} />
  );
}
