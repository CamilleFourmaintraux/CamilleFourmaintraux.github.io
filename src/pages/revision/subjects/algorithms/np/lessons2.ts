import type { Lesson } from "../../../practice/types";
import { lesson, mot, num, ordre, qcm, vf } from "../../maths/build";
import { ens, fig, show } from "../draw";

/** The four-step method, first reductions, gadgets, false proofs, co-NP, exam. */

const HOUSE = fig(
  { a: [1, 0], b: [0, 1], c: [2, 1], d: [0, 2.5], e: [2, 2.5] },
  "a-b, a-c, b-c, b-d, c-e, d-e",
  { name: "Graphe G" },
);

/** 3-SAT to Clique on F = (x ∨ y) ∧ (¬x ∨ z) ∧ (¬y ∨ ¬z). */
const CLAUSES = fig(
  {
    x: [0, 0],
    y: [0, 1.6],
    "¬x": [2.6, -0.6],
    z: [4.2, -0.6],
    "¬y": [2.6, 2.4],
    "¬z": [4.2, 2.4],
  },
  "x-z, y-¬x, y-z, x-¬y, x-¬z, y-¬z, ¬x-¬y, ¬x-¬z, z-¬y",
  { name: "Graphe construit à partir de F", ringed: ["x", "z", "¬y"] },
);

/** Directed triangle, then the undirected graph of the triplet construction. */
const DTRI = fig({ a: [1, 0], b: [2, 1.6], c: [0, 1.6] }, "a>b, b>c, c>a", {
  name: "H orienté",
});
const TRIPLETS = fig(
  {
    a1: [0, 0],
    a2: [1.2, 0],
    a3: [2.4, 0],
    b1: [3.6, 1],
    b2: [3.6, 2.2],
    b3: [3.6, 3.4],
    c1: [2.4, 4.4],
    c2: [1.2, 4.4],
    c3: [0, 4.4],
  },
  "a1-a2, a2-a3, b1-b2, b2-b3, c1-c2, c2-c3, a3-b1, b3-c1, c3-a1",
  { name: "G construit" },
);

export const LESSONS_PROOFS: Lesson[] = [
  lesson(
    "np-method",
    "method",
    "La méthode en 4 étapes",
    {
      points: [
        "Pour montrer que Nouveau est NP-complet.",
        "Étape 1, Nouveau est dans NP. Donner le certificat, les vérifications, leur coût polynomial, et « certificat accepté si et seulement si instance positive ».",
        "Étape 2, choisir un problème Dur, NP-difficile, dans le catalogue. Le choisir proche de Nouveau (graphes avec graphes, nombres avec nombres).",
        "Étape 3, construction. Pour une instance quelconque I_{dur}, construire I_{nouveau}. Dire pourquoi c'est polynomial (en temps et en taille).",
        "Étape 4, équivalence. Si I_{dur} est Oui, alors I_{nouveau} est Oui. Puis si I_{nouveau} est Oui, alors I_{dur} est Oui.",
        "Conclure. Nouveau est NP-difficile (étapes 2 à 4) et dans NP (étape 1), donc NP-complet.",
        "Astuce pour l'étape 4. Dans chaque sens, on part d'une solution (une clique, une affectation, un cycle) et on fabrique une solution de l'autre instance.",
      ],
    },
    [
      ordre(
        "Remettre dans l'ordre les étapes de la méthode.",
        [
          "Montrer que Nouveau est dans NP (vérifieur)",
          "Choisir un problème Dur NP-difficile connu",
          "Construire en temps polynomial une instance de Nouveau à partir d'une instance quelconque de Dur",
          "Prouver I_{dur} Oui implique I_{nouveau} Oui",
          "Prouver I_{nouveau} Oui implique I_{dur} Oui",
          "Conclure que Nouveau est NP-complet",
        ],
        "C'est l'ordre rappelé en tête de l'examen.",
      ),
      qcm(
        "Quelles étapes prouvent que Nouveau est NP-difficile ?",
        [
          "Les étapes 2, 3 et 4",
          "L'étape 1",
          "Les étapes 1 et 2",
          "Seulement l'étape 4",
        ],
        0,
        "L'étape 1 donne l'appartenance à NP. Les étapes 2 à 4 forment la réduction.",
      ),
      vf(
        "À l'étape 3, on peut choisir une instance de Dur particulière qui nous arrange.",
        false,
        "L'instance de départ est quelconque. Sinon la boîte noire ne résoudrait qu'un cas particulier de Dur.",
      ),
      vf(
        "À l'étape 3, on peut construire une instance de Nouveau particulière, avec une forme spéciale.",
        true,
        "Oui, on fabrique l'instance de Nouveau comme on veut. Il suffit que Nouveau sache traiter ce cas, ce qui est automatique.",
      ),
      qcm(
        "Pour montrer qu'un problème sur les graphes (trouver une structure de taille ≥ k) est NP-difficile, quel problème réduire en premier réflexe ?",
        ["Clique ou Stable", "Subset-Sum", "SAT", "2-Coloration"],
        0,
        "Un problème proche donne une réduction simple. 2-Coloration est dans P, il ne prouve rien.",
      ),
      vf(
        "Si l'on oublie l'étape 1, on a seulement prouvé que le problème est NP-difficile.",
        true,
        "NP-complet = NP-difficile + dans NP. Sans l'étape 1, il manque la moitié.",
      ),
    ],
  ),

  lesson(
    "np-first",
    "first",
    "Premières réductions. Stable, Clique, Transversal",
    {
      points: [
        "Clique ≼ Stable. Une clique de G est un stable du complémentaire. (G, k) devient (complémentaire de G, k).",
        "Stable ≼ Couverture par sommets. S est un stable si et seulement si V \\ S est un transversal. (G, k) devient (G, n − k).",
        "Ces réductions changent très peu l'instance. Elles sont polynomiales (le complémentaire se construit en O(n^{2})).",
        "Équivalence. On montre les deux sens, même quand ils semblent évidents.",
      ],
      graphs: [HOUSE],
      example: {
        prompt: "Montrer que Couverture par sommets est NP-complet.",
        steps: [
          "Dans NP. Certificat, un ensemble C de sommets. On vérifie |C| ≤ k et que chaque arête a un bout dans C. Temps O(n + m). Un C accepté existe si et seulement si l'instance est positive.",
          "On réduit Stable, qui est NP-complet.",
          "Construction. À partir de (G, k), instance de Stable, on construit (G, n − k). Temps O(1) en plus de la copie de G.",
          "Sens direct. Soit S un stable de taille ≥ k. Une arête sans bout dans V \\ S aurait ses deux bouts dans S, impossible pour un stable. Donc V \\ S est un transversal, de taille ≤ n − k.",
          "Réciproque. Si C est un transversal de taille ≤ n − k, alors V \\ C est un stable (une arête dans V \\ C ne serait pas couverte). Sa taille est ≥ k.",
          "Donc Couverture par sommets est NP-difficile, et dans NP, donc NP-complet.",
        ],
      },
    },
    [
      num(
        "On réduit Stable à Couverture. L'instance de Stable est (G, 3) avec G à 10 sommets. Quel seuil pour Couverture ?",
        7,
        "n − k = 10 − 3 = 7.",
      ),
      vf(
        "Dans le graphe G, {a, d} est un stable, donc {b, c, e} est un transversal.",
        true,
        "V \\ {a, d} = {b, c, e}. On vérifie ab, ac, bc, bd, ce, de, toutes touchent b, c ou e.",
        show(HOUSE),
      ),
      qcm(
        "Clique ≼ Stable. Que devient l'instance (G, k) de Clique ?",
        [
          "(le complémentaire de G, k)",
          "(G, n − k)",
          "(G, k)",
          "(le complémentaire de G, n − k)",
        ],
        0,
        "Une clique de G est un stable du complémentaire, de même taille.",
      ),
      vf(
        "La réduction Clique ≼ Stable est polynomiale.",
        true,
        "Le complémentaire se calcule en O(n^{2}), en regardant chaque paire de sommets.",
      ),
      qcm(
        "Pour le sens réciproque de Stable ≼ Couverture, on part de…",
        [
          "un transversal C de taille ≤ n − k, et on montre que V \\ C est un stable de taille ≥ k",
          "un stable S de taille ≥ k",
          "une clique de taille k",
          "une coloration",
        ],
        0,
        "Réciproque = on suppose l'instance construite positive, et on montre que celle de départ l'est.",
      ),
      vf(
        "On pourrait aussi réduire Couverture à Stable avec la même idée.",
        true,
        "(G, k) devient (G, n − k). Les deux problèmes sont équivalents, chacun se réduit à l'autre.",
      ),
    ],
  ),

  lesson(
    "np-tsp",
    "first",
    "Réductions vers TSP et vers Deux-Cliques",
    {
      points: [
        "Cycle Hamiltonien ≼ TSP. À partir de G (n sommets), on construit K_{n}. Poids 1 sur les arêtes qui étaient dans G, 2 sur les autres. Seuil k = n.",
        "Pourquoi. Un cycle hamiltonien de K_{n} a n arêtes, chacune de poids au moins 1. Il pèse n exactement quand il n'utilise que des arêtes de poids 1, c'est-à-dire des arêtes de G.",
        "Clique ≼ Deux-Cliques. À partir de (G, k), on construit G′ = deux copies disjointes de G, et on garde k.",
        "Pourquoi. Une clique de taille k dans G donne une clique dans chaque copie. Inversement, une clique de G′ est dans une seule copie (aucune arête entre les copies), donc c'est une clique de G.",
        "Les deux constructions sont polynomiales (n^{2} arêtes au plus pour K_{n}, deux fois la taille de G pour G′).",
      ],
    },
    [
      num(
        "G a 6 sommets. Quel seuil k pour l'instance de TSP construite ?",
        6,
        "k = n. Un cycle hamiltonien a n arêtes, toutes de poids 1 s'il reste dans G.",
      ),
      num(
        "G a 5 sommets. Un cycle hamiltonien de K_{5} utilise 4 arêtes de G et 1 arête hors de G. Quel est son poids ?",
        6,
        "4 × 1 + 1 × 2 = 6 > 5. Ce cycle ne prouve rien.",
      ),
      vf(
        "Si G a un cycle hamiltonien, alors l'instance de TSP construite a un cycle de poids ≤ n.",
        true,
        "On prend le même cycle. Il n'utilise que des arêtes de G, de poids 1. Poids total n.",
      ),
      vf(
        "Dans la réduction vers TSP, on pourrait mettre le poids 0 sur les arêtes de G et 1 sur les autres, avec k = 0.",
        true,
        "Un cycle de poids ≤ 0 n'utilise que des arêtes de poids 0, donc de G. L'équivalence marche aussi.",
      ),
      vf(
        "Dans Clique ≼ Deux-Cliques, une clique de G′ peut avoir des sommets dans les deux copies.",
        false,
        "Il n'y a aucune arête entre les deux copies. Deux sommets de copies différentes ne sont pas voisins.",
      ),
      qcm(
        "Pourquoi garder le même k dans Clique ≼ Deux-Cliques ?",
        [
          "Chaque copie contient une clique de taille k si et seulement si G en contient une",
          "Parce que G′ a 2n sommets",
          "Il faudrait prendre 2k",
          "Il faudrait prendre k/2",
        ],
        0,
        "Deux cliques disjointes de taille ≥ k dans G′, ce sont des cliques de taille ≥ k de G (une par copie).",
      ),
      vf(
        "3-Coloration ≼ 4-Coloration en ajoutant à G un sommet u relié à tous les autres.",
        true,
        "u doit avoir une couleur à lui seul. Le reste doit donc tenir en 3 couleurs. G est 3-colorable si et seulement si G + u est 4-colorable.",
        {
          steps: [
            "Sens direct. Une 3-coloration de G, plus la couleur 4 pour u.",
            "Réciproque. Dans une 4-coloration de G + u, la couleur de u n'apparaît nulle part ailleurs (u voit tout). Les autres sommets utilisent au plus 3 couleurs.",
          ],
        },
      ),
    ],
  ),

  lesson(
    "np-gadget",
    "gadgets",
    "Gadgets. 3-SAT vers Clique",
    {
      points: [
        "Un gadget est un petit morceau d'instance qui représente une variable ou une clause.",
        "3-SAT ≼ Clique. Pour chaque clause C_{i}, un groupe V_{i} avec un sommet par littéral de la clause.",
        "On relie deux sommets s'ils sont dans des groupes différents et ne sont pas contradictoires (pas x et ¬x). Aucune arête dans un même groupe.",
        "Seuil k = m, le nombre de clauses.",
        "Sens direct. Une affectation vraie. Dans chaque clause, on prend un littéral vrai. Deux littéraux vrais ne sont jamais contradictoires, ils forment une clique de taille m.",
        "Réciproque. Une clique de taille m a exactement un sommet par groupe (les groupes sont des stables). On met à Vrai les littéraux choisis. C'est cohérent car x et ¬x ne sont pas reliés. Chaque clause a un littéral vrai.",
      ],
      graphs: [CLAUSES],
      example: {
        prompt: "F = (x ∨ y) ∧ (¬x ∨ z) ∧ (¬y ∨ ¬z). Lire la clique entourée.",
        steps: [
          "Groupes {x, y}, {¬x, z}, {¬y, ¬z}. m = 3, donc k = 3.",
          "La clique {x, z, ¬y} prend un sommet par groupe.",
          "On met x = Vrai, z = Vrai, y = Faux.",
          "Chaque clause a un littéral vrai. F est satisfaite.",
        ],
      },
    },
    [
      num(
        "Combien de sommets a le graphe construit ?",
        6,
        "Un par littéral de chaque clause. 2 + 2 + 2 = 6.",
        show(CLAUSES),
      ),
      num("Quel seuil k ?", 3, "k = m = 3 clauses.", show(CLAUSES)),
      vf(
        "Il y a une arête entre x et ¬x.",
        false,
        "Ce sont deux littéraux contradictoires.",
        show(CLAUSES),
      ),
      vf(
        "Il y a une arête entre x et y.",
        false,
        "Ils sont dans le même groupe (la même clause).",
        show(CLAUSES),
      ),
      num(
        "Combien d'arêtes a le graphe ?",
        9,
        "3 paires de groupes × 4 paires de sommets = 12, moins 3 paires contradictoires (x/¬x, y/¬y, z/¬z).",
        show(CLAUSES),
      ),
      ens(
        "Donner une autre clique de taille 3 (un sommet par groupe).",
        ["y, ¬x, ¬z"],
        "y, ¬x, ¬z. Ni y/¬y, ni x/¬x, ni z/¬z. Affectation y = Vrai, x = Faux, z = Faux, qui satisfait bien F.",
        { ...show(CLAUSES), placeholder: "Ex. x, z, ¬y" },
      ),
      qcm(
        "Pourquoi une clique de taille m a-t-elle exactement un sommet par groupe ?",
        [
          "Chaque groupe est un stable, donc la clique a au plus un sommet par groupe, et il y a m groupes",
          "Parce que k = m",
          "Parce que le graphe est biparti",
          "Parce que chaque clause a 3 littéraux",
        ],
        0,
        "Deux sommets d'un même groupe ne sont pas reliés. Une clique en prend au plus un, et il en faut m au total.",
      ),
    ],
  ),

  lesson(
    "np-hamgadget",
    "gadgets",
    "Gadgets. Du circuit au cycle hamiltonien",
    {
      points: [
        "Circuit Hamiltonien (orienté) ≼ Cycle Hamiltonien (non orienté).",
        "Chaque sommet v de H devient trois sommets v_{1}, v_{2}, v_{3}, reliés en chaîne v_{1} – v_{2} – v_{3}.",
        "Chaque arc u → v de H devient l'arête u_{3} – v_{1}. « On sort par 3, on entre par 1 ».",
        "Sens direct. Le circuit a → b → … donne le cycle a_{1}, a_{2}, a_{3}, b_{1}, b_{2}, b_{3}, …",
        "Réciproque. v_{2} n'a que deux voisins, v_{1} et v_{3}. Un cycle hamiltonien passe donc par v_{1}, v_{2}, v_{3} d'affilée. Et comme les arêtes entre triplets vont toujours d'un « 3 » vers un « 1 », tous les triplets sont parcourus dans le même sens. On lit le circuit de H.",
        "Le simple « oubli des orientations » ne marche pas. Un cycle non orienté peut emprunter des arcs à contresens.",
      ],
      graphs: [DTRI, TRIPLETS],
    },
    [
      num(
        "H a 7 sommets et 12 arcs. Combien de sommets a G ?",
        21,
        "3 par sommet de H. 3 × 7 = 21.",
      ),
      num(
        "H a 7 sommets et 12 arcs. Combien d'arêtes a G ?",
        26,
        "2 par triplet (v_{1}v_{2} et v_{2}v_{3}) et 1 par arc. 2 × 7 + 12 = 26.",
      ),
      vf(
        "Dans G, le sommet b_{2} a exactement deux voisins.",
        true,
        "b_{1} et b_{3}. C'est ce qui force à traverser le triplet d'un coup.",
        show(TRIPLETS),
      ),
      ordre(
        "Cycle hamiltonien de G qui correspond au circuit a → b → c → a. Remettre dans l'ordre à partir de a_{1}.",
        ["a1", "a2", "a3", "b1", "b2", "b3", "c1", "c2", "c3"],
        "On traverse chaque triplet de 1 à 3, puis on suit l'arc vers le triplet suivant.",
        show(TRIPLETS),
      ),
      vf(
        "Si on se contente d'oublier les orientations de H, on obtient une réduction correcte.",
        false,
        "Contre-exemple. H avec les arcs a → b, b → c et a → c. Sans les orientations, c'est un triangle, qui est hamiltonien. Mais H n'a pas de circuit hamiltonien, car aucun arc n'entre en a.",
      ),
    ],
  ),

  lesson(
    "np-traps",
    "traps",
    "Débusquer les fausses preuves",
    {
      points: [
        "Erreur 1, mauvais sens. Réduire Nouveau vers un problème connu ne prouve rien sur la difficulté de Nouveau.",
        "Erreur 2, certificat trop gros. La liste de toutes les colorations ou de tous les sous-ensembles est exponentielle.",
        "Erreur 3, certificat qui n'existe pas toujours. Pour chaque instance positive, il doit exister un certificat accepté.",
        "Erreur 4, un seul sens de l'équivalence. Il faut les deux.",
        "Erreur 5, construction exponentielle. Créer un sommet par sous-ensemble, ou k copies quand k est grand.",
        "Erreur 6, « sans perte de généralité » injustifié. Il faut vérifier que les autres cas se traitent vraiment pareil.",
        "Erreur 7, gadget cassé. Vérifier sur un petit exemple que l'instance construite peut être positive.",
      ],
    },
    [
      qcm(
        "« Couplage parfait est NP-difficile, car on le réduit à SAT. » Où est l'erreur ?",
        [
          "Mauvais sens. Il faudrait réduire SAT vers Couplage parfait (et c'est impossible si P ≠ NP, car Couplage parfait est dans P)",
          "SAT n'est pas NP-complet",
          "Il manque le certificat",
          "Aucune erreur",
        ],
        0,
        "Réduire un problème vers SAT montre qu'il est au plus aussi dur que SAT, rien de plus.",
      ),
      qcm(
        "« Non-biparti est dans NP. Certificat, un triangle. » Où est l'erreur ?",
        [
          "Un graphe non biparti n'a pas forcément de triangle (C_{5}). Certaines instances positives n'ont aucun certificat accepté",
          "Un triangle est trop gros",
          "Vérifier un triangle n'est pas polynomial",
          "Aucune erreur",
        ],
        0,
        "Le bon certificat est un cycle impair, que tout graphe non biparti possède.",
      ),
      qcm(
        "« χ(G) > 3 est dans NP. Certificat, la liste des 3^{n} façons de colorer G, chacune avec une arête fautive. » Où est l'erreur ?",
        [
          "Le certificat a une taille exponentielle",
          "Il faudrait 4^{n} colorations",
          "Il manque une clique",
          "Aucune erreur",
        ],
        0,
        "3^{n} n'est pas polynomial. On ne sait d'ailleurs pas si ce problème est dans NP.",
      ),
      vf(
        "« Pour réduire Clique, on construit un sommet pour chaque sous-ensemble de k sommets de G. » Cette construction est polynomiale.",
        false,
        "Il y a C(n, k) sous-ensembles, ce qui peut être exponentiel (k = n/2).",
      ),
      qcm(
        "Une réduction de 3-SAT vers 3-Coloration met, pour chaque clause, un triangle dont les trois sommets sont tous reliés à un même sommet B. Que se passe-t-il ?",
        [
          "Le triangle plus B forme un K_{4}, le graphe n'est jamais 3-colorable. L'équivalence est fausse",
          "Rien, la réduction est correcte",
          "Le graphe est biparti",
          "Le graphe n'a pas de triangle",
        ],
        0,
        "On vérifie toujours sur un exemple que la construction peut donner Oui. Ici, jamais.",
      ),
      vf(
        "« Si l'instance construite est positive, l'instance de départ l'est aussi. » Cela suffit pour l'étape 4.",
        false,
        "Il manque le sens direct. Les deux sens sont exigés.",
      ),
      qcm(
        "On réduit Subset-Sum en ajoutant deux nombres a et b. Dans la réciproque, on écrit « sans perte de généralité, a et b sont dans deux parts différentes ». Que faut-il vérifier ?",
        [
          "Que le cas où a et b sont du même côté est vraiment impossible ou se traite pareil",
          "Rien, c'est toujours permis",
          "Que a = b",
          "Que la somme est paire",
        ],
        0,
        "« Sans perte de généralité » ne sert qu'à échanger des rôles symétriques. Si un cas est différent, il faut le traiter.",
      ),
    ],
  ),

  lesson(
    "np-conp",
    "conp",
    "co-NP",
    {
      points: [
        "NP. Quand la réponse est Oui, il existe un certificat court. Pour le Non, on ne demande rien.",
        "co-NP. Quand la réponse est Non, il existe un certificat court du Non.",
        "Exemple. Biparti est dans NP (certificat du Oui, une 2-coloration) et dans co-NP (certificat du Non, un cycle impair). Il est d'ailleurs dans P.",
        "Tautologie (« la formule est-elle vraie pour toute affectation ? ») est dans co-NP. Une affectation qui la rend fausse prouve le Non.",
        "On conjecture NP ≠ co-NP.",
        "Les certificats Oui et Non vus dans les cours. Flot (une coupe de même valeur), couplage biparti (un transversal de même taille), planarité (Kuratowski).",
      ],
    },
    [
      qcm(
        "Certificat du Non pour « G est-il biparti ? »",
        [
          "Un cycle impair",
          "Une 2-coloration",
          "Un arbre couvrant",
          "Un couplage",
        ],
        0,
        "Un cycle impair empêche toute 2-coloration.",
      ),
      vf(
        "Tautologie est dans co-NP.",
        true,
        "Une affectation qui rend la formule fausse est un certificat court du Non.",
      ),
      vf(
        "Un problème de P est à la fois dans NP et dans co-NP.",
        true,
        "On résout le problème sans certificat, aussi bien pour Oui que pour Non.",
      ),
      qcm(
        "Certificat du Non pour « le graphe est-il planaire ? »",
        [
          "Une subdivision de K_{5} ou de K_{3,3}",
          "Un dessin sans croisement",
          "Une 4-coloration",
          "Un cycle hamiltonien",
        ],
        0,
        "Kuratowski garantit qu'un graphe non planaire en contient une.",
      ),
    ],
  ),

  lesson(
    "np-exam1",
    "exam",
    "Exercice type. Chaîne hamiltonienne",
    {
      points: [
        "Problème Chaîne Hamiltonienne. Instance, un graphe G. Question, existe-t-il une chaîne élémentaire qui passe par tous les sommets ?",
        "On réduit Cycle Hamiltonien.",
        "Construction. On choisit un sommet v de G. On ajoute v′, relié aux mêmes voisins que v. On ajoute s relié seulement à v, et t relié seulement à v′.",
        "s et t ont degré 1. Une chaîne hamiltonienne de G′ commence forcément en s et finit en t.",
      ],
      example: {
        prompt: "Équivalence (résumé).",
        steps: [
          "Sens direct. Un cycle hamiltonien v, u_{1}, …, u_{n−1}, v de G. On remplace le retour vers v par v′. s, v, u_{1}, …, u_{n−1}, v′, t est une chaîne hamiltonienne de G′ (u_{n−1} est voisin de v, donc de v′).",
          "Réciproque. Une chaîne hamiltonienne de G′ va de s à t (degré 1). Elle s'écrit s, v, u_{1}, …, u_{n−1}, v′, t. u_{n−1} est voisin de v′, donc de v dans G. v, u_{1}, …, u_{n−1}, v est un cycle hamiltonien de G.",
        ],
      },
    },
    [
      ordre(
        "Remettre dans l'ordre la preuve d'appartenance à NP.",
        [
          "Certificat, un ordre des sommets",
          "Vérifier que chaque sommet apparaît une fois",
          "Vérifier que deux sommets consécutifs sont voisins",
          "C'est O(n + m), et un ordre est accepté si et seulement si une chaîne hamiltonienne existe",
        ],
        "Pas besoin de vérifier le retour au départ, c'est une chaîne.",
      ),
      num(
        "G a n = 8 sommets. Combien de sommets a G′ ?",
        11,
        "On ajoute v′, s et t. 8 + 3 = 11.",
      ),
      vf(
        "La construction est polynomiale.",
        true,
        "On ajoute 3 sommets et d(v) + 2 arêtes.",
      ),
      qcm(
        "Pourquoi une chaîne hamiltonienne de G′ commence-t-elle en s ?",
        [
          "s a degré 1, il ne peut être qu'à un bout de la chaîne",
          "Parce que s est le premier sommet",
          "Parce que s est relié à tout",
          "Ce n'est pas obligatoire",
        ],
        0,
        "Un sommet au milieu d'une chaîne utilise deux arêtes. s n'en a qu'une.",
      ),
      vf(
        "On aurait pu simplement ajouter s relié à v, sans v′ ni t.",
        false,
        "Une chaîne hamiltonienne partant de s pourrait finir sur un sommet non voisin de v, sans donner de cycle. v′ et t forcent la fin à être « à côté de v ».",
      ),
      qcm(
        "Quel problème réduit-on ?",
        [
          "Cycle Hamiltonien vers Chaîne Hamiltonienne",
          "Chaîne Hamiltonienne vers Cycle Hamiltonien",
          "TSP vers Cycle Hamiltonien",
          "SAT vers Chaîne Hamiltonienne directement",
        ],
        0,
        "Le problème connu (Cycle Hamiltonien) vers le nouveau (Chaîne Hamiltonienne).",
      ),
    ],
  ),

  lesson(
    "np-exam2",
    "exam",
    "Exercice type. Grand stable avec un sommet imposé",
    {
      points: [
        "Problème Stable-Avec. Instance, un graphe G, un sommet r de G et un entier k. Question, existe-t-il un stable de taille ≥ k qui contient r ?",
        "Écrire la preuve complète en 4 étapes. Chaque question ci-dessous en est un morceau.",
      ],
    },
    [
      qcm(
        "Étape 1. Quel certificat ?",
        ["Un ensemble S de sommets", "Une coloration", "Un cycle", "Rien"],
        0,
        "On vérifie r ∈ S, |S| ≥ k, et qu'aucune paire de S n'est une arête. O(n^{2}).",
      ),
      qcm(
        "Étape 2. Quel problème réduire ?",
        ["Stable", "Cycle Hamiltonien", "Subset-Sum", "2-Coloration"],
        0,
        "Le plus proche. Stable-Avec ressemble à Stable avec une contrainte en plus.",
      ),
      qcm(
        "Étape 3. À partir de (G, k), instance de Stable, quelle instance construire ?",
        [
          "G′ = G plus un nouveau sommet r isolé, et k′ = k + 1",
          "G′ = G, r quelconque, k′ = k",
          "G′ = complémentaire de G, k′ = k",
          "G′ = G plus un sommet r relié à tous, k′ = k",
        ],
        0,
        "r isolé peut toujours être ajouté à un stable, et il est imposé. On demande un de plus.",
      ),
      vf(
        "Avec « r quelconque de G et k′ = k », la réduction serait correcte.",
        false,
        "Un grand stable de G peut ne contenir aucun sommet r choisi (par exemple si r est le centre d'une étoile). On ne peut pas choisir r à l'aveugle.",
      ),
      ordre(
        "Étape 4, sens direct. Remettre dans l'ordre.",
        [
          "Soit S un stable de G de taille ≥ k",
          "r est isolé, donc S ∪ {r} est un stable de G′",
          "Il contient r et a une taille ≥ k + 1",
          "Donc (G′, r, k + 1) est positive",
        ],
        "On part d'une solution de l'instance de départ et on en fabrique une de l'instance construite.",
      ),
      ordre(
        "Étape 4, réciproque. Remettre dans l'ordre.",
        [
          "Soit S′ un stable de G′ contenant r, de taille ≥ k + 1",
          "S′ \\ {r} ne contient que des sommets de G",
          "C'est un stable de G (on a enlevé un sommet, il reste sans arête)",
          "Sa taille est ≥ k, donc (G, k) est positive",
        ],
        "Même schéma dans l'autre sens.",
      ),
      mot(
        "Conclusion. Stable-Avec est… (un mot)",
        ["NP-complet", "np-complet", "NP complet"],
        "Dans NP (étape 1) et NP-difficile (étapes 2 à 4).",
      ),
    ],
  ),
];
