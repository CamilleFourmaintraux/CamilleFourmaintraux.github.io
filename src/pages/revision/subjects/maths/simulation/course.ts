import type { Chapter, Context, Course } from "../../../practice/types";
import { card, lesson, num, ordre, qcm, vf } from "../build";

/**
 * Simulation: from a uniform generator to any law (inversion, discrete laws,
 * rejection, Monte Carlo). Original exercises in the spirit of the INFO4
 * exercise sheet and past exams.
 */
const CHAPTERS: Chapter[] = [
  {
    id: "basics",
    title: "Simuler avec random()",
    summary:
      "Événement de probabilité p, uniforme sur [a, b], dé, coût en appels.",
  },
  {
    id: "disc",
    title: "Lois discrètes",
    summary:
      "Inversion avec les probabilités cumulées, coût moyen, binomiale et géométrique.",
  },
  {
    id: "inv",
    title: "Méthode d'inversion",
    summary: "X = F^{−1}(U) pour les lois continues.",
  },
  {
    id: "reject",
    title: "Méthode du rejet",
    summary: "Tirer dans une zone simple et garder les points utiles.",
  },
  {
    id: "mc",
    title: "Monte-Carlo",
    summary:
      "Estimer une quantité par une moyenne, et donner son intervalle de confiance.",
  },
];

const LAW: Context = {
  tables: [
    {
      name: "Loi de X",
      columns: ["x", "1", "2", "3", "4"],
      rows: [["P(X = x)", "0,1", "0,4", "0,3", "0,2"]],
    },
  ],
};

const LESSONS = [
  lesson(
    "sim-basics",
    "basics",
    "Simuler avec un nombre uniforme",
    {
      points: [
        "random() en pseudo-code, ou runif(1) en R, renvoie U uniforme sur [0, 1[. Toutes les simulations partent de là.",
        "Événement de probabilité p. On teste U < p, car P(U < p) = p.",
        "Uniforme sur [a, b]. On renvoie a + (b − a) U.",
        "Entier uniforme entre 1 et n. On renvoie ⌊nU⌋ + 1, où ⌊ ⌋ est la partie entière.",
        "Le coût d'un algorithme de simulation se compte souvent en nombre d'appels à random().",
      ],
      example: {
        prompt: "Simuler un dé équilibré.",
        steps: [
          "On tire U uniforme sur [0, 1[.",
          "6U est uniforme sur [0, 6[.",
          "⌊6U⌋ vaut 0, 1, 2, 3, 4 ou 5, chacun avec probabilité 1/6.",
          "On renvoie ⌊6U⌋ + 1, qui vaut 1 à 6.",
        ],
      },
    },
    [
      num(
        "U ∼ U([0, 1]). P(U < 0,3) ?",
        0.3,
        "Pour une uniforme sur [0, 1], P(U < p) = p.",
        { shown: "0,3" },
      ),
      qcm(
        "Une pièce donne pile avec probabilité 0,7. Comment la simuler ?",
        [
          "Pile si U < 0,7",
          "Pile si U > 0,7",
          "Pile si U = 0,7",
          "Pile si U < 0,3",
        ],
        0,
        "P(U < 0,7) = 0,7. « U > 0,3 » marcherait aussi, mais pas « U > 0,7 ».",
      ),
      qcm(
        "Comment obtenir un nombre uniforme sur [2, 5] ?",
        ["2 + 3U", "5U", "2U + 5", "3 + 2U"],
        0,
        "a + (b − a)U avec a = 2 et b = 5. 3U va de 0 à 3, puis on décale de 2.",
      ),
      num(
        "U = 0,42. Que renvoie ⌊6U⌋ + 1 ?",
        3,
        "6 × 0,42 = 2,52, partie entière 2, puis 2 + 1 = 3.",
        {
          steps: ["6 × 0,42 = 2,52.", "⌊2,52⌋ = 2.", "2 + 1 = 3."],
        },
      ),
      num(
        "On simule un dé par ⌊6U⌋ + 1. Quelle est la plus petite valeur de U qui donne 4 ?",
        0.5,
        "On obtient 4 quand ⌊6U⌋ = 3, soit 3 ≤ 6U < 4, donc U ∈ [0,5 ; 0,667[.",
        { shown: "0,5" },
      ),
      num(
        "Combien d'appels à random() pour simuler une B(10, p) comme somme de Bernoulli ?",
        10,
        "Une Bernoulli par essai, donc 10 appels.",
        {},
      ),
      vf(
        "Si U ∼ U([0, 1]), alors 1 − U ∼ U([0, 1]).",
        true,
        "P(1 − U ≤ t) = P(U ≥ 1 − t) = t. Même loi.",
      ),
      qcm(
        "Pour un point uniforme dans le carré [0, 1]^{2}, il faut",
        [
          "deux appels, X = U_{1} et Y = U_{2}",
          "un seul appel, X = Y = U",
          "deux appels, X = U_{1} et Y = U_{1}U_{2}",
          "trois appels",
        ],
        0,
        "Les deux coordonnées doivent être uniformes et indépendantes. X = Y = U ne donne que la diagonale.",
      ),
      num(
        "Les appels successifs donnent 0,81, puis 0,12, puis 0,55. On simule des Bernoulli de paramètre 0,5 avec « 1 si U < 0,5 ». Combien de 1 obtient-on ?",
        1,
        "Seul 0,12 est sous 0,5.",
        {},
      ),
    ],
  ),

  lesson(
    "sim-disc",
    "disc",
    "Lois discrètes par inversion",
    {
      points: [
        "On range les valeurs x_{1}, x_{2}, … et on calcule les probabilités cumulées F_{1} = p_{1}, F_{2} = p_{1} + p_{2}, et ainsi de suite.",
        "On tire U et on renvoie le premier x_{i} tel que U < F_{i}.",
        "Si on compte i comparaisons pour renvoyer x_{i}, le coût moyen vaut Σ i p_{i}. On le réduit en testant d'abord les valeurs les plus probables.",
        "Binomiale. Somme de n Bernoulli (n appels), ou inversion directe.",
        "Géométrique. On compte les essais jusqu'au premier succès (1/p appels en moyenne), ou en un seul appel X = ⌈ln U/ln(1 − p)⌉.",
      ],
      example: {
        prompt:
          "P(X = 1) = 0,2, P(X = 2) = 0,5, P(X = 3) = 0,3 et U = 0,63. Que renvoie l'inversion ?",
        steps: [
          "Cumuls. F_{1} = 0,2, F_{2} = 0,7, F_{3} = 1.",
          "0,63 < 0,2 ? Non.",
          "0,63 < 0,7 ? Oui. On renvoie 2.",
        ],
      },
    },
    [
      num("Cumul F_{2} = P(X ≤ 2) ?", 0.5, "0,1 + 0,4 = 0,5.", {
        shown: "0,5",
        context: LAW,
      }),
      num(
        "U = 0,05. Valeur renvoyée par l'inversion ?",
        1,
        "0,05 < F_{1} = 0,1. On renvoie 1.",
        { context: LAW },
      ),
      num(
        "U = 0,72. Valeur renvoyée ?",
        3,
        "Cumuls 0,1, 0,5, 0,8, 1. 0,72 < 0,8, on renvoie 3.",
        {
          context: LAW,
          steps: [
            "Cumuls. F_{1} = 0,1, F_{2} = 0,5, F_{3} = 0,8, F_{4} = 1.",
            "0,72 n'est pas < 0,1 ni < 0,5.",
            "0,72 < 0,8, donc on renvoie 3.",
          ],
        },
      ),
      num(
        "U = 0,95. Valeur renvoyée ?",
        4,
        "0,95 dépasse 0,8, on arrive à F_{4} = 1.",
        { context: LAW },
      ),
      num(
        "On teste dans l'ordre 1, 2, 3, 4 et on compte i comparaisons pour renvoyer la i-ième valeur. Coût moyen ?",
        2.6,
        "1 × 0,1 + 2 × 0,4 + 3 × 0,3 + 4 × 0,2 = 2,6.",
        {
          shown: "2,6",
          context: LAW,
          steps: [
            "1 × 0,1 = 0,1.",
            "2 × 0,4 = 0,8.",
            "3 × 0,3 = 0,9.",
            "4 × 0,2 = 0,8.",
            "Total 2,6.",
          ],
        },
      ),
      num(
        "Et si on teste du plus probable au moins probable, dans l'ordre 2, 3, 4, 1 ?",
        2,
        "1 × 0,4 + 2 × 0,3 + 3 × 0,2 + 4 × 0,1 = 2. On gagne 0,6 comparaison en moyenne.",
        { context: LAW },
      ),
      num(
        "Pour G(p), on compte les essais jusqu'au premier succès. Nombre moyen d'appels à random() pour p = 0,25 ?",
        4,
        "Un appel par essai, et E[X] = 1/p = 4 essais.",
        {},
      ),
      qcm(
        "Méthode en un seul appel pour X ∼ G(p) ?",
        ["⌈ln U/ln(1 − p)⌉", "⌊pU⌋", "−ln(U)/p", "U/p"],
        0,
        "P(X > k) = P(U < (1 − p)^{k}) = (1 − p)^{k}, la queue de la loi géométrique.",
        {
          steps: [
            "X > k ⟺ ln U/ln(1 − p) > k.",
            "ln(1 − p) < 0, donc en multipliant le sens s'inverse. ln U < k ln(1 − p).",
            "exp est croissante. U < (1 − p)^{k}.",
            "P(X > k) = (1 − p)^{k}. C'est bien G(p).",
          ],
        },
      ),
      num(
        "Avec cette formule, p = 1/2 et U = 0,2. Valeur de X ?",
        3,
        "ln 0,2/ln 0,5 ≈ (−1,609)/(−0,693) ≈ 2,32, arrondi au-dessus, 3.",
        {
          steps: [
            "ln 0,2 ≈ −1,609 et ln 0,5 ≈ −0,693.",
            "Quotient ≈ 2,32.",
            "⌈2,32⌉ = 3.",
          ],
        },
      ),
      ordre(
        "Remets dans l'ordre l'inversion d'une loi discrète.",
        [
          "Calculer les probabilités cumulées",
          "Tirer U uniforme sur [0, 1[",
          "Chercher le premier i tel que U < F_{i}",
          "Renvoyer x_{i}",
        ],
        "Cumuls, tirage, recherche, résultat.",
      ),
    ],
  ),

  lesson(
    "sim-inv",
    "inv",
    "Méthode d'inversion (cas continu)",
    {
      points: [
        "Si F est la fonction de répartition de X et U ∼ U([0, 1]), alors F^{−1}(U) a la même loi que X.",
        "En pratique, on résout F(x) = u pour écrire x en fonction de u.",
        "Exponentielle. 1 − e^{−λx} = u donne x = −ln(1 − u)/λ. Comme 1 − U est aussi uniforme, on utilise −ln(U)/λ.",
        "Un seul appel à random() par valeur simulée.",
        "Il faut savoir inverser F. Ce n'est pas le cas pour la loi normale.",
      ],
      example: {
        prompt: "Simuler X de densité 2x sur [0, 1].",
        steps: [
          "F(x) = ∫_{0}^{x} 2t dt = x^{2} sur [0, 1].",
          "On résout x^{2} = u avec x ≥ 0. x = √u.",
          "On renvoie √U. Un seul appel.",
        ],
      },
    },
    [
      qcm(
        "F(x) = x^{3} sur [0, 1]. Formule d'inversion ?",
        ["U^{1/3}", "U^{3}", "3U", "U/3"],
        0,
        "x^{3} = u donne x = u^{1/3}.",
      ),
      num(
        "On simule E(2) par −ln(U)/2 avec U = 0,5. Valeur obtenue ? (à 0,001 près)",
        Math.LN2 / 2,
        "−ln 0,5/2 = ln 2/2 ≈ 0,347.",
        {
          shown: "ln(2)/2 ≈ 0,347",
          tolerance: 0.001,
        },
      ),
      qcm(
        "Pour simuler U([a, b]) par inversion, on renvoie",
        ["a + (b − a)U", "(b − a)U", "a + bU", "U/(b − a)"],
        0,
        "F(x) = (x − a)/(b − a). (x − a)/(b − a) = u donne x = a + (b − a)u.",
      ),
      qcm(
        "F(x) = 1 − 1/x^{2} pour x ≥ 1. Formule d'inversion ?",
        ["1/√(1 − U)", "√(1 − U)", "1 − U^{2}", "1/(1 − U)"],
        0,
        "1 − 1/x^{2} = u donne x^{2} = 1/(1 − u), puis x = 1/√(1 − u).",
        {
          steps: [
            "1 − 1/x^{2} = u.",
            "1/x^{2} = 1 − u.",
            "x^{2} = 1/(1 − u).",
            "x ≥ 1, donc x = 1/√(1 − u). On peut aussi renvoyer 1/√U.",
          ],
        },
      ),
      vf(
        "L'inversion demande de savoir calculer F^{−1}.",
        true,
        "C'est sa limite. Quand F n'a pas d'inverse simple, on passe au rejet ou à une méthode dédiée.",
      ),
      qcm(
        "Pourquoi peut-on remplacer −ln(1 − U)/λ par −ln(U)/λ ?",
        [
          "Parce que 1 − U a la même loi que U",
          "Parce que ln(1 − U) = ln U",
          "Parce que λ est positif",
          "On ne peut pas",
        ],
        0,
        "Seule la loi compte. 1 − U et U sont toutes deux uniformes sur [0, 1].",
      ),
      num(
        "Combien d'appels à random() pour simuler 1000 valeurs de E(λ) par inversion ?",
        1000,
        "Un appel par valeur.",
        {},
      ),
      qcm(
        "La loi normale se simule-t-elle facilement par inversion ?",
        [
          "Non, sa fonction de répartition n'a pas de formule simple à inverser",
          "Oui, F^{−1} est une formule simple",
          "Oui, c'est −ln U",
          "Non, elle n'a pas de densité",
        ],
        0,
        "Sa fonction de répartition s'écrit avec une intégrale sans formule simple.",
      ),
      num(
        "Densité 3x^{2} sur [0, 1], inversion avec U = 0,125. Valeur obtenue ?",
        0.5,
        "F(x) = x^{3}, donc on renvoie U^{1/3} = 0,125^{1/3} = 0,5.",
        {
          shown: "0,5",
          steps: [
            "F(x) = x^{3}.",
            "Inversion, X = U^{1/3}.",
            "0,5^{3} = 0,125, donc 0,125^{1/3} = 0,5.",
          ],
        },
      ),
    ],
  ),

  lesson(
    "sim-reject",
    "reject",
    "Méthode du rejet",
    {
      points: [
        "Pour tirer un point uniforme dans une zone A compliquée, on tire un point uniforme dans une zone simple B qui contient A (un rectangle). On le garde s'il est dans A, sinon on recommence.",
        "Chaque essai réussit avec la probabilité p = aire(A)/aire(B).",
        "Le nombre d'essais suit la loi géométrique G(p). En moyenne 1/p essais.",
        "Un essai dans un rectangle coûte 2 appels à random(), donc 2/p appels en moyenne.",
        "La proportion d'essais acceptés estime p, donc aire(A) ≈ p̂ × aire(B).",
      ],
      example: {
        prompt: "Tirer un point uniforme dans le disque de rayon 1.",
        steps: [
          "B = carré [−1, 1]^{2}, d'aire 4. A = disque, d'aire π.",
          "On tire X = 2U_{1} − 1 et Y = 2U_{2} − 1.",
          "On garde le point si X^{2} + Y^{2} ≤ 1, sinon on recommence.",
          "p = π/4 ≈ 0,785. En moyenne 4/π ≈ 1,27 essais, soit environ 2,55 appels.",
        ],
      },
    },
    [
      num(
        "Disque de rayon 1 dans le carré [−1, 1]^{2}. Probabilité d'accepter un essai ? (à 0,001 près)",
        Math.PI / 4,
        "π/4 ≈ 0,785, aire du disque sur aire du carré.",
        {
          shown: "π/4 ≈ 0,785",
          tolerance: 0.001,
        },
      ),
      num(
        "Nombre moyen d'essais ? (à 0,01 près)",
        4 / Math.PI,
        "1/p = 4/π ≈ 1,27.",
        { shown: "4/π ≈ 1,27", tolerance: 0.01 },
      ),
      qcm(
        "Comment estimer π avec cette méthode et N essais ?",
        [
          "4 × (nombre de points acceptés)/N",
          "(nombre de points acceptés)/N",
          "N/(nombre de points acceptés)",
          "On ne peut pas",
        ],
        0,
        "La proportion acceptée estime π/4, on multiplie par 4.",
      ),
      num(
        "Zone sous y = 1/x pour x ∈ [1, 2], dans le rectangle [1, 2] × [0, 1]. Probabilité d'accepter ? (à 0,001 près)",
        Math.LN2,
        "Aire de la zone, ∫_{1}^{2} 1/x dx = ln 2 ≈ 0,693, sur une aire de rectangle égale à 1.",
        {
          shown: "ln 2 ≈ 0,693",
          tolerance: 0.001,
        },
      ),
      qcm(
        "Dans ce rectangle, quand garde-t-on le point (X, Y) ?",
        ["Si Y ≤ 1/X", "Si Y ≥ 1/X", "Si X ≤ 1/Y", "Si X + Y ≤ 1"],
        0,
        "Le point doit être sous la courbe.",
      ),
      num(
        "Sur 1000 essais, 690 sont acceptés. Estimation de ln 2 ?",
        0.69,
        "p̂ × aire du rectangle = 690/1000 × 1 = 0,69.",
        { shown: "0,69" },
      ),
      num(
        "Un rejet accepte avec probabilité 0,25 et chaque essai coûte 2 appels. Nombre moyen d'appels ?",
        8,
        "1/0,25 = 4 essais en moyenne, × 2 appels = 8.",
        {},
      ),
      qcm(
        "Loi du nombre d'essais jusqu'à la première acceptation ?",
        ["Géométrique G(p)", "Binomiale", "Poisson", "Uniforme"],
        0,
        "Des essais indépendants jusqu'au premier succès, c'est la définition de G(p).",
      ),
      vf(
        "Plus le rectangle colle à la zone, plus la méthode est rapide.",
        true,
        "p = aire(A)/aire(B) augmente, donc 1/p diminue.",
      ),
      num(
        "Sans rejet, pour la zone sous 1/x sur [1, 2], on tire X de densité 1/(x ln 2) par inversion (X = 2^{U}), puis Y uniforme sur [0, 1/X]. Combien d'appels à random() par point ?",
        2,
        "Un appel pour X, un pour Y. Toujours 2, jamais de recommencement.",
        {},
      ),
    ],
  ),

  lesson(
    "sim-mc",
    "mc",
    "Monte-Carlo et intervalle de confiance",
    {
      points: [
        "Pour estimer I = E[g(X)], on simule X_{1}, …, X_{N} et on calcule la moyenne Î = (g(X_{1}) + … + g(X_{N}))/N.",
        "La loi des grands nombres garantit que Î tend vers I.",
        "Intervalle de confiance à 95 %, grâce au TCL. Î ± 1,96 σ̂/√N, où σ̂ est l'écart type estimé des g(X_{i}).",
        "Pour une proportion p̂ (le rejet), σ̂ = √(p̂(1 − p̂)).",
        "L'erreur est en 1/√N. La diviser par 10 demande 100 fois plus de simulations.",
      ],
      example: {
        prompt:
          "On estime ln 2 par rejet. Sur N = 10 000 essais, p̂ = 0,69. Intervalle de confiance à 95 % ?",
        steps: [
          "σ̂ = √(0,69 × 0,31) = √0,2139 ≈ 0,4625.",
          "σ̂/√N = 0,4625/100 ≈ 0,0046.",
          "1,96 × 0,0046 ≈ 0,0091.",
          "IC ≈ [0,681 ; 0,699]. Il contient bien ln 2 ≈ 0,693.",
        ],
      },
    },
    [
      num(
        "Pour estimer ∫_{0}^{1} g(x) dx, on tire des U_{i} uniformes. Les valeurs g(U_{i}) sont 0,2, 0,5, 0,8 et 0,5. Estimation ?",
        0.5,
        "La moyenne. (0,2 + 0,5 + 0,8 + 0,5)/4 = 2/4 = 0,5.",
        { shown: "0,5" },
      ),
      num(
        "p̂ = 0,5 et N = 100. Demi-largeur de l'IC à 95 % ? (à 0,001 près)",
        0.098,
        "1,96 × √(0,25)/√100 = 1,96 × 0,05 = 0,098.",
        {
          shown: "0,098",
          tolerance: 0.001,
          steps: [
            "σ̂ = √(0,5 × 0,5) = 0,5.",
            "σ̂/√N = 0,5/10 = 0,05.",
            "1,96 × 0,05 = 0,098.",
          ],
        },
      ),
      num(
        "Même p̂, avec N = 10 000. Demi-largeur ? (à 0,0001 près)",
        0.0098,
        "√N passe de 10 à 100, la largeur est divisée par 10. 0,0098.",
        {
          shown: "0,0098",
          tolerance: 0.0001,
        },
      ),
      num(
        "Combien de fois plus de simulations faut-il pour diviser l'erreur par 10 ?",
        100,
        "L'erreur est en 1/√N. Pour la diviser par 10, il faut √N dix fois plus grand, donc N cent fois plus grand.",
        {},
      ),
      qcm(
        "Quel théorème donne la forme de l'intervalle de confiance ?",
        [
          "Le théorème central limite",
          "La loi des grands nombres seule",
          "La formule de Bayes",
          "Markov",
        ],
        0,
        "C'est le TCL qui fait apparaître la loi normale et le 1,96.",
      ),
      qcm(
        "Quel théorème assure que l'estimation converge vers la vraie valeur ?",
        [
          "La loi des grands nombres",
          "Le théorème central limite",
          "Markov",
          "Bayes",
        ],
        0,
        "La moyenne empirique tend vers l'espérance.",
      ),
      num(
        "On estime π par 4p̂ avec p̂ = 0,785. Estimation de π ?",
        3.14,
        "4 × 0,785 = 3,14.",
        { shown: "3,14" },
      ),
      vf(
        "Un intervalle de confiance à 95 % contient toujours la vraie valeur.",
        false,
        "Seulement dans environ 95 % des expériences. Une fois sur vingt environ, il la manque.",
      ),
      num(
        "L'erreur est de l'ordre de 1/√N. Avec N = 400, que vaut 1/√N ?",
        0.05,
        "√400 = 20, et 1/20 = 0,05.",
        { shown: "0,05" },
      ),
    ],
  ),
];

const CARDS = [
  card(
    "sim-card-event",
    "basics",
    "Simuler un événement de probabilité p ?",
    "Tirer U et tester U < p.",
  ),
  card("sim-card-unif", "basics", "Simuler U([a, b]) ?", "a + (b − a)U."),
  card(
    "sim-card-int",
    "basics",
    "Simuler un entier uniforme entre 1 et n ?",
    "⌊nU⌋ + 1.",
  ),
  card(
    "sim-card-disc",
    "disc",
    "Inversion d'une loi discrète ?",
    "Premier x_{i} tel que U < F_{i}, avec F_{i} les probabilités cumulées.",
  ),
  card(
    "sim-card-cost",
    "disc",
    "Coût moyen de l'inversion discrète ?",
    "Σ i p_{i}. On teste les valeurs les plus probables d'abord.",
  ),
  card("sim-card-geo", "disc", "G(p) en un appel ?", "⌈ln U/ln(1 − p)⌉."),
  card(
    "sim-card-inv",
    "inv",
    "Méthode d'inversion ?",
    "X = F^{−1}(U) avec U uniforme.",
  ),
  card("sim-card-exp", "inv", "Simuler E(λ) ?", "−ln(U)/λ."),
  card(
    "sim-card-rej",
    "reject",
    "Méthode du rejet, probabilité d'acceptation et nombre moyen d'essais ?",
    "p = aire(A)/aire(B), et 1/p essais en moyenne (loi géométrique).",
  ),
  card(
    "sim-card-ic",
    "mc",
    "IC à 95 % d'une estimation de Monte-Carlo ?",
    "Î ± 1,96 σ̂/√N. Pour une proportion, σ̂ = √(p̂(1 − p̂)).",
  ),
];

export const SIMULATION_COURSE: Course = {
  chapters: CHAPTERS,
  lessons: LESSONS,
  cards: CARDS,
  math: true,
};
