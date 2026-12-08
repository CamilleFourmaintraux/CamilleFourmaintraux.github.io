import PracticeSubject from "../../../practice/ui/PracticeSubject";
import { FLOWS_COURSE } from "./course";
import { flowsModule } from "./module";

/** Flots: /revisions/flows and its lessons. */
export default function Flows() {
  return <PracticeSubject module={flowsModule} course={FLOWS_COURSE} />;
}
