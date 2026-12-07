import type { Chapter, Course } from "../../../practice/types";
import { card, lesson, num, qcm, vf } from "../build";

/**
 * Calcul et algèbre: the basics that every probability exercise uses
 * (fractions, powers, expanding, equations, inequalities, sums). Original
 * exercises, from very easy to exam level, each with a worked solution.
 */
const CHAPTERS: Chapter[] = [
  {
    id: "frac",
    title: "Fractions",
    summary: "Simplifier, additionner, multiplier et diviser des fractions.",
  },
  {
    id: "pow",
    title: "Puissances et racines",
    summary: "Règles des exposants, puissances négatives et racines carrées.",
  },
  {
    id: "dev",
    title: "Développer et factoriser",
    summary: "Distributivité, identités remarquables et facteur commun.",
  },
  {
    id: "eq",
    title: "Équations",
    summary: "Isoler l'inconnue, produit nul et second degré.",
  },
  {
    id: "ineq",
    title: "Inégalités",
    summary:
      "Le sens qui change ou pas, intervalles, carrés et valeurs absolues.",
  },
  {
    id: "sum",
    title: "Sommes et symbole Σ",
    summary:
      "Lire et calculer une somme, somme des entiers, somme géométrique.",
  },
];

const LESSONS = [
  lesson(
    "alg-frac",
    "frac",
    "Calculer avec des fractions",
    {
      points: [
        "Une fraction a/b, c'est a divisé par b. En haut le numérateur, en bas le dénominateur, qui n'est jamais 0.",
        "Simplifier, c'est diviser le haut et le bas par le même nombre. 6/8 = 3/4 en divisant par 2.",
        "Multiplier, c'est haut × haut et bas × bas. (2/3) × (5/7) = 10/21.",
        "Pour additionner ou soustraire, il faut d'abord le même dénominateur. 1/2 + 1/3 = 3/6 + 2/6 = 5/6.",
        "Diviser par une fraction, c'est multiplier par son inverse. (2/3) ÷ (4/5) = (2/3) × (5/4).",
        "En probabilités, on calcule tout le temps 1 − p. Par exemple 1 − 1/6 = 6/6 − 1/6 = 5/6.",
      ],
      example: {
        prompt: "Calculer 1/4 + 2/3.",
        steps: [
          "On cherche un dénominateur commun. 12 est un multiple de 4 et de 3.",
          "1/4 = 3/12 (on multiplie le haut et le bas par 3).",
          "2/3 = 8/12 (on multiplie le haut et le bas par 4).",
          "On additionne les numérateurs. 3/12 + 8/12 = 11/12.",
          "11 et 12 n'ont aucun diviseur commun, donc 11/12 est déjà simplifiée.",
        ],
      },
    },
    [
      qcm(
        "Quelle est la forme simplifiée de 12/18 ?",
        ["2/3", "4/6", "6/9", "3/4"],
        0,
        "12 et 18 sont tous les deux divisibles par 6. 4/6 et 6/9 valent bien 2/3 mais on peut encore les simplifier.",
        {
          steps: [
            "On cherche le plus grand nombre qui divise 12 et 18. C'est 6.",
            "12 ÷ 6 = 2 et 18 ÷ 6 = 3.",
            "Donc 12/18 = 2/3.",
          ],
          hint: "Cherche le plus grand nombre qui divise à la fois 12 et 18.",
        },
      ),
      num(
        "Calcule 1/2 + 1/3.",
        5 / 6,
        "On met tout sur 6, puis on additionne les numérateurs.",
        {
          shown: "5/6",
          steps: [
            "Dénominateur commun, 6 (multiple de 2 et de 3).",
            "1/2 = 3/6 et 1/3 = 2/6.",
            "3/6 + 2/6 = 5/6.",
          ],
          hint: "Transforme les deux fractions pour qu'elles aient 6 en bas.",
        },
      ),
      num(
        "Calcule 3/4 − 1/6.",
        7 / 12,
        "On met tout sur 12, le plus petit multiple commun de 4 et 6.",
        {
          shown: "7/12",
          steps: [
            "12 est un multiple de 4 (4 × 3) et de 6 (6 × 2).",
            "3/4 = 9/12 et 1/6 = 2/12.",
            "9/12 − 2/12 = 7/12.",
          ],
        },
      ),
      num(
        "Calcule (2/3) × (9/4).",
        3 / 2,
        "Haut × haut, bas × bas, puis on simplifie.",
        {
          shown: "3/2",
          steps: [
            "Numérateur, 2 × 9 = 18. Dénominateur, 3 × 4 = 12.",
            "18/12, on divise le haut et le bas par 6.",
            "18/12 = 3/2 (soit 1,5).",
          ],
        },
      ),
      num(
        "Calcule (3/5) ÷ (9/10).",
        2 / 3,
        "Diviser par 9/10, c'est multiplier par 10/9.",
        {
          shown: "2/3",
          steps: [
            "(3/5) ÷ (9/10) = (3/5) × (10/9).",
            "= 30/45.",
            "On divise le haut et le bas par 15. 30/45 = 2/3.",
          ],
          hint: "Retourne la deuxième fraction et multiplie.",
        },
      ),
      num(
        "Calcule 1 − 3/8.",
        5 / 8,
        "1 = 8/8, donc 1 − 3/8 = 5/8. C'est le calcul d'une probabilité contraire.",
        {
          shown: "5/8",
          steps: ["On écrit 1 = 8/8.", "8/8 − 3/8 = 5/8."],
        },
      ),
      num(
        "On lance deux dés. Chaque dé fait 6 avec la probabilité 1/6. Calcule (1/6) × (1/6).",
        1 / 36,
        "1 × 1 = 1 en haut, 6 × 6 = 36 en bas.",
        {
          shown: "1/36",
          steps: ["Haut, 1 × 1 = 1.", "Bas, 6 × 6 = 36.", "Résultat 1/36."],
        },
      ),
      qcm(
        "Quelle fraction est la plus grande ?",
        ["3/5", "5/8", "7/12", "2/3"],
        3,
        "En décimal, 3/5 = 0,6, 5/8 = 0,625, 7/12 ≈ 0,583 et 2/3 ≈ 0,667.",
        {
          steps: [
            "On divise le haut par le bas pour chaque fraction.",
            "3/5 = 0,6. 5/8 = 0,625. 7/12 ≈ 0,583. 2/3 ≈ 0,667.",
            "La plus grande est 2/3.",
          ],
        },
      ),
      num(
        "Calcule (1/2)^{3}.",
        1 / 8,
        "(1/2)^{3} = (1/2) × (1/2) × (1/2) = 1/8. C'est la probabilité de faire trois piles de suite.",
        {
          shown: "1/8",
          steps: [
            "(1/2)^{3} veut dire (1/2) × (1/2) × (1/2).",
            "Haut, 1 × 1 × 1 = 1. Bas, 2 × 2 × 2 = 8.",
            "Résultat 1/8.",
          ],
        },
      ),
      num(
        "Calcule (1/3 + 1/6) × 4.",
        2,
        "On calcule d'abord la parenthèse, 1/3 + 1/6 = 1/2, puis 1/2 × 4 = 2.",
        {
          steps: [
            "Parenthèse d'abord. 1/3 = 2/6, donc 1/3 + 1/6 = 2/6 + 1/6 = 3/6.",
            "3/6 = 1/2.",
            "(1/2) × 4 = 4/2 = 2.",
          ],
        },
      ),
      vf(
        "1/(2 + 3) = 1/2 + 1/3 ?",
        false,
        "1/(2 + 3) = 1/5 = 0,2 alors que 1/2 + 1/3 = 5/6 ≈ 0,83. On ne peut pas couper une fraction par son dénominateur.",
        {
          steps: [
            "À gauche, 2 + 3 = 5, donc 1/5.",
            "À droite, 1/2 + 1/3 = 5/6.",
            "1/5 ≠ 5/6. En revanche (a + b)/c = a/c + b/c est toujours vrai.",
          ],
        },
      ),
    ],
  ),

  lesson(
    "alg-pow",
    "pow",
    "Puissances et racines",
    {
      points: [
        "a^{n} = a × a × … × a, n fois. 2^{3} = 2 × 2 × 2 = 8.",
        "Même base, on additionne les exposants. a^{m} × a^{n} = a^{m+n}.",
        "Même base en division, on soustrait. a^{m}/a^{n} = a^{m−n}.",
        "Puissance d'une puissance, on multiplie. (a^{m})^{n} = a^{m×n}.",
        "a^{0} = 1 et a^{−n} = 1/a^{n}. Par exemple 2^{−3} = 1/8.",
        "√a est le nombre positif dont le carré vaut a, et a^{1/2} = √a. Attention, √(x^{2}) = |x|.",
      ],
      example: {
        prompt: "Simplifier 2^{5} × 2^{−3}.",
        steps: [
          "Même base 2, on additionne les exposants.",
          "5 + (−3) = 2.",
          "Donc 2^{5} × 2^{−3} = 2^{2} = 4.",
        ],
      },
    },
    [
      num("Calcule 3^{4}.", 81, "3^{4} = 3 × 3 × 3 × 3 = 81.", {
        steps: ["3 × 3 = 9.", "9 × 3 = 27.", "27 × 3 = 81."],
      }),
      num(
        "Calcule 2^{−2}.",
        1 / 4,
        "Une puissance négative, c'est l'inverse. 2^{−2} = 1/2^{2} = 1/4.",
        {
          shown: "1/4",
          steps: ["2^{−2} = 1/2^{2}.", "2^{2} = 4.", "Donc 2^{−2} = 1/4."],
        },
      ),
      num("Calcule 5^{0}.", 1, "Tout nombre non nul à la puissance 0 vaut 1.", {
        steps: [
          "5^{0} = 5^{1−1} = 5/5 = 1. C'est pour ça que la règle a^{0} = 1 tient.",
        ],
      }),
      qcm(
        "x^{3} × x^{4} = ?",
        ["x^{7}", "x^{12}", "2x^{7}", "x^{34}"],
        0,
        "Même base, on additionne les exposants. 3 + 4 = 7.",
        {
          steps: [
            "x^{3} = x × x × x et x^{4} = x × x × x × x.",
            "En tout, on multiplie 7 fois x.",
            "x^{3} × x^{4} = x^{7}.",
          ],
        },
      ),
      qcm(
        "(x^{2})^{5} = ?",
        ["x^{7}", "x^{10}", "x^{25}", "5x^{2}"],
        1,
        "Puissance d'une puissance, on multiplie les exposants. 2 × 5 = 10.",
      ),
      qcm(
        "x^{6}/x^{2} = ?",
        ["x^{3}", "x^{4}", "x^{8}", "x^{12}"],
        1,
        "En division, on soustrait les exposants. 6 − 2 = 4. Piège, ce n'est pas 6 ÷ 2.",
      ),
      num("Calcule √49.", 7, "7 × 7 = 49 et 7 est positif.", {}),
      num("Calcule √(1/4).", 1 / 2, "(1/2) × (1/2) = 1/4, donc √(1/4) = 1/2.", {
        shown: "1/2",
        steps: ["√(1/4) = √1/√4.", "= 1/2."],
      }),
      num(
        "Calcule 9^{1/2}.",
        3,
        "La puissance 1/2, c'est la racine carrée. √9 = 3.",
        {},
      ),
      vf(
        "√(a + b) = √a + √b pour tous a, b positifs.",
        false,
        "Contre-exemple. √(9 + 16) = √25 = 5 alors que √9 + √16 = 3 + 4 = 7.",
        {
          steps: [
            "On teste avec a = 9 et b = 16.",
            "√(9 + 16) = √25 = 5.",
            "√9 + √16 = 3 + 4 = 7.",
            "5 ≠ 7, donc la formule est fausse.",
          ],
        },
      ),
      num(
        "Calcule (1 − 0,2)^{2}.",
        0.64,
        "1 − 0,2 = 0,8 puis 0,8 × 0,8 = 0,64.",
        {
          shown: "0,64",
          steps: [
            "Parenthèse d'abord. 1 − 0,2 = 0,8.",
            "0,8^{2} = 0,8 × 0,8 = 0,64.",
          ],
        },
      ),
      qcm(
        "1/x^{3} s'écrit aussi",
        ["x^{−3}", "x^{3}", "−x^{3}", "x^{1/3}"],
        0,
        "Par définition, a^{−n} = 1/a^{n}. Cette écriture sert pour dériver ou intégrer 1/x^{3}.",
      ),
    ],
  ),

  lesson(
    "alg-dev",
    "dev",
    "Développer et factoriser",
    {
      points: [
        "Développer, c'est transformer un produit en somme. k(a + b) = ka + kb.",
        "Double distributivité. (a + b)(c + d) = ac + ad + bc + bd, chaque terme de la première parenthèse multiplie chaque terme de la seconde.",
        "Identités remarquables. (a + b)^{2} = a^{2} + 2ab + b^{2}, (a − b)^{2} = a^{2} − 2ab + b^{2}, (a + b)(a − b) = a^{2} − b^{2}.",
        "Factoriser, c'est l'inverse. On repère un facteur commun. 3x + 6 = 3(x + 2).",
      ],
      example: {
        prompt: "Développer (x + 3)^{2}.",
        steps: [
          "C'est (a + b)^{2} avec a = x et b = 3.",
          "a^{2} = x^{2}. 2ab = 2 × x × 3 = 6x. b^{2} = 9.",
          "Donc (x + 3)^{2} = x^{2} + 6x + 9.",
          "Piège classique, ce n'est pas x^{2} + 9.",
        ],
      },
    },
    [
      qcm(
        "Développe 4(x − 2).",
        ["4x − 8", "4x − 2", "x − 8", "4x + 8"],
        0,
        "Le 4 multiplie les deux termes. 4 × x = 4x et 4 × (−2) = −8.",
      ),
      qcm(
        "Développe (x + 2)(x + 5).",
        ["x^{2} + 7x + 10", "x^{2} + 10", "x^{2} + 10x + 7", "2x + 7"],
        0,
        "x × x + x × 5 + 2 × x + 2 × 5 = x^{2} + 5x + 2x + 10.",
        {
          steps: [
            "x × x = x^{2}.",
            "x × 5 = 5x.",
            "2 × x = 2x.",
            "2 × 5 = 10.",
            "Total, x^{2} + 7x + 10.",
          ],
        },
      ),
      qcm(
        "Développe (x − 4)^{2}.",
        ["x^{2} − 8x + 16", "x^{2} − 16", "x^{2} + 16", "x^{2} − 4x + 16"],
        0,
        "(a − b)^{2} = a^{2} − 2ab + b^{2} avec a = x et b = 4.",
        {
          steps: [
            "a^{2} = x^{2}.",
            "2ab = 2 × x × 4 = 8x.",
            "b^{2} = 16.",
            "x^{2} − 8x + 16.",
          ],
        },
      ),
      qcm(
        "Développe (2x + 1)(2x − 1).",
        ["4x^{2} − 1", "4x^{2} + 1", "2x^{2} − 1", "4x^{2} − 4x − 1"],
        0,
        "(a + b)(a − b) = a^{2} − b^{2} avec a = 2x et b = 1. (2x)^{2} = 4x^{2}.",
      ),
      qcm(
        "Factorise 5x + 15.",
        ["5(x + 3)", "5(x + 15)", "x(5 + 15)", "15(x + 5)"],
        0,
        "15 = 5 × 3, donc 5 est commun. 5x + 15 = 5 × x + 5 × 3 = 5(x + 3).",
      ),
      qcm(
        "Factorise x^{2} − 9.",
        ["(x − 3)(x + 3)", "(x − 3)^{2}", "(x − 9)(x + 1)", "x(x − 9)"],
        0,
        "x^{2} − 9 = x^{2} − 3^{2}, c'est a^{2} − b^{2} = (a − b)(a + b).",
      ),
      qcm(
        "Factorise x^{2} + 3x.",
        ["x(x + 3)", "3x(x + 1)", "(x + 3)^{2}", "x^{2}(1 + 3)"],
        0,
        "x est commun aux deux termes. x^{2} = x × x et 3x = x × 3.",
      ),
      qcm(
        "Développe (1 − p)^{2}.",
        ["1 − 2p + p^{2}", "1 − p^{2}", "1 + p^{2}", "1 − 2p − p^{2}"],
        0,
        "(a − b)^{2} avec a = 1 et b = p. Ce calcul revient dans la variance de la loi de Bernoulli.",
      ),
      num(
        "Si x = 3, combien vaut (x + 1)^{2} − x^{2} ?",
        7,
        "(x + 1)^{2} − x^{2} = 2x + 1 après développement. Avec x = 3, on trouve 7.",
        {
          steps: [
            "Directement, (3 + 1)^{2} − 3^{2} = 16 − 9 = 7.",
            "Ou en développant d'abord, x^{2} + 2x + 1 − x^{2} = 2x + 1 = 7.",
          ],
        },
      ),
      qcm(
        "Factorise λe^{−λx} − λ^{2}x e^{−λx} par λe^{−λx}.",
        ["λe^{−λx}(1 − λx)", "λe^{−λx}(1 − x)", "λ(1 − λx)", "e^{−λx}(λ − x)"],
        0,
        "λ^{2}x e^{−λx} = λe^{−λx} × λx. On sort λe^{−λx} des deux termes.",
        {
          steps: [
            "Premier terme, λe^{−λx} = λe^{−λx} × 1.",
            "Second terme, λ^{2}x e^{−λx} = λe^{−λx} × λx.",
            "Donc la différence vaut λe^{−λx}(1 − λx).",
          ],
        },
      ),
      vf(
        "(a + b)^{2} = a^{2} + b^{2}",
        false,
        "Il manque le double produit 2ab. Exemple, (1 + 2)^{2} = 9 alors que 1^{2} + 2^{2} = 5.",
      ),
    ],
  ),

  lesson(
    "alg-eq",
    "eq",
    "Résoudre une équation",
    {
      points: [
        "On peut ajouter ou retirer le même nombre des deux côtés.",
        "On peut multiplier ou diviser les deux côtés par le même nombre non nul.",
        "Le but, isoler l'inconnue. 3x + 2 = 11 donne 3x = 9 puis x = 3.",
        "Produit nul. A × B = 0 exactement quand A = 0 ou B = 0.",
        "Second degré ax^{2} + bx + c = 0. On calcule Δ = b^{2} − 4ac. Si Δ > 0, deux solutions (−b − √Δ)/(2a) et (−b + √Δ)/(2a). Si Δ = 0, une seule, −b/(2a). Si Δ < 0, aucune solution réelle.",
        "On vérifie toujours en remplaçant x par la solution trouvée.",
      ],
      example: {
        prompt: "Résoudre 2x − 5 = 7.",
        steps: [
          "On ajoute 5 des deux côtés. 2x = 12.",
          "On divise les deux côtés par 2. x = 6.",
          "Vérification, 2 × 6 − 5 = 7. C'est juste.",
        ],
      },
    },
    [
      num("Résous 4x + 3 = 19.", 4, "4x = 16 donc x = 4.", {
        steps: [
          "On retire 3. 4x = 16.",
          "On divise par 4. x = 4.",
          "Vérification, 4 × 4 + 3 = 19.",
        ],
      }),
      num("Résous 5 − 2x = 1.", 2, "−2x = −4 donc x = 2.", {
        steps: [
          "On retire 5 des deux côtés. −2x = −4.",
          "On divise par −2. x = 2.",
          "Vérification, 5 − 2 × 2 = 1.",
        ],
      }),
      num("Résous x/3 = 4.", 12, "On multiplie les deux côtés par 3.", {}),
      num("Résous 3(x − 1) = 2x + 4.", 7, "3x − 3 = 2x + 4 donc x = 7.", {
        steps: [
          "On développe. 3x − 3 = 2x + 4.",
          "On retire 2x. x − 3 = 4.",
          "On ajoute 3. x = 7.",
          "Vérification, 3 × 6 = 18 et 2 × 7 + 4 = 18.",
        ],
      }),
      qcm(
        "Solutions de (x − 2)(x + 5) = 0 ?",
        ["x = 2 ou x = −5", "x = −2 ou x = 5", "x = 2 seulement", "x = 10"],
        0,
        "Produit nul. x − 2 = 0 donne x = 2, x + 5 = 0 donne x = −5.",
      ),
      qcm(
        "Solutions de x^{2} = 16 ?",
        ["x = 4 ou x = −4", "x = 4", "x = 8", "x = 16"],
        0,
        "4^{2} = 16 et (−4)^{2} = 16. Il ne faut pas oublier la solution négative.",
      ),
      num(
        "Pour x^{2} − 5x + 6 = 0, calcule Δ.",
        1,
        "a = 1, b = −5, c = 6. Δ = (−5)^{2} − 4 × 1 × 6 = 25 − 24 = 1.",
        {
          steps: [
            "On lit a = 1, b = −5, c = 6.",
            "b^{2} = (−5)^{2} = 25.",
            "4ac = 4 × 1 × 6 = 24.",
            "Δ = 25 − 24 = 1.",
          ],
          hint: "Δ = b^{2} − 4ac. Attention au signe de b.",
        },
      ),
      qcm(
        "Solutions de x^{2} − 5x + 6 = 0 ?",
        ["x = 2 ou x = 3", "x = −2 ou x = −3", "x = 1 ou x = 6", "Aucune"],
        0,
        "Δ = 1, donc x = (5 − 1)/2 = 2 ou x = (5 + 1)/2 = 3.",
        {
          steps: [
            "Δ = 1 (question précédente), √Δ = 1.",
            "x = (−b − √Δ)/(2a) = (5 − 1)/2 = 2.",
            "x = (−b + √Δ)/(2a) = (5 + 1)/2 = 3.",
            "Vérification, 2^{2} − 5 × 2 + 6 = 0.",
          ],
        },
      ),
      num(
        "Trouve c tel que c × (1 + 2 + 3 + 4) = 1.",
        1 / 10,
        "1 + 2 + 3 + 4 = 10, donc 10c = 1 et c = 1/10. On fait ce calcul pour qu'une loi de probabilité ait une somme égale à 1.",
        { shown: "1/10" },
      ),
      num(
        "Trois probabilités valent p, 2p et 3p, et leur somme vaut 1. Trouve p.",
        1 / 6,
        "p + 2p + 3p = 6p = 1, donc p = 1/6.",
        {
          shown: "1/6",
          steps: ["On additionne. p + 2p + 3p = 6p.", "6p = 1.", "p = 1/6."],
        },
      ),
      qcm(
        "On isole x dans y = 2x + 1. On obtient",
        ["x = (y − 1)/2", "x = y/2 − 1", "x = 2y + 1", "x = (y + 1)/2"],
        0,
        "On retire 1 (y − 1 = 2x) puis on divise par 2. C'est ce qu'on fait pour trouver une fonction réciproque.",
      ),
    ],
  ),

  lesson(
    "alg-ineq",
    "ineq",
    "Inégalités et intervalles",
    {
      points: [
        "Ajouter ou retirer un nombre des deux côtés, le sens ne change pas.",
        "Multiplier ou diviser par un nombre positif, le sens ne change pas.",
        "Multiplier ou diviser par un nombre négatif, le sens s'inverse. ≤ devient ≥.",
        "Intervalles. [a, b] contient a et b. ]a, b[ ne les contient pas. [a, +∞[ veut dire x ≥ a.",
        "Avec a ≥ 0, x^{2} ≤ a veut dire −√a ≤ x ≤ √a. Pas seulement x ≤ √a.",
      ],
      example: {
        prompt: "Résoudre −3x + 6 ≤ 0.",
        steps: [
          "On retire 6. −3x ≤ −6.",
          "On divise par −3, un nombre négatif, donc le sens s'inverse. x ≥ 2.",
          "Solution, x ∈ [2, +∞[.",
        ],
      },
    },
    [
      qcm(
        "Résous x + 4 > 10.",
        ["x > 6", "x < 6", "x > 14", "x ≥ 6"],
        0,
        "On retire 4 des deux côtés. Le sens ne change pas.",
      ),
      qcm(
        "Résous −2x < 8.",
        ["x > −4", "x < −4", "x > 4", "x < 4"],
        0,
        "On divise par −2. Comme −2 est négatif, < devient >. x > −4.",
        {
          steps: [
            "−2x < 8.",
            "On divise par −2 (négatif), le sens s'inverse.",
            "x > 8/(−2) = −4.",
          ],
        },
      ),
      qcm(
        "Résous 3x − 1 ≥ 5.",
        ["x ≥ 2", "x ≤ 2", "x ≥ 4/3", "x ≥ 6"],
        0,
        "3x ≥ 6 puis x ≥ 2.",
      ),
      qcm(
        "Quel intervalle correspond à 0 < x ≤ 1 ?",
        ["]0, 1]", "[0, 1]", "]0, 1[", "[0, 1["],
        0,
        "0 est exclu (crochet tourné vers l'extérieur), 1 est inclus.",
      ),
      qcm(
        "x^{2} ≤ 9 équivaut à",
        ["−3 ≤ x ≤ 3", "x ≤ 3", "x ≥ −3", "x ≤ 9"],
        0,
        "x = −5 vérifie x ≤ 3 mais (−5)^{2} = 25 > 9. Il faut aussi x ≥ −3.",
      ),
      vf(
        "Si 0 < a < b, alors 1/a > 1/b.",
        true,
        "La fonction inverse est décroissante sur les positifs, donc elle inverse le sens. Exemple, 2 < 4 et 1/2 > 1/4.",
      ),
      qcm(
        "Résous −y/2 ≤ 3.",
        ["y ≥ −6", "y ≤ −6", "y ≥ 6", "y ≤ 6"],
        0,
        "On multiplie par −2, négatif, donc le sens s'inverse. y ≥ −6.",
      ),
      qcm(
        "Pour une probabilité p entre 0 et 1, que peut-on dire de 1 − p ?",
        [
          "Elle est aussi entre 0 et 1",
          "Elle est négative",
          "Elle dépasse 1",
          "On ne peut rien dire",
        ],
        0,
        "0 ≤ p ≤ 1. On multiplie par −1 (le sens s'inverse) puis on ajoute 1. 0 ≤ 1 − p ≤ 1.",
        {
          steps: [
            "On part de 0 ≤ p ≤ 1.",
            "On multiplie par −1, le sens s'inverse. −1 ≤ −p ≤ 0.",
            "On ajoute 1. 0 ≤ 1 − p ≤ 1.",
          ],
        },
      ),
      vf(
        "Si x ≤ 2, alors x^{2} ≤ 4.",
        false,
        "Contre-exemple, x = −3. On a bien −3 ≤ 2 mais (−3)^{2} = 9 > 4.",
      ),
      qcm(
        "|x − 1| ≤ 2 équivaut à",
        ["−1 ≤ x ≤ 3", "x ≤ 3", "−2 ≤ x ≤ 2", "1 ≤ x ≤ 3"],
        0,
        "|x − 1| ≤ 2 veut dire −2 ≤ x − 1 ≤ 2. On ajoute 1 partout.",
        {
          steps: [
            "|A| ≤ 2 veut dire −2 ≤ A ≤ 2.",
            "−2 ≤ x − 1 ≤ 2.",
            "On ajoute 1. −1 ≤ x ≤ 3.",
          ],
        },
      ),
    ],
  ),

  lesson(
    "alg-sum",
    "sum",
    "Le symbole Σ",
    {
      points: [
        "Σ_{k=1}^{n} a_{k} veut dire a_{1} + a_{2} + … + a_{n}. La lettre k est un compteur, on peut la renommer.",
        "Une constante répétée n fois. Σ_{k=1}^{n} c = n × c.",
        "Linéarité. Σ (a_{k} + b_{k}) = Σ a_{k} + Σ b_{k} et Σ c a_{k} = c Σ a_{k}.",
        "Somme des entiers. Σ_{k=1}^{n} k = n(n + 1)/2.",
        "Somme géométrique. Σ_{k=0}^{n−1} q^{k} = (1 − q^{n})/(1 − q), pour q ≠ 1.",
      ],
      example: {
        prompt: "Calculer Σ_{k=1}^{4} k^{2}.",
        steps: [
          "On écrit les termes un par un, k = 1, 2, 3, 4.",
          "1^{2} + 2^{2} + 3^{2} + 4^{2}.",
          "= 1 + 4 + 9 + 16.",
          "= 30.",
        ],
      },
    },
    [
      num(
        "Calcule Σ_{k=1}^{5} k.",
        15,
        "1 + 2 + 3 + 4 + 5 = 15. Avec la formule, 5 × 6/2 = 15.",
        {},
      ),
      num(
        "Calcule Σ_{k=1}^{10} 3.",
        30,
        "On additionne 3 dix fois. 10 × 3 = 30.",
        {
          hint: "Le terme ne dépend pas de k.",
        },
      ),
      num(
        "Calcule Σ_{k=1}^{100} k.",
        5050,
        "n(n + 1)/2 avec n = 100. 100 × 101/2 = 5050.",
        {},
      ),
      num(
        "Calcule Σ_{k=0}^{3} 2^{k}.",
        15,
        "2^{0} + 2^{1} + 2^{2} + 2^{3} = 1 + 2 + 4 + 8 = 15.",
        {
          steps: ["k part de 0. 2^{0} = 1.", "1 + 2 + 4 + 8 = 15."],
        },
      ),
      num("Calcule Σ_{k=0}^{2} (1/2)^{k}.", 7 / 4, "1 + 1/2 + 1/4 = 7/4.", {
        shown: "7/4",
        steps: [
          "(1/2)^{0} = 1, (1/2)^{1} = 1/2, (1/2)^{2} = 1/4.",
          "4/4 + 2/4 + 1/4 = 7/4.",
        ],
      }),
      num(
        "Avec la formule de la somme géométrique, calcule Σ_{k=0}^{4} 3^{k}.",
        121,
        "(1 − 3^{5})/(1 − 3) = (1 − 243)/(−2) = 121.",
        {
          steps: [
            "q = 3 et il y a 5 termes (k = 0 à 4), donc n = 5.",
            "(1 − 3^{5})/(1 − 3) = (1 − 243)/(−2).",
            "= −242/(−2) = 121.",
            "Vérification, 1 + 3 + 9 + 27 + 81 = 121.",
          ],
        },
      ),
      qcm(
        "Σ_{k=1}^{n} 2k vaut",
        ["n(n + 1)", "2n", "n(n + 1)/2", "n^{2}"],
        0,
        "On sort le 2. 2 × n(n + 1)/2 = n(n + 1).",
      ),
      num(
        "Une loi vérifie P(X = i) = c × i pour i = 1, …, 5. Trouve c pour que la somme des probabilités fasse 1.",
        1 / 15,
        "Σ_{i=1}^{5} c i = c × 15 = 1, donc c = 1/15.",
        {
          shown: "1/15",
          steps: [
            "La somme des probabilités vaut 1. Σ_{i=1}^{5} c × i = 1.",
            "On sort c. c × (1 + 2 + 3 + 4 + 5) = 1.",
            "c × 15 = 1, donc c = 1/15.",
          ],
        },
      ),
      num(
        "P(X = 1) = 1/2, P(X = 2) = 1/4 et P(X = 3) = 1/4. Calcule Σ_{x=1}^{3} x × P(X = x).",
        7 / 4,
        "1 × 1/2 + 2 × 1/4 + 3 × 1/4 = 1/2 + 1/2 + 3/4 = 7/4. C'est l'espérance de X.",
        {
          shown: "7/4",
          steps: [
            "1 × 1/2 = 2/4.",
            "2 × 1/4 = 2/4.",
            "3 × 1/4 = 3/4.",
            "Total 7/4.",
          ],
        },
      ),
      vf(
        "Σ_{k=1}^{n} a_{k} b_{k} = (Σ_{k=1}^{n} a_{k}) × (Σ_{k=1}^{n} b_{k})",
        false,
        "Contre-exemple avec n = 2 et tous les termes à 1. À gauche 1 + 1 = 2, à droite 2 × 2 = 4.",
      ),
    ],
  ),
];

const CARDS = [
  card(
    "alg-card-add",
    "frac",
    "Comment additionner a/b + c/d ?",
    "On met au même dénominateur. a/b + c/d = (ad + cb)/(bd), puis on simplifie.",
  ),
  card(
    "alg-card-mul",
    "frac",
    "Comment multiplier deux fractions ?",
    "Haut × haut et bas × bas. (a/b) × (c/d) = ac/(bd).",
  ),
  card(
    "alg-card-div",
    "frac",
    "Diviser par une fraction ?",
    "C'est multiplier par son inverse. (a/b) ÷ (c/d) = (a/b) × (d/c).",
  ),
  card(
    "alg-card-pow1",
    "pow",
    "a^{m} × a^{n} = ? et a^{m}/a^{n} = ?",
    "a^{m+n} et a^{m−n}.",
  ),
  card(
    "alg-card-pow2",
    "pow",
    "(a^{m})^{n} = ?",
    "a^{m×n}, on multiplie les exposants.",
  ),
  card(
    "alg-card-pow3",
    "pow",
    "a^{0} = ? et a^{−n} = ?",
    "a^{0} = 1 et a^{−n} = 1/a^{n}.",
  ),
  card(
    "alg-card-sqrt",
    "pow",
    "√(x^{2}) = ?",
    "|x|, la valeur absolue, jamais négative.",
  ),
  card(
    "alg-card-id",
    "dev",
    "Les trois identités remarquables ?",
    "(a + b)^{2} = a^{2} + 2ab + b^{2}. (a − b)^{2} = a^{2} − 2ab + b^{2}. (a + b)(a − b) = a^{2} − b^{2}.",
  ),
  card(
    "alg-card-delta",
    "eq",
    "Solutions de ax^{2} + bx + c = 0 ?",
    "Δ = b^{2} − 4ac. Si Δ > 0, x = (−b ± √Δ)/(2a). Si Δ = 0, x = −b/(2a). Si Δ < 0, pas de solution réelle.",
  ),
  card(
    "alg-card-flip",
    "ineq",
    "Quand le sens d'une inégalité change-t-il ?",
    "Quand on multiplie ou divise par un nombre négatif, ou qu'on applique une fonction décroissante.",
  ),
  card("alg-card-sumk", "sum", "Σ_{k=1}^{n} k = ?", "n(n + 1)/2."),
  card(
    "alg-card-geo",
    "sum",
    "Σ_{k=0}^{n−1} q^{k} = ? (q ≠ 1)",
    "(1 − q^{n})/(1 − q).",
  ),
];

export const ALGEBRA_COURSE: Course = {
  chapters: CHAPTERS,
  lessons: LESSONS,
  cards: CARDS,
  math: true,
};
