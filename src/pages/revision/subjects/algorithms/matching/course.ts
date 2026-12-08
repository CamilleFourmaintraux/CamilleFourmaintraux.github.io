import type { Chapter, Course } from "../../../practice/types";
import { card } from "../../maths/build";
import { LESSONS } from "./lessons";

/**
 * Couplages (INFO4): maximum and maximal matchings, augmenting paths,
 * vertex covers and Kőnig's theorem, the bipartite algorithm, Hall's
 * theorem. The slides only set the programme: every exercise is original.
 */
const CHAPTERS: Chapter[] = [
  {
    id: "def",
    title: "Couplages",
    summary: "Maximum ou maximal, parfait, ν(G).",
  },
  {
    id: "augment",
    title: "Chaînes augmentantes",
    summary: "Échanger pour gagner une arête. Théorème de Berge.",
  },
  {
    id: "konig",
    title: "Transversal et Kőnig",
    summary: "ν ≤ τ partout, ν = τ dans un biparti.",
  },
  {
    id: "algo",
    title: "L'algorithme dans un biparti",
    summary: "Orienter, chercher un chemin, augmenter.",
  },
  {
    id: "hall",
    title: "Théorème de Hall",
    summary: "|N(X)| ≥ |X| pour couvrir tout un côté.",
  },
  {
    id: "exam",
    title: "Entraînement type examen",
    summary: "Former des binômes sous contraintes.",
  },
];

const CARDS = [
  card(
    "cp-card-def",
    "def",
    "Couplage ?",
    "Ensemble d'arêtes sans sommet commun. Parfait s'il couvre tous les sommets.",
  ),
  card(
    "cp-card-max",
    "def",
    "Maximum ou maximal ?",
    "Maximum, le plus d'arêtes possible. Maximal, on ne peut rien ajouter. Maximum implique maximal, pas l'inverse.",
  ),
  card(
    "cp-card-aug",
    "augment",
    "Chaîne augmentante ?",
    "Alternée (dans M, hors de M) et bouts libres. M Δ P a une arête de plus.",
  ),
  card(
    "cp-card-berge",
    "augment",
    "Théorème de Berge ?",
    "M maximum ssi aucune chaîne M-augmentante.",
  ),
  card(
    "cp-card-nutau",
    "konig",
    "ν et τ ?",
    "Toujours ν ≤ τ. Égalité dans les bipartis (Kőnig). Le triangle a ν = 1 < τ = 2.",
  ),
  card(
    "cp-card-cert",
    "konig",
    "Certificat d'un couplage maximum ?",
    "Un transversal de même taille.",
  ),
  card(
    "cp-card-algo",
    "algo",
    "Algorithme biparti ?",
    "M de B vers A, le reste de A vers B. Chemin libre de A vers libre de B, on augmente. Sinon maximum.",
  ),
  card(
    "cp-card-hall",
    "hall",
    "Théorème de Hall ?",
    "Couplage couvrant A ssi |N(X)| ≥ |X| pour tout X ⊆ A.",
  ),
  card(
    "cp-card-reg",
    "hall",
    "Biparti k-régulier ?",
    "Il a toujours un couplage parfait.",
  ),
];

export const MATCHING_COURSE: Course = {
  chapters: CHAPTERS,
  lessons: LESSONS,
  cards: CARDS,
  math: true,
};
