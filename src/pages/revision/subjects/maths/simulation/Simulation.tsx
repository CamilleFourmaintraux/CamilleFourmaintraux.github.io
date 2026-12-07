import PracticeSubject from "../../../practice/ui/PracticeSubject";
import { SIMULATION_COURSE } from "./course";
import { simulationModule } from "./module";

/** Simulation de variables aléatoires: /revisions/simulation and its lessons. */
export default function Simulation() {
  return (
    <PracticeSubject module={simulationModule} course={SIMULATION_COURSE} />
  );
}
