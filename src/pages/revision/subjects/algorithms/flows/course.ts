import type { Chapter, Course } from "../../../practice/types";
import { card } from "../../maths/build";
import { LESSONS } from "./lessons";

/**
 * Flots (INFO4): networks, flows, s-t cuts, weak duality, residual graphs,
 * Ford-Fulkerson, max-flow min-cut and the link with matchings. The slides
 * only set the programme: every exercise is original.
 */
const CHAPTERS: Chapter[] = [
  {
    id: "network",
    title: "Réseaux et flots",
    summary: "Capacité, conservation, valeur.",
  },
  {
    id: "cuts",
    title: "Coupes",
    summary: "Capacité d'une coupe et val(f) ≤ cap(X).",
  },
  {
    id: "residual",
    title: "Graphe résiduel",
    summary: "Arcs avant, arcs arrière, chemins augmentants.",
  },
  {
    id: "ford",
    title: "Ford-Fulkerson et coupe minimum",
    summary: "Augmenter tant qu'on peut, puis certifier.",
  },
  {
    id: "apps",
    title: "Flots et couplages",
    summary: "Un couplage maximum comme un flot de capacités 1.",
  },
  {
    id: "exam",
    title: "Entraînement type examen",
    summary: "Continuer un flot donné jusqu'au certificat.",
  },
];

const CARDS = [
  card(
    "fl-card-flow",
    "network",
    "Flot ?",
    "0 ≤ f(a) ≤ c(a) sur chaque arc, et conservation (entrant = sortant) partout sauf en s et t.",
  ),
  card(
    "fl-card-val",
    "network",
    "Valeur d'un flot ?",
    "Ce qui sort de s (égal à ce qui arrive en t).",
  ),
  card(
    "fl-card-cut",
    "cuts",
    "Capacité d'une coupe X ?",
    "Somme des capacités des arcs qui sortent de X. Jamais les arcs entrants, jamais les valeurs du flot.",
  ),
  card(
    "fl-card-weak",
    "cuts",
    "Dualité faible ?",
    "val(f) ≤ cap(X) pour tout flot et toute coupe. Égalité, alors les deux sont optimaux.",
  ),
  card(
    "fl-card-res",
    "residual",
    "Graphe résiduel ?",
    "Arc avant de capacité c − f s'il reste de la place, arc arrière de capacité f s'il passe du flot.",
  ),
  card(
    "fl-card-ff",
    "ford",
    "Ford-Fulkerson ?",
    "Tant qu'il y a un chemin de s à t dans le résiduel, augmenter du minimum des capacités résiduelles.",
  ),
  card(
    "fl-card-maxmin",
    "ford",
    "Flot max, coupe min ?",
    "La valeur maximum d'un flot est égale à la capacité minimum d'une coupe.",
  ),
  card(
    "fl-card-cert",
    "ford",
    "Certificat d'un flot maximum ?",
    "X = sommets atteignables depuis s dans le résiduel final. cap(X) = val(f).",
  ),
  card(
    "fl-card-int",
    "apps",
    "Intégralité ?",
    "Capacités entières, alors il existe un flot maximum entier. Sert à lire un couplage dans un flot.",
  ),
];

export const FLOWS_COURSE: Course = {
  chapters: CHAPTERS,
  lessons: LESSONS,
  cards: CARDS,
  math: true,
};
