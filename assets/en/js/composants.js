// Blocs HTML réutilisés par plusieurs pages.
import { esc, typo, ARR } from "./outils.js";

/** Nom lu par un lecteur d'écran quand le libellé court ne suffit pas ; il reprend toujours le libellé affiché. */
export const nomLu = nom => (nom ? ` aria-label="${esc(typo(nom))}"` : "");

/** Lien suivi d'une flèche : libellé l (HTML), deux mots au plus, adresse h ; o.nom donne le nom lu par un lecteur
 * d'écran, o.cls ajoute une classe, o.externe ouvre un nouvel onglet. */
export const lienFleche = (l, h, o = {}) =>
  `<a class="link-arrow${o.cls ? " " + o.cls : ""}" href="${h}"${o.externe ? ' target="_blank" rel="noopener"' : ""}${nomLu(o.nom)}>${l} ${ARR}</a>`;
