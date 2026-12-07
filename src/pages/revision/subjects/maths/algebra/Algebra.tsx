import PracticeSubject from "../../../practice/ui/PracticeSubject";
import { ALGEBRA_COURSE } from "./course";
import { algebraModule } from "./module";

/** Calcul et algèbre: /revisions/algebra and its lessons. */
export default function Algebra() {
  return <PracticeSubject module={algebraModule} course={ALGEBRA_COURSE} />;
}
