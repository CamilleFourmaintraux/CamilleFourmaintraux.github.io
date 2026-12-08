import type { Lesson } from "../../../practice/types";
import { lesson, mot, num, ordre, qcm, vf } from "../../maths/build";
import { bigO } from "./answers";

/** Counting operations, useful sums, O, Ω, Θ and the usual classes. */

const MIN_CODE = `m ← A[0]
pour i de 1 à n − 1 faire
    si A[i] < m alors
        m ← A[i]
retourner m`;

const COUNT_CODE = `c ← 0
pour i de 0 à n − 1 faire
    si A[i] = x alors
        c ← c + 1
retourner c`;

export const LESSONS_BASICS: Lesson[] = [
  lesson(
    "cx-ops",
    "ops",
    "Opérations élémentaires et T(n)",
    {
      points: [
        "Une opération élémentaire prend toujours le même temps, quelle que soit la taille de l'entrée. Affectation, comparaison, calcul arithmétique ou logique, accès à une case d'un tableau, appel d'une fonction.",
        "Pour un appel de fonction, l'appel lui-même compte pour 1. Le travail fait à l'intérieur de la fonction se compte à part.",
        "T(n) est le plus grand nombre d'opérations élémentaires que l'algorithme peut faire sur une entrée de taille n. C'est la complexité temporelle dans le pire cas.",
        "n mesure la taille de l'entrée. Pour un tableau, sa longueur. Pour une matrice n × m, on garde n et m. Pour un graphe, le nombre de sommets n et le nombre d'arêtes m.",
        "Une boucle qui fait k tours, avec c opérations par tour, coûte k × c opérations.",
        "Le décompte exact dépend des conventions (compte-t-on le test de fin de boucle ?). Ce n'est pas grave, car on ne garde à la fin que l'ordre de grandeur, comme O(n).",
      ],
      example: {
        prompt:
          "On fait la somme d'un tableau A de n cases. s ← 0, puis pour i de 0 à n − 1, s ← s + A[i]. Combien d'opérations ?",
        steps: [
          "s ← 0 est une affectation, 1 opération.",
          "Dans la boucle, A[i] est un accès (1), + une addition (1), ← une affectation (1). On compte aussi 1 pour faire avancer i. Soit 4 opérations par tour.",
          "La boucle fait n tours, donc 4n opérations.",
          "T(n) = 4n + 1. L'ordre de grandeur est n, on écrira O(n).",
        ],
      },
    },
    [
      vf(
        "Une comparaison a < b est une opération élémentaire.",
        true,
        "Comparer deux nombres prend un temps constant.",
      ),
      qcm(
        "Laquelle n'est PAS une opération élémentaire ?",
        [
          "Additionner deux entiers",
          "Lire la case A[i] d'un tableau",
          "Trier un tableau de n éléments",
          "Affecter une valeur à une variable",
        ],
        2,
        "Trier un tableau demande d'autant plus de travail que n est grand. Ce n'est pas une opération en temps constant.",
      ),
      vf(
        "L'appel d'une fonction compte pour une opération, quel que soit le travail fait dans la fonction.",
        false,
        "L'appel seul compte pour 1, mais il faut ajouter le coût de ce que fait la fonction. Appeler une fonction qui trie un tableau n'est pas gratuit.",
      ),
      num(
        "Une boucle fait 10 tours, et chaque tour coûte 4 opérations. Combien d'opérations pour toute la boucle ?",
        40,
        "10 tours × 4 opérations = 40.",
      ),
      num(
        "Un algorithme fait 2 opérations, puis une boucle de n tours à 3 opérations chacun. Combien vaut T(n) pour n = 100 ?",
        302,
        "T(n) = 3n + 2, donc T(100) = 300 + 2 = 302.",
        {
          steps: [
            "La boucle coûte 3 × n = 3n.",
            "On ajoute les 2 opérations du début. T(n) = 3n + 2.",
            "T(100) = 3 × 100 + 2 = 302.",
          ],
        },
      ),
      qcm(
        "Dans quel cas cet algorithme fait-il le plus d'opérations ?",
        [
          "Quand aucune case ne vaut x",
          "Quand toutes les cases valent x",
          "Quand seule la première case vaut x",
          "Il fait toujours le même nombre d'opérations",
        ],
        1,
        "Chaque fois que le test est vrai, il fait en plus c ← c + 1. Le pire cas est donc quand le test est toujours vrai.",
        { context: { code: COUNT_CODE } },
      ),
      qcm(
        "Quelle est la complexité dans le pire cas de cet algorithme ?",
        ["O(n)", "O(1)", "O(n^{2})", "O(log n)"],
        0,
        "Une boucle de n tours, et chaque tour fait un nombre constant d'opérations (au plus 6 par exemple). T(n) est au plus de l'ordre de 6n, donc O(n).",
        { context: { code: COUNT_CODE } },
      ),
      qcm(
        "Pour un tableau à deux dimensions de n lignes et m colonnes, la complexité s'exprime en fonction de…",
        [
          "n et m",
          "n seulement",
          "m seulement",
          "du nombre de cases non nulles",
        ],
        0,
        "On garde les deux dimensions. Parcourir toutes les cases coûte n × m, on écrit O(nm).",
      ),
      qcm(
        "Pour un graphe, on exprime le plus souvent la complexité en fonction de…",
        [
          "n, le nombre de sommets, et m, le nombre d'arêtes",
          "la somme des numéros des sommets",
          "la longueur du plus long chemin",
          "m seulement",
        ],
        0,
        "Ce ne sont pas exactement la taille de l'entrée en mémoire, mais ils y sont liés, et c'est ce qui parle le plus.",
      ),
      num(
        "On compte 2 opérations pour le test A[i] < m (un accès et une comparaison), 2 pour m ← A[i], 1 pour faire avancer i, et 2 pour la première ligne. On ne compte pas retourner. Dans le pire cas, combien vaut T(n) pour n = 10 ?",
        47,
        "Dans le pire cas, l'affectation se fait à chaque tour. 5 opérations par tour, 9 tours, plus 2. 45 + 2 = 47.",
        {
          context: { code: MIN_CODE },
          hint: "La boucle va de 1 à n − 1. Combien de tours pour n = 10 ?",
          steps: [
            "La boucle va de 1 à 9, elle fait n − 1 = 9 tours.",
            "Dans le pire cas, chaque tour fait le test (2), l'affectation (2) et l'avancée de i (1), soit 5 opérations.",
            "9 × 5 = 45.",
            "On ajoute la première ligne, 45 + 2 = 47. En général, T(n) = 5(n − 1) + 2 = 5n − 3.",
          ],
        },
      ),
      qcm(
        "Pour ce même algorithme, quelle entrée est un pire cas ?",
        [
          "Un tableau trié par ordre décroissant",
          "Un tableau trié par ordre croissant",
          "Un tableau dont toutes les cases sont égales",
          "Il n'y a pas de pire cas",
        ],
        0,
        "Si le tableau décroît strictement, chaque case est plus petite que le minimum trouvé jusque-là. L'affectation m ← A[i] se fait à chaque tour.",
        { context: { code: MIN_CODE } },
      ),
    ],
  ),

  lesson(
    "cx-sums",
    "sums",
    "Les sommes qui reviennent tout le temps",
    {
      points: [
        "Σ_{i=1}^{n} se lit « somme pour i allant de 1 à n ». On remplace i par 1, puis 2, …, puis n, et on additionne.",
        "Σ_{i=1}^{n} 1 = n. Ajouter n fois le nombre 1 donne n. De même, Σ_{i=1}^{n} c = c × n.",
        "Σ_{i=1}^{n} i = 1 + 2 + … + n = n(n + 1)/2. Et en partant de 0, Σ_{i=0}^{n−1} i = n(n − 1)/2.",
        "Une constante sort de la somme. Σ 2i = 2 × Σ i. Et une somme se coupe en deux. Σ (a_{i} + b_{i}) = Σ a_{i} + Σ b_{i}.",
        "Σ_{i=1}^{n} i^{2} = n(n + 1)(2n + 1)/6, qui est de l'ordre de n^{3}.",
        "1 + 2 + 4 + … + 2^{k} = 2^{k+1} − 1. Quand on double à chaque étape, la dernière pèse autant que toutes les autres réunies.",
        "On peut diviser n par 2 environ log_{2}(n) fois avant d'arriver à 1. Par exemple 2^{10} = 1024, donc log_{2}(1024) = 10.",
      ],
      example: {
        prompt: "Calculer Σ_{u=0}^{n−1} 2u.",
        steps: [
          "La constante 2 sort de la somme. On obtient 2 × Σ_{u=0}^{n−1} u.",
          "Σ_{u=0}^{n−1} u = 0 + 1 + … + (n − 1) = n(n − 1)/2.",
          "2 × n(n − 1)/2 = n(n − 1) = n^{2} − n.",
          "Le terme dominant est n^{2}. C'est un O(n^{2}).",
        ],
      },
    },
    [
      num(
        "Calcule Σ_{i=1}^{5} 1.",
        5,
        "On ajoute 5 fois le nombre 1. 1 + 1 + 1 + 1 + 1 = 5.",
      ),
      num(
        "Calcule 1 + 2 + 3 + … + 10.",
        55,
        "n(n + 1)/2 avec n = 10. 10 × 11/2 = 55.",
        {
          steps: [
            "C'est Σ_{i=1}^{10} i, donc n = 10.",
            "n(n + 1)/2 = 10 × 11/2.",
            "= 110/2 = 55.",
          ],
        },
      ),
      num("Calcule Σ_{i=1}^{100} i.", 5050, "100 × 101/2 = 10100/2 = 5050.", {
        hint: "Utilise n(n + 1)/2.",
      }),
      num(
        "Calcule Σ_{i=0}^{9} i.",
        45,
        "De 0 à n − 1 avec n = 10. n(n − 1)/2 = 10 × 9/2 = 45.",
        {
          steps: [
            "La somme va de 0 à 9, c'est la forme Σ_{i=0}^{n−1} i avec n = 10.",
            "n(n − 1)/2 = 10 × 9/2 = 90/2 = 45.",
            "Vérification, 0 + 1 + … + 9 = (1 + 2 + … + 10) − 10 = 55 − 10 = 45.",
          ],
        },
      ),
      num(
        "Calcule Σ_{i=1}^{4} 3i.",
        30,
        "La constante 3 sort. 3 × (1 + 2 + 3 + 4) = 3 × 10 = 30.",
      ),
      qcm(
        "Σ_{i=1}^{n} i vaut…",
        ["n(n + 1)/2", "n^{2}", "n(n − 1)/2", "2n"],
        0,
        "C'est la formule à connaître par cœur. Avec n = 3, 1 + 2 + 3 = 6 = 3 × 4/2.",
      ),
      qcm(
        "Σ_{i=0}^{n−1} i vaut…",
        ["n(n − 1)/2", "n(n + 1)/2", "n^{2}/4", "n − 1"],
        0,
        "La somme s'arrête à n − 1. On remplace n par n − 1 dans n(n + 1)/2, ce qui donne (n − 1)n/2.",
      ),
      num(
        "Calcule Σ_{i=1}^{3} (i + 2).",
        12,
        "(1 + 2) + (2 + 2) + (3 + 2) = 3 + 4 + 5 = 12.",
        {
          steps: [
            "On coupe la somme. Σ (i + 2) = Σ i + Σ 2.",
            "Σ_{i=1}^{3} i = 6.",
            "Σ_{i=1}^{3} 2 = 3 × 2 = 6.",
            "6 + 6 = 12.",
          ],
        },
      ),
      num(
        "Calcule 1 + 2 + 4 + 8 + 16 + 32.",
        63,
        "C'est 2^{0} + … + 2^{5} = 2^{6} − 1 = 64 − 1 = 63.",
      ),
      num(
        "Combien de fois faut-il diviser 64 par 2 pour arriver à 1 ?",
        6,
        "64, 32, 16, 8, 4, 2, 1. Six divisions, car 2^{6} = 64.",
      ),
      num(
        "Combien vaut log_{2}(1024) ?",
        10,
        "2^{10} = 1024, donc log_{2}(1024) = 10.",
      ),
      qcm(
        "Σ_{i=1}^{n} i^{2} est de l'ordre de…",
        ["n^{3}", "n^{2}", "n", "2^{n}"],
        0,
        "n(n + 1)(2n + 1)/6 a pour terme dominant 2n^{3}/6 = n^{3}/3.",
      ),
    ],
  ),

  lesson(
    "cx-bigo1",
    "bigo",
    "Grand O, l'idée",
    {
      points: [
        "f = O(g) veut dire que f ne grandit pas plus vite que g, à une constante près, pour n assez grand.",
        "Définition. Il existe une constante c > 0 et un rang N tels que f(n) ≤ c × g(n) pour tout n > N.",
        "La constante c absorbe les facteurs. 10n = O(n) avec c = 10. Le rang N permet d'ignorer ce qui se passe pour les petites valeurs de n.",
        "Règle 1. On enlève les constantes multiplicatives. 7n^{2} = O(n^{2}).",
        "Règle 2. On garde seulement le terme qui grandit le plus vite. 3n^{2} + 50n + 1000 = O(n^{2}).",
        "Une constante seule s'écrit O(1).",
        "O donne une borne supérieure. n = O(n^{2}) est vrai, mais on donne toujours la borne la plus précise, ici O(n).",
      ],
      example: {
        prompt: "Simplifier T(n) = 5n − 3.",
        steps: [
          "Les termes sont 5n et −3. Le terme qui grandit le plus vite est 5n.",
          "On enlève la constante 5. Il reste n.",
          "T(n) = O(n).",
          "Pour le justifier, 5n − 3 ≤ 5n pour tout n. La constante c = 5 convient.",
        ],
      },
    },
    [
      qcm(
        "Simplifie 4n + 7.",
        ["O(n)", "O(1)", "O(n^{2})", "O(7)"],
        0,
        "Le terme dominant est 4n, et on enlève le 4.",
      ),
      qcm(
        "Simplifie 3n^{2} + 100n.",
        ["O(n^{2})", "O(n)", "O(100n)", "O(n^{3})"],
        0,
        "Pour n grand, n^{2} écrase n, même multiplié par 100. Pour n = 1000, 3n^{2} = 3 000 000 et 100n = 100 000.",
      ),
      qcm(
        "Simplifie 2^{n} + n^{5}.",
        ["O(2^{n})", "O(n^{5})", "O(2^{n} × n^{5})", "O(n)"],
        0,
        "Une exponentielle finit toujours par dépasser n'importe quelle puissance de n. Pour n = 30, 2^{30} ≈ un milliard alors que 30^{5} ≈ 24 millions.",
      ),
      qcm(
        "Simplifie T(n) = 1000.",
        ["O(1)", "O(1000)", "O(n)", "O(log n)"],
        0,
        "Un nombre qui ne dépend pas de n est une constante. On écrit O(1), temps constant.",
      ),
      qcm(
        "Simplifie n log n + 5n.",
        ["O(n log n)", "O(n)", "O(log n)", "O(n^{2})"],
        0,
        "log n finit par dépasser 5, donc n log n finit par dépasser 5n.",
      ),
      vf("10n = O(n).", true, "On prend c = 10. 10n ≤ 10 × n pour tout n."),
      vf(
        "n^{2} = O(n).",
        false,
        "Il faudrait n^{2} ≤ c × n, soit n ≤ c, pour tout n assez grand. Aucune constante c ne marche.",
      ),
      vf(
        "n = O(n^{2}).",
        true,
        "C'est vrai, n ≤ n^{2} pour n ≥ 1. Mais c'est une borne peu précise, on préfère dire O(n).",
      ),
      vf(
        "f = O(g) signifie f(n) ≤ g(n) pour tout n.",
        false,
        "C'est moins fort. On autorise une constante c et on ne regarde que n assez grand. 10n = O(n) alors que 10n > n.",
      ),
      qcm(
        "Simplifie n(n − 1)/2.",
        ["O(n^{2})", "O(n)", "O(n/2)", "O(1)"],
        0,
        "n(n − 1)/2 = n^{2}/2 − n/2. Le terme dominant est n^{2}/2, et on enlève le 1/2.",
        {
          steps: [
            "On développe. n(n − 1)/2 = (n^{2} − n)/2 = n^{2}/2 − n/2.",
            "Le terme qui grandit le plus vite est n^{2}/2.",
            "On enlève la constante 1/2. O(n^{2}).",
          ],
        },
      ),
      mot(
        "Écris la complexité de T(n) = 6n^{3} + 2n^{2} + 9 sous la forme O(…).",
        bigO("n^3"),
        "Le terme dominant est 6n^{3}, et on enlève le 6. O(n^{3}).",
        { placeholder: "O(…)" },
      ),
    ],
  ),

  lesson(
    "cx-bigo2",
    "bigo",
    "Prouver un grand O",
    {
      points: [
        "Pour prouver f = O(g), on donne une constante c et un rang N, puis on vérifie f(n) ≤ c × g(n) pour tout n > N.",
        "Astuce. On majore chaque terme par un multiple du terme dominant. Pour n ≥ 1, on a 1 ≤ n ≤ n^{2} ≤ n^{3}.",
        "Autre méthode. Si le quotient f(n)/g(n) reste borné quand n grandit, alors f = O(g). S'il tend vers l'infini, f n'est pas un O(g).",
        "Le O est transitif. Si f = O(g) et g = O(h), alors f = O(h).",
        "Deux fonctions qui ne diffèrent que par une constante multiplicative sont équivalentes pour le O. 2n + 20 = O(n + 1) et n + 1 = O(2n + 20).",
      ],
      example: {
        prompt: "Montrer que 3n^{2} + 5n + 2 = O(n^{2}).",
        steps: [
          "Pour n ≥ 1, on a 5n ≤ 5n^{2} et 2 ≤ 2n^{2}.",
          "Donc 3n^{2} + 5n + 2 ≤ 3n^{2} + 5n^{2} + 2n^{2} = 10n^{2}.",
          "La constante c = 10 convient pour tout n ≥ 1.",
          "Donc 3n^{2} + 5n + 2 = O(n^{2}).",
        ],
      },
    },
    [
      num(
        "On veut prouver 4n + 6 = O(n). Pour n ≥ 1, on majore 6 par 6n. Quelle constante c obtient-on ?",
        10,
        "4n + 6 ≤ 4n + 6n = 10n. Donc c = 10.",
      ),
      num(
        "Même méthode pour 2n^{2} + 3n + 4 = O(n^{2}). Quelle constante c obtient-on ?",
        9,
        "Pour n ≥ 1, 3n ≤ 3n^{2} et 4 ≤ 4n^{2}. Donc 2n^{2} + 3n + 4 ≤ 9n^{2}.",
        {
          steps: [
            "On garde 2n^{2}.",
            "3n ≤ 3n^{2} pour n ≥ 1.",
            "4 ≤ 4n^{2} pour n ≥ 1.",
            "2 + 3 + 4 = 9. c = 9.",
          ],
        },
      ),
      qcm(
        "Que fait le quotient n^{2}/(3n + 1) quand n tend vers l'infini ?",
        [
          "Il tend vers l'infini, donc n^{2} n'est pas un O(3n + 1)",
          "Il reste borné, donc n^{2} = O(3n + 1)",
          "Il vaut toujours 1/3",
          "Il tend vers 0",
        ],
        0,
        "Pour n grand, n^{2}/(3n + 1) ressemble à n^{2}/(3n) = n/3, qui tend vers l'infini.",
      ),
      qcm(
        "Que fait le quotient (5n + 2)/n quand n grandit ?",
        [
          "Il reste borné (il tend vers 5), donc 5n + 2 = O(n)",
          "Il tend vers l'infini",
          "Il tend vers 0",
          "Il n'a pas de limite",
        ],
        0,
        "(5n + 2)/n = 5 + 2/n, qui tend vers 5. Le quotient est borné.",
      ),
      vf(
        "Si f = O(g) et g = O(h), alors f = O(h).",
        true,
        "f ≤ c_{1} g et g ≤ c_{2} h donnent f ≤ c_{1} c_{2} h. La constante c_{1} c_{2} convient.",
      ),
      vf(
        "Si f = O(g), alors g = O(f).",
        false,
        "n = O(n^{2}) mais n^{2} n'est pas un O(n). Le O marche comme ≤, pas comme =.",
      ),
      num(
        "Quelle est la plus petite constante c telle que (2n + 20)/n ≤ c pour tout entier n ≥ 1 ?",
        22,
        "(2n + 20)/n = 2 + 20/n. C'est le plus grand pour n = 1, où il vaut 22.",
        {
          steps: [
            "(2n + 20)/n = 2 + 20/n.",
            "20/n diminue quand n augmente, il est le plus grand pour n = 1.",
            "2 + 20/1 = 22.",
          ],
        },
      ),
      qcm(
        "Deux algorithmes ont pour coûts T_{1}(n) = n^{2} et T_{2}(n) = 3n + 30. Lequel est le meilleur pour de grandes entrées ?",
        [
          "Celui de coût T_{2}",
          "Celui de coût T_{1}",
          "Ils se valent",
          "Ça dépend de la machine",
        ],
        0,
        "T_{2} = O(n) alors que T_{1} est quadratique. Pour n assez grand, n^{2} dépasse toujours 3n + 30.",
      ),
      num(
        "Avec ces mêmes coûts, à partir de quel entier n a-t-on T_{1}(n) > T_{2}(n) ?",
        8,
        "Pour n = 7, 49 < 51. Pour n = 8, 64 > 54.",
        {
          steps: [
            "On compare n^{2} et 3n + 30.",
            "n = 6, 36 contre 48. n = 7, 49 contre 51. T_{1} est encore plus petit.",
            "n = 8, 64 contre 54. T_{1} est plus grand, et il le reste ensuite.",
          ],
          hint: "Essaie n = 6, 7, 8.",
        },
      ),
      ordre(
        "Remets dans l'ordre les étapes d'une preuve de f = O(g).",
        [
          "Repérer le terme dominant g(n)",
          "Majorer chaque terme de f(n) par un multiple de g(n)",
          "Additionner pour obtenir f(n) ≤ c × g(n)",
          "Donner c et le rang N à partir duquel c'est vrai",
        ],
        "On trouve la cible, on majore terme à terme, on additionne, puis on conclut avec c et N.",
      ),
    ],
  ),

  lesson(
    "cx-classes",
    "classes",
    "Ω, Θ et les grandes familles",
    {
      points: [
        "O ressemble à ≤. f = Ω(g) ressemble à ≥, et veut dire g = O(f). f grandit au moins aussi vite que g.",
        "f = Θ(g) ressemble à =. Cela veut dire f = O(g) et f = Ω(g), les deux grandissent à la même vitesse.",
        "Les familles, de la plus douce à la plus rapide. O(1) constant, O(log n) logarithmique, O(n) linéaire, O(n log n), O(n^{2}) quadratique, O(n^{3}) cubique, O(n^{k}) polynomial, O(2^{n}) exponentiel.",
        "Un temps polynomial, O(n^{k}) avec k fixe, est considéré comme efficace en théorie. Un temps exponentiel devient vite impossible à attendre.",
        "La base du logarithme ne compte pas. log_{2}(n) et log_{10}(n) ne diffèrent que d'une constante multiplicative.",
        "Pour se faire une idée avec n = 1000. log_{2}(n) ≈ 10, n^{2} = un million, n^{3} = un milliard, et 2^{n} a plus de 300 chiffres.",
      ],
      example: {
        prompt: "Pourquoi 3n^{2} + n = Θ(n^{2}) ?",
        steps: [
          "Côté O. Pour n ≥ 1, 3n^{2} + n ≤ 3n^{2} + n^{2} = 4n^{2}.",
          "Côté Ω. 3n^{2} + n ≥ n^{2}, donc n^{2} = O(3n^{2} + n).",
          "On a les deux à la fois, donc 3n^{2} + n = Θ(n^{2}).",
        ],
      },
    },
    [
      qcm(
        "Un algorithme en O(n^{2}) fonctionne en temps…",
        ["quadratique", "linéaire", "cubique", "exponentiel"],
        0,
        "n^{2}, c'est « au carré », d'où quadratique.",
      ),
      qcm(
        "Un algorithme en O(log n) fonctionne en temps…",
        ["logarithmique", "linéaire", "constant", "exponentiel"],
        0,
        "C'est le cas de la recherche dichotomique dans un tableau trié.",
      ),
      ordre(
        "Range ces complexités de la plus douce à la plus rapide.",
        ["O(1)", "O(log n)", "O(n)", "O(n log n)", "O(n^{2})", "O(2^{n})"],
        "Constant, logarithmique, linéaire, n log n, quadratique, exponentiel.",
      ),
      vf(
        "n^{2} = Ω(n).",
        true,
        "n = O(n^{2}), donc n^{2} = Ω(n). n^{2} grandit au moins aussi vite que n.",
      ),
      vf(
        "n = Θ(n^{2}).",
        false,
        "n = O(n^{2}) mais pas n = Ω(n^{2}). Ils ne grandissent pas à la même vitesse.",
      ),
      vf(
        "5n + 3 = Θ(n).",
        true,
        "5n + 3 ≤ 8n pour n ≥ 1, et 5n + 3 ≥ n. Les deux sens sont vrais.",
      ),
      vf(
        "log_{2}(n) = Θ(log_{10}(n)).",
        true,
        "log_{2}(n) = log_{10}(n)/log_{10}(2), environ 3,32 × log_{10}(n). Une constante seulement.",
      ),
      qcm(
        "Un algorithme en O(n^{5}) est en temps…",
        ["polynomial", "exponentiel", "linéaire", "logarithmique"],
        0,
        "n^{5} est une puissance fixe de n, c'est polynomial. Lent en pratique, mais pas exponentiel.",
      ),
      num(
        "Un algorithme en O(n^{2}) met 1 seconde pour n = 1000. Environ combien de secondes pour n = 2000 ?",
        4,
        "On double n, donc n^{2} est multiplié par 2^{2} = 4.",
      ),
      num(
        "Un algorithme linéaire met 1 seconde pour n = 1000. Environ combien de secondes pour n = 3000 ?",
        3,
        "Linéaire, le temps est proportionnel à n. Trois fois plus de données, trois fois plus de temps.",
      ),
      qcm(
        "Un algorithme en O(2^{n}) met 1 seconde pour n = 30. Combien environ pour n = 31 ?",
        ["2 secondes", "1,03 seconde", "31 secondes", "4 secondes"],
        0,
        "2^{31} = 2 × 2^{30}. Un seul élément de plus double le temps. Pour n = 40, il faudrait déjà 1024 secondes.",
      ),
      qcm(
        "Lesquelles sont des complexités polynomiales ? (plusieurs réponses)",
        ["O(n^{3})", "O(n log n)", "O(2^{n})", "O(n^{n})"],
        [0, 1],
        "n log n ≤ n^{2}, c'est donc polynomial. 2^{n} et n^{n} grandissent plus vite que toute puissance fixe de n.",
      ),
    ],
  ),
];
