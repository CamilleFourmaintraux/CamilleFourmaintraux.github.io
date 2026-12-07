import type { DataTable } from "../../practice/types";

/**
 * A small library database used by many questions. It is original and
 * small enough to compute every result by hand.
 *
 * Facts worth knowing: Maël (3) never borrowed; "Les Misérables" (L4) was
 * never borrowed; Sacha's town is NULL; three loans are still out
 * (dateRetour NULL); Lina (1) borrowed every SF book.
 */
export const ADHERENTS: DataTable = {
  name: "Adherents",
  columns: ["numA", "nom", "ville", "anInscr"],
  rows: [
    [1, "Lina", "Grenoble", 2021],
    [2, "Théo", "Lyon", 2019],
    [3, "Maël", "Grenoble", 2023],
    [4, "Sacha", null, 2022],
  ],
};

export const LIVRES: DataTable = {
  name: "Livres",
  columns: ["isbn", "titre", "genre", "annee"],
  rows: [
    ["L1", "Dune", "SF", 1965],
    ["L2", "Fondation", "SF", 1951],
    ["L3", "Germinal", "roman", 1885],
    ["L4", "Les Misérables", "roman", 1862],
    ["L5", "Hypérion", "SF", 1989],
  ],
};

export const EMPRUNTS: DataTable = {
  name: "Emprunts",
  columns: ["numA", "isbn", "dateE", "dateRetour"],
  rows: [
    [1, "L1", "2025-01-10", "2025-01-24"],
    [1, "L3", "2025-02-01", null],
    [1, "L2", "2025-03-12", "2025-03-20"],
    [1, "L5", "2025-03-25", null],
    [2, "L2", "2025-01-15", "2025-02-02"],
    [2, "L1", "2025-03-01", null],
    [4, "L3", "2025-01-20", "2025-02-10"],
  ],
};

/** The schema in one line, for questions that need no rows. */
export const SCHEMA = `Adherents(numA, nom, ville, anInscr)
Livres(isbn, titre, genre, annee)
Emprunts(numA, isbn, dateE, dateRetour)
-- Clé de Emprunts : (numA, isbn, dateE)
-- Emprunts.numA → Adherents, Emprunts.isbn → Livres
-- dateRetour vaut NULL tant que le livre n'est pas rendu`;
