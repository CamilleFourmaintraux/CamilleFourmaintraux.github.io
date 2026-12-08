import type { Lesson } from "../../../practice/types";
import { lesson, num, ordre, qcm, vf } from "../../maths/build";
import { ens, fig, show } from "../draw";

/** Networks, flows, cuts, residual graphs, Ford-Fulkerson, min cut. */

const POS = { s: [0, 1], a: [2.2, 0], b: [2.2, 2], t: [4.4, 1] } as Record<
  string,
  [number, number]
>;

/** Capacities only. */
const NET = fig(POS, "s>a 5, s>b 3, a>b 2, a>t 2, b>t 6", {
  name: "Réseau R (capacités)",
});

/** A maximum flow, written flow/capacity. */
const NET_MAX = fig(POS, "s>a 4/5, s>b 3/3, a>b 2/2, a>t 2/2, b>t 5/6", {
  name: "Un flot de valeur 7",
});

/** A flow that is not a flow: conservation fails at a. */
const NET_BAD = fig(POS, "s>a 5/5, s>b 1/3, a>b 2/2, a>t 2/2, b>t 3/6", {
  name: "Est-ce un flot ?",
});

/** The greedy trap: one unit sent along s, a, b, t. */
const TRAP = fig(POS, "s>a 1/1, s>b 0/1, a>b 1/1, a>t 0/1, b>t 1/1", {
  name: "Flot bloqué, valeur 1",
});
const TRAP_RES = fig(POS, "a>s 1, s>b 1, b>a 1, a>t 1, t>b 1", {
  name: "Graphe résiduel",
  bold: ["s>b", "b>a", "a>t"],
});

const EXPOS = {
  s: [0, 1],
  a: [2, 0],
  c: [2, 2],
  b: [4, 0],
  t: [5.6, 1],
} as Record<string, [number, number]>;
const EXAM = fig(
  EXPOS,
  "s>a 6/10, s>c 4/4, a>b 6/6, a>c 0/3, c>b 0/5, b>t 6/9, c>t 4/5",
  { name: "Flot de départ, valeur 10" },
);
const EXAM_RES = fig(
  EXPOS,
  "s>a 4, a>s 6, b>a 6, c>s 4, a>c 3, c>b 5, b>t 3, t>b 6, c>t 1, t>c 4",
  { name: "Graphe résiduel du flot de départ" },
);
const EXAM_END = fig(
  EXPOS,
  "s>a 9/10, s>c 4/4, a>b 6/6, a>c 3/3, c>b 2/5, b>t 8/9, c>t 5/5",
  { name: "Flot final", ringed: ["s", "a"] },
);

export const LESSONS: Lesson[] = [
  lesson(
    "fl-def",
    "network",
    "Réseaux et flots",
    {
      points: [
        "Un réseau est un graphe orienté avec une source s (aucun arc entrant), un puits t (aucun arc sortant) et une capacité c(a) ≥ 0 sur chaque arc.",
        "Un flot f donne une quantité f(a) à chaque arc. Deux règles.",
        "Capacité. 0 ≤ f(a) ≤ c(a) sur chaque arc.",
        "Conservation. En chaque sommet autre que s et t, ce qui entre est égal à ce qui sort (loi des nœuds de Kirchhoff).",
        "La valeur du flot, val(f), est ce qui sort de s. C'est aussi ce qui arrive en t.",
        "Sur les dessins, on écrit « flot/capacité », par exemple 4/5.",
        "Problème du flot maximum. Trouver un flot de valeur la plus grande possible.",
      ],
      graphs: [NET_MAX],
      example: {
        prompt:
          "Vérifier que le flot dessiné est un flot, et donner sa valeur.",
        steps: [
          "Capacités. 4 ≤ 5, 3 ≤ 3, 2 ≤ 2, 2 ≤ 2, 5 ≤ 6. Toutes respectées.",
          "Conservation en a. Entre 4 (de s). Sort 2 (vers b) + 2 (vers t) = 4. OK.",
          "Conservation en b. Entre 3 (de s) + 2 (de a) = 5. Sort 5 (vers t). OK.",
          "Valeur. Sort de s, 4 + 3 = 7. Arrive en t, 2 + 5 = 7.",
        ],
      },
    },
    [
      num(
        "Valeur du flot dessiné ?",
        7,
        "4 + 3 = 7 sortent de s.",
        show(NET_MAX),
      ),
      vf(
        "Le dessin ci-dessous est un flot valide.",
        false,
        "En a, il entre 5 mais il sort 2 + 2 = 4. La conservation est violée.",
        show(NET_BAD),
      ),
      num(
        "Dans ce dessin, combien sort-il de a ?",
        4,
        "a → b porte 2 et a → t porte 2. 2 + 2 = 4, alors qu'il entre 5. Il manque 1 en sortie, ce n'est pas un flot.",
        show(NET_BAD),
      ),
      qcm(
        "Qu'impose la conservation du flot ?",
        [
          "En chaque sommet sauf s et t, flot entrant = flot sortant",
          "Le flot est le même sur tous les arcs",
          "Chaque arc est plein",
          "La source n'envoie rien",
        ],
        0,
        "Rien ne se perd et rien ne se crée dans les sommets intermédiaires.",
      ),
      vf(
        "Le flot nul (0 partout) est un flot.",
        true,
        "0 ≤ 0 ≤ c(a), et 0 entre = 0 sort partout. Sa valeur est 0.",
      ),
      num(
        "Dans R, somme des capacités des arcs qui sortent de s ?",
        8,
        "5 + 3 = 8. Aucun flot ne peut dépasser 8, mais ce n'est qu'une borne. On verra que le maximum réel est 7.",
        show(NET),
      ),
    ],
  ),

  lesson(
    "fl-cut",
    "cuts",
    "Coupes et dualité faible",
    {
      points: [
        "Une s-t coupe est un ensemble X de sommets qui contient s mais pas t.",
        "Sa capacité cap(X) est la somme des capacités des arcs qui sortent de X (début dans X, fin hors de X). On ne compte pas les arcs qui entrent dans X.",
        "Le flot qui traverse une coupe. Pour tout flot f et toute coupe X, val(f) = (flot sur les arcs sortants) − (flot sur les arcs entrants).",
        "Dualité faible. val(f) ≤ cap(X) pour tout flot f et toute coupe X.",
        "Certificat. Si val(f) = cap(X), alors f est un flot maximum et X une coupe minimum.",
        "Attention. Pour cap(X), on prend les capacités, jamais les valeurs du flot.",
      ],
      graphs: [NET],
      example: {
        prompt: "Calculer la capacité de toutes les coupes de R.",
        steps: [
          "X = {s}. Arcs sortants s → a (5), s → b (3). cap = 8.",
          "X = {s, a}. Sortants s → b (3), a → b (2), a → t (2). cap = 7.",
          "X = {s, b}. Sortants s → a (5), b → t (6). L'arc a → b entre dans X, on ne le compte pas. cap = 11.",
          "X = {s, a, b}. Sortants a → t (2), b → t (6). cap = 8.",
          "La coupe minimum est {s, a}, de capacité 7.",
        ],
      },
    },
    [
      num("cap({s}) ?", 8, "5 + 3.", show(NET)),
      num("cap({s, a}) ?", 7, "s → b 3, a → b 2, a → t 2.", show(NET)),
      num(
        "cap({s, b}) ?",
        11,
        "s → a 5 et b → t 6. a → b entre dans X, il ne compte pas.",
        show(NET),
      ),
      vf(
        "{a, b} est une s-t coupe.",
        false,
        "Une s-t coupe doit contenir s.",
        show(NET),
      ),
      vf(
        "{s, a, b, t} est une s-t coupe.",
        false,
        "Une s-t coupe ne contient pas t.",
      ),
      num(
        "Flot maximum de R ?",
        7,
        "Le flot dessiné dans la leçon précédente vaut 7 et la coupe {s, a} a capacité 7. Ils se certifient l'un l'autre.",
        show(NET),
      ),
      qcm(
        "Un flot vaut 12 et une coupe a capacité 12. Que conclure ?",
        [
          "Le flot est maximum et la coupe est minimum",
          "Rien, il faut lancer Ford-Fulkerson",
          "Le flot n'est pas valide",
          "Seulement que la coupe est minimum",
        ],
        0,
        "Par dualité faible, aucun flot ne dépasse 12, et aucune coupe n'est sous 12.",
      ),
      vf(
        "Un flot de valeur 9 peut exister dans un réseau qui a une coupe de capacité 8.",
        false,
        "val(f) ≤ cap(X) pour toute coupe. 9 > 8 est impossible.",
      ),
    ],
  ),

  lesson(
    "fl-residual",
    "residual",
    "Le graphe résiduel",
    {
      points: [
        "Envoyer le flot au hasard peut bloquer. Il faut pouvoir annuler une partie du flot déjà envoyé.",
        "Graphe résiduel R_{f}. Pour chaque arc u → v avec flot f et capacité c.",
        "Arc avant u → v de capacité résiduelle c − f, s'il reste de la place (c − f > 0).",
        "Arc arrière v → u de capacité résiduelle f, si du flot passe (f > 0). Suivre cet arc revient à retirer du flot sur u → v.",
        "Un chemin augmentant est un chemin de s à t dans R_{f}. Sa capacité est le minimum des capacités résiduelles de ses arcs.",
        "Augmenter. Sur chaque arc avant du chemin, on ajoute ε. Sur chaque arc arrière, on retire ε au flot de l'arc d'origine.",
      ],
      graphs: [TRAP, TRAP_RES],
      example: {
        prompt: "Le flot de valeur 1 est bloqué. Comment l'augmenter ?",
        steps: [
          "Dans le réseau, aucun chemin de s à t n'a de place partout. s → a et b → t sont pleins.",
          "Graphe résiduel. s → b (1), b → a (1, arc arrière de a → b), a → t (1). Plus a → s et t → b (arcs arrière).",
          "Chemin augmentant s → b → a → t, capacité 1.",
          "On augmente s → b et a → t de 1, et on retire 1 sur a → b.",
          "Nouveau flot s → a 1, s → b 1, a → b 0, a → t 1, b → t 1. Valeur 2.",
        ],
      },
    },
    [
      vf(
        "Dans le réseau bloqué, il existe un chemin de s à t où tous les arcs ont f < c.",
        false,
        "s → a est plein, et s → b ne mène qu'à b → t, plein aussi.",
        show(TRAP),
      ),
      num(
        "Capacité du chemin augmentant s → b → a → t ?",
        1,
        "Minimum de 1, 1, 1.",
        show(TRAP_RES),
      ),
      num("Valeur du flot après augmentation ?", 2, "1 + 1.", show(TRAP)),
      num(
        "Un arc u → v a 3/8. Capacité résiduelle de l'arc avant u → v ?",
        5,
        "c − f = 8 − 3 = 5. On peut encore envoyer 5.",
      ),
      num(
        "Même arc 3/8. Capacité résiduelle de l'arc arrière v → u ?",
        3,
        "On peut annuler au plus les 3 unités déjà envoyées.",
      ),
      vf(
        "Un arc plein (f = c) donne un arc avant dans le graphe résiduel.",
        false,
        "c − f = 0. Il n'y a plus de place, seul l'arc arrière existe.",
      ),
      vf(
        "Un arc vide (f = 0) donne un arc arrière dans le graphe résiduel.",
        false,
        "Il n'y a rien à annuler. Seul l'arc avant existe.",
      ),
    ],
  ),

  lesson(
    "fl-ff",
    "ford",
    "L'algorithme de Ford-Fulkerson",
    {
      points: [
        "On part du flot nul (ou d'un flot donné).",
        "Tant qu'il existe un chemin augmentant dans le graphe résiduel, on augmente le flot de sa capacité et on met à jour le graphe résiduel.",
        "Quand il n'y a plus de chemin, le flot est maximum.",
        "Théorème flot max / coupe min. La valeur maximum d'un flot est égale à la capacité minimum d'une coupe.",
        "Intégralité. Si toutes les capacités sont entières, Ford-Fulkerson trouve un flot maximum entier.",
        "À l'examen, présenter chaque étape. Le chemin choisi, sa capacité ε, le nouveau flot et sa valeur.",
      ],
      graphs: [NET],
      example: {
        prompt: "Ford-Fulkerson sur R, depuis le flot nul.",
        steps: [
          "Chemin s → a → t. Capacités 5 et 2, ε = 2. Valeur 2.",
          "Chemin s → b → t. Capacités 3 et 6, ε = 3. Valeur 5.",
          "Chemin s → a → b → t. Résiduelles 3, 2, 3. ε = 2. Valeur 7.",
          "Résiduel. Depuis s, seul s → a (1) reste. Depuis a, a → b et a → t sont pleins. t n'est plus atteignable.",
          "Flot maximum de valeur 7.",
        ],
      },
    },
    [
      num(
        "ε pour le premier chemin s → a → t ?",
        2,
        "min(5, 2) = 2.",
        show(NET),
      ),
      num(
        "Valeur après les deux premiers chemins ?",
        5,
        "2 puis 3.",
        show(NET),
      ),
      num(
        "Après s → a → t (2) et s → b → t (3), capacité du chemin s → a → b → t dans le résiduel ?",
        2,
        "s → a a 5 − 2 = 3 de libre, a → b a 2, b → t a 6 − 3 = 3. Le minimum vaut 2.",
        show(NET),
      ),
      ordre(
        "Remettre dans l'ordre une itération de Ford-Fulkerson.",
        [
          "Construire le graphe résiduel du flot courant",
          "Chercher un chemin de s à t dans le graphe résiduel",
          "Calculer ε, le minimum des capacités résiduelles du chemin",
          "Augmenter le flot de ε le long du chemin",
        ],
        "On recommence jusqu'à ce qu'aucun chemin n'existe.",
      ),
      vf(
        "Avec des capacités entières, il existe toujours un flot maximum à valeurs entières.",
        true,
        "Chaque ε est entier, donc le flot reste entier à chaque étape (récurrence sur les itérations).",
      ),
      vf(
        "Pour prouver qu'un flot est maximum, il suffit de dire que Ford-Fulkerson s'est arrêté.",
        false,
        "On attend un certificat. Une coupe de capacité égale à la valeur du flot.",
      ),
    ],
  ),

  lesson(
    "fl-mincut",
    "ford",
    "Trouver la coupe minimum (le certificat)",
    {
      points: [
        "Quand Ford-Fulkerson s'arrête, on prend X = les sommets atteignables depuis s dans le graphe résiduel.",
        "s ∈ X et t ∉ X (sinon il y aurait un chemin augmentant). C'est une s-t coupe.",
        "Tous les arcs qui sortent de X sont pleins et tous ceux qui entrent dans X sont vides. Donc val(f) = cap(X).",
        "Rédaction attendue. « X = {…}. cap(X) = … = val(f). Donc f est un flot maximum et X une coupe minimum. »",
        "Si t est atteignable, ce n'est pas fini. Il reste un chemin augmentant.",
      ],
      graphs: [NET_MAX],
      example: {
        prompt: "Donner le certificat pour le flot de valeur 7 sur R.",
        steps: [
          "Résiduel. s → a (1). s → b est plein. Depuis a, a → b et a → t sont pleins. On revient seulement vers s.",
          "Atteignables depuis s. X = {s, a}.",
          "cap(X) = c(s → b) + c(a → b) + c(a → t) = 3 + 2 + 2 = 7.",
          "val(f) = 7 = cap(X). Donc f est maximum et X est une coupe minimum.",
        ],
      },
    },
    [
      ens(
        "Sommets atteignables depuis s dans le résiduel du flot de valeur 7 ?",
        ["s, a"],
        "s → a garde 1 de libre. Depuis a, tout ce qui sort est plein.",
        show(NET_MAX),
      ),
      vf(
        "Dans la coupe minimum, tous les arcs qui sortent de X sont pleins.",
        true,
        "Sinon, l'arc avant existerait dans le résiduel et son bout serait atteignable, donc dans X.",
      ),
      vf(
        "Dans la coupe minimum, tous les arcs qui entrent dans X portent un flot nul.",
        true,
        "Sinon, l'arc arrière permettrait d'atteindre son début depuis X.",
      ),
      qcm(
        "Que faut-il obligatoirement fournir comme certificat d'optimalité d'un flot ?",
        [
          "Une s-t coupe de capacité égale à la valeur du flot",
          "La liste des chemins augmentants",
          "Le nombre d'itérations",
          "Le graphe résiduel seul",
        ],
        0,
        "C'est la seule preuve acceptée. On donne X, on calcule cap(X), on constate l'égalité.",
      ),
      ordre(
        "Remettre dans l'ordre la rédaction du certificat.",
        [
          "Donner X, les sommets atteignables depuis s dans le résiduel final",
          "Calculer cap(X) avec les capacités des arcs sortants",
          "Constater que cap(X) = val(f)",
          "Conclure que f est maximum et X minimum",
        ],
        "Chaque étape est courte, mais aucune ne doit manquer.",
      ),
    ],
  ),

  lesson(
    "fl-apps",
    "apps",
    "Flots et couplages",
    {
      points: [
        "Un couplage maximum dans un biparti A ∪ B se calcule par un flot.",
        "On ajoute une source s reliée à chaque sommet de A, et chaque sommet de B relié à un puits t. Les arêtes de A vers B deviennent des arcs. Toutes les capacités valent 1.",
        "Par intégralité, il existe un flot maximum à valeurs 0 ou 1. Les arcs de A vers B qui portent 1 forment un couplage maximum.",
        "La valeur du flot maximum est ν(G). La coupe minimum donne un transversal minimum. C'est une autre preuve du théorème de Kőnig.",
        "Autres usages. Oléoducs, trafic routier, réseaux informatiques, affectation de ressources.",
      ],
    },
    [
      qcm(
        "Quelle capacité mettre sur les arcs pour calculer un couplage maximum ?",
        ["1 partout", "Le degré des sommets", "n partout", "0 partout"],
        0,
        "Un sommet ne peut être couplé qu'une fois. La capacité 1 sur s → a l'empêche de recevoir plus de 1.",
      ),
      vf(
        "La valeur du flot maximum est la taille d'un couplage maximum.",
        true,
        "Chaque unité de flot passe par une arête A → B différente, avec des bouts différents.",
      ),
      num(
        "Un biparti a |A| = 5 et |B| = 7. Le réseau associé a combien de sommets ?",
        14,
        "5 + 7 + la source + le puits = 14.",
      ),
      vf(
        "Le théorème d'intégralité est indispensable pour lire un couplage dans le flot.",
        true,
        "Un flot à 0,5 sur deux arcs ne correspondrait à aucun couplage. Avec un flot entier, chaque arc porte 0 ou 1.",
      ),
    ],
  ),

  lesson(
    "fl-exam",
    "exam",
    "Exercice type. Continuer un flot donné",
    {
      points: [
        "Énoncé. On donne un flot sur le réseau (flot/capacité). Dessiner le graphe résiduel, continuer Ford-Fulkerson, puis donner un certificat d'optimalité.",
        "Méthode. Vérifier que le flot donné est valide et calculer sa valeur. Construire le résiduel arc par arc. Chercher des chemins augmentants. Finir par la coupe des sommets atteignables.",
      ],
      graphs: [EXAM, EXAM_RES],
    },
    [
      num(
        "Valeur du flot de départ ?",
        10,
        "Sort de s, 6 + 4 = 10.",
        show(EXAM),
      ),
      num(
        "Capacité résiduelle de l'arc avant s → a ?",
        4,
        "10 − 6 = 4.",
        show(EXAM),
      ),
      vf(
        "Le résiduel contient un arc a → b.",
        false,
        "a → b est plein (6/6). Il n'y a que l'arc arrière b → a de capacité 6.",
        show(EXAM_RES),
      ),
      num(
        "Capacité du chemin augmentant s → a → c → t ?",
        1,
        "min(4, 3, 1) = 1. c → t n'a plus que 5 − 4 = 1 de libre.",
        show(EXAM_RES),
      ),
      num(
        "Après ce chemin, capacité du chemin s → a → c → b → t ?",
        2,
        "s → a a 3 de libre, a → c 2, c → b 5, b → t 3. Minimum 2.",
        {
          ...show(EXAM),
          steps: [
            "Après le premier chemin, s → a 7/10, a → c 1/3, c → t 5/5.",
            "s → a, 10 − 7 = 3. a → c, 3 − 1 = 2. c → b, 5 − 0 = 5. b → t, 9 − 6 = 3.",
            "Minimum 2.",
          ],
        },
      ),
      num("Valeur finale du flot ?", 13, "10 + 1 + 2 = 13.", show(EXAM_END)),
      ens(
        "Sommets atteignables depuis s dans le résiduel final ?",
        ["s, a"],
        "s → a a encore 1 de libre. s → c est plein. Depuis a, a → b et a → c sont pleins.",
        show(EXAM_END),
      ),
      num(
        "Capacité de la coupe X = {s, a} ?",
        13,
        "Arcs sortants s → c (4), a → b (6), a → c (3). 4 + 6 + 3 = 13 = val(f). Le flot est maximum.",
        show(EXAM_END),
      ),
    ],
  ),
];
