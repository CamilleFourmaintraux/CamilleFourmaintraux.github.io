import PracticeSubject from "../../../practice/ui/PracticeSubject";
import { TREES_COURSE } from "./course";
import { treesModule } from "./module";

/** Arbres et arbres couvrants: /revisions/trees and its lessons. */
export default function Trees() {
  return <PracticeSubject module={treesModule} course={TREES_COURSE} />;
}
