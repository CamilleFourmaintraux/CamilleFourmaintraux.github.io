import { lazy, type ComponentType, type LazyExoticComponent } from "react";
import { Route, Routes } from "react-router-dom";
import { LEGACY_HOME, LEGACY_SUFFIX } from "./lib/paths";
import Layout from "./ui/Layout";
import PageTag from "./ui/PageTag";

type Page = LazyExoticComponent<ComponentType>;

type PageRoute = {
  /** Every address of the page. The first one is the main address. */
  paths: string[];
  /** Current design. */
  page: Page;
  /** Previous design, served on the same addresses followed by "-old". */
  legacy: Page;
};

// Each page is a separate chunk, downloaded when it is first visited.
const ROUTES: PageRoute[] = [
  {
    paths: [
      "",
      "index",
      "home",
      "welcome",
      "reception",
      "bienvenue",
      "accueil",
    ],
    page: lazy(() => import("./pages/Home")),
    legacy: lazy(() => import("./legacy/pages/Introduction")),
  },
  {
    paths: ["cursus", "cursus/stage", "parcours", "courses", "curriculum"],
    page: lazy(() => import("./pages/cursus/Cursus")),
    legacy: lazy(() => import("./legacy/pages/cursus/Curriculum")),
  },
  {
    paths: ["portfolio", "saes", "projets", "projects"],
    page: lazy(() => import("./pages/projects/Work")),
    legacy: lazy(() => import("./legacy/pages/portfolio/work/Work")),
  },
  {
    paths: ["passions", "loisirs", "hobbies"],
    page: lazy(() => import("./pages/projects/Passions")),
    legacy: lazy(() => import("./legacy/pages/portfolio/passion/Passions")),
  },
  {
    paths: ["contact", "mail", "email"],
    page: lazy(() => import("./pages/Contact")),
    legacy: lazy(() => import("./legacy/pages/contact/Contact")),
  },
  {
    paths: ["documents", "files", "fichiers"],
    page: lazy(() => import("./pages/Documents")),
    legacy: lazy(() => import("./legacy/pages/Documents")),
  },
  {
    paths: ["chatbot"],
    page: lazy(() => import("./pages/chatbot/Chatbot")),
    legacy: lazy(() => import("./legacy/pages/Chatbot")),
  },
  {
    paths: ["steam"],
    page: lazy(() => import("./pages/steam/Steam")),
    legacy: lazy(() => import("./legacy/pages/steam/SteamPage")),
  },
  {
    paths: ["privacy", "confidentialite"],
    page: lazy(() => import("./pages/Privacy")),
    legacy: lazy(() => import("./legacy/pages/Privacy")),
  },
  {
    paths: ["matrix"],
    page: lazy(() => import("./pages/games/Matrix")),
    legacy: lazy(() => import("./legacy/pages/games/matrix/DemoMatrix")),
  },
  {
    paths: ["pong", "pingpong"],
    page: lazy(() => import("./pages/games/Pong")),
    legacy: lazy(() => import("./legacy/pages/games/pong/DemoPong")),
  },
  {
    paths: ["python"],
    page: lazy(() => import("./pages/games/Python")),
    legacy: lazy(() => import("./legacy/pages/games/prog/Python")),
  },
  {
    paths: ["pacman"],
    page: lazy(() => import("./pages/games/PacMan")),
    legacy: lazy(() => import("./legacy/pages/games/pacman/PacMan")),
  },
  {
    paths: ["minecraft"],
    page: lazy(() => import("./pages/games/Minicraft")),
    legacy: lazy(() => import("./legacy/pages/games/minecraft/minicraft")),
  },
  {
    paths: ["test"],
    page: lazy(() => import("./pages/Test")),
    legacy: lazy(() => import("./legacy/pages/Test")),
  },
];

// Hidden page: full screen, without the site layout or an "-old" twin.
const Miku = lazy(() => import("./pages/miku/Miku"));
// Pages added with the current design: they have no "-old" version.
const NEW_PAGES: { paths: string[]; page: Page }[] = [
  {
    paths: ["cv-generator", "generateur-cv", "cv"],
    page: lazy(() => import("./pages/cv/CvGenerator")),
  },
  {
    paths: ["qr-code-generator", "generateur-qr-code", "qr-code", "qr"],
    page: lazy(() => import("./pages/qr/QrGenerator")),
  },
  {
    paths: ["background-remover", "retirer-le-fond", "detourage"],
    page: lazy(() => import("./pages/bg/BackgroundRemover")),
  },
  {
    paths: ["text-adventure", "aventure-textuelle", "jeu-textuel"],
    page: lazy(() => import("./pages/games/TextAdventure")),
  },
  {
    paths: ["pingu", "pingouin"],
    page: lazy(() => import("./pages/games/PinguPlayground")),
  },
  {
    paths: ["pingu-quest", "quete-pingu"],
    page: lazy(() => import("./pages/games/PinguQuest")),
  },
  {
    paths: ["ocean", "sea", "mer"],
    page: lazy(() => import("./pages/games/Ocean")),
  },
  {
    // Study hub: /revisions, /revisions/settings, /revisions/saves...
    paths: ["revisions", "revisions/*", "revision", "hub", "study-hub"],
    page: lazy(() => import("./pages/revision/Revision")),
  },
  {
    // English Training has its own addresses (part/3, rush, save...).
    paths: ["revisions/english", "revisions/english/*"],
    page: lazy(() => import("./pages/revision/subjects/english/English")),
  },
  {
    // Databases and SQL: lessons, mistakes, flashcards and save.
    paths: ["revisions/sql", "revisions/sql/*"],
    page: lazy(() => import("./pages/revision/subjects/sql/Sql")),
  },
  {
    // Algorithmic complexity, the reminders before graph theory.
    paths: ["revisions/complexity", "revisions/complexity/*"],
    page: lazy(
      () =>
        import("./pages/revision/subjects/algorithms/complexity/Complexity"),
    ),
  },
  {
    // Graph theory basics.
    paths: ["revisions/graphs", "revisions/graphs/*"],
    page: lazy(
      () => import("./pages/revision/subjects/algorithms/graphs/Graphs"),
    ),
  },
  {
    // Trees and spanning trees.
    paths: ["revisions/trees", "revisions/trees/*"],
    page: lazy(
      () => import("./pages/revision/subjects/algorithms/trees/Trees"),
    ),
  },
  {
    // Cliques, stable sets, colouring and planar graphs.
    paths: ["revisions/coloring", "revisions/coloring/*"],
    page: lazy(
      () => import("./pages/revision/subjects/algorithms/coloring/Coloring"),
    ),
  },
  {
    // Matchings.
    paths: ["revisions/matching", "revisions/matching/*"],
    page: lazy(
      () => import("./pages/revision/subjects/algorithms/matching/Matching"),
    ),
  },
  {
    // Flows and cuts.
    paths: ["revisions/flows", "revisions/flows/*"],
    page: lazy(
      () => import("./pages/revision/subjects/algorithms/flows/Flows"),
    ),
  },
  {
    // NP-completeness.
    paths: ["revisions/np", "revisions/np/*"],
    page: lazy(() => import("./pages/revision/subjects/algorithms/np/Np")),
  },
  // Maths: each subject has lessons, mistakes, flashcards and a save.
  {
    paths: ["revisions/algebra", "revisions/algebra/*"],
    page: lazy(() => import("./pages/revision/subjects/maths/algebra/Algebra")),
  },
  {
    paths: ["revisions/functions", "revisions/functions/*"],
    page: lazy(
      () => import("./pages/revision/subjects/maths/functions/Functions"),
    ),
  },
  {
    paths: ["revisions/calculus", "revisions/calculus/*"],
    page: lazy(
      () => import("./pages/revision/subjects/maths/calculus/Calculus"),
    ),
  },
  {
    paths: ["revisions/probability", "revisions/probability/*"],
    page: lazy(
      () => import("./pages/revision/subjects/maths/probability/Probability"),
    ),
  },
  {
    paths: ["revisions/simulation", "revisions/simulation/*"],
    page: lazy(
      () => import("./pages/revision/subjects/maths/simulation/Simulation"),
    ),
  },
  {
    // Addresses of English Training from before the hub.
    paths: ["english", "english/*", "anglais", "anglais/*"],
    page: lazy(() => import("./pages/revision/RedirectEnglish")),
  },
];

const NotFound = lazy(() => import("./pages/NotFound"));
const LegacyNotFound = lazy(() => import("./legacy/pages/Redirection"));
const LegacyLayout = lazy(() => import("./legacy/LegacyLayout"));

/** Stable name of a page: its main address ("home" for the empty one). */
const pageId = (paths: string[]) => paths[0] || "home";

const legacyAddress = (path: string) =>
  path === "" ? LEGACY_HOME : `/${path}${LEGACY_SUFFIX}`;

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/miku" element={<Miku />} />

      <Route element={<Layout />}>
        {[...ROUTES, ...NEW_PAGES].flatMap(({ paths, page: Page }) =>
          paths.map((path) => (
            <Route
              key={path}
              path={`/${path}`}
              element={
                <PageTag id={pageId(paths)}>
                  <Page />
                </PageTag>
              }
            />
          )),
        )}
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route element={<LegacyLayout />}>
        {ROUTES.flatMap(({ paths, legacy: Legacy }) =>
          paths.map((path) => (
            <Route key={path} path={legacyAddress(path)} element={<Legacy />} />
          )),
        )}
        <Route
          path={legacyAddress("redirection")}
          element={<LegacyNotFound />}
        />
      </Route>
    </Routes>
  );
}
