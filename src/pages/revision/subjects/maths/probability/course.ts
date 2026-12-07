import type { Chapter, Course } from "../../../practice/types";
import { card } from "../build";
import { LESSONS_BASICS } from "./lessons1";
import { LESSONS_CONTINUOUS } from "./lessons2";

/**
 * Probabilités, following the INFO4 course (finite spaces, conditioning,
 * discrete and continuous random variables, usual laws, transformations,
 * limits). The exercises are original: the course, the revision sheet, the
 * exercise sheet and past exams only set the programme and the level.
 */
const CHAPTERS: Chapter[] = [
  {
    id: "count",
    title: "Dénombrement",
    summary:
      "Principe multiplicatif, factorielles, arrangements et combinaisons.",
  },
  {
    id: "basics",
    title: "Espace probabilisé",
    summary: "Univers, événements, contraire, union, équiprobabilité et tribu.",
  },
  {
    id: "cond",
    title: "Conditionnement et indépendance",
    summary:
      "Probabilité conditionnelle, arbres, probabilités totales, Bayes et indépendance.",
  },
  {
    id: "drv",
    title: "Variables aléatoires discrètes",
    summary: "Loi d'une variable, tableau, fonction de répartition.",
  },
  {
    id: "expect",
    title: "Espérance et variance",
    summary: "Calcul, transfert, linéarité, variance et écart type.",
  },
  {
    id: "laws",
    title: "Lois discrètes usuelles",
    summary: "Bernoulli, binomiale, géométrique et Poisson.",
  },
  {
    id: "pairs",
    title: "Couples de variables",
    summary:
      "Loi jointe, marginales, indépendance, loi et espérance conditionnelles.",
  },
  {
    id: "dens",
    title: "Variables à densité",
    summary:
      "Densité, fonction de répartition, espérance et variance avec des intégrales.",
  },
  {
    id: "claws",
    title: "Lois continues usuelles",
    summary: "Uniforme, exponentielle et normale.",
  },
  {
    id: "transf",
    title: "Loi de Y = g(X)",
    summary: "La méthode de la fonction de répartition, pas à pas.",
  },
  {
    id: "minmax",
    title: "Minimum et maximum",
    summary: "Lois du min et du max de variables indépendantes.",
  },
  {
    id: "limits",
    title: "Théorèmes limites",
    summary:
      "Markov, Tchebychev, loi des grands nombres, TCL et intervalle de confiance.",
  },
  {
    id: "exam",
    title: "Entraînement type examen",
    summary: "Des questions au format des annales, pour finir.",
  },
];

const CARDS = [
  card(
    "pr-card-comb",
    "count",
    "Arrangements et combinaisons de k parmi n ?",
    "Avec ordre, n!/(n − k)!. Sans ordre, C(n, k) = n!/(k!(n − k)!).",
  ),
  card(
    "pr-card-power",
    "count",
    "Nombre de suites de k tirages avec remise parmi n ?",
    "n^{k}.",
  ),
  card("pr-card-union", "basics", "P(A ∪ B) = ?", "P(A) + P(B) − P(A ∩ B)."),
  card(
    "pr-card-compl",
    "basics",
    "P(A^{c}) = ?",
    "1 − P(A). Réflexe pour « au moins un ».",
  ),
  card(
    "pr-card-equi",
    "basics",
    "Probabilité en cas d'équiprobabilité ?",
    "|A|/|Ω|, cas favorables sur cas possibles.",
  ),
  card(
    "pr-card-tribu",
    "basics",
    "Définition d'une tribu sur Ω ?",
    "Contient Ω, stable par complémentaire et par union dénombrable.",
  ),
  card("pr-card-cond", "cond", "P(A | B) = ?", "P(A ∩ B)/P(B), avec P(B) > 0."),
  card(
    "pr-card-total",
    "cond",
    "Formule des probabilités totales ?",
    "P(A) = P(A | B) P(B) + P(A | B^{c}) P(B^{c}).",
  ),
  card(
    "pr-card-bayes",
    "cond",
    "Formule de Bayes ?",
    "P(B | A) = P(A | B) P(B)/P(A).",
  ),
  card(
    "pr-card-indep",
    "cond",
    "A et B indépendants ?",
    "P(A ∩ B) = P(A) P(B), ou P(A | B) = P(A).",
  ),
  card(
    "pr-card-law",
    "drv",
    "Ce que vérifie une loi discrète ?",
    "P(X = x) ≥ 0 et Σ P(X = x) = 1.",
  ),
  card(
    "pr-card-esp",
    "expect",
    "E[X] et E[g(X)] pour X discrète ?",
    "Σ x P(X = x) et Σ g(x) P(X = x).",
  ),
  card(
    "pr-card-var",
    "expect",
    "Formule pratique de la variance ?",
    "Var(X) = E[X^{2}] − (E[X])^{2}.",
  ),
  card(
    "pr-card-affine",
    "expect",
    "E[aX + b] et Var(aX + b) ?",
    "a E[X] + b et a^{2} Var(X).",
  ),
  card(
    "pr-card-varsum",
    "expect",
    "Var(X + Y) ?",
    "Var(X) + Var(Y) si X et Y sont indépendantes.",
  ),
  card(
    "pr-card-bern",
    "laws",
    "Bernoulli B(p), espérance et variance ?",
    "p et p(1 − p).",
  ),
  card(
    "pr-card-binom",
    "laws",
    "Binomiale B(n, p), loi, espérance, variance ?",
    "C(n, k) p^{k}(1 − p)^{n−k}, np, np(1 − p).",
  ),
  card(
    "pr-card-geo",
    "laws",
    "Géométrique G(p), loi, espérance, P(X > k) ?",
    "(1 − p)^{k−1} p pour k ≥ 1, 1/p, (1 − p)^{k}.",
  ),
  card(
    "pr-card-poisson",
    "laws",
    "Poisson P(λ), loi, espérance, variance ?",
    "e^{−λ} λ^{n}/n!, λ, λ.",
  ),
  card(
    "pr-card-marg",
    "pairs",
    "Loi marginale de X à partir du couple ?",
    "P(X = x) = Σ_{y} P(X = x, Y = y).",
  ),
  card(
    "pr-card-tower",
    "pairs",
    "Espérance totale ?",
    "E[E[X | Y]] = E[X], soit Σ_{y} E[X | Y = y] P(Y = y) = E[X].",
  ),
  card(
    "pr-card-dens",
    "dens",
    "Ce que vérifie une densité ?",
    "f ≥ 0 et ∫ f = 1. Et P(a ≤ X ≤ b) = ∫_{a}^{b} f.",
  ),
  card(
    "pr-card-fdr",
    "dens",
    "Lien entre F et f ?",
    "F(x) = ∫_{−∞}^{x} f(t) dt et f = F′.",
  ),
  card(
    "pr-card-espc",
    "dens",
    "E[X] et E[g(X)] avec une densité ?",
    "∫ x f(x) dx et ∫ g(x) f(x) dx.",
  ),
  card(
    "pr-card-unif",
    "claws",
    "Uniforme U([a, b]), espérance et variance ?",
    "(a + b)/2 et (b − a)^{2}/12.",
  ),
  card(
    "pr-card-expo",
    "claws",
    "Exponentielle E(λ), F, P(X > x), espérance, variance ?",
    "1 − e^{−λx}, e^{−λx}, 1/λ, 1/λ^{2}.",
  ),
  card(
    "pr-card-norm",
    "claws",
    "Centrer-réduire X ∼ N(μ, σ^{2}) ?",
    "Z = (X − μ)/σ ∼ N(0, 1). On divise par σ, pas par σ^{2}.",
  ),
  card(
    "pr-card-method",
    "transf",
    "Méthode pour la loi de Y = g(X) ?",
    "F_{Y}(y) = P(g(X) ≤ y), isoler X, utiliser la loi de X, dériver.",
  ),
  card(
    "pr-card-minexp",
    "minmax",
    "min de E(λ) et E(μ) indépendantes ?",
    "E(λ + μ), et P(min = X) = λ/(λ + μ).",
  ),
  card(
    "pr-card-max",
    "minmax",
    "F du max de X et Y indépendantes ?",
    "F_{X}(z) × F_{Y}(z).",
  ),
  card(
    "pr-card-tcl",
    "limits",
    "Énoncé du TCL ?",
    "X_{i} indépendantes de même loi, de variance finie. √n (X̄_{n} − μ)/σ converge en loi vers N(0, 1).",
  ),
  card(
    "pr-card-ic",
    "limits",
    "Intervalle de confiance à 95 % ?",
    "X̄_{n} ± 1,96 σ/√n.",
  ),
  card(
    "pr-card-markov",
    "limits",
    "Markov et Tchebychev ?",
    "P(X ≥ a) ≤ E[X]/a pour X ≥ 0. P(|X − E[X]| ≥ a) ≤ Var(X)/a^{2}.",
  ),
];

export const PROBABILITY_COURSE: Course = {
  chapters: CHAPTERS,
  lessons: [...LESSONS_BASICS, ...LESSONS_CONTINUOUS],
  cards: CARDS,
  math: true,
};
