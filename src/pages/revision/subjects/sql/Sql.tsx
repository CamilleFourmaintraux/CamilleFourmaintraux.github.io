import PracticeSubject from "../../practice/ui/PracticeSubject";
import { SQL_COURSE } from "./course";
import { sqlModule } from "./module";

/** Databases and SQL: /revisions/sql and its lessons. */
export default function Sql() {
  return <PracticeSubject module={sqlModule} course={SQL_COURSE} />;
}
