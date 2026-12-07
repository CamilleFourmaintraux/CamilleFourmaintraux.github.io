import PracticeSubject from "../../../practice/ui/PracticeSubject";
import { FUNCTIONS_COURSE } from "./course";
import { functionsModule } from "./module";

/** Fonctions, exp et ln: /revisions/functions and its lessons. */
export default function Functions() {
  return <PracticeSubject module={functionsModule} course={FUNCTIONS_COURSE} />;
}
