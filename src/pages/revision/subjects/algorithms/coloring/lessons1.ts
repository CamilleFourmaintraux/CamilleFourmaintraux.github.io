import type { Lesson } from "../../../practice/types";
import { lesson, num, ordre, qcm, vf } from "../../maths/build";
import { ens, fig, show, withFig } from "../draw";

/** Cliques, stable sets, vertex covers, bipartite graphs, colourings. */

export const HOUSE = fig(
  { a: [1, 0], b: [0, 1], c: [2, 1], d: [0, 2.5], e: [2, 2.5] },
  "a-b, a-c, b-c, b-d, c-e, d-e",
  { name: "Graphe H" },
);

export const C5 = fig(
  { a: [1.5, 0], b: [3, 1.1], c: [2.4, 2.8], d: [0.6, 2.8], e: [0, 1.1] },
  "a-b, b-c, c-d, d-e, e-a",
  { name: "C_{5}" },
);

const G6 = fig(
  {
    1: [0, 0],
    2: [1.6, 0],
    3: [3.2, 0],
    4: [0, 1.8],
    5: [1.6, 1.8],
    6: [3.2, 1.8],
  },
  "1-2, 2-3, 1-4, 2-5, 3-6, 4-5, 5-6, 2-4",
  { name: "Graphe G" },
);

/** An even cycle with a pendant path: bipartite. */
const BIP = fig(
  {
    a: [0, 0],
    b: [1.6, 0],
    c: [3.2, 0],
    d: [0, 1.8],
    e: [1.6, 1.8],
    f: [3.2, 1.8],
    g: [4.8, 0.9],
  },
  "a-b, b-c, a-d, b-e, c-f, d-e, e-f, f-g",
  { name: "Graphe B" },
);

const K33 = fig(
  { a: [0, 0], b: [1.5, 0], c: [3, 0], x: [0, 2], y: [1.5, 2], z: [3, 2] },
  "a-x, a-y, a-z, b-x, b-y, b-z, c-x, c-y, c-z",
  { name: "K_{3,3}" },
);

export const LESSONS_BASICS: Lesson[] = [
  lesson(
    "co-cliques",
    "cliques",
    "Cliques et stables",
    {
      points: [
        "Une clique est un ensemble de sommets tous reliés deux à deux. Elle induit un graphe complet.",
        "Un stable (ou ensemble indépendant) est un ensemble de sommets sans aucune arête entre eux.",
        "ω(G) (oméga) est la taille d'une plus grande clique. α(G) (alpha) est la taille d'un plus grand stable.",
        "Une clique dans G est un stable dans le complémentaire, et inversement. Donc α(G) = ω(complémentaire de G).",
        "Une clique et un stable ont au plus un sommet en commun.",
        "Pour montrer α(G) = k, il faut deux choses. Un stable de taille k (exemple) et une raison pour laquelle k + 1 est impossible.",
      ],
      graphs: [HOUSE],
      example: {
        prompt: "Calculer ω(H) et α(H).",
        steps: [
          "a, b, c sont reliés deux à deux. ω(H) ≥ 3.",
          "Une clique de 4 sommets demanderait 4 sommets de degré au moins 3. Seuls b et c ont degré 3. Donc ω(H) = 3.",
          "Stables de taille 2. {a, d}, {a, e}, {b, e}, {c, d}.",
          "Taille 3 ? On ne peut prendre qu'un sommet du triangle abc. Avec a, il reste d et e, voisins. Avec b, il reste e seul. Avec c, il reste d seul. Sans le triangle, d et e sont voisins. Donc α(H) = 2.",
        ],
      },
    },
    [
      num("ω(H) ?", 3, "Le triangle a, b, c.", show(HOUSE)),
      num(
        "α(H) ?",
        2,
        "Voir l'exemple. {a, d} est un stable maximum.",
        show(HOUSE),
      ),
      num(
        "ω(C_{5}) ?",
        2,
        "C_{5} n'a pas de triangle. Une arête est une clique de taille 2.",
        show(C5),
      ),
      num(
        "α(C_{5}) ?",
        2,
        "{a, c} est un stable. Trois sommets parmi cinq sur un cycle ont toujours deux voisins.",
        {
          ...show(C5),
          steps: [
            "{a, c} n'a pas d'arête, c'est un stable de taille 2.",
            "Pour 3 sommets, on en prend un sur deux. a, c, e. Mais e et a sont voisins.",
            "Toute tentative échoue car 5 est impair. α(C_{5}) = 2.",
          ],
        },
      ),
      num("ω(K_{6}) ?", 6, "Tous les sommets sont reliés deux à deux."),
      num(
        "α(K_{6}) ?",
        1,
        "Deux sommets de K_{6} sont toujours voisins. Un stable a un seul sommet.",
      ),
      num(
        "α(K_{3,3}) ?",
        3,
        "Un côté entier, par exemple {a, b, c}, est un stable.",
        show(K33),
      ),
      vf(
        "Si S est une clique de G, alors S est un stable du complémentaire de G.",
        true,
        "Les arêtes entre sommets de S existent dans G, donc elles n'existent pas dans le complémentaire.",
      ),
      ens(
        "Donner un stable de taille 3 dans G.",
        ["1, 3, 5"],
        "{1, 3, 5}. 1 et 3 ne sont pas voisins, 1 et 5 non plus, 3 et 5 non plus. C'est d'ailleurs le seul stable de taille 3.",
        { ...show(G6), placeholder: "Ex. 1, 2, 3" },
      ),
    ],
  ),

  lesson(
    "co-cover",
    "cliques",
    "Transversal (couverture par sommets)",
    {
      points: [
        "Un transversal (ou couverture par sommets, vertex cover) est un ensemble C de sommets qui touche toutes les arêtes. Pour toute arête uv, u ∈ C ou v ∈ C.",
        "τ(G) (tau) est la taille d'un plus petit transversal.",
        "Lien clé. C est un transversal si et seulement si V \\ C est un stable.",
        "Pourquoi. Une arête avec ses deux bouts hors de C serait une arête dans V \\ C. Et inversement.",
        "Donc τ(G) + α(G) = n.",
        "Ces trois notions (clique, stable, transversal) reviennent sans cesse dans les preuves de NP-complétude.",
      ],
      graphs: [HOUSE],
      example: {
        prompt: "Trouver τ(H).",
        steps: [
          "α(H) = 2 et n = 5.",
          "τ(H) = n − α(H) = 5 − 2 = 3.",
          "Exemple. Le stable {a, d} donne le transversal {b, c, e}.",
          "Vérification. ab, ac, bc, bd touchent b ou c. ce touche c. de touche e.",
        ],
      },
    },
    [
      num("τ(H) ?", 3, "5 − α(H) = 5 − 2 = 3.", show(HOUSE)),
      vf(
        "{b, c, e} est un transversal de H.",
        true,
        "Toutes les arêtes ont un bout dans {b, c, e}. Son complémentaire {a, d} est un stable.",
        show(HOUSE),
      ),
      vf(
        "{b, c} est un transversal de H.",
        false,
        "L'arête de n'a aucun bout dans {b, c}.",
        show(HOUSE),
      ),
      num("τ(C_{5}) ?", 3, "n − α = 5 − 2 = 3.", show(C5)),
      num("τ(K_{n}) pour n = 7 ?", 6, "α(K_{7}) = 1, donc τ = 7 − 1 = 6."),
      num(
        "τ(K_{3,3}) ?",
        3,
        "Un côté entier touche toutes les arêtes. α = 3, donc τ = 6 − 3 = 3.",
        show(K33),
      ),
      qcm(
        "Si C est un transversal, que peut-on dire de V \\ C ?",
        [
          "C'est un stable",
          "C'est une clique",
          "C'est un transversal",
          "C'est vide",
        ],
        0,
        "Aucune arête n'a ses deux bouts hors de C. Donc aucune arête dans V \\ C.",
      ),
      vf(
        "« G a un stable de taille ≥ k » est équivalent à « G a un transversal de taille ≤ n − k ».",
        true,
        "On passe de l'un à l'autre en prenant le complémentaire de l'ensemble de sommets. C'est la réduction la plus simple du cours NP.",
      ),
    ],
  ),

  lesson(
    "co-bipartite",
    "bipartite",
    "Graphes bipartis",
    {
      points: [
        "G est biparti si on peut couper ses sommets en deux groupes A et B tels que chaque arête va de A à B. A et B sont des stables.",
        "Chemins et cycles pairs sont bipartis. Un cycle impair ne l'est pas.",
        "Théorème. G est biparti si et seulement s'il n'a aucun cycle impair.",
        "Test pratique (BFS). On part d'un sommet r. On met dans A les sommets à distance paire, dans B ceux à distance impaire. Si une arête relie deux sommets de la même couche, il y a un cycle impair et G n'est pas biparti.",
        "Pour prouver que G n'est pas biparti, on montre un cycle impair. Pour prouver qu'il l'est, on donne A et B.",
        "Un arbre est toujours biparti (il n'a aucun cycle).",
      ],
      graphs: [BIP],
      example: {
        prompt: "Le graphe B est-il biparti ?",
        steps: [
          "BFS depuis a. Distance 0, a. Distance 1, b et d. Distance 2, c et e. Distance 3, f. Distance 4, g.",
          "A (distances paires) = {a, c, e, g}. B (impaires) = {b, d, f}.",
          "On vérifie chaque arête. ab, ad, bc, be, cf, de, ef, fg vont toutes de A à B.",
          "B est biparti.",
        ],
      },
    },
    [
      vf(
        "Le graphe B est biparti.",
        true,
        "Voir l'exemple. A = {a, c, e, g}, B = {b, d, f}.",
        show(BIP),
      ),
      vf("C_{5} est biparti.", false, "C'est un cycle impair.", show(C5)),
      vf(
        "C_{6} est biparti.",
        true,
        "Un sommet sur deux dans A, les autres dans B.",
      ),
      vf(
        "La maison H est bipartie.",
        false,
        "Elle contient le triangle a, b, c, qui est un cycle impair.",
        show(HOUSE),
      ),
      vf(
        "Le graphe G est biparti.",
        false,
        "1, 2, 4 forme un triangle (arêtes 1-2, 2-4, 1-4).",
        show(G6),
      ),
      vf(
        "Tout arbre est biparti.",
        true,
        "Un arbre n'a pas de cycle, donc pas de cycle impair.",
      ),
      ens(
        "Dans K_{3,3}, donner le côté qui contient a.",
        ["a, b, c"],
        "a, b, c ne sont pas reliés entre eux, et sont tous reliés à x, y, z.",
        show(K33),
      ),
      ordre(
        "Remettre dans l'ordre la preuve « un cycle impair n'est pas biparti ».",
        [
          "Supposer que C_{2p+1} = v_{1}, …, v_{2p+1} est biparti avec groupes A et B",
          "Sans perte de généralité v_{1} ∈ A, donc v_{2} ∈ B, v_{3} ∈ A, et ainsi de suite",
          "Les indices impairs sont dans A, donc v_{2p+1} ∈ A",
          "Mais v_{2p+1}v_{1} est une arête entre deux sommets de A. Contradiction",
        ],
        "Les couleurs alternent le long du cycle. Avec un nombre impair de sommets, le dernier a la même couleur que le premier.",
      ),
    ],
  ),

  lesson(
    "co-color",
    "coloring",
    "Colorer un graphe",
    {
      points: [
        "Une k-coloration donne à chaque sommet une couleur parmi 1, …, k, de sorte que deux voisins aient des couleurs différentes.",
        "Les sommets d'une même couleur forment un stable. Colorer, c'est découper V en stables.",
        "Le nombre chromatique χ(G) (khi) est le plus petit k tel qu'une k-coloration existe.",
        "Pour prouver χ(G) = k, il faut deux choses. Une k-coloration (donc χ ≤ k), et une raison pour laquelle k − 1 couleurs ne suffisent pas (donc χ ≥ k), souvent une clique de taille k.",
        "χ(K_{n}) = n. χ(P_{n}) = 2 (n ≥ 2). χ(C_{n}) = 2 si n est pair, 3 si n est impair.",
        "G est biparti si et seulement si χ(G) ≤ 2.",
      ],
      graphs: [withFig(HOUSE, { colors: { a: 1, b: 2, c: 3, d: 1, e: 2 } })],
      example: {
        prompt: "Montrer que χ(H) = 3.",
        steps: [
          "Coloration a 1, b 2, c 3, d 1, e 2. On vérifie les 6 arêtes, ab, ac, bc, bd, ce, de ont des bouts de couleurs différentes. Donc χ(H) ≤ 3.",
          "a, b, c forment un triangle. Il faut 3 couleurs pour eux seuls. Donc χ(H) ≥ 3.",
          "Conclusion χ(H) = 3.",
        ],
      },
    },
    [
      num(
        "χ(K_{5}) ?",
        5,
        "Tous les sommets sont voisins, ils ont tous une couleur différente.",
      ),
      num(
        "χ(C_{7}) ?",
        3,
        "Cycle impair. Pas biparti, donc au moins 3. Et 3 suffisent (alterner 1, 2 puis mettre 3 au dernier).",
      ),
      num("χ(C_{8}) ?", 2, "Cycle pair, on alterne 1, 2."),
      num("χ(P_{10}) ?", 2, "Un chemin est biparti, on alterne deux couleurs."),
      num(
        "χ d'un stable à 6 sommets ?",
        1,
        "Aucune arête, une seule couleur suffit.",
      ),
      vf(
        "La coloration a 1, b 2, c 1, d 2, e 1 est valide pour H.",
        false,
        "a et c sont voisins et ont tous les deux la couleur 1.",
        show(withFig(HOUSE, { colors: { a: 1, b: 2, c: 1, d: 2, e: 1 } })),
      ),
      vf(
        "Cette coloration de G est valide.",
        true,
        "On vérifie les 8 arêtes une par une. 1-2 (1, 2), 2-3 (2, 1), 1-4 (1, 3), 2-5 (2, 1), 3-6 (1, 2), 4-5 (3, 1), 5-6 (1, 2), 2-4 (2, 3). Toujours deux couleurs différentes.",
        show(withFig(G6, { colors: { 1: 1, 2: 2, 3: 1, 4: 3, 5: 1, 6: 2 } })),
      ),
      num(
        "χ(G) ?",
        3,
        "La coloration précédente utilise 3 couleurs, et 1, 2, 4 est un triangle.",
        show(G6),
      ),
      qcm(
        "Quels graphes vérifient χ(G) = 1 ?",
        [
          "Les graphes sans arête",
          "Les arbres",
          "Les cycles",
          "Les graphes complets",
        ],
        0,
        "Une seule couleur n'est possible que si aucun sommet n'a de voisin.",
      ),
      qcm(
        "Quels graphes à n sommets vérifient χ(G) = n ?",
        [
          "Seulement K_{n}",
          "Tous les graphes connexes",
          "Les cycles",
          "Les arbres",
        ],
        0,
        "Si deux sommets ne sont pas voisins, ils peuvent partager une couleur, et on utilise au plus n − 1 couleurs.",
      ),
    ],
  ),

  lesson(
    "co-bounds",
    "bounds",
    "Encadrer χ",
    {
      points: [
        "ω(G) ≤ χ(G). Une clique de taille ω demande ω couleurs différentes.",
        "χ(G) ≤ Δ(G) + 1. Un sommet a au plus Δ voisins, qui bloquent au plus Δ couleurs. Il en reste une.",
        "χ(G) ≥ ⌈n / α(G)⌉. Chaque couleur est un stable de taille au plus α, il en faut au moins n / α pour tout couvrir.",
        "Les deux bornes ω et Δ + 1 peuvent être atteintes (K_{n} atteint les deux) ou loin de χ.",
        "C_{5} montre que ω < χ est possible. ω = 2, χ = 3.",
        "Il existe même des graphes sans triangle (ω = 2) avec χ aussi grand qu'on veut (construction de Mycielski).",
      ],
      example: {
        prompt: "Encadrer χ(C_{5}) avec les trois bornes.",
        steps: [
          "ω(C_{5}) = 2, donc χ ≥ 2.",
          "α(C_{5}) = 2, donc χ ≥ ⌈5 / 2⌉ = ⌈2,5⌉ = 3.",
          "Δ(C_{5}) = 2, donc χ ≤ 3.",
          "Conclusion χ(C_{5}) = 3.",
        ],
      },
    },
    [
      num(
        "Un graphe a Δ = 4. Au plus combien de couleurs faut-il ?",
        5,
        "χ ≤ Δ + 1 = 5.",
      ),
      num(
        "Un graphe a 12 sommets et α = 3. Au moins combien de couleurs faut-il ?",
        4,
        "χ ≥ ⌈12 / 3⌉ = 4.",
      ),
      num(
        "Un graphe a 10 sommets et α = 3. Au moins combien de couleurs ?",
        4,
        "χ ≥ ⌈10 / 3⌉ = ⌈3,33…⌉ = 4. On arrondit au-dessus, car χ est entier.",
      ),
      vf(
        "χ(G) ≥ ω(G) pour tout graphe.",
        true,
        "Les sommets d'une clique doivent avoir des couleurs toutes différentes.",
      ),
      vf("χ(G) = ω(G) pour tout graphe.", false, "C_{5}. ω = 2, χ = 3."),
      qcm(
        "Pour quel graphe a-t-on ω = χ = Δ + 1 ?",
        ["K_{4}", "C_{6}", "P_{4}", "K_{3,3}"],
        0,
        "K_{4}. ω = 4, χ = 4, Δ = 3. Les deux bornes sont atteintes.",
      ),
      qcm(
        "Pour quel graphe a-t-on χ = Δ + 1 mais ω < χ ?",
        ["C_{5}", "K_{4}", "P_{3}", "C_{4}"],
        0,
        "C_{5}. Δ + 1 = 3 = χ, et ω = 2.",
      ),
      qcm(
        "Pour l'étoile K_{1,5}, laquelle de ces affirmations est vraie ?",
        [
          "χ = 2 et Δ + 1 = 6, la borne Δ + 1 est très loin",
          "χ = 6",
          "χ = 1",
          "ω = 5",
        ],
        0,
        "L'étoile est un arbre, donc biparti. χ = 2 alors que le centre a degré 5.",
      ),
      ordre(
        "Remettre dans l'ordre la preuve par récurrence de χ(G) ≤ Δ(G) + 1.",
        [
          "Soit G à n + 1 sommets et x un sommet quelconque",
          "G − x a n sommets et Δ(G − x) ≤ Δ(G)",
          "Par hypothèse, on colore G − x avec au plus Δ(G) + 1 couleurs",
          "x a au plus Δ(G) voisins, qui utilisent au plus Δ(G) couleurs",
          "Il reste une couleur libre pour x, donc χ(G) ≤ Δ(G) + 1",
        ],
        "Enlever un sommet, colorer le reste, remettre le sommet.",
      ),
    ],
  ),
];
