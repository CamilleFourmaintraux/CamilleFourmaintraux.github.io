import type { Chapter, Course } from "../../../practice/types";
import { card } from "../../maths/build";
import { LESSONS_BASICS } from "./lessons1";
import { LESSONS_ADVANCED } from "./lessons2";

/**
 * Complexité algorithmique, the reminders that open the graph theory course
 * (INFO4): elementary operations, T(n), O, Ω and Θ, loops, recursion, then
 * the cost of graph algorithms (adjacency matrix or lists, topological
 * sort). The slides only set the programme: every exercise is original.
 */
const CHAPTERS: Chapter[] = [
  {
    id: "ops",
    title: "Compter les opérations",
    summary: "Opérations élémentaires, T(n) et pire cas.",
  },
  {
    id: "sums",
    title: "Les sommes utiles",
    summary: "Σ, 1 + 2 + … + n, puissances de 2 et logarithme.",
  },
  {
    id: "bigo",
    title: "La notation O",
    summary: "Simplifier une complexité, puis prouver un grand O.",
  },
  {
    id: "classes",
    title: "Ω, Θ et familles de complexité",
    summary:
      "Constant, logarithmique, linéaire, quadratique, polynomial, exponentiel.",
  },
  {
    id: "loops",
    title: "Boucles",
    summary:
      "Boucles en séquence, imbriquées, dépendantes, et boucles qui doublent.",
  },
  {
    id: "rec",
    title: "Récursivité",
    summary: "Écrire une récurrence sur le coût, la dérouler et la prouver.",
  },
  {
    id: "graphs",
    title: "Graphes et représentations",
    summary: "n, m, degrés, matrice ou listes d'adjacence.",
  },
  {
    id: "galgos",
    title: "Algorithmes sur les graphes",
    summary: "Étoile, chemin, comptage d'arêtes, recherche de triangle.",
  },
  {
    id: "topo",
    title: "Tri topologique",
    summary: "DAG, sources, et trois versions de O(n^{3}) à O(n + m).",
  },
  {
    id: "exam",
    title: "Entraînement type examen",
    summary: "Des analyses complètes pour finir.",
  },
];

const CARDS = [
  card(
    "cx-card-op",
    "ops",
    "Opération élémentaire ?",
    "Une opération en temps constant. Affectation, comparaison, calcul arithmétique ou logique, accès à une case, appel de fonction.",
  ),
  card(
    "cx-card-t",
    "ops",
    "T(n) ?",
    "Le plus grand nombre d'opérations élémentaires sur une entrée de taille n. C'est la complexité dans le pire cas.",
  ),
  card("cx-card-sum1", "sums", "Σ_{i=1}^{n} i = ?", "n(n + 1)/2."),
  card("cx-card-sum0", "sums", "Σ_{i=0}^{n−1} i = ?", "n(n − 1)/2."),
  card(
    "cx-card-sq",
    "sums",
    "Σ_{i=1}^{n} i^{2} = ?",
    "n(n + 1)(2n + 1)/6, de l'ordre de n^{3}.",
  ),
  card("cx-card-geo", "sums", "1 + 2 + 4 + … + 2^{k} = ?", "2^{k+1} − 1."),
  card(
    "cx-card-log",
    "sums",
    "Combien de divisions par 2 pour passer de n à 1 ?",
    "Environ log_{2}(n).",
  ),
  card(
    "cx-card-o",
    "bigo",
    "Définition de f = O(g) ?",
    "Il existe c > 0 et N tels que f(n) ≤ c × g(n) pour tout n > N.",
  ),
  card(
    "cx-card-rules",
    "bigo",
    "Simplifier un O ?",
    "Enlever les constantes multiplicatives et garder le terme dominant.",
  ),
  card(
    "cx-card-ratio",
    "bigo",
    "Tester f = O(g) avec un quotient ?",
    "f(n)/g(n) reste borné, oui. Il tend vers l'infini, non.",
  ),
  card(
    "cx-card-omega",
    "classes",
    "f = Ω(g) ?",
    "g = O(f). f grandit au moins aussi vite que g.",
  ),
  card(
    "cx-card-theta",
    "classes",
    "f = Θ(g) ?",
    "f = O(g) et f = Ω(g). Même vitesse de croissance.",
  ),
  card(
    "cx-card-order",
    "classes",
    "Familles de la plus douce à la plus rapide ?",
    "1, log n, n, n log n, n^{2}, n^{3}, 2^{n}.",
  ),
  card(
    "cx-card-poly",
    "classes",
    "Temps polynomial ?",
    "O(n^{k}) avec k fixe. Considéré comme efficace en théorie.",
  ),
  card(
    "cx-card-seq",
    "loops",
    "Deux boucles l'une après l'autre ?",
    "On additionne les coûts. Le plus grand l'emporte.",
  ),
  card(
    "cx-card-nest",
    "loops",
    "Deux boucles imbriquées ?",
    "On multiplie. n tours dans n tours, O(n^{2}).",
  ),
  card(
    "cx-card-tri",
    "loops",
    "pour i de 0 à n − 1, pour j de 0 à i − 1 ?",
    "n(n − 1)/2 tours, O(n^{2}).",
  ),
  card(
    "cx-card-double",
    "loops",
    "Une variable qui double jusqu'à n ?",
    "Environ log_{2}(n) tours, O(log n).",
  ),
  card(
    "cx-card-worst",
    "loops",
    "Boucle qui peut s'arrêter tôt ?",
    "On compte le pire cas, quand elle va jusqu'au bout.",
  ),
  card("cx-card-rec1", "rec", "u_{k} = u_{k−1} + c ?", "O(n)."),
  card("cx-card-rec2", "rec", "u_{k} = u_{k−1} + c × k ?", "O(n^{2})."),
  card("cx-card-rec3", "rec", "u_{k} = u_{k/2} + c ?", "O(log n)."),
  card("cx-card-rec4", "rec", "u_{k} = 2u_{k/2} + c × k ?", "O(n log n)."),
  card(
    "cx-card-mmax",
    "graphs",
    "Nombre maximal d'arêtes, non orienté et orienté ?",
    "n(n − 1)/2 et n(n − 1). Donc m = O(n^{2}).",
  ),
  card(
    "cx-card-deg",
    "graphs",
    "Somme des degrés ?",
    "Non orienté, Σ d(u) = 2m. Orienté, Σ d^{−}(u) = Σ d^{+}(u) = m.",
  ),
  card(
    "cx-card-mat",
    "graphs",
    "Matrice d'adjacence, coûts ?",
    "Place O(n^{2}). Test d'arête O(1). Voisins de u O(n).",
  ),
  card(
    "cx-card-list",
    "graphs",
    "Listes d'adjacence, coûts ?",
    "Place O(n + m). Voisins de u O(d(u)). Test d'arête O(d(u)).",
  ),
  card(
    "cx-card-all",
    "galgos",
    "Parcourir les voisins de tous les sommets ?",
    "O(n^{2}) avec une matrice, O(n + m) avec des listes.",
  ),
  card(
    "cx-card-dag",
    "topo",
    "DAG et ordre topologique ?",
    "Graphe orienté sans circuit. Ordre où chaque arc va vers un sommet placé plus loin.",
  ),
  card(
    "cx-card-source",
    "topo",
    "Source et puits ?",
    "Source, aucun arc entrant. Puits, aucun arc sortant. Tout DAG non vide a au moins l'un et l'autre.",
  ),
  card(
    "cx-card-topo",
    "topo",
    "Complexité des trois tris topologiques ?",
    "Naïf avec matrice O(n^{3}). Matrice et tableau des degrés O(n^{2}). Listes et file O(n + m).",
  ),
];

export const COMPLEXITY_COURSE: Course = {
  chapters: CHAPTERS,
  lessons: [...LESSONS_BASICS, ...LESSONS_ADVANCED],
  cards: CARDS,
  math: true,
};
