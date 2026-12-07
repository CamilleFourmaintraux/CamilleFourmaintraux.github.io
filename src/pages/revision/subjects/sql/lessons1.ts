import type { Lesson } from "../../practice/types";
import { choice, list, order, short, tf } from "./build";
import { ADHERENTS, EMPRUNTS, LIVRES, SCHEMA } from "./data";

const all = { tables: [ADHERENTS, LIVRES, EMPRUNTS] };

/** Chapters 1 to 6: the relational model and queries. */
export const LESSONS_QUERIES: Lesson[] = [
  {
    id: "sql-rel",
    chapter: "rel",
    title: "Relations, clés et domaines",
    items: [
      choice(
        "Dans le modèle relationnel, une relation est…",
        [
          "un ensemble de n-uplets qui ont le même schéma",
          "un lien entre deux tables",
          "une liste ordonnée de lignes",
          "une clé étrangère",
        ],
        0,
        "Une relation (une table) est un ensemble de n-uplets définis sur le même schéma : il n'y a ni ordre ni doublon. Le lien entre deux tables est une association, traduite par des clés étrangères.",
      ),
      tf(
        "Deux n-uplets d'une même relation peuvent être identiques.",
        false,
        "Une relation est un ensemble, donc sans doublon. En SQL, une table sans clé primaire peut contenir deux lignes identiques : c'est une raison de toujours déclarer une clé.",
      ),
      list(
        "Un adhérent peut emprunter plusieurs fois le même livre, à des dates différentes. Quels attributs forment la clé primaire de Emprunts ?",
        ["numA, isbn, dateE"],
        "(numA, isbn) ne suffit pas, puisque le même adhérent peut réemprunter le même livre. La date d'emprunt distingue les emprunts.",
        { code: "Emprunts(numA, isbn, dateE, dateRetour)" },
      ),
      choice(
        "Une clé candidate est…",
        [
          "un ensemble minimal d'attributs qui identifie chaque n-uplet",
          "n'importe quel ensemble d'attributs qui contient la clé primaire",
          "un attribut qui référence une autre table",
          "un attribut qui ne peut pas valoir NULL",
        ],
        0,
        "Minimal veut dire qu'aucun sous-ensemble strict n'identifie les n-uplets. Un sur-ensemble d'une clé est une super-clé. La clé primaire est la clé candidate choisie.",
      ),
      choice(
        "Quelles sont les clés étrangères de Emprunts ?",
        [
          "numA → Adherents",
          "isbn → Livres",
          "dateE → Emprunts",
          "dateRetour → Emprunts",
        ],
        [0, 1],
        "numA référence un adhérent et isbn un livre. Les dates ne référencent rien.",
        { code: SCHEMA },
      ),
      tf(
        "Une clé étrangère peut valoir NULL si la colonne l'autorise.",
        true,
        "L'intégrité référentielle impose qu'une valeur non NULL existe dans la table référencée. NULL veut dire « pas de référence », par exemple un médecin traitant facultatif.",
      ),
      choice(
        "On insère Emprunts(5, 'L1', '2025-04-01', NULL) alors qu'aucun adhérent n'a le numéro 5. Que se passe-t-il ?",
        [
          "L'insertion est refusée : la clé étrangère est violée",
          "L'adhérent 5 est créé automatiquement",
          "La ligne est insérée avec numA à NULL",
          "L'insertion réussit, la vérification n'a lieu qu'au COMMIT",
        ],
        0,
        "La contrainte est vérifiée à chaque ordre SQL. Elle n'est reportée au COMMIT que si elle est déclarée DEFERRABLE INITIALLY DEFERRED.",
        { tables: [ADHERENTS] },
      ),
      short(
        "Combien de n-uplets contient la relation Livres (sa cardinalité) ?",
        ["5"],
        "La cardinalité est le nombre de n-uplets. Le degré (ou arité) est le nombre d'attributs, ici 4.",
        { tables: [LIVRES] },
      ),
      short(
        "Et quel est le degré de Livres (son nombre d'attributs) ?",
        ["4"],
        "isbn, titre, genre et annee : 4 attributs.",
        { tables: [LIVRES] },
      ),
    ],
  },
  {
    id: "sql-alg",
    chapter: "alg",
    title: "Opérateurs de l'algèbre relationnelle",
    items: [
      choice(
        "Quel opérateur garde les n-uplets qui vérifient une condition ?",
        [
          "σ, la sélection",
          "π, la projection",
          "⋈, la jointure",
          "ρ, le renommage",
        ],
        0,
        "σ filtre les lignes, π garde des colonnes, ⋈ combine deux relations, ρ renomme.",
      ),
      choice(
        "Combien de n-uplets donne π_genre(Livres) ?",
        ["2", "5", "3", "1"],
        0,
        "La projection algébrique élimine les doublons : {SF, roman}. En SQL, SELECT genre FROM Livres renvoie 5 lignes, il faut DISTINCT pour en avoir 2.",
        { tables: [LIVRES] },
      ),
      list(
        "Donne le résultat de π_nom(σ_ville='Grenoble'(Adherents)).",
        ["Lina, Maël"],
        "Lina et Maël habitent Grenoble. Sacha a une ville NULL : la condition n'est pas vraie, il n'est pas gardé.",
        { tables: [ADHERENTS] },
      ),
      choice(
        "Quelle expression donne les titres des livres jamais empruntés ?",
        [
          "π_titre(Livres ⋈ (π_isbn(Livres) − π_isbn(Emprunts)))",
          "π_titre(Livres ⋈ Emprunts)",
          "π_titre(σ_dateRetour=NULL(Livres ⋈ Emprunts))",
          "π_titre(Livres) ∪ π_isbn(Emprunts)",
        ],
        0,
        "On fait la différence sur la clé (isbn), puis une jointure pour retrouver le titre. Une différence directe sur les titres serait fausse si deux livres avaient le même titre.",
        all,
      ),
      choice(
        "Quel opérateur répond à « les adhérents qui ont emprunté tous les livres de SF » ?",
        [
          "la division ÷",
          "l'union ∪",
          "le produit cartésien ×",
          "la sélection σ seule",
        ],
        0,
        "« Tous les » est le signe de la division : R ÷ S garde les valeurs de R associées à chaque n-uplet de S.",
      ),
      list(
        "Donne les numA de π_numA,isbn(Emprunts) ÷ π_isbn(σ_genre='SF'(Livres)).",
        ["1"],
        "Les livres de SF sont L1, L2 et L5. Seule Lina (1) les a tous empruntés.",
        { tables: [LIVRES, EMPRUNTS] },
      ),
      tf(
        "La jointure naturelle R ⋈ S revient à un produit cartésien, suivi d'une sélection sur l'égalité des attributs communs, puis d'une projection qui retire les colonnes en double.",
        true,
        "C'est la définition de la jointure naturelle à partir des opérateurs de base.",
      ),
      short(
        "Combien de n-uplets contient Adherents × Livres ?",
        ["20"],
        "Le produit cartésien associe chaque adhérent (4) à chaque livre (5) : 4 × 5 = 20.",
        { tables: [ADHERENTS, LIVRES] },
      ),
      choice(
        "Pour calculer R ∪ S ou R − S, il faut que…",
        [
          "R et S aient des schémas compatibles (mêmes attributs, mêmes domaines)",
          "R et S aient la même clé primaire",
          "R et S aient le même nombre de n-uplets",
          "S soit inclus dans R",
        ],
        0,
        "Union, intersection et différence ne s'appliquent qu'à des relations de même schéma.",
      ),
    ],
  },
  {
    id: "sql-select",
    chapter: "select",
    title: "SELECT, WHERE et ORDER BY",
    items: [
      order(
        "Remets les clauses dans l'ordre où on les écrit.",
        ["SELECT", "FROM", "WHERE", "GROUP BY", "HAVING", "ORDER BY"],
        "C'est l'ordre imposé par la syntaxe. L'ordre d'évaluation est différent (question suivante).",
      ),
      order(
        "Remets les clauses dans l'ordre où le SGBD les évalue (ordre logique).",
        ["FROM", "WHERE", "GROUP BY", "HAVING", "SELECT", "ORDER BY"],
        "Le SELECT est évalué après le WHERE : c'est pourquoi un alias défini dans le SELECT ne peut pas être utilisé dans le WHERE, mais peut l'être dans le ORDER BY.",
      ),
      short(
        "Combien de lignes renvoie cette requête ?",
        ["5"],
        "Sans DISTINCT, SQL garde les doublons : une ligne par livre.",
        { code: "SELECT genre FROM Livres;", tables: [LIVRES] },
      ),
      list(
        "Quels titres renvoie cette requête ?",
        ["Dune, Hypérion"],
        "Les livres de SF sont Dune (1965), Fondation (1951) et Hypérion (1989). Fondation ne passe pas la condition annee > 1960.",
        {
          code: "SELECT titre FROM Livres\nWHERE genre = 'SF' AND annee > 1960;",
          tables: [LIVRES],
        },
      ),
      choice(
        "Quelle condition trouve les noms qui commencent par « M » ?",
        ["nom LIKE 'M%'", "nom = 'M%'", "nom LIKE 'M_'", "nom IN ('M')"],
        0,
        "Avec LIKE, % remplace zéro, un ou plusieurs caractères et _ exactement un. Avec =, % est un caractère comme un autre.",
      ),
      short(
        "Quel est le premier titre renvoyé ?",
        ["Hypérion"],
        "DESC trie du plus grand au plus petit : 1989 (Hypérion) vient en premier.",
        {
          code: "SELECT titre FROM Livres ORDER BY annee DESC;",
          tables: [LIVRES],
        },
      ),
      tf(
        "WHERE annee BETWEEN 1951 AND 1965 garde aussi les livres de 1951 et de 1965.",
        true,
        "BETWEEN inclut ses bornes : on obtient Fondation (1951) et Dune (1965).",
        { tables: [LIVRES] },
      ),
      choice(
        "Que renvoie SELECT DISTINCT ville FROM Adherents; ?",
        [
          "Grenoble, Lyon et NULL : 3 lignes",
          "Grenoble et Lyon : 2 lignes",
          "Grenoble, Lyon et Grenoble : 3 lignes",
          "4 lignes",
        ],
        0,
        "Pour DISTINCT (et GROUP BY), les NULL sont considérés comme identiques : il reste une seule ligne NULL.",
        { tables: [ADHERENTS] },
      ),
      short(
        "Complète pour nommer la colonne calculée age : SELECT titre, 2025 - annee ___ age FROM Livres;",
        ["AS"],
        "AS donne un alias à une colonne (il est même facultatif en PostgreSQL).",
      ),
    ],
  },
  {
    id: "sql-join",
    chapter: "join",
    title: "Jointures et sous-requêtes",
    items: [
      list(
        "Quels noms renvoie cette requête ?",
        ["Lina, Théo"],
        "Dune (L1) a été emprunté par Lina (1) et Théo (2).",
        {
          code: "SELECT DISTINCT a.nom\nFROM Adherents a\nJOIN Emprunts e ON e.numA = a.numA\nJOIN Livres l ON l.isbn = e.isbn\nWHERE l.titre = 'Dune';",
          ...all,
        },
      ),
      tf(
        "Sans DISTINCT, cette requête pourrait renvoyer deux fois le même nom.",
        true,
        "Un adhérent qui emprunte Dune deux fois a deux lignes dans Emprunts, donc deux lignes après la jointure.",
      ),
      choice(
        "Que donne FROM Adherents, Livres sans condition de jointure ?",
        [
          "un produit cartésien de 20 lignes",
          "une jointure naturelle sur les colonnes communes",
          "une erreur de syntaxe",
          "une union des deux tables",
        ],
        0,
        "Sans condition, chaque adhérent est associé à chaque livre. Oublier la condition de jointure est une erreur classique.",
      ),
      choice(
        "Quelle requête donne les noms des adhérents qui n'ont jamais emprunté ?",
        [
          "SELECT nom FROM Adherents a WHERE NOT EXISTS (SELECT * FROM Emprunts e WHERE e.numA = a.numA)",
          "SELECT nom FROM Adherents a JOIN Emprunts e ON e.numA <> a.numA",
          "SELECT nom FROM Adherents WHERE numA NOT IN (SELECT isbn FROM Emprunts)",
          "SELECT nom FROM Adherents a JOIN Emprunts e ON e.numA = a.numA WHERE e.isbn IS NULL",
        ],
        0,
        "NOT EXISTS avec une sous-requête corrélée. La jointure avec <> associe chaque adhérent aux emprunts des autres. La dernière ne garde que des adhérents qui ont emprunté.",
      ),
      short(
        "Et quel nom renvoie la bonne requête ?",
        ["Maël"],
        "Maël (3) est le seul adhérent absent de Emprunts.",
        all,
      ),
      choice(
        "Une sous-requête corrélée est…",
        [
          "une sous-requête qui utilise une colonne de la requête englobante, évaluée pour chaque ligne",
          "une sous-requête placée dans le FROM",
          "une sous-requête qui renvoie une seule valeur",
          "une jointure écrite avec IN",
        ],
        0,
        "Dans NOT EXISTS (… WHERE e.numA = a.numA), a vient de la requête englobante : la sous-requête dépend de la ligne courante.",
      ),
      short(
        "Combien de lignes renvoie cette requête ?",
        ["3"],
        "Les emprunts en cours portent sur L3, L5 et L1 : 3 livres.",
        {
          code: "SELECT * FROM Livres\nWHERE isbn IN (SELECT isbn FROM Emprunts\n               WHERE dateRetour IS NULL);",
          tables: [LIVRES, EMPRUNTS],
        },
      ),
      choice(
        "« Les adhérents qui ont emprunté tous les livres de SF » s'écrit en SQL avec…",
        [
          "un double NOT EXISTS : il n'existe pas de livre de SF qu'il n'ait pas emprunté",
          "un JOIN avec WHERE genre = 'SF'",
          "IN (SELECT isbn FROM Livres WHERE genre = 'SF')",
          "une UNION des emprunts de SF",
        ],
        0,
        "C'est la division. Une autre écriture compare COUNT(DISTINCT isbn) de ses emprunts de SF au nombre total de livres de SF.",
      ),
      short(
        "Quel nom renvoie cette requête ?",
        ["Lina"],
        "Pour Lina, aucun livre de SF n'échappe à ses emprunts. Théo n'a pas emprunté Hypérion (L5).",
        {
          code: "SELECT a.nom FROM Adherents a\nWHERE NOT EXISTS (\n  SELECT * FROM Livres l\n  WHERE l.genre = 'SF'\n  AND NOT EXISTS (\n    SELECT * FROM Emprunts e\n    WHERE e.numA = a.numA AND e.isbn = l.isbn));",
          ...all,
        },
      ),
    ],
  },
  {
    id: "sql-group",
    chapter: "group",
    title: "COUNT, GROUP BY et HAVING",
    items: [
      short(
        "Résultat de SELECT COUNT(*) FROM Emprunts; ?",
        ["7"],
        "COUNT(*) compte les lignes, NULL compris.",
        { tables: [EMPRUNTS] },
      ),
      short(
        "Résultat de SELECT COUNT(dateRetour) FROM Emprunts; ?",
        ["4"],
        "COUNT(colonne) ignore les NULL : 3 emprunts ne sont pas rendus, il en reste 4.",
        { tables: [EMPRUNTS] },
      ),
      short(
        "Résultat de SELECT COUNT(DISTINCT isbn) FROM Emprunts; ?",
        ["4"],
        "Les livres empruntés sont L1, L2, L3 et L5. L4 ne l'a jamais été.",
        { tables: [EMPRUNTS] },
      ),
      choice(
        "Quelle requête donne le nombre d'emprunts par genre ?",
        [
          "SELECT l.genre, COUNT(*) FROM Livres l JOIN Emprunts e ON e.isbn = l.isbn GROUP BY l.genre",
          "SELECT l.genre, COUNT(*) FROM Livres l JOIN Emprunts e ON e.isbn = l.isbn",
          "SELECT l.genre, COUNT(*) FROM Livres l JOIN Emprunts e ON e.isbn = l.isbn GROUP BY e.isbn",
          "SELECT genre, COUNT(*) FROM Livres GROUP BY genre",
        ],
        0,
        "Sans GROUP BY, genre n'est pas agrégé : erreur. Grouper par isbn compte par livre. La dernière compte les livres et non les emprunts.",
      ),
      short(
        "Avec la bonne requête, combien d'emprunts pour le genre SF ?",
        ["5"],
        "L1 deux fois, L2 deux fois et L5 une fois : 5.",
        all,
      ),
      choice(
        "Pour garder les livres empruntés au moins 2 fois, on écrit…",
        [
          "GROUP BY isbn HAVING COUNT(*) >= 2",
          "WHERE COUNT(*) >= 2",
          "WHERE isbn >= 2",
          "ORDER BY COUNT(*) LIMIT 2",
        ],
        0,
        "WHERE filtre les lignes avant le regroupement : un agrégat y est interdit. HAVING filtre les groupes.",
      ),
      list(
        "Quels isbn renvoie cette requête ?",
        ["L1, L2, L3"],
        "L1, L2 et L3 ont 2 emprunts chacun, L5 un seul.",
        {
          code: "SELECT isbn FROM Emprunts\nGROUP BY isbn HAVING COUNT(*) >= 2;",
          tables: [EMPRUNTS],
        },
      ),
      tf(
        "SELECT ville, nom, COUNT(*) FROM Adherents GROUP BY ville; est valide.",
        false,
        "nom n'est ni dans le GROUP BY ni dans un agrégat : une ville a plusieurs noms, lequel afficher ?",
      ),
      choice(
        "Quel(s) adhérent(s) ont le plus d'emprunts, ex æquo compris ?",
        [
          "SELECT numA FROM Emprunts GROUP BY numA HAVING COUNT(*) >= ALL (SELECT COUNT(*) FROM Emprunts GROUP BY numA)",
          "SELECT numA FROM Emprunts GROUP BY numA ORDER BY COUNT(*) DESC LIMIT 1",
          "SELECT numA FROM Emprunts WHERE COUNT(*) = MAX(COUNT(*))",
          "SELECT MAX(numA) FROM Emprunts",
        ],
        0,
        "LIMIT 1 perd les ex æquo. Les agrégats imbriqués sont interdits dans un WHERE. MAX(numA) donne le plus grand numéro, pas le plus actif.",
      ),
      short(
        "Et quel numA renvoie la bonne requête ?",
        ["1"],
        "Lina (1) a 4 emprunts, Théo 2 et Sacha 1.",
        { tables: [EMPRUNTS] },
      ),
    ],
  },
  {
    id: "sql-null",
    chapter: "null",
    title: "NULL, jointures externes et vues",
    items: [
      list(
        "Quels noms renvoie cette requête ?",
        ["Théo"],
        "Pour Sacha, NULL <> 'Grenoble' vaut UNKNOWN : la ligne n'est pas gardée. Il faudrait ajouter OR ville IS NULL.",
        {
          code: "SELECT nom FROM Adherents WHERE ville <> 'Grenoble';",
          tables: [ADHERENTS],
        },
      ),
      choice(
        "En SQL, NULL = NULL vaut…",
        ["UNKNOWN", "TRUE", "FALSE", "0"],
        0,
        "Toute comparaison avec NULL vaut UNKNOWN. Pour tester l'absence de valeur, on écrit IS NULL.",
      ),
      choice(
        "Que renvoie cette requête ?",
        ["aucune ligne", "Lina, Théo et Maël", "les 4 adhérents", "une erreur"],
        0,
        "La sous-requête renvoie NULL (la ville de Sacha). x NOT IN (NULL) revient à x <> NULL, qui vaut UNKNOWN pour tout x. NOT EXISTS n'a pas ce piège.",
        {
          code: "SELECT nom FROM Adherents\nWHERE ville NOT IN (SELECT ville FROM Adherents\n                    WHERE numA = 4);",
          tables: [ADHERENTS],
        },
      ),
      short(
        "Combien d'emprunts cette requête donne-t-elle pour Maël ?",
        ["0"],
        "Le LEFT JOIN garde Maël avec des NULL côté Emprunts. COUNT(e.isbn) ne compte pas ces NULL.",
        {
          code: "SELECT a.nom, COUNT(e.isbn)\nFROM Adherents a\nLEFT JOIN Emprunts e ON e.numA = a.numA\nGROUP BY a.numA, a.nom;",
          ...all,
        },
      ),
      short(
        "Et si l'on écrit COUNT(*) au lieu de COUNT(e.isbn), combien pour Maël ?",
        ["1"],
        "COUNT(*) compte la ligne complétée par des NULL. Pour compter les absents comme 0, on compte une colonne de la table externe.",
      ),
      choice(
        "Quelle jointure garde aussi les livres jamais empruntés ?",
        [
          "Livres LEFT JOIN Emprunts",
          "Livres INNER JOIN Emprunts",
          "Livres RIGHT JOIN Emprunts",
          "Livres CROSS JOIN Emprunts",
        ],
        0,
        "LEFT JOIN garde toutes les lignes de la table de gauche (Livres). RIGHT JOIN garderait tous les emprunts.",
      ),
      tf(
        "AVG(colonne) compte les NULL comme des 0.",
        false,
        "Les agrégats (sauf COUNT(*)) ignorent les NULL : la moyenne porte sur les valeurs présentes.",
      ),
      short(
        "Que vaut COALESCE(ville, 'inconnue') pour Sacha ?",
        ["inconnue"],
        "COALESCE renvoie son premier argument non NULL.",
        { tables: [ADHERENTS] },
      ),
      tf(
        "TRUE AND UNKNOWN vaut UNKNOWN, et TRUE OR UNKNOWN vaut TRUE.",
        true,
        "Logique à trois valeurs : pour AND, il suffit d'un FALSE pour faire FALSE ; pour OR, d'un TRUE pour faire TRUE.",
      ),
      choice(
        "Une vue (CREATE VIEW) est…",
        [
          "une requête nommée, recalculée à chaque utilisation",
          "une copie des données mise à jour chaque nuit",
          "un index",
          "une table temporaire supprimée au COMMIT",
        ],
        0,
        "La vue ne stocke pas de données. Une vue matérialisée (CREATE MATERIALIZED VIEW) les stocke et se met à jour avec REFRESH.",
      ),
    ],
  },
];
