import type { Lesson } from "../../../practice/types";
import { lesson, mot, num, ordre, qcm, vf } from "../../maths/build";
import { ens, fig, show, withFig } from "../draw";
import { HOUSE } from "./lessons1";

/** Walks, connectivity, searches, cycles, proofs, Euler and Hamilton. */

const PIECES = fig(
  {
    1: [0, 0],
    2: [1.5, 0],
    3: [0.75, 1.3],
    4: [3, 0],
    5: [3, 1.3],
    6: [4.3, 1.3],
    7: [4.6, 0],
  },
  "1-2, 2-3, 1-3, 4-5, 5-6",
  { name: "Graphe G" },
);

/** The graph used for both searches. Neighbours are read in alphabetical order. */
const SEARCH = fig(
  {
    s: [0, 1],
    a: [1.5, 0],
    b: [1.5, 2],
    c: [3, 0],
    d: [3, 2],
    e: [4.5, 1],
    f: [6, 1],
  },
  "s-a, s-b, a-c, b-c, b-d, c-e, d-e, e-f",
  { name: "Graphe à parcourir depuis s" },
);

const BOWTIE = fig(
  { a: [0, 0], b: [0, 2], c: [1.5, 1], d: [3, 0], e: [3, 2] },
  "a-b, a-c, b-c, c-d, c-e, d-e",
  { name: "Le nœud papillon" },
);

const K4 = fig(
  { a: [0, 0], b: [2, 0], c: [2, 2], d: [0, 2] },
  "a-b, a-c, a-d, b-c, b-d, c-d",
  { name: "K_{4}" },
);

const K23 = fig(
  { a: [0.75, 0], b: [2.25, 0], x: [0, 2], y: [1.5, 2], z: [3, 2] },
  "a-x, a-y, a-z, b-x, b-y, b-z",
  { name: "K_{2,3}" },
);

const KITE = fig(
  { a: [1, 0], b: [0, 1.2], c: [2, 1.2], d: [1, 2.4], e: [1, 3.6] },
  "a-b, a-c, b-c, b-d, c-d, d-e",
  { name: "Le cerf-volant" },
);

/** Hiking trails, as in an exam exercise about snowshoes. */
const TRAILS = fig(
  {
    V: [0, 1.5],
    P: [1.5, 0],
    C: [1.5, 3],
    S: [3, 0],
    L: [3, 3],
    K: [4.5, 1.5],
  },
  "V-P, V-C, P-S, P-C, C-L, S-K, L-K, S-L",
  { name: "Sentiers du domaine" },
);

export const LESSONS_ADVANCED: Lesson[] = [
  lesson(
    "gr-paths",
    "paths",
    "Chaînes, chaînes simples, chaînes élémentaires",
    {
      points: [
        "Une chaîne est une suite de sommets x_{0}, x_{1}, …, x_{k} où deux sommets qui se suivent sont reliés par une arête. C'est une promenade dans le graphe.",
        "Sa longueur est son nombre d'arêtes, k. C'est le nombre de sommets moins 1.",
        "Chaîne simple. Elle n'utilise jamais deux fois la même arête.",
        "Chaîne élémentaire. Elle ne passe jamais deux fois par le même sommet. Élémentaire implique simple.",
        "Dans un graphe orienté, on parle de chemin (on suit le sens des arcs).",
        "La distance entre u et v est la longueur d'une plus courte chaîne de u à v.",
        "Lemme utile. S'il existe une chaîne de u à v, il existe une chaîne élémentaire de u à v (on coupe les détours).",
      ],
      graphs: [HOUSE],
      example: {
        prompt:
          "Dans H, la chaîne d, b, a, c, b, d est-elle simple ? élémentaire ?",
        steps: [
          "Arêtes utilisées. db, ba, ac, cb, bd.",
          "db et bd sont la même arête, utilisée deux fois. La chaîne n'est pas simple.",
          "Elle n'est donc pas élémentaire non plus (élémentaire implique simple).",
        ],
      },
    },
    [
      num(
        "Longueur de la chaîne d, b, c, e dans H ?",
        3,
        "3 arêtes, db, bc, ce. 4 sommets moins 1.",
        show(HOUSE),
      ),
      vf(
        "a, b, d, e, c est une chaîne élémentaire de H.",
        true,
        "ab, bd, de, ec sont des arêtes et aucun sommet ne se répète.",
        show(HOUSE),
      ),
      vf(
        "a, b, c, a, c est une chaîne simple.",
        false,
        "Elle utilise ac (de a vers c) puis ca (de a vers c encore). C'est la même arête deux fois.",
        show(HOUSE),
      ),
      vf(
        "Une chaîne simple est toujours élémentaire.",
        false,
        "Dans le nœud papillon, a, b, c, d, e, c passe deux fois par c sans réutiliser d'arête. Simple, mais pas élémentaire.",
        show(BOWTIE),
      ),
      num(
        "Distance entre a et e dans H ?",
        2,
        "a, c, e est une chaîne de longueur 2, et a et e ne sont pas voisins.",
        show(HOUSE),
      ),
      num(
        "Distance entre a et d dans H ?",
        2,
        "a, b, d. Longueur 2.",
        show(HOUSE),
      ),
      qcm(
        "Combien de chaînes (pas forcément simples) y a-t-il de a à b dans H ?",
        ["Une infinité", "1", "2", "6"],
        0,
        "On peut tourner autour du triangle a, b, c autant de fois qu'on veut. Il n'y a qu'un nombre fini de chaînes simples.",
      ),
    ],
  ),

  lesson(
    "gr-connex",
    "paths",
    "Connexité et composantes connexes",
    {
      points: [
        "G est connexe si, pour tous sommets x et y, il existe une chaîne de x à y. On peut aller de partout à partout.",
        "Une composante connexe est un « morceau » du graphe. Ensemble maximal de sommets reliés entre eux par des chaînes.",
        "G est connexe si et seulement s'il a une seule composante connexe. Un sommet isolé forme à lui seul une composante.",
        "Théorème. Un graphe connexe à n sommets a au moins n − 1 arêtes.",
        "Donc un graphe à n sommets et moins de n − 1 arêtes n'est jamais connexe.",
        "Pour un graphe orienté, on regarde la connexité du graphe non orienté obtenu en oubliant les sens.",
      ],
      graphs: [PIECES],
      example: {
        prompt: "Combien G a-t-il de composantes connexes ?",
        steps: [
          "1, 2, 3 forment un triangle. Première composante.",
          "4, 5, 6 sont reliés par 4-5 et 5-6. Deuxième composante.",
          "7 n'a aucun voisin. Troisième composante, réduite à un sommet.",
          "G a 3 composantes connexes, il n'est pas connexe.",
        ],
      },
    },
    [
      num(
        "Nombre de composantes connexes de G ?",
        3,
        "{1, 2, 3}, {4, 5, 6} et {7}.",
        show(PIECES),
      ),
      num(
        "Combien d'arêtes faut-il ajouter au minimum pour rendre G connexe ?",
        2,
        "Chaque arête ajoutée peut relier deux composantes. 3 composantes, il faut 2 arêtes, par exemple 3-4 et 6-7.",
        show(PIECES),
      ),
      vf(
        "La maison H est connexe.",
        true,
        "On peut aller de n'importe quel sommet à n'importe quel autre.",
        show(HOUSE),
      ),
      vf(
        "Un graphe à 10 sommets et 8 arêtes peut être connexe.",
        false,
        "Un graphe connexe à 10 sommets a au moins 9 arêtes.",
      ),
      vf(
        "Un graphe à 10 sommets et 9 arêtes est forcément connexe.",
        false,
        "Au moins n − 1 arêtes est nécessaire, pas suffisant. Exemple. K_{5} (10 arêtes, prenons-en 9) plus 5 sommets isolés.",
      ),
      num(
        "Un graphe a 12 sommets et 4 composantes connexes, chacune étant un arbre. Combien a-t-il d'arêtes ?",
        8,
        "Un arbre à k sommets a k − 1 arêtes. En additionnant sur les 4 morceaux, n − 4 = 8.",
        {
          steps: [
            "Composantes de tailles k_{1}, k_{2}, k_{3}, k_{4}, avec k_{1} + k_{2} + k_{3} + k_{4} = 12.",
            "Arêtes (k_{1} − 1) + (k_{2} − 1) + (k_{3} − 1) + (k_{4} − 1).",
            "= 12 − 4 = 8.",
          ],
        },
      ),
      qcm(
        "La relation « il existe une chaîne de x à y » est…",
        [
          "réflexive, symétrique et transitive (une relation d'équivalence)",
          "seulement symétrique",
          "seulement transitive",
          "ni symétrique ni transitive",
        ],
        0,
        "x est relié à lui-même (chaîne vide), on peut retourner une chaîne, et on peut mettre deux chaînes bout à bout. Les classes de cette relation sont les composantes connexes.",
      ),
    ],
  ),

  lesson(
    "gr-bfs",
    "search",
    "Parcours en largeur (BFS)",
    {
      points: [
        "Un parcours visite tous les sommets atteignables depuis un sommet de départ s.",
        "En largeur (BFS), on range les sommets découverts dans une file (premier entré, premier sorti).",
        "On sort le premier sommet v de la file, puis on ajoute à la fin de la file ses voisins pas encore vus.",
        "On marque un sommet « déjà vu » au moment où on l'ajoute à la file. Sans ce tableau, on tournerait en rond dans les cycles.",
        "BFS visite les sommets par distance croissante depuis s. Il calcule les distances (en nombre d'arêtes).",
        "Avec des listes d'adjacence, le parcours coûte O(n + m).",
      ],
      graphs: [SEARCH],
      example: {
        prompt:
          "Parcours en largeur depuis s, voisins lus par ordre alphabétique.",
        steps: [
          "File [s]. On sort s, on ajoute a et b. File [a, b].",
          "On sort a. Voisins s (vu) et c. File [b, c].",
          "On sort b. Voisins s, c (vus) et d. File [c, d].",
          "On sort c. Voisins a, b (vus) et e. File [d, e].",
          "On sort d. b et e sont déjà vus. File [e].",
          "On sort e. On ajoute f. File [f]. On sort f.",
          "Ordre de visite s, a, b, c, d, e, f.",
        ],
      },
    },
    [
      ordre(
        "Ordre de visite du parcours en largeur depuis s (ordre alphabétique des voisins) ?",
        ["s", "a", "b", "c", "d", "e", "f"],
        "Voir l'exemple. On vide la file dans l'ordre d'arrivée.",
        show(SEARCH),
      ),
      num(
        "Distance de s à e ?",
        3,
        "Par exemple s, a, c, e. BFS met e dans la couche 3.",
        show(SEARCH),
      ),
      num(
        "Distance de s à f ?",
        4,
        "s, a, c, e, f. f est découvert depuis e, qui est à distance 3.",
        show(SEARCH),
      ),
      ens(
        "Quels sommets sont à distance 2 de s ?",
        ["c, d"],
        "a et b sont à distance 1. Leurs nouveaux voisins sont c (par a ou b) et d (par b).",
        show(SEARCH),
      ),
      qcm(
        "Quelle structure de données utilise le parcours en largeur ?",
        ["Une file", "Une pile", "Un tas", "Une table de hachage"],
        0,
        "Premier découvert, premier traité. C'est le fonctionnement d'une file.",
      ),
      vf(
        "Sans tableau « déjà vu », un BFS sur un graphe avec un cycle peut ne jamais s'arrêter.",
        true,
        "Dans un cycle, on retomberait sur des sommets déjà traités et on les remettrait dans la file sans fin.",
      ),
      mot(
        "Complexité d'un BFS avec des listes d'adjacence ?",
        ["O(n + m)", "O(m + n)", "n + m"],
        "Chaque sommet entre une fois dans la file, et chaque liste de voisins est lue une fois. n + 2m opérations.",
        { placeholder: "Ex. O(n^2)" },
      ),
    ],
  ),

  lesson(
    "gr-dfs",
    "search",
    "Parcours en profondeur (DFS)",
    {
      points: [
        "En profondeur (DFS), on avance aussi loin que possible, puis on revient en arrière quand on est bloqué.",
        "Version récursive. Visiter(v) marque v comme vu, puis appelle Visiter(u) sur chaque voisin u pas encore vu.",
        "Version itérative. Même idée avec une pile (dernier entré, premier sorti).",
        "Le DFS ne donne pas les distances, mais il sert à trouver des cycles, des composantes, un tri topologique.",
        "Coût O(n + m) avec des listes d'adjacence, comme le BFS.",
        "Pour compter les composantes connexes, on lance un parcours depuis chaque sommet pas encore vu. Le nombre de lancements est le nombre de composantes.",
      ],
      graphs: [SEARCH],
      example: {
        prompt:
          "Parcours en profondeur récursif depuis s, voisins par ordre alphabétique.",
        steps: [
          "Visiter(s). Premier voisin non vu, a.",
          "Visiter(a). Voisins s (vu), c. Visiter(c).",
          "Visiter(c). Voisins a (vu), b. Visiter(b).",
          "Visiter(b). Voisins s, c (vus), d. Visiter(d).",
          "Visiter(d). Voisins b (vu), e. Visiter(e).",
          "Visiter(e). Voisins c, d (vus), f. Visiter(f).",
          "Ordre s, a, c, b, d, e, f.",
        ],
      },
    },
    [
      ordre(
        "Ordre de visite du parcours en profondeur récursif depuis s ?",
        ["s", "a", "c", "b", "d", "e", "f"],
        "On descend s, a, c, puis c mène à b, b à d, d à e, e à f.",
        show(SEARCH),
      ),
      qcm(
        "Quelle structure de données utilise la version itérative du parcours en profondeur ?",
        [
          "Une pile",
          "Une file",
          "Un tableau trié",
          "Un arbre binaire de recherche",
        ],
        0,
        "Dernier découvert, premier traité. C'est une pile (la récursivité utilise d'ailleurs la pile d'appels).",
      ),
      vf(
        "Le parcours en profondeur donne toujours les distances depuis s.",
        false,
        "Ici DFS atteint b par s, a, c, b, alors que b est à distance 1 de s. Seul BFS donne les distances.",
        show(SEARCH),
      ),
      num(
        "On lance un parcours depuis chaque sommet pas encore vu, dans l'ordre 1, 2, …, 7. Combien de parcours lance-t-on sur ce graphe ?",
        3,
        "Un parcours par composante connexe. Depuis 1 (on voit 1, 2, 3), depuis 4 (4, 5, 6), depuis 7.",
        show(PIECES),
      ),
      ordre(
        "Remettre dans l'ordre la procédure récursive Visiter(v).",
        [
          "Marquer v comme déjà vu",
          "Pour chaque voisin u de v",
          "Si u n'est pas déjà vu, appeler Visiter(u)",
        ],
        "On marque d'abord, sinon un voisin pourrait rappeler Visiter(v) et on bouclerait.",
      ),
    ],
  ),

  lesson(
    "gr-cycles",
    "cycles",
    "Cycles",
    {
      points: [
        "Un cycle est une chaîne simple qui revient à son point de départ (x_{0} = x_{k}), avec au moins une arête.",
        "Cycle élémentaire. Aucun sommet ne se répète, sauf le premier qui est aussi le dernier.",
        "Dans un graphe orienté, on parle de circuit.",
        "Un graphe sans cycle est dit acyclique.",
        "Théorème. Si tous les sommets ont un degré au moins 2, alors le graphe contient un cycle.",
        "Idée de preuve. On marche sans revenir en arrière. Comme chaque sommet a un autre voisin, on n'est jamais bloqué. Le graphe est fini, donc on finit par retomber sur un sommet déjà visité. Cela ferme un cycle.",
        "Contraposée. Un graphe sans cycle a au moins un sommet de degré 0 ou 1.",
      ],
      graphs: [HOUSE],
      example: {
        prompt: "Combien la maison H a-t-elle de cycles élémentaires ?",
        steps: [
          "Le toit a, b, c.",
          "Le carré b, c, e, d.",
          "Le tour complet a, b, d, e, c.",
          "Il y en a 3 (on ne compte pas deux fois le même cycle lu dans l'autre sens ou depuis un autre sommet).",
        ],
      },
    },
    [
      num(
        "Combien de cycles élémentaires a la maison H ?",
        3,
        "abc, bdec et abdec.",
        show(HOUSE),
      ),
      num(
        "Longueur du plus long cycle élémentaire de H ?",
        5,
        "a, b, d, e, c, a passe par les 5 sommets.",
        show(HOUSE),
      ),
      vf(
        "Le chemin P_{5} contient un cycle.",
        false,
        "Un chemin ne revient jamais en arrière. Ses deux bouts ont d'ailleurs degré 1.",
      ),
      vf(
        "Un graphe où tous les sommets ont degré 3 contient forcément un cycle.",
        true,
        "Tous les degrés sont au moins 2, le théorème s'applique.",
      ),
      qcm(
        "Un graphe acyclique (avec au moins un sommet) a forcément…",
        [
          "un sommet de degré 0 ou 1",
          "un sommet de degré 2",
          "au moins n arêtes",
          "une seule composante connexe",
        ],
        0,
        "C'est la contraposée du théorème. Si tous les degrés étaient au moins 2, il y aurait un cycle.",
      ),
      vf(
        "a, b, a est un cycle.",
        false,
        "Il utilise deux fois l'arête ab. Un cycle doit être une chaîne simple. Dans un graphe simple, un cycle a au moins 3 sommets.",
      ),
      ordre(
        "Remettre dans l'ordre la preuve « tous les degrés au moins 2 implique un cycle ».",
        [
          "On part d'un sommet x_{0} et on construit une chaîne élémentaire la plus longue possible",
          "Soit x_{k} son dernier sommet. Tous ses voisins sont déjà dans la chaîne, sinon on pourrait l'allonger",
          "d(x_{k}) ≥ 2, donc x_{k} a un voisin x_{h} dans la chaîne autre que x_{k−1}",
          "x_{h}, x_{h+1}, …, x_{k}, x_{h} est un cycle",
        ],
        "On utilise une chaîne maximale. Son bout ne peut plus avancer, donc il « revient » dans la chaîne.",
      ),
    ],
  ),

  lesson(
    "gr-induction",
    "proofs",
    "Preuve par récurrence sur un graphe",
    {
      points: [
        "On veut prouver une propriété P(n) pour tout graphe à n sommets (ou m arêtes). On l'écrit clairement au début.",
        "Initialisation. On vérifie P(1) (un sommet, aucune arête), souvent évident.",
        "Hérédité. On suppose P(n) vraie. On prend un graphe G quelconque à n + 1 sommets.",
        "On enlève un sommet bien choisi x (de petit degré, une feuille…). G − x a n sommets, l'hypothèse de récurrence s'applique à G − x.",
        "On remet x et on vérifie que la propriété reste vraie pour G.",
        "Piège classique. Ne pas partir d'un graphe à n sommets pour lui ajouter un sommet. On ne fabriquerait pas tous les graphes à n + 1 sommets. Toujours partir du grand graphe et enlever.",
        "Conclusion. P(n) est vraie pour tout n ≥ 1.",
      ],
      example: {
        prompt:
          "Montrer qu'un graphe connexe à n sommets a au moins n − 1 arêtes (plan de la preuve).",
        steps: [
          "P(n). « Tout graphe connexe à n sommets a au moins n − 1 arêtes. »",
          "Initialisation. n = 1, il faut au moins 0 arête. Vrai.",
          "Hérédité. Soit G connexe à n + 1 sommets. Deux cas.",
          "Cas 1. G a un sommet x de degré 1. G − x reste connexe (une chaîne élémentaire ne passe pas par un sommet de degré 1 sauf à un bout). Par P(n), G − x a au moins n − 1 arêtes. G en a une de plus, donc au moins n.",
          "Cas 2. Aucun sommet de degré 1. G est connexe avec au moins 2 sommets, donc aucun sommet isolé. Tous les degrés valent au moins 2. Σ d(v) ≥ 2(n + 1), donc 2m ≥ 2(n + 1), donc m ≥ n + 1 ≥ n.",
          "Dans les deux cas, G a au moins n arêtes. P(n + 1) est vraie.",
        ],
      },
    },
    [
      ordre(
        "Remettre dans l'ordre les étapes d'une récurrence sur le nombre de sommets.",
        [
          "Énoncer P(n)",
          "Vérifier P(1)",
          "Supposer P(n) vraie pour un n ≥ 1",
          "Prendre un graphe G quelconque à n + 1 sommets",
          "Enlever un sommet bien choisi et appliquer P(n) au graphe restant",
          "Remettre le sommet et conclure P(n + 1)",
        ],
        "On part toujours du graphe à n + 1 sommets, on l'ampute, puis on le reconstruit.",
      ),
      vf(
        "Pour l'hérédité, on peut prendre un graphe à n sommets qui vérifie P(n) et lui ajouter un sommet.",
        false,
        "On ne prouverait la propriété que pour les graphes fabriqués ainsi, peut-être pas tous. Il faut partir d'un graphe quelconque à n + 1 sommets.",
      ),
      qcm(
        "Pour prouver « χ(G) ≤ Δ(G) + 1 » par récurrence, quel sommet enlever ?",
        [
          "N'importe quel sommet x, puis on colorie x avec une couleur que ses voisins n'utilisent pas",
          "Il faut forcément enlever un sommet isolé",
          "On ne peut pas enlever de sommet",
          "Il faut enlever deux sommets à la fois",
        ],
        0,
        "x a au plus Δ(G) voisins, qui bloquent au plus Δ(G) couleurs. Parmi Δ(G) + 1 couleurs, il en reste au moins une pour x.",
      ),
      vf(
        "Dans la preuve « connexe implique au moins n − 1 arêtes », le cas 2 utilise le lemme des poignées de main.",
        true,
        "Tous les degrés valent au moins 2, donc Σ d(v) ≥ 2(n + 1). Comme Σ d(v) = 2m, on obtient m ≥ n + 1.",
      ),
      qcm(
        "Pourquoi, dans le cas 1, G − x reste-t-il connexe quand d(x) = 1 ?",
        [
          "Une chaîne élémentaire entre deux autres sommets ne peut pas passer par x, car elle devrait entrer et sortir par l'unique voisin de x",
          "Parce que G − x a moins d'arêtes",
          "Parce que x est isolé",
          "Parce que tout graphe est connexe",
        ],
        0,
        "Passer par x au milieu d'une chaîne demande deux arêtes différentes en x. x n'en a qu'une.",
      ),
      mot(
        "Comment appelle-t-on l'étape qui vérifie la propriété pour la plus petite valeur ?",
        ["initialisation", "l'initialisation", "cas de base", "le cas de base"],
        "L'initialisation (ou cas de base). Sans elle, la récurrence ne démarre pas.",
      ),
    ],
  ),

  lesson(
    "gr-proofs",
    "proofs",
    "Contraposée, absurde, équivalence",
    {
      points: [
        "Contraposée. « A implique B » est équivalent à « non B implique non A ». On prouve l'un ou l'autre, selon le plus simple.",
        "Absurde. On suppose le contraire de ce qu'on veut, et on arrive à une contradiction.",
        "Équivalence. Pour « A si et seulement si B », on prouve deux sens. A implique B (sens direct), puis B implique A (sens réciproque).",
        "Contre-exemple. Pour montrer qu'une affirmation « pour tout graphe… » est fausse, un seul graphe qui ne la vérifie pas suffit.",
        "Réciproque. La réciproque de « A implique B » est « B implique A ». Elle peut être fausse même si l'énoncé est vrai.",
      ],
      example: {
        prompt:
          "Écrire la contraposée de « si tous les degrés sont au moins 2, alors G a un cycle ».",
        steps: [
          "A = « tous les degrés sont au moins 2 ». B = « G a un cycle ».",
          "Non B = « G n'a pas de cycle ». Non A = « un sommet a un degré au plus 1 ».",
          "Contraposée. Si G n'a pas de cycle, alors G a un sommet de degré 0 ou 1.",
        ],
      },
    },
    [
      qcm(
        "Contraposée de « si G est connexe, alors m ≥ n − 1 » ?",
        [
          "Si m < n − 1, alors G n'est pas connexe",
          "Si m ≥ n − 1, alors G est connexe",
          "Si G n'est pas connexe, alors m < n − 1",
          "Si G est connexe, alors m < n − 1",
        ],
        0,
        "On nie les deux parties et on les échange. Non (m ≥ n − 1) donne m < n − 1.",
      ),
      qcm(
        "La réciproque de « si G est connexe, alors m ≥ n − 1 » est…",
        [
          "Si m ≥ n − 1, alors G est connexe (et elle est fausse)",
          "Si m < n − 1, alors G n'est pas connexe (et elle est fausse)",
          "Si m ≥ n − 1, alors G est connexe (et elle est vraie)",
          "Elle n'existe pas",
        ],
        0,
        "On échange hypothèse et conclusion. Elle est fausse, un triangle plus un sommet isolé a 3 arêtes pour 4 sommets sans être connexe.",
      ),
      vf(
        "Pour réfuter « tout graphe à n sommets et n − 1 arêtes est connexe », il suffit d'un contre-exemple.",
        true,
        "Un triangle plus un sommet isolé (n = 4, m = 3) suffit.",
      ),
      ordre(
        "Remettre dans l'ordre une preuve par l'absurde.",
        [
          "Supposer le contraire de ce qu'on veut prouver",
          "En tirer des conséquences logiques",
          "Arriver à une contradiction",
          "Conclure que la supposition était fausse",
        ],
        "La contradiction montre que l'hypothèse de départ ne peut pas tenir.",
      ),
      qcm(
        "Pour prouver « G est biparti si et seulement si G n'a pas de cycle impair », il faut…",
        [
          "prouver les deux sens, biparti implique sans cycle impair, et sans cycle impair implique biparti",
          "prouver un seul sens, l'autre est automatique",
          "donner un exemple",
          "faire une récurrence obligatoirement",
        ],
        0,
        "Un « si et seulement si » est deux implications. Chacune demande sa propre preuve.",
      ),
    ],
  ),

  lesson(
    "gr-euler",
    "euler",
    "Cycles et chaînes eulériens",
    {
      points: [
        "Une chaîne eulérienne passe par chaque arête exactement une fois (on peut repasser par un sommet). C'est dessiner sans lever le crayon.",
        "Un cycle eulérien est une chaîne eulérienne qui revient au départ. Un graphe est eulérien s'il a un cycle eulérien.",
        "Théorème d'Euler. Un graphe connexe (sommets isolés mis à part) est eulérien si et seulement si tous ses degrés sont pairs.",
        "Chaîne eulérienne. Elle existe si et seulement si le graphe est connexe (sommets isolés mis à part) et a 0 ou 2 sommets de degré impair. S'il y en a 2, la chaîne commence à l'un et finit à l'autre.",
        "Pourquoi pair. Chaque passage par un sommet utilise une arête pour entrer et une pour sortir.",
        "Orienté. Circuit eulérien si et seulement si connexe et d^{−}(v) = d^{+}(v) pour tout v.",
        "Tester l'existence est facile (on regarde les degrés). C'est un problème « facile », contrairement au cas hamiltonien.",
      ],
      graphs: [HOUSE, BOWTIE],
      example: {
        prompt: "Peut-on dessiner la maison H sans lever le crayon ?",
        steps: [
          "Degrés a 2, b 3, c 3, d 2, e 2.",
          "H est connexe et a exactement 2 sommets impairs, b et c.",
          "Il existe donc une chaîne eulérienne, de b à c.",
          "Exemple. b, a, c, b, d, e, c (arêtes ba, ac, cb, bd, de, ec, toutes une fois).",
          "Il n'y a pas de cycle eulérien, car des degrés sont impairs.",
        ],
      },
    },
    [
      vf(
        "Le nœud papillon est eulérien.",
        true,
        "Degrés a 2, b 2, c 4, d 2, e 2. Tous pairs et le graphe est connexe.",
        show(BOWTIE),
      ),
      vf(
        "K_{4} a une chaîne eulérienne.",
        false,
        "Ses 4 sommets ont degré 3, impair. 4 sommets impairs, c'est plus que 2.",
        show(K4),
      ),
      vf(
        "K_{5} est eulérien.",
        true,
        "Chaque sommet a degré 4, pair, et K_{5} est connexe.",
      ),
      ens(
        "Une chaîne eulérienne de la maison H doit commencer et finir où ? (donner les deux sommets)",
        ["b, c"],
        "Ce sont les deux sommets de degré impair.",
        show(HOUSE),
      ),
      num(
        "Quel est le nombre minimum d'arêtes à ajouter à K_{4} pour qu'il devienne eulérien (multigraphe autorisé) ?",
        2,
        "Il y a 4 sommets impairs. Une arête rend pairs ses deux bouts. Il en faut 4 / 2 = 2.",
        show(K4),
      ),
      vf(
        "Pour quels n le cycle C_{n} est-il eulérien ? Pour tous les n ≥ 3.",
        true,
        "Tous les degrés valent 2 et le cycle est connexe. Le cycle lui-même est un cycle eulérien.",
      ),
      qcm(
        "Pour quelles valeurs de n le complet K_{n} (n ≥ 2) est-il eulérien ?",
        ["n impair", "n pair", "tous les n", "aucun n"],
        0,
        "Degré n − 1. Il est pair quand n est impair.",
      ),
      vf(
        "Les ponts de Königsberg (4 zones de degrés 5, 3, 3, 3) permettent une promenade qui traverse chaque pont une seule fois.",
        false,
        "Les 4 zones ont un degré impair. Plus de 2 sommets impairs, pas de chaîne eulérienne. C'est la réponse d'Euler en 1736.",
      ),
    ],
  ),

  lesson(
    "gr-eulerproof",
    "euler",
    "Prouver le théorème d'Euler",
    {
      points: [
        "Sens direct. Si G a un cycle eulérien, chaque fois que le cycle passe par v il entre par une arête et sort par une autre. Si v apparaît k fois, il utilise 2k arêtes en v. Toutes les arêtes sont utilisées une fois, donc d(v) = 2k est pair.",
        "Sens réciproque (idée). On prend une plus longue chaîne simple C. Si C n'est pas fermée, son dernier sommet a un degré pair mais un nombre impair d'arêtes de C, donc une arête libre permet d'allonger C. Impossible.",
        "Donc C est un cycle. S'il manque une arête, par connexité on en trouve une qui touche C, et on construit une chaîne simple plus longue en partant de cette arête puis en faisant le tour de C. Impossible aussi.",
        "Donc C contient toutes les arêtes. C'est un cycle eulérien.",
      ],
    },
    [
      qcm(
        "Dans le sens direct, pourquoi chaque passage par v utilise-t-il 2 arêtes ?",
        [
          "Le cycle entre dans v par une arête et en ressort par une autre",
          "Parce que v a degré 2",
          "Parce que le graphe est biparti",
          "Parce que v est le départ",
        ],
        0,
        "Même le départ compte, car un cycle revient au départ. Il sort au début et rentre à la fin.",
      ),
      vf(
        "La preuve du sens réciproque utilise une chaîne simple de longueur maximale.",
        true,
        "C'est une technique classique. On suppose une chaîne la plus longue possible et on montre qu'on pourrait l'allonger, ce qui est absurde.",
      ),
      ordre(
        "Remettre dans l'ordre le sens réciproque.",
        [
          "Soit G connexe à degrés pairs, et C une plus longue chaîne simple",
          "Si C n'est pas fermée, son dernier sommet a une arête libre, donc C n'est pas maximale. Contradiction",
          "Donc C est un cycle",
          "Si une arête n'est pas dans C, par connexité une arête libre touche C, et on fabrique une chaîne simple plus longue. Contradiction",
          "Donc C passe par toutes les arêtes, c'est un cycle eulérien",
        ],
        "Deux contradictions avec la maximalité de C, puis la conclusion.",
      ),
      qcm(
        "Quel type de preuve est utilisé dans le sens réciproque ?",
        [
          "Par l'absurde",
          "Par récurrence",
          "Par contre-exemple",
          "Par calcul direct",
        ],
        0,
        "On suppose qu'il n'y a pas de cycle eulérien (ou qu'une chaîne maximale ne convient pas) et on arrive à une contradiction.",
      ),
    ],
  ),

  lesson(
    "gr-hamilton",
    "hamilton",
    "Cycles hamiltoniens",
    {
      points: [
        "Un cycle hamiltonien passe par chaque sommet exactement une fois et revient au départ. Un graphe est hamiltonien s'il en a un.",
        "Ne pas confondre. Eulérien = chaque arête une fois. Hamiltonien = chaque sommet une fois.",
        "Aucune condition simple et rapide ne permet de savoir si un graphe est hamiltonien. Ce problème est NP-complet (on le verra dans le cours NP).",
        "Pour dire oui, on montre un cycle (c'est un certificat facile à vérifier).",
        "Pour dire non, on cherche une raison. Un sommet de degré 1, un graphe non connexe, ou un biparti avec deux côtés de tailles différentes (un cycle alterne entre les deux côtés).",
        "Le voyageur de commerce (TSP) cherche un cycle hamiltonien de poids minimum.",
      ],
      graphs: [HOUSE, K23],
      example: {
        prompt: "La maison H est-elle hamiltonienne ?",
        steps: [
          "On essaie a, b, d, e, c puis retour à a.",
          "Arêtes ab, bd, de, ec, ca. Elles existent toutes.",
          "Chaque sommet est visité une fois. H est hamiltonien.",
        ],
      },
    },
    [
      vf(
        "K_{4} est hamiltonien.",
        true,
        "a, b, c, d, a. Toutes les arêtes existent dans un complet.",
        show(K4),
      ),
      vf(
        "K_{2,3} est hamiltonien.",
        false,
        "Un cycle alterne entre le côté {a, b} et le côté {x, y, z}. Il faudrait autant de sommets de chaque côté. 2 ≠ 3.",
        show(K23),
      ),
      vf(
        "Le cerf-volant est hamiltonien.",
        false,
        "e a degré 1. Un cycle qui passe par e doit y entrer et en sortir par deux arêtes différentes. Impossible.",
        show(KITE),
      ),
      vf(
        "Le nœud papillon est hamiltonien.",
        false,
        "Il faudrait passer par c deux fois pour aller d'un triangle à l'autre et revenir.",
        show(BOWTIE),
      ),
      vf(
        "Le nœud papillon est eulérien mais pas hamiltonien.",
        true,
        "Degrés tous pairs, donc eulérien. Et il n'est pas hamiltonien (c est un point de passage obligé).",
        show(BOWTIE),
      ),
      qcm(
        "Lequel de ces problèmes est considéré comme difficile (NP-complet) ?",
        [
          "Savoir si un graphe a un cycle hamiltonien",
          "Savoir si un graphe a un cycle eulérien",
          "Savoir si un graphe est connexe",
          "Calculer les degrés",
        ],
        0,
        "Les trois autres se font en temps O(n + m). Pour hamiltonien, aucun algorithme polynomial n'est connu.",
      ),
      vf(
        "Pour tout n ≥ 3, C_{n} est hamiltonien.",
        true,
        "Le cycle lui-même passe par tous les sommets une fois.",
      ),
      num(
        "Combien de cycles hamiltoniens différents a K_{4} ? (un cycle lu dans l'autre sens ou depuis un autre sommet est le même)",
        3,
        "On fixe a au départ. Les ordres des 3 autres sont 3! = 6, et chaque cycle est compté deux fois (deux sens). 6 / 2 = 3.",
        {
          steps: [
            "On commence en a. Il reste à ordonner b, c, d. 3 × 2 × 1 = 6 ordres.",
            "a, b, c, d et a, d, c, b sont le même cycle à l'envers.",
            "6 / 2 = 3 cycles.",
          ],
        },
      ),
    ],
  ),

  lesson(
    "gr-exam",
    "exam",
    "Exercice type. Les sentiers de randonnée",
    {
      points: [
        "Énoncé. Un randonneur veut parcourir chaque sentier exactement une fois et revenir à son point de départ.",
        "Modélisation. Sommets = les points remarquables (village, col, chalet…). Arêtes = les sentiers. Problème = trouver un cycle eulérien.",
        "Méthode. On vérifie la connexité, on calcule tous les degrés, on applique le théorème d'Euler.",
        "Si c'est possible, on donne un cycle explicite. Sinon, on cite les sommets de degré impair comme preuve.",
      ],
      graphs: [TRAILS],
    },
    [
      qcm(
        "Quel problème de graphe correspond à « chaque sentier une fois, retour au départ » ?",
        [
          "Cycle eulérien",
          "Cycle hamiltonien",
          "Plus court chemin",
          "Arbre couvrant",
        ],
        0,
        "Chaque sentier = chaque arête une fois, et retour au départ = cycle. C'est un cycle eulérien.",
      ),
      ens(
        "Quels sommets ont un degré impair ?",
        ["P, C, S, L"],
        "On compte les sentiers à chaque point.",
        {
          ...show(TRAILS),
          steps: [
            "V touche P et C, degré 2.",
            "P touche V, S, C, degré 3.",
            "C touche V, P, L, degré 3.",
            "S touche P, K, L, degré 3.",
            "L touche C, K, S, degré 3.",
            "K touche S et L, degré 2.",
            "Impairs. P, C, S, L.",
          ],
        },
      ),
      vf(
        "Le randonneur peut réaliser son projet sur ce domaine.",
        false,
        "Il y a 4 sommets de degré impair. Le théorème d'Euler dit que c'est impossible, même sans revenir au départ (il faudrait 0 ou 2 sommets impairs).",
        show(TRAILS),
      ),
      num(
        "Combien de sentiers faudrait-il au minimum ajouter pour que ce soit possible ?",
        2,
        "4 sommets impairs. Chaque nouveau sentier corrige la parité de ses deux bouts. 4 / 2 = 2, par exemple P-C en double et S-L en double.",
        show(TRAILS),
      ),
      vf(
        "Si l'on supprime le sentier S-L, le randonneur peut faire une boucle complète.",
        false,
        "S et L deviennent pairs, mais P et C restent impairs. Il y a une chaîne eulérienne de P à C, pas de cycle.",
        {
          ...show(withFig(TRAILS, { dashed: ["S-L"] })),
          steps: [
            "Sans S-L, degrés V 2, P 3, C 3, S 2, L 2, K 2.",
            "Deux sommets impairs, P et C.",
            "Une chaîne eulérienne existe, de P à C, mais pas un cycle.",
          ],
        },
      ),
      qcm(
        "On supprime le sentier S-L et on double le sentier P-C. Lequel de ces parcours est un cycle eulérien ?",
        [
          "V, P, S, K, L, C, P, C, V",
          "V, P, S, K, L, C, V",
          "V, P, C, L, K, S, P, V",
          "V, C, P, S, K, L, C, V",
        ],
        0,
        "Il faut prendre les 8 sentiers une fois chacun. V-P, P-S, S-K, K-L, L-C, C-P, P-C (le double), C-V.",
        {
          steps: [
            "Sentiers après les changements. V-P, V-C, P-S, P-C, P-C (double), C-L, S-K, K-L. Il y en a 8.",
            "Le premier parcours les prend tous, une fois chacun, et revient en V.",
            "Le deuxième oublie les deux sentiers P-C.",
            "Le troisième prend P-V à la fin alors que V-P a déjà servi, et oublie V-C.",
            "Le quatrième reprend C-V une deuxième fois, n'utilise P-C qu'une fois et oublie V-P.",
          ],
        },
      ),
    ],
  ),
];
