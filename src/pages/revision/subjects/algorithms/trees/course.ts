import type { Chapter, Course } from "../../../practice/types";
import { card } from "../../maths/build";
import { LESSONS } from "./lessons";

/**
 * Arbres et arbres couvrants (INFO4): forests, characterisations, rooted
 * trees, spanning trees, Kruskal with Union-Find, the cut property and
 * Prim. The slides only set the programme: every exercise is original.
 */
const CHAPTERS: Chapter[] = [
  {
    id: "forests",
    title: "Forêts et arbres",
    summary: "Acyclique, n − 1 arêtes, au moins deux feuilles.",
  },
  {
    id: "charac",
    title: "Reconnaître un arbre",
    summary: "Jamais deux sans trois, connexe minimal, acyclique maximal.",
  },
  {
    id: "rooted",
    title: "Arbres enracinés",
    summary: "Racine, père, fils, hauteur.",
  },
  {
    id: "spanning",
    title: "Arbres couvrants",
    summary: "Ils existent si et seulement si le graphe est connexe.",
  },
  {
    id: "kruskal",
    title: "Algorithme de Kruskal",
    summary: "Les arêtes par poids croissant, sans jamais fermer de cycle.",
  },
  {
    id: "unionfind",
    title: "Union-Find",
    summary: "find, union, rangs, et Kruskal en O(m log n).",
  },
  {
    id: "prim",
    title: "Coupes et algorithme de Prim",
    summary: "L'arête légère d'une coupe, et un arbre qui grandit.",
  },
  {
    id: "exam",
    title: "Entraînement type examen",
    summary: "Modéliser un réseau à construire au moindre coût.",
  },
];

const CARDS = [
  card(
    "tr-card-tree",
    "forests",
    "Arbre ? Forêt ?",
    "Arbre, connexe et sans cycle. Forêt, sans cycle (une réunion d'arbres).",
  ),
  card(
    "tr-card-edges",
    "forests",
    "Arêtes d'un arbre à n sommets ? D'une forêt à c composantes ?",
    "n − 1. n − c.",
  ),
  card(
    "tr-card-leaves",
    "forests",
    "Combien de feuilles au moins ?",
    "Deux, dès qu'il y a une arête. Le chemin P_{n} en a exactement deux.",
  ),
  card(
    "tr-card-three",
    "charac",
    "Jamais deux sans trois ?",
    "Connexe, n − 1 arêtes, acyclique. Deux des trois impliquent la troisième.",
  ),
  card(
    "tr-card-minmax",
    "charac",
    "Connexe minimal, acyclique maximal ?",
    "Les deux sont équivalents à être un arbre. Enlever une arête déconnecte, ajouter une arête crée un cycle.",
  ),
  card(
    "tr-card-unique",
    "charac",
    "Chaîne unique ?",
    "T est un arbre ssi entre deux sommets il y a exactement une chaîne élémentaire.",
  ),
  card(
    "tr-card-rooted",
    "rooted",
    "Père, fils, hauteur ?",
    "Père, le voisin vers la racine. Fils, les autres voisins. Hauteur, la plus grande distance à la racine.",
  ),
  card(
    "tr-card-spanning",
    "spanning",
    "Arbre couvrant ?",
    "Sous-graphe couvrant qui est un arbre. Existe ssi G est connexe.",
  ),
  card(
    "tr-card-kruskal",
    "kruskal",
    "Kruskal ?",
    "Trier les arêtes par poids croissant. Garder chaque arête qui ne ferme pas de cycle. S'arrêter à n − 1 arêtes.",
  ),
  card(
    "tr-card-redac",
    "kruskal",
    "Rédiger Kruskal ?",
    "Principe, puis tableau T courant, arête, poids, cycle (citer les premiers cycles). Conclure arêtes et poids total.",
  ),
  card(
    "tr-card-uf",
    "unionfind",
    "find et union ?",
    "find remonte jusqu'à la racine. union accroche la racine de plus petit rang sous l'autre. O(log n) chacun.",
  ),
  card(
    "tr-card-kcost",
    "unionfind",
    "Complexité de Kruskal ?",
    "O(m log m) = O(m log n), à cause du tri.",
  ),
  card(
    "tr-card-cut",
    "prim",
    "Propriété de coupe ?",
    "Une arête de poids minimum qui traverse une coupe respectant A peut être ajoutée à A en restant dans un ACPM.",
  ),
  card(
    "tr-card-prim",
    "prim",
    "Prim ?",
    "Depuis un sommet, ajouter à chaque étape l'arête la plus légère qui sort de l'arbre déjà construit.",
  ),
];

export const TREES_COURSE: Course = {
  chapters: CHAPTERS,
  lessons: LESSONS,
  cards: CARDS,
  math: true,
};
