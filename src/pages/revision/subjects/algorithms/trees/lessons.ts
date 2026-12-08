import type { Lesson } from "../../../practice/types";
import { lesson, mot, num, ordre, qcm, vf } from "../../maths/build";
import { aretes, ens, fig, show, withFig } from "../draw";

/** Forests, trees, rooted trees, spanning trees, Kruskal, Union-Find, Prim. */

const FOREST = fig(
  {
    a: [0, 0],
    b: [1.3, 0],
    c: [0.65, 1.3],
    d: [2.6, 0],
    e: [3.6, 1.3],
    f: [4.6, 0],
    g: [3.6, 2.5],
    h: [5.8, 1.3],
  },
  "a-b, b-c, a-c, d-e, e-f, e-g",
  { name: "Graphe G" },
);

const TREE = fig(
  {
    r: [2, 0],
    a: [0.7, 1.3],
    b: [3.3, 1.3],
    c: [0, 2.6],
    d: [1.4, 2.6],
    e: [3.3, 2.6],
    f: [1.4, 3.9],
  },
  "r-a, r-b, a-c, a-d, b-e, d-f",
  { name: "Arbre T, enraciné en r" },
);

/** The weighted graph of the Kruskal and Prim lessons. */
const W = fig(
  {
    A: [0, 0],
    B: [2.2, 0],
    C: [4.4, 0],
    D: [0, 2.2],
    E: [2.2, 2.2],
    F: [4.4, 2.2],
  },
  "A-B 4, B-C 6, A-D 2, B-E 5, C-F 3, D-E 7, E-F 1, B-F 8",
  { name: "Graphe pondéré" },
);

const MST = withFig(W, {
  name: "Arbre couvrant de poids minimum (15)",
  bold: ["E-F", "A-D", "C-F", "A-B", "B-E"],
});

const ISLANDS = fig(
  { P: [0, 0], Q: [2.4, 0], R: [1.2, 1.6], S: [3.6, 2.2], T: [0, 2.6] },
  "P-Q 6, Q-R 2, R-S 8, P-T 5, P-R 4, Q-S 9, S-T 7",
  { name: "Liaisons possibles (meilleur coût)" },
);

export const LESSONS: Lesson[] = [
  lesson(
    "tr-forest",
    "forests",
    "Forêts et arbres",
    {
      points: [
        "Un graphe est acyclique s'il n'a aucun cycle. Un graphe acyclique s'appelle une forêt.",
        "Un arbre est un graphe connexe et acyclique. Une forêt est donc une réunion d'arbres (chaque composante connexe est un arbre).",
        "Un arbre à n sommets a exactement n − 1 arêtes.",
        "Un graphe acyclique à n sommets a au plus n − 1 arêtes. Une forêt à c composantes a exactement n − c arêtes.",
        "Une feuille est un sommet de degré 1 (on dit aussi sommet pendant).",
        "Tout arbre avec au moins une arête a au moins deux feuilles. Le chemin P_{n} montre qu'il peut n'y en avoir que deux.",
      ],
      graphs: [FOREST],
      example: {
        prompt: "Quelles composantes de G sont des arbres ?",
        steps: [
          "{a, b, c} contient le cycle a, b, c. Ce n'est pas un arbre.",
          "{d, e, f, g}. Connexe, 4 sommets, 3 arêtes, aucun cycle. C'est un arbre.",
          "{h}. Un seul sommet, connexe et sans cycle. C'est un arbre (réduit à un sommet).",
        ],
      },
    },
    [
      vf(
        "G est une forêt.",
        false,
        "La composante {a, b, c} contient un cycle.",
        show(FOREST),
      ),
      num(
        "Combien d'arêtes a un arbre à 12 sommets ?",
        11,
        "Un arbre à n sommets a n − 1 arêtes.",
      ),
      num(
        "Une forêt a 20 sommets et 3 composantes connexes. Combien d'arêtes ?",
        17,
        "Chaque composante est un arbre à k_{i} sommets et k_{i} − 1 arêtes. Total 20 − 3 = 17.",
        {
          steps: [
            "Somme des (k_{i} − 1).",
            "= (somme des k_{i}) − 3.",
            "= 20 − 3 = 17.",
          ],
        },
      ),
      num(
        "Combien de feuilles a l'arbre T ?",
        3,
        "c, e et f ont degré 1.",
        show(TREE),
      ),
      vf(
        "Un arbre à au moins 2 sommets peut avoir une seule feuille.",
        false,
        "Tout arbre avec au moins une arête a au moins deux feuilles.",
      ),
      qcm(
        "Quel arbre à n sommets a le moins de feuilles possible ?",
        [
          "Le chemin P_{n}",
          "L'étoile K_{1,n−1}",
          "Le complet K_{n}",
          "Le cycle C_{n}",
        ],
        0,
        "Le chemin a exactement 2 feuilles, ses deux bouts. K_{n} et C_{n} ne sont pas des arbres (pour n ≥ 3).",
      ),
      num(
        "Combien de feuilles a l'étoile K_{1,6} (un centre relié à 6 sommets) ?",
        6,
        "Les 6 sommets autour du centre ont degré 1.",
      ),
      vf(
        "Un arbre peut être eulérien (s'il a au moins une arête).",
        false,
        "Un arbre n'a aucun cycle, donc pas de cycle eulérien. D'ailleurs ses feuilles ont degré 1, impair.",
      ),
      vf(
        "Un arbre à au moins 2 sommets peut être hamiltonien.",
        false,
        "Un cycle hamiltonien est un cycle, et un arbre n'en a pas.",
      ),
    ],
  ),

  lesson(
    "tr-leaves",
    "forests",
    "Pourquoi un arbre a deux feuilles",
    {
      points: [
        "Théorème. Un graphe acyclique avec au moins une arête a au moins deux sommets de degré 1.",
        "Preuve rapide. On prend une chaîne élémentaire la plus longue possible, x_{0}, …, x_{k}. Son bout x_{k} ne peut avoir aucun autre voisin. Un voisin hors de la chaîne l'allongerait, un voisin dans la chaîne fermerait un cycle. Donc d(x_{k}) = 1, et de même d(x_{0}) = 1.",
        "Conséquence. On peut « éplucher » un arbre en enlevant une feuille à la fois. Ce qui reste est toujours un arbre.",
        "C'est l'outil des récurrences sur les arbres. On enlève une feuille, on applique l'hypothèse, on remet la feuille.",
      ],
      example: {
        prompt:
          "Montrer par récurrence qu'un arbre à n sommets a n − 1 arêtes.",
        steps: [
          "P(n). « Tout arbre à n sommets a n − 1 arêtes. »",
          "P(1). Un sommet, 0 arête. Vrai.",
          "Hérédité. Soit T un arbre à n + 1 ≥ 2 sommets. Il a une feuille x, reliée à un seul sommet.",
          "T − x est encore connexe et sans cycle, c'est un arbre à n sommets. Par P(n), il a n − 1 arêtes.",
          "T a une arête de plus (celle de x). Donc n arêtes, soit (n + 1) − 1. P(n + 1) est vraie.",
        ],
      },
    },
    [
      ordre(
        "Remettre dans l'ordre la preuve « au moins deux feuilles ».",
        [
          "Prendre une chaîne élémentaire de longueur maximale x_{0}, …, x_{k}",
          "Un voisin de x_{k} hors de la chaîne permettrait de l'allonger. Impossible",
          "Un voisin de x_{k} dans la chaîne autre que x_{k−1} créerait un cycle. Impossible",
          "Donc d(x_{k}) = 1, et par symétrie d(x_{0}) = 1",
        ],
        "On utilise la maximalité de la chaîne, puis l'absence de cycle.",
      ),
      vf(
        "Si on enlève une feuille d'un arbre, on obtient encore un arbre.",
        true,
        "On ne crée pas de cycle en enlevant, et la connexité tient car aucune chaîne entre deux autres sommets ne passe par une feuille.",
      ),
      vf(
        "Si on enlève un sommet quelconque d'un arbre, on obtient encore un arbre.",
        false,
        "Enlever r dans l'arbre T sépare {a, c, d, f} de {b, e}. Le résultat est une forêt à 2 arbres.",
        show(TREE),
      ),
      num(
        "Un arbre a 4 sommets de degré 3 et tous les autres de degré 1. Combien a-t-il de feuilles ?",
        6,
        "On combine Σ d(v) = 2m et m = n − 1.",
        {
          steps: [
            "Soit f le nombre de feuilles. n = 4 + f.",
            "Σ d(v) = 4 × 3 + f × 1 = 12 + f.",
            "Σ d(v) = 2m = 2(n − 1) = 2(3 + f) = 6 + 2f.",
            "12 + f = 6 + 2f, donc f = 6.",
          ],
        },
      ),
      vf(
        "Tout graphe acyclique avec au moins une arête a au moins 3 feuilles.",
        false,
        "Le chemin P_{n} n'en a que 2. Deux est le bon minimum.",
      ),
    ],
  ),

  lesson(
    "tr-charac",
    "charac",
    "Reconnaître un arbre",
    {
      points: [
        "Jamais deux sans trois. Pour un graphe T à n sommets, deux des trois propriétés suivantes impliquent la troisième. T est connexe. T a n − 1 arêtes. T est acyclique.",
        "Connexe minimal. Enlever n'importe quelle arête le déconnecte. C'est équivalent à être un arbre.",
        "Acyclique maximal. Ajouter n'importe quelle arête crée un cycle. C'est aussi équivalent à être un arbre.",
        "Chaîne unique. T est un arbre si et seulement si entre deux sommets il existe exactement une chaîne élémentaire.",
        "Pour prouver qu'un graphe est un arbre, on choisit la caractérisation la plus facile à vérifier.",
      ],
      example: {
        prompt: "Un graphe connexe a 9 sommets et 8 arêtes. Est-ce un arbre ?",
        steps: [
          "Il est connexe (propriété 1).",
          "Il a 8 = 9 − 1 arêtes (propriété 2).",
          "Deux propriétés sur trois, donc la troisième est vraie. Il est acyclique.",
          "Connexe et acyclique, c'est un arbre.",
        ],
      },
    },
    [
      vf(
        "Un graphe acyclique à 7 sommets et 6 arêtes est un arbre.",
        true,
        "Acyclique et n − 1 arêtes. Par « jamais deux sans trois », il est connexe.",
      ),
      vf(
        "Un graphe à 7 sommets et 6 arêtes est un arbre.",
        false,
        "Une seule propriété ne suffit pas. Un triangle, plus un triangle, plus un sommet isolé a 7 sommets et 6 arêtes sans être un arbre.",
      ),
      vf(
        "Un graphe connexe à 7 sommets et 7 arêtes est un arbre.",
        false,
        "Un arbre à 7 sommets a 6 arêtes. Avec 7 arêtes et connexe, il a forcément un cycle.",
      ),
      qcm(
        "Que se passe-t-il si on ajoute une arête à un arbre (entre deux sommets non voisins) ?",
        [
          "On crée exactement un cycle",
          "Le graphe se déconnecte",
          "Rien, c'est encore un arbre",
          "On crée deux cycles",
        ],
        0,
        "Il y avait une chaîne unique entre les deux sommets. Avec la nouvelle arête, elle forme un cycle, et un seul.",
      ),
      qcm(
        "Que se passe-t-il si on enlève une arête à un arbre ?",
        [
          "Il se coupe en exactement deux arbres",
          "Il reste connexe",
          "Il gagne un cycle",
          "Il devient complet",
        ],
        0,
        "Un arbre est connexe minimal. Il reste n − 2 arêtes, donc une forêt à 2 composantes.",
      ),
      num(
        "Un graphe connexe a 10 sommets et 14 arêtes. Combien d'arêtes faut-il enlever au minimum pour obtenir un arbre couvrant ?",
        5,
        "L'arbre couvrant garde les 10 sommets et 9 arêtes. 14 − 9 = 5.",
      ),
      ordre(
        "Remettre dans l'ordre la preuve « n − 1 arêtes et acyclique implique connexe ».",
        [
          "Soit c le nombre de composantes connexes, de tailles v_{1}, …, v_{c}",
          "Chaque composante est connexe et acyclique, donc un arbre à v_{i} − 1 arêtes",
          "Au total Σ (v_{i} − 1) = n − c arêtes",
          "Or il y a n − 1 arêtes, donc n − c = n − 1",
          "Donc c = 1 et le graphe est connexe",
        ],
        "On compte les arêtes composante par composante, puis on compare avec n − 1.",
      ),
    ],
  ),

  lesson(
    "tr-rooted",
    "rooted",
    "Arbres enracinés",
    {
      points: [
        "Enraciner un arbre, c'est choisir un sommet r, la racine. On dessine souvent la racine en haut.",
        "Le père de x (x ≠ r) est son voisin sur la chaîne de x vers r. La racine est le seul sommet sans père.",
        "Les fils de x sont ses autres voisins. Une feuille (dans un arbre enraciné) est un sommet sans fils.",
        "La profondeur d'un sommet est sa distance à la racine. La hauteur de l'arbre est la plus grande profondeur.",
        "Exemples. Arbre généalogique, système de fichiers, expression arithmétique, arbre de décision d'un jeu.",
      ],
      graphs: [TREE],
      example: {
        prompt: "Dans T, donner le père de d, les fils de a et la hauteur.",
        steps: [
          "La chaîne de d vers r est d, a, r. Le père de d est a.",
          "Les voisins de a sont r, c, d. r est son père, donc ses fils sont c et d.",
          "Profondeurs. r 0, a et b 1, c, d, e 2, f 3.",
          "Hauteur 3.",
        ],
      },
    },
    [
      mot("Père de f ?", ["d"], "f a un seul voisin, d.", show(TREE)),
      ens(
        "Fils de r ?",
        ["a, b"],
        "r n'a pas de père, tous ses voisins sont ses fils.",
        show(TREE),
      ),
      num(
        "Hauteur de T ?",
        3,
        "La plus longue chaîne de la racine à une feuille est r, a, d, f.",
        show(TREE),
      ),
      num("Profondeur de e ?", 2, "r, b, e. Distance 2.", show(TREE)),
      ens("Feuilles de T ?", ["c, e, f"], "Les sommets sans fils.", show(TREE)),
      vf(
        "Si on enracine T en f, alors d devient le père de a.",
        true,
        "La chaîne de a vers f est a, d, f. Le voisin de a sur cette chaîne est d.",
        show(TREE),
      ),
      num(
        "Un arbre binaire complet de hauteur 3 (chaque sommet interne a 2 fils, toutes les feuilles en bas) a combien de sommets ?",
        15,
        "1 + 2 + 4 + 8 = 15.",
        {
          steps: [
            "Profondeur 0, 1 sommet.",
            "Profondeur 1, 2. Profondeur 2, 4. Profondeur 3, 8.",
            "1 + 2 + 4 + 8 = 15 = 2^{4} − 1.",
          ],
        },
      ),
    ],
  ),

  lesson(
    "tr-spanning",
    "spanning",
    "Arbres couvrants",
    {
      points: [
        "Un arbre couvrant de G est un sous-graphe couvrant de G qui est un arbre. Il garde tous les sommets et n − 1 arêtes de G.",
        "G a un arbre couvrant si et seulement si G est connexe.",
        "Construction en enlevant. Tant qu'il reste un cycle, on enlève une arête de ce cycle. Le graphe reste connexe.",
        "Construction en ajoutant. On part de zéro arête. Tant que ce n'est pas connexe, on ajoute une arête de G qui relie deux composantes. On ne crée jamais de cycle.",
        "Un parcours (BFS ou DFS) donne aussi un arbre couvrant. On garde l'arête par laquelle on découvre chaque sommet.",
      ],
      graphs: [W],
      example: {
        prompt:
          "Pourquoi l'algorithme « en enlevant » s'arrête-t-il sur un arbre couvrant ?",
        steps: [
          "Il s'arrête, car le nombre d'arêtes diminue à chaque tour.",
          "Enlever une arête d'un cycle ne déconnecte pas le graphe (on contourne par le reste du cycle).",
          "À la fin, il n'y a plus de cycle. Le graphe est connexe, acyclique et a tous les sommets.",
          "C'est un arbre couvrant.",
        ],
      },
    },
    [
      vf(
        "Un graphe non connexe peut avoir un arbre couvrant.",
        false,
        "Un arbre est connexe. S'il couvre tous les sommets, il relie tout, donc G serait connexe.",
      ),
      num(
        "Combien d'arêtes a un arbre couvrant du graphe pondéré ?",
        5,
        "6 sommets, donc 6 − 1 = 5 arêtes.",
        show(W),
      ),
      vf(
        "Dans un graphe G à n sommets, un sous-graphe acyclique à n − 1 arêtes qui garde tous les sommets est un arbre couvrant.",
        true,
        "Acyclique et n − 1 arêtes donne connexe (jamais deux sans trois). Il couvre tous les sommets.",
      ),
      vf(
        "Une chaîne élémentaire de longueur n − 1 dans un graphe à n sommets est un arbre couvrant.",
        true,
        "Elle passe par n sommets distincts, donc tous. C'est un chemin, connexe et sans cycle. On l'appelle une chaîne hamiltonienne.",
      ),
      qcm(
        "Lemme utilisé. Si e est une arête d'un cycle d'un graphe connexe G, alors G − e est…",
        ["connexe", "non connexe", "un arbre", "sans cycle"],
        0,
        "Une chaîne qui utilisait e peut faire le tour par le reste du cycle.",
      ),
      num(
        "Combien d'arbres couvrants a le cycle C_{6} ?",
        6,
        "On doit enlever exactement une arête (6 − 5 = 1). Il y a 6 choix.",
      ),
    ],
  ),

  lesson(
    "tr-kruskal",
    "kruskal",
    "L'algorithme de Kruskal",
    {
      points: [
        "Problème. Dans un graphe connexe pondéré, trouver un arbre couvrant de poids total minimum (ACPM, en anglais MST).",
        "Kruskal. Trier les arêtes par poids croissant. Les prendre une à une. Garder l'arête si elle ne crée pas de cycle avec celles déjà gardées. Sinon la jeter.",
        "On peut s'arrêter dès qu'on a gardé n − 1 arêtes.",
        "Une arête crée un cycle si ses deux extrémités sont déjà dans la même composante de ce qu'on a gardé.",
        "Rédaction attendue. Rappeler le principe, puis un tableau avec, à chaque ligne, l'ensemble T courant, l'arête examinée, son poids, et « cycle ? » (en citant le cycle pour les premiers). Conclure avec les arêtes et le poids total.",
        "C'est un algorithme glouton. Il fait le meilleur choix immédiat sans jamais revenir en arrière.",
      ],
      graphs: [W],
      example: {
        prompt: "Kruskal sur le graphe pondéré.",
        steps: [
          "Ordre des arêtes. EF 1, AD 2, CF 3, AB 4, BE 5, BC 6, DE 7, BF 8.",
          "EF (1). Pas de cycle, on garde. T = {EF}.",
          "AD (2). On garde. T = {EF, AD}.",
          "CF (3). On garde. T = {EF, AD, CF}.",
          "AB (4). On garde. T = {EF, AD, CF, AB}.",
          "BE (5). B est avec A, D. E est avec F, C. Composantes différentes, on garde. 5 arêtes = n − 1, on s'arrête.",
          "Poids 1 + 2 + 3 + 4 + 5 = 15.",
        ],
      },
    },
    [
      ordre(
        "Dans quel ordre Kruskal examine-t-il les arêtes ?",
        ["EF (1)", "AD (2)", "CF (3)", "AB (4)", "BE (5)", "BC (6)"],
        "Par poids croissant.",
        show(W),
      ),
      num(
        "Poids de l'arbre couvrant minimum ?",
        15,
        "1 + 2 + 3 + 4 + 5 = 15.",
        show(W),
      ),
      vf(
        "Si on continuait après BE, l'arête BC (6) serait gardée.",
        false,
        "B et C sont déjà reliés par B, E, F, C. Ajouter BC fermerait le cycle B, E, F, C, B.",
        show(MST),
      ),
      mot(
        "Quel cycle ferait l'arête DE (7) ? Donner les sommets dans l'ordre, par exemple « D, A, B, E ».",
        ["D, A, B, E", "D A B E", "DABE", "E, B, A, D", "EBAD", "E B A D"],
        "Dans l'arbre, D est relié à E par D, A, B, E. Avec DE, cela forme le cycle D, A, B, E, D.",
        show(MST),
      ),
      aretes(
        "Donner les arêtes de l'arbre couvrant minimum.",
        "EF, AD, CF, AB, BE",
        "Les 5 arêtes gardées par Kruskal.",
        show(W),
      ),
      qcm(
        "Kruskal examine une arête dont les deux extrémités sont dans la même composante de T. Que fait-il ?",
        [
          "Il la rejette",
          "Il la garde",
          "Il s'arrête",
          "Il recommence au début",
        ],
        0,
        "Elle fermerait un cycle. Un arbre n'a pas de cycle.",
      ),
      vf(
        "L'arbre couvrant de poids minimum est toujours unique.",
        false,
        "Si plusieurs arêtes ont le même poids, plusieurs arbres peuvent avoir le même poids minimum. Il est unique quand tous les poids sont différents.",
      ),
      vf(
        "Pour un arbre couvrant de poids maximum, on peut lancer Kruskal en triant les arêtes par poids décroissant.",
        true,
        "Cela revient à chercher un arbre de poids minimum avec les poids −w. Le même raisonnement marche.",
      ),
    ],
  ),

  lesson(
    "tr-unionfind",
    "unionfind",
    "Union-Find, détecter les cycles vite",
    {
      points: [
        "Union-Find gère une partition (les composantes de T). Chaque classe est un arbre enraciné, sa racine est son représentant.",
        "construire(S). Chaque élément est seul, parent(x) = x, rank(x) = 0.",
        "find(x). On remonte les parents jusqu'à la racine (le seul sommet qui est son propre parent).",
        "union(x, y). On relie les deux racines. Celle de plus petit rang devient fille de l'autre. À égalité, on choisit, et le rang du nouveau parent augmente de 1.",
        "Avec les rangs, la hauteur reste au plus log_{2}(n). find et union coûtent O(log n).",
        "Kruskal avec Union-Find. On garde xy si find(x) ≠ find(y), puis on fait union(x, y). Coût total O(m log m) = O(m log n), dominé par le tri.",
      ],
      example: {
        prompt:
          "Éléments 1 à 4. On fait union(1, 2), puis union(3, 4), puis union(1, 3). À égalité, la racine du premier argument devient parent. Donner les parents et les rangs.",
        steps: [
          "union(1, 2). Racines 1 et 2, rangs 0 et 0. parent(2) = 1, rank(1) = 1.",
          "union(3, 4). parent(4) = 3, rank(3) = 1.",
          "union(1, 3). Racines 1 et 3, rangs 1 et 1. parent(3) = 1, rank(1) = 2.",
          "find(4) remonte 4, 3, 1. Le représentant est 1.",
        ],
      },
    },
    [
      mot(
        "Avec l'exemple ci-dessus, que renvoie find(4) ?",
        ["1"],
        "4 a pour parent 3, qui a pour parent 1, qui est son propre parent.",
      ),
      num(
        "Rang de la racine 1 à la fin de l'exemple ?",
        2,
        "Deux unions entre racines de même rang, à chaque fois le rang de 1 augmente.",
      ),
      qcm(
        "Dans Kruskal, quand garde-t-on l'arête xy ?",
        [
          "Si find(x) ≠ find(y)",
          "Si find(x) = find(y)",
          "Si x < y",
          "Toujours",
        ],
        0,
        "Représentants différents, x et y sont dans des composantes différentes. L'arête ne crée pas de cycle.",
      ),
      mot(
        "Complexité de Kruskal avec Union-Find ?",
        ["O(m log m)", "O(m log n)", "m log m", "m log n"],
        "Le tri coûte O(m log m). Les m appels à find et union coûtent O(m log n). Comme m ≤ n^{2}, log m ≤ 2 log n, les deux sont pareils.",
        { placeholder: "Ex. O(n^2)" },
      ),
      vf(
        "Si rank(x) = k, l'arbre de racine x a au moins 2^{k} sommets.",
        true,
        "Le rang passe de k à k + 1 seulement en fusionnant deux arbres de rang k, qui ont chacun au moins 2^{k} sommets. 2^{k} + 2^{k} = 2^{k+1}.",
      ),
      qcm(
        "Pourquoi cette propriété donne-t-elle une hauteur au plus log_{2}(n) ?",
        [
          "2^{rang} ≤ n, donc rang ≤ log_{2}(n)",
          "Parce que n est une puissance de 2",
          "Parce qu'on trie les arêtes",
          "Parce que chaque find coupe l'arbre en deux",
        ],
        0,
        "Un arbre ne peut pas avoir plus de n sommets. Donc 2^{k} ≤ n, soit k ≤ log_{2}(n). Le rang majore la hauteur.",
      ),
    ],
  ),

  lesson(
    "tr-prim",
    "prim",
    "Propriété de coupe et algorithme de Prim",
    {
      points: [
        "Une coupe (S, V \\ S) sépare les sommets en deux groupes. Son cocycle est l'ensemble des arêtes qui ont un bout de chaque côté.",
        "Une arête légère d'une coupe est une arête du cocycle de poids minimum.",
        "Propriété de coupe. Si A est contenu dans un ACPM, et si aucune arête de A ne traverse la coupe, alors A plus une arête légère de la coupe est encore contenu dans un ACPM.",
        "Kruskal et Prim sont deux façons de choisir la coupe.",
        "Prim. On part d'un sommet. À chaque étape, on ajoute l'arête la plus légère qui relie un sommet déjà atteint à un sommet pas encore atteint. L'arbre grandit d'un seul tenant.",
        "Différence. Kruskal garde une forêt qui se rejoint petit à petit. Prim garde un seul arbre qui grossit.",
      ],
      graphs: [W],
      example: {
        prompt: "Prim depuis A sur le graphe pondéré.",
        steps: [
          "Atteints {A}. Arêtes sortantes AB 4, AD 2. On prend AD.",
          "Atteints {A, D}. AB 4, DE 7. On prend AB.",
          "Atteints {A, B, D}. BC 6, BE 5, BF 8, DE 7. On prend BE.",
          "Atteints {A, B, D, E}. BC 6, BF 8, EF 1. On prend EF.",
          "Atteints {A, B, D, E, F}. BC 6, CF 3. On prend CF.",
          "Même arbre que Kruskal, poids 15.",
        ],
      },
    },
    [
      ordre(
        "Dans quel ordre Prim (départ A) ajoute-t-il les arêtes ?",
        ["AD", "AB", "BE", "EF", "CF"],
        "À chaque étape, la plus légère des arêtes qui sortent de l'ensemble déjà atteint.",
        show(W),
      ),
      qcm(
        "Arête légère de la coupe S = {A, D} ?",
        ["AB (4)", "AD (2)", "DE (7)", "EF (1)"],
        0,
        "Le cocycle de {A, D} contient AB (4) et DE (7). AD est à l'intérieur, EF est de l'autre côté.",
        show(W),
      ),
      vf(
        "Prim et Kruskal donnent toujours un arbre de même poids.",
        true,
        "Les deux donnent un arbre couvrant de poids minimum. Les arbres peuvent différer s'il y a des égalités de poids, mais le poids est le même.",
      ),
      vf(
        "Au milieu de Prim, les arêtes choisies forment toujours un seul arbre.",
        true,
        "On ajoute toujours une arête qui touche l'arbre déjà construit.",
      ),
      vf(
        "Au milieu de Kruskal, les arêtes choisies forment toujours un seul arbre.",
        false,
        "Ici après EF, AD, CF, on a deux morceaux, {E, F, C} et {A, D}. C'est une forêt.",
        show(W),
      ),
      ordre(
        "Remettre dans l'ordre la preuve de la propriété de coupe (T est un ACPM qui contient A, uv est légère).",
        [
          "Si T contient uv, c'est fini",
          "Sinon T + uv contient un cycle, qui traverse la coupe une autre fois par une arête e′",
          "uv est légère, donc w(uv) ≤ w(e′)",
          "T′ = T + uv − e′ est un arbre couvrant de poids ≤ w(T)",
          "Donc T′ est aussi un ACPM, et il contient A et uv",
        ],
        "On échange une arête du cycle contre l'arête légère, sans augmenter le poids.",
      ),
    ],
  ),

  lesson(
    "tr-exam",
    "exam",
    "Exercice type. Relier les îles au moindre coût",
    {
      points: [
        "Énoncé. Un archipel de 5 îles P, Q, R, S, T. On peut construire des ponts ou des lignes de ferry, chacun avec un coût. On veut pouvoir aller de toute île à toute autre (éventuellement en passant par d'autres), pour un coût total minimum.",
        "Ponts possibles. P-Q 6, Q-R 3, R-S 8, P-T 5. Ferries possibles. P-R 4, Q-S 9, S-T 7, Q-R 2.",
        "Modélisation. Sommets = les îles. Une arête entre deux îles si un pont ou un ferry est possible. Poids = le coût le plus faible des deux s'il y a les deux.",
        "Problème. Arbre couvrant de poids minimum (on veut relier tout le monde, et un cycle serait une dépense inutile).",
        "Résolution. Kruskal, avec le tableau. Conclure en traduisant chaque arête en pont ou ferry.",
      ],
      graphs: [ISLANDS],
    },
    [
      qcm(
        "Entre Q et R, on a un pont à 3 et un ferry à 2. Quel poids mettre sur l'arête QR ?",
        ["2", "3", "5", "2,5"],
        0,
        "Une seule liaison suffit. On garde la moins chère, le ferry à 2.",
      ),
      qcm(
        "Pourquoi cherche-t-on un arbre ?",
        [
          "Il faut tout relier (connexe), et une liaison qui ferme un cycle ne sert à rien et coûte",
          "Parce que les îles sont en ligne",
          "Parce qu'on veut un cycle hamiltonien",
          "Parce que le graphe est biparti",
        ],
        0,
        "Connexe et sans cycle, c'est un arbre. Couvrant, car toutes les îles doivent être reliées.",
      ),
      ordre(
        "Kruskal. Dans quel ordre examine-t-on les arêtes ?",
        ["QR (2)", "PR (4)", "PT (5)", "PQ (6)", "ST (7)"],
        "Tri par coût croissant.",
        show(ISLANDS),
      ),
      vf(
        "L'arête PQ (6) est gardée.",
        false,
        "Après QR, PR, PT, les îles P et Q sont déjà reliées par P, R, Q. PQ fermerait le cycle P, Q, R.",
        show(ISLANDS),
      ),
      num("Coût total minimum ?", 18, "QR 2 + PR 4 + PT 5 + ST 7 = 18.", {
        ...show(ISLANDS),
        steps: [
          "QR (2), gardée.",
          "PR (4), gardée.",
          "PT (5), gardée.",
          "PQ (6), cycle P, R, Q. Rejetée.",
          "ST (7), S est seul, gardée. 4 arêtes = 5 − 1, on s'arrête.",
          "2 + 4 + 5 + 7 = 18.",
        ],
      }),
      num(
        "Combien de ferries faut-il mettre en place ?",
        3,
        "QR (ferry à 2), PR (ferry), ST (ferry). PT est un pont.",
      ),
    ],
  ),
];
