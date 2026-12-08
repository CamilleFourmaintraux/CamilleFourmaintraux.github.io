import {
  faBrain,
  faCalculator,
  faChartColumn,
  faChartLine,
  faCodeBranch,
  faDatabase,
  faDiagramProject,
  faDice,
  faDisplay,
  faFaucetDrip,
  faFlask,
  faGear,
  faHandshake,
  faInfinity,
  faLanguage,
  faNetworkWired,
  faPalette,
  faPuzzlePiece,
  faShuffle,
  faStopwatch,
  faSquareRootVariable,
  faTerminal,
  faTree,
  type IconDefinition,
} from "@fortawesome/free-solid-svg-icons";
import { faAngular } from "@fortawesome/free-brands-svg-icons";

/**
 * Every subject of the hub, sorted by category and group. A subject is the
 * unit that has a streak, a save and a progress bar. Names live in the
 * locales under revision.subjects.<id>, revision.categories.<id> and
 * revision.groups.<id>.
 *
 * Ids are stored in saves: never change one once published.
 */
export const CATEGORIES = ["languages", "computing", "maths"] as const;
export type CategoryId = (typeof CATEGORIES)[number];

export type SubjectInfo = {
  id: string;
  category: CategoryId;
  group?: string;
  icon: IconDefinition;
  /** Main address of the subject, when it has content. */
  path?: string;
};

export const SUBJECTS: SubjectInfo[] = [
  {
    id: "english",
    category: "languages",
    icon: faLanguage,
    path: "/revisions/english",
  },
  { id: "spanish", category: "languages", icon: faLanguage },
  { id: "portuguese", category: "languages", icon: faLanguage },
  { id: "italian", category: "languages", icon: faLanguage },
  { id: "german", category: "languages", icon: faLanguage },
  { id: "esperanto", category: "languages", icon: faLanguage },

  {
    id: "network",
    category: "computing",
    group: "systems",
    icon: faNetworkWired,
  },
  {
    id: "concurrency",
    category: "computing",
    group: "systems",
    icon: faShuffle,
  },
  {
    id: "functional",
    category: "computing",
    group: "programming",
    icon: faCodeBranch,
  },
  {
    id: "compilers",
    category: "computing",
    group: "programming",
    icon: faTerminal,
  },
  { id: "hci", category: "computing", group: "web", icon: faDisplay },
  { id: "angular", category: "computing", group: "web", icon: faAngular },
  {
    id: "sql",
    category: "computing",
    group: "data",
    icon: faDatabase,
    path: "/revisions/sql",
  },
  {
    id: "complexity",
    category: "computing",
    group: "algorithms",
    icon: faStopwatch,
    path: "/revisions/complexity",
  },
  // Graph theory, split in small subjects. NP-completeness comes last.
  {
    id: "graphs",
    category: "computing",
    group: "algorithms",
    icon: faDiagramProject,
    path: "/revisions/graphs",
  },
  {
    id: "trees",
    category: "computing",
    group: "algorithms",
    icon: faTree,
    path: "/revisions/trees",
  },
  {
    id: "coloring",
    category: "computing",
    group: "algorithms",
    icon: faPalette,
    path: "/revisions/coloring",
  },
  {
    id: "matching",
    category: "computing",
    group: "algorithms",
    icon: faHandshake,
    path: "/revisions/matching",
  },
  {
    id: "flows",
    category: "computing",
    group: "algorithms",
    icon: faFaucetDrip,
    path: "/revisions/flows",
  },
  {
    id: "np",
    category: "computing",
    group: "algorithms",
    icon: faPuzzlePiece,
    path: "/revisions/np",
  },

  {
    id: "algebra",
    category: "maths",
    group: "foundations",
    icon: faCalculator,
    path: "/revisions/algebra",
  },
  {
    id: "functions",
    category: "maths",
    group: "foundations",
    icon: faChartLine,
    path: "/revisions/functions",
  },
  {
    id: "calculus",
    category: "maths",
    group: "foundations",
    icon: faInfinity,
    path: "/revisions/calculus",
  },
  {
    id: "probability",
    category: "maths",
    group: "chance",
    icon: faDice,
    path: "/revisions/probability",
  },
  {
    id: "simulation",
    category: "maths",
    group: "chance",
    icon: faFlask,
    path: "/revisions/simulation",
  },
  {
    id: "statistics",
    category: "maths",
    group: "chance",
    icon: faChartColumn,
  },
];

export const CATEGORY_ICONS: Record<CategoryId, IconDefinition> = {
  languages: faLanguage,
  computing: faGear,
  maths: faSquareRootVariable,
};

export const HUB_ICON = faBrain;

export const findSubject = (id: string) =>
  SUBJECTS.find((subject) => subject.id === id);

export const subjectsOf = (category: CategoryId) =>
  SUBJECTS.filter((subject) => subject.category === category);

export const isAvailable = (subject: SubjectInfo) => Boolean(subject.path);
