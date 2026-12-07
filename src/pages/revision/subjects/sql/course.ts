import type { Card, Chapter, Course } from "../../practice/types";
import { LESSONS_QUERIES } from "./lessons1";
import { LESSONS_DESIGN } from "./lessons2";

/**
 * Databases and SQL, following the plan of the INFO4 course (relational
 * model, algebra, SQL, transactions, design, physical model, PL/pgSQL,
 * normalisation, storage, beyond relational). The questions are original:
 * the course, the exercise sheets and past exams only set the programme
 * and the style. Content is in French, like the course.
 */
const CHAPTERS: Chapter[] = [
  {
    id: "rel",
    title: "Modèle relationnel",
    summary:
      "Relations, n-uplets, domaines, clés candidates, primaires et étrangères.",
  },
  {
    id: "alg",
    title: "Algèbre relationnelle",
    summary:
      "Sélection, projection, jointure, opérations ensemblistes et division.",
  },
  {
    id: "select",
    title: "Requêtes SQL simples",
    summary:
      "SELECT, WHERE, LIKE, BETWEEN, DISTINCT, ORDER BY et l'ordre d'évaluation.",
  },
  {
    id: "join",
    title: "Plusieurs relations",
    summary: "Jointures, sous-requêtes, IN, EXISTS et la division en SQL.",
  },
  {
    id: "group",
    title: "Agrégats",
    summary:
      "COUNT, SUM, AVG, GROUP BY, HAVING et les « plus grands » avec ex æquo.",
  },
  {
    id: "null",
    title: "Valeurs absentes et vues",
    summary:
      "Logique à trois valeurs, pièges de NULL, jointures externes et vues.",
  },
  {
    id: "tx",
    title: "Transactions",
    summary: "ACID, COMMIT, ROLLBACK, anomalies et niveaux d'isolation.",
  },
  {
    id: "uml",
    title: "Modèle conceptuel et logique",
    summary: "Du diagramme de classes UML au schéma relationnel.",
  },
  {
    id: "ddl",
    title: "Modèle physique",
    summary:
      "CREATE TABLE, contraintes, clés étrangères, séquences et ALTER TABLE.",
  },
  {
    id: "plsql",
    title: "Procédures et déclencheurs",
    summary:
      "Fonctions PL/pgSQL, NEW et OLD, BEFORE et AFTER, RAISE EXCEPTION.",
  },
  {
    id: "norm",
    title: "Normalisation",
    summary:
      "Dépendances fonctionnelles, fermeture, clés, 3FN, BCNF et décomposition.",
  },
  {
    id: "storage",
    title: "Stockage et exécution",
    summary: "Index B-arbre et hachage, algorithmes de jointure, EXPLAIN.",
  },
  {
    id: "beyond",
    title: "Au-delà du relationnel",
    summary: "NoSQL, OLTP et OLAP, entrepôts de données, CAP.",
  },
  {
    id: "exam",
    title: "Entraînement type examen",
    summary:
      "Un cas complet : classes faibles, clés étrangères, redondances et requêtes.",
  },
];

const card = (
  id: string,
  chapter: string,
  front: string,
  back: string,
  code?: string,
): Card => ({ id: `sql-card-${id}`, chapter, front, back, code });

const CARDS: Card[] = [
  card(
    "superkey",
    "rel",
    "Super-clé, clé candidate, clé primaire ?",
    "Super-clé : identifie les n-uplets. Clé candidate : super-clé minimale. Clé primaire : la clé candidate choisie.",
  ),
  card(
    "fk",
    "rel",
    "Intégrité référentielle ?",
    "Toute valeur non NULL d'une clé étrangère existe dans la clé de la table référencée.",
  ),
  card(
    "degree",
    "rel",
    "Degré et cardinalité d'une relation ?",
    "Degré : nombre d'attributs. Cardinalité : nombre de n-uplets.",
  ),
  card(
    "ops",
    "alg",
    "Les opérateurs de base de l'algèbre relationnelle ?",
    "σ sélection, π projection, × produit, ∪ union, − différence, ρ renommage. ⋈, ∩ et ÷ s'en déduisent.",
  ),
  card(
    "division",
    "alg",
    "Quand penser à la division ?",
    "Quand la question dit « tous les » : les adhérents qui ont emprunté tous les livres de SF.",
  ),
  card(
    "distinct",
    "alg",
    "π et SELECT gardent-ils les doublons ?",
    "π les élimine (ensemble). SELECT les garde, sauf avec DISTINCT.",
  ),
  card(
    "written",
    "select",
    "Ordre d'écriture des clauses ?",
    "SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.",
  ),
  card(
    "evaluated",
    "select",
    "Ordre d'évaluation des clauses ?",
    "FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY. D'où : pas d'alias du SELECT dans le WHERE.",
  ),
  card(
    "like",
    "select",
    "Jokers de LIKE ?",
    "% : zéro, un ou plusieurs caractères. _ : exactement un caractère.",
  ),
  card(
    "notexists",
    "join",
    "Écrire « les X qui n'ont jamais Y » ?",
    "NOT EXISTS avec une sous-requête corrélée.",
    "SELECT nom FROM Adherents a\nWHERE NOT EXISTS (\n  SELECT * FROM Emprunts e\n  WHERE e.numA = a.numA);",
  ),
  card(
    "division-sql",
    "join",
    "La division en SQL ?",
    "Double NOT EXISTS : il n'existe pas de Y qui ne soit pas associé à X. Ou comparer des COUNT(DISTINCT …).",
  ),
  card(
    "correlated",
    "join",
    "Sous-requête corrélée ?",
    "Elle utilise une colonne de la requête englobante et s'évalue pour chaque ligne de celle-ci.",
  ),
  card(
    "count",
    "group",
    "COUNT(*) et COUNT(col) ?",
    "COUNT(*) compte les lignes. COUNT(col) ne compte pas les NULL. COUNT(DISTINCT col) compte les valeurs différentes.",
  ),
  card(
    "having",
    "group",
    "WHERE ou HAVING ?",
    "WHERE filtre les lignes avant le regroupement, sans agrégat. HAVING filtre les groupes, avec agrégats.",
  ),
  card(
    "max-ties",
    "group",
    "« Le plus grand » avec les ex æquo ?",
    "HAVING COUNT(*) >= ALL (sous-requête des COUNT(*) par groupe). LIMIT 1 perd les ex æquo.",
  ),
  card(
    "null-compare",
    "null",
    "x = NULL ?",
    "Vaut UNKNOWN, jamais TRUE. On teste avec IS NULL ou IS NOT NULL.",
  ),
  card(
    "notin-null",
    "null",
    "Piège de NOT IN ?",
    "Si la sous-requête renvoie un NULL, x NOT IN (…) n'est jamais vrai : résultat vide. NOT EXISTS n'a pas ce piège.",
  ),
  card(
    "outer-count",
    "null",
    "Compter 0 pour les absents d'un LEFT JOIN ?",
    "COUNT(colonne de la table de droite), pas COUNT(*).",
  ),
  card("acid", "tx", "ACID ?", "Atomicité, Cohérence, Isolation, Durabilité."),
  card(
    "anomalies",
    "tx",
    "Les trois anomalies de lecture ?",
    "Lecture sale (donnée non validée), lecture non répétable (ligne modifiée), fantôme (nouvelle ligne).",
  ),
  card(
    "levels",
    "tx",
    "Niveaux d'isolation SQL, du plus faible au plus fort ?",
    "READ UNCOMMITTED, READ COMMITTED (défaut PostgreSQL), REPEATABLE READ, SERIALIZABLE.",
  ),
  card(
    "many-many",
    "uml",
    "Traduire une association * – * ?",
    "Une table dont la clé réunit les deux clés étrangères, plus les attributs de la classe d'association.",
  ),
  card(
    "one-many",
    "uml",
    "Traduire une association 1 – * ?",
    "Une clé étrangère du côté « plusieurs ». NOT NULL si la borne est 1, NULL possible si c'est 0..1.",
  ),
  card(
    "weak",
    "uml",
    "Repérer une classe faible dans un schéma ?",
    "Sa clé primaire contient une clé étrangère vers la classe dont elle dépend.",
  ),
  card(
    "ondelete",
    "ddl",
    "Options de ON DELETE ?",
    "NO ACTION (défaut) ou RESTRICT : refus. CASCADE : suppression en chaîne. SET NULL ou SET DEFAULT.",
  ),
  card(
    "check-null",
    "ddl",
    "Un CHECK avec NULL ?",
    "La condition vaut UNKNOWN : la ligne est acceptée. Ajouter NOT NULL pour l'interdire.",
  ),
  card(
    "create",
    "ddl",
    "Squelette d'une table avec clé composée et clé étrangère ?",
    "Clé primaire en contrainte de table, une REFERENCES par clé étrangère.",
    "CREATE TABLE Emprunts (\n  numA INTEGER REFERENCES Adherents,\n  isbn CHAR(13) REFERENCES Livres,\n  dateE DATE,\n  dateRetour DATE,\n  PRIMARY KEY (numA, isbn, dateE)\n);",
  ),
  card(
    "new-old",
    "plsql",
    "NEW et OLD ?",
    "NEW : ligne après (INSERT, UPDATE). OLD : ligne avant (UPDATE, DELETE).",
  ),
  card(
    "return",
    "plsql",
    "RETURN NEW, RETURN NULL dans un BEFORE ROW ?",
    "NEW : la ligne passe (éventuellement modifiée). NULL : l'opération est ignorée pour cette ligne.",
  ),
  card(
    "trigger",
    "plsql",
    "Créer un déclencheur ?",
    "Une fonction RETURNS trigger, puis CREATE TRIGGER.",
    "CREATE TRIGGER t\nBEFORE INSERT ON Emprunts\nFOR EACH ROW EXECUTE FUNCTION f();",
  ),
  card(
    "closure",
    "norm",
    "Calculer X⁺ ?",
    "Partir de X et ajouter la partie droite de chaque DF dont la partie gauche est incluse dans le résultat, jusqu'à ce que rien ne change.",
  ),
  card(
    "keys",
    "norm",
    "Trouver les clés candidates vite ?",
    "Les attributs jamais à droite sont dans toutes les clés. Ceux qui ne sont qu'à droite n'y sont jamais. Tester les fermetures.",
  ),
  card(
    "3nf",
    "norm",
    "3FN ?",
    "Pour toute DF X → A non triviale : X est une super-clé, ou A est un attribut premier (dans une clé).",
  ),
  card(
    "bcnf",
    "norm",
    "BCNF ?",
    "Pour toute DF X → Y non triviale, X est une super-clé.",
  ),
  card(
    "btree",
    "storage",
    "B-arbre ou hachage ?",
    "B-arbre : égalité, intervalles, tri, LIKE 'abc%'. Hachage : égalité seulement.",
  ),
  card(
    "joins",
    "storage",
    "Les trois algorithmes de jointure ?",
    "Boucles imbriquées (avec index), hachage, tri-fusion.",
  ),
  card(
    "explain",
    "storage",
    "EXPLAIN et EXPLAIN ANALYZE ?",
    "EXPLAIN : plan et coûts estimés. ANALYZE : exécute et mesure les temps réels.",
  ),
  card(
    "nosql",
    "beyond",
    "Les quatre familles NoSQL ?",
    "Clé-valeur (Redis), documents (MongoDB), colonnes (Cassandra), graphes (Neo4j).",
  ),
  card(
    "olap",
    "beyond",
    "OLTP ou OLAP ?",
    "OLTP : transactions courtes et nombreuses. OLAP : analyses lourdes sur l'historique (entrepôt, schéma en étoile).",
  ),
  card(
    "cap",
    "beyond",
    "Théorème CAP ?",
    "Sous partition réseau, un système réparti choisit entre cohérence et disponibilité.",
  ),
];

export const SQL_COURSE: Course = {
  chapters: CHAPTERS,
  lessons: [...LESSONS_QUERIES, ...LESSONS_DESIGN],
  cards: CARDS,
};
