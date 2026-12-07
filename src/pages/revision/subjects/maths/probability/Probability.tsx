import PracticeSubject from "../../../practice/ui/PracticeSubject";
import { PROBABILITY_COURSE } from "./course";
import { probabilityModule } from "./module";

/** Probabilités: /revisions/probability and its lessons. */
export default function Probability() {
  return (
    <PracticeSubject module={probabilityModule} course={PROBABILITY_COURSE} />
  );
}
