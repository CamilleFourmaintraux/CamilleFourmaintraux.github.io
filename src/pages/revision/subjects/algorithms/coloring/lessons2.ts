import type { Lesson } from "../../../practice/types";
import { lesson, num, ordre, qcm, vf } from "../../maths/build";
import { ens, fig, show, withFig } from "../draw";

/** Greedy colouring, degeneracy, interval graphs, planar graphs, exam. */

const P4 = fig(
  { a: [0, 0], b: [1.5, 0], c: [3, 0], d: [4.5, 0] },
  "a-b, b-c, c-d",
  { name: "P_{4}" },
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

const INTERVALS = fig(
  { I1: [0, 0], I2: [1.8, 0], I3: [1.8, 1.8], I4: [3.6, 0.9] },
  "I1-I2, I2-I3, I2-I4, I3-I4",
  { name: "Graphe d'intervalles" },
);

const K4_PLANE = fig(
  { a: [1.2, 0], b: [0, 2.2], c: [2.4, 2.2], d: [1.2, 1.4] },
  "a-b, a-c, b-c, a-d, b-d, c-d",
  { name: "K_{4} dessiné sans croisement" },
);

const CONFLICTS = fig(
  {
    T3: [0, 0],
    T1: [1.8, 0],
    T2: [3.6, 0],
    T4: [0, 2],
    T6: [1.8, 2],
    T5: [3.6, 2],
  },
  "T1-T2, T1-T3, T1-T6, T2-T5, T2-T6, T3-T4, T4-T6, T5-T6",
  { name: "Graphe des conflits" },
);

export const LESSONS_ADVANCED: Lesson[] = [
  lesson(
    "co-greedy",
    "greedy",
    "L'algorithme glouton de coloration",
    {
      points: [
        "On fixe un ordre des sommets v_{1}, v_{2}, …, v_{n}.",
        "On colore v_{1} avec 1. Puis chaque v_{i} reçoit la plus petite couleur qui n'est pas déjà prise par un de ses voisins déjà colorés.",
        "Le glouton utilise au plus Δ + 1 couleurs, car un sommet a au plus Δ voisins déjà colorés.",
        "Il n'est pas optimal. Selon l'ordre, il peut utiliser bien plus que χ couleurs.",
        "Mais pour tout graphe, il existe un ordre pour lequel le glouton utilise exactement χ couleurs.",
      ],
      graphs: [P4],
      example: {
        prompt: "Glouton sur P_{4} avec l'ordre a, d, b, c.",
        steps: [
          "a. Aucun voisin coloré, couleur 1.",
          "d. Son voisin c n'est pas encore coloré, couleur 1.",
          "b. Voisin a (1). Couleur 2.",
          "c. Voisins b (2) et d (1). Couleur 3.",
          "3 couleurs, alors que χ(P_{4}) = 2. Mauvais ordre.",
        ],
      },
    },
    [
      num(
        "Glouton sur P_{4} avec l'ordre a, b, c, d. Combien de couleurs ?",
        2,
        "a 1, b 2, c 1, d 2.",
        show(P4),
      ),
      num(
        "Glouton sur P_{4} avec l'ordre a, d, b, c. Combien de couleurs ?",
        3,
        "Voir l'exemple. c voit les couleurs 1 et 2.",
        show(P4),
      ),
      num(
        "Glouton sur G dans l'ordre 1, 2, 3, 4, 5, 6. Couleur de 5 ?",
        1,
        "On colore pas à pas.",
        {
          ...show(G6),
          steps: [
            "1 reçoit 1.",
            "2, voisin 1 (1). Couleur 2.",
            "3, voisin 2 (2). Couleur 1.",
            "4, voisins 1 (1) et 2 (2). Couleur 3.",
            "5, voisins déjà colorés 2 (2) et 4 (3). Son voisin 6 n'est pas encore coloré. La couleur 1 est libre, donc 5 reçoit 1.",
          ],
          hint: "Attention, la plus petite couleur libre, pas la suivante.",
        },
      ),
      vf(
        "L'algorithme glouton donne toujours χ(G) couleurs.",
        false,
        "P_{4} dans l'ordre a, d, b, c donne 3 couleurs pour χ = 2.",
      ),
      vf(
        "L'algorithme glouton n'utilise jamais plus de Δ(G) + 1 couleurs.",
        true,
        "Au moment de colorer v, au plus Δ voisins sont colorés. Une des Δ + 1 couleurs est libre.",
      ),
      qcm(
        "Quelle règle suit le glouton pour colorer v_{i} ?",
        [
          "La plus petite couleur non utilisée par ses voisins déjà colorés",
          "Une couleur au hasard",
          "La couleur de son premier voisin",
          "Une nouvelle couleur à chaque fois",
        ],
        0,
        "C'est ce qui le rend glouton. Le choix le plus économe sur le moment, sans regarder la suite.",
      ),
    ],
  ),

  lesson(
    "co-degenerate",
    "greedy",
    "Dégénérescence",
    {
      points: [
        "G est k-dégénéré s'il existe un ordre v_{1}, …, v_{n} où chaque v_{i} a au plus k voisins avant lui.",
        "Version « épluchage ». On enlève à chaque étape un sommet de degré au plus k dans ce qui reste. Si on arrive à tout enlever, G est k-dégénéré, et l'ordre de dégénérescence est l'ordre inverse des suppressions.",
        "Équivalent. G est k-dégénéré si et seulement si tout sous-graphe induit de G a un sommet de degré au plus k.",
        "Si G est k-dégénéré, χ(G) ≤ k + 1. Le glouton dans l'ordre de dégénérescence voit au plus k couleurs chez les voisins déjà colorés.",
        "Les arbres sont 1-dégénérés (on enlève une feuille à la fois). Les graphes planaires sont 5-dégénérés.",
      ],
      graphs: [G6],
      example: {
        prompt: "Montrer que G est 2-dégénéré.",
        steps: [
          "Degrés 1 2, 2 4, 3 2, 4 3, 5 3, 6 2. On enlève 1 (degré 2).",
          "Il reste 2, 3, 4, 5, 6. On enlève 3 (degré 2).",
          "On enlève 6 (degré 1, seul voisin 5).",
          "On enlève 4 (voisins restants 2 et 5, degré 2).",
          "On enlève 2 (voisin 5, degré 1), puis 5.",
          "On a toujours enlevé un sommet de degré au plus 2. Ordre de dégénérescence 5, 2, 4, 6, 3, 1.",
        ],
      },
    },
    [
      vf("G est 2-dégénéré.", true, "Voir l'exemple.", show(G6)),
      vf(
        "G est 1-dégénéré.",
        false,
        "Au départ, aucun sommet n'a degré au plus 1. Le plus petit degré est 2.",
        show(G6),
      ),
      num(
        "G est 2-dégénéré. Combien de couleurs au plus pour le glouton dans un ordre de dégénérescence ?",
        3,
        "k + 1 = 3.",
      ),
      num(
        "Quel est le plus petit k tel que K_{5} est k-dégénéré ?",
        4,
        "Dans K_{5}, tout sommet a degré 4. Le premier sommet enlevé a degré 4.",
      ),
      vf(
        "Tout arbre est 1-dégénéré.",
        true,
        "Un arbre a toujours une feuille (degré 1), et enlever une feuille laisse un arbre.",
      ),
      qcm(
        "Pour trouver un ordre de k-dégénérescence, on enlève à chaque étape…",
        [
          "un sommet de degré au plus k dans le graphe restant",
          "un sommet de degré au moins k",
          "une arête",
          "le sommet de plus grand degré",
        ],
        0,
        "Puis on renverse l'ordre des suppressions.",
      ),
      vf(
        "Si G est k-dégénéré, alors tout sous-graphe induit de G l'est aussi.",
        true,
        "On garde le même ordre, restreint aux sommets restants. Chaque sommet a encore au plus k voisins avant lui.",
      ),
    ],
  ),

  lesson(
    "co-intervals",
    "intervals",
    "Graphes d'intervalles",
    {
      points: [
        "On a des intervalles (des créneaux, des réunions). Le graphe d'intervalles a un sommet par intervalle, et une arête quand deux intervalles se chevauchent.",
        "Pour un graphe d'intervalles, χ = ω. Le nombre de couleurs (de salles) nécessaire est le plus grand nombre d'intervalles qui se chevauchent en même temps.",
        "Le glouton est optimal si on colore les intervalles par date de début croissante.",
        "Idée de preuve. Quand le glouton utilise la couleur K pour I_{i}, les K − 1 voisins déjà colorés contiennent tous le début de I_{i}. Avec I_{i}, cela fait une clique de taille K.",
        "C_{4} n'est pas un graphe d'intervalles.",
      ],
      graphs: [INTERVALS],
      example: {
        prompt:
          "Réunions I1 = [1, 3], I2 = [2, 7], I3 = [4, 6], I4 = [5, 8]. Combien de salles ?",
        steps: [
          "Chevauchements. I1-I2 (sur [2, 3]), I2-I3, I2-I4, I3-I4 (sur [5, 6]). I1 ne touche ni I3 ni I4.",
          "Glouton par début croissant. I1 salle 1. I2 (voisin I1) salle 2. I3 (voisin I2) salle 1. I4 (voisins I2 et I3) salle 3.",
          "À l'instant 5,5, I2, I3, I4 ont lieu en même temps. ω = 3.",
          "Il faut 3 salles.",
        ],
      },
    },
    [
      num(
        "Nombre d'arêtes du graphe d'intervalles de l'exemple ?",
        4,
        "I1-I2, I2-I3, I2-I4, I3-I4.",
        show(INTERVALS),
      ),
      num(
        "χ de ce graphe ?",
        3,
        "ω = 3 (I2, I3, I4) et pour un graphe d'intervalles χ = ω.",
        show(INTERVALS),
      ),
      num(
        "Cours de 8 h à 10 h, de 9 h à 12 h, de 10 h 30 à 11 h, de 11 h 30 à 13 h et de 12 h 30 à 14 h. Combien de salles au minimum ?",
        2,
        "On cherche le plus grand nombre de cours en même temps.",
        {
          steps: [
            "À 9 h 30, les cours 8 h-10 h et 9 h-12 h. Deux cours.",
            "À 10 h 45, les cours 9 h-12 h et 10 h 30-11 h. Deux.",
            "À 11 h 45, les cours 9 h-12 h et 11 h 30-13 h. Deux.",
            "À 12 h 45, les cours 11 h 30-13 h et 12 h 30-14 h. Deux.",
            "Jamais trois en même temps. ω = 2, donc 2 salles.",
          ],
        },
      ),
      vf(
        "Pour un graphe d'intervalles, le glouton dans n'importe quel ordre est optimal.",
        false,
        "Il faut l'ordre des dates de début croissantes.",
      ),
      vf(
        "Pour tout graphe, χ = ω.",
        false,
        "C'est vrai pour les graphes d'intervalles, faux en général (C_{5}).",
      ),
      qcm(
        "Dans la preuve, pourquoi les voisins déjà colorés de I_{i} forment-ils une clique avec I_{i} ?",
        [
          "Ils commencent avant I_{i} et le chevauchent, donc ils contiennent tous l'instant de début de I_{i}",
          "Parce qu'ils ont la même couleur",
          "Parce qu'ils sont disjoints",
          "Parce que le graphe est biparti",
        ],
        0,
        "Des intervalles qui contiennent tous un même instant se chevauchent deux à deux.",
      ),
    ],
  ),

  lesson(
    "co-planar",
    "planar",
    "Graphes planaires et formule d'Euler",
    {
      points: [
        "Un graphe est planaire si on peut le dessiner dans le plan sans que deux arêtes se croisent.",
        "Un tel dessin découpe le plan en faces. La face extérieure, infinie, compte aussi.",
        "Formule d'Euler. Pour un graphe planaire connexe, n − m + f = 2. En général, n − m + f = c + 1 avec c composantes.",
        "Chaque face est bordée par au moins 3 arêtes et chaque arête borde au plus 2 faces. Donc 3f ≤ 2m.",
        "Conséquence. Un graphe planaire simple avec n ≥ 3 a m ≤ 3n − 6. Sans triangle, m ≤ 2n − 4.",
        "K_{5} (m = 10 > 9) et K_{3,3} (sans triangle, m = 9 > 8) ne sont pas planaires.",
        "Théorème de Kuratowski. G est planaire si et seulement s'il ne contient pas de subdivision de K_{5} ou de K_{3,3}.",
      ],
      graphs: [K4_PLANE],
      example: {
        prompt: "Vérifier la formule d'Euler sur K_{4}.",
        steps: [
          "n = 4, m = 6.",
          "Faces. Les trois petits triangles autour de d, plus la face extérieure. f = 4.",
          "n − m + f = 4 − 6 + 4 = 2.",
        ],
      },
    },
    [
      num(
        "Combien de faces a ce dessin de K_{4} ?",
        4,
        "3 faces intérieures plus la face extérieure.",
        show(K4_PLANE),
      ),
      num(
        "Un graphe planaire connexe a 10 sommets et 15 arêtes. Combien de faces ?",
        7,
        "n − m + f = 2.",
        { steps: ["10 − 15 + f = 2.", "f = 2 − 10 + 15 = 7."] },
      ),
      num(
        "Un cube a 8 sommets et 12 arêtes. Combien de faces (en comptant la face extérieure du dessin) ?",
        6,
        "8 − 12 + f = 2, donc f = 6. Ce sont les 6 faces du cube.",
      ),
      num(
        "Nombre maximum d'arêtes d'un graphe planaire simple à 8 sommets ?",
        18,
        "3n − 6 = 24 − 6 = 18.",
      ),
      vf(
        "K_{5} est planaire.",
        false,
        "n = 5, m = 10. Un planaire aurait m ≤ 3 × 5 − 6 = 9. 10 > 9.",
      ),
      vf(
        "K_{3,3} est planaire.",
        false,
        "Biparti, donc sans triangle. Un planaire sans triangle a m ≤ 2n − 4 = 8. Or m = 9.",
      ),
      vf(
        "Un graphe à 6 sommets et 12 arêtes peut être planaire.",
        true,
        "3n − 6 = 12. La borne est atteinte, ce n'est pas interdit (le graphe de l'octaèdre en est un exemple).",
      ),
      vf(
        "Si m ≤ 3n − 6, le graphe est planaire.",
        false,
        "C'est une condition nécessaire, pas suffisante. K_{3,3} a 9 ≤ 12 arêtes et n'est pas planaire.",
      ),
      ordre(
        "Remettre dans l'ordre la preuve de m ≤ 3n − 6 (graphe planaire connexe, n ≥ 3).",
        [
          "Formule d'Euler, n − m + f = 2",
          "Chaque face a au moins 3 arêtes, chaque arête borde au plus 2 faces, donc 3f ≤ 2m",
          "Donc f ≤ 2m/3",
          "2 = n − m + f ≤ n − m + 2m/3 = n − m/3",
          "Donc m/3 ≤ n − 2, soit m ≤ 3n − 6",
        ],
        "On remplace f par sa borne dans la formule d'Euler.",
      ),
    ],
  ),

  lesson(
    "co-planarcolor",
    "planar",
    "Colorer un graphe planaire",
    {
      points: [
        "Lemme. Tout graphe planaire a un sommet de degré au plus 5.",
        "Preuve. Σ d(v) = 2m ≤ 2(3n − 6) < 6n. Le degré moyen est donc strictement inférieur à 6, et un sommet a degré au plus 5.",
        "Donc tout graphe planaire est 5-dégénéré (tout sous-graphe est encore planaire).",
        "Théorème des 6 couleurs. χ ≤ 6 pour tout planaire. Glouton dans un ordre de dégénérescence.",
        "Théorème des 4 couleurs (admis, preuve par ordinateur en 1976). χ ≤ 4 pour tout planaire.",
        "Application. Colorer une carte de pays, où deux pays voisins ont des couleurs différentes.",
      ],
    },
    [
      vf(
        "Tout graphe planaire a un sommet de degré au plus 5.",
        true,
        "Le degré moyen est inférieur à 6.",
      ),
      vf(
        "Tout graphe planaire a un sommet de degré au plus 4.",
        false,
        "Le graphe de l'icosaèdre est planaire et 5-régulier.",
      ),
      num(
        "D'après le théorème des 4 couleurs, quel est le χ maximum d'un graphe planaire ?",
        4,
        "χ ≤ 4, et K_{4}, planaire, atteint 4.",
      ),
      qcm(
        "Pourquoi Σ d(v) < 6n pour un planaire (n ≥ 3) ?",
        [
          "Σ d(v) = 2m et m ≤ 3n − 6",
          "Parce que Δ ≤ 5",
          "Parce que f ≥ 6",
          "Parce que le graphe est biparti",
        ],
        0,
        "2m ≤ 6n − 12 < 6n.",
      ),
      ordre(
        "Remettre dans l'ordre la preuve des 6 couleurs par récurrence.",
        [
          "Soit G planaire à n + 1 sommets",
          "Par le lemme, G a un sommet x de degré au plus 5",
          "G − x est planaire à n sommets, donc 6-colorable par hypothèse",
          "Les au plus 5 voisins de x utilisent au plus 5 couleurs",
          "Il reste une couleur pour x, donc G est 6-colorable",
        ],
        "Même schéma que χ ≤ Δ + 1, mais avec un sommet de petit degré.",
      ),
    ],
  ),

  lesson(
    "co-exam",
    "exam",
    "Exercice type. Planifier des tâches",
    {
      points: [
        "Énoncé. Six tâches d'une journée chacune. Chaque tâche demande certains employés et une machine. Un employé ou une machine ne fait qu'une tâche par jour. Combien de jours au minimum ?",
        "T1 (E1, M1). T2 (E1, M2). T3 (E2, M1). T4 (E2, M3). T5 (E3, M2). T6 (E1, E3, M3).",
        "Modélisation. Un sommet par tâche. Une arête entre deux tâches si elles partagent un employé ou une machine (elles ne peuvent pas avoir lieu le même jour).",
        "Problème. Une couleur = un jour. On cherche le nombre chromatique χ du graphe des conflits.",
        "Résolution. Une coloration (borne supérieure) et une clique (borne inférieure) de même taille.",
      ],
      graphs: [CONFLICTS],
    },
    [
      qcm(
        "Pourquoi y a-t-il une arête T1-T6 ?",
        [
          "Elles demandent toutes les deux E1",
          "Elles utilisent la même machine",
          "T1 doit être faite avant T6",
          "Elles durent un jour",
        ],
        0,
        "T1 demande E1 et T6 aussi. E1 ne peut pas être sur les deux le même jour.",
      ),
      vf(
        "Il y a une arête T3-T5.",
        false,
        "T3 utilise E2 et M1, T5 utilise E3 et M2. Rien en commun.",
        show(CONFLICTS),
      ),
      qcm(
        "À quoi correspond une couleur ?",
        ["Un jour de travail", "Un employé", "Une machine", "Une tâche"],
        0,
        "Les tâches de même couleur n'ont pas de conflit, elles peuvent se faire le même jour.",
      ),
      num(
        "Quelle est la taille de la plus grande clique ?",
        3,
        "T1, T2, T6 sont en conflit deux à deux (E1 partout).",
        show(CONFLICTS),
      ),
      vf(
        "La coloration ci-dessous est valide.",
        true,
        "On vérifie les 8 arêtes. Aucune ne relie deux tâches de même couleur.",
        show(
          withFig(CONFLICTS, {
            colors: { T1: 1, T2: 2, T6: 3, T3: 2, T4: 1, T5: 1 },
          }),
        ),
      ),
      num(
        "Nombre minimum de jours ?",
        3,
        "La coloration utilise 3 couleurs et la clique T1, T2, T6 en impose 3.",
      ),
      ens(
        "Quelles tâches faire le jour 1 (couleur 1) ?",
        ["T1, T4, T5"],
        "Couleur 1. T1 (E1, M1), T4 (E2, M3), T5 (E3, M2). Employés et machines tous différents.",
        {
          ...show(
            withFig(CONFLICTS, {
              colors: { T1: 1, T2: 2, T6: 3, T3: 2, T4: 1, T5: 1 },
            }),
          ),
          placeholder: "Ex. T1, T2",
        },
      ),
    ],
  ),
];
