import type { Chapter, Course } from "../../../practice/types";
import { card, lesson, num, qcm, vf } from "../build";

/**
 * Dérivées, primitives, intégrales et séries: the calculus behind
 * densities, distribution functions and expectations.
 */
const CHAPTERS: Chapter[] = [
  {
    id: "der",
    title: "Dérivées",
    summary: "Dérivées usuelles, produit, quotient et composée.",
  },
  {
    id: "prim",
    title: "Primitives",
    summary: "Remonter une dérivée, et vérifier en dérivant.",
  },
  {
    id: "int",
    title: "Intégrales",
    summary:
      "Calcul, aire, Chasles, indicatrices, bornes infinies et intégration par parties.",
  },
  {
    id: "series",
    title: "Séries",
    summary: "Séries géométrique et exponentielle, celles des lois discrètes.",
  },
];

const LESSONS = [
  lesson(
    "cal-der1",
    "der",
    "Dérivées usuelles",
    {
      points: [
        "La dérivée f′(x) mesure la pente de la courbe en x. Si f′ > 0 sur un intervalle, f y est croissante.",
        "Table. (c)′ = 0, (x)′ = 1, (x^{n})′ = n x^{n−1}, (1/x)′ = −1/x^{2}, (√x)′ = 1/(2√x), (e^{x})′ = e^{x}, (ln x)′ = 1/x.",
        "Somme et constante. (u + v)′ = u′ + v′ et (k u)′ = k u′.",
        "Astuce. On réécrit 1/x^{n} = x^{−n} et √x = x^{1/2} pour utiliser (x^{n})′ = n x^{n−1}.",
      ],
      example: {
        prompt: "Dériver f(x) = 3x^{4} − 2x + 7.",
        steps: [
          "(x^{4})′ = 4x^{3}, donc (3x^{4})′ = 3 × 4x^{3} = 12x^{3}.",
          "(2x)′ = 2.",
          "(7)′ = 0, une constante a une dérivée nulle.",
          "f′(x) = 12x^{3} − 2.",
        ],
      },
    },
    [
      qcm(
        "(x^{5})′ = ?",
        ["5x^{4}", "x^{4}", "5x^{5}", "4x^{5}"],
        0,
        "(x^{n})′ = n x^{n−1} avec n = 5.",
      ),
      qcm("(7x^{2})′ = ?", ["14x", "7x", "14x^{2}", "2x"], 0, "7 × 2x = 14x."),
      num(
        "f(x) = x^{3}. Calcule f′(2).",
        12,
        "f′(x) = 3x^{2}, donc f′(2) = 3 × 4 = 12.",
        {
          steps: [
            "On dérive d'abord. f′(x) = 3x^{2}.",
            "Puis on remplace x par 2. 3 × 2^{2} = 3 × 4 = 12.",
          ],
          hint: "Dérive d'abord, remplace ensuite.",
        },
      ),
      qcm(
        "(5)′ = ?",
        ["0", "5", "1", "5x"],
        0,
        "Une constante ne varie pas, sa pente est nulle.",
      ),
      qcm(
        "(1/x)′ = ?",
        ["−1/x^{2}", "1/x^{2}", "ln x", "−1/x"],
        0,
        "1/x = x^{−1}, donc la dérivée vaut −1 × x^{−2} = −1/x^{2}.",
      ),
      qcm(
        "(ln x)′ = ?",
        ["1/x", "e^{x}", "x ln x", "ln x"],
        0,
        "À connaître par cœur. (ln x)′ = 1/x.",
      ),
      qcm(
        "(e^{x} + x^{2})′ = ?",
        ["e^{x} + 2x", "e^{x} + x", "x e^{x−1} + 2x", "e^{x}"],
        0,
        "On dérive chaque terme. (e^{x})′ = e^{x} et (x^{2})′ = 2x.",
      ),
      qcm(
        "(√x)′ = ?",
        ["1/(2√x)", "√x/2", "2√x", "1/√x"],
        0,
        "√x = x^{1/2}, dérivée (1/2)x^{−1/2} = 1/(2√x).",
        {
          steps: [
            "√x = x^{1/2}.",
            "(x^{1/2})′ = (1/2) × x^{1/2 − 1} = (1/2) × x^{−1/2}.",
            "x^{−1/2} = 1/√x, donc la dérivée vaut 1/(2√x).",
          ],
        },
      ),
      num(
        "f(x) = 4x^{2} − 3x + 1. Calcule f′(1).",
        5,
        "f′(x) = 8x − 3, donc f′(1) = 5.",
        {
          steps: [
            "(4x^{2})′ = 8x, (3x)′ = 3, (1)′ = 0.",
            "f′(x) = 8x − 3.",
            "f′(1) = 8 − 3 = 5.",
          ],
        },
      ),
      qcm(
        "(1/x^{2})′ = ?",
        ["−2/x^{3}", "−1/x^{3}", "2/x^{3}", "−2/x"],
        0,
        "1/x^{2} = x^{−2}, dérivée −2x^{−3} = −2/x^{3}.",
        {
          steps: [
            "1/x^{2} = x^{−2}.",
            "(x^{−2})′ = −2 × x^{−3}.",
            "= −2/x^{3}.",
          ],
        },
      ),
    ],
  ),

  lesson(
    "cal-der2",
    "der",
    "Produit, quotient et composée",
    {
      points: [
        "Produit. (u v)′ = u′ v + u v′.",
        "Quotient. (u/v)′ = (u′ v − u v′)/v^{2}.",
        "Composée. On dérive l'intérieur, puis on multiplie par la dérivée de l'extérieur. (e^{u})′ = u′ e^{u}, (ln u)′ = u′/u, (u^{n})′ = n u′ u^{n−1}, (√u)′ = u′/(2√u).",
        "Le cas qui revient sans cesse en probabilités. (e^{−λx})′ = −λ e^{−λx}.",
        "En probabilités, la densité est la dérivée de la fonction de répartition, f = F′.",
      ],
      example: {
        prompt: "Dériver F(y) = 1 − e^{−λy}.",
        steps: [
          "La dérivée de 1 est 0.",
          "Pour e^{−λy}, l'intérieur est u = −λy, de dérivée u′ = −λ.",
          "Donc (e^{−λy})′ = −λ e^{−λy}.",
          "F′(y) = 0 − (−λ e^{−λy}) = λ e^{−λy}.",
          "On retrouve la densité de la loi exponentielle.",
        ],
      },
    },
    [
      qcm(
        "(e^{3x})′ = ?",
        ["3e^{3x}", "e^{3x}", "3x e^{3x}", "e^{3}"],
        0,
        "Intérieur 3x, de dérivée 3. (e^{3x})′ = 3e^{3x}.",
      ),
      qcm(
        "(e^{−2x})′ = ?",
        ["−2e^{−2x}", "2e^{−2x}", "e^{−2x}", "−e^{−2x}"],
        0,
        "Intérieur −2x, de dérivée −2.",
      ),
      qcm(
        "(x e^{x})′ = ?",
        ["(1 + x)e^{x}", "e^{x}", "x e^{x}", "x^{2}e^{x}"],
        0,
        "Produit avec u = x et v = e^{x}. 1 × e^{x} + x × e^{x}.",
        {
          steps: [
            "u = x, u′ = 1. v = e^{x}, v′ = e^{x}.",
            "(uv)′ = u′v + uv′ = e^{x} + x e^{x}.",
            "On factorise. (1 + x)e^{x}.",
          ],
        },
      ),
      qcm(
        "((2x + 1)^{3})′ = ?",
        ["6(2x + 1)^{2}", "3(2x + 1)^{2}", "6x(2x + 1)^{2}", "(2x + 1)^{2}"],
        0,
        "(u^{3})′ = 3u′u^{2} avec u = 2x + 1 et u′ = 2. 3 × 2 = 6.",
      ),
      qcm(
        "(ln(x^{2} + 1))′ = ?",
        ["2x/(x^{2} + 1)", "1/(x^{2} + 1)", "2x ln(x^{2} + 1)", "1/(2x)"],
        0,
        "(ln u)′ = u′/u avec u = x^{2} + 1 et u′ = 2x.",
      ),
      qcm(
        "(1 − e^{−3y})′ = ?",
        ["3e^{−3y}", "−3e^{−3y}", "e^{−3y}", "1 + 3e^{−3y}"],
        0,
        "0 − (−3e^{−3y}) = 3e^{−3y}. C'est la densité de la loi exponentielle de paramètre 3.",
        {
          steps: [
            "(1)′ = 0.",
            "(e^{−3y})′ = −3e^{−3y}.",
            "(1 − e^{−3y})′ = 0 − (−3e^{−3y}) = 3e^{−3y}.",
          ],
        },
      ),
      qcm(
        "(x/(x + 1))′ = ?",
        ["1/(x + 1)^{2}", "1/(x + 1)", "x/(x + 1)^{2}", "−1/(x + 1)^{2}"],
        0,
        "Quotient avec u = x et v = x + 1. (1 × (x + 1) − x × 1)/(x + 1)^{2} = 1/(x + 1)^{2}.",
        {
          steps: [
            "u = x, u′ = 1. v = x + 1, v′ = 1.",
            "u′v − uv′ = (x + 1) − x = 1.",
            "(u/v)′ = 1/(x + 1)^{2}.",
          ],
        },
      ),
      qcm(
        "(√(2x))′ = ?",
        ["1/√(2x)", "1/(2√(2x))", "2√(2x)", "√2/x"],
        0,
        "(√u)′ = u′/(2√u) avec u = 2x et u′ = 2. 2/(2√(2x)) = 1/√(2x).",
      ),
      qcm(
        "La fonction de répartition d'une variable vaut F(y) = y^{2} pour y ∈ [0, 1]. Sa densité F′(y) vaut",
        ["2y", "y", "y^{2}/2", "2"],
        0,
        "(y^{2})′ = 2y. C'est la densité du maximum de deux nombres uniformes sur [0, 1].",
      ),
      qcm(
        "(e^{−x^{2}/2})′ = ?",
        [
          "−x e^{−x^{2}/2}",
          "e^{−x^{2}/2}",
          "−x^{2}e^{−x^{2}/2}",
          "x e^{−x^{2}/2}",
        ],
        0,
        "Intérieur u = −x^{2}/2, de dérivée −2x/2 = −x.",
        {
          steps: [
            "u = −x^{2}/2.",
            "u′ = −(2x)/2 = −x.",
            "(e^{u})′ = u′e^{u} = −x e^{−x^{2}/2}.",
          ],
        },
      ),
    ],
  ),

  lesson(
    "cal-prim",
    "prim",
    "Trouver une primitive",
    {
      points: [
        "F est une primitive de f si F′ = f. On remonte la dérivée.",
        "Table. x^{n} donne x^{n+1}/(n + 1) (pour n ≠ −1), 1/x donne ln|x|, e^{ax} donne e^{ax}/a, λe^{−λx} donne −e^{−λx}, x e^{−x^{2}/2} donne −e^{−x^{2}/2}.",
        "On vérifie toujours en dérivant. Si on retombe sur f, c'est juste.",
        "Une primitive est définie à une constante près. F(x) + C convient aussi.",
      ],
      example: {
        prompt: "Primitive de f(x) = 6x^{2} + 4.",
        steps: [
          "x^{2} a pour primitive x^{3}/3, donc 6x^{2} donne 6 × x^{3}/3 = 2x^{3}.",
          "4 a pour primitive 4x.",
          "F(x) = 2x^{3} + 4x, plus une constante si on veut.",
          "Vérification, F′(x) = 6x^{2} + 4. C'est bien f.",
        ],
      },
    },
    [
      qcm(
        "Une primitive de 2x ?",
        ["x^{2}", "2", "2x^{2}", "x^{2}/2"],
        0,
        "(x^{2})′ = 2x.",
      ),
      qcm(
        "Une primitive de x^{3} ?",
        ["x^{4}/4", "3x^{2}", "x^{4}", "x^{3}/3"],
        0,
        "x^{n+1}/(n + 1) avec n = 3. Vérification, (x^{4}/4)′ = x^{3}.",
      ),
      qcm(
        "Une primitive de 1/x, pour x > 0 ?",
        ["ln x", "−1/x^{2}", "e^{x}", "x^{0}"],
        0,
        "(ln x)′ = 1/x. La formule x^{n+1}/(n + 1) ne marche pas pour n = −1.",
      ),
      qcm(
        "Une primitive de e^{2x} ?",
        ["e^{2x}/2", "2e^{2x}", "e^{2x}", "e^{x^{2}}"],
        0,
        "(e^{2x}/2)′ = 2e^{2x}/2 = e^{2x}.",
      ),
      qcm(
        "Une primitive de λe^{−λx} ?",
        ["−e^{−λx}", "e^{−λx}", "−λ^{2}e^{−λx}", "λe^{−λx}"],
        0,
        "(−e^{−λx})′ = −(−λ)e^{−λx} = λe^{−λx}.",
        {
          steps: [
            "On teste −e^{−λx}.",
            "(e^{−λx})′ = −λe^{−λx}.",
            "Donc (−e^{−λx})′ = λe^{−λx}. C'est bien la fonction de départ.",
          ],
        },
      ),
      qcm(
        "Une primitive de 1/x^{2} ?",
        ["−1/x", "1/x", "ln(x^{2})", "−2/x^{3}"],
        0,
        "1/x^{2} = x^{−2}, primitive x^{−1}/(−1) = −1/x.",
      ),
      qcm(
        "Une primitive de 3x^{2} − 4x + 1 ?",
        [
          "x^{3} − 2x^{2} + x",
          "6x − 4",
          "x^{3} − 4x^{2} + x",
          "x^{3} − 2x^{2}",
        ],
        0,
        "Terme par terme. 3x^{2} donne x^{3}, 4x donne 2x^{2}, 1 donne x.",
      ),
      qcm(
        "Une primitive de 1/√x ?",
        ["2√x", "√x/2", "−1/(2x√x)", "ln √x"],
        0,
        "(2√x)′ = 2 × 1/(2√x) = 1/√x.",
      ),
      qcm(
        "Une primitive de 2/x^{3} ?",
        ["−1/x^{2}", "1/x^{2}", "−2/x^{4}", "−6/x^{4}"],
        0,
        "2x^{−3} donne 2 × x^{−2}/(−2) = −x^{−2} = −1/x^{2}.",
        {
          steps: [
            "2/x^{3} = 2x^{−3}.",
            "Primitive de x^{−3}, x^{−2}/(−2).",
            "2 × x^{−2}/(−2) = −x^{−2} = −1/x^{2}.",
            "Vérification, (−x^{−2})′ = 2x^{−3}.",
          ],
        },
      ),
      vf(
        "Pour vérifier une primitive, il suffit de la dériver.",
        true,
        "Si F′ = f, F est une primitive de f. C'est le réflexe à avoir à chaque calcul.",
      ),
    ],
  ),

  lesson(
    "cal-int1",
    "int",
    "Calculer une intégrale",
    {
      points: [
        "∫_{a}^{b} f(x) dx = F(b) − F(a), où F est une primitive de f. On écrit aussi [F(x)]_{a}^{b}.",
        "Quand f ≥ 0, c'est l'aire sous la courbe entre a et b.",
        "Linéarité. On sort les constantes et on coupe les sommes.",
        "Chasles. ∫_{a}^{c} = ∫_{a}^{b} + ∫_{b}^{c}. On coupe là où la fonction change de formule.",
        "Avec une indicatrice, ∫_{−∞}^{+∞} 1_{[a,b]}(x) f(x) dx = ∫_{a}^{b} f(x) dx. En dehors de [a, b], on intègre 0.",
      ],
      example: {
        prompt: "Calculer ∫_{0}^{2} 3x^{2} dx.",
        steps: [
          "Une primitive de 3x^{2} est x^{3}.",
          "[x^{3}]_{0}^{2} = 2^{3} − 0^{3}.",
          "= 8 − 0 = 8.",
        ],
      },
    },
    [
      num("∫_{0}^{1} 2x dx = ?", 1, "[x^{2}]_{0}^{1} = 1 − 0 = 1.", {}),
      num(
        "∫_{1}^{3} 4 dx = ?",
        8,
        "[4x]_{1}^{3} = 12 − 4 = 8. C'est l'aire d'un rectangle de largeur 2 et de hauteur 4.",
        {},
      ),
      num("∫_{0}^{1} x^{2} dx = ?", 1 / 3, "[x^{3}/3]_{0}^{1} = 1/3.", {
        shown: "1/3",
      }),
      num(
        "∫_{0}^{2} (x + 1) dx = ?",
        4,
        "[x^{2}/2 + x]_{0}^{2} = (2 + 2) − 0 = 4.",
        {
          steps: [
            "Primitive, x^{2}/2 + x.",
            "En 2, 4/2 + 2 = 4.",
            "En 0, 0.",
            "4 − 0 = 4.",
          ],
        },
      ),
      num(
        "∫_{1}^{e} (1/x) dx = ?",
        1,
        "[ln x]_{1}^{e} = ln e − ln 1 = 1 − 0 = 1.",
        {},
      ),
      num(
        "∫_{0}^{1} e^{x} dx = ? (à 0,01 près)",
        Math.E - 1,
        "[e^{x}]_{0}^{1} = e − 1 ≈ 1,72.",
        {
          shown: "e − 1 ≈ 1,72",
          tolerance: 0.01,
        },
      ),
      num(
        "∫_{0}^{1/2} 2 dx = ?",
        1,
        "[2x]_{0}^{1/2} = 1. C'est pour ça que 2 × 1_{[0,1/2]} est une densité.",
        {},
      ),
      num(
        "∫_{−∞}^{+∞} 1_{[0,4]}(x) × (1/4) dx = ?",
        1,
        "L'indicatrice coupe l'intégrale à [0, 4]. ∫_{0}^{4} 1/4 dx = 4 × 1/4 = 1.",
        {
          steps: [
            "En dehors de [0, 4], on intègre 0.",
            "Il reste ∫_{0}^{4} (1/4) dx.",
            "= [x/4]_{0}^{4} = 1.",
          ],
        },
      ),
      num(
        "∫_{1}^{2} (1/x) dx = ? (à 0,001 près)",
        Math.LN2,
        "[ln x]_{1}^{2} = ln 2 − ln 1 = ln 2 ≈ 0,693.",
        {
          shown: "ln 2 ≈ 0,693",
          tolerance: 0.001,
        },
      ),
      num(
        "∫_{0}^{1} 3x^{2} dx = ?",
        1,
        "[x^{3}]_{0}^{1} = 1. Donc 3x^{2} sur [0, 1] est une densité.",
        {},
      ),
      num(
        "∫_{−1}^{1} x dx = ?",
        0,
        "[x^{2}/2]_{−1}^{1} = 1/2 − 1/2 = 0. Les aires à gauche et à droite se compensent.",
        {},
      ),
    ],
  ),

  lesson(
    "cal-int2",
    "int",
    "Bornes infinies et intégration par parties",
    {
      points: [
        "∫_{a}^{+∞} f(x) dx est la limite de ∫_{a}^{t} f(x) dx quand t → +∞.",
        "Le grand classique. ∫_{0}^{+∞} λe^{−λx} dx = [−e^{−λx}]_{0}^{+∞} = 0 − (−1) = 1.",
        "∫_{1}^{+∞} 1/x^{a} dx existe (converge) si a > 1 et vaut 1/(a − 1). Pour a = 1, elle vaut +∞.",
        "Intégration par parties (IPP). ∫_{a}^{b} u v′ dx = [u v]_{a}^{b} − ∫_{a}^{b} u′ v dx.",
        "Pour ∫ x e^{…}, on prend u = x, qui devient 1 en dérivant.",
      ],
      example: {
        prompt: "Calculer ∫_{0}^{+∞} x λe^{−λx} dx.",
        steps: [
          "On pose u = x (u′ = 1) et v′ = λe^{−λx} (v = −e^{−λx}).",
          "IPP. [−x e^{−λx}]_{0}^{+∞} + ∫_{0}^{+∞} e^{−λx} dx.",
          "Le crochet vaut 0 − 0 = 0, car l'exponentielle gagne en +∞.",
          "∫_{0}^{+∞} e^{−λx} dx = [−e^{−λx}/λ]_{0}^{+∞} = 0 + 1/λ = 1/λ.",
          "Résultat 1/λ. C'est l'espérance de la loi exponentielle.",
        ],
      },
    },
    [
      num(
        "∫_{0}^{+∞} 2e^{−2x} dx = ?",
        1,
        "[−e^{−2x}]_{0}^{+∞} = 0 − (−1) = 1.",
        {
          steps: [
            "Primitive de 2e^{−2x}, −e^{−2x}.",
            "En +∞, −e^{−2x} → 0.",
            "En 0, −e^{0} = −1.",
            "0 − (−1) = 1.",
          ],
        },
      ),
      num(
        "∫_{0}^{+∞} e^{−x} dx = ?",
        1,
        "[−e^{−x}]_{0}^{+∞} = 0 − (−1) = 1.",
        {},
      ),
      num(
        "∫_{1}^{+∞} 1/x^{2} dx = ?",
        1,
        "[−1/x]_{1}^{+∞} = 0 − (−1) = 1.",
        {},
      ),
      num(
        "∫_{1}^{+∞} 3/x^{4} dx = ?",
        1,
        "[−1/x^{3}]_{1}^{+∞} = 0 − (−1) = 1. Donc 3/x^{4} sur [1, +∞[ est une densité.",
        {
          steps: [
            "3/x^{4} = 3x^{−4}, primitive 3 × x^{−3}/(−3) = −1/x^{3}.",
            "En +∞, −1/x^{3} → 0.",
            "En 1, −1.",
            "0 − (−1) = 1.",
          ],
        },
      ),
      qcm(
        "∫_{1}^{+∞} 1/x dx = ?",
        ["+∞ (elle diverge)", "1", "0", "ln 2"],
        0,
        "[ln x]_{1}^{t} = ln t → +∞. Le cas a = 1 est la frontière, il diverge.",
      ),
      num(
        "∫_{0}^{+∞} x e^{−x} dx = ?",
        1,
        "IPP avec u = x et v′ = e^{−x}. On trouve 0 + ∫ e^{−x} = 1.",
        {
          steps: [
            "u = x, u′ = 1. v′ = e^{−x}, v = −e^{−x}.",
            "[−x e^{−x}]_{0}^{+∞} + ∫_{0}^{+∞} e^{−x} dx.",
            "Le crochet vaut 0.",
            "L'intégrale restante vaut 1.",
          ],
        },
      ),
      num(
        "∫_{0}^{1} x e^{x} dx = ?",
        1,
        "IPP. [x e^{x}]_{0}^{1} − ∫_{0}^{1} e^{x} dx = e − (e − 1) = 1.",
        {
          steps: [
            "u = x, v′ = e^{x}, donc u′ = 1 et v = e^{x}.",
            "[x e^{x}]_{0}^{1} = e − 0 = e.",
            "∫_{0}^{1} e^{x} dx = e − 1.",
            "e − (e − 1) = 1.",
          ],
        },
      ),
      qcm(
        "Pour calculer ∫ x e^{−2x} dx par parties, quel choix ?",
        [
          "u = x et v′ = e^{−2x}",
          "u = e^{−2x} et v′ = x",
          "u = x e^{−2x} et v′ = 1",
          "On ne peut pas",
        ],
        0,
        "En dérivant x on obtient 1, ce qui simplifie l'intégrale restante.",
      ),
      num(
        "∫_{2}^{+∞} e^{−x} dx = ? (à 0,001 près)",
        Math.exp(-2),
        "[−e^{−x}]_{2}^{+∞} = 0 + e^{−2} ≈ 0,135. C'est P(X > 2) pour X de loi exponentielle de paramètre 1.",
        {
          shown: "e^{−2} ≈ 0,135",
          tolerance: 0.001,
        },
      ),
      num(
        "∫_{1}^{+∞} 3e^{−3x} dx = ? (à 0,001 près)",
        Math.exp(-3),
        "[−e^{−3x}]_{1}^{+∞} = 0 + e^{−3} ≈ 0,050.",
        {
          shown: "e^{−3} ≈ 0,050",
          tolerance: 0.001,
        },
      ),
    ],
  ),

  lesson(
    "cal-series",
    "series",
    "Séries utiles en probabilités",
    {
      points: [
        "Une série Σ_{k=0}^{+∞} a_{k} est la limite des sommes a_{0} + … + a_{n} quand n → +∞.",
        "Géométrique. Σ_{k=0}^{+∞} q^{k} = 1/(1 − q) si |q| < 1. Sinon, elle diverge.",
        "Sa dérivée. Σ_{k=1}^{+∞} k q^{k−1} = 1/(1 − q)^{2} si |q| < 1.",
        "Exponentielle. Σ_{n=0}^{+∞} λ^{n}/n! = e^{λ}, pour tout λ.",
        "Astuce. On change d'indice (j = k − 1 ou j = n + 1) pour retrouver une série connue.",
      ],
      example: {
        prompt:
          "Vérifier que Σ_{k=1}^{+∞} p(1 − p)^{k−1} = 1, la somme de la loi géométrique.",
        steps: [
          "On sort p. p × Σ_{k=1}^{+∞} (1 − p)^{k−1}.",
          "On pose j = k − 1, qui part de 0. p × Σ_{j=0}^{+∞} (1 − p)^{j}.",
          "Série géométrique de raison q = 1 − p, avec 0 < q < 1. Elle vaut 1/(1 − q) = 1/p.",
          "p × 1/p = 1.",
        ],
      },
    },
    [
      num("Σ_{k=0}^{+∞} (1/2)^{k} = ?", 2, "1/(1 − 1/2) = 1/(1/2) = 2.", {}),
      num("Σ_{k=0}^{+∞} (1/3)^{k} = ?", 3 / 2, "1/(1 − 1/3) = 1/(2/3) = 3/2.", {
        shown: "3/2",
      }),
      num(
        "Σ_{k=1}^{+∞} (1/2)^{k} = ?",
        1,
        "On enlève le terme k = 0, qui vaut 1. 2 − 1 = 1.",
        {
          steps: [
            "Σ_{k=0}^{+∞} (1/2)^{k} = 2.",
            "Le terme k = 0 vaut (1/2)^{0} = 1.",
            "Σ_{k=1}^{+∞} = 2 − 1 = 1.",
          ],
          hint: "Compare avec la question précédente, il manque un seul terme.",
        },
      ),
      num(
        "Σ_{k=1}^{+∞} k (1/2)^{k−1} = ?",
        4,
        "1/(1 − q)^{2} avec q = 1/2. 1/(1/2)^{2} = 1/(1/4) = 4.",
        {},
      ),
      qcm(
        "Σ_{n=0}^{+∞} 2^{n}/n! = ?",
        ["e^{2}", "2e", "+∞", "2"],
        0,
        "Série exponentielle avec λ = 2.",
      ),
      num(
        "Σ_{n=0}^{+∞} 1/n! = ? (à 0,001 près)",
        Math.E,
        "Série exponentielle avec λ = 1. Elle vaut e ≈ 2,718.",
        {
          shown: "e ≈ 2,718",
          tolerance: 0.001,
        },
      ),
      qcm(
        "Σ_{k=0}^{+∞} 2^{k} = ?",
        ["Elle diverge", "−1", "2", "1/2"],
        0,
        "La raison 2 n'est pas entre −1 et 1. Les termes grandissent, la somme part à l'infini. La formule 1/(1 − q) donnerait −1, ce qui n'a pas de sens.",
      ),
      num(
        "Σ_{k=1}^{+∞} (1/4)(3/4)^{k−1} = ?",
        1,
        "C'est la somme d'une loi géométrique de paramètre 1/4. (1/4) × 1/(1 − 3/4) = 1.",
        {},
      ),
      qcm(
        "e^{−λ} Σ_{n=0}^{+∞} λ^{n}/n! = ?",
        ["1", "e^{−λ}", "λ", "0"],
        0,
        "e^{−λ} × e^{λ} = e^{0} = 1. C'est la somme des probabilités de la loi de Poisson.",
      ),
      num(
        "Calcule Σ_{n=1}^{+∞} n e^{−2} 2^{n}/n!.",
        2,
        "n/n! = 1/(n − 1)!. On fait sortir 2e^{−2} et il reste une série exponentielle. C'est l'espérance d'une loi de Poisson de paramètre 2.",
        {
          steps: [
            "n/n! = 1/(n − 1)! pour n ≥ 1.",
            "La somme devient e^{−2} Σ_{n=1}^{+∞} 2^{n}/(n − 1)!.",
            "2^{n} = 2 × 2^{n−1}, donc e^{−2} × 2 × Σ_{n=1}^{+∞} 2^{n−1}/(n − 1)!.",
            "Avec j = n − 1, Σ_{j=0}^{+∞} 2^{j}/j! = e^{2}.",
            "e^{−2} × 2 × e^{2} = 2.",
          ],
        },
      ),
    ],
  ),
];

const CARDS = [
  card(
    "cal-card-table",
    "der",
    "Dérivées de x^{n}, e^{x}, ln x, √x ?",
    "n x^{n−1}, e^{x}, 1/x, 1/(2√x).",
  ),
  card(
    "cal-card-prod",
    "der",
    "(u v)′ = ? et (u/v)′ = ?",
    "u′v + uv′ et (u′v − uv′)/v^{2}.",
  ),
  card(
    "cal-card-chain",
    "der",
    "(e^{u})′, (ln u)′, (u^{n})′ ?",
    "u′e^{u}, u′/u, n u′ u^{n−1}.",
  ),
  card("cal-card-explam", "der", "(e^{−λx})′ = ?", "−λ e^{−λx}."),
  card(
    "cal-card-prim1",
    "prim",
    "Primitive de x^{n} (n ≠ −1) ? de 1/x ?",
    "x^{n+1}/(n + 1) et ln|x|.",
  ),
  card("cal-card-prim2", "prim", "Primitive de λe^{−λx} ?", "−e^{−λx}."),
  card(
    "cal-card-prim3",
    "prim",
    "Primitive de x e^{−x^{2}/2} ?",
    "−e^{−x^{2}/2}.",
  ),
  card(
    "cal-card-int",
    "int",
    "∫_{a}^{b} f(x) dx = ?",
    "F(b) − F(a), avec F une primitive de f.",
  ),
  card(
    "cal-card-chasles",
    "int",
    "Relation de Chasles ?",
    "∫_{a}^{c} f = ∫_{a}^{b} f + ∫_{b}^{c} f.",
  ),
  card(
    "cal-card-ipp",
    "int",
    "Intégration par parties ?",
    "∫_{a}^{b} u v′ = [u v]_{a}^{b} − ∫_{a}^{b} u′ v.",
  ),
  card("cal-card-exp1", "int", "∫_{0}^{+∞} λe^{−λx} dx = ?", "1."),
  card(
    "cal-card-riemann",
    "int",
    "∫_{1}^{+∞} 1/x^{a} dx ?",
    "Converge si a > 1 et vaut 1/(a − 1). Diverge si a ≤ 1.",
  ),
  card(
    "cal-card-geo",
    "series",
    "Σ_{k=0}^{+∞} q^{k} ? et Σ_{k=1}^{+∞} k q^{k−1} ?",
    "1/(1 − q) et 1/(1 − q)^{2}, pour |q| < 1.",
  ),
  card("cal-card-expser", "series", "Σ_{n=0}^{+∞} λ^{n}/n! = ?", "e^{λ}."),
];

export const CALCULUS_COURSE: Course = {
  chapters: CHAPTERS,
  lessons: LESSONS,
  cards: CARDS,
  math: true,
};
