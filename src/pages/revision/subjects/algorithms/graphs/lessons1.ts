import type { Lesson } from "../../../practice/types";
import { lesson, mot, num, ordre, qcm, vf } from "../../maths/build";
import { aretes, ens, fig, show } from "../draw";

/** Modelling, vocabulary, degrees, special graphs, subgraphs, representations. */

/** A small graph with an isolated vertex, used in several questions. */
export const SMALL = fig(
  { a: [0, 0], b: [2, 0], c: [1, 1.5], d: [3, 1.5], e: [4.2, 0] },
  "a-b, a-c, b-c, b-d",
  { name: "Graphe G" },
);

/** A house: a square with a roof. */
export const HOUSE = fig(
  { a: [1, 0], b: [0, 1], c: [2, 1], d: [0, 2.5], e: [2, 2.5] },
  "a-b, a-c, b-c, b-d, c-e, d-e",
  { name: "Graphe H" },
);

const K4 = fig(
  { a: [0, 0], b: [2, 0], c: [2, 2], d: [0, 2] },
  "a-b, a-c, a-d, b-c, b-d, c-d",
  { name: "K_{4}" },
);

const P4 = fig(
  { a: [0, 0], b: [1.5, 0], c: [3, 0], d: [4.5, 0] },
  "a-b, b-c, c-d",
  { name: "P_{4}" },
);

const C5 = fig(
  { a: [1.5, 0], b: [3, 1.1], c: [2.4, 2.8], d: [0.6, 2.8], e: [0, 1.1] },
  "a-b, b-c, c-d, d-e, e-a",
  { name: "C_{5}" },
);

const K23 = fig(
  { a: [0.75, 0], b: [2.25, 0], x: [0, 2], y: [1.5, 2], z: [3, 2] },
  "a-x, a-y, a-z, b-x, b-y, b-z",
  { name: "K_{2,3}" },
);

const DIRECTED = fig(
  { a: [0, 0], b: [2, 0], c: [2, 2], d: [0, 2] },
  "a>b, b>c, c>a, c>d, d>a",
  { name: "Graphe orienté" },
);

const WEIGHTED = fig(
  { A: [0, 0], B: [2.5, 0], C: [0, 2], D: [2.5, 2] },
  "A-B 7, A-C 4, B-D 3, C-D 5, A-D 9",
  { name: "Distances entre villes (km)" },
);

/** A path with three vertices drawn in two ways, for isomorphism. */
const SQUARE = fig(
  { 1: [0, 0], 2: [2, 0], 3: [2, 2], 4: [0, 2] },
  "1-2, 2-3, 3-4, 4-1",
  { name: "G_{1}" },
);
const CROSSED = fig(
  { p: [0, 0], q: [2, 0], r: [0, 2], s: [2, 2] },
  "p-s, s-q, q-r, r-p",
  { name: "G_{2}" },
);
const PAW = fig(
  { 1: [0, 0], 2: [2, 0], 3: [1, 1.5], 4: [1, 3] },
  "1-2, 2-3, 1-3, 3-4",
  { name: "G_{3}" },
);

export const LESSONS_BASICS: Lesson[] = [
  lesson(
    "gr-model",
    "model",
    "Modéliser une situation par un graphe",
    {
      points: [
        "Un graphe sert à décrire des objets et des liens entre ces objets. Les objets sont les sommets, les liens sont les arêtes.",
        "Pour modéliser, on dit toujours trois choses. Ce que sont les sommets, ce que sont les arêtes (et leur poids s'il y en a), et la question posée sur le graphe.",
        "Si le lien a un sens (une rue à sens unique, « A doit être fait avant B »), on utilise un graphe orienté. Ses liens s'appellent des arcs.",
        "Si les liens ont une valeur (une distance, un coût, une capacité), on parle de graphe pondéré.",
        "À l'examen, la question de modélisation rapporte des points à elle seule. Écrire une phrase pour les sommets, une pour les arêtes, une pour le problème.",
      ],
      graphs: [WEIGHTED],
      example: {
        prompt:
          "Un GPS doit trouver le trajet le plus court entre deux carrefours. Modéliser.",
        steps: [
          "Sommets. Les carrefours.",
          "Arcs. Les rues, orientées dans le sens où l'on peut rouler. Une rue à double sens donne deux arcs.",
          "Poids. La longueur de chaque rue.",
          "Question. Trouver un plus court chemin entre le carrefour de départ et celui d'arrivée.",
        ],
      },
    },
    [
      qcm(
        "On veut savoir quels étudiants peuvent passer leurs examens le même jour. Deux étudiants sont reliés s'ils ont un examen en commun. Que sont les sommets ?",
        ["Les étudiants", "Les examens", "Les jours", "Les salles"],
        0,
        "On relie deux étudiants, donc les étudiants sont les objets du graphe, c'est-à-dire les sommets.",
      ),
      qcm(
        "Un réseau de rues contient des sens uniques. Quel type de graphe choisir ?",
        [
          "Un graphe orienté",
          "Un graphe non orienté",
          "Un graphe sans arête",
          "Un graphe complet",
        ],
        0,
        "Un sens unique se parcourt dans un seul sens. Il faut donc des arcs, qui ont un début et une fin.",
      ),
      vf(
        "Dans un réseau social où « A suit B » n'implique pas « B suit A », un graphe non orienté suffit.",
        false,
        "La relation n'est pas symétrique. A peut suivre B sans que B suive A. Il faut un arc A → B, donc un graphe orienté.",
      ),
      qcm(
        "On relie des villes par des routes et on note sur chaque route son prix de construction. Comment appelle-t-on ce graphe ?",
        [
          "Un graphe pondéré",
          "Un graphe orienté",
          "Un multigraphe",
          "Un graphe biparti",
        ],
        0,
        "Une valeur sur chaque arête (ici un prix) fait du graphe un graphe pondéré.",
      ),
      num(
        "Dans le graphe des distances ci-dessous, combien vaut le trajet A, C, D, B ?",
        12,
        "On additionne les poids des arêtes empruntées.",
        {
          ...show(WEIGHTED),
          steps: [
            "Arête A-C, poids 4.",
            "Arête C-D, poids 5.",
            "Arête D-B, poids 3.",
            "4 + 5 + 3 = 12 km.",
          ],
        },
      ),
      num(
        "Dans le même graphe, quel est le plus court trajet de A à D ?",
        9,
        "On compare tous les trajets simples de A à D.",
        {
          ...show(WEIGHTED),
          steps: [
            "Direct A-D, 9 km.",
            "A, C, D, 4 + 5 = 9 km.",
            "A, B, D, 7 + 3 = 10 km.",
            "Le minimum vaut 9 km (deux trajets sont à égalité).",
          ],
        },
      ),
      ordre(
        "Remettre dans l'ordre la rédaction d'une modélisation.",
        [
          "Dire ce que représentent les sommets",
          "Dire ce que représentent les arêtes (ou arcs) et leurs poids",
          "Dire quel problème de graphe on résout",
          "Revenir à la situation réelle pour conclure",
        ],
        "On décrit d'abord le graphe, puis la question posée sur ce graphe. On termine en traduisant la réponse dans les mots de l'énoncé.",
      ),
    ],
  ),

  lesson(
    "gr-vocab",
    "vocab",
    "Sommets, arêtes, voisins",
    {
      points: [
        "Un graphe G = (V, E) est un ensemble V de sommets et un ensemble E d'arêtes. Une arête relie deux sommets différents, on l'écrit uv ou {u, v}.",
        "On note n = |V| le nombre de sommets (l'ordre du graphe) et m = |E| le nombre d'arêtes.",
        "u et v sont voisins (ou adjacents) si uv est une arête. L'arête uv est incidente à u et à v, ce sont ses extrémités.",
        "Le voisinage N(u) est l'ensemble des voisins de u.",
        "Le degré d(u) est le nombre d'arêtes incidentes à u. Dans un graphe simple, d(u) = |N(u)|.",
        "Un sommet de degré 0 est isolé.",
        "Sauf mention contraire, un graphe est simple, sans boucle et non orienté.",
      ],
      graphs: [SMALL],
      example: {
        prompt: "Dans le graphe G, donner n, m, N(b) et d(b).",
        steps: [
          "Sommets a, b, c, d, e. Donc n = 5.",
          "Arêtes ab, ac, bc, bd. Donc m = 4.",
          "Les arêtes qui touchent b sont ab, bc, bd. Donc N(b) = {a, c, d}.",
          "d(b) = |N(b)| = 3.",
        ],
      },
    },
    [
      num(
        "Combien le graphe G a-t-il de sommets ?",
        5,
        "a, b, c, d, e. Le sommet e compte même s'il n'a pas d'arête.",
        show(SMALL),
      ),
      num(
        "Combien le graphe G a-t-il d'arêtes ?",
        4,
        "ab, ac, bc, bd. Quatre traits.",
        show(SMALL),
      ),
      ens(
        "Donner N(a), les voisins de a.",
        ["b, c"],
        "a est relié à b et à c, et à rien d'autre.",
        show(SMALL),
      ),
      num(
        "Degré de d ?",
        1,
        "Une seule arête touche d, l'arête bd.",
        show(SMALL),
      ),
      mot(
        "Quel sommet de G est isolé ?",
        ["e"],
        "e n'a aucun voisin. Son degré vaut 0.",
        show(SMALL),
      ),
      vf(
        "Dans G, les sommets c et d sont adjacents.",
        false,
        "Il n'y a pas d'arête cd. c et d ont un voisin commun (b) mais ne sont pas voisins.",
        show(SMALL),
      ),
      qcm(
        "Que veut dire « l'arête e est incidente au sommet v » ?",
        [
          "v est une extrémité de e",
          "e ne touche pas v",
          "v est isolé",
          "e relie v à lui-même",
        ],
        0,
        "Incidente veut dire « qui touche ». v est l'un des deux bouts de e.",
      ),
      num(
        "Dans la maison H, quel est le degré de b ?",
        3,
        "b est relié à a, c et d.",
        show(HOUSE),
      ),
    ],
  ),

  lesson(
    "gr-variants",
    "vocab",
    "Orienté, pondéré, multigraphe",
    {
      points: [
        "Graphe orienté. Les liens sont des couples ordonnés appelés arcs. L'arc (u, v), noté u → v, part de u et arrive en v. u → v et v → u sont deux arcs différents.",
        "Degré sortant d^{+}(v), le nombre d'arcs qui partent de v. Degré entrant d^{−}(v), le nombre d'arcs qui arrivent en v.",
        "Une source n'a aucun arc entrant (d^{−} = 0). Un puits n'a aucun arc sortant (d^{+} = 0).",
        "Boucle. Une arête d'un sommet vers lui-même. Multigraphe. Plusieurs arêtes peuvent relier les deux mêmes sommets.",
        "Graphe pondéré. Chaque arête (ou arc) porte un nombre, son poids.",
      ],
      graphs: [DIRECTED],
      example: {
        prompt: "Dans le graphe orienté, donner d^{+}(c) et d^{−}(c).",
        steps: [
          "Arcs qui partent de c. c → a et c → d. Donc d^{+}(c) = 2.",
          "Arcs qui arrivent en c. b → c. Donc d^{−}(c) = 1.",
        ],
      },
    },
    [
      num(
        "Degré sortant de a ?",
        1,
        "Un seul arc part de a, a → b.",
        show(DIRECTED),
      ),
      num(
        "Degré entrant de a ?",
        2,
        "Deux arcs arrivent en a, c → a et d → a.",
        show(DIRECTED),
      ),
      vf(
        "Dans ce graphe orienté, il y a un arc b → a.",
        false,
        "Il y a a → b, mais pas b → a. Dans un graphe orienté, le sens compte.",
        show(DIRECTED),
      ),
      num(
        "Somme des degrés sortants de tous les sommets ?",
        5,
        "Chaque arc part d'exactement un sommet, donc la somme des d^{+} vaut le nombre d'arcs.",
        {
          ...show(DIRECTED),
          steps: [
            "d^{+}(a) = 1, d^{+}(b) = 1, d^{+}(c) = 2, d^{+}(d) = 1.",
            "1 + 1 + 2 + 1 = 5.",
            "C'est bien le nombre d'arcs.",
          ],
        },
      ),
      qcm(
        "Un sommet qui n'a aucun arc entrant s'appelle…",
        ["une source", "un puits", "une feuille", "un sommet isolé"],
        0,
        "Source, rien n'arrive, tout part. Puits, rien ne part.",
      ),
      vf(
        "Dans un graphe simple, deux arêtes différentes peuvent relier les deux mêmes sommets.",
        false,
        "C'est justement ce qu'interdit le mot « simple ». Plusieurs arêtes entre les mêmes sommets, c'est un multigraphe.",
      ),
    ],
  ),

  lesson(
    "gr-degree",
    "degrees",
    "Calculer des degrés",
    {
      points: [
        "Pour trouver d(v), on compte les traits qui touchent v.",
        "Δ(G) est le degré maximum du graphe, δ(G) le degré minimum.",
        "Le degré moyen vaut (somme des degrés) / n.",
        "Un graphe où tous les sommets ont le même degré k est dit k-régulier.",
      ],
      graphs: [HOUSE],
      example: {
        prompt: "Donner tous les degrés de la maison H, puis Δ(H).",
        steps: [
          "a touche b et c, d(a) = 2.",
          "b touche a, c, d, d(b) = 3.",
          "c touche a, b, e, d(c) = 3.",
          "d touche b, e, d(d) = 2. e touche c, d, d(e) = 2.",
          "Le plus grand est 3, donc Δ(H) = 3.",
        ],
      },
    },
    [
      num("Degré de c dans H ?", 3, "c est relié à a, b et e.", show(HOUSE)),
      num(
        "Somme de tous les degrés de H ?",
        12,
        "2 + 3 + 3 + 2 + 2 = 12.",
        show(HOUSE),
      ),
      num(
        "Nombre d'arêtes de H ?",
        6,
        "ab, ac, bc, bd, ce, de. On remarque que 12 = 2 × 6.",
        show(HOUSE),
      ),
      num(
        "δ(H), le degré minimum ?",
        2,
        "Les plus petits degrés sont ceux de a, d et e, qui valent 2.",
        show(HOUSE),
      ),
      num(
        "Degré moyen de H ?",
        2.4,
        "Somme des degrés divisée par le nombre de sommets.",
        {
          ...show(HOUSE),
          steps: ["Somme 12, n = 5.", "12 / 5 = 2,4."],
          shown: "12/5 = 2,4",
        },
      ),
      vf(
        "H est 2-régulier.",
        false,
        "b et c ont degré 3. Pour être 2-régulier, tous les degrés doivent valoir 2.",
        show(HOUSE),
      ),
      num(
        "Δ(K_{4}) ?",
        3,
        "Dans K_{4} chaque sommet est relié aux 3 autres.",
        show(K4),
      ),
    ],
  ),

  lesson(
    "gr-handshake",
    "degrees",
    "Le lemme des poignées de main",
    {
      points: [
        "Théorème. Dans tout graphe, la somme des degrés vaut deux fois le nombre d'arêtes. Σ d(v) = 2m.",
        "Pourquoi. Chaque arête uv est comptée deux fois, une fois dans d(u) et une fois dans d(v).",
        "Conséquence. Le nombre de sommets de degré impair est toujours pair.",
        "Preuve de la conséquence. Σ d(v) = 2m est pair. Les degrés pairs donnent une somme paire. Il reste la somme des degrés impairs, qui doit donc être paire. Une somme de nombres impairs est paire seulement s'il y en a un nombre pair.",
        "Orienté. Σ d^{+}(v) = Σ d^{−}(v) = m, car chaque arc a un seul début et une seule fin.",
        "Usage typique. Montrer qu'un graphe ne peut pas exister (somme des degrés impaire), ou trouver m à partir des degrés.",
      ],
      example: {
        prompt:
          "Existe-t-il un graphe à 5 sommets dont tous les degrés valent 3 ?",
        steps: [
          "Si oui, la somme des degrés vaudrait 5 × 3 = 15.",
          "Or la somme des degrés vaut 2m, un nombre pair.",
          "15 est impair. Contradiction.",
          "Donc un tel graphe n'existe pas.",
        ],
      },
    },
    [
      num(
        "Un graphe a pour degrés 3, 3, 2, 2, 1, 1. Combien a-t-il d'arêtes ?",
        6,
        "m = (somme des degrés) / 2.",
        { steps: ["3 + 3 + 2 + 2 + 1 + 1 = 12.", "m = 12 / 2 = 6."] },
      ),
      vf(
        "Il existe un graphe dont les degrés sont 3, 2, 2, 2.",
        false,
        "La somme 3 + 2 + 2 + 2 = 9 est impaire. Or elle doit valoir 2m.",
        {
          steps: ["Somme 9.", "2m est pair, 9 est impair.", "Donc impossible."],
        },
      ),
      num(
        "Un graphe 4-régulier a 10 sommets. Combien a-t-il d'arêtes ?",
        20,
        "Somme des degrés 10 × 4 = 40, donc m = 40 / 2 = 20.",
        {
          steps: [
            "Chaque sommet a degré 4.",
            "Somme 10 × 4 = 40.",
            "m = 40 / 2 = 20.",
          ],
        },
      ),
      vf(
        "Un graphe peut avoir exactement 3 sommets de degré impair.",
        false,
        "Le nombre de sommets de degré impair est toujours pair. 3 est impair.",
      ),
      qcm(
        "Pourquoi Σ d(v) = 2m ?",
        [
          "Chaque arête est comptée une fois dans le degré de chacune de ses deux extrémités",
          "Chaque sommet a deux voisins",
          "Un graphe a toujours deux fois plus d'arêtes que de sommets",
          "Parce que la matrice d'adjacence est carrée",
        ],
        0,
        "Une arête uv ajoute 1 à d(u) et 1 à d(v). Elle apporte donc 2 à la somme.",
      ),
      num(
        "Un graphe a 7 arêtes et 4 sommets de degré 3. Les autres sommets ont degré 1. Combien y a-t-il de sommets de degré 1 ?",
        2,
        "On écrit Σ d(v) = 2m.",
        {
          steps: [
            "2m = 2 × 7 = 14.",
            "Les 4 sommets de degré 3 donnent 12.",
            "Il reste 14 − 12 = 2, réparti en sommets de degré 1.",
            "Donc 2 sommets de degré 1.",
          ],
        },
      ),
      num(
        "Un graphe orienté a 9 arcs. Que vaut la somme des degrés entrants ?",
        9,
        "Chaque arc arrive dans exactement un sommet. Σ d^{−}(v) = m = 9.",
      ),
      ordre(
        "Remettre dans l'ordre la preuve « le nombre de sommets de degré impair est pair ».",
        [
          "On sait que Σ d(v) = 2m, qui est pair",
          "On coupe la somme en deux, les sommets de degré pair et ceux de degré impair",
          "La somme des degrés pairs est paire",
          "Donc la somme des degrés impairs est paire",
          "Une somme de nombres impairs est paire seulement s'ils sont en nombre pair",
        ],
        "On part du théorème, on sépare les deux sortes de sommets, puis on conclut sur la parité.",
      ),
    ],
  ),

  lesson(
    "gr-special",
    "special",
    "Graphes complets, chemins, cycles, bipartis complets",
    {
      points: [
        "Le graphe complet K_{n} (ou clique) a n sommets tous reliés deux à deux. Il a n(n − 1)/2 arêtes et il est (n − 1)-régulier.",
        "Le chemin P_{n} a n sommets 0, 1, …, n − 1, et i est relié à i + 1. Il a n − 1 arêtes.",
        "Le cycle C_{n} (n ≥ 3) est P_{n} plus l'arête qui relie le dernier sommet au premier. Il a n arêtes et il est 2-régulier.",
        "Le biparti complet K_{a,b}. Deux groupes A (a sommets) et B (b sommets). Chaque sommet de A est relié à chaque sommet de B, et il n'y a aucune arête à l'intérieur d'un groupe. Il a a × b arêtes.",
        "Un stable est un graphe sans aucune arête.",
      ],
      graphs: [K4, P4, C5, K23],
      example: {
        prompt: "Combien d'arêtes a K_{6} ?",
        steps: [
          "Chacun des 6 sommets est relié aux 5 autres. Somme des degrés 6 × 5 = 30.",
          "Chaque arête est comptée deux fois, donc m = 30 / 2 = 15.",
          "On retrouve la formule n(n − 1)/2 = 6 × 5 / 2 = 15.",
        ],
      },
    },
    [
      num("Combien d'arêtes a K_{5} ?", 10, "5 × 4 / 2 = 10.", {
        steps: ["n = 5.", "n(n − 1)/2 = 5 × 4 / 2.", "= 20 / 2 = 10."],
      }),
      num(
        "Combien d'arêtes a le chemin P_{7} ?",
        6,
        "Un chemin à n sommets a n − 1 arêtes. 7 − 1 = 6.",
      ),
      num(
        "Combien d'arêtes a le cycle C_{8} ?",
        8,
        "Un cycle a autant d'arêtes que de sommets.",
      ),
      num(
        "Combien d'arêtes a K_{3,4} ?",
        12,
        "Chacun des 3 sommets de A est relié aux 4 sommets de B. 3 × 4 = 12.",
      ),
      num(
        "Degré d'un sommet de K_{10} ?",
        9,
        "Dans K_{n}, chaque sommet est relié aux n − 1 autres.",
      ),
      vf(
        "Le cycle C_{n} est 2-régulier.",
        true,
        "Chaque sommet d'un cycle a exactement deux voisins, celui d'avant et celui d'après.",
      ),
      qcm(
        "Quel graphe est dessiné ?",
        ["C_{5}", "P_{5}", "K_{5}", "K_{2,3}"],
        0,
        "5 sommets, chacun a deux voisins, et on revient au départ. C'est un cycle à 5 sommets.",
        show(C5),
      ),
      vf(
        "K_{3} et C_{3} sont le même graphe (le triangle).",
        true,
        "3 sommets tous reliés deux à deux. C'est à la fois le complet à 3 sommets et le cycle à 3 sommets.",
      ),
      num(
        "Dans K_{2,3}, quel est le degré d'un sommet du groupe de taille 2 ?",
        3,
        "Il est relié à tous les sommets de l'autre groupe, qui en a 3.",
        show(K23),
      ),
    ],
  ),

  lesson(
    "gr-sub",
    "sub",
    "Sous-graphes et sous-graphes induits",
    {
      points: [
        "H est un sous-graphe de G si on l'obtient en enlevant des sommets et des arêtes de G (ou rien).",
        "Sous-graphe couvrant. On garde tous les sommets, on enlève seulement des arêtes.",
        "Sous-graphe induit par un ensemble W de sommets, noté G[W]. On garde les sommets de W et toutes les arêtes de G entre eux. Interdit d'enlever d'autres arêtes.",
        "Enlever un sommet enlève aussi toutes les arêtes qui le touchent. On note G − v ou G \\ {v}.",
        "Astuce. « Induit » veut dire qu'on choisit seulement les sommets, les arêtes suivent automatiquement.",
      ],
      graphs: [HOUSE],
      example: {
        prompt: "Dans la maison H, donner les arêtes de H[{a, b, c, d}].",
        steps: [
          "On garde a, b, c, d. On enlève e et ses arêtes ce et de.",
          "On garde toutes les arêtes entre a, b, c, d. Ce sont ab, ac, bc, bd.",
          "H[{a, b, c, d}] a donc 4 arêtes.",
        ],
      },
    },
    [
      num(
        "Combien d'arêtes a H[{b, c, d, e}] ?",
        4,
        "On garde bc, bd, ce, de. Les arêtes ab et ac disparaissent avec a.",
        show(HOUSE),
      ),
      num(
        "Combien d'arêtes a H − b (on enlève b) ?",
        3,
        "On enlève ab, bc et bd. Il reste ac, ce, de.",
        show(HOUSE),
      ),
      vf(
        "Le graphe formé des sommets a, b, c, d et des arêtes ab, bd est un sous-graphe de H.",
        true,
        "Ses sommets et ses arêtes existent tous dans H. C'est un sous-graphe (pas induit, car il manque ac et bc).",
        show(HOUSE),
      ),
      vf(
        "Le graphe formé des sommets a, b, c et des arêtes ab, ac est le sous-graphe induit H[{a, b, c}].",
        false,
        "Dans H, b et c sont reliés. Le sous-graphe induit doit garder bc. H[{a, b, c}] est un triangle.",
        show(HOUSE),
      ),
      qcm(
        "Un sous-graphe couvrant de H…",
        [
          "a les 5 sommets de H et une partie de ses arêtes",
          "a moins de 5 sommets",
          "a toutes les arêtes de H mais pas tous les sommets",
          "a plus d'arêtes que H",
        ],
        0,
        "Couvrant veut dire qu'on garde tous les sommets.",
      ),
      num(
        "Combien H a-t-il de sous-graphes couvrants ? (on peut garder ou enlever chacune des 6 arêtes)",
        64,
        "Chaque arête a deux choix, gardée ou non.",
        {
          ...show(HOUSE),
          steps: ["6 arêtes, 2 choix chacune.", "2^{6} = 64."],
        },
      ),
      ens(
        "Quel ensemble de 3 sommets de H induit un triangle ? (donner les 3 sommets)",
        ["a, b, c"],
        "a, b, c sont reliés deux à deux (ab, ac, bc). C'est le toit de la maison.",
        show(HOUSE),
      ),
    ],
  ),

  lesson(
    "gr-iso",
    "sub",
    "Isomorphisme et complémentaire",
    {
      points: [
        "Deux graphes sont isomorphes s'ils sont le même graphe dessiné ou nommé autrement.",
        "Définition. Il existe une bijection f des sommets de G vers ceux de H telle que xy est une arête de G si et seulement si f(x)f(y) est une arête de H.",
        "Pour montrer que deux graphes ne sont pas isomorphes, on trouve une différence. Nombre de sommets, nombre d'arêtes, liste des degrés, présence d'un triangle…",
        "Attention. Avoir les mêmes degrés ne suffit pas à être isomorphe.",
        "Le complémentaire de G, noté G barre. Mêmes sommets, et uv est une arête du complémentaire si et seulement si uv n'est pas une arête de G.",
        "Si G a n sommets et m arêtes, son complémentaire a n(n − 1)/2 − m arêtes.",
      ],
      graphs: [SQUARE, CROSSED],
      example: {
        prompt: "G_{1} et G_{2} sont-ils isomorphes ?",
        steps: [
          "G_{1} est le cycle 1, 2, 3, 4. G_{2} suit p, s, q, r puis revient en p.",
          "On essaie f(1) = p, f(2) = s, f(3) = q, f(4) = r.",
          "Arêtes de G_{1}. 12 donne ps, 23 donne sq, 34 donne qr, 41 donne rp. Ce sont exactement les arêtes de G_{2}.",
          "Donc G_{1} et G_{2} sont isomorphes. Ce sont deux dessins de C_{4}.",
        ],
      },
    },
    [
      vf(
        "Deux graphes isomorphes ont le même nombre d'arêtes.",
        true,
        "La bijection envoie chaque arête sur une arête, et inversement. Les nombres d'arêtes sont égaux.",
      ),
      vf(
        "G_{1} (le carré) et G_{3} sont isomorphes.",
        false,
        "Les deux ont 4 sommets et 4 arêtes, mais G_{3} contient un triangle (1, 2, 3) et un sommet de degré 1. G_{1} n'a ni l'un ni l'autre.",
        show(SQUARE, PAW),
      ),
      num(
        "Le complémentaire de P_{4} a combien d'arêtes ?",
        3,
        "K_{4} a 6 arêtes, P_{4} en a 3. 6 − 3 = 3.",
        {
          steps: [
            "n = 4, donc au plus 4 × 3 / 2 = 6 arêtes.",
            "P_{4} en a 3.",
            "Le complémentaire en a 6 − 3 = 3.",
          ],
        },
      ),
      qcm(
        "Le complémentaire de K_{n} est…",
        [
          "un stable à n sommets",
          "K_{n} lui-même",
          "le cycle C_{n}",
          "le chemin P_{n}",
        ],
        0,
        "K_{n} a toutes les arêtes. Son complémentaire n'en a aucune.",
      ),
      aretes(
        "Donner les arêtes du complémentaire de P_{4} (sommets a, b, c, d). Écrire par exemple « ac, bd ».",
        "ac, ad, bd",
        "Les 6 paires possibles sont ab, ac, ad, bc, bd, cd. On enlève celles de P_{4}, qui sont ab, bc, cd.",
        show(P4),
      ),
      vf(
        "Le complémentaire de P_{4} est isomorphe à P_{4}.",
        true,
        "Le complémentaire a les arêtes ac, ad, bd. En lisant c, a, d, b, on obtient le chemin c-a-d-b. C'est un P_{4}. On dit que P_{4} est auto-complémentaire.",
        {
          ...show(P4),
          steps: [
            "Arêtes du complémentaire. ac, ad, bd.",
            "On cherche un chemin qui les utilise toutes. c-a, a-d, d-b.",
            "C'est bien un chemin à 4 sommets, donc isomorphe à P_{4}.",
          ],
        },
      ),
      num(
        "Un graphe à 8 sommets a 10 arêtes. Combien en a son complémentaire ?",
        18,
        "n(n − 1)/2 − m = 28 − 10 = 18.",
        {
          steps: [
            "Le nombre maximal d'arêtes est 8 × 7 / 2 = 28.",
            "28 − 10 = 18.",
          ],
        },
      ),
    ],
  ),

  lesson(
    "gr-rep",
    "rep",
    "Matrice d'adjacence et listes d'adjacence",
    {
      points: [
        "Matrice d'adjacence M (n × n). M_{ij} = 1 si ij est une arête, 0 sinon.",
        "Non orienté, M est symétrique (M_{ij} = M_{ji}) avec des 0 sur la diagonale.",
        "La somme de la ligne i vaut d(i). La somme de toute la matrice vaut 2m.",
        "Listes d'adjacence. Pour chaque sommet, la liste de ses voisins. La liste de i a d(i) éléments.",
        "Matrice d'incidence (n × m). M_{ie} = 1 si le sommet i est une extrémité de l'arête e. Chaque colonne contient exactement deux 1.",
        "Coûts. Matrice, place O(n^{2}) et test « i et j voisins ? » en O(1). Listes, place O(n + m) et parcours des voisins de i en O(d(i)).",
      ],
      example: {
        prompt:
          "Écrire les listes d'adjacence de la maison H (arêtes ab, ac, bc, bd, ce, de).",
        steps: [
          "a : b, c.",
          "b : a, c, d.",
          "c : a, b, e.",
          "d : b, e.",
          "e : c, d.",
          "Chaque arête apparaît deux fois, une fois dans la liste de chaque extrémité.",
        ],
      },
    },
    [
      num(
        "Dans la matrice d'adjacence ci-dessous, quel est le degré du sommet 2 ?",
        3,
        "On additionne la ligne 2. 1 + 1 + 0 + 1 = 3.",
        {
          context: {
            tables: [
              {
                name: "Matrice d'adjacence",
                columns: ["", "0", "1", "2", "3"],
                rows: [
                  ["0", 0, 1, 1, 0],
                  ["1", 1, 0, 1, 0],
                  ["2", 1, 1, 0, 1],
                  ["3", 0, 0, 1, 0],
                ],
              },
            ],
          },
        },
      ),
      num(
        "Même matrice. Combien d'arêtes ?",
        4,
        "Somme totale 8 = 2m, donc m = 4.",
        {
          context: {
            tables: [
              {
                name: "Matrice d'adjacence",
                columns: ["", "0", "1", "2", "3"],
                rows: [
                  ["0", 0, 1, 1, 0],
                  ["1", 1, 0, 1, 0],
                  ["2", 1, 1, 0, 1],
                  ["3", 0, 0, 1, 0],
                ],
              },
            ],
          },
          steps: [
            "Sommes des lignes 2, 2, 3, 1.",
            "Total 8.",
            "8 = 2m donc m = 4.",
          ],
        },
      ),
      vf(
        "La matrice d'adjacence d'un graphe non orienté est toujours symétrique.",
        true,
        "ij est une arête si et seulement si ji en est une. Donc M_{ij} = M_{ji}.",
      ),
      vf(
        "La matrice d'adjacence d'un graphe orienté est toujours symétrique.",
        false,
        "Un arc i → j sans arc j → i donne M_{ij} = 1 et M_{ji} = 0.",
      ),
      qcm(
        "Que vaut la somme d'une colonne de la matrice d'incidence ?",
        ["2", "le degré du sommet", "m", "n"],
        0,
        "Une colonne correspond à une arête, et une arête a exactement deux extrémités.",
      ),
      num(
        "Avec des listes d'adjacence, combien d'éléments au total pour un graphe à 6 sommets et 9 arêtes ?",
        18,
        "Chaque arête est écrite deux fois, une dans chaque liste. 2 × 9 = 18.",
      ),
      qcm(
        "Pour savoir vite si i et j sont voisins, quelle représentation choisir ?",
        [
          "La matrice d'adjacence",
          "Les listes d'adjacence",
          "La matrice d'incidence",
          "Aucune différence",
        ],
        0,
        "Avec la matrice, on lit la case M_{ij}, en O(1). Avec les listes, il faut parcourir la liste de i.",
      ),
      mot(
        "Quelle est la place mémoire (en O) des listes d'adjacence ?",
        ["O(n + m)", "n + m", "O(m + n)", "m + n"],
        "Un tableau de n listes, plus 2m éléments en tout.",
        { placeholder: "Ex. O(n^2)" },
      ),
    ],
  ),
];
