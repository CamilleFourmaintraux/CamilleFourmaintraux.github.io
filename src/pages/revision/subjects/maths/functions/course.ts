import type { Chapter, Course } from "../../../practice/types";
import { card, lesson, num, qcm, vf } from "../build";

/**
 * Fonctions, exp et ln: images, variations, composition, indicatrices, the
 * exponential and the logarithm, and the limits met in probability.
 */
const CHAPTERS: Chapter[] = [
  {
    id: "basics",
    title: "Fonctions",
    summary:
      "Image, ensemble de définition, sens de variation, composée et indicatrice.",
  },
  {
    id: "explog",
    title: "Exponentielle et logarithme",
    summary: "Les règles de calcul de e^{x} et ln x, et résoudre avec elles.",
  },
  {
    id: "lim",
    title: "Limites",
    summary: "Limites de base, croissances comparées et suites géométriques.",
  },
];

const LESSONS = [
  lesson(
    "fn-basics",
    "basics",
    "Images, variations et composées",
    {
      points: [
        "Une fonction f associe à chaque nombre x un seul nombre f(x), son image.",
        "Pour calculer une image, on remplace x par la valeur partout. Avec f(x) = x^{2} + 1, f(3) = 9 + 1 = 10.",
        "f est croissante quand x augmente fait augmenter f(x), décroissante quand x augmente fait diminuer f(x).",
        "La composée f(g(x)) se calcule de l'intérieur vers l'extérieur. On calcule g(x), puis on applique f au résultat.",
        "L'indicatrice 1_{[a,b]}(x) vaut 1 si x est dans [a, b] et 0 sinon. Elle sert à écrire les densités.",
      ],
      example: {
        prompt: "Avec f(x) = 2x − 1 et g(x) = x^{2}, calculer f(g(3)).",
        steps: [
          "On commence par l'intérieur. g(3) = 3^{2} = 9.",
          "Puis f(9) = 2 × 9 − 1 = 17.",
          "Donc f(g(3)) = 17.",
          "Attention, g(f(3)) = g(5) = 25. L'ordre compte.",
        ],
      },
    },
    [
      num(
        "f(x) = 3x^{2} − 2. Calcule f(2).",
        10,
        "3 × 2^{2} − 2 = 3 × 4 − 2 = 10.",
        {
          steps: [
            "On remplace x par 2. f(2) = 3 × 2^{2} − 2.",
            "La puissance d'abord. 2^{2} = 4.",
            "3 × 4 − 2 = 12 − 2 = 10.",
          ],
        },
      ),
      num("f(x) = 1/(x + 1). Calcule f(3).", 1 / 4, "f(3) = 1/(3 + 1) = 1/4.", {
        shown: "1/4",
      }),
      num(
        "f(x) = x^{2}. Calcule f(−3).",
        9,
        "(−3)^{2} = (−3) × (−3) = 9. Un carré n'est jamais négatif.",
        {},
      ),
      qcm(
        "f(x) = x^{2} et g(x) = x + 1. Que vaut f(g(x)) ?",
        ["(x + 1)^{2}", "x^{2} + 1", "x^{3} + 1", "2x + 1"],
        0,
        "On met g(x) = x + 1 à la place de x dans f. f(x + 1) = (x + 1)^{2}. L'autre ordre donne g(f(x)) = x^{2} + 1.",
      ),
      num(
        "Calcule 1_{[0,1]}(0,5) + 1_{[0,1]}(2).",
        1,
        "0,5 est dans [0, 1] donc le premier terme vaut 1. 2 n'y est pas donc le second vaut 0.",
        {},
      ),
      qcm(
        "Où la fonction x ↦ 1/x est-elle définie ?",
        [
          "Partout sauf en 0",
          "Partout",
          "Seulement pour x > 0",
          "Seulement pour les entiers",
        ],
        0,
        "On ne divise jamais par 0. Tout autre x convient, positif ou négatif.",
      ),
      qcm(
        "Sur [0, +∞[, la fonction x ↦ x^{2} est",
        ["croissante", "décroissante", "constante", "ni l'un ni l'autre"],
        0,
        "Pour des nombres positifs, plus x est grand, plus x^{2} est grand. 1 < 2 donne 1 < 4.",
      ),
      qcm(
        "Sur ℝ tout entier, la fonction x ↦ x^{2} est",
        [
          "décroissante puis croissante",
          "croissante",
          "décroissante",
          "constante",
        ],
        0,
        "Décroissante sur ]−∞, 0] (de (−3)^{2} = 9 à 0) puis croissante sur [0, +∞[. C'est pourquoi x^{2} ≤ 4 ne se résout pas comme x ≤ 2.",
      ),
      qcm(
        "Quel est l'ensemble de définition de x ↦ √x ?",
        ["[0, +∞[", "]0, +∞[", "ℝ", "]−∞, 0]"],
        0,
        "La racine carrée existe pour x ≥ 0, y compris 0 (√0 = 0).",
      ),
      vf(
        "Une fonction de répartition F(x) = P(X ≤ x) est toujours croissante.",
        true,
        "Si x augmente, l'événement {X ≤ x} grandit, donc sa probabilité ne peut pas baisser.",
      ),
    ],
  ),

  lesson(
    "fn-explog",
    "explog",
    "Exponentielle et logarithme",
    {
      points: [
        "e ≈ 2,718. La fonction x ↦ e^{x} est strictement positive et croissante.",
        "Règles. e^{a+b} = e^{a} × e^{b}, e^{−a} = 1/e^{a}, (e^{a})^{b} = e^{ab}, e^{0} = 1.",
        "ln x n'existe que pour x > 0. ln défait exp et exp défait ln. e^{ln x} = x et ln(e^{x}) = x.",
        "Règles. ln(ab) = ln a + ln b, ln(a/b) = ln a − ln b, ln(a^{n}) = n ln a, ln 1 = 0, ln e = 1.",
        "Si 0 < x < 1, alors ln x < 0. Un nombre aléatoire U entre 0 et 1 donne donc ln U < 0 et −ln U > 0.",
        "exp et ln sont croissantes, on peut les appliquer des deux côtés d'une inégalité sans changer le sens.",
      ],
      example: {
        prompt: "Résoudre e^{2x} = 5.",
        steps: [
          "On applique ln des deux côtés, car ln défait exp. ln(e^{2x}) = ln 5.",
          "Donc 2x = ln 5.",
          "On divise par 2. x = (ln 5)/2.",
          "Valeur approchée, ln 5 ≈ 1,609 donc x ≈ 0,805.",
        ],
      },
    },
    [
      qcm(
        "e^{3} × e^{−1} = ?",
        ["e^{2}", "e^{−3}", "e^{4}", "3e^{−1}"],
        0,
        "On additionne les exposants. 3 + (−1) = 2.",
      ),
      num("Calcule ln(1).", 0, "e^{0} = 1, donc ln 1 = 0.", {}),
      num("Calcule ln(e^{4}).", 4, "ln défait exp. ln(e^{4}) = 4.", {}),
      num("Calcule e^{ln 7}.", 7, "exp défait ln. e^{ln 7} = 7.", {}),
      qcm(
        "ln(6) = ?",
        ["ln 2 + ln 3", "ln 2 × ln 3", "ln 4 + ln 2", "3 ln 2"],
        0,
        "6 = 2 × 3 et ln transforme un produit en somme.",
      ),
      qcm(
        "ln(1/x) = ?",
        ["−ln x", "1/ln x", "ln x", "ln(−x)"],
        0,
        "ln(1/x) = ln 1 − ln x = 0 − ln x.",
        {
          steps: [
            "ln(a/b) = ln a − ln b avec a = 1 et b = x.",
            "ln 1 = 0.",
            "Donc ln(1/x) = −ln x.",
          ],
        },
      ),
      num(
        "Résous e^{x} = 1.",
        0,
        "e^{0} = 1, et c'est la seule solution car exp est strictement croissante.",
        {},
      ),
      num(
        "Résous ln x = 2. Donne une valeur approchée à 0,01 près.",
        Math.exp(2),
        "On applique exp des deux côtés. x = e^{2} ≈ 7,39.",
        { shown: "e^{2} ≈ 7,39", tolerance: 0.01 },
      ),
      qcm(
        "Résous e^{−λt} = 1/2, avec λ > 0.",
        ["t = ln(2)/λ", "t = −ln(2)/λ", "t = λ ln 2", "t = 1/(2λ)"],
        0,
        "−λt = ln(1/2) = −ln 2, donc t = ln(2)/λ. C'est la médiane de la loi exponentielle.",
        {
          steps: [
            "On applique ln des deux côtés. −λt = ln(1/2).",
            "ln(1/2) = −ln 2.",
            "−λt = −ln 2.",
            "On divise par −λ. t = ln(2)/λ.",
          ],
          hint: "Applique ln des deux côtés, puis souviens-toi que ln(1/2) = −ln 2.",
        },
      ),
      vf(
        "ln(0,3) est négatif.",
        true,
        "0,3 est entre 0 et 1, et ln est négatif sur ]0, 1[.",
        {},
      ),
      qcm(
        "Pour U strictement entre 0 et 1, le nombre −ln(U) est",
        ["positif", "négatif", "nul", "entre −1 et 0"],
        0,
        "ln U < 0 car U < 1, donc −ln U > 0. C'est pour ça que −ln(U)/λ fournit une durée positive en simulation.",
      ),
    ],
  ),

  lesson(
    "fn-lim",
    "lim",
    "Limites utiles",
    {
      points: [
        "lim_{x→+∞} f(x) = L veut dire que f(x) se rapproche autant qu'on veut de L quand x devient très grand.",
        "À connaître. Quand x → +∞, e^{−x} → 0, e^{x} → +∞, ln x → +∞ et 1/x^{a} → 0 (a > 0).",
        "Quand x → 0 par la droite (x → 0^{+}), ln x → −∞.",
        "Si |q| < 1, alors q^{n} → 0 quand n → +∞.",
        "L'exponentielle gagne toujours. x^{n}e^{−x} → 0 quand x → +∞, même si x^{n} grandit.",
        "(1 + a/n)^{n} → e^{a} quand n → +∞. Ce n'est pas 1.",
      ],
      example: {
        prompt: "Limite de 1 − e^{−2x} quand x → +∞.",
        steps: [
          "Quand x → +∞, −2x → −∞.",
          "Donc e^{−2x} → 0.",
          "Donc 1 − e^{−2x} → 1 − 0 = 1.",
          "C'est la limite en +∞ d'une fonction de répartition, normal de trouver 1.",
        ],
      },
    },
    [
      num(
        "lim_{x→+∞} 1/x = ?",
        0,
        "On divise 1 par un nombre de plus en plus grand.",
        {},
      ),
      num("lim_{x→+∞} (3 + 2/x) = ?", 3, "2/x → 0, il reste 3.", {}),
      num(
        "lim_{n→+∞} (1/2)^{n} = ?",
        0,
        "|1/2| < 1, donc les puissances tendent vers 0. 1/2, 1/4, 1/8…",
        {},
      ),
      num(
        "lim_{x→+∞} e^{−3x} = ?",
        0,
        "−3x → −∞ et e^{u} → 0 quand u → −∞.",
        {},
      ),
      qcm(
        "lim_{x→0^{+}} ln x = ?",
        ["−∞", "0", "+∞", "1"],
        0,
        "ln x plonge vers −∞ quand x s'approche de 0 par la droite. ln(0,001) ≈ −6,9.",
      ),
      num(
        "lim_{x→+∞} x^{2}e^{−x} = ?",
        0,
        "Croissances comparées, l'exponentielle gagne. Le produit tend vers 0.",
        {
          steps: [
            "x^{2} → +∞ mais e^{−x} → 0.",
            "e^{−x} décroît beaucoup plus vite que x^{2} ne grandit.",
            "Le produit tend vers 0.",
          ],
        },
      ),
      num(
        "lim_{x→+∞} (1 − e^{−x}) = ?",
        1,
        "e^{−x} → 0 donc 1 − e^{−x} → 1.",
        {},
      ),
      qcm(
        "lim_{n→+∞} (1 + 2/n)^{n} = ?",
        ["e^{2}", "1", "+∞", "2"],
        0,
        "C'est la formule (1 + a/n)^{n} → e^{a} avec a = 2. Le piège est de dire 1^{∞} = 1.",
      ),
      num(
        "lim_{x→+∞} (2x + 1)/(x + 3) = ?",
        2,
        "On divise le haut et le bas par x. (2 + 1/x)/(1 + 3/x) → 2/1 = 2.",
        {
          steps: [
            "On divise le haut et le bas par x.",
            "(2x + 1)/(x + 3) = (2 + 1/x)/(1 + 3/x).",
            "1/x → 0 et 3/x → 0.",
            "Limite 2/1 = 2.",
          ],
        },
      ),
      qcm(
        "lim_{n→+∞} (1 − 1/n)^{n} = ?",
        ["e^{−1}", "0", "1", "−e"],
        0,
        "Formule (1 + a/n)^{n} → e^{a} avec a = −1.",
      ),
      num(
        "Calcule [−x e^{−x}]_{0}^{+∞}, c'est-à-dire la limite en +∞ moins la valeur en 0.",
        0,
        "En +∞, −x e^{−x} → 0 (croissances comparées). En 0, −0 × e^{0} = 0. Donc 0 − 0 = 0.",
        {
          steps: [
            "Limite en +∞, −x e^{−x} → 0.",
            "Valeur en 0, −0 × 1 = 0.",
            "0 − 0 = 0. Ce crochet apparaît dans les intégrations par parties.",
          ],
        },
      ),
    ],
  ),
];

const CARDS = [
  card(
    "fn-card-compose",
    "basics",
    "Comment calculer f(g(x)) ?",
    "De l'intérieur vers l'extérieur. On calcule g(x), puis on applique f au résultat.",
  ),
  card(
    "fn-card-indic",
    "basics",
    "Que vaut 1_{[a,b]}(x) ?",
    "1 si x ∈ [a, b], 0 sinon.",
  ),
  card(
    "fn-card-exp",
    "explog",
    "Règles de l'exponentielle ?",
    "e^{a+b} = e^{a}e^{b}, e^{−a} = 1/e^{a}, (e^{a})^{b} = e^{ab}, e^{0} = 1, e^{x} > 0.",
  ),
  card(
    "fn-card-ln",
    "explog",
    "Règles du logarithme ?",
    "ln(ab) = ln a + ln b, ln(a/b) = ln a − ln b, ln(a^{n}) = n ln a, ln 1 = 0, ln e = 1.",
  ),
  card(
    "fn-card-inverse",
    "explog",
    "e^{ln x} = ? et ln(e^{x}) = ?",
    "x dans les deux cas (avec x > 0 pour le premier).",
  ),
  card(
    "fn-card-lnsign",
    "explog",
    "Signe de ln x ?",
    "Négatif sur ]0, 1[, nul en 1, positif sur ]1, +∞[.",
  ),
  card(
    "fn-card-limexp",
    "lim",
    "Limites de e^{−x} et e^{x} en +∞ ?",
    "e^{−x} → 0 et e^{x} → +∞.",
  ),
  card(
    "fn-card-limln",
    "lim",
    "Limites de ln x en 0^{+} et en +∞ ?",
    "−∞ en 0^{+}, +∞ en +∞.",
  ),
  card(
    "fn-card-compare",
    "lim",
    "lim_{x→+∞} x^{n}e^{−λx} ? (λ > 0)",
    "0. L'exponentielle gagne toujours.",
  ),
  card("fn-card-euler", "lim", "lim_{n→+∞} (1 + a/n)^{n} ?", "e^{a}."),
];

export const FUNCTIONS_COURSE: Course = {
  chapters: CHAPTERS,
  lessons: LESSONS,
  cards: CARDS,
  math: true,
};
