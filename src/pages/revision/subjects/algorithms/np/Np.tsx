import PracticeSubject from "../../../practice/ui/PracticeSubject";
import { NP_COURSE } from "./course";
import { npModule } from "./module";

/** NP-complétude: /revisions/np and its lessons. */
export default function Np() {
  return <PracticeSubject module={npModule} course={NP_COURSE} />;
}
