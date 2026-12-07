import type { Lesson } from "../../practice/types";
import { choice, list, order, short, tf } from "./build";
import { EMPRUNTS } from "./data";

const TRIGGER = `CREATE FUNCTION verifie_emprunts() RETURNS trigger AS $$
BEGIN
  IF (SELECT COUNT(*) FROM Emprunts
      WHERE numA = NEW.numA AND dateRetour IS NULL) >= 3 THEN
    RAISE EXCEPTION 'Trop d''emprunts en cours';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER limite_emprunts
BEFORE INSERT ON Emprunts
FOR EACH ROW EXECUTE FUNCTION verifie_emprunts();`;

const VELO = `Station(numStation, nomStation, ville)
Velo(numVelo, modele, numStation, ville)
Abonne(numAbo, nom, prenom, email)
Location(numAbo, numVelo, dateDebut, dateFin,
         stationDepart, stationArrivee)
Panne(numVelo, datePanne, description)
-- Clés : Station(numStation), Velo(numVelo), Abonne(numAbo),
--        Location(numAbo, numVelo, dateDebut), Panne(numVelo, datePanne)`;

/** Chapters 7 to 14: transactions, design, physical model and beyond. */
export const LESSONS_DESIGN: Lesson[] = [
  {
    id: "sql-tx",
    chapter: "tx",
    title: "ACID, anomalies et isolation",
    items: [
      choice(
        "Le I de ACID désigne…",
        [
          "l'isolation : chaque transaction s'exécute comme si elle était seule",
          "l'intégrité référentielle",
          "l'indexation",
          "l'idempotence",
        ],
        0,
        "Atomicité (tout ou rien), Cohérence (contraintes respectées), Isolation, Durabilité.",
      ),
      choice(
        "La durabilité garantit que…",
        [
          "une transaction validée (COMMIT) survit à une panne",
          "une transaction ne dure pas trop longtemps",
          "la base est sauvegardée chaque nuit",
          "les verrous sont gardés jusqu'à la fin",
        ],
        0,
        "Le SGBD écrit d'abord dans un journal (write-ahead log) : après le COMMIT, la modification peut être rejouée après une panne.",
      ),
      order(
        "Remets dans l'ordre le retrait de 50 € d'un compte, en évitant qu'une autre transaction modifie le solde entre la lecture et l'écriture.",
        [
          "BEGIN;",
          "SELECT solde FROM Compte WHERE id = 'A' FOR UPDATE;",
          "UPDATE Compte SET solde = solde - 50 WHERE id = 'A';",
          "COMMIT;",
        ],
        "FOR UPDATE verrouille la ligne lue jusqu'à la fin de la transaction : personne ne peut la modifier entre le SELECT et l'UPDATE.",
      ),
      choice(
        "Une transaction lit une donnée modifiée par une autre transaction qui n'est pas encore validée. C'est…",
        [
          "une lecture sale (dirty read)",
          "une lecture non répétable",
          "un fantôme",
          "un interblocage",
        ],
        0,
        "Si l'autre transaction annule, la donnée lue n'a jamais existé. READ COMMITTED et au-dessus l'interdisent.",
      ),
      choice(
        "T1 relit une ligne et trouve une autre valeur, car T2 l'a modifiée et validée entre les deux lectures. C'est…",
        [
          "une lecture non répétable",
          "une lecture sale",
          "un fantôme",
          "une mise à jour perdue",
        ],
        0,
        "REPEATABLE READ l'empêche : T1 voit la même photo de la base pendant toute la transaction.",
      ),
      choice(
        "Le même SELECT … WHERE renvoie une ligne de plus la deuxième fois, car T2 a inséré une ligne et validé. C'est…",
        [
          "un fantôme",
          "une lecture sale",
          "une lecture non répétable",
          "une mise à jour perdue",
        ],
        0,
        "Le fantôme concerne des lignes nouvelles qui entrent dans le résultat, pas des lignes modifiées.",
      ),
      tf(
        "Le niveau d'isolation par défaut de PostgreSQL est READ COMMITTED.",
        true,
        "Chaque ordre SQL voit les données validées au moment où il démarre.",
      ),
      choice(
        "Quel niveau d'isolation garantit un résultat équivalent à une exécution en série ?",
        [
          "SERIALIZABLE",
          "READ COMMITTED",
          "REPEATABLE READ",
          "READ UNCOMMITTED",
        ],
        0,
        "SERIALIZABLE peut annuler une transaction (erreur de sérialisation) qu'il faut alors relancer.",
      ),
      choice(
        "Après un ROLLBACK…",
        [
          "toutes les modifications de la transaction sont annulées",
          "seule la dernière instruction est annulée",
          "les modifications sont gardées mais invisibles",
          "la base redémarre",
        ],
        0,
        "Pour n'annuler qu'une partie, on pose un SAVEPOINT et on fait ROLLBACK TO SAVEPOINT.",
      ),
      tf(
        "Deux transactions qui attendent chacune un verrou tenu par l'autre forment un interblocage, et le SGBD en annule une.",
        true,
        "PostgreSQL détecte le cycle d'attente et annule l'une des transactions (deadlock detected).",
      ),
    ],
  },
  {
    id: "sql-uml",
    chapter: "uml",
    title: "Du diagramme de classes au schéma relationnel",
    items: [
      choice(
        "Comment traduire une association plusieurs-à-plusieurs (* – *) entre Adherent et Livre ?",
        [
          "une table Emprunte(numA, isbn, …) dont la clé contient les deux clés étrangères",
          "une clé étrangère isbn dans Adherents",
          "une clé étrangère numA dans Livres",
          "en fusionnant les deux tables",
        ],
        0,
        "Une clé étrangère d'un seul côté ne permettrait qu'un livre par adhérent, ou qu'un adhérent par livre.",
      ),
      choice(
        "Un film a un seul réalisateur, un réalisateur fait plusieurs films. Où va la clé étrangère ?",
        [
          "numReal dans Film",
          "numFilm dans Realisateur",
          "dans une table d'association obligatoire",
          "dans les deux tables",
        ],
        0,
        "Pour une association un-à-plusieurs, la clé étrangère va du côté « plusieurs » : chaque film référence son réalisateur.",
      ),
      choice(
        "Une classe faible (dépendante)…",
        [
          "est identifiée en partie par la classe dont elle dépend : sa clé primaire contient une clé étrangère",
          "n'a aucun attribut",
          "est une classe abstraite",
          "ne peut avoir aucune association",
        ],
        0,
        "Astuce d'examen : pour retrouver les classes faibles d'un schéma, cherche les clés primaires qui contiennent une clé étrangère.",
      ),
      tf(
        "Les attributs d'une classe d'association vont dans la table qui traduit l'association.",
        true,
        "Par exemple, dateE et dateRetour appartiennent à l'emprunt, donc à la table Emprunts.",
      ),
      choice(
        "Un patient a 0 ou 1 médecin traitant. La clé étrangère numMedecinTraitant…",
        [
          "peut valoir NULL",
          "doit être NOT NULL",
          "doit faire partie de la clé primaire",
          "doit être UNIQUE",
        ],
        0,
        "La borne 0 rend l'association facultative : la colonne accepte NULL. Avec 1..1, on ajoute NOT NULL.",
      ),
      choice(
        "Personne a deux sous-classes Etudiant et Enseignant. Quelle traduction de l'héritage n'est pas une des traductions classiques ?",
        [
          "une table d'association entre Etudiant et Enseignant",
          "une table par sous-classe qui reprend les attributs hérités",
          "une table unique avec un attribut de type",
          "une table par classe, les sous-classes référençant la classe mère",
        ],
        0,
        "Les trois autres sont les stratégies classiques : à plat, table unique avec discriminant, ou une table par classe liées par clé.",
      ),
      short(
        "On a Realisateur(numReal, nomReal) et Film(numF, titre, numReal, nomReal). Quel attribut de Film est redondant ?",
        ["nomReal"],
        "nomReal se déduit de numReal par la table Realisateur. Le garder dans Film risque des incohérences de mise à jour.",
      ),
      tf(
        "Une composition (losange plein) supprime la partie avec le tout : en SQL, on la traduit souvent par ON DELETE CASCADE.",
        true,
        "Exemple : les lignes d'une commande disparaissent avec la commande.",
      ),
      choice(
        "Sur l'association Film – Acteur, on lit 1..* du côté Acteur. Cela veut dire…",
        [
          "qu'un film a au moins un acteur",
          "qu'un acteur joue dans au moins un film",
          "qu'un film a exactement un acteur",
          "qu'un acteur joue dans au plus un film",
        ],
        0,
        "En UML, la multiplicité écrite près d'une classe dit combien d'instances de cette classe sont liées à une instance de l'autre.",
      ),
    ],
  },
  {
    id: "sql-ddl",
    chapter: "ddl",
    title: "CREATE TABLE et contraintes",
    items: [
      choice(
        "Dans quel ordre créer Adherents, Livres et Emprunts ?",
        [
          "Emprunts en dernier",
          "Emprunts en premier",
          "Livres en dernier",
          "l'ordre n'a pas d'importance",
        ],
        0,
        "Une table doit exister avant d'être référencée par une clé étrangère. Pour les supprimer, c'est l'ordre inverse.",
      ),
      short(
        "Complète : numA INTEGER ___ Adherents(numA)",
        ["REFERENCES"],
        "Forme courte d'une clé étrangère sur une colonne. Forme longue : FOREIGN KEY (numA) REFERENCES Adherents(numA).",
        {
          code: "CREATE TABLE Emprunts (\n  numA INTEGER ___ Adherents(numA),\n  ...\n);",
        },
      ),
      choice(
        "Comment déclarer la clé primaire de Emprunts ?",
        [
          "PRIMARY KEY (numA, isbn, dateE)",
          "PRIMARY KEY sur chacune des trois colonnes",
          "UNIQUE KEY numA, isbn, dateE",
          "KEY (numA + isbn + dateE)",
        ],
        0,
        "Une clé composée se déclare en contrainte de table. Trois PRIMARY KEY séparés sont refusés : une table n'a qu'une clé primaire.",
      ),
      choice(
        "Emprunts.numA est déclarée avec ON DELETE CASCADE. On supprime l'adhérent 1…",
        [
          "ses 4 emprunts sont supprimés avec lui",
          "la suppression est refusée",
          "numA passe à NULL dans ses emprunts",
          "rien d'autre ne change",
        ],
        0,
        "CASCADE propage la suppression. SET NULL mettrait numA à NULL. Sans clause, la suppression serait refusée.",
        { tables: [EMPRUNTS] },
      ),
      tf(
        "Sans clause ON DELETE (NO ACTION par défaut), supprimer un adhérent qui a des emprunts est refusé.",
        true,
        "La contrainte de clé étrangère serait violée par les emprunts restants.",
      ),
      tf(
        "CHECK (dateRetour >= dateE) refuse une ligne dont dateRetour est NULL.",
        false,
        "Un CHECK n'échoue que si la condition vaut FALSE. Avec NULL, elle vaut UNKNOWN : la ligne est acceptée. Pour interdire NULL, on ajoute NOT NULL.",
      ),
      choice(
        "Pour un numéro attribué automatiquement en PostgreSQL :",
        [
          "numA INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY (ou SERIAL)",
          "numA AUTO PRIMARY KEY",
          "numA INTEGER DEFAULT NEXT",
          "numA COUNTER",
        ],
        0,
        "Les deux s'appuient sur une séquence. IDENTITY est la forme standard SQL, SERIAL la forme historique de PostgreSQL.",
      ),
      short(
        "Quel mot-clé interdit deux adhérents avec le même email, l'email n'étant pas la clé primaire ?",
        ["UNIQUE"],
        "UNIQUE déclare une clé candidate. Contrairement à PRIMARY KEY, elle accepte des NULL.",
      ),
      choice(
        "Comment ajouter une colonne email à une table existante ?",
        [
          "ALTER TABLE Adherents ADD COLUMN email VARCHAR(100);",
          "UPDATE TABLE Adherents ADD email;",
          "INSERT COLUMN email INTO Adherents;",
          "MODIFY Adherents ADD email;",
        ],
        0,
        "ALTER TABLE modifie la structure (colonnes, contraintes). UPDATE modifie des données.",
      ),
      tf(
        "DROP TABLE Adherents; échoue tant que Emprunts y fait référence (sans CASCADE).",
        true,
        "DROP TABLE … CASCADE supprime aussi la contrainte de clé étrangère de Emprunts, pas la table Emprunts.",
      ),
    ],
  },
  {
    id: "sql-trigger",
    chapter: "plsql",
    title: "Fonctions PL/pgSQL et déclencheurs",
    items: [
      choice(
        "Que fait ce déclencheur ?",
        [
          "il refuse un nouvel emprunt si l'adhérent a déjà 3 emprunts en cours",
          "il supprime les vieux emprunts",
          "il compte les emprunts chaque nuit",
          "il refuse d'emprunter un livre déjà emprunté",
        ],
        0,
        "Avant chaque insertion dans Emprunts, il compte les emprunts non rendus de l'adhérent et lève une erreur à partir de 3.",
        { code: TRIGGER },
      ),
      choice(
        "Lina (1) emprunte un nouveau livre. L'insertion…",
        [
          "est acceptée : elle n'a que 2 emprunts en cours",
          "est refusée : elle a 4 emprunts",
          "est refusée : elle a 3 emprunts en cours",
          "dépend du genre du livre",
        ],
        0,
        "Lina a 4 emprunts mais seuls L3 et L5 ne sont pas rendus : 2 < 3.",
        { code: TRIGGER, tables: [EMPRUNTS] },
      ),
      choice(
        "Dans un déclencheur FOR EACH ROW sur INSERT, NEW désigne…",
        [
          "la ligne qui va être insérée",
          "la ligne avant modification",
          "toute la table",
          "la dernière ligne de la table",
        ],
        0,
        "NEW existe pour INSERT et UPDATE, OLD pour UPDATE et DELETE.",
      ),
      tf(
        "OLD n'a pas de valeur dans un déclencheur sur INSERT.",
        true,
        "Il n'y a pas de version précédente d'une ligne qu'on insère.",
      ),
      choice(
        "Dans un déclencheur BEFORE … FOR EACH ROW, si la fonction renvoie NULL…",
        [
          "l'opération est annulée pour cette ligne, sans erreur",
          "la ligne est insérée avec des NULL",
          "une erreur est levée",
          "le déclencheur est désactivé",
        ],
        0,
        "RETURN NEW laisse passer la ligne (éventuellement modifiée), RETURN NULL l'ignore en silence. Pour signaler une erreur, on utilise RAISE EXCEPTION.",
      ),
      choice(
        "Pourquoi BEFORE plutôt que AFTER ici ?",
        [
          "pour vérifier la ligne et la refuser avant qu'elle soit écrite",
          "parce que AFTER n'existe pas",
          "parce que BEFORE accélère les SELECT",
          "parce que AFTER ne voit pas NEW",
        ],
        0,
        "Un AFTER verrait aussi NEW et pourrait lever une erreur (la transaction serait annulée), mais BEFORE est fait pour contrôler ou corriger la ligne.",
      ),
      short(
        "Quelle instruction lève une erreur en PL/pgSQL ?",
        ["RAISE EXCEPTION", "RAISE"],
        "RAISE EXCEPTION 'message' interrompt l'ordre en cours et annule ses effets.",
      ),
      choice(
        "FOR EACH ROW et FOR EACH STATEMENT…",
        [
          "ROW s'exécute pour chaque ligne touchée, STATEMENT une fois par ordre SQL",
          "sont équivalents",
          "STATEMENT s'exécute pour chaque ligne",
          "ROW ne fonctionne que sur DELETE",
        ],
        0,
        "Un UPDATE qui touche 100 lignes déclenche 100 fois un trigger ROW et une seule fois un trigger STATEMENT.",
      ),
      tf(
        "Une fonction PL/pgSQL appelée par un déclencheur se déclare RETURNS trigger.",
        true,
        "Elle ne prend pas d'argument déclaré et accède à NEW, OLD et TG_OP.",
      ),
    ],
  },
  {
    id: "sql-norm",
    chapter: "norm",
    title: "Dépendances fonctionnelles et formes normales",
    items: [
      choice(
        "La dépendance fonctionnelle X → Y veut dire que…",
        [
          "deux n-uplets égaux sur X sont égaux sur Y",
          "X est une clé étrangère vers Y",
          "Y détermine X",
          "X et Y sont dans la même table",
        ],
        0,
        "X détermine Y : à une valeur de X correspond une seule valeur de Y.",
      ),
      list(
        "R(A, B, C, D, E), F = {A → B, B → C, CD → E}. Calcule la fermeture {A}⁺.",
        ["A, B, C"],
        "A donne B, puis B donne C. CD → E ne s'applique pas sans D.",
      ),
      list(
        "Même R et même F. Donne la clé candidate.",
        ["A, D"],
        "A et D n'apparaissent jamais à droite d'une DF : ils sont dans toute clé. {A, D}⁺ = ABCDE, donc AD est la clé.",
      ),
      choice(
        "R(A, B, C) de clé A, avec F = {A → B, B → C}. R est…",
        [
          "en 2FN mais pas en 3FN",
          "en BCNF",
          "pas en 1FN",
          "en 3FN mais pas en BCNF",
        ],
        0,
        "B → C est une dépendance transitive (A → B → C) vers un attribut non clé : ce n'est pas la 3FN. La clé n'a qu'un attribut, donc la 2FN est vraie.",
      ),
      choice(
        "Quelle décomposition met ce R en 3FN sans perte ?",
        [
          "R1(A, B), R2(B, C)",
          "R1(A, C), R2(B, C)",
          "R1(A), R2(B), R3(C)",
          "R1(A, B, C), R2(B)",
        ],
        0,
        "Une relation par DF : (A, B) et (B, C). B, clé de R2, est commun aux deux : la jointure redonne R.",
      ),
      choice(
        "R(A, B, C) avec F = {AB → C, C → B}. Les clés sont AB et AC. R est…",
        ["en 3FN mais pas en BCNF", "en BCNF", "pas en 2FN", "pas en 3FN"],
        0,
        "C → B : C n'est pas une super-clé, donc pas BCNF. Mais B fait partie d'une clé (attribut premier) : la 3FN est respectée.",
      ),
      tf(
        "Toute relation en BCNF est en 3FN.",
        true,
        "BCNF est plus stricte : toute DF non triviale a une super-clé à gauche, sans l'exception des attributs premiers.",
      ),
      tf(
        "Avec B → C, décomposer R(A, B, C) en R1(A, B) et R2(B, C) est sans perte.",
        true,
        "L'attribut commun B est une clé de R2 : la jointure naturelle de R1 et R2 redonne exactement R.",
      ),
      order(
        "Remets dans l'ordre l'algorithme de synthèse en 3FN.",
        [
          "Calculer une couverture minimale de F",
          "Créer une relation par groupe de DF de même partie gauche",
          "Ajouter une relation qui contient une clé si aucune n'en contient",
          "Supprimer les relations incluses dans une autre",
        ],
        "La synthèse garantit une décomposition en 3FN sans perte et qui préserve les dépendances.",
      ),
      choice(
        "Si A → B et B → C, alors A → C. Cette règle d'Armstrong est…",
        ["la transitivité", "la réflexivité", "l'augmentation", "l'union"],
        0,
        "Réflexivité : si Y ⊆ X alors X → Y. Augmentation : si X → Y alors XZ → YZ.",
      ),
    ],
  },
  {
    id: "sql-index",
    chapter: "storage",
    title: "Index, jointures et plans d'exécution",
    items: [
      choice(
        "Un index B-arbre accélère…",
        [
          "les égalités, les intervalles (<, >, BETWEEN) et les tris",
          "seulement les égalités",
          "seulement les LIKE '%mot%'",
          "seulement les INSERT",
        ],
        0,
        "Les clés sont triées dans les feuilles : on trouve une valeur puis on parcourt l'intervalle dans l'ordre.",
      ),
      tf(
        "Un index par hachage ne sert que pour l'égalité.",
        true,
        "Le hachage disperse les valeurs : il n'y a pas d'ordre à parcourir pour un intervalle.",
      ),
      choice(
        "Quelle commande PostgreSQL montre le plan d'exécution avec les temps réellement mesurés ?",
        ["EXPLAIN ANALYZE", "SHOW PLAN", "DESCRIBE", "PLAN SELECT"],
        0,
        "EXPLAIN seul donne le plan et les coûts estimés sans exécuter la requête.",
      ),
      choice(
        "Une petite table est jointe à une grande table indexée sur la colonne de jointure. L'optimiseur choisit souvent…",
        [
          "une boucle imbriquée (nested loop) avec un accès par l'index",
          "un produit cartésien",
          "un tri des deux tables",
          "une vue",
        ],
        0,
        "Pour chaque ligne de la petite table, l'index trouve vite les lignes correspondantes de la grande.",
      ),
      choice(
        "Deux grandes tables, une égalité, aucun index utile. Plan typique :",
        [
          "une jointure par hachage (hash join)",
          "une boucle imbriquée sans index",
          "un parcours d'index",
          "aucune jointure",
        ],
        0,
        "On construit une table de hachage sur la plus petite, puis on parcourt l'autre une fois. Le tri-fusion (merge join) est l'autre option.",
      ),
      tf(
        "Ajouter des index accélère toujours la base.",
        false,
        "Chaque index prend de la place et doit être mis à jour à chaque INSERT, UPDATE et DELETE.",
      ),
      choice(
        "WHERE nom LIKE '%ina' peut-il utiliser un index B-arbre classique sur nom ?",
        [
          "Non, le motif commence par %",
          "Oui, toujours",
          "Oui si la table est petite",
          "Seulement en SERIALIZABLE",
        ],
        0,
        "Le B-arbre suit l'ordre alphabétique depuis le début du texte. LIKE 'Li%' peut s'en servir, pas '%ina'.",
      ),
      tf(
        "Déclarer une clé primaire crée automatiquement un index en PostgreSQL.",
        true,
        "Pareil pour UNIQUE : l'index sert à vérifier l'unicité.",
      ),
      tf(
        "Déclarer une clé étrangère crée automatiquement un index sur la colonne qui référence.",
        false,
        "PostgreSQL ne le fait pas. Indexer Emprunts.numA accélère les jointures et les suppressions d'adhérents.",
      ),
    ],
  },
  {
    id: "sql-beyond",
    chapter: "beyond",
    title: "NoSQL et décisionnel",
    items: [
      choice(
        "Redis est surtout…",
        [
          "une base clé-valeur en mémoire",
          "une base orientée graphe",
          "un entrepôt OLAP",
          "une base relationnelle",
        ],
        0,
        "Redis sert de cache, de file de messages ou de compteur, avec des structures simples (chaînes, listes, ensembles).",
      ),
      choice(
        "MongoDB stocke…",
        [
          "des documents JSON (BSON)",
          "des graphes",
          "des tables relationnelles",
          "uniquement des séries temporelles",
        ],
        0,
        "Les documents d'une même collection n'ont pas forcément les mêmes champs.",
      ),
      choice(
        "Neo4j est une base…",
        [
          "orientée graphe (nœuds et relations)",
          "clé-valeur",
          "orientée colonnes",
          "documentaire",
        ],
        0,
        "Son langage Cypher décrit des chemins : (a)-[:AMI]->(b).",
      ),
      choice(
        "Un entrepôt de données sert surtout…",
        [
          "à l'analyse (OLAP) : de grosses agrégations sur l'historique",
          "aux transactions courtes du quotidien (OLTP)",
          "à stocker des fichiers",
          "à remplacer les sauvegardes",
        ],
        0,
        "OLTP : beaucoup de petites transactions à jour. OLAP : peu de requêtes, mais lourdes, sur des données consolidées.",
      ),
      choice(
        "Dans un schéma en étoile, la table au centre est…",
        [
          "la table de faits (mesures et clés des dimensions)",
          "une table de dimension",
          "une vue",
          "un index",
        ],
        0,
        "Exemple : Ventes(idDate, idProduit, idMagasin, quantite, montant) entourée des dimensions Date, Produit et Magasin.",
      ),
      tf(
        "Théorème CAP : en cas de coupure réseau, un système réparti doit choisir entre cohérence et disponibilité.",
        true,
        "C pour cohérence, A pour disponibilité (availability), P pour tolérance au partitionnement.",
      ),
      choice(
        "Un stockage orienté colonnes (DuckDB, Parquet…) est avantageux pour…",
        [
          "lire peu de colonnes sur beaucoup de lignes, comme dans les agrégats",
          "les transactions courtes multi-tables",
          "les parcours de graphe",
          "les mises à jour ligne par ligne",
        ],
        0,
        "Les valeurs d'une colonne sont stockées ensemble et se compressent bien : un SUM ne lit que la colonne utile.",
      ),
      choice(
        "Pourquoi une réponse d'un LLM ne remplace pas une requête SQL pour prendre une décision ?",
        [
          "SQL donne une réponse exacte sur des données à jour, un LLM peut halluciner et ne connaît que ses données d'entraînement",
          "un LLM est plus lent qu'un SGBD",
          "SQL est plus récent que les LLM",
          "un LLM ne comprend pas les tableaux",
        ],
        0,
        "Une architecture RAG atténue le problème en donnant au modèle des documents récupérés au moment de la question.",
      ),
    ],
  },
  {
    id: "sql-exam",
    chapter: "exam",
    title: "Cas d'étude : location de vélos",
    items: [
      choice(
        "Quelles relations traduisent des classes faibles ?",
        ["Location", "Panne", "Velo", "Station"],
        [0, 1],
        "Leurs clés primaires contiennent des clés étrangères : Location(numAbo, numVelo, dateDebut) et Panne(numVelo, datePanne).",
        { code: VELO },
      ),
      choice(
        "Quelles sont les clés étrangères de Location ?",
        [
          "numAbo → Abonne",
          "numVelo → Velo",
          "stationDepart → Station",
          "stationArrivee → Station",
          "dateDebut → Station",
        ],
        [0, 1, 2, 3],
        "Deux clés étrangères peuvent référencer la même table : stationDepart et stationArrivee référencent toutes deux Station.",
        { code: VELO },
      ),
      short(
        "Quel attribut de Velo est redondant ?",
        ["ville"],
        "La ville se déduit de numStation par la table Station.",
        { code: VELO },
      ),
      tf(
        "stationDepart n'est pas dans la clé de Location car (numAbo, numVelo, dateDebut) suffit à identifier une location.",
        true,
        "Une clé doit être minimale : ajouter stationDepart en ferait une super-clé.",
        { code: VELO },
      ),
      choice(
        "Quelle requête donne la ou les stations de départ les plus utilisées ?",
        [
          "SELECT stationDepart FROM Location GROUP BY stationDepart HAVING COUNT(*) >= ALL (SELECT COUNT(*) FROM Location GROUP BY stationDepart)",
          "SELECT stationDepart, MAX(COUNT(*)) FROM Location GROUP BY stationDepart",
          "SELECT stationDepart FROM Location WHERE COUNT(*) = MAX(COUNT(*))",
          "SELECT MAX(stationDepart) FROM Location",
        ],
        0,
        "Même modèle que « les bornes les plus utilisées » : HAVING … >= ALL garde les ex æquo.",
        { code: VELO },
      ),
      choice(
        "Nombre de locations par abonné, abonnés sans location compris (avec 0) :",
        [
          "SELECT a.numAbo, COUNT(l.numVelo) FROM Abonne a LEFT JOIN Location l ON l.numAbo = a.numAbo GROUP BY a.numAbo",
          "SELECT a.numAbo, COUNT(*) FROM Abonne a JOIN Location l ON l.numAbo = a.numAbo GROUP BY a.numAbo",
          "SELECT numAbo, COUNT(*) FROM Location GROUP BY numAbo",
          "SELECT a.numAbo, COUNT(*) FROM Abonne a LEFT JOIN Location l ON l.numAbo = a.numAbo GROUP BY a.numAbo",
        ],
        0,
        "LEFT JOIN garde les abonnés sans location, et COUNT(l.numVelo) leur donne 0. Avec COUNT(*), ils auraient 1.",
        { code: VELO },
      ),
      short(
        "Complète pour obtenir le mois d'une location : EXTRACT(___ FROM dateDebut)",
        ["MONTH"],
        "EXTRACT(MONTH FROM …) donne 1 à 12. YEAR, DAY, DOW (jour de la semaine) et HOUR existent aussi.",
      ),
      list(
        "On veut ajouter les accessoires prêtés avec un vélo (casque, panier…) lors d'une location. Quels attributs forment la clé de AccessoireLoue(numAbo, numVelo, dateDebut, accessoire) ?",
        ["numAbo, numVelo, dateDebut, accessoire"],
        "La clé de la location (numAbo, numVelo, dateDebut) plus l'accessoire : c'est une classe faible de Location.",
        { code: VELO },
      ),
    ],
  },
];
