// Accès au contenu du site, sous la forme qu'utilisent les pages.
// Le contenu se modifie dans src/data/*.json (voir docs/contenu.md). outils/generer.mjs le recopie dans
// contenu.js, fichier généré à ne pas modifier, et remplace les groupes de provinces (« SWEDD+ ») par leur liste.
import contenu from "./contenu.js";

const equipe = contenu.equipe || {};

/** Références de Synergie Sahel, expertises, bureaux, bailleurs, méthode et équipe. */
export const DATA = {
  ...contenu.organisation, // funders (bailleurs de référence), how (méthode), offices (bureaux)
  expertises: contenu.expertises,
  projets: contenu.projets,
  /* Équipe (src/data/equipe.json) : sections de profils, puis consultants associés par domaine */
  team: (equipe.sections || []).map(g => ({
    g: g.titre,
    p: (g.profils || []).map(m => ({
      r: m.fonction,
      n: m.nom,
      bio: m.parcours || "",
      li: m.linkedin || "",
      img: m.photo || ""
    }))
  })),
  assoc: (equipe.consultants || []).map(g => [
    g.domaine,
    (g.profils || []).map(c => [c.nom, c.specialite, c.mission || ""])
  ])
};

/** Plateformes présentées sur /plateformes/ et sur l'accueil (src/data/plateformes.json). */
export const PLATS = contenu.plateformes;

/** Cartographie de l'appui à l'entrepreneuriat (src/data/cartographie.json). */
export const CORDIS = contenu.cartographie.projets;
export const CORDIS_MAJ = contenu.cartographie.mise_a_jour;
export const DOMS = contenu.cartographie.domaines;

/** Étapes de la page « Notre histoire » (src/data/histoire.json). */
export const HISTOIRE = contenu.histoire;

/** Photos d'action, deux au plus par page, par adresse de page (src/data/photos.json). */
export const PHOTOS = contenu.photos;

/** Récits de la rubrique Impact tels qu'à la dernière génération (src/data/impact.json). */
export const RECITS = contenu.impact;
