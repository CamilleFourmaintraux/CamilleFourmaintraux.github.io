import type { Lesson } from "../../../practice/types";
import { lesson, num, ordre, qcm, vf } from "../../maths/build";
import { aretes, ens, fig, show, withFig } from "../draw";

/** Matchings: maximum and maximal, augmenting paths, Kőnig, Hall. */

const BIP = fig(
  {
    a: [0, 0],
    b: [0, 1.2],
    c: [0, 2.4],
    d: [0, 3.6],
    1: [2.6, 0],
    2: [2.6, 1.2],
    3: [2.6, 2.4],
    4: [2.6, 3.6],
  },
  "a-1, a-2, b-1, c-2, c-3, c-4, d-3",
  { name: "Graphe biparti B" },
);

/** A maximal matching that is not maximum. */
const M3 = withFig(BIP, {
  name: "Couplage M (en gras)",
  bold: ["a-2", "b-1", "c-3"],
});
const M4 = withFig(BIP, {
  name: "Couplage parfait",
  bold: ["a-2", "b-1", "d-3", "c-4"],
});

/** Hall's condition fails on X = {b, c}. */
const HALL = fig(
  {
    a: [0, 0],
    b: [0, 1.3],
    c: [0, 2.6],
    1: [2.4, 0],
    2: [2.4, 1.3],
    3: [2.4, 2.6],
  },
  "a-1, a-2, a-3, b-1, c-1",
  { name: "Graphe K" },
);

const TRIANGLE = fig({ x: [1, 0], y: [0, 1.6], z: [2, 1.6] }, "x-y, y-z, x-z", {
  name: "K_{3}",
});

/** Team building: who does not know whom, same-sex rooms. */
const ROOMS = fig(
  {
    A: [0, 0],
    B: [1.6, 0],
    C: [0, 1.6],
    D: [1.6, 1.6],
    E: [3.4, 0],
    F: [5, 0],
    G: [3.4, 1.6],
    H: [5, 1.6],
  },
  "A-B, A-C, B-D, C-D, E-G, E-H, F-H, G-H",
  { name: "Qui ne connaît pas qui" },
);

export const LESSONS: Lesson[] = [
  lesson(
    "cp-def",
    "def",
    "Couplages, maximum et maximal",
    {
      points: [
        "Un couplage M est un ensemble d'arêtes sans sommet commun. Chaque sommet touche au plus une arête de M.",
        "Un sommet touché par M est couvert (ou saturé). Les autres sont libres.",
        "Couplage parfait. Il couvre tous les sommets. Il a alors n/2 arêtes (donc n est pair).",
        "ν(G) (nu) est la taille d'un plus grand couplage.",
        "Maximum = le plus grand nombre d'arêtes possible. Maximal = on ne peut plus ajouter aucune arête sans casser le couplage.",
        "Maximum implique maximal, mais pas l'inverse. Un couplage maximal peut être bloqué alors qu'un autre plus grand existe.",
        "Test « maximal ». Les sommets libres forment un stable (aucune arête entre deux sommets libres).",
      ],
      graphs: [M3],
      example: {
        prompt: "Le couplage M = {a2, b1, c3} est-il maximal ? maximum ?",
        steps: [
          "Sommets libres. d et 4. Ils ne sont pas voisins, aucune arête ne peut être ajoutée. M est maximal.",
          "Mais {a2, b1, d3, c4} est un couplage à 4 arêtes. Donc M n'est pas maximum.",
        ],
      },
    },
    [
      vf(
        "{a1, a2} est un couplage.",
        false,
        "Les deux arêtes partagent le sommet a.",
        show(BIP),
      ),
      vf(
        "{a2, b1, c3} est un couplage.",
        true,
        "Les 6 sommets touchés a, 2, b, 1, c, 3 sont tous différents.",
        show(M3),
      ),
      vf(
        "Le couplage M est maximal.",
        true,
        "Seuls d et 4 sont libres, et d4 n'est pas une arête.",
        show(M3),
      ),
      vf(
        "Le couplage M est maximum.",
        false,
        "Il existe un couplage à 4 arêtes.",
        show(M3),
      ),
      num(
        "ν(B) ?",
        4,
        "Le couplage {a2, b1, d3, c4} a 4 arêtes, et 4 sommets de chaque côté empêchent d'en avoir plus.",
        show(M4),
      ),
      num(
        "ν(C_{7}) ?",
        3,
        "Une arête sur deux. ⌊7/2⌋ = 3, un sommet reste libre.",
      ),
      num(
        "ν(K_{6}) ?",
        3,
        "On peut apparier les 6 sommets deux par deux. Couplage parfait de 3 arêtes.",
      ),
      vf(
        "Le chemin P_{5} a un couplage parfait.",
        false,
        "5 sommets, nombre impair. Un couplage parfait couvre tous les sommets par paires.",
      ),
      vf(
        "Tout couplage maximum est maximal.",
        true,
        "Si on pouvait ajouter une arête, il ne serait pas le plus grand.",
      ),
    ],
  ),

  lesson(
    "cp-augment",
    "augment",
    "Chaînes augmentantes",
    {
      points: [
        "Une chaîne M-alternée prend une arête dans M, une hors de M, et ainsi de suite.",
        "Une chaîne M-augmentante est alternée et ses deux bouts sont libres. Elle commence et finit par une arête hors de M.",
        "Augmenter. On échange, sur la chaîne, les arêtes de M et celles hors de M. On note M Δ P (différence symétrique). Le couplage gagne une arête.",
        "Théorème de Berge. M est maximum si et seulement s'il n'existe aucune chaîne M-augmentante.",
        "Une chaîne augmentante a un nombre impair d'arêtes, une de plus hors de M que dans M.",
      ],
      graphs: [M3],
      example: {
        prompt:
          "Trouver une chaîne augmentante pour M = {a2, b1, c3} et augmenter.",
        steps: [
          "Bouts possibles. Les sommets libres d et 4.",
          "d, 3 (hors de M), puis 3, c (dans M), puis c, 4 (hors de M). Chaîne d, 3, c, 4.",
          "Échange. On retire c3, on ajoute d3 et c4.",
          "Nouveau couplage {a2, b1, d3, c4}, de taille 4.",
        ],
      },
    },
    [
      vf(
        "d, 3, c, 4 est une chaîne M-augmentante.",
        true,
        "d et 4 sont libres. d3 est hors de M, 3c est dans M, c4 est hors de M. Les arêtes alternent.",
        show(M3),
      ),
      aretes(
        "Après augmentation le long de d, 3, c, 4, quelles sont les arêtes du couplage ?",
        "a2, b1, d3, c4",
        "On garde a2 et b1, on remplace c3 par d3 et c4.",
        show(M3),
      ),
      num(
        "Une chaîne augmentante a 7 arêtes. Combien sont dans M ?",
        3,
        "Elle alterne et commence et finit hors de M. 4 hors de M, 3 dans M.",
      ),
      num(
        "De combien la taille du couplage augmente-t-elle après un échange le long d'une chaîne augmentante ?",
        1,
        "On retire k arêtes de M et on en ajoute k + 1.",
      ),
      vf(
        "S'il n'existe aucune chaîne M-augmentante, M est maximum.",
        true,
        "C'est le sens difficile du théorème de Berge.",
      ),
      ordre(
        "Remettre dans l'ordre la preuve « pas de chaîne augmentante implique maximum » (par contraposée).",
        [
          "Supposer M non maximum, et prendre N un couplage maximum, |N| > |M|",
          "Regarder le graphe formé des arêtes de M et de N. Tous les degrés y valent au plus 2",
          "Ses composantes sont des cycles pairs ou des chaînes où M et N alternent",
          "Comme |N| > |M|, une chaîne a plus d'arêtes de N que de M",
          "Cette chaîne est M-augmentante",
        ],
        "On superpose les deux couplages et on regarde les morceaux.",
      ),
    ],
  ),

  lesson(
    "cp-konig",
    "konig",
    "Transversal et théorème de Kőnig",
    {
      points: [
        "Rappel. Un transversal T touche toutes les arêtes. τ(G) est la taille minimum d'un transversal.",
        "Toujours ν ≤ τ. Les arêtes d'un couplage n'ont aucun bout en commun, il faut un sommet différent pour toucher chacune.",
        "Graphe non biparti. On peut avoir ν < τ. Le triangle a ν = 1 et τ = 2.",
        "Théorème de Kőnig. Dans un graphe biparti, ν = τ.",
        "Certificat. Si on trouve un couplage M et un transversal T de même taille, alors M est maximum et T minimum, dans n'importe quel graphe.",
        "C'est le même principe que le certificat flot max = coupe min.",
      ],
      graphs: [HALL],
      example: {
        prompt: "Prouver que ν(K) = 2.",
        steps: [
          "Couplage {a2, b1}, de taille 2. Donc ν ≥ 2.",
          "Transversal {a, 1}. a touche a1, a2, a3. 1 touche b1, c1. Toutes les arêtes sont touchées. Donc τ ≤ 2.",
          "ν ≤ τ ≤ 2. Donc ν = 2 (et τ = 2).",
        ],
      },
    },
    [
      num(
        "ν(K) ?",
        2,
        "b et c n'ont qu'un voisin, 1. Un seul des deux peut être couplé.",
        show(HALL),
      ),
      ens(
        "Donner un transversal de K de taille 2.",
        ["a, 1"],
        "a touche les 3 arêtes de a, et 1 touche b1 et c1.",
        show(HALL),
      ),
      num(
        "ν(K_{3}) ?",
        1,
        "Deux arêtes du triangle ont toujours un sommet commun.",
        show(TRIANGLE),
      ),
      num(
        "τ(K_{3}) ?",
        2,
        "Un seul sommet laisse l'arête opposée non touchée.",
        show(TRIANGLE),
      ),
      vf(
        "Dans tout graphe, ν = τ.",
        false,
        "Le triangle a ν = 1 et τ = 2. L'égalité est garantie seulement pour les bipartis.",
      ),
      vf(
        "Si un couplage M et un transversal T ont la même taille, M est un couplage maximum.",
        true,
        "|M| ≤ ν ≤ τ ≤ |T| = |M|. Toutes les inégalités sont des égalités.",
      ),
      num(
        "τ(B) ?",
        4,
        "B est biparti et ν(B) = 4. Par Kőnig, τ = 4.",
        show(BIP),
      ),
      qcm(
        "Pourquoi ν(G) ≤ τ(G) dans tout graphe ?",
        [
          "Chaque arête du couplage doit être touchée par un sommet du transversal, et ces sommets sont tous différents",
          "Parce que le graphe est biparti",
          "Parce que τ compte des arêtes",
          "Parce que ν ≥ n/2",
        ],
        0,
        "Les arêtes d'un couplage sont disjointes. Un sommet ne peut en toucher qu'une.",
      ),
    ],
  ),

  lesson(
    "cp-algo",
    "algo",
    "Trouver un couplage maximum dans un biparti",
    {
      points: [
        "On part d'un couplage M (même vide). On oriente les arêtes de M de B vers A, et les autres de A vers B.",
        "On cherche un chemin orienté d'un sommet libre de A vers un sommet libre de B (par exemple avec un BFS).",
        "Un tel chemin est une chaîne augmentante. On échange et on recommence.",
        "S'il n'y en a pas, M est maximum.",
        "On peut aussi voir le problème comme un flot (cours Flots). Source reliée à A, B relié au puits, toutes les capacités à 1.",
      ],
      graphs: [M3],
      example: {
        prompt: "Avec M = {a2, b1, c3}, quels arcs part-on de d ?",
        steps: [
          "d est libre dans A. Ses arêtes hors de M vont de A vers B. Arc d → 3.",
          "3 est couvert par c3, arête de M orientée de B vers A. Arc 3 → c.",
          "Depuis c, arêtes hors de M. c → 2 et c → 4. 4 est libre dans B.",
          "Chemin d → 3 → c → 4. On augmente.",
        ],
      },
    },
    [
      qcm(
        "Dans cet algorithme, comment oriente-t-on une arête du couplage ?",
        ["De B vers A", "De A vers B", "Dans les deux sens", "On la supprime"],
        0,
        "Ainsi, un chemin orienté alterne automatiquement hors de M (A vers B) et dans M (B vers A).",
      ),
      vf(
        "Un chemin orienté d'un sommet libre de A vers un sommet libre de B est une chaîne augmentante.",
        true,
        "Il alterne et ses deux bouts sont libres.",
      ),
      ordre(
        "Remettre dans l'ordre une itération de l'algorithme.",
        [
          "Orienter M de B vers A et les autres arêtes de A vers B",
          "Chercher un chemin d'un sommet libre de A vers un sommet libre de B",
          "S'il existe, remplacer M par M Δ P",
          "Sinon, conclure que M est maximum",
        ],
        "On répète jusqu'à ne plus trouver de chemin.",
      ),
      num(
        "Au plus combien d'augmentations faut-il pour un biparti avec 10 sommets dans A ?",
        10,
        "Chaque augmentation ajoute une arête, et un couplage a au plus |A| arêtes.",
      ),
    ],
  ),

  lesson(
    "cp-hall",
    "hall",
    "Théorème de Hall",
    {
      points: [
        "Pour X ⊆ A, N(X) est l'ensemble des voisins des sommets de X.",
        "Théorème de Hall. Un biparti G = (A ∪ B, E) a un couplage qui couvre tout A si et seulement si |N(X)| ≥ |X| pour tout X ⊆ A.",
        "Le sens « couplage implique condition » est facile. Chaque sommet de X a son partenaire dans N(X), tous différents.",
        "Pour prouver qu'un tel couplage n'existe pas, on exhibe un X avec |N(X)| < |X|. C'est un certificat.",
        "Lemme des mariages. Couplage parfait si et seulement si |A| = |B| et la condition de Hall.",
        "Corollaire. Tout biparti k-régulier (k ≥ 1) a un couplage parfait.",
      ],
      graphs: [HALL],
      example: {
        prompt: "Montrer que K n'a pas de couplage couvrant {a, b, c}.",
        steps: [
          "On prend X = {b, c}.",
          "N(X) = {1}, car b et c n'ont que 1 comme voisin.",
          "|N(X)| = 1 < 2 = |X|. La condition de Hall est violée.",
          "Aucun couplage ne couvre A.",
        ],
      },
    },
    [
      ens(
        "N({b, c}) dans K ?",
        ["1"],
        "b et c sont reliés uniquement à 1.",
        show(HALL),
      ),
      vf(
        "K a un couplage qui couvre a, b et c.",
        false,
        "X = {b, c} viole la condition de Hall.",
        show(HALL),
      ),
      vf(
        "Le graphe B a un couplage parfait.",
        true,
        "{a2, b1, d3, c4}. Hall est donc vérifié pour tout X.",
        show(M4),
      ),
      vf(
        "Un biparti 3-régulier a toujours un couplage parfait.",
        true,
        "C'est le corollaire du théorème de Hall pour les bipartis k-réguliers.",
      ),
      qcm(
        "Pourquoi un biparti k-régulier a-t-il |A| = |B| ?",
        [
          "Le nombre d'arêtes vaut k|A| (compté depuis A) et k|B| (compté depuis B)",
          "Parce qu'il est connexe",
          "Parce qu'il a un cycle hamiltonien",
          "Ce n'est pas toujours vrai",
        ],
        0,
        "Chaque arête a un bout dans A et un dans B. k|A| = m = k|B|, donc |A| = |B|.",
      ),
      ordre(
        "Pour montrer qu'aucun couplage ne couvre A, remettre dans l'ordre.",
        [
          "Choisir un ensemble X ⊆ A",
          "Calculer N(X)",
          "Constater |N(X)| < |X|",
          "Conclure par le théorème de Hall",
        ],
        "Il suffit d'un seul X qui viole la condition.",
      ),
    ],
  ),

  lesson(
    "cp-exam",
    "exam",
    "Exercice type. Répartir des chambres",
    {
      points: [
        "Énoncé. 8 personnes partent en séminaire dans 4 chambres de deux. Dans une chambre, deux personnes de même sexe qui ne se connaissent pas.",
        "Femmes A, B, C, D. A connaît seulement D, B connaît seulement C. Hommes E, F, G, H. E et F se connaissent, F et G se connaissent, personne d'autre.",
        "Modélisation. Un sommet par personne. Une arête entre deux personnes de même sexe qui ne se connaissent pas (elles peuvent partager une chambre).",
        "Problème. Chercher un couplage parfait (chaque personne dans exactement une chambre).",
      ],
      graphs: [ROOMS],
    },
    [
      qcm(
        "Que représente une arête ?",
        [
          "Deux personnes qui peuvent dormir dans la même chambre",
          "Deux personnes qui se connaissent",
          "Une chambre",
          "Deux personnes de sexe différent",
        ],
        0,
        "Même sexe et ne se connaissent pas. Ce sont les duos autorisés.",
      ),
      qcm(
        "Quel problème de graphe résout-on ?",
        ["Couplage parfait", "Coloration", "Arbre couvrant", "Cycle eulérien"],
        0,
        "Chaque personne dans une chambre de deux, une seule fois. Des paires disjointes qui couvrent tout le monde.",
      ),
      aretes(
        "Quelles chambres pour les hommes ? Écrire par exemple « EF, GH ».",
        "EG, FH",
        "F ne connaît pas H seulement (il connaît E et G). Donc F va avec H. Il reste E et G, qui ne se connaissent pas.",
        show(ROOMS),
      ),
      num(
        "Combien de répartitions différentes pour les femmes ?",
        2,
        "{AB, CD} et {AC, BD}. AD et BC sont interdites.",
        show(ROOMS),
      ),
      vf(
        "Le graphe de modélisation est biparti.",
        false,
        "E, G, H forment un triangle (EG, GH, EH sont des arêtes). Un triangle est un cycle impair.",
        show(ROOMS),
      ),
      vf(
        "Si F connaissait aussi H, aucune répartition ne serait possible.",
        true,
        "F n'aurait plus aucun voisin. Il ne pourrait être dans aucune chambre (Hall avec X = {F}, N(X) vide).",
      ),
    ],
  ),
];
