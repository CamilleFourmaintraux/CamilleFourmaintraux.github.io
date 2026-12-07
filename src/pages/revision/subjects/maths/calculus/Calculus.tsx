import PracticeSubject from "../../../practice/ui/PracticeSubject";
import { CALCULUS_COURSE } from "./course";
import { calculusModule } from "./module";

/** Dérivées, primitives, intégrales et séries: /revisions/calculus and its lessons. */
export default function Calculus() {
  return <PracticeSubject module={calculusModule} course={CALCULUS_COURSE} />;
}
