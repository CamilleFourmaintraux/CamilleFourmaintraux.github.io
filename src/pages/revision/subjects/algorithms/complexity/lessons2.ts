import type { Context, Lesson } from "../../../practice/types";
import { lesson, mot, num, ordre, qcm, vf } from "../../maths/build";

/** Loops, recursion, graphs and their representations, topological sort. */

const code = (text: string): { context: Context } => ({
  context: { code: text },
});

const NESTED = `pour i de 0 à n − 1 faire
    pour j de 0 à n − 1 faire
        M[i][j] ← 0`;

const NOT_DIAGONAL = `pour i de 0 à n − 1 faire
    pour j de 0 à n − 1 faire
        si i ≠ j alors
            M[i][j] ← 1`;

const TRIANGLE_LOOP = `pour i de 0 à n − 1 faire
    pour j de 0 à i − 1 faire
        T[i][j] ← 1`;

const DOUBLING = `i ← 1
tant que i < n faire
    i ← 2 × i`;

const SEARCH = `pour i de 0 à n − 1 faire
    si A[i] = x alors
        retourner Vrai
retourner Faux`;

const COUNT_DOWN = `fonction compte(k)
    si k = 0 alors
        retourner 0
    retourner 1 + compte(k − 1)`;

const STAR_SLOW = `n ← nombre de sommets de G
pour u de 0 à n − 1 faire
    pour v de 0 à n − 1 faire
        si (u = 0 ou v = 0) et u ≠ v alors
            M(u, v) ← 1`;

const STAR_FAST = `n ← nombre de sommets de G
pour v de 1 à n − 1 faire
    M(0, v) ← 1
    M(v, 0) ← 1`;

const PATH = `pour u de 0 à n − 2 faire
    M(u, u + 1) ← 1
    M(u + 1, u) ← 1`;

const EDGES_MATRIX = `c ← 0
pour u de 0 à n − 1 faire
    pour v de u + 1 à n − 1 faire
        si M(u, v) = 1 alors
            c ← c + 1
retourner c`;

const EDGES_LISTS = `c ← 0
pour u de 0 à n − 1 faire
    pour v dans L(u) faire
        c ← c + 1
retourner c / 2`;

const TRIANGLE = `pour u de 0 à n − 1 faire
    pour v de 0 à n − 1 faire
        pour w de 0 à n − 1 faire
            si M(u, v) = 1 et M(v, w) = 1 et M(u, w) = 1 alors
                retourner Vrai
retourner Faux`;

const DAG: Context = {
  code: `Graphe orienté à 5 sommets, numérotés de 0 à 4.
Arcs  0 → 1,  0 → 2,  1 → 3,  2 → 3,  3 → 4`,
};

const MATRIX: Context = {
  tables: [
    {
      name: "Matrice d'adjacence M",
      columns: ["", "0", "1", "2", "3"],
      rows: [
        ["0", 0, 1, 1, 0],
        ["1", 1, 0, 1, 0],
        ["2", 1, 1, 0, 1],
        ["3", 0, 0, 1, 0],
      ],
    },
  ],
};

export const LESSONS_ADVANCED: Lesson[] = [
  lesson(
    "cx-loops1",
    "loops",
    "Boucles simples et imbriquées",
    {
      points: [
        "Une boucle de n tours dont le corps est en O(1) coûte O(n).",
        "Deux boucles l'une après l'autre (en séquence) s'additionnent. O(n) + O(n) = O(n), et O(n) + O(n^{2}) = O(n^{2}), le plus grand l'emporte.",
        "Deux boucles l'une dans l'autre (imbriquées) se multiplient. n tours dans n tours, c'est n × n = O(n^{2}).",
        "Trois boucles imbriquées de n tours chacune, O(n^{3}).",
        "Un si en O(1) ne change pas l'ordre de grandeur. Dans le pire cas, on compte la branche la plus chère.",
        "Regarder les bornes. Une boucle de 0 à 9 fait 10 tours quel que soit n. Elle est en O(1).",
      ],
      example: {
        prompt:
          "Une boucle pour i de 0 à n − 1 contient une boucle pour j de 0 à n − 1, qui fait M[i][j] ← 0. Complexité ?",
        steps: [
          "La boucle intérieure fait n tours, chacun en O(1). Elle coûte O(n).",
          "La boucle extérieure la répète n fois.",
          "n × n = n^{2} affectations. O(n^{2}).",
        ],
      },
    },
    [
      qcm(
        "Complexité de ce code ?",
        ["O(n)", "O(1)", "O(n^{2})", "O(log n)"],
        0,
        "Une seule boucle de n tours, avec une opération par tour.",
        code(`pour i de 0 à n − 1 faire
    afficher(i)`),
      ),
      qcm(
        "Complexité de ce code ?",
        ["O(n^{2})", "O(n)", "O(2n)", "O(n^{3})"],
        0,
        "Deux boucles imbriquées de n tours. n × n = n^{2}.",
        code(NESTED),
      ),
      num(
        "Combien de fois l'affectation M[i][j] ← 0 est-elle faite pour n = 7 ?",
        49,
        "7 tours de i, et pour chacun 7 tours de j. 7 × 7 = 49.",
        code(NESTED),
      ),
      qcm(
        "Complexité de ce code ?",
        ["O(n)", "O(n^{2})", "O(1)", "O(2^{n})"],
        0,
        "Deux boucles en séquence, pas imbriquées. n + n = 2n, c'est un O(n).",
        code(`pour i de 0 à n − 1 faire
    s ← s + A[i]
pour j de 0 à n − 1 faire
    p ← p × A[j]`),
      ),
      qcm(
        "Complexité de ce code ?",
        ["O(n)", "O(n^{2})", "O(10)", "O(1)"],
        0,
        "La boucle intérieure fait toujours 10 tours, c'est une constante. 10n, donc O(n).",
        code(`pour i de 0 à n − 1 faire
    pour j de 0 à 9 faire
        x ← x + i × j`),
      ),
      qcm(
        "Complexité de ce code ?",
        ["O(n^{3})", "O(n^{2})", "O(3n)", "O(n)"],
        0,
        "Trois boucles imbriquées de n tours chacune. n × n × n.",
        code(`pour i de 0 à n − 1 faire
    pour j de 0 à n − 1 faire
        pour k de 0 à n − 1 faire
            C[i][j] ← C[i][j] + A[i][k] × B[k][j]`),
      ),
      qcm(
        "Complexité de ce code, pour une matrice de n lignes et m colonnes ?",
        ["O(nm)", "O(n^{2})", "O(n + m)", "O(m)"],
        0,
        "n tours, et dans chacun m tours. n × m.",
        code(`pour i de 0 à n − 1 faire
    pour j de 0 à m − 1 faire
        s ← s + T[i][j]`),
      ),
      num(
        "Combien de fois l'affectation M[i][j] ← 1 est-elle faite pour n = 5 ?",
        20,
        "Il y a 5 × 5 = 25 couples (i, j), dont 5 avec i = j. 25 − 5 = 20, soit n(n − 1).",
        {
          ...code(NOT_DIAGONAL),
          steps: [
            "Les deux boucles parcourent 5 × 5 = 25 couples.",
            "Le test i ≠ j écarte la diagonale, 5 couples.",
            "25 − 5 = 20 affectations.",
          ],
        },
      ),
      qcm(
        "Et la complexité de ce code ?",
        ["O(n^{2})", "O(n)", "O(n^{2} − n)", "O(1)"],
        0,
        "Le test est fait n^{2} fois, même quand il est faux. n^{2} tests et n(n − 1) affectations, c'est un O(n^{2}).",
        code(NOT_DIAGONAL),
      ),
      qcm(
        "Complexité dans le pire cas de ce code ?",
        ["O(n^{2})", "O(n)", "O(1)", "O(n log n)"],
        0,
        "Dans le pire cas, toutes les cases sont négatives, et la boucle intérieure tourne à chaque fois. n × n.",
        code(`pour i de 0 à n − 1 faire
    si A[i] < 0 alors
        pour j de 0 à n − 1 faire
            B[j] ← B[j] + 1`),
      ),
      vf(
        "Une boucle qui va de 1 à 1 000 000, sans dépendre de n, est en O(1).",
        true,
        "Un million est une constante. C'est long, mais ça ne grandit pas avec n.",
      ),
    ],
  ),

  lesson(
    "cx-loops2",
    "loops",
    "Boucles dépendantes et boucles qui divisent",
    {
      points: [
        "Quand la boucle intérieure dépend de la boucle extérieure (pour j de 0 à i − 1), on compte les tours avec une somme. Σ_{i=0}^{n−1} i = n(n − 1)/2.",
        "n(n − 1)/2 reste un O(n^{2}). Ne parcourir que la moitié d'une matrice divise le travail par 2, sans changer la famille.",
        "Trois boucles en triangle (j < i et k < j) font environ n^{3}/6 tours, toujours O(n^{3}).",
        "Une variable qui double à chaque tour (i ← 2i) atteint n en environ log_{2}(n) tours. Pareil pour une variable divisée par 2 à chaque tour. O(log n).",
        "Une boucle de n tours dont le corps est en O(log n) coûte O(n log n).",
        "Une boucle qui peut s'arrêter tôt (retourner dès qu'on trouve) se compte dans le pire cas, quand on ne trouve rien.",
      ],
      example: {
        prompt:
          "pour i de 0 à n − 1, pour j de 0 à i − 1, T[i][j] ← 1. Combien de tours au total ?",
        steps: [
          "Pour i = 0, la boucle en j fait 0 tour. Pour i = 1, 1 tour. Pour i = 2, 2 tours, et ainsi de suite.",
          "Au total 0 + 1 + 2 + … + (n − 1) = Σ_{i=0}^{n−1} i.",
          "= n(n − 1)/2.",
          "C'est n^{2}/2 − n/2, donc O(n^{2}).",
        ],
      },
    },
    [
      num(
        "Combien de fois l'affectation est-elle faite pour n = 5 ?",
        10,
        "0 + 1 + 2 + 3 + 4 = 10, soit n(n − 1)/2 avec n = 5.",
        {
          ...code(TRIANGLE_LOOP),
          steps: [
            "i = 0, 0 tour. i = 1, 1 tour. i = 2, 2 tours. i = 3, 3 tours. i = 4, 4 tours.",
            "0 + 1 + 2 + 3 + 4 = 10.",
            "Avec la formule, 5 × 4/2 = 10.",
          ],
        },
      ),
      qcm(
        "Complexité de ce code ?",
        [
          "O(n^{2})",
          "O(n)",
          "O(n log n)",
          "O(n^{2}/2), qui est plus petit que O(n^{2})",
        ],
        0,
        "n(n − 1)/2 tours. Le facteur 1/2 disparaît dans le O.",
        code(TRIANGLE_LOOP),
      ),
      num(
        "Combien de tours fait la boucle intérieure au total pour n = 4 ?",
        10,
        "i = 0, j va de 0 à 3 (4 tours). Puis 3, 2, 1. 4 + 3 + 2 + 1 = 10.",
        code(`pour i de 0 à n − 1 faire
    pour j de i à n − 1 faire
        s ← s + A[j]`),
      ),
      qcm(
        "Complexité de ce code ?",
        ["O(log n)", "O(n)", "O(n/2)", "O(1)"],
        0,
        "i vaut 1, 2, 4, 8, … et dépasse n après environ log_{2}(n) tours.",
        code(DOUBLING),
      ),
      num(
        "Avec ce code et n = 100, combien de tours fait la boucle ?",
        7,
        "i prend les valeurs 1, 2, 4, 8, 16, 32, 64 au début des tours, puis 128 arrête la boucle. 7 tours.",
        {
          ...code(DOUBLING),
          hint: "Écris les valeurs de i une par une.",
          steps: [
            "Tour 1, i passe de 1 à 2. Tour 2, de 2 à 4. Tour 3, de 4 à 8.",
            "Tour 4, de 8 à 16. Tour 5, de 16 à 32. Tour 6, de 32 à 64.",
            "Tour 7, de 64 à 128. 128 < 100 est faux, la boucle s'arrête.",
            "7 tours, et log_{2}(100) ≈ 6,6.",
          ],
        },
      ),
      qcm(
        "Complexité de ce code ? (div est la division entière)",
        ["O(log n)", "O(n)", "O(n/2)", "O(n^{2})"],
        0,
        "On divise i par 2 à chaque tour. Il faut environ log_{2}(n) divisions pour arriver à 1.",
        code(`i ← n
tant que i > 1 faire
    i ← i div 2`),
      ),
      qcm(
        "Complexité de ce code ?",
        ["O(n log n)", "O(n^{2})", "O(log n)", "O(n)"],
        0,
        "La boucle intérieure double j, elle fait environ log_{2}(n) tours. Elle est répétée n fois.",
        code(`pour i de 0 à n − 1 faire
    j ← 1
    tant que j < n faire
        j ← 2 × j`),
      ),
      qcm(
        "Complexité de ce code ?",
        [
          "O(n^{3})",
          "O(n^{2})",
          "O(n^{3}/6), donc plus petit que O(n^{3})",
          "O(n log n)",
        ],
        0,
        "Le nombre de tours est le nombre de triplets w < v < u, environ n^{3}/6. Le 1/6 disparaît dans le O.",
        code(`pour u de 0 à n − 1 faire
    pour v de 0 à u − 1 faire
        pour w de 0 à v − 1 faire
            s ← s + 1`),
      ),
      num(
        "Avec ce même code et n = 5, combien vaut s à la fin (s part de 0) ?",
        10,
        "On compte les triplets 0 ≤ w < v < u ≤ 4, c'est choisir 3 nombres parmi 5. C(5, 3) = 10.",
        {
          ...code(`pour u de 0 à n − 1 faire
    pour v de 0 à u − 1 faire
        pour w de 0 à v − 1 faire
            s ← s + 1`),
          steps: [
            "Chaque tour correspond à 3 nombres différents rangés dans l'ordre w < v < u.",
            "Il y a autant de tours que de façons de choisir 3 nombres parmi {0, 1, 2, 3, 4}.",
            "C(5, 3) = 5 × 4 × 3/(3 × 2 × 1) = 10.",
          ],
        },
      ),
      qcm(
        "Complexité dans le pire cas de cette recherche ?",
        ["O(n)", "O(1)", "O(log n)", "O(n^{2})"],
        0,
        "Le pire cas est quand x n'est pas dans le tableau. On fait alors les n tours.",
        code(SEARCH),
      ),
      vf(
        "Si x est dans la première case, cette recherche s'arrête tout de suite. Sa complexité dans le pire cas est donc O(1).",
        false,
        "C'est le meilleur cas, pas le pire. Le pire cas reste O(n).",
        code(SEARCH),
      ),
    ],
  ),

  lesson(
    "cx-rec",
    "rec",
    "Fonctions récursives et récurrences",
    {
      points: [
        "Pour une fonction récursive, on note u_{k} son coût sur une entrée de taille k. On écrit u_{k} en fonction du coût de l'appel récursif. C'est une relation de récurrence.",
        "u_{k} = u_{k−1} + c (un travail constant puis un appel sur k − 1) donne u_{n} = c × n + u_{0}. O(n).",
        "u_{k} = u_{k−1} + c × k donne c × (1 + 2 + … + n) + u_{0}. O(n^{2}).",
        "u_{k} = u_{k−1} + c × k^{2} donne une somme de carrés. O(n^{3}).",
        "u_{k} = u_{k/2} + c (on garde une seule moitié) donne O(log n), comme la recherche dichotomique.",
        "u_{k} = 2u_{k/2} + c × k (deux moitiés puis un travail linéaire) donne O(n log n), comme le tri fusion.",
        "Pour être sûr d'une borne, on la prouve par récurrence. On suppose qu'elle est vraie au rang k − 1, on remplace dans la relation, et on la retrouve au rang k.",
      ],
      example: {
        prompt:
          "On a u_{k} ≤ u_{k−1} + 3k + 2 et u_{0} = 1. Quel est l'ordre de grandeur de u_{n} ?",
        steps: [
          "On déroule. u_{n} ≤ (3n + 2) + (3(n − 1) + 2) + … + (3 × 1 + 2) + u_{0}.",
          "On regroupe. 3 × (1 + 2 + … + n) + 2n + 1.",
          "= 3n(n + 1)/2 + 2n + 1.",
          "Le terme dominant est 3n^{2}/2, donc u_{n} = O(n^{2}).",
        ],
      },
    },
    [
      qcm(
        "Quelle relation décrit le coût de compte(k) ?",
        [
          "u_{k} = u_{k−1} + c",
          "u_{k} = 2u_{k−1} + c",
          "u_{k} = u_{k/2} + c",
          "u_{k} = u_{k−1} + c × k",
        ],
        0,
        "Un test et une addition (coût constant c), puis un seul appel sur k − 1.",
        code(COUNT_DOWN),
      ),
      qcm(
        "Quelle est la complexité de compte(n) ?",
        ["O(n)", "O(1)", "O(n^{2})", "O(log n)"],
        0,
        "n appels, chacun en temps constant. c × n + u_{0}.",
        code(COUNT_DOWN),
      ),
      num(
        "u_{k} = u_{k−1} + 2 et u_{0} = 3. Calcule u_{5}.",
        13,
        "On ajoute 2 cinq fois à 3. 3 + 5 × 2 = 13.",
        {
          steps: [
            "u_{1} = 3 + 2 = 5.",
            "u_{2} = 7, u_{3} = 9, u_{4} = 11.",
            "u_{5} = 13.",
          ],
        },
      ),
      num(
        "u_{k} = u_{k−1} + k et u_{0} = 0. Calcule u_{6}.",
        21,
        "u_{6} = 1 + 2 + 3 + 4 + 5 + 6 = 6 × 7/2 = 21.",
        {
          steps: [
            "En déroulant, u_{6} = 6 + 5 + 4 + 3 + 2 + 1 + u_{0}.",
            "u_{0} = 0.",
            "1 + 2 + … + 6 = 6 × 7/2 = 21.",
          ],
        },
      ),
      qcm(
        "u_{k} = u_{k−1} + k donne…",
        ["O(n^{2})", "O(n)", "O(log n)", "O(2^{n})"],
        0,
        "u_{n} = n(n + 1)/2 + u_{0}, un O(n^{2}).",
      ),
      num(
        "u_{k} = u_{k/2} + 1 et u_{1} = 0. Calcule u_{32}.",
        5,
        "32, 16, 8, 4, 2, 1. Cinq divisions par 2, chacune ajoute 1.",
        {
          steps: [
            "u_{32} = u_{16} + 1 = u_{8} + 2 = u_{4} + 3.",
            "= u_{2} + 4 = u_{1} + 5.",
            "u_{1} = 0, donc u_{32} = 5 = log_{2}(32).",
          ],
        },
      ),
      qcm(
        "u_{k} = u_{k/2} + 1 donne…",
        ["O(log n)", "O(n)", "O(n/2)", "O(1)"],
        0,
        "On ajoute 1 à chaque division par 2, et il y a log_{2}(n) divisions.",
      ),
      qcm(
        "Une fonction récursive lit les k cases d'une ligne, puis s'appelle sur k − 1. Quelle est sa complexité pour n ?",
        ["O(n^{2})", "O(n)", "O(n log n)", "O(n^{3})"],
        0,
        "u_{k} = u_{k−1} + c × k. On additionne n + (n − 1) + … + 1, soit O(n^{2}).",
      ),
      qcm(
        "Une fonction fait un travail en O(k^{2}) puis s'appelle sur k − 1. Quelle est sa complexité pour n ?",
        ["O(n^{3})", "O(n^{2})", "O(n)", "O(2^{n})"],
        0,
        "u_{k} = u_{k−1} + c × k^{2}. La somme des carrés jusqu'à n est de l'ordre de n^{3}/3.",
      ),
      vf(
        "u_{k} = 2u_{k/2} + k donne O(n log n).",
        true,
        "À chaque niveau de découpage, le travail total vaut environ n, et il y a log_{2}(n) niveaux.",
      ),
      ordre(
        "Remets dans l'ordre une preuve par récurrence que u_{k} ≤ B(k).",
        [
          "Écrire la relation u_{k} ≤ f(k) + u_{k−1}",
          "Vérifier la borne au premier rang",
          "Supposer la borne vraie au rang k − 1",
          "Remplacer u_{k−1} par B(k − 1) dans la relation",
          "Simplifier pour retrouver u_{k} ≤ B(k)",
        ],
        "On part de la relation, on initialise, on suppose au rang k − 1, puis on remplace et on simplifie.",
      ),
    ],
  ),

  lesson(
    "cx-graphrep",
    "graphs",
    "Graphes, n, m et représentations",
    {
      points: [
        "Un graphe a n sommets et m arêtes (on dit arcs s'il est orienté). On exprime les coûts avec n et m.",
        "Graphe non orienté simple, au plus n(n − 1)/2 arêtes. Graphe orienté sans boucle, au plus n(n − 1) arcs. Dans les deux cas, m = O(n^{2}).",
        "Matrice d'adjacence. Un tableau n × n où M(u, v) = 1 s'il y a une arête entre u et v. Place O(n^{2}). Tester si uv est une arête coûte O(1). Lister les voisins de u coûte O(n), car on lit toute la ligne.",
        "Listes d'adjacence. Pour chaque sommet, la liste de ses voisins. Place O(n + m). Lister les voisins de u coûte O(d(u)), où d(u) est son degré. Tester si uv est une arête coûte aussi O(d(u)).",
        "Non orienté, Σ d(u) = 2m, car chaque arête compte pour ses deux bouts. Orienté, la somme des degrés entrants d^{−}(u) vaut m, comme celle des degrés sortants d^{+}(u).",
        "Lister les voisins de tous les sommets coûte O(n^{2}) avec une matrice, et O(n + m) avec des listes.",
        "La clique K_{n} (graphe complet) a toutes les arêtes possibles, n(n − 1)/2. Le cycle C_{n} relie les sommets en rond, il a n arêtes.",
      ],
      example: {
        prompt:
          "Graphe non orienté à 4 sommets, arêtes 01, 02, 12 et 23. Somme des degrés ?",
        steps: [
          "d(0) = 2 (voisins 1 et 2). d(1) = 2 (0 et 2).",
          "d(2) = 3 (0, 1 et 3). d(3) = 1 (2).",
          "2 + 2 + 3 + 1 = 8.",
          "On a bien 8 = 2 × 4 = 2m.",
        ],
      },
    },
    [
      num(
        "Combien d'arêtes au plus dans un graphe non orienté simple à 6 sommets ?",
        15,
        "n(n − 1)/2 = 6 × 5/2 = 15. Une arête par paire de sommets.",
      ),
      num(
        "Combien d'arcs au plus dans un graphe orienté sans boucle à 5 sommets ?",
        20,
        "n(n − 1) = 5 × 4 = 20. Chaque couple (u, v) avec u ≠ v peut porter un arc.",
      ),
      num("Combien d'arêtes a la clique K_{5} ?", 10, "5 × 4/2 = 10."),
      num(
        "Combien d'arêtes a le cycle C_{7} ?",
        7,
        "Un cycle à n sommets a n arêtes.",
      ),
      num(
        "Un graphe non orienté a 10 arêtes. Combien vaut la somme des degrés de ses sommets ?",
        20,
        "Σ d(u) = 2m = 20. Chaque arête est comptée une fois par chacun de ses deux bouts.",
      ),
      num(
        "Combien ce graphe non orienté a-t-il d'arêtes ?",
        4,
        "Il y a 8 cases à 1. La matrice est symétrique, chaque arête apparaît deux fois. 8/2 = 4.",
        {
          context: MATRIX,
          steps: [
            "On compte les 1 dans la matrice, 2 + 2 + 3 + 1 = 8.",
            "Chaque arête uv apparaît en M(u, v) et en M(v, u).",
            "8/2 = 4 arêtes, 01, 02, 12 et 23.",
          ],
        },
      ),
      qcm(
        "Avec une matrice d'adjacence, tester si uv est une arête coûte…",
        ["O(1)", "O(n)", "O(m)", "O(d(u))"],
        0,
        "On lit une seule case, M(u, v).",
      ),
      qcm(
        "Avec une matrice d'adjacence, lister les voisins de u coûte…",
        ["O(n)", "O(1)", "O(d(u))", "O(n^{2})"],
        0,
        "Il faut lire toute la ligne de u, n cases, même si u a peu de voisins.",
      ),
      qcm(
        "Avec des listes d'adjacence, lister les voisins de u coûte…",
        ["O(d(u))", "O(n)", "O(1)", "O(m)"],
        0,
        "On parcourt la liste de u, qui contient exactement ses d(u) voisins.",
      ),
      qcm(
        "Quelle place mémoire prennent des listes d'adjacence ?",
        ["O(n + m)", "O(n^{2})", "O(m)", "O(n)"],
        0,
        "n listes, plus une case par arête (deux en non orienté). O(n + m).",
      ),
      qcm(
        "Un réseau routier a beaucoup de sommets mais peu de routes par sommet. On parcourt toutes les arêtes. Que coûte chaque représentation ?",
        [
          "O(n + m) avec des listes, O(n^{2}) avec une matrice",
          "O(n^{2}) avec des listes, O(n + m) avec une matrice",
          "O(m) dans les deux cas",
          "O(n) dans les deux cas",
        ],
        0,
        "La matrice oblige à lire les n^{2} cases, même vides. Les listes ne contiennent que les arêtes qui existent.",
      ),
      vf(
        "Pour tout graphe simple, m = O(n^{2}), donc un algorithme en O(n + m) est aussi en O(n^{2}).",
        true,
        "m ≤ n(n − 1)/2 (ou n(n − 1) en orienté). Donc n + m ≤ n + n^{2}, un O(n^{2}).",
      ),
    ],
  ),

  lesson(
    "cx-galgos",
    "galgos",
    "Analyser un algorithme de graphe",
    {
      points: [
        "Méthode. Repérer les boucles, compter leurs tours avec n (et m), multiplier pour les boucles imbriquées, additionner pour les boucles en séquence.",
        "Une double boucle sur tous les couples (u, v) d'une matrice coûte O(n^{2}), même si elle ne modifie presque rien.",
        "Une même tâche peut souvent s'écrire mieux. Si on sait d'avance quelles cases changer, une seule boucle suffit.",
        "« pour u de 0 à n − 1, pour v dans L(u) » coûte O(n + m) avec des listes. On visite chaque sommet une fois et chaque liste une fois, et la somme des longueurs des listes est 2m (ou m en orienté).",
        "Chercher un triangle en testant tous les triplets coûte O(n^{3}). Ne tester que w < v < u divise le travail par 6, mais reste O(n^{3}).",
        "Pour un algorithme qui peut s'arrêter tôt (retourner Vrai), le pire cas est celui où il ne trouve rien.",
      ],
      example: {
        prompt:
          "On veut ajouter au graphe toutes les arêtes 0v (une étoile). Deux versions, une double boucle sur (u, v) avec un test, ou une boucle sur v. Laquelle choisir ?",
        steps: [
          "La double boucle teste n^{2} couples, O(n^{2}).",
          "La boucle sur v de 1 à n − 1 fait n − 1 tours de 2 affectations, O(n).",
          "Les deux construisent la même étoile. La seconde est bien meilleure quand n grandit.",
        ],
      },
    },
    [
      qcm(
        "Que construit cet algorithme, sur un graphe sans arête donné par sa matrice M ?",
        [
          "Une étoile, le sommet 0 relié à tous les autres",
          "Une clique",
          "Un cycle",
          "Un chemin",
        ],
        0,
        "Seules les cases de la ligne 0 et de la colonne 0 passent à 1, hors diagonale. Le sommet 0 est relié à tous les autres.",
        code(STAR_SLOW),
      ),
      qcm(
        "Complexité de cet algorithme ?",
        ["O(n^{2})", "O(n)", "O(1)", "O(n + m)"],
        0,
        "Deux boucles imbriquées de n tours. Le test est fait n^{2} fois.",
        code(STAR_SLOW),
      ),
      qcm(
        "Et la complexité de cette seconde version ?",
        ["O(n)", "O(n^{2})", "O(1)", "O(log n)"],
        0,
        "Une seule boucle de n − 1 tours, 2 affectations par tour.",
        code(STAR_FAST),
      ),
      num(
        "Pour n = 6, combien d'affectations M(…) ← 1 fait cette seconde version ?",
        10,
        "v va de 1 à 5, 5 tours de 2 affectations. 10.",
        code(STAR_FAST),
      ),
      qcm(
        "Que construit ce code, et en combien de temps ?",
        [
          "Un chemin, en O(n)",
          "Un cycle, en O(n^{2})",
          "Une clique, en O(n)",
          "Un chemin, en O(n^{2})",
        ],
        0,
        "Il relie 0 à 1, 1 à 2, …, n − 2 à n − 1. C'est un chemin. Une boucle de n − 1 tours, O(n). Il manquerait l'arête entre n − 1 et 0 pour un cycle.",
        code(PATH),
      ),
      qcm(
        "Complexité de ce comptage d'arêtes avec une matrice ?",
        ["O(n^{2})", "O(m)", "O(n + m)", "O(n)"],
        0,
        "La boucle fait n(n − 1)/2 tests, quel que soit le nombre d'arêtes. O(n^{2}).",
        code(EDGES_MATRIX),
      ),
      qcm(
        "Complexité de ce comptage d'arêtes avec des listes d'adjacence ?",
        ["O(n + m)", "O(n^{2})", "O(m^{2})", "O(n)"],
        0,
        "La boucle sur u fait n tours. La boucle intérieure fait d(u) tours, soit Σ d(u) = 2m tours en tout. n + 2m, donc O(n + m).",
        code(EDGES_LISTS),
      ),
      num(
        "Pour un graphe non orienté à 5 sommets et 7 arêtes, combien de tours fait la boucle intérieure en tout ?",
        14,
        "Chaque arête apparaît dans deux listes. Σ d(u) = 2m = 14. D'où le c / 2 à la fin.",
        code(EDGES_LISTS),
      ),
      qcm(
        "Complexité dans le pire cas de cette recherche de triangle ?",
        ["O(n^{3})", "O(n^{2})", "O(n)", "O(m)"],
        0,
        "Trois boucles imbriquées de n tours. Dans le pire cas, aucune ne s'arrête plus tôt.",
        code(TRIANGLE),
      ),
      qcm(
        "Pour quel graphe cette recherche est-elle la plus lente ?",
        [
          "Un graphe sans aucun triangle",
          "Un graphe complet",
          "Un graphe à un seul sommet",
          "Un graphe où 0, 1 et 2 forment un triangle",
        ],
        0,
        "Sans triangle, rien n'arrête les boucles, on teste les n^{3} triplets. Avec un triangle, on peut s'arrêter avant.",
        code(TRIANGLE),
      ),
      num(
        "On ne teste plus que les triplets w < v < u. Pour n = 6, combien de triplets au plus ?",
        20,
        "C'est choisir 3 sommets parmi 6. C(6, 3) = 20, au lieu de 6^{3} = 216.",
        {
          steps: [
            "Un triplet w < v < u revient à choisir 3 sommets distincts.",
            "C(6, 3) = 6 × 5 × 4/(3 × 2 × 1) = 120/6 = 20.",
            "C'est environ n^{3}/6, toujours un O(n^{3}).",
          ],
        },
      ),
      qcm(
        "On cherche un sommet isolé (sans voisin). Avec une matrice, on regarde si une ligne est remplie de 0. Complexité dans le pire cas ?",
        ["O(n^{2})", "O(n)", "O(n + m)", "O(1)"],
        0,
        "Jusqu'à n lignes de n cases. Avec des listes, il suffirait de regarder si chaque liste est vide, O(n).",
      ),
    ],
  ),

  lesson(
    "cx-topo",
    "topo",
    "Tri topologique",
    {
      points: [
        "Un DAG (Directed Acyclic Graph) est un graphe orienté sans circuit.",
        "Un ordre topologique range les sommets de sorte que chaque arc aille vers un sommet placé plus loin. Aucun arc ne revient en arrière.",
        "Une source n'a aucun arc entrant (d^{−}(v) = 0). Un puits n'a aucun arc sortant. Tout DAG non vide a au moins une source et un puits.",
        "Idée. Une source peut toujours être placée en premier. On l'affiche, on la retire avec ses arcs, et on recommence. S'il reste des sommets mais plus aucune source, le graphe a un circuit.",
        "Version naïve avec une matrice. À chaque étape, on recalcule les degrés entrants pour trouver une source, O(k^{2}) avec k sommets restants. O(n^{3}) au total.",
        "Avec un tableau d des degrés entrants, calculé une fois en O(n^{2}), trouver une source coûte O(n) et retirer ses arcs O(n). O(n^{2}) au total.",
        "Avec des listes d'adjacence et une file des sommets de degré entrant 0, chaque sommet entre une fois dans la file et chaque arc est vu une fois. O(n + m) au total.",
      ],
      example: {
        prompt:
          "DAG avec les arcs a → b, a → c, b → d, c → d. Trouver un ordre topologique.",
        steps: [
          "Degrés entrants. a 0, b 1, c 1, d 2. La seule source est a.",
          "On affiche a et on retire ses arcs. b et c passent à 0.",
          "On affiche b, puis c. d passe à 1, puis à 0.",
          "On affiche d. Ordre a, b, c, d (a, c, b, d marche aussi).",
        ],
      },
    },
    [
      qcm(
        "Quelle est la seule source de ce graphe ?",
        ["0", "1", "3", "4"],
        0,
        "Aucun arc n'arrive sur 0. Tous les autres sommets ont au moins un arc entrant.",
        { context: DAG },
      ),
      qcm(
        "Quel est le puits de ce graphe ?",
        ["4", "0", "2", "3"],
        0,
        "Aucun arc ne part de 4.",
        { context: DAG },
      ),
      qcm(
        "Lequel est un ordre topologique de ce graphe ?",
        ["0, 2, 1, 3, 4", "0, 1, 3, 2, 4", "1, 0, 2, 3, 4", "0, 3, 1, 2, 4"],
        0,
        "Dans 0, 1, 3, 2, 4, l'arc 2 → 3 revient en arrière. Dans 1, 0, …, l'arc 0 → 1 revient en arrière. 0, 2, 1, 3, 4 respecte tous les arcs.",
        { context: DAG },
      ),
      vf(
        "Un graphe orienté qui contient le circuit 0 → 1 → 2 → 0 a un ordre topologique.",
        false,
        "Il faudrait placer 0 avant 1, 1 avant 2 et 2 avant 0. C'est impossible.",
      ),
      mot(
        "Donne un ordre topologique du DAG d'arcs a → c, b → c, c → d. Écris les sommets séparés par des virgules.",
        ["a, b, c, d", "b, a, c, d"],
        "a et b sont des sources, elles passent en premier (dans n'importe quel ordre). Puis c, puis d.",
        { placeholder: "x, y, …" },
      ),
      num(
        "Dans un graphe orienté, la somme des degrés entrants vaut 9. Combien a-t-il d'arcs ?",
        9,
        "Chaque arc entre dans exactement un sommet. Σ d^{−}(v) = m.",
      ),
      qcm(
        "Avec une matrice d'adjacence et un tableau d des degrés entrants, retirer une source v et mettre d à jour coûte…",
        ["O(n)", "O(1)", "O(n^{2})", "O(m)"],
        0,
        "On parcourt la ligne de v (n cases) et on diminue d[u] pour chaque arc v → u trouvé.",
      ),
      qcm(
        "Complexité totale de cette version (matrice et tableau des degrés) ?",
        ["O(n^{2})", "O(n^{3})", "O(n + m)", "O(n)"],
        0,
        "Le calcul des degrés coûte O(n^{2}). Puis n étapes, chacune en O(n). O(n^{2}) + O(n^{2}).",
      ),
      qcm(
        "Complexité de la version avec listes d'adjacence et file ?",
        ["O(n + m)", "O(n^{2})", "O(nm)", "O(m)"],
        0,
        "Chaque sommet est mis dans la file et retiré une fois, O(n). Chaque arc est regardé une fois, O(m).",
      ),
      qcm(
        "Dans la version naïve, on cherche une source en recalculant les degrés entrants avec la matrice à chaque étape. Pourquoi est-ce en O(n^{3}) ?",
        [
          "Il y a n étapes, et chacune coûte O(n^{2})",
          "Il y a n^{3} arcs à retirer",
          "Il y a trois boucles sur les arcs",
          "Chaque appel récursif coûte n^{3}",
        ],
        0,
        "Recalculer les degrés lit toute la matrice, O(n^{2}). On le refait pour chacun des n sommets placés.",
      ),
      ordre(
        "Remets dans l'ordre l'algorithme avec une file.",
        [
          "Calculer d^{−}(v) pour chaque sommet v",
          "Mettre dans la file tous les sommets de degré entrant 0",
          "Tant que la file n'est pas vide, retirer un sommet v et l'afficher",
          "Pour chaque successeur u de v, diminuer d^{−}(u) de 1",
          "Si d^{−}(u) devient 0, mettre u dans la file",
        ],
        "On initialise les degrés et la file, puis on vide la file en mettant à jour les successeurs.",
      ),
      qcm(
        "À la fin de la version avec file, moins de n sommets ont été affichés. Que peut-on en conclure ?",
        [
          "Le graphe contient un circuit",
          "Le graphe n'est pas connexe",
          "Il existe plusieurs ordres topologiques",
          "Le graphe n'a pas de puits",
        ],
        0,
        "Les sommets d'un circuit gardent toujours un arc entrant. Ils n'atteignent jamais le degré 0 et n'entrent jamais dans la file.",
      ),
    ],
  ),

  lesson(
    "cx-exam",
    "exam",
    "Entraînement type examen",
    {
      points: [
        "Pour chaque algorithme, se demander d'abord quelle est la taille de l'entrée (n, et m pour un graphe).",
        "Compter les tours des boucles, en somme si elles dépendent les unes des autres.",
        "Dans le pire cas, le si est toujours vrai et la boucle ne s'arrête jamais tôt.",
        "Pour une récursion, écrire u_{k} en fonction de u_{k−1} (ou u_{k/2}), puis dérouler.",
        "Bien lire la représentation du graphe. Une matrice coûte souvent n^{2} rien qu'à parcourir.",
      ],
    },
    [
      num(
        "Pour n = 10, combien d'affectations fait ce code ?",
        90,
        "La boucle en v fait u tours. 0 + 1 + … + 9 = 45 tours, et 2 affectations par tour. 90.",
        {
          ...code(`pour u de 0 à n − 1 faire
    pour v de 0 à u − 1 faire
        M(u, v) ← 0
        M(v, u) ← 0`),
          steps: [
            "Pour un u donné, v va de 0 à u − 1, soit u tours.",
            "Σ_{u=0}^{9} u = 10 × 9/2 = 45 tours.",
            "2 affectations par tour, 45 × 2 = 90 = n(n − 1).",
          ],
        },
      ),
      qcm(
        "Que fait ce code sur un graphe non orienté, et quelle est sa complexité ?",
        [
          "Il retire toutes les arêtes, en O(n^{2})",
          "Il retire toutes les arêtes, en O(n)",
          "Il crée une clique, en O(n^{2})",
          "Il ne retire que la moitié des arêtes, en O(n^{2}/2)",
        ],
        0,
        "Chaque paire {u, v} est vue une fois et ses deux cases passent à 0. n(n − 1)/2 tours, O(n^{2}).",
        code(`pour u de 0 à n − 1 faire
    pour v de 0 à u − 1 faire
        M(u, v) ← 0
        M(v, u) ← 0`),
      ),
      num(
        "u_{k} = u_{k−1} + 4k + 1 et u_{0} = 0. Calcule u_{3}.",
        27,
        "u_{1} = 5, u_{2} = 5 + 9 = 14, u_{3} = 14 + 13 = 27.",
        {
          steps: [
            "u_{1} = u_{0} + 4 × 1 + 1 = 5.",
            "u_{2} = u_{1} + 4 × 2 + 1 = 5 + 9 = 14.",
            "u_{3} = u_{2} + 4 × 3 + 1 = 14 + 13 = 27.",
          ],
        },
      ),
      qcm(
        "Cette même récurrence u_{k} = u_{k−1} + 4k + 1 donne…",
        ["O(n^{2})", "O(n)", "O(n^{3})", "O(n log n)"],
        0,
        "u_{n} = 4 × n(n + 1)/2 + n = 2n^{2} + 3n. O(n^{2}).",
      ),
      num(
        "On veut montrer que 7k + 5 ≤ c × k pour tout entier k ≥ 1. Quelle est la plus petite constante entière c qui marche ?",
        12,
        "7k + 5 ≤ 7k + 5k = 12k pour k ≥ 1. Et c = 11 ne marche pas pour k = 1, car 12 > 11.",
        {
          steps: [
            "(7k + 5)/k = 7 + 5/k, le plus grand pour k = 1.",
            "Pour k = 1, il vaut 12.",
            "Donc c = 12.",
          ],
        },
      ),
      qcm(
        "Complexité de ce code, qui construit les listes d'adjacence à partir de la matrice ?",
        ["O(n^{2})", "O(n + m)", "O(m)", "O(n)"],
        0,
        "On lit toute la matrice, n^{2} cases, même si le graphe a peu d'arêtes.",
        code(`pour u de 0 à n − 1 faire
    L(u) ← liste vide
    pour v de 0 à n − 1 faire
        si M(u, v) = 1 alors
            ajouter v à la fin de L(u)`),
      ),
      qcm(
        "Et ce code, qui construit la matrice à partir des listes ?",
        ["O(n^{2})", "O(n + m)", "O(m)", "O(nm)"],
        0,
        "Parcourir les listes coûte O(n + m), mais créer une matrice n × n remplie de 0 coûte déjà O(n^{2}). O(n^{2} + m) = O(n^{2}).",
        code(`créer M de taille n × n remplie de 0
pour u de 0 à n − 1 faire
    pour v dans L(u) faire
        M(u, v) ← 1`),
      ),
      qcm(
        "On doit tester des milliers de fois si deux sommets donnés sont reliés, toujours sur le même graphe. Quelle représentation choisir ?",
        [
          "Une matrice d'adjacence, chaque test est en O(1)",
          "Des listes d'adjacence, chaque test est en O(1)",
          "Des listes d'adjacence, elles prennent moins de place",
          "Peu importe",
        ],
        0,
        "Avec une matrice, on lit une case. Avec des listes, chaque test coûte O(d(u)).",
      ),
      qcm(
        "Complexité dans le pire cas de ce test de graphe complet ?",
        ["O(n^{2})", "O(n)", "O(1)", "O(n^{3})"],
        0,
        "Le pire cas est un graphe complet. Rien ne fait sortir plus tôt, on lit les n^{2} cases.",
        code(`pour u de 0 à n − 1 faire
    pour v de 0 à n − 1 faire
        si u ≠ v et M(u, v) = 0 alors
            retourner Faux
retourner Vrai`),
      ),
      vf(
        "Un algorithme en O(n^{2}) est toujours plus lent qu'un algorithme en O(n), même pour n = 3.",
        false,
        "Le O ne parle que de n grand et ignore les constantes. 2n^{2} est plus petit que 100n tant que n < 50.",
      ),
      qcm(
        "Pour calculer le degré maximum d'un graphe donné par listes d'adjacence, on compte la longueur de chaque liste. Complexité ?",
        ["O(n + m)", "O(n^{2})", "O(n)", "O(m^{2})"],
        0,
        "Compter la liste de u coûte d(u). En tout, n + Σ d(u) = n + 2m.",
      ),
      mot(
        "Écris sous la forme O(…) la complexité d'un tri topologique avec listes d'adjacence et file.",
        ["O(n + m)", "O(m + n)", "n + m", "m + n", "Θ(n + m)", "Θ(m + n)"],
        "Chaque sommet passe une fois dans la file, chaque arc est vu une fois. O(n + m).",
        { placeholder: "O(…)" },
      ),
    ],
  ),
];
