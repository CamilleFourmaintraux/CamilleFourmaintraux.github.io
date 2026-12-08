import type { Chapter, Course } from "../../../practice/types";
import { card } from "../../maths/build";
import { LESSONS_BASICS } from "./lessons1";
import { LESSONS_ADVANCED } from "./lessons2";

/**
 * Stables, cliques et coloration (INFO4): cliques, stable sets and vertex
 * covers, bipartite graphs, colourings and their bounds, greedy colouring,
 * degeneracy, interval graphs, planar graphs. The slides only set the
 * programme: every exercise is original.
 */
const CHAPTERS: Chapter[] = [
  {
    id: "cliques",
    title: "Cliques, stables, transversaux",
    summary: "ω, α, τ et le lien τ + α = n.",
  },
  {
    id: "bipartite",
    title: "Graphes bipartis",
    summary: "Deux groupes, et jamais de cycle impair.",
  },
  {
    id: "coloring",
    title: "Colorations",
    summary: "Nombre chromatique χ de K_{n}, P_{n}, C_{n}.",
  },
  {
    id: "bounds",
    title: "Encadrer χ",
    summary: "ω ≤ χ ≤ Δ + 1 et χ ≥ n / α.",
  },
  {
    id: "greedy",
    title: "Glouton et dégénérescence",
    summary: "L'ordre des sommets change tout.",
  },
  {
    id: "intervals",
    title: "Graphes d'intervalles",
    summary: "Des créneaux à placer dans le moins de salles possible.",
  },
  {
    id: "planar",
    title: "Graphes planaires",
    summary: "Formule d'Euler, K_{5}, K_{3,3}, et 6 puis 4 couleurs.",
  },
  {
    id: "exam",
    title: "Entraînement type examen",
    summary: "Un planning à modéliser par une coloration.",
  },
];

const CARDS = [
  card(
    "co-card-clique",
    "cliques",
    "Clique, stable ?",
    "Clique, sommets reliés deux à deux. Stable, aucune arête entre eux. ω et α sont leurs tailles maximum.",
  ),
  card(
    "co-card-comp",
    "cliques",
    "Clique et complémentaire ?",
    "Une clique de G est un stable du complémentaire. α(G) = ω(complémentaire).",
  ),
  card(
    "co-card-cover",
    "cliques",
    "Transversal ?",
    "Ensemble de sommets qui touche toutes les arêtes. C transversal ssi V \\ C stable. τ + α = n.",
  ),
  card(
    "co-card-bip",
    "bipartite",
    "Biparti ?",
    "Sommets en deux stables A et B. Équivaut à aucun cycle impair, et à χ ≤ 2.",
  ),
  card(
    "co-card-bfs",
    "bipartite",
    "Tester biparti ?",
    "BFS. Distances paires d'un côté, impaires de l'autre. Une arête dans une même couche révèle un cycle impair.",
  ),
  card(
    "co-card-chi",
    "coloring",
    "χ(K_{n}), χ(P_{n}), χ(C_{n}) ?",
    "n. 2. 2 si n pair, 3 si n impair.",
  ),
  card(
    "co-card-prove",
    "coloring",
    "Prouver χ = k ?",
    "Une k-coloration (χ ≤ k) et une raison pour χ ≥ k, souvent une clique de taille k.",
  ),
  card(
    "co-card-bounds",
    "bounds",
    "Bornes sur χ ?",
    "ω ≤ χ ≤ Δ + 1 et χ ≥ ⌈n / α⌉.",
  ),
  card(
    "co-card-greedy",
    "greedy",
    "Glouton ?",
    "Dans l'ordre, la plus petite couleur libre. Au plus Δ + 1 couleurs, pas optimal en général.",
  ),
  card(
    "co-card-degen",
    "greedy",
    "k-dégénéré ?",
    "On peut tout éplucher en enlevant un sommet de degré ≤ k. Alors χ ≤ k + 1.",
  ),
  card(
    "co-card-interval",
    "intervals",
    "Graphe d'intervalles ?",
    "χ = ω. Glouton optimal par dates de début croissantes.",
  ),
  card(
    "co-card-euler",
    "planar",
    "Formule d'Euler ?",
    "n − m + f = 2 pour un planaire connexe.",
  ),
  card(
    "co-card-3n6",
    "planar",
    "Arêtes d'un planaire ?",
    "m ≤ 3n − 6, et m ≤ 2n − 4 sans triangle. K_{5} et K_{3,3} ne sont pas planaires.",
  ),
  card(
    "co-card-kura",
    "planar",
    "Kuratowski ?",
    "Planaire ssi aucune subdivision de K_{5} ni de K_{3,3}.",
  ),
  card(
    "co-card-4c",
    "planar",
    "Couleurs d'un planaire ?",
    "Degré ≤ 5 quelque part, donc 6 couleurs facilement. 4 couleurs suffisent (théorème admis).",
  ),
];

export const COLORING_COURSE: Course = {
  chapters: CHAPTERS,
  lessons: [...LESSONS_BASICS, ...LESSONS_ADVANCED],
  cards: CARDS,
  math: true,
};
