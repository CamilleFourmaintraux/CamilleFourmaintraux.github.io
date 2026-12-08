import type { Lesson } from "../../../practice/types";
import { lesson, mot, num, ordre, qcm, vf } from "../../maths/build";

/** Problems, P, NP and certificates, reductions, NP-hard, SAT and 3-SAT. */

export const LESSONS_CLASSES: Lesson[] = [
  lesson(
    "np-problems",
    "problems",
    "Problèmes, instances, décision",
    {
      points: [
        "Un problème décrit une famille de questions. Une instance est une question précise de cette famille. Par exemple, le problème 3-Coloration et l'instance « le graphe C_{5} ».",
        "Un problème de décision a une réponse Oui ou Non. Une instance positive est une instance dont la réponse est Oui.",
        "Un problème d'optimisation cherche un minimum ou un maximum (la plus grande clique, l'arbre couvrant le plus léger).",
        "On transforme un problème d'optimisation en problème de décision en ajoutant un seuil k dans l'instance.",
        "Sens du seuil. Maximisation, « existe-t-il une solution de valeur ≥ k ? ». Minimisation, « existe-t-il une solution de valeur ≤ k ? ». L'autre sens est sans intérêt (une clique de taille ≥ 1 existe toujours).",
        "Un problème s'écrit toujours sous la forme Instance, puis Question.",
      ],
      example: {
        prompt:
          "Écrire le problème de décision associé à « trouver un plus petit transversal ».",
        steps: [
          "C'est une minimisation, le seuil est donc « ≤ k ».",
          "Instance. Un graphe G et un entier k.",
          "Question. Existe-t-il un transversal de G de taille ≤ k ?",
        ],
      },
    },
    [
      qcm(
        "« Le graphe C_{5} est-il 3-colorable ? » est…",
        [
          "une instance du problème 3-Coloration",
          "un problème",
          "un algorithme",
          "un certificat",
        ],
        0,
        "Le problème est la question générale pour tout graphe. Une instance fixe le graphe.",
      ),
      qcm(
        "Problème de décision associé à « trouver une plus grande clique » ?",
        [
          "Existe-t-il une clique de taille ≥ k ?",
          "Existe-t-il une clique de taille ≤ k ?",
          "Quelle est la taille de la plus grande clique ?",
          "Le graphe est-il complet ?",
        ],
        0,
        "Maximisation, donc seuil « ≥ k ». Une clique de taille ≤ k existe toujours (un seul sommet).",
      ),
      qcm(
        "Problème de décision associé à « trouver un plus court cycle hamiltonien » (TSP) ?",
        [
          "Existe-t-il un cycle hamiltonien de poids ≤ k ?",
          "Existe-t-il un cycle hamiltonien de poids ≥ k ?",
          "Le graphe est-il hamiltonien ?",
          "Quel est le poids minimum ?",
        ],
        0,
        "Minimisation, donc seuil « ≤ k ».",
      ),
      vf(
        "La réponse à un problème de décision est toujours Oui ou Non.",
        true,
        "C'est la définition. Toute la théorie de NP est écrite pour ces problèmes.",
      ),
      vf(
        "Si on sait résoudre le problème d'optimisation, on sait résoudre le problème de décision associé.",
        true,
        "On calcule l'optimum, puis on le compare à k. Le problème de décision est donc au plus aussi difficile.",
      ),
      vf(
        "« k-Coloration » (k est dans l'instance) et « 3-Coloration » (k fixé à 3) sont le même problème.",
        false,
        "Dans le premier, k fait partie de l'entrée. Un algorithme en O(n^{k}) serait polynomial pour 3-Coloration (O(n^{3})) mais pas pour k-Coloration, où k peut grandir.",
      ),
      ordre(
        "Remettre dans l'ordre l'écriture d'un problème de décision.",
        [
          "Nom du problème",
          "Instance (les données, dont le seuil k)",
          "Question (une question fermée, Oui ou Non)",
        ],
        "C'est le format de l'annexe d'examen.",
      ),
    ],
  ),

  lesson(
    "np-classp",
    "classes",
    "La classe P",
    {
      points: [
        "Un algorithme est polynomial si son temps est en O(N^{c}) pour une constante c, où N est la taille de l'entrée.",
        "Pour un graphe, la taille de l'entrée est polynomiale en n (matrice n^{2} bits, listes environ m log n bits). On peut donc compter en fonction de n et m.",
        "Attention aux nombres. Un entier W s'écrit avec environ log_{2}(W) bits. Un algorithme en O(W) n'est pas polynomial en la taille de W.",
        "P est la classe des problèmes de décision résolus par un algorithme polynomial.",
        "Exemples dans P. Biparti (2-coloration), connexité, cycle eulérien, arbre couvrant de poids ≤ k, plus court chemin, couplage de taille ≥ k, flot de valeur ≥ k.",
      ],
    },
    [
      vf(
        "Savoir si un graphe est biparti est dans P.",
        true,
        "Un parcours en largeur répond en O(n + m).",
      ),
      vf(
        "Savoir si un graphe a un cycle eulérien est dans P.",
        true,
        "On teste la connexité et la parité des degrés, en O(n + m).",
      ),
      vf(
        "On connaît un algorithme polynomial pour savoir si un graphe a un cycle hamiltonien.",
        false,
        "Aucun n'est connu. Le problème est NP-complet.",
      ),
      vf(
        "Un algorithme en O(2^{n}) est polynomial.",
        false,
        "2^{n} grandit plus vite que tout polynôme n^{c}.",
      ),
      vf(
        "Un algorithme en O(n^{5} log n) est polynomial.",
        true,
        "n^{5} log n ≤ n^{6}. C'est borné par un polynôme.",
      ),
      qcm(
        "Lequel de ces problèmes est dans P ?",
        [
          "Existe-t-il un arbre couvrant de poids ≤ k ?",
          "Existe-t-il un cycle hamiltonien de poids ≤ k ?",
          "Le graphe est-il 3-colorable ?",
          "Existe-t-il une clique de taille ≥ k ?",
        ],
        0,
        "Kruskal calcule le poids minimum, on le compare à k. Les trois autres sont NP-complets.",
      ),
      vf(
        "Un algorithme qui teste les nombres de 1 à W, où W est donné en binaire dans l'entrée, est polynomial.",
        false,
        "W s'écrit avec log_{2}(W) bits. W tours, c'est 2^{taille}, exponentiel en la taille de l'entrée.",
      ),
    ],
  ),

  lesson(
    "np-classnp",
    "classes",
    "La classe NP et les certificats",
    {
      points: [
        "Un vérifieur est un algorithme qui reçoit une instance et un certificat (une information en plus, une « preuve » proposée).",
        "Il répond « Oui, certificat accepté » ou « Ne permet pas de conclure ».",
        "Un problème est dans NP s'il a un vérifieur polynomial tel que, pour une instance positive, il existe un certificat de taille polynomiale accepté, et pour une instance négative, aucun certificat n'est accepté.",
        "En clair. Quand la réponse est Oui, on peut en donner une preuve courte et facile à vérifier.",
        "Exemple. Clique (taille ≥ k). Certificat, un ensemble S de k sommets. Le vérifieur vérifie |S| ≥ k et que chaque paire de S est une arête. O(k^{2}) tests.",
        "P ⊆ NP. Pour un problème de P, on prend un certificat vide et le vérifieur résout le problème lui-même.",
        "La grande question ouverte. P = NP ? On pense que non (un million de dollars à la clé).",
        "NP veut dire « polynomial non déterministe », pas « non polynomial ».",
      ],
      example: {
        prompt: "Montrer que Cycle Hamiltonien est dans NP.",
        steps: [
          "Certificat. Un ordre v_{1}, v_{2}, …, v_{n} des sommets.",
          "Vérifications. Chaque sommet apparaît exactement une fois. v_{i}v_{i+1} est une arête pour tout i, et v_{n}v_{1} aussi.",
          "Temps. O(n) vérifications d'arête, chacune polynomiale. Taille du certificat O(n).",
          "Si G est hamiltonien, l'ordre d'un cycle hamiltonien est accepté. Si G ne l'est pas, aucun ordre ne passe tous les tests.",
        ],
      },
    },
    [
      qcm(
        "Que signifie NP ?",
        [
          "Polynomial non déterministe",
          "Non polynomial",
          "Nombre premier",
          "Nouveau problème",
        ],
        0,
        "Erreur fréquente. NP contient P, donc NP ne veut surtout pas dire « non polynomial ».",
      ),
      vf(
        "P ⊆ NP.",
        true,
        "Un problème de P se vérifie sans certificat, en le résolvant.",
      ),
      vf(
        "On a démontré que P ≠ NP.",
        false,
        "C'est une conjecture ouverte depuis 1971.",
      ),
      qcm(
        "Bon certificat pour « G a-t-il un stable de taille ≥ k ? »",
        [
          "Un ensemble S d'au moins k sommets",
          "La liste de tous les stables de G",
          "La valeur de α(G)",
          "Une coloration de G",
        ],
        0,
        "On vérifie |S| ≥ k et qu'aucune paire de S n'est une arête. La liste de tous les stables pourrait être exponentielle.",
      ),
      qcm(
        "Bon certificat pour « G est-il 3-colorable ? »",
        [
          "Une couleur parmi 1, 2, 3 pour chaque sommet",
          "Un triangle de G",
          "Le nombre χ(G)",
          "Toutes les 3^{n} colorations possibles",
        ],
        0,
        "On vérifie pour chaque arête que ses deux bouts ont des couleurs différentes. Taille O(n), vérification O(m).",
      ),
      vf(
        "Si le vérifieur refuse un certificat, la réponse à l'instance est Non.",
        false,
        "Un mauvais certificat ne prouve rien. L'instance peut être positive avec un autre certificat. C'est pour cela qu'il répond « ne permet pas de conclure ».",
      ),
      ordre(
        "Remettre dans l'ordre une preuve d'appartenance à NP.",
        [
          "Dire ce qu'est le certificat",
          "Dire ce que vérifie le vérifieur",
          "Justifier que le certificat a une taille polynomiale et que les vérifications sont polynomiales",
          "Justifier qu'un certificat est accepté si et seulement si l'instance est positive",
        ],
        "C'est l'étape 1 de la méthode. Les quatre morceaux sont attendus.",
      ),
      qcm(
        "Pour « existe-t-il un arbre couvrant de poids ≤ k », que peut-on dire ?",
        [
          "Il est dans P, donc aussi dans NP",
          "Il est dans NP mais pas dans P",
          "Il n'est pas dans NP",
          "Il est NP-complet",
        ],
        0,
        "Kruskal le résout en temps polynomial. Tout problème de P est dans NP.",
      ),
    ],
  ),

  lesson(
    "np-reduction",
    "reductions",
    "Réductions",
    {
      points: [
        "Une réduction de A vers B (noté A ≼ B) est un algorithme qui transforme toute instance I de A en une instance f(I) de B, telle que I est positive si et seulement si f(I) est positive.",
        "Idée. Si j'ai une boîte noire qui résout B, je résous A en transformant I puis en demandant à la boîte.",
        "Donc A ≼ B veut dire que B est au moins aussi difficile que A.",
        "La réduction doit être polynomiale. f(I) se construit en temps polynomial (et a donc une taille polynomiale).",
        "Sens à retenir absolument. Pour montrer qu'un problème Nouveau est difficile, on réduit un problème déjà connu difficile VERS Nouveau. Connu ≼ Nouveau.",
        "On part d'une instance quelconque du problème connu et on fabrique une instance du nouveau.",
      ],
      example: {
        prompt:
          "A. « x est-il de la forme y^{2} + 1 ? ». B. « z est-il un carré parfait ? ». Réduire A à B.",
        steps: [
          "On part d'une instance x de A.",
          "On fabrique l'instance z = x − 1 de B.",
          "x = y^{2} + 1 si et seulement si x − 1 = y^{2}, c'est-à-dire si z est un carré.",
          "Les deux instances ont la même réponse. A ≼ B.",
        ],
      },
    },
    [
      qcm(
        "On sait que Clique est NP-difficile. Pour montrer que Nouveau est NP-difficile, on réduit…",
        [
          "Clique vers Nouveau",
          "Nouveau vers Clique",
          "Nouveau vers lui-même",
          "Peu importe le sens",
        ],
        0,
        "Si on sait résoudre Nouveau, on sait résoudre Clique (qui est dur). Donc Nouveau est dur. C'est l'erreur la plus fréquente des copies.",
      ),
      vf(
        "Si A ≼ B et B est dans P, alors A est dans P.",
        true,
        "On transforme l'instance de A en temps polynomial, puis on résout B en temps polynomial.",
      ),
      vf(
        "Si A ≼ B et A est dans P, alors B est dans P.",
        false,
        "Ça ne dit rien sur B. Tout problème facile se réduit à un problème difficile.",
      ),
      qcm(
        "Une réduction de A vers B part…",
        [
          "d'une instance quelconque de A, et construit une instance de B",
          "d'une instance quelconque de B, et construit une instance de A",
          "d'une solution de A",
          "d'un algorithme pour A",
        ],
        0,
        "On ne choisit pas l'instance de départ. Elle doit être quelconque.",
      ),
      ordre(
        "Remettre dans l'ordre ce qu'il faut pour une réduction de A vers B.",
        [
          "Prendre une instance quelconque I de A",
          "Construire une instance f(I) de B",
          "Justifier que la construction est polynomiale",
          "Montrer que I positive implique f(I) positive",
          "Montrer que f(I) positive implique I positive",
        ],
        "Les deux sens de l'équivalence sont obligatoires.",
      ),
      vf(
        "Il suffit de montrer « I positive implique f(I) positive ».",
        false,
        "Il faut l'équivalence. Sinon on pourrait fabriquer une instance toujours positive, qui ne dit rien sur I.",
      ),
    ],
  ),

  lesson(
    "np-npc",
    "npc",
    "NP-difficile et NP-complet",
    {
      points: [
        "Un problème B est NP-difficile si tout problème de NP se réduit polynomialement à B. Il est au moins aussi dur que tout NP.",
        "Un problème est NP-complet s'il est dans NP et NP-difficile.",
        "Théorème de Cook. SAT est NP-complet (admis). C'est le premier problème de référence.",
        "Ensuite, par transitivité. Si A est NP-difficile et A ≼ B, alors B est NP-difficile.",
        "Si un seul problème NP-complet était dans P, on aurait P = NP.",
        "Catalogue utilisable à l'examen (sauf précision). SAT, 3-SAT, Stable, Clique, Deux-Cliques, Couverture par sommets, 3-Coloration, Coloration, Circuit hamiltonien, Cycle hamiltonien, TSP, Subset-Sum, Sac-à-dos.",
      ],
    },
    [
      vf(
        "Un problème NP-complet est dans NP.",
        true,
        "Par définition, NP-complet = dans NP + NP-difficile.",
      ),
      vf(
        "Un problème NP-difficile est forcément dans NP.",
        false,
        "NP-difficile ne parle que de difficulté. Un problème peut être plus dur que NP (le problème de l'arrêt est NP-difficile et indécidable).",
      ),
      qcm(
        "Pour prouver qu'un problème est NP-complet, il faut…",
        [
          "le mettre dans NP, et réduire un problème NP-difficile connu vers lui",
          "seulement le mettre dans NP",
          "seulement réduire un problème NP-difficile connu vers lui",
          "réduire le problème vers SAT",
        ],
        0,
        "Deux morceaux. La borne supérieure (dans NP) et la borne inférieure (NP-difficile).",
      ),
      vf(
        "Si A est NP-difficile et A ≼ B, alors B est NP-difficile.",
        true,
        "Tout problème de NP se réduit à A, puis A se réduit à B. On enchaîne les deux réductions.",
      ),
      vf(
        "Si on trouvait un algorithme polynomial pour 3-Coloration, on aurait P = NP.",
        true,
        "3-Coloration est NP-complet. Tout NP s'y réduit, donc tout NP serait polynomial.",
      ),
      qcm(
        "Lequel n'est pas NP-complet (en supposant P ≠ NP) ?",
        ["2-Coloration", "3-Coloration", "Clique", "Cycle hamiltonien"],
        0,
        "2-Coloration, c'est tester si le graphe est biparti. C'est dans P.",
      ),
      mot(
        "Quel est le nom du théorème qui dit que SAT est NP-complet ?",
        ["Cook", "théorème de Cook", "Cook-Levin", "théorème de Cook-Levin"],
        "Théorème de Cook (1971), aussi appelé Cook-Levin.",
      ),
    ],
  ),

  lesson(
    "np-sat",
    "sat",
    "SAT et 3-SAT",
    {
      points: [
        "Une variable booléenne vaut Vrai ou Faux. Un littéral est une variable x ou sa négation ¬x.",
        "Une clause est un OU de littéraux, comme (x ∨ ¬y ∨ z). Elle est vraie si au moins un de ses littéraux est vrai.",
        "Une formule en CNF (forme normale conjonctive) est un ET de clauses. Elle est vraie si toutes ses clauses sont vraies.",
        "SAT. Instance, une formule en CNF. Question, existe-t-il une affectation qui la rend vraie (formule satisfaisable) ?",
        "3-SAT. Pareil, avec au plus 3 littéraux par clause. 3-SAT est NP-complet. 2-SAT est dans P.",
        "Pour les réductions, préférer 3-SAT à SAT. Les clauses courtes donnent des gadgets plus simples.",
        "SAT ≼ 3-SAT. On coupe une longue clause avec de nouvelles variables de liaison. (a ∨ b ∨ c ∨ d) devient (a ∨ b ∨ ℓ) ∧ (¬ℓ ∨ c ∨ d).",
      ],
      example: {
        prompt: "F = (x ∨ y) ∧ (¬x ∨ z) ∧ (¬y ∨ ¬z). Est-elle satisfaisable ?",
        steps: [
          "On essaie x = Vrai. La clause (¬x ∨ z) impose z = Vrai.",
          "La clause (¬y ∨ ¬z) avec z = Vrai impose y = Faux.",
          "La clause (x ∨ y) est vraie grâce à x.",
          "x = Vrai, y = Faux, z = Vrai satisfait F.",
        ],
      },
    },
    [
      vf(
        "x = Vrai, y = Vrai, z = Vrai satisfait F = (x ∨ y) ∧ (¬x ∨ z) ∧ (¬y ∨ ¬z).",
        false,
        "La troisième clause (¬y ∨ ¬z) vaut Faux ∨ Faux = Faux.",
      ),
      vf(
        "La formule (x) ∧ (¬x) est satisfaisable.",
        false,
        "x ne peut pas être vrai et faux à la fois.",
      ),
      num(
        "Combien de clauses a la formule (a ∨ b) ∧ (¬a) ∧ (b ∨ c ∨ ¬d) ?",
        3,
        "Les clauses sont séparées par des ET (∧).",
      ),
      qcm(
        "Qu'est-ce qu'un littéral ?",
        [
          "Une variable ou sa négation",
          "Un OU de variables",
          "Un ET de clauses",
          "Une valeur Vrai ou Faux",
        ],
        0,
        "x et ¬x sont deux littéraux de la même variable x.",
      ),
      num(
        "Une formule a 10 variables. Combien d'affectations faudrait-il essayer au pire par force brute ?",
        1024,
        "Chaque variable a 2 valeurs. 2^{10} = 1024. En général 2^{n}, exponentiel.",
        { shown: "1024" },
      ),
      vf(
        "(a ∨ b ∨ c ∨ d) est satisfaite si et seulement si (a ∨ b ∨ ℓ) ∧ (¬ℓ ∨ c ∨ d) peut l'être (en choisissant ℓ).",
        true,
        "Si a ou b est vrai, on met ℓ = Faux. Si c ou d est vrai, on met ℓ = Vrai. Inversement, si les deux petites clauses sont vraies, ℓ ne peut pas satisfaire les deux, donc l'un de a, b, c, d est vrai.",
        {
          steps: [
            "Sens direct. Un des quatre littéraux est vrai. S'il est dans {a, b}, ℓ = Faux rend la 2e clause vraie grâce à ¬ℓ. Sinon ℓ = Vrai rend la 1re vraie.",
            "Réciproque. Si ℓ = Vrai, la 2e clause impose c ou d vrai. Si ℓ = Faux, la 1re impose a ou b vrai.",
            "Dans les deux cas, la grande clause est vraie.",
          ],
        },
      ),
      qcm(
        "Pourquoi préférer 3-SAT à SAT comme problème de départ d'une réduction ?",
        [
          "Chaque clause a au plus 3 littéraux, donc un gadget de taille fixe par clause",
          "3-SAT est dans P",
          "3-SAT n'a pas de variables",
          "Parce que SAT n'est pas NP-complet",
        ],
        0,
        "On construit un petit morceau de graphe (gadget) par clause. Avec 3 littéraux maximum, il reste petit.",
      ),
    ],
  ),
];
