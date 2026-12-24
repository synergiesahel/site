// Table des pages du site : adresse, titre et description pour les moteurs de recherche, rendu, comportements.
// outils/generer.mjs écrit un fichier HTML par entrée ; routeur.js s'en sert pour naviguer sans rechargement.
//
// Champs d'une entrée :
//   r          fonction qui renvoie le HTML de la page (elle reçoit les paramètres d'adresse, sans « ? »)
//   b          facultatif : branche les comportements (filtres, carte, formulaire) une fois la page affichée
//   nav        valeur data-nav du lien de menu à marquer comme page courante
//   nom        nom court de la page (fil d'Ariane des données structurées)
//   parent     facultatif : adresse de la page parente dans le fil d'Ariane
//   t, d       titre (balise title) et description (meta description)
//   expertise  facultatif : expertise décrite, pour les données structurées « Service »
//
// Pour ajouter une page : créer pages/<nom>.js qui exporte sa fonction de rendu, l'importer ici et ajouter
// son entrée ci-dessous, ajouter le lien dans le menu de index.html si besoin, puis lancer npm run generer.
import { DATA, PHOTOS } from "./donnees.js";
import { blocPhotos } from "./composants.js";
import { resume, typoPage } from "./outils.js";
import { avecTransitions, avecSuite, avecMotion, MOTIONS_PAGES } from "./habillage.js";
import { pageHome } from "./pages/accueil.js";
import {
  lieAccueil,
  lieHistoire,
  lieProjets,
  lieImpact,
  lieRecit,
  lieExpertises,
  liePlateformes,
  lieEquipe,
  lieCordis
} from "./mouvement.js";
import { pageExpertises, pageExpertise } from "./pages/expertises.js";
import { pageProjets } from "./pages/projets.js";
import { IMPACT, pageImpact, pageArticle } from "./pages/impact.js";
import { pagePlateformes } from "./pages/plateformes.js";
import { pageCordis } from "./pages/cartographie.js";
import { pageHistoire } from "./pages/histoire.js";
import { pageEquipe } from "./pages/equipe.js";
import { pageCandidature, lieCandidature } from "./pages/candidature.js";
import { pageContact, lieContact } from "./pages/contact.js";
import { page404 } from "./pages/introuvable.js";

export const PAGES = {
  "": {
    r: pageHome,
    b: lieAccueil,
    nav: "",
    nom: "Accueil",
    t: "Synergie Sahel · Organisation de conseil et d'études au Tchad",
    d: "Organisation de conseil sahélienne, basée au Tchad : enquêtes de terrain, suivi-évaluation, incubation d'entreprises et plateformes de données dans tout le Tchad."
  },
  expertises: {
    r: pageExpertises,
    b: lieExpertises,
    nav: "expertises",
    nom: "Expertises",
    t: "Expertises · Études, suivi-évaluation et incubation au Tchad",
    d: "Nos métiers, exercés dans tout le Tchad : études et enquêtes, incubation, assistance technique, suivi-évaluation, e-learning, genre et VBG."
  },
  projets: {
    r: pageProjets,
    b: lieProjets,
    nav: "projets",
    nom: "Projets",
    t: "Références au Tchad · Synergie Sahel",
    d: "Mandats conduits au Tchad pour le FIDA, la Banque mondiale, l'Union européenne, le PNUD et la DDC : entrepreneuriat, enquêtes, assistance technique, genre."
  },
  impact: {
    r: pageImpact,
    b: lieImpact,
    nav: "impact",
    nom: "Impact",
    t: "Impact · Résultats mesurés de nos missions au Tchad",
    d: "Résultats mesurés de nos missions au Tchad, récit par récit : le chiffre obtenu sur le terrain, la méthode suivie, les effets observés et le document source."
  },
  plateformes: {
    r: pagePlateformes,
    b: liePlateformes,
    nav: "plateformes",
    nom: "Plateformes",
    t: "Plateformes de données et de collecte au Tchad · Synergie Sahel",
    d: "Zottle (compatible avec ODK, interopérable avec DHIS2), HUB JEUNE et le Chad Conflict and Violence Tracker : collecte hors ligne, tableaux de bord et e-learning conçus au Tchad, pour les réalités du Sahel."
  },
  cartographie: {
    r: pageCordis,
    b: lieCordis,
    nav: "cartographie",
    nom: "Cartographie",
    t: "Cartographie · Projets d'appui à l'entrepreneuriat et au secteur privé au Tchad",
    d: "Cartographie des projets d'appui à l'entrepreneuriat et au secteur privé au Tchad : bailleurs, montants publiés, provinces, contacts et sources, avec carte filtrable et téléchargeable."
  },
  histoire: {
    r: pageHistoire,
    b: lieHistoire,
    nav: "histoire",
    nom: "Notre histoire",
    t: "Notre histoire · Notre parcours depuis 2019",
    d: "Depuis 2019, les mandats de Synergie Sahel racontés par leurs lieux : N'Djaména, Tandjilé, Am-Timan, provinces du SWEDD+."
  },
  equipe: {
    r: pageEquipe,
    b: lieEquipe,
    nav: "equipe",
    nom: "Équipe",
    t: "Équipe · Économistes, data scientists et enquêteurs au Tchad",
    d: "Une équipe permanente au Tchad, présente en province, avec un vivier d'enquêteurs, de coachs et de superviseurs dans tout le Tchad."
  },
  candidature: {
    r: pageCandidature,
    b: lieCandidature,
    nav: "equipe",
    nom: "Candidature",
    parent: "equipe",
    t: "Rejoindre le vivier · Enquêteurs, coachs et consultants au Tchad",
    d: "Formulaire de candidature au vivier de Synergie Sahel : enquêteurs, superviseurs, coachs, analystes et consultants dans tout le Tchad."
  },
  contact: {
    r: pageContact,
    b: lieContact,
    nav: "contact",
    nom: "Contact",
    t: "Contact · Synergie Sahel, organisation de conseil au Tchad",
    d: "Écrivez à Synergie Sahel pour une étude, une enquête, un suivi-évaluation ou un programme d'incubation au Tchad. Réponse sous 48 heures, siège à N'Djaména."
  }
};

/* Une page par expertise : /expertises/<slug>/ */
DATA.expertises.forEach(e => {
  PAGES["expertises/" + e.s] = {
    r: () => pageExpertise(e),
    b: lieRecit,
    nav: "expertises",
    nom: e.k,
    parent: "expertises",
    t: e.st,
    d: e.sd,
    expertise: e
  };
});

/* Pages composées en entier par leur module : pas de photos, de bloc « Voir aussi » ni de transitions ajoutés. */
const COMPOSEES = new Set([
  "",
  "histoire",
  "projets",
  "impact",
  "plateformes",
  "equipe",
  "cartographie",
  "expertises",
  ...DATA.expertises.map(e => "expertises/" + e.s)
]);

/* Photos d'action (src/data/photos.json) : insérées après la première section des pages concernées. */
const avecPhotos = (k, r0) =>
  !PHOTOS[k] || COMPOSEES.has(k)
    ? r0
    : q => {
        const h = r0(q),
          n = h.indexOf("</section>") + 10;
        return h.slice(0, n) + blocPhotos(k) + h.slice(n);
      };
Object.keys(PAGES).forEach(k => {
  PAGES[k].r = avecPhotos(k, PAGES[k].r);
});

/* Bloc « Voir aussi » avant le bandeau final de chaque page. */
Object.keys(PAGES).forEach(k => {
  if (!COMPOSEES.has(k)) PAGES[k].r = avecSuite(k, PAGES[k].r);
});

/** Une page par récit Impact publié : /impact/<slug>/. À relancer quand la liste des récits change. */
export function majPagesImpact() {
  Object.keys(PAGES).forEach(k => {
    if (k.indexOf("impact/") === 0) delete PAGES[k];
  });
  IMPACT.forEach(a => {
    PAGES["impact/" + a.slug] = {
      r: () => pageArticle(a),
      b: lieRecit,
      nav: "impact",
      nom: a.titre,
      parent: "impact",
      t: a.titre + " · Synergie Sahel",
      d: resume(a.chapo)
    };
  });
}
majPagesImpact();

/* En-têtes animés des pages intérieures, puis transitions entre sections sur toutes les pages. */
Object.keys(PAGES).forEach(k => {
  if (COMPOSEES.has(k)) return;
  if (MOTIONS_PAGES[k]) PAGES[k].r = avecMotion(MOTIONS_PAGES[k], PAGES[k].r, k);
  PAGES[k].r = avecTransitions(PAGES[k].r);
});

/* Espaces insécables du français, sur tout le texte affiché. Les récits Impact les reçoivent déjà (pages/impact.js). */
const avecTypo = r => q => typoPage(r(q));
Object.keys(PAGES).forEach(k => {
  if (!k.startsWith("impact/")) PAGES[k].r = avecTypo(PAGES[k].r);
});

/** Page affichée pour une adresse inconnue. */
export const P404 = {
  r: avecTypo(avecTransitions(avecMotion(MOTIONS_PAGES["404"], page404, "404"))),
  nav: null,
  nom: "Page introuvable",
  t: "Page introuvable · Synergie Sahel",
  d: ""
};
