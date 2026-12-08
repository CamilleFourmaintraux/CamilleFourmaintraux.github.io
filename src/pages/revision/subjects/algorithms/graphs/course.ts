import type { Chapter, Course } from "../../../practice/types";
import { card } from "../../maths/build";
import { LESSONS_BASICS } from "./lessons1";
import { LESSONS_ADVANCED } from "./lessons2";

/**
 * Graphes, les bases (INFO4): vocabulary, degrees, special graphs,
 * subgraphs, representations, connectivity, searches, cycles, proofs,
 * Euler and Hamilton. The slides only set the programme: every exercise is
 * original. Trees, colouring, matchings, flows and NP-completeness are
 * subjects of their own.
 */
const CHAPTERS: Chapter[] = [
  {
    id: "model",
    title: "Modéliser avec un graphe",
    summary: "Sommets, arêtes, question posée. Le réflexe de l'examen.",
  },
  {
    id: "vocab",
    title: "Vocabulaire",
    summary: "Voisins, degré, orienté, pondéré, multigraphe.",
  },
  {
    id: "degrees",
    title: "Degrés",
    summary: "Δ, δ, et le lemme des poignées de main Σ d(v) = 2m.",
  },
  {
    id: "special",
    title: "Graphes particuliers",
    summary: "K_{n}, P_{n}, C_{n}, K_{a,b} et graphes réguliers.",
  },
  {
    id: "sub",
    title: "Sous-graphes, isomorphisme, complémentaire",
    summary: "Induit ou couvrant, même graphe dessiné autrement.",
  },
  {
    id: "rep",
    title: "Représentations",
    summary: "Matrice d'adjacence, d'incidence, listes d'adjacence.",
  },
  {
    id: "paths",
    title: "Chaînes et connexité",
    summary: "Simple, élémentaire, distance, composantes connexes.",
  },
  {
    id: "search",
    title: "Parcours",
    summary: "En largeur avec une file, en profondeur avec une pile.",
  },
  {
    id: "cycles",
    title: "Cycles",
    summary: "Degrés au moins 2 implique un cycle.",
  },
  {
    id: "proofs",
    title: "Rédiger une preuve",
    summary: "Récurrence sur les sommets, contraposée, absurde.",
  },
  {
    id: "euler",
    title: "Graphes eulériens",
    summary: "Chaque arête une fois. Il suffit de regarder les degrés.",
  },
  {
    id: "hamilton",
    title: "Graphes hamiltoniens",
    summary: "Chaque sommet une fois. Un problème difficile.",
  },
  {
    id: "exam",
    title: "Entraînement type examen",
    summary: "Modéliser puis résoudre, comme le jour J.",
  },
];

const CARDS = [
  card(
    "gr-card-model",
    "model",
    "Les trois phrases d'une modélisation ?",
    "Ce que sont les sommets. Ce que sont les arêtes (et leurs poids). Quel problème de graphe on résout.",
  ),
  card(
    "gr-card-nm",
    "vocab",
    "n et m ?",
    "n = |V| le nombre de sommets (l'ordre). m = |E| le nombre d'arêtes.",
  ),
  card(
    "gr-card-deg",
    "vocab",
    "Degré d(v) ?",
    "Le nombre d'arêtes qui touchent v. Dans un graphe simple, le nombre de voisins |N(v)|.",
  ),
  card(
    "gr-card-inout",
    "vocab",
    "d^{+}(v) et d^{−}(v) ?",
    "Degré sortant (arcs qui partent de v) et degré entrant (arcs qui arrivent en v).",
  ),
  card(
    "gr-card-hand",
    "degrees",
    "Lemme des poignées de main ?",
    "Σ d(v) = 2m. Donc le nombre de sommets de degré impair est pair.",
  ),
  card(
    "gr-card-kn",
    "special",
    "Arêtes de K_{n}, P_{n}, C_{n}, K_{a,b} ?",
    "n(n − 1)/2, n − 1, n, a × b.",
  ),
  card(
    "gr-card-reg",
    "special",
    "Graphe k-régulier ?",
    "Tous les sommets ont degré k. K_{n} est (n − 1)-régulier, C_{n} est 2-régulier.",
  ),
  card(
    "gr-card-induced",
    "sub",
    "Sous-graphe induit G[W] ?",
    "Les sommets de W et toutes les arêtes de G entre eux. On choisit les sommets, les arêtes suivent.",
  ),
  card(
    "gr-card-spanning",
    "sub",
    "Sous-graphe couvrant ?",
    "Tous les sommets de G, une partie des arêtes.",
  ),
  card(
    "gr-card-iso",
    "sub",
    "Isomorphes ?",
    "Une bijection des sommets qui envoie arêtes sur arêtes et non-arêtes sur non-arêtes. Même graphe, autre dessin.",
  ),
  card(
    "gr-card-comp",
    "sub",
    "Complémentaire ?",
    "Mêmes sommets. uv est une arête du complémentaire ssi uv n'est pas une arête de G. Il a n(n − 1)/2 − m arêtes.",
  ),
  card(
    "gr-card-rep",
    "rep",
    "Matrice ou listes d'adjacence ?",
    "Matrice, place n^{2} et test d'arête O(1). Listes, place n + m et voisins de v en O(d(v)).",
  ),
  card(
    "gr-card-walk",
    "paths",
    "Chaîne simple, chaîne élémentaire ?",
    "Simple, pas d'arête répétée. Élémentaire, pas de sommet répété. Élémentaire implique simple.",
  ),
  card(
    "gr-card-connex",
    "paths",
    "Connexe à n sommets ?",
    "Au moins n − 1 arêtes. Moins de n − 1 arêtes, jamais connexe.",
  ),
  card(
    "gr-card-bfs",
    "search",
    "BFS et DFS ?",
    "Largeur avec une file, donne les distances. Profondeur avec une pile ou la récursivité. Les deux en O(n + m).",
  ),
  card(
    "gr-card-cycle",
    "cycles",
    "Tous les degrés au moins 2 ?",
    "Alors il y a un cycle. Contraposée, un graphe sans cycle a un sommet de degré 0 ou 1.",
  ),
  card(
    "gr-card-induction",
    "proofs",
    "Récurrence sur un graphe, le piège ?",
    "Partir d'un graphe quelconque à n + 1 sommets et enlever un sommet. Ne jamais construire en ajoutant un sommet.",
  ),
  card(
    "gr-card-contra",
    "proofs",
    "Contraposée de « A implique B » ?",
    "« non B implique non A ». Elle est équivalente à l'énoncé. La réciproque « B implique A » ne l'est pas.",
  ),
  card(
    "gr-card-euler",
    "euler",
    "Théorème d'Euler ?",
    "Connexe (isolés à part) et tous les degrés pairs ssi cycle eulérien. 0 ou 2 sommets impairs ssi chaîne eulérienne.",
  ),
  card(
    "gr-card-hamilton",
    "hamilton",
    "Hamiltonien ?",
    "Un cycle qui passe une fois par chaque sommet. Problème NP-complet, pas de critère simple.",
  ),
  card(
    "gr-card-nonham",
    "hamilton",
    "Prouver qu'un graphe n'est pas hamiltonien ?",
    "Un sommet de degré 1, pas connexe, ou biparti avec deux côtés de tailles différentes.",
  ),
];

export const GRAPHS_COURSE: Course = {
  chapters: CHAPTERS,
  lessons: [...LESSONS_BASICS, ...LESSONS_ADVANCED],
  cards: CARDS,
  math: true,
};
