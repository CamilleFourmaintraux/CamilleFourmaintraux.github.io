import type { Context, Lesson } from "../../../practice/types";
import { lesson, num, ordre, qcm, vf } from "../build";

/** Pairs, densities, usual continuous laws, g(X), min and max, limits. */

const PAIR: Context = {
  tables: [
    {
      name: "Loi du couple (X, Y)",
      columns: ["", "Y = 0", "Y = 1"],
      rows: [
        ["X = 0", "0,1", "0,3"],
        ["X = 1", "0,2", "0,4"],
      ],
    },
  ],
};

export const LESSONS_CONTINUOUS: Lesson[] = [
  lesson(
    "pr-pairs",
    "pairs",
    "Couples, lois marginales et conditionnelles",
    {
      points: [
        "La loi du couple (X, Y) donne P(X = x, Y = y) pour chaque paire de valeurs, rangée dans un tableau à double entrée.",
        "Loi marginale. P(X = x) = Σ_{y} P(X = x, Y = y). On additionne la ligne de x.",
        "X et Y sont indépendantes si P(X = x, Y = y) = P(X = x) P(Y = y) pour toutes les cases. Une seule case fausse suffit à dire non.",
        "Loi conditionnelle. P(X = x | Y = y) = P(X = x, Y = y)/P(Y = y). On divise la colonne de y par son total.",
        "E[X | Y = y] = Σ_{x} x P(X = x | Y = y). Et Σ_{y} E[X | Y = y] P(Y = y) = E[X], c'est l'espérance totale.",
      ],
      example: {
        prompt: "Avec le tableau ci-dessous, P(Y = 0) ?",
        steps: [
          "On additionne la colonne Y = 0.",
          "P(Y = 0) = P(X = 0, Y = 0) + P(X = 1, Y = 0) = 0,1 + 0,2 = 0,3.",
          "De même P(Y = 1) = 0,3 + 0,4 = 0,7, et 0,3 + 0,7 = 1.",
        ],
      },
    },
    [
      num(
        "Calcule P(X = 1).",
        0.6,
        "On additionne la ligne X = 1. 0,2 + 0,4 = 0,6.",
        { shown: "0,6", context: PAIR },
      ),
      num(
        "Calcule P(Y = 1).",
        0.7,
        "On additionne la colonne Y = 1. 0,3 + 0,4 = 0,7.",
        { shown: "0,7", context: PAIR },
      ),
      vf(
        "X et Y sont indépendantes.",
        false,
        "P(X = 0) P(Y = 0) = 0,4 × 0,3 = 0,12, alors que la case vaut 0,1.",
        {
          context: PAIR,
          steps: [
            "P(X = 0) = 0,1 + 0,3 = 0,4 et P(Y = 0) = 0,3.",
            "0,4 × 0,3 = 0,12.",
            "La case (0, 0) vaut 0,1 ≠ 0,12. Pas indépendantes.",
          ],
        },
      ),
      num("Calcule P(X = 1 | Y = 1).", 4 / 7, "0,4/0,7 = 4/7 ≈ 0,571.", {
        shown: "4/7 ≈ 0,571",
        context: PAIR,
        steps: ["P(X = 1, Y = 1) = 0,4.", "P(Y = 1) = 0,7.", "0,4/0,7 = 4/7."],
      }),
      num("Calcule E[X].", 0.6, "X vaut 0 ou 1, donc E[X] = P(X = 1) = 0,6.", {
        shown: "0,6",
        context: PAIR,
      }),
      num(
        "Calcule E[X | Y = 0].",
        2 / 3,
        "P(X = 1 | Y = 0) = 0,2/0,3 = 2/3, donc E[X | Y = 0] = 0 × 1/3 + 1 × 2/3 = 2/3.",
        {
          shown: "2/3",
          context: PAIR,
          steps: [
            "Colonne Y = 0, total 0,3.",
            "P(X = 0 | Y = 0) = 0,1/0,3 = 1/3 et P(X = 1 | Y = 0) = 0,2/0,3 = 2/3.",
            "E[X | Y = 0] = 0 × 1/3 + 1 × 2/3 = 2/3.",
          ],
        },
      ),
      num(
        "Calcule E[XY].",
        0.4,
        "XY vaut 1 seulement quand X = 1 et Y = 1. E[XY] = 1 × 0,4 = 0,4.",
        { shown: "0,4", context: PAIR },
      ),
      num(
        "Vérifie l'espérance totale. Calcule E[X | Y = 0] P(Y = 0) + E[X | Y = 1] P(Y = 1).",
        0.6,
        "2/3 × 0,3 + 4/7 × 0,7 = 0,2 + 0,4 = 0,6. On retrouve E[X].",
        { shown: "0,6", context: PAIR },
      ),
      num(
        "Deux dés indépendants. P(premier = 2 et second = 5) ?",
        1 / 36,
        "Indépendance. 1/6 × 1/6 = 1/36.",
        { shown: "1/36" },
      ),
      qcm(
        "Si P(X = x, Y = y) = c × u(x) × v(y) pour toutes les valeurs, alors",
        [
          "X et Y sont indépendantes",
          "X = Y",
          "X et Y ont la même loi",
          "On ne peut rien dire",
        ],
        0,
        "Une loi de couple qui se factorise en une partie en x et une partie en y donne des variables indépendantes.",
      ),
    ],
  ),

  lesson(
    "pr-dens1",
    "dens",
    "Densité et fonction de répartition",
    {
      points: [
        "Une variable à densité prend ses valeurs dans un intervalle (une durée, une taille). Sa densité f est positive et ∫_{−∞}^{+∞} f(x) dx = 1.",
        "P(a ≤ X ≤ b) = ∫_{a}^{b} f(x) dx, l'aire sous la densité entre a et b.",
        "P(X = a) = 0 pour tout a. Donc ≤ ou < ne change rien.",
        "Fonction de répartition. F(x) = P(X ≤ x) = ∫_{−∞}^{x} f(t) dt. Elle croît de 0 à 1.",
        "f = F′. On dérive F pour retrouver la densité.",
        "Une densité peut dépasser 1. C'est l'aire totale qui vaut 1, pas la hauteur.",
      ],
      example: {
        prompt:
          "f(x) = 2x sur [0, 1] et 0 ailleurs. Vérifier que c'est une densité, puis calculer P(X ≤ 1/2).",
        steps: [
          "f(x) ≥ 0 sur [0, 1].",
          "∫_{0}^{1} 2x dx = [x^{2}]_{0}^{1} = 1. C'est bien une densité.",
          "P(X ≤ 1/2) = ∫_{0}^{1/2} 2x dx = [x^{2}]_{0}^{1/2} = 1/4.",
        ],
      },
    },
    [
      num(
        "f(x) = c sur [0, 5] et 0 ailleurs. Trouve c.",
        1 / 5,
        "∫_{0}^{5} c dx = 5c = 1, donc c = 1/5.",
        { shown: "1/5" },
      ),
      num(
        "f(x) = c x^{2} sur [0, 3] et 0 ailleurs. Trouve c.",
        1 / 9,
        "∫_{0}^{3} x^{2} dx = 27/3 = 9, donc 9c = 1 et c = 1/9.",
        {
          shown: "1/9",
          steps: [
            "On impose ∫_{0}^{3} c x^{2} dx = 1.",
            "∫_{0}^{3} x^{2} dx = [x^{3}/3]_{0}^{3} = 27/3 = 9.",
            "c × 9 = 1, donc c = 1/9.",
          ],
          hint: "L'intégrale de la densité doit valoir 1.",
        },
      ),
      num(
        "f(x) = 3x^{2} sur [0, 1]. P(X ≤ 1/2) ?",
        1 / 8,
        "∫_{0}^{1/2} 3x^{2} dx = [x^{3}]_{0}^{1/2} = 1/8.",
        { shown: "1/8" },
      ),
      num("f(x) = 3x^{2} sur [0, 1]. P(X > 1/2) ?", 7 / 8, "1 − 1/8 = 7/8.", {
        shown: "7/8",
      }),
      num(
        "X a une densité. P(X = 2) ?",
        0,
        "Pour une variable à densité, un point isolé a toujours une probabilité nulle.",
        {},
      ),
      qcm(
        "f(x) = 3x^{2} sur [0, 1]. F(x) pour x ∈ [0, 1] ?",
        ["x^{3}", "6x", "3x^{3}", "x^{3}/3"],
        0,
        "F(x) = ∫_{0}^{x} 3t^{2} dt = [t^{3}]_{0}^{x} = x^{3}.",
      ),
      qcm(
        "F(x) = 1 − e^{−5x} pour x ≥ 0 et 0 sinon. Densité ?",
        ["5e^{−5x} pour x ≥ 0", "e^{−5x}", "−5e^{−5x}", "1 − 5e^{−5x}"],
        0,
        "f = F′. (1 − e^{−5x})′ = 5e^{−5x}. C'est la loi exponentielle de paramètre 5.",
      ),
      vf(
        "Une densité ne dépasse jamais 1.",
        false,
        "f(x) = 2 sur [0, 1/2] est une densité qui vaut 2. Son aire vaut 2 × 1/2 = 1.",
      ),
      num(
        "f(x) = 3/x^{4} pour x > 1 et 0 sinon. P(X > 2) ?",
        1 / 8,
        "∫_{2}^{+∞} 3/x^{4} dx = [−1/x^{3}]_{2}^{+∞} = 1/8.",
        {
          shown: "1/8",
          steps: [
            "Primitive de 3x^{−4}, −x^{−3} = −1/x^{3}.",
            "En +∞, 0. En 2, −1/8.",
            "0 − (−1/8) = 1/8.",
          ],
        },
      ),
      num(
        "F(x) = x^{2} sur [0, 1]. P(0,5 < X ≤ 0,8) ?",
        0.39,
        "F(0,8) − F(0,5) = 0,64 − 0,25 = 0,39.",
        {
          shown: "0,39",
          hint: "P(a < X ≤ b) = F(b) − F(a).",
        },
      ),
      qcm(
        "Vers quoi tend F(x) quand x → +∞ ?",
        ["1", "0", "+∞", "f(x)"],
        0,
        "P(X ≤ x) tend vers P(X < +∞) = 1.",
      ),
    ],
  ),

  lesson(
    "pr-dens2",
    "dens",
    "Espérance et variance avec une densité",
    {
      points: [
        "E[X] = ∫ x f(x) dx. Même idée que Σ x P(X = x), avec une intégrale à la place de la somme.",
        "Transfert. E[g(X)] = ∫ g(x) f(x) dx. Par exemple E[X^{2}] = ∫ x^{2} f(x) dx.",
        "Var(X) = E[X^{2}] − (E[X])^{2}, comme dans le cas discret.",
        "On n'intègre que là où f n'est pas nulle.",
        "Une espérance peut être infinie, quand l'intégrale diverge.",
      ],
      example: {
        prompt: "f(x) = 2x sur [0, 1]. Calculer E[X] et Var(X).",
        steps: [
          "E[X] = ∫_{0}^{1} x × 2x dx = ∫_{0}^{1} 2x^{2} dx = [2x^{3}/3]_{0}^{1} = 2/3.",
          "E[X^{2}] = ∫_{0}^{1} x^{2} × 2x dx = ∫_{0}^{1} 2x^{3} dx = [x^{4}/2]_{0}^{1} = 1/2.",
          "Var(X) = 1/2 − (2/3)^{2} = 1/2 − 4/9 = 9/18 − 8/18 = 1/18.",
        ],
      },
    },
    [
      num(
        "X uniforme sur [0, 1] (f = 1 sur [0, 1]). E[X] ?",
        1 / 2,
        "∫_{0}^{1} x dx = 1/2.",
        { shown: "1/2" },
      ),
      num(
        "X uniforme sur [0, 1]. E[X^{2}] ?",
        1 / 3,
        "∫_{0}^{1} x^{2} dx = 1/3.",
        { shown: "1/3" },
      ),
      num(
        "X uniforme sur [0, 1]. Var(X) ?",
        1 / 12,
        "1/3 − (1/2)^{2} = 1/3 − 1/4 = 1/12.",
        {
          shown: "1/12",
          steps: [
            "E[X^{2}] = 1/3 et E[X] = 1/2.",
            "(1/2)^{2} = 1/4.",
            "1/3 − 1/4 = 4/12 − 3/12 = 1/12.",
          ],
        },
      ),
      num(
        "f(x) = 3x^{2} sur [0, 1]. E[X] ?",
        3 / 4,
        "∫_{0}^{1} 3x^{3} dx = [3x^{4}/4]_{0}^{1} = 3/4.",
        { shown: "3/4" },
      ),
      num(
        "f(x) = 3x^{2} sur [0, 1]. E[X^{2}] ?",
        3 / 5,
        "∫_{0}^{1} 3x^{4} dx = [3x^{5}/5]_{0}^{1} = 3/5.",
        { shown: "3/5" },
      ),
      num(
        "f(x) = 3x^{2} sur [0, 1]. Var(X) ?",
        3 / 80,
        "3/5 − (3/4)^{2} = 3/5 − 9/16 = 48/80 − 45/80 = 3/80.",
        {
          shown: "3/80",
          tolerance: 0.0001,
          steps: [
            "E[X^{2}] = 3/5 et E[X] = 3/4.",
            "(3/4)^{2} = 9/16.",
            "Dénominateur commun 80. 3/5 = 48/80 et 9/16 = 45/80.",
            "48/80 − 45/80 = 3/80.",
          ],
        },
      ),
      num(
        "f(x) = 3/x^{4} pour x > 1. E[X] ?",
        3 / 2,
        "∫_{1}^{+∞} x × 3/x^{4} dx = ∫_{1}^{+∞} 3/x^{3} dx = [−3/(2x^{2})]_{1}^{+∞} = 3/2.",
        {
          shown: "3/2",
          steps: [
            "x × 3/x^{4} = 3/x^{3} = 3x^{−3}.",
            "Primitive, 3x^{−2}/(−2) = −3/(2x^{2}).",
            "En +∞, 0. En 1, −3/2.",
            "0 − (−3/2) = 3/2.",
          ],
        },
      ),
      num(
        "f(x) = 3/x^{4} pour x > 1. E[X^{2}] ?",
        3,
        "∫_{1}^{+∞} 3/x^{2} dx = [−3/x]_{1}^{+∞} = 3.",
        {},
      ),
      num(
        "f(x) = 3/x^{4} pour x > 1. Var(X) ?",
        3 / 4,
        "3 − (3/2)^{2} = 3 − 9/4 = 3/4.",
        { shown: "3/4" },
      ),
      qcm(
        "f(x) = 1/x^{2} pour x > 1. E[X] ?",
        ["+∞, l'intégrale diverge", "1", "2", "1/2"],
        0,
        "∫_{1}^{+∞} x × 1/x^{2} dx = ∫_{1}^{+∞} 1/x dx = +∞.",
      ),
      num(
        "X uniforme sur [0, 1]. E[e^{X}] ? (à 0,01 près)",
        Math.E - 1,
        "Transfert. ∫_{0}^{1} e^{x} dx = e − 1 ≈ 1,72.",
        {
          shown: "e − 1 ≈ 1,72",
          tolerance: 0.01,
        },
      ),
    ],
  ),

  lesson(
    "pr-claws",
    "claws",
    "Lois continues usuelles",
    {
      points: [
        "Uniforme U([a, b]). f = 1/(b − a) sur [a, b]. Pour [c, d] dans [a, b], P(c ≤ X ≤ d) = (d − c)/(b − a). E = (a + b)/2 et Var = (b − a)^{2}/12.",
        "Exponentielle E(λ). f(x) = λe^{−λx} pour x ≥ 0. F(x) = 1 − e^{−λx} et P(X > x) = e^{−λx}. E = 1/λ et Var = 1/λ^{2}. Sans mémoire.",
        "Normale N(μ, σ^{2}). Courbe en cloche centrée en μ et d'écart type σ. E = μ et Var = σ^{2}.",
        "On se ramène à N(0, 1) avec Z = (X − μ)/σ. Pour Z ∼ N(0, 1), P(−1,96 ≤ Z ≤ 1,96) ≈ 0,95.",
        "Si X ∼ N(μ, σ^{2}), alors aX + b ∼ N(aμ + b, a^{2}σ^{2}).",
      ],
      example: {
        prompt: "X ∼ E(2). Calculer P(X > 1).",
        steps: [
          "Pour la loi exponentielle, P(X > x) = e^{−λx}.",
          "Ici λ = 2 et x = 1. P(X > 1) = e^{−2}.",
          "e^{−2} ≈ 0,135.",
        ],
      },
    },
    [
      num(
        "X ∼ U([2, 6]). P(X ≤ 3) ?",
        1 / 4,
        "Longueur de [2, 3] sur longueur de [2, 6]. 1/4.",
        { shown: "1/4" },
      ),
      num("X ∼ U([2, 6]). E[X] ?", 4, "Le milieu. (2 + 6)/2 = 4.", {}),
      num("X ∼ U([2, 6]). Var(X) ?", 4 / 3, "(6 − 2)^{2}/12 = 16/12 = 4/3.", {
        shown: "4/3",
      }),
      num("X ∼ E(3). E[X] ?", 1 / 3, "1/λ = 1/3.", { shown: "1/3" }),
      num(
        "X ∼ E(0,5). P(X > 2) ? (à 0,001 près)",
        Math.exp(-1),
        "e^{−0,5 × 2} = e^{−1} ≈ 0,368.",
        { shown: "e^{−1} ≈ 0,368", tolerance: 0.001 },
      ),
      num(
        "X ∼ E(1). P(1 < X ≤ 2) ? (à 0,001 près)",
        Math.exp(-1) - Math.exp(-2),
        "F(2) − F(1) = e^{−1} − e^{−2} ≈ 0,233.",
        {
          shown: "e^{−1} − e^{−2} ≈ 0,233",
          tolerance: 0.001,
          steps: [
            "F(x) = 1 − e^{−x}.",
            "F(2) − F(1) = (1 − e^{−2}) − (1 − e^{−1}).",
            "= e^{−1} − e^{−2} ≈ 0,368 − 0,135 = 0,233.",
          ],
        },
      ),
      vf(
        "Si X ∼ E(λ), P(X > s + t | X > s) = P(X > t) pour s, t ≥ 0.",
        true,
        "e^{−λ(s+t)}/e^{−λs} = e^{−λt}. Une ampoule qui a déjà duré s n'est pas « usée ».",
        {},
      ),
      num(
        "X ∼ N(10, 4). E[X] ?",
        10,
        "Dans N(μ, σ^{2}), le premier nombre est l'espérance.",
        {},
      ),
      num(
        "X ∼ N(10, 4). Écart type de X ?",
        2,
        "Le second nombre est la variance σ^{2} = 4, donc σ = 2. Piège classique.",
        {},
      ),
      qcm(
        "X ∼ N(10, 4). Quelle variable suit N(0, 1) ?",
        ["(X − 10)/2", "(X − 10)/4", "X − 10", "(X − 4)/10"],
        0,
        "On retire μ = 10 et on divise par σ = 2, pas par la variance.",
      ),
      num(
        "Z ∼ N(0, 1). P(Z ≤ 0) ?",
        1 / 2,
        "La loi est symétrique autour de 0.",
        { shown: "1/2" },
      ),
      num("X ∼ N(0, 1). E[2X + 3] ?", 3, "2 × 0 + 3 = 3.", {}),
    ],
  ),

  lesson(
    "pr-transf",
    "transf",
    "Trouver la loi de Y = g(X)",
    {
      points: [
        "Méthode de la fonction de répartition, la plus sûre. On écrit F_{Y}(y) = P(Y ≤ y) = P(g(X) ≤ y), on isole X, on utilise la loi de X, puis on dérive.",
        "On commence par chercher les valeurs possibles de Y. En dehors, F_{Y} vaut 0 ou 1.",
        "Isoler X, c'est appliquer les règles des inégalités. Multiplier par un négatif ou appliquer une fonction décroissante inverse le sens.",
        "Cas affine. Si Y = aX + b avec a > 0, F_{Y}(y) = F_{X}((y − b)/a).",
        "Grand classique. Si U ∼ U([0, 1]), alors −ln(U)/λ ∼ E(λ).",
      ],
      example: {
        prompt: "U ∼ U([0, 1]) et Y = −ln U. Trouver la loi de Y.",
        steps: [
          "U ∈ ]0, 1[, donc ln U < 0 et Y > 0. Pour y ≤ 0, F_{Y}(y) = 0.",
          "Pour y > 0, F_{Y}(y) = P(−ln U ≤ y).",
          "On multiplie par −1, le sens s'inverse. P(ln U ≥ −y).",
          "On applique exp, croissante, le sens reste. P(U ≥ e^{−y}).",
          "U uniforme, P(U ≥ t) = 1 − t pour t ∈ [0, 1]. Donc F_{Y}(y) = 1 − e^{−y}.",
          "C'est la loi exponentielle de paramètre 1, de densité e^{−y} pour y > 0.",
        ],
      },
    },
    [
      ordre(
        "Remets dans l'ordre la méthode de la fonction de répartition.",
        [
          "Trouver les valeurs possibles de Y",
          "Écrire F_{Y}(y) = P(Y ≤ y) = P(g(X) ≤ y)",
          "Isoler X dans l'inégalité",
          "Calculer cette probabilité avec la loi de X",
          "Dériver F_{Y} pour obtenir la densité",
        ],
        "Valeurs possibles, définition de F_{Y}, isoler X, loi de X, puis dérivée.",
      ),
      qcm(
        "X ∼ U([0, 1]) et Y = 2X + 1. Loi de Y ?",
        ["U([1, 3])", "U([0, 2])", "U([1, 2])", "E(2)"],
        0,
        "X ∈ [0, 1] donne 2X + 1 ∈ [1, 3], et une fonction affine garde l'uniformité.",
      ),
      qcm(
        "U ∼ U([0, 1]). Pour y ∈ [0, 1], P(U^{2} ≤ y) = ?",
        ["√y", "y^{2}", "y", "1 − √y"],
        0,
        "U ≥ 0, donc U^{2} ≤ y équivaut à U ≤ √y, de probabilité √y.",
        {
          steps: [
            "U est positif, donc U^{2} ≤ y ⟺ U ≤ √y.",
            "U uniforme sur [0, 1], P(U ≤ t) = t.",
            "Donc P(U^{2} ≤ y) = √y.",
          ],
        },
      ),
      qcm(
        "Donc la densité de U^{2} sur ]0, 1] est",
        ["1/(2√y)", "2y", "√y", "1"],
        0,
        "On dérive F(y) = √y. (√y)′ = 1/(2√y).",
      ),
      qcm(
        "U ∼ U([0, 1]) et Y = −ln(U)/3. Loi de Y ?",
        ["E(3)", "E(1/3)", "U([0, 3])", "N(0, 3)"],
        0,
        "P(Y ≤ y) = P(U ≥ e^{−3y}) = 1 − e^{−3y}. C'est E(3).",
        {
          steps: [
            "Pour y > 0, P(−ln(U)/3 ≤ y) = P(−ln U ≤ 3y).",
            "= P(ln U ≥ −3y) (on multiplie par −1).",
            "= P(U ≥ e^{−3y}) (exp est croissante).",
            "= 1 − e^{−3y}. On reconnaît F de E(3).",
          ],
        },
      ),
      qcm(
        "X ∼ E(1) et W = X^{2}. Pour w > 0, F_{W}(w) = ?",
        ["1 − e^{−√w}", "1 − e^{−w^{2}}", "1 − e^{−w}", "√(1 − e^{−w})"],
        0,
        "X ≥ 0, donc X^{2} ≤ w ⟺ X ≤ √w. Puis F_{X}(√w) = 1 − e^{−√w}.",
        {
          steps: [
            "W ≥ 0. Pour w > 0, F_{W}(w) = P(X^{2} ≤ w).",
            "X est positif, donc X^{2} ≤ w ⟺ X ≤ √w.",
            "P(X ≤ √w) = F_{X}(√w) = 1 − e^{−√w}.",
          ],
          hint: "X est positif, tu peux prendre la racine des deux côtés sans souci.",
        },
      ),
      qcm(
        "Et la densité de W pour w > 0 ?",
        ["e^{−√w}/(2√w)", "e^{−√w}", "2w e^{−w^{2}}", "e^{−w}/(2√w)"],
        0,
        "On dérive 1 − e^{−√w}. L'intérieur −√w a pour dérivée −1/(2√w). Donc la dérivée vaut e^{−√w}/(2√w).",
      ),
      qcm(
        "U ∼ U([0, 1]) et Y = ln(U). Valeurs possibles de Y ?",
        ["]−∞, 0[", "]0, +∞[", "[0, 1]", "ℝ"],
        0,
        "ln est négatif sur ]0, 1[ et tend vers −∞ en 0.",
      ),
      qcm(
        "Pour y < 0, P(ln U ≤ y) = ?",
        ["e^{y}", "1 − e^{y}", "−y", "e^{−y}"],
        0,
        "ln U ≤ y ⟺ U ≤ e^{y}, de probabilité e^{y}. La densité de ln U est e^{y} sur ]−∞, 0[.",
        {
          steps: [
            "exp est croissante, ln U ≤ y ⟺ U ≤ e^{y}.",
            "e^{y} est entre 0 et 1 pour y < 0.",
            "P(U ≤ e^{y}) = e^{y}.",
          ],
        },
      ),
      qcm(
        "X ∼ N(0, 1). Loi de 3X + 2 ?",
        ["N(2, 9)", "N(2, 3)", "N(3, 2)", "N(0, 9)"],
        0,
        "aX + b ∼ N(aμ + b, a^{2}σ^{2}) = N(2, 9).",
      ),
      vf(
        "P(−X ≤ y) = P(X ≤ −y).",
        false,
        "On multiplie par −1, le sens s'inverse. P(−X ≤ y) = P(X ≥ −y).",
      ),
    ],
  ),

  lesson(
    "pr-minmax",
    "minmax",
    "Minimum et maximum",
    {
      points: [
        "Maximum. max(X, Y) ≤ z veut dire X ≤ z et Y ≤ z. Avec l'indépendance, F_{max}(z) = F_{X}(z) × F_{Y}(z).",
        "Minimum. min(X, Y) > z veut dire X > z et Y > z. Avec l'indépendance, P(min > z) = P(X > z) × P(Y > z).",
        "Ensuite F_{min}(z) = 1 − P(min > z), et on dérive pour la densité.",
        "Pour X ∼ E(λ) et Y ∼ E(μ) indépendantes, min(X, Y) ∼ E(λ + μ) et P(min(X, Y) = X) = λ/(λ + μ).",
      ],
      example: {
        prompt: "X et Y indépendantes de loi U([0, 1]). Loi de M = max(X, Y).",
        steps: [
          "Pour z ∈ [0, 1], P(M ≤ z) = P(X ≤ z et Y ≤ z).",
          "Indépendance. = P(X ≤ z) × P(Y ≤ z) = z × z = z^{2}.",
          "F_{M}(z) = z^{2} sur [0, 1], 0 avant, 1 après.",
          "On dérive. f_{M}(z) = 2z sur [0, 1].",
        ],
      },
    },
    [
      num(
        "X, Y indépendantes U([0, 1]). P(max(X, Y) ≤ 0,5) ?",
        0.25,
        "0,5 × 0,5 = 0,25.",
        { shown: "0,25" },
      ),
      num(
        "X, Y indépendantes U([0, 1]). P(min(X, Y) > 0,5) ?",
        0.25,
        "Les deux au-dessus de 0,5. 0,5 × 0,5 = 0,25.",
        { shown: "0,25" },
      ),
      num(
        "X, Y indépendantes U([0, 1]). P(min(X, Y) ≤ 0,5) ?",
        0.75,
        "1 − P(min > 0,5) = 1 − 0,25 = 0,75.",
        { shown: "0,75" },
      ),
      num(
        "X, Y indépendantes U([0, 1]). E[max(X, Y)] ?",
        2 / 3,
        "Densité 2z sur [0, 1]. ∫_{0}^{1} z × 2z dz = 2/3.",
        {
          shown: "2/3",
          steps: [
            "f_{max}(z) = 2z sur [0, 1].",
            "E = ∫_{0}^{1} 2z^{2} dz = [2z^{3}/3]_{0}^{1} = 2/3.",
          ],
        },
      ),
      qcm(
        "X ∼ E(2) et Y ∼ E(3) indépendantes. Loi de min(X, Y) ?",
        ["E(5)", "E(6)", "E(2,5)", "E(1)"],
        0,
        "P(min > z) = e^{−2z} e^{−3z} = e^{−5z}. Les paramètres s'ajoutent.",
        {
          steps: [
            "P(min > z) = P(X > z) P(Y > z).",
            "= e^{−2z} × e^{−3z} = e^{−5z}.",
            "F_{min}(z) = 1 − e^{−5z}, c'est E(5).",
          ],
        },
      ),
      num(
        "X ∼ E(2) et Y ∼ E(3) indépendantes. P(min(X, Y) = X) ?",
        2 / 5,
        "λ/(λ + μ) = 2/5. Le plus « rapide » des deux a plus de chances d'arriver en premier.",
        { shown: "2/5" },
      ),
      num(
        "X et Y indépendantes de même loi E(λ). P(min(X, Y) = X) ?",
        1 / 2,
        "λ/(λ + λ) = 1/2, par symétrie.",
        { shown: "1/2" },
      ),
      qcm(
        "X_{1}, …, X_{n} indépendantes U([0, 1]). F_{max}(z) sur [0, 1] ?",
        ["z^{n}", "nz", "1 − (1 − z)^{n}", "z/n"],
        0,
        "Toutes ≤ z, chacune avec probabilité z. z^{n}.",
      ),
      qcm(
        "Même situation. F_{min}(z) sur [0, 1] ?",
        ["1 − (1 − z)^{n}", "z^{n}", "(1 − z)^{n}", "nz"],
        0,
        "P(min > z) = (1 − z)^{n}, puis on prend le contraire.",
      ),
      qcm(
        "U ∼ U([0, 1]). Quelle variable a la même loi que max(X, Y) pour X, Y indépendantes U([0, 1]) ?",
        ["√U", "U^{2}", "U/2", "1 − U"],
        0,
        "P(√U ≤ z) = P(U ≤ z^{2}) = z^{2}, la même fonction de répartition que le maximum. Un seul tirage suffit.",
      ),
      num(
        "Deux composants en série, de durées de vie indépendantes E(1). Le système tombe en panne dès qu'un composant lâche. Durée de vie moyenne du système ?",
        1 / 2,
        "Le système dure min(X, Y) ∼ E(2), d'espérance 1/2.",
        { shown: "1/2" },
      ),
    ],
  ),

  lesson(
    "pr-limits",
    "limits",
    "Inégalités et théorèmes limites",
    {
      points: [
        "Markov. Pour X ≥ 0 et a > 0, P(X ≥ a) ≤ E[X]/a.",
        "Bienaymé-Tchebychev. P(|X − E[X]| ≥ a) ≤ Var(X)/a^{2}.",
        "Moyenne empirique. X̄_{n} = (X_{1} + … + X_{n})/n. E[X̄_{n}] = μ et Var(X̄_{n}) = σ^{2}/n.",
        "Loi des grands nombres. Pour des X_{i} indépendantes de même loi, X̄_{n} tend vers μ = E[X_{1}].",
        "Théorème central limite. Si en plus σ^{2} est finie, √n (X̄_{n} − μ)/σ tend en loi vers N(0, 1). Pour n grand, X̄_{n} suit à peu près N(μ, σ^{2}/n).",
        "Intervalle de confiance à 95 %. [X̄_{n} − 1,96 σ/√n ; X̄_{n} + 1,96 σ/√n].",
      ],
      example: {
        prompt:
          "On lance 100 fois une pièce équilibrée, S = nombre de piles. Dans quel intervalle tombe S environ 95 % du temps ?",
        steps: [
          "S ∼ B(100, 1/2). E[S] = 50.",
          "Var(S) = 100 × 1/2 × 1/2 = 25, donc l'écart type vaut 5.",
          "TCL, S suit à peu près N(50, 25).",
          "95 % du temps, S est entre 50 − 1,96 × 5 et 50 + 1,96 × 5, soit environ [40, 60].",
        ],
      },
    },
    [
      num(
        "X ≥ 0 et E[X] = 2. Borne de Markov pour P(X ≥ 10) ?",
        0.2,
        "E[X]/a = 2/10 = 0,2.",
        { shown: "0,2" },
      ),
      num(
        "E[X] = 5 et Var(X) = 4. Borne de Tchebychev pour P(|X − 5| ≥ 4) ?",
        0.25,
        "Var(X)/a^{2} = 4/16 = 0,25.",
        { shown: "0,25" },
      ),
      qcm(
        "Que dit la loi des grands nombres ?",
        [
          "La moyenne empirique se rapproche de l'espérance",
          "Toute somme suit une loi normale",
          "Chaque X_{i} devient constant",
          "Les X_{i} deviennent égaux",
        ],
        0,
        "Plus on répète, plus la moyenne observée colle à l'espérance.",
      ),
      qcm(
        "X_{1}, …, X_{n} indépendantes, de même loi, d'espérance μ et de variance σ^{2} finie. Que dit le TCL ?",
        [
          "√n (X̄_{n} − μ)/σ converge en loi vers N(0, 1)",
          "X̄_{n} suit exactement N(μ, σ^{2})",
          "X̄_{n} converge vers 0",
          "n X̄_{n} converge vers μ",
        ],
        0,
        "C'est l'énoncé à savoir par cœur. Les X_{i} n'ont pas besoin d'être normales.",
      ),
      num(
        "Les X_{i} ont une variance de 9 et n = 100. Var(X̄_{n}) ?",
        0.09,
        "σ^{2}/n = 9/100 = 0,09.",
        { shown: "0,09" },
      ),
      num(
        "Même cas. Écart type de X̄_{n} ?",
        0.3,
        "√0,09 = 0,3. Ou σ/√n = 3/10.",
        { shown: "0,3" },
      ),
      num(
        "Par combien faut-il multiplier n pour diviser par 2 la largeur d'un intervalle de confiance ?",
        4,
        "La largeur est en 1/√n. Pour la diviser par 2, il faut doubler √n, donc multiplier n par 4.",
        {
          steps: [
            "Largeur proportionnelle à 1/√n.",
            "Pour la diviser par 2, il faut √n deux fois plus grand.",
            "√(4n) = 2√n. Donc n × 4.",
          ],
        },
      ),
      num(
        "Moyenne observée 12, σ = 5 et n = 100. Borne haute de l'IC à 95 % ?",
        12.98,
        "12 + 1,96 × 5/√100 = 12 + 1,96 × 0,5 = 12,98.",
        {
          shown: "12,98",
          tolerance: 0.001,
          steps: [
            "σ/√n = 5/10 = 0,5.",
            "1,96 × 0,5 = 0,98.",
            "12 + 0,98 = 12,98.",
          ],
        },
      ),
      vf(
        "Le TCL exige que les X_{i} suivent déjà une loi normale.",
        false,
        "Non, c'est toute sa force. N'importe quelle loi de variance finie convient.",
      ),
      num(
        "S ∼ B(400, 1/2). Écart type de S ?",
        10,
        "Var(S) = 400 × 1/4 = 100, écart type 10.",
        {},
      ),
    ],
  ),

  lesson(
    "pr-exam",
    "exam",
    "Entraînement type examen",
    {
      points: [
        "Lis tout le sujet d'abord. Les questions de cours et les vrai ou faux rapportent vite.",
        "Pour la loi de g(X), utilise la méthode de la fonction de répartition.",
        "Vérifie qu'une densité intègre à 1 et qu'une probabilité reste entre 0 et 1.",
        "Écris les étapes. Une bonne méthode avec une petite erreur de calcul rapporte quand même des points.",
      ],
      example: {
        prompt:
          "Une variable a pour densité f(x) = c/x^{3} pour x > 1. Trouver c.",
        steps: [
          "On impose ∫_{1}^{+∞} c/x^{3} dx = 1.",
          "Primitive de x^{−3}, x^{−2}/(−2) = −1/(2x^{2}).",
          "∫_{1}^{+∞} 1/x^{3} dx = 0 − (−1/2) = 1/2.",
          "c × 1/2 = 1, donc c = 2.",
        ],
      },
    },
    [
      vf(
        "Une variable de Bernoulli ne prend que deux valeurs.",
        true,
        "0 et 1.",
      ),
      vf(
        "Pour X, Y indépendantes et a ≥ 0, E[aX + Y] = a E[X] + E[Y].",
        true,
        "Vrai, et même sans indépendance, par linéarité.",
      ),
      qcm(
        "N ∼ P(λ). Que vaut E[1/(N + 1)] ?",
        ["(1 − e^{−λ})/λ", "1/(λ + 1)", "e^{−λ}", "λ/(λ + 1)"],
        0,
        "Transfert, puis on fait apparaître la série de e^{λ} en décalant l'indice. Le piège est 1/(E[N] + 1).",
        {
          steps: [
            "E[1/(N + 1)] = Σ_{n=0}^{+∞} 1/(n + 1) × e^{−λ} λ^{n}/n!.",
            "(n + 1) × n! = (n + 1)!, donc le terme vaut e^{−λ} λ^{n}/(n + 1)!.",
            "On écrit λ^{n} = λ^{n+1}/λ. La somme vaut (e^{−λ}/λ) Σ_{n=0}^{+∞} λ^{n+1}/(n + 1)!.",
            "Avec j = n + 1, Σ_{j=1}^{+∞} λ^{j}/j! = e^{λ} − 1 (il manque le terme j = 0, qui vaut 1).",
            "Résultat (e^{−λ}/λ)(e^{λ} − 1) = (1 − e^{−λ})/λ.",
          ],
          hint: "Écris l'espérance comme une série, puis fais apparaître (n + 1)! au dénominateur.",
        },
      ),
      num(
        "X ∼ U([0, 1]). P(√X ≤ 0,6) ?",
        0.36,
        "√X ≤ 0,6 ⟺ X ≤ 0,36. P = 0,36.",
        { shown: "0,36" },
      ),
      num(
        "On coupe [0, 1] en un point U uniforme. Espérance de la longueur du plus petit morceau ?",
        1 / 4,
        "Le plus petit morceau min(U, 1 − U) est uniforme sur [0, 1/2], d'espérance 1/4.",
        {
          shown: "1/4",
          steps: [
            "Pour t ∈ [0, 1/2], min(U, 1 − U) > t ⟺ t < U < 1 − t.",
            "P(min > t) = 1 − 2t. Donc F(t) = 2t sur [0, 1/2], c'est U([0, 1/2]).",
            "Espérance, le milieu de [0, 1/2], soit 1/4.",
          ],
        },
      ),
      num(
        "Deux points uniformes indépendants coupent [0, 1] en trois morceaux. Espérance du plus petit morceau ?",
        1 / 9,
        "P(les trois morceaux dépassent t) = (1 − 3t)^{2} pour t ∈ [0, 1/3]. On intègre cette probabilité.",
        {
          shown: "1/9",
          tolerance: 0.0005,
          steps: [
            "Pour une variable positive, E[L] = ∫_{0}^{+∞} P(L > t) dt.",
            "On admet (ou on calcule par aire dans le carré) P(L > t) = (1 − 3t)^{2} pour t ∈ [0, 1/3], et 0 après.",
            "E[L] = ∫_{0}^{1/3} (1 − 3t)^{2} dt = [−(1 − 3t)^{3}/9]_{0}^{1/3}.",
            "= 0 − (−1/9) = 1/9.",
          ],
        },
      ),
      num(
        "X ∼ E(2) et W = X^{2}. P(W ≤ 1) ? (à 0,001 près)",
        1 - Math.exp(-2),
        "W ≤ 1 ⟺ X ≤ 1. 1 − e^{−2} ≈ 0,865.",
        {
          shown: "1 − e^{−2} ≈ 0,865",
          tolerance: 0.001,
        },
      ),
      qcm(
        "Pour générer max(X, Y) avec X, Y uniformes indépendantes en un seul appel à rand, on peut renvoyer",
        ["sqrt(rand())", "rand()^2", "rand()/2", "max(rand(), rand())"],
        0,
        "√U a la fonction de répartition z^{2}, comme le maximum. max(rand(), rand()) marche aussi mais coûte deux appels.",
      ),
      num(
        "f(x) = 2/x^{3} pour x > 1. E[X] ?",
        2,
        "∫_{1}^{+∞} x × 2/x^{3} dx = ∫_{1}^{+∞} 2/x^{2} dx = 2.",
        {},
      ),
      qcm(
        "f(x) = 2/x^{3} pour x > 1. Var(X) ?",
        ["+∞, car E[X^{2}] diverge", "1", "2", "0"],
        0,
        "E[X^{2}] = ∫_{1}^{+∞} 2/x dx = +∞. La variance n'est pas finie.",
      ),
      num(
        "On lance 4 fois une pièce équilibrée. P(au moins 3 résultats identiques consécutifs) ?",
        3 / 8,
        "PPPP, PPPF, FPPP et les trois symétriques avec F. 6 suites sur 16.",
        {
          shown: "3/8",
          steps: [
            "16 suites équiprobables.",
            "Trois piles consécutifs, PPPP, PPPF, FPPP. 3 suites.",
            "Trois faces consécutives, FFFF, FFFP, PFFF. 3 suites.",
            "6/16 = 3/8.",
          ],
        },
      ),
    ],
  ),
];
