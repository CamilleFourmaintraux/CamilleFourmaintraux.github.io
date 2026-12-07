import type { Context, Lesson } from "../../../practice/types";
import { lesson, num, ordre, qcm, vf } from "../build";

/** Counting, events, conditioning, discrete laws, expectation. */

const LAW: Context = {
  tables: [
    {
      name: "Loi de X",
      columns: ["x", "0", "1", "2", "3"],
      rows: [["P(X = x)", "0,1", "0,3", "a", "0,2"]],
    },
  ],
};

const LAW_FULL: Context = {
  tables: [
    {
      name: "Loi de X",
      columns: ["x", "0", "1", "2", "3"],
      rows: [["P(X = x)", "0,1", "0,3", "0,4", "0,2"]],
    },
  ],
};

export const LESSONS_BASICS: Lesson[] = [
  lesson(
    "pr-count",
    "count",
    "Compter sans se tromper",
    {
      points: [
        "Principe multiplicatif. Quand un choix se fait en plusieurs étapes, on multiplie les nombres de possibilités. 3 entrées et 4 plats donnent 3 × 4 = 12 menus.",
        "n! = n × (n − 1) × … × 2 × 1 compte les façons d'ordonner n objets. 3! = 6, et par convention 0! = 1.",
        "Arrangements. Choisir k objets parmi n en tenant compte de l'ordre, n × (n − 1) × … × (n − k + 1) = n!/(n − k)! façons.",
        "Combinaisons. Choisir k objets parmi n sans tenir compte de l'ordre, C(n, k) = n!/(k! (n − k)!) façons. On lit « k parmi n ».",
        "Avec remise et avec ordre, n^{k} possibilités, comme k lancers d'un dé à n faces.",
        "La bonne question à se poser. L'ordre compte-t-il ? Peut-on reprendre le même objet ?",
      ],
      example: {
        prompt: "Combien de mains de 2 cartes peut-on former avec 5 cartes ?",
        steps: [
          "Une main ne dépend pas de l'ordre, et on ne prend pas deux fois la même carte. C'est une combinaison.",
          "C(5, 2) = 5!/(2! × 3!).",
          "On simplifie. 5!/3! = 5 × 4 = 20, puis on divise par 2! = 2.",
          "C(5, 2) = 10.",
        ],
      },
    },
    [
      num("Calcule 4!.", 24, "4! = 4 × 3 × 2 × 1 = 24.", {}),
      num(
        "De combien de façons peut-on ranger 5 livres différents sur une étagère ?",
        120,
        "On ordonne 5 objets. 5! = 120.",
        {
          steps: [
            "5 choix pour la première place.",
            "Puis 4 pour la deuxième, 3 pour la troisième, 2, puis 1.",
            "5 × 4 × 3 × 2 × 1 = 120.",
          ],
        },
      ),
      num(
        "Un code a 3 chiffres de 0 à 9, et un chiffre peut se répéter. Combien de codes possibles ?",
        1000,
        "10 choix pour chaque chiffre. 10 × 10 × 10 = 10^{3} = 1000.",
        {},
      ),
      num(
        "8 coureurs. Combien de podiums différents (1^{er}, 2^{e}, 3^{e}) ?",
        336,
        "L'ordre compte et un coureur n'a qu'une place. 8 × 7 × 6 = 336.",
        {
          steps: [
            "8 choix pour la première place.",
            "7 pour la deuxième (le premier est déjà placé).",
            "6 pour la troisième.",
            "8 × 7 × 6 = 336.",
          ],
          hint: "L'ordre compte. Combien de choix pour la 1^{re} place, puis pour la 2^{e} ?",
        },
      ),
      num("Calcule C(6, 2).", 15, "6!/(2! × 4!) = (6 × 5)/2 = 15.", {
        steps: [
          "C(6, 2) = 6!/(2! × 4!).",
          "6!/4! = 6 × 5 = 30.",
          "30/2! = 30/2 = 15.",
        ],
      }),
      num(
        "Combien de façons de choisir 3 délégués parmi 10 élèves ?",
        120,
        "L'ordre ne compte pas. C(10, 3) = (10 × 9 × 8)/(3 × 2 × 1) = 720/6 = 120.",
        {
          steps: [
            "Des délégués forment un groupe, l'ordre ne compte pas. C'est C(10, 3).",
            "C(10, 3) = (10 × 9 × 8)/3!.",
            "= 720/6 = 120.",
          ],
        },
      ),
      qcm(
        "On tire 2 cartes l'une après l'autre sans remise, et l'ordre compte. Quelle formule ?",
        ["Arrangement n!/(n − k)!", "Combinaison C(n, k)", "n^{k}", "k!"],
        0,
        "Ordre qui compte et pas de remise, c'est un arrangement.",
      ),
      num(
        "Calcule C(5, 0) + C(5, 5).",
        2,
        "Il y a une seule façon de ne rien choisir, et une seule de tout choisir. 1 + 1 = 2.",
        {},
      ),
      num(
        "On lance un dé 3 fois. Combien de suites de résultats possibles ?",
        216,
        "6 × 6 × 6 = 216.",
        {},
      ),
      num(
        "On lance un dé 3 fois. Combien de suites où les 3 résultats sont différents ?",
        120,
        "6 choix, puis 5, puis 4. 6 × 5 × 4 = 120.",
        {
          steps: [
            "Premier lancer, 6 résultats possibles.",
            "Deuxième, il doit être différent, 5 possibilités.",
            "Troisième, différent des deux premiers, 4 possibilités.",
            "6 × 5 × 4 = 120.",
          ],
        },
      ),
      num(
        "6 personnes se serrent la main, une fois par paire. Combien de poignées de main ?",
        15,
        "Une poignée de main correspond à une paire de personnes. C(6, 2) = 15.",
        {
          steps: [
            "Chaque personne serre 5 mains, ce qui fait 6 × 5 = 30.",
            "Mais chaque poignée est comptée deux fois (A avec B et B avec A).",
            "30/2 = 15, c'est bien C(6, 2).",
          ],
        },
      ),
    ],
  ),

  lesson(
    "pr-basics",
    "basics",
    "Univers, événements et probabilité",
    {
      points: [
        "L'univers Ω est l'ensemble de tous les résultats possibles. Un événement est une partie de Ω.",
        "Le contraire de A, noté A^{c}, contient les résultats qui ne sont pas dans A. P(A^{c}) = 1 − P(A).",
        "« A et B » s'écrit A ∩ B, « A ou B » s'écrit A ∪ B. P(A ∪ B) = P(A) + P(B) − P(A ∩ B).",
        "Quand tous les résultats ont la même chance (équiprobabilité), P(A) = |A|/|Ω|, le nombre de cas favorables sur le nombre de cas possibles.",
        "Une probabilité est toujours entre 0 et 1. P(∅) = 0 et P(Ω) = 1.",
        "Tribu. Une famille de parties de Ω qui contient Ω, et qui est stable par complémentaire et par union dénombrable.",
      ],
      example: {
        prompt:
          "On lance un dé équilibré. Probabilité d'obtenir un nombre pair ou un nombre au moins égal à 5 ?",
        steps: [
          "A = « pair » = {2, 4, 6}. B = « au moins 5 » = {5, 6}.",
          "A ∩ B = {6}.",
          "P(A ∪ B) = 3/6 + 2/6 − 1/6 = 4/6 = 2/3.",
          "Vérification directe, A ∪ B = {2, 4, 5, 6}, 4 cas sur 6.",
        ],
      },
    },
    [
      qcm(
        "On lance une pièce deux fois. Quel univers rend les résultats équiprobables ?",
        [
          "{PP, PF, FP, FF}",
          "{P, F}",
          "{PP, FF}",
          "{0, 1, 2} (nombre de piles)",
        ],
        0,
        "Avec l'ordre des lancers, les 4 résultats ont chacun la probabilité 1/4. Le nombre de piles {0, 1, 2} n'est pas équiprobable, car 1 pile arrive de deux façons.",
      ),
      num("Dé équilibré. P(obtenir 3) ?", 1 / 6, "1 cas favorable sur 6.", {
        shown: "1/6",
      }),
      num(
        "Dé équilibré. P(obtenir un multiple de 3) ?",
        1 / 3,
        "Les multiples de 3 sont 3 et 6. 2/6 = 1/3.",
        { shown: "1/3" },
      ),
      num("P(A) = 0,3. Calcule P(A^{c}).", 0.7, "1 − 0,3 = 0,7.", {
        shown: "0,7",
      }),
      num(
        "P(A) = 0,5, P(B) = 0,4 et P(A ∩ B) = 0,2. Calcule P(A ∪ B).",
        0.7,
        "0,5 + 0,4 − 0,2 = 0,7. On retire P(A ∩ B), sinon on le compte deux fois.",
        { shown: "0,7", hint: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)." },
      ),
      num(
        "On lance deux pièces équilibrées. P(au moins un pile) ?",
        3 / 4,
        "Le contraire est « aucun pile » = {FF}, de probabilité 1/4. Donc 1 − 1/4 = 3/4.",
        {
          shown: "3/4",
          steps: [
            "« Au moins un » se calcule souvent par le contraire.",
            "Contraire, aucun pile, c'est FF. P(FF) = 1/4.",
            "P(au moins un pile) = 1 − 1/4 = 3/4.",
          ],
        },
      ),
      num(
        "On lance deux dés équilibrés. P(la somme vaut 7) ?",
        1 / 6,
        "6 couples sur 36 donnent 7. 6/36 = 1/6.",
        {
          shown: "1/6",
          steps: [
            "|Ω| = 6 × 6 = 36 couples équiprobables.",
            "Somme 7, (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1). 6 couples.",
            "P = 6/36 = 1/6.",
          ],
        },
      ),
      vf(
        "Si A ∩ B = ∅ (A et B incompatibles), alors P(A ∪ B) = P(A) + P(B).",
        true,
        "P(A ∩ B) = P(∅) = 0, donc la formule générale se réduit à P(A) + P(B).",
      ),
      num(
        "Une urne contient 3 boules rouges et 5 bleues. On tire une boule. P(rouge) ?",
        3 / 8,
        "3 rouges sur 8 boules.",
        { shown: "3/8" },
      ),
      vf(
        "{∅, {1}, {1, 2, 3}} est une tribu sur Ω = {1, 2, 3}.",
        false,
        "Le complémentaire de {1} est {2, 3}, qui n'est pas dans la famille. Elle n'est pas stable par complémentaire.",
        {
          steps: [
            "Une tribu doit contenir le complémentaire de chacun de ses éléments.",
            "{1}^{c} = {2, 3}.",
            "{2, 3} manque, donc ce n'est pas une tribu. En ajoutant {2, 3}, on en obtiendrait une.",
          ],
        },
      ),
      qcm(
        "Quelles propriétés définissent une tribu 𝒜 sur Ω ?",
        [
          "Ω ∈ 𝒜",
          "Stable par complémentaire",
          "Stable par union dénombrable",
          "Stable par produit cartésien",
        ],
        [0, 1, 2],
        "Les trois premières. Le produit cartésien n'a rien à voir.",
      ),
      num(
        "3 personnes, 365 jours équiprobables. P(trois anniversaires différents) ? (à 0,001 près)",
        (364 / 365) * (363 / 365),
        "365 × 364 × 363/365^{3} = (364/365) × (363/365) ≈ 0,992.",
        {
          shown: "(364 × 363)/365^{2} ≈ 0,992",
          tolerance: 0.001,
          steps: [
            "|Ω| = 365^{3}, chaque personne a 365 dates possibles.",
            "Dates toutes différentes, 365 × 364 × 363 cas (arrangement).",
            "P = (365 × 364 × 363)/365^{3} = (364/365) × (363/365).",
            "≈ 0,9973 × 0,9945 ≈ 0,992.",
          ],
        },
      ),
    ],
  ),

  lesson(
    "pr-cond1",
    "cond",
    "Probabilité conditionnelle et arbres",
    {
      points: [
        "P(A | B) est la probabilité de A sachant que B est réalisé. P(A | B) = P(A ∩ B)/P(B), avec P(B) > 0.",
        "Dans l'autre sens, P(A ∩ B) = P(A | B) × P(B). Sur un arbre, on multiplie le long d'une branche.",
        "Sachant B, on se place dans un monde où B est arrivé. P(A^{c} | B) = 1 − P(A | B).",
        "Probabilités totales. P(A) = P(A | B) P(B) + P(A | B^{c}) P(B^{c}). On additionne toutes les branches qui mènent à A.",
        "Tirage sans remise. Après le premier tirage, l'urne a changé, on recompte avant le second.",
      ],
      example: {
        prompt:
          "Une urne contient 8 pièces dont 3 défectueuses. On en tire 2 sans remise. P(les deux sont bonnes) ?",
        steps: [
          "B_{1} = « la 1^{re} est bonne », B_{2} = « la 2^{e} est bonne ».",
          "P(B_{1}) = 5/8, car 5 bonnes sur 8.",
          "Sachant B_{1}, il reste 7 pièces dont 4 bonnes. P(B_{2} | B_{1}) = 4/7.",
          "P(B_{1} ∩ B_{2}) = 5/8 × 4/7 = 20/56 = 5/14 ≈ 0,357.",
        ],
      },
    },
    [
      num(
        "P(A ∩ B) = 0,12 et P(B) = 0,4. Calcule P(A | B).",
        0.3,
        "0,12/0,4 = 0,3.",
        { shown: "0,3" },
      ),
      num(
        "P(B) = 0,5 et P(A | B) = 0,6. Calcule P(A ∩ B).",
        0.3,
        "P(A ∩ B) = P(A | B) P(B) = 0,6 × 0,5 = 0,3.",
        { shown: "0,3" },
      ),
      num(
        "Dé équilibré. Sachant que le résultat est pair, quelle est la probabilité que ce soit 6 ?",
        1 / 3,
        "Sachant « pair », il reste {2, 4, 6}, 3 cas équiprobables dont un seul est 6.",
        { shown: "1/3" },
      ),
      num(
        "Dé équilibré. Sachant que le résultat est au moins 4, P(pair) ?",
        2 / 3,
        "Sachant {4, 5, 6}, les pairs sont 4 et 6. 2/3.",
        {
          shown: "2/3",
          steps: [
            "Avec la formule, P(pair | ≥ 4) = P({4, 6})/P({4, 5, 6}).",
            "= (2/6)/(3/6) = 2/3.",
          ],
        },
      ),
      num(
        "Une urne contient 5 boules rouges et 3 bleues. Deux tirages sans remise. P(deux rouges) ?",
        5 / 14,
        "5/8 × 4/7 = 20/56 = 5/14.",
        {
          shown: "5/14",
          steps: [
            "Première rouge, 5/8.",
            "Il reste 7 boules dont 4 rouges. Deuxième rouge, 4/7.",
            "5/8 × 4/7 = 20/56 = 5/14.",
          ],
        },
      ),
      num(
        "Même urne. P(la deuxième est rouge sachant que la première était bleue) ?",
        5 / 7,
        "Après une bleue, il reste 7 boules dont 5 rouges.",
        { shown: "5/7" },
      ),
      num(
        "Une usine a deux machines. M_{1} fait 60 % des pièces, dont 2 % défectueuses. M_{2} fait 40 % des pièces, dont 5 % défectueuses. P(une pièce prise au hasard est défectueuse) ?",
        0.032,
        "Probabilités totales. 0,6 × 0,02 + 0,4 × 0,05 = 0,012 + 0,02 = 0,032.",
        {
          shown: "0,032",
          tolerance: 0.0001,
          steps: [
            "D = « défectueuse ». P(D | M_{1}) = 0,02 et P(D | M_{2}) = 0,05.",
            "P(D) = P(D | M_{1}) P(M_{1}) + P(D | M_{2}) P(M_{2}).",
            "= 0,02 × 0,6 + 0,05 × 0,4.",
            "= 0,012 + 0,020 = 0,032.",
          ],
          hint: "Fais un arbre, machine d'abord, défaut ensuite.",
        },
      ),
      num(
        "P(A | B) = 0,7. Calcule P(A^{c} | B).",
        0.3,
        "Sachant B, A arrive ou pas. 1 − 0,7 = 0,3.",
        { shown: "0,3" },
      ),
      ordre(
        "Remets dans l'ordre la méthode de l'arbre.",
        [
          "Nommer les événements de chaque étape",
          "Dessiner l'arbre et écrire les probabilités sur les branches",
          "Multiplier les probabilités le long de chaque branche utile",
          "Additionner les branches qui mènent à l'événement cherché",
        ],
        "On nomme, on dessine, on multiplie le long des branches, puis on additionne les branches utiles.",
      ),
      num(
        "On lance deux dés. Sachant que la somme vaut 8, P(un des dés fait 6) ?",
        2 / 5,
        "Somme 8, (2, 6), (3, 5), (4, 4), (5, 3), (6, 2). 5 cas, dont 2 avec un 6.",
        { shown: "2/5" },
      ),
    ],
  ),

  lesson(
    "pr-cond2",
    "cond",
    "Bayes et indépendance",
    {
      points: [
        "Formule de Bayes. P(B | A) = P(A | B) P(B)/P(A). Elle « retourne » le conditionnement.",
        "Le dénominateur P(A) se calcule presque toujours avec les probabilités totales.",
        "A et B sont indépendants si P(A ∩ B) = P(A) × P(B). C'est pareil que P(A | B) = P(A), savoir B ne change rien pour A.",
        "Incompatibles (A ∩ B = ∅) et indépendants, ce n'est pas la même chose. Deux événements incompatibles de probabilité non nulle ne sont jamais indépendants.",
        "Indépendants deux à deux ne veut pas dire indépendants tous ensemble. Il faut aussi P(A ∩ B ∩ C) = P(A) P(B) P(C).",
      ],
      example: {
        prompt:
          "1 % des gens sont malades. Le test est positif chez 99 % des malades et chez 2 % des non-malades. Le test est positif. Probabilité d'être malade ?",
        steps: [
          "M = malade, T = test positif. P(M) = 0,01, P(T | M) = 0,99, P(T | M^{c}) = 0,02.",
          "Probabilités totales. P(T) = 0,99 × 0,01 + 0,02 × 0,99 = 0,0099 + 0,0198 = 0,0297.",
          "Bayes. P(M | T) = P(T | M) P(M)/P(T) = 0,0099/0,0297 = 1/3.",
          "Seulement une chance sur trois, parce que la maladie est rare.",
        ],
      },
    },
    [
      num(
        "Reprends l'usine (M_{1} fait 60 % des pièces avec 2 % de défauts, M_{2} 40 % avec 5 %). Une pièce est défectueuse. P(elle vient de M_{2}) ?",
        0.625,
        "Bayes. 0,02/0,032 = 0,625 = 5/8.",
        {
          shown: "5/8 = 0,625",
          steps: [
            "P(D) = 0,032 (probabilités totales).",
            "P(D ∩ M_{2}) = P(D | M_{2}) P(M_{2}) = 0,05 × 0,4 = 0,02.",
            "P(M_{2} | D) = 0,02/0,032 = 0,625.",
          ],
        },
      ),
      vf(
        "A et B indépendants, P(A) = 0,5 et P(B) = 0,4. Alors P(A ∩ B) = 0,2.",
        true,
        "Indépendants, donc P(A ∩ B) = 0,5 × 0,4 = 0,2.",
      ),
      num(
        "A et B indépendants, P(A) = 0,3 et P(B) = 0,5. Calcule P(A ∪ B).",
        0.65,
        "P(A ∩ B) = 0,15, donc P(A ∪ B) = 0,3 + 0,5 − 0,15 = 0,65.",
        { shown: "0,65" },
      ),
      vf(
        "Deux événements incompatibles, chacun de probabilité non nulle, sont indépendants.",
        false,
        "P(A ∩ B) = 0 alors que P(A) P(B) > 0. Ils sont même très dépendants, si A arrive, B est impossible.",
      ),
      num(
        "On lance une pièce équilibrée 3 fois. P(trois faces) ?",
        1 / 8,
        "Lancers indépendants. (1/2)^{3} = 1/8.",
        { shown: "1/8" },
      ),
      num(
        "On lance un dé 4 fois. P(au moins un 6) ? (à 0,001 près)",
        1 - (5 / 6) ** 4,
        "1 − (5/6)^{4} = 1 − 625/1296 ≈ 0,518.",
        {
          shown: "1 − (5/6)^{4} ≈ 0,518",
          tolerance: 0.001,
          steps: [
            "Contraire, aucun 6 en 4 lancers.",
            "Lancers indépendants, P(aucun 6) = (5/6)^{4} = 625/1296 ≈ 0,482.",
            "P(au moins un 6) = 1 − 0,482 ≈ 0,518.",
          ],
          hint: "« Au moins un » se calcule par le contraire.",
        },
      ),
      qcm(
        "On lance deux pièces. A = « la 1^{re} donne pile », B = « la 2^{e} donne pile », C = « les deux donnent le même résultat ». Que dire ?",
        [
          "Indépendants deux à deux, mais pas tous ensemble",
          "Indépendants tous ensemble",
          "A et C ne sont pas indépendants",
          "Aucun couple n'est indépendant",
        ],
        0,
        "Chaque paire a une intersection de probabilité 1/4 = 1/2 × 1/2. Mais A ∩ B ∩ C = {PP} a la probabilité 1/4, pas 1/8.",
        {
          steps: [
            "P(A) = P(B) = P(C) = 1/2.",
            "A ∩ B = {PP}, A ∩ C = {PP}, B ∩ C = {PP}. Chacune vaut 1/4 = 1/2 × 1/2.",
            "A ∩ B ∩ C = {PP}, probabilité 1/4.",
            "P(A) P(B) P(C) = 1/8 ≠ 1/4. Pas indépendants tous ensemble.",
          ],
        },
      ),
      num(
        "Un sac contient une pièce normale et une pièce truquée qui a pile des deux côtés. On en prend une au hasard, on la lance, on obtient pile. P(c'est la truquée) ?",
        2 / 3,
        "Bayes. (1 × 1/2)/(1 × 1/2 + 1/2 × 1/2) = (1/2)/(3/4) = 2/3.",
        {
          shown: "2/3",
          steps: [
            "T = truquée, N = normale, chacune avec probabilité 1/2.",
            "P(pile | T) = 1 et P(pile | N) = 1/2.",
            "P(pile) = 1 × 1/2 + 1/2 × 1/2 = 3/4.",
            "P(T | pile) = (1 × 1/2)/(3/4) = 2/3.",
          ],
        },
      ),
      num(
        "Pièce équilibrée, lancers indépendants. On vient d'avoir 4 faces de suite. P(face au 5^{e} lancer) ?",
        1 / 2,
        "Les lancers sont indépendants, la pièce n'a pas de mémoire. Toujours 1/2.",
        { shown: "1/2" },
      ),
      num(
        "P(A) = 0,4, P(B | A) = 0,5 et P(B | A^{c}) = 0,25. Calcule P(A | B).",
        4 / 7,
        "P(B) = 0,5 × 0,4 + 0,25 × 0,6 = 0,35, puis P(A | B) = 0,2/0,35 = 4/7 ≈ 0,571.",
        {
          shown: "4/7 ≈ 0,571",
          steps: [
            "P(A^{c}) = 0,6.",
            "P(B) = 0,5 × 0,4 + 0,25 × 0,6 = 0,2 + 0,15 = 0,35.",
            "P(A ∩ B) = 0,5 × 0,4 = 0,2.",
            "P(A | B) = 0,2/0,35 = 20/35 = 4/7.",
          ],
        },
      ),
    ],
  ),

  lesson(
    "pr-drv",
    "drv",
    "Variable aléatoire discrète et sa loi",
    {
      points: [
        "Une variable aléatoire X associe un nombre à chaque résultat de l'expérience. Par exemple X = somme de deux dés.",
        "La loi de X donne P(X = x) pour chaque valeur x possible. On la range souvent dans un tableau.",
        "Ces probabilités sont positives et leur somme vaut 1. C'est ce qui permet de trouver une valeur manquante.",
        "Pour un événement, on additionne. P(X ≤ 2) = P(X = 0) + P(X = 1) + P(X = 2).",
        "La fonction de répartition F(x) = P(X ≤ x) monte de 0 à 1 en escalier.",
      ],
      example: {
        prompt:
          "On lance deux pièces, X = nombre de piles. Donner la loi de X.",
        steps: [
          "Ω = {PP, PF, FP, FF}, 4 cas équiprobables.",
          "X = 0 pour FF. P(X = 0) = 1/4.",
          "X = 1 pour PF et FP. P(X = 1) = 2/4 = 1/2.",
          "X = 2 pour PP. P(X = 2) = 1/4.",
          "Vérification, 1/4 + 1/2 + 1/4 = 1.",
        ],
      },
    },
    [
      num(
        "Trouve a.",
        0.4,
        "La somme vaut 1. 0,1 + 0,3 + a + 0,2 = 1, donc a = 0,4.",
        {
          shown: "0,4",
          context: LAW,
          steps: ["0,1 + 0,3 + 0,2 = 0,6.", "0,6 + a = 1.", "a = 0,4."],
          hint: "Toutes les probabilités ensemble font 1.",
        },
      ),
      num(
        "Avec a = 0,4, calcule P(X ≥ 2).",
        0.6,
        "P(X = 2) + P(X = 3) = 0,4 + 0,2 = 0,6.",
        { shown: "0,6", context: LAW_FULL },
      ),
      num("Calcule P(X ≤ 1).", 0.4, "P(X = 0) + P(X = 1) = 0,1 + 0,3 = 0,4.", {
        shown: "0,4",
        context: LAW_FULL,
      }),
      num(
        "Calcule F(2) = P(X ≤ 2).",
        0.8,
        "0,1 + 0,3 + 0,4 = 0,8. Ou 1 − P(X = 3) = 0,8.",
        { shown: "0,8", context: LAW_FULL },
      ),
      num("Calcule P(1 ≤ X ≤ 2).", 0.7, "0,3 + 0,4 = 0,7.", {
        shown: "0,7",
        context: LAW_FULL,
      }),
      num(
        "On lance un dé, X = le résultat. P(X > 4) ?",
        1 / 3,
        "X > 4 veut dire 5 ou 6. 2/6 = 1/3.",
        { shown: "1/3" },
      ),
      num(
        "Deux dés, S = somme. P(S = 4) ?",
        1 / 12,
        "(1, 3), (2, 2), (3, 1). 3/36 = 1/12.",
        { shown: "1/12" },
      ),
      num(
        "Deux dés, S = somme. P(S ≤ 3) ?",
        1 / 12,
        "S = 2 pour (1, 1), S = 3 pour (1, 2) et (2, 1). 3/36 = 1/12.",
        { shown: "1/12" },
      ),
      qcm(
        "Laquelle de ces listes est une loi de probabilité sur trois valeurs ?",
        [
          "0,2 ; 0,5 ; 0,3",
          "0,4 ; 0,4 ; 0,4",
          "0,5 ; −0,1 ; 0,6",
          "0,3 ; 0,3 ; 0,3",
        ],
        0,
        "Il faut des nombres positifs de somme 1. 0,4 × 3 = 1,2, 0,3 × 3 = 0,9, et −0,1 est négatif.",
      ),
      num(
        "P(X = k) = c/2^{k} pour k = 1, 2, 3, … Trouve c.",
        1,
        "Σ_{k=1}^{+∞} 1/2^{k} = 1, donc c × 1 = 1 et c = 1.",
        {
          steps: [
            "La somme des probabilités vaut 1. c Σ_{k=1}^{+∞} (1/2)^{k} = 1.",
            "Σ_{k=1}^{+∞} (1/2)^{k} = 1/(1 − 1/2) − 1 = 2 − 1 = 1.",
            "Donc c = 1.",
          ],
        },
      ),
      num(
        "On tire un nombre au hasard parmi 1, 2, …, 10. X = 1 si le nombre est pair, 0 sinon. P(X = 1) ?",
        1 / 2,
        "5 pairs sur 10. X suit une loi de Bernoulli de paramètre 1/2.",
        { shown: "1/2" },
      ),
    ],
  ),

  lesson(
    "pr-exp",
    "expect",
    "Espérance et variance",
    {
      points: [
        "Espérance. E[X] = Σ x P(X = x), la moyenne des valeurs pondérée par leurs probabilités. C'est la moyenne sur un très grand nombre de répétitions.",
        "Transfert. E[g(X)] = Σ g(x) P(X = x). Par exemple E[X^{2}] = Σ x^{2} P(X = x).",
        "Linéarité. E[aX + b] = a E[X] + b et E[X + Y] = E[X] + E[Y], toujours, même sans indépendance.",
        "Variance. Var(X) = E[(X − E[X])^{2}] = E[X^{2}] − (E[X])^{2}. Elle mesure l'étalement et n'est jamais négative.",
        "Var(aX + b) = a^{2} Var(X). Le b disparaît, le a passe au carré.",
        "Si X et Y sont indépendantes, Var(X + Y) = Var(X) + Var(Y). L'écart type est σ = √Var(X).",
      ],
      example: {
        prompt:
          "X vaut 0, 1, 2 avec les probabilités 1/4, 1/2, 1/4. Calculer E[X] et Var(X).",
        steps: [
          "E[X] = 0 × 1/4 + 1 × 1/2 + 2 × 1/4 = 0 + 1/2 + 1/2 = 1.",
          "E[X^{2}] = 0^{2} × 1/4 + 1^{2} × 1/2 + 2^{2} × 1/4 = 1/2 + 1 = 3/2.",
          "Var(X) = E[X^{2}] − (E[X])^{2} = 3/2 − 1 = 1/2.",
        ],
      },
    },
    [
      num(
        "Calcule E[X].",
        1.7,
        "0 × 0,1 + 1 × 0,3 + 2 × 0,4 + 3 × 0,2 = 0 + 0,3 + 0,8 + 0,6 = 1,7.",
        {
          shown: "1,7",
          context: LAW_FULL,
          steps: [
            "0 × 0,1 = 0.",
            "1 × 0,3 = 0,3.",
            "2 × 0,4 = 0,8.",
            "3 × 0,2 = 0,6.",
            "Total 1,7.",
          ],
          hint: "Multiplie chaque valeur par sa probabilité, puis additionne.",
        },
      ),
      num(
        "Calcule E[X^{2}].",
        3.7,
        "0 × 0,1 + 1 × 0,3 + 4 × 0,4 + 9 × 0,2 = 0,3 + 1,6 + 1,8 = 3,7.",
        {
          shown: "3,7",
          context: LAW_FULL,
          steps: [
            "On élève les valeurs au carré. 0, 1, 4, 9.",
            "0 + 1 × 0,3 + 4 × 0,4 + 9 × 0,2.",
            "= 0,3 + 1,6 + 1,8 = 3,7.",
          ],
        },
      ),
      num(
        "Calcule Var(X).",
        0.81,
        "E[X^{2}] − (E[X])^{2} = 3,7 − 1,7^{2} = 3,7 − 2,89 = 0,81.",
        {
          shown: "0,81",
          context: LAW_FULL,
          steps: [
            "E[X^{2}] = 3,7 et E[X] = 1,7.",
            "1,7^{2} = 2,89.",
            "3,7 − 2,89 = 0,81.",
          ],
        },
      ),
      num(
        "Dé équilibré, X = le résultat. Calcule E[X].",
        3.5,
        "(1 + 2 + 3 + 4 + 5 + 6)/6 = 21/6 = 3,5.",
        { shown: "3,5" },
      ),
      num(
        "Dé équilibré. Calcule Var(X), en fraction ou à 0,001 près.",
        35 / 12,
        "E[X^{2}] = 91/6 et E[X]^{2} = 49/4. 91/6 − 49/4 = 35/12 ≈ 2,917.",
        {
          shown: "35/12 ≈ 2,917",
          tolerance: 0.001,
          steps: [
            "E[X^{2}] = (1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6.",
            "(E[X])^{2} = 3,5^{2} = 49/4.",
            "91/6 − 49/4 = 182/12 − 147/12 = 35/12.",
          ],
        },
      ),
      num("E[X] = 2. Calcule E[3X − 1].", 5, "Linéarité. 3 × 2 − 1 = 5.", {}),
      num(
        "Var(X) = 4. Calcule Var(3X − 1).",
        36,
        "3^{2} × 4 = 36. Le − 1 ne change pas l'étalement.",
        {
          steps: [
            "Var(aX + b) = a^{2} Var(X).",
            "a = 3, donc a^{2} = 9.",
            "9 × 4 = 36.",
          ],
        },
      ),
      num("Var(X) = 4. Écart type de X ?", 2, "σ = √4 = 2.", {}),
      vf(
        "E[X + Y] = E[X] + E[Y] seulement si X et Y sont indépendantes.",
        false,
        "La linéarité de l'espérance est toujours vraie. C'est pour la variance qu'il faut l'indépendance.",
      ),
      vf(
        "X et Y indépendantes et a > 0. Alors Var(aX + Y) = a Var(X) + Var(Y).",
        false,
        "Le a sort au carré. Var(aX + Y) = a^{2} Var(X) + Var(Y).",
      ),
      num(
        "Un jeu. On gagne 10 € avec probabilité 0,2, sinon on perd 3 €. Gain moyen ?",
        -0.4,
        "10 × 0,2 + (−3) × 0,8 = 2 − 2,4 = −0,4 €. En moyenne on perd 40 centimes.",
        { shown: "−0,4" },
      ),
      num(
        "X et Y indépendantes, Var(X) = 2 et Var(Y) = 3. Calcule Var(X − Y).",
        5,
        "Var(X − Y) = Var(X) + (−1)^{2} Var(Y) = 2 + 3 = 5. Les variances s'ajoutent toujours.",
        {},
      ),
    ],
  ),

  lesson(
    "pr-laws1",
    "laws",
    "Bernoulli et binomiale",
    {
      points: [
        "Bernoulli B(p). Une seule expérience, succès (X = 1) avec probabilité p, échec (X = 0) avec probabilité 1 − p. E[X] = p et Var(X) = p(1 − p).",
        "Binomiale B(n, p). Nombre de succès sur n expériences de Bernoulli indépendantes de même paramètre p.",
        "P(X = k) = C(n, k) p^{k} (1 − p)^{n−k}. C(n, k) compte les places possibles des k succès parmi les n essais.",
        "E[X] = np et Var(X) = np(1 − p).",
        "Somme. Si X ∼ B(n, p) et Y ∼ B(m, p) sont indépendantes, X + Y ∼ B(n + m, p).",
      ],
      example: {
        prompt: "On lance 4 fois une pièce équilibrée. P(exactement 2 piles) ?",
        steps: [
          "X = nombre de piles. 4 essais indépendants, succès = pile, p = 1/2. X ∼ B(4, 1/2).",
          "P(X = 2) = C(4, 2) × (1/2)^{2} × (1/2)^{2}.",
          "C(4, 2) = 6 et (1/2)^{4} = 1/16.",
          "P(X = 2) = 6/16 = 3/8.",
        ],
      },
    },
    [
      qcm(
        "Laquelle se modélise par une loi de Bernoulli ?",
        [
          "Un tir au but réussi ou raté",
          "Le nombre de clients en une heure",
          "La taille d'une personne",
          "Le nombre de lancers avant le premier 6",
        ],
        0,
        "Deux issues seulement, réussi (1) ou raté (0).",
      ),
      num("X ∼ B(0,3). Calcule E[X].", 0.3, "E[X] = p = 0,3.", {
        shown: "0,3",
      }),
      num("X ∼ B(0,3). Calcule Var(X).", 0.21, "p(1 − p) = 0,3 × 0,7 = 0,21.", {
        shown: "0,21",
      }),
      num("X ∼ B(10, 0,3). Calcule E[X].", 3, "np = 10 × 0,3 = 3.", {}),
      num(
        "X ∼ B(10, 0,3). Calcule Var(X).",
        2.1,
        "np(1 − p) = 10 × 0,3 × 0,7 = 2,1.",
        { shown: "2,1" },
      ),
      num(
        "X ∼ B(3, 1/2). Calcule P(X = 3).",
        1 / 8,
        "C(3, 3) (1/2)^{3} = 1/8. Trois succès de suite.",
        { shown: "1/8" },
      ),
      num(
        "X ∼ B(3, 1/2). Calcule P(X = 1).",
        3 / 8,
        "C(3, 1) (1/2)^{1} (1/2)^{2} = 3/8.",
        {
          shown: "3/8",
          steps: [
            "C(3, 1) = 3, le succès peut être au 1^{er}, 2^{e} ou 3^{e} essai.",
            "Chaque suite a la probabilité (1/2)^{3} = 1/8.",
            "3 × 1/8 = 3/8.",
          ],
        },
      ),
      num(
        "X ∼ B(5, 0,2). Calcule P(X = 0) (à 0,001 près).",
        0.8 ** 5,
        "0,8^{5} ≈ 0,328. Cinq échecs.",
        {
          shown: "0,8^{5} ≈ 0,328",
          tolerance: 0.001,
        },
      ),
      num(
        "X ∼ B(5, 0,2). Calcule P(X ≥ 1) (à 0,001 près).",
        1 - 0.8 ** 5,
        "1 − P(X = 0) = 1 − 0,328 ≈ 0,672.",
        {
          shown: "1 − 0,8^{5} ≈ 0,672",
          tolerance: 0.001,
          hint: "Pense au contraire de « au moins un ».",
        },
      ),
      vf(
        "La somme de deux variables de Bernoulli indépendantes de même paramètre p suit une loi binomiale.",
        true,
        "Elle compte les succès sur 2 essais indépendants. C'est B(2, p).",
      ),
      num(
        "Un QCM de 4 questions à 4 choix, réponses au hasard. P(tout juste) ?",
        1 / 256,
        "X ∼ B(4, 1/4). P(X = 4) = (1/4)^{4} = 1/256 ≈ 0,0039.",
        { shown: "1/256 ≈ 0,0039", tolerance: 0.00005 },
      ),
    ],
  ),

  lesson(
    "pr-laws2",
    "laws",
    "Géométrique et Poisson",
    {
      points: [
        "Géométrique G(p). Rang du premier succès dans des essais indépendants. P(X = k) = (1 − p)^{k−1} p pour k = 1, 2, 3, …",
        "On lit k − 1 échecs puis un succès. E[X] = 1/p et Var(X) = (1 − p)/p^{2}.",
        "P(X > k) = (1 − p)^{k}, il faut k échecs de suite. La loi géométrique est sans mémoire.",
        "Poisson P(λ). Nombre d'événements rares sur une période (appels, pannes, messages). P(X = n) = e^{−λ} λ^{n}/n! pour n = 0, 1, 2, … E[X] = Var(X) = λ.",
        "Si X ∼ P(λ) et Y ∼ P(μ) sont indépendantes, X + Y ∼ P(λ + μ).",
      ],
      example: {
        prompt:
          "On lance un dé jusqu'au premier 6. P(il faut exactement 3 lancers) ?",
        steps: [
          "X = rang du premier 6. X ∼ G(1/6).",
          "Il faut deux échecs (pas de 6) puis un 6.",
          "P(X = 3) = (5/6)^{2} × 1/6 = 25/216 ≈ 0,116.",
        ],
      },
    },
    [
      num(
        "X ∼ G(1/4). P(X = 1) ?",
        1 / 4,
        "Succès dès le premier essai. p = 1/4.",
        { shown: "1/4" },
      ),
      num(
        "X ∼ G(1/4). P(X = 2) ?",
        3 / 16,
        "Un échec puis un succès. 3/4 × 1/4 = 3/16.",
        { shown: "3/16" },
      ),
      num(
        "X ∼ G(1/5). E[X] ?",
        5,
        "E[X] = 1/p = 5. Il faut en moyenne 5 essais.",
        {},
      ),
      num(
        "On lance une pièce équilibrée jusqu'au premier pile. P(il faut plus de 3 lancers) ?",
        1 / 8,
        "P(X > 3) = (1/2)^{3} = 1/8. Les 3 premiers lancers sont des faces.",
        { shown: "1/8" },
      ),
      vf(
        "Si X ∼ G(p), P(X > 7 | X > 5) = P(X > 2).",
        true,
        "Absence de mémoire. P(X > 7)/P(X > 5) = (1 − p)^{7}/(1 − p)^{5} = (1 − p)^{2} = P(X > 2).",
      ),
      num(
        "X ∼ P(2). P(X = 0) ? (à 0,001 près)",
        Math.exp(-2),
        "e^{−2} × 2^{0}/0! = e^{−2} ≈ 0,135.",
        {
          shown: "e^{−2} ≈ 0,135",
          tolerance: 0.001,
        },
      ),
      num(
        "X ∼ P(2). P(X = 1) ? (à 0,001 près)",
        2 * Math.exp(-2),
        "e^{−2} × 2^{1}/1! = 2e^{−2} ≈ 0,271.",
        {
          shown: "2e^{−2} ≈ 0,271",
          tolerance: 0.001,
        },
      ),
      num("X ∼ P(3). E[X] ?", 3, "Pour une loi de Poisson, E[X] = λ.", {}),
      num(
        "X ∼ P(3). Var(X) ?",
        3,
        "Pour une loi de Poisson, Var(X) = λ aussi.",
        {},
      ),
      num(
        "Un standard reçoit en moyenne 4 appels par heure, X ∼ P(4). P(aucun appel en une heure) ? (à 0,001 près)",
        Math.exp(-4),
        "P(X = 0) = e^{−4} ≈ 0,018.",
        { shown: "e^{−4} ≈ 0,018", tolerance: 0.001 },
      ),
      num(
        "X ∼ P(1) et Y ∼ P(2) indépendantes. Paramètre de la loi de X + Y ?",
        3,
        "Les paramètres s'ajoutent. 1 + 2 = 3.",
        {},
      ),
    ],
  ),
];
