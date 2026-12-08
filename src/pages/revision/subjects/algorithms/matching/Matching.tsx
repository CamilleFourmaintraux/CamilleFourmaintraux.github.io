import PracticeSubject from "../../../practice/ui/PracticeSubject";
import { MATCHING_COURSE } from "./course";
import { matchingModule } from "./module";

/** Couplages: /revisions/matching and its lessons. */
export default function Matching() {
  return <PracticeSubject module={matchingModule} course={MATCHING_COURSE} />;
}
