import type { Chapter, Course } from "../../../practice/types";
import { card } from "../../maths/build";
import { LESSONS_CLASSES } from "./lessons1";
import { LESSONS_PROOFS } from "./lessons2";

/**
 * NP-complétude (INFO4): decision problems, P, NP and certificates,
 * reductions, NP-hardness, SAT and 3-SAT, the four-step method, classic
 * reductions and gadgets, false proofs and co-NP. The goal is to write a
 * full NP-completeness proof. The slides only set the programme: every
 * exercise is original.
 */
const CHAPTERS: Chapter[] = [
  {
    id: "problems",
    title: "Problèmes de décision",
    summary: "Instance, question Oui ou Non, sens du seuil k.",
  },
  {
    id: "classes",
    title: "Les classes P et NP",
    summary: "Algorithme polynomial, vérifieur et certificat.",
  },
  {
    id: "reductions",
    title: "Réductions",
    summary: "Du problème connu vers le nouveau, jamais l'inverse.",
  },
  {
    id: "npc",
    title: "NP-difficile, NP-complet",
    summary: "Cook, la transitivité et le catalogue.",
  },
  {
    id: "sat",
    title: "SAT et 3-SAT",
    summary: "Littéraux, clauses, CNF, satisfaisabilité.",
  },
  {
    id: "method",
    title: "La méthode en 4 étapes",
    summary: "Dans NP, choisir, construire, prouver l'équivalence.",
  },
  {
    id: "first",
    title: "Premières réductions",
    summary: "Clique, Stable, Transversal, TSP, Deux-Cliques, Coloration.",
  },
  {
    id: "gadgets",
    title: "Gadgets",
    summary: "3-SAT vers Clique, circuit vers cycle hamiltonien.",
  },
  {
    id: "traps",
    title: "Fausses preuves",
    summary: "Les erreurs classiques à repérer et à éviter.",
  },
  {
    id: "conp",
    title: "co-NP",
    summary: "Certifier le Non.",
  },
  {
    id: "exam",
    title: "Entraînement type examen",
    summary: "Des preuves complètes, morceau par morceau.",
  },
];

const CARDS = [
  card(
    "np-card-decision",
    "problems",
    "Seuil d'un problème de décision ?",
    "Maximisation, valeur ≥ k. Minimisation, valeur ≤ k.",
  ),
  card(
    "np-card-p",
    "classes",
    "Classe P ?",
    "Problèmes de décision résolus en temps polynomial en la taille de l'entrée.",
  ),
  card(
    "np-card-np",
    "classes",
    "Classe NP ?",
    "Il existe un vérifieur polynomial. Instance Oui, un certificat polynomial accepté existe. Instance Non, aucun n'est accepté.",
  ),
  card(
    "np-card-pnp",
    "classes",
    "P et NP ?",
    "P ⊆ NP. P ≠ NP est une conjecture.",
  ),
  card(
    "np-card-red",
    "reductions",
    "Réduction A ≼ B ?",
    "Transformer toute instance de A en instance de B, en temps polynomial, avec la même réponse. B est au moins aussi dur que A.",
  ),
  card(
    "np-card-sens",
    "reductions",
    "Sens pour prouver Nouveau difficile ?",
    "Connu (NP-difficile) ≼ Nouveau. On part d'une instance quelconque du connu.",
  ),
  card("np-card-npc", "npc", "NP-complet ?", "Dans NP et NP-difficile."),
  card("np-card-cook", "npc", "Théorème de Cook ?", "SAT est NP-complet."),
  card(
    "np-card-cnf",
    "sat",
    "CNF ?",
    "Un ET de clauses. Une clause est un OU de littéraux. Un littéral est x ou ¬x.",
  ),
  card(
    "np-card-3sat",
    "sat",
    "3-SAT et 2-SAT ?",
    "3-SAT est NP-complet. 2-SAT est dans P.",
  ),
  card(
    "np-card-method",
    "method",
    "Les 4 étapes ?",
    "1 dans NP. 2 choisir Dur. 3 construire I_{nouveau} en temps polynomial. 4 équivalence dans les deux sens.",
  ),
  card(
    "np-card-cover",
    "first",
    "Stable vers Transversal ?",
    "(G, k) devient (G, n − k). S stable ssi V \\ S transversal.",
  ),
  card(
    "np-card-clique",
    "first",
    "Clique vers Stable ?",
    "(G, k) devient (complémentaire de G, k).",
  ),
  card(
    "np-card-tsp",
    "first",
    "Cycle hamiltonien vers TSP ?",
    "K_{n}, poids 1 sur les arêtes de G et 2 sinon, k = n.",
  ),
  card(
    "np-card-sat-clique",
    "gadgets",
    "3-SAT vers Clique ?",
    "Un sommet par littéral de chaque clause. Arêtes entre clauses différentes sauf x et ¬x. k = nombre de clauses.",
  ),
  card(
    "np-card-triplet",
    "gadgets",
    "Circuit vers cycle hamiltonien ?",
    "v devient v_{1} – v_{2} – v_{3}. L'arc u → v devient l'arête u_{3} – v_{1}.",
  ),
  card(
    "np-card-traps",
    "traps",
    "Fausses preuves classiques ?",
    "Mauvais sens, certificat exponentiel ou pas toujours là, un seul sens d'équivalence, construction exponentielle, gadget jamais positif.",
  ),
  card(
    "np-card-conp",
    "conp",
    "co-NP ?",
    "Il existe un certificat court du Non. Biparti est dans NP et co-NP.",
  ),
];

export const NP_COURSE: Course = {
  chapters: CHAPTERS,
  lessons: [...LESSONS_CLASSES, ...LESSONS_PROOFS],
  cards: CARDS,
  math: true,
};
