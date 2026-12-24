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
import { resume } from "./outils.js";
import { avecTransitions, avecSuite, avecMotion, MOTIONS_PAGES } from "./habillage.js";
import { pageHome } from "./pages/accueil.js";
import { lieAccueil, lieHistoire } from "./mouvement.js";
import { pageExpertises, pageExpertise } from "./pages/expertises.js";
import { pageProjets, lieProjets } from "./pages/projets.js";
import { IMPACT, pageImpact, pageArticle } from "./pages/impact.js";
import { pagePlateformes, liePlateformes } from "./pages/plateformes.js";
import { pageCordis, lieCordis } from "./pages/cartographie.js";
import { pageHistoire } from "./pages/histoire.js";
import { pageEquipe, lieEquipe } from "./pages/equipe.js";
import { pageCandidature, lieCandidature } from "./pages/candidature.js";
import { pageContact, lieContact } from "./pages/contact.js";
import { page404 } from "./pages/introuvable.js";

export const PAGES = {
  "": {
    r: pageHome,
    b: lieAccueil,
    nav: "",
    nom: "Home",
    t: "Synergie Sahel · Consulting and research organisation in Chad",
    d: "Consulting organisation based in N'Djaména: field surveys, monitoring and evaluation, business incubation and data platforms across Chad."
  },
  expertises: {
    r: pageExpertises,
    nav: "expertises",
    nom: "Expertise",
    t: "Expertise · Research, monitoring and evaluation, and incubation in Chad",
    d: "What we do across Chad: studies and surveys, incubation, technical assistance, monitoring and evaluation, e-learning, gender and GBV."
  },
  projets: {
    r: pageProjets,
    b: lieProjets,
    nav: "projets",
    nom: "Projects",
    t: "References in Chad · Synergie Sahel",
    d: "Assignments carried out in Chad for IFAD, the World Bank, the European Union, UNDP and SDC: entrepreneurship, surveys, technical assistance, gender."
  },
  impact: {
    r: pageImpact,
    nav: "impact",
    nom: "Impact",
    t: "Impact · Measured results of our assignments in Chad",
    d: "Measured results of our assignments in Chad, story by story: the figure obtained in the field, the method used, what it changes and the source document."
  },
  plateformes: {
    r: pagePlateformes,
    b: liePlateformes,
    nav: "plateformes",
    nom: "Platforms",
    t: "Data and data collection platforms in Chad · Synergie Sahel",
    d: "Zottle (ODK-compatible, interoperable with DHIS2), HUB JEUNE and the Chad Conflict and Violence Tracker: offline data collection, dashboards and e-learning designed in N'Djaména."
  },
  cartographie: {
    r: pageCordis,
    b: lieCordis,
    nav: "cartographie",
    nom: "Project map",
    t: "Project map · Support for entrepreneurship and the private sector in Chad",
    d: "Mapping of projects supporting entrepreneurship and the private sector in Chad: funders, published amounts, provinces, contacts and sources, with a map you can filter and download."
  },
  histoire: {
    r: pageHistoire,
    b: lieHistoire,
    nav: "histoire",
    nom: "Our history",
    t: "Our history · Our path since 2019",
    d: "Since 2019, the assignments of Synergie Sahel told through the places where they happened: N'Djaména, Tandjilé, Am-Timan, SWEDD+ provinces."
  },
  equipe: {
    r: pageEquipe,
    b: lieEquipe,
    nav: "equipe",
    nom: "Team",
    t: "Team · Economists, data scientists and enumerators in Chad",
    d: "A team in N'Djaména and provincial offices, with a roster of enumerators, coaches and supervisors across Chad."
  },
  candidature: {
    r: pageCandidature,
    b: lieCandidature,
    nav: "equipe",
    nom: "Application",
    parent: "equipe",
    t: "Join our roster · Enumerators, coaches and consultants in Chad",
    d: "Application form for the Synergie Sahel roster: enumerators, supervisors, coaches, analysts and consultants across Chad."
  },
  contact: {
    r: pageContact,
    b: lieContact,
    nav: "contact",
    nom: "Contact",
    t: "Contact · Synergie Sahel, consulting organisation in N'Djaména",
    d: "Write to Synergie Sahel for a study, a survey, monitoring and evaluation or an incubation programme in Chad. Reply within 48 hours, head office in N'Djaména."
  }
};

/* Une page par expertise : /expertises/<slug>/ */
DATA.expertises.forEach(e => {
  PAGES["expertises/" + e.s] = {
    r: () => pageExpertise(e),
    nav: "expertises",
    nom: e.k,
    parent: "expertises",
    t: e.st,
    d: e.sd,
    expertise: e
  };
});

/* Pages composées en entier par leur module : pas de photos, de bloc « Voir aussi » ni de transitions ajoutés. */
const COMPOSEES = new Set(["", "histoire"]);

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
      r: avecTransitions(avecSuite("impact/" + a.slug, () => pageArticle(a))),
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

/** Page affichée pour une adresse inconnue. */
export const P404 = {
  r: avecTransitions(avecMotion(MOTIONS_PAGES["404"], page404, "404")),
  nav: null,
  nom: "Page not found",
  t: "Page not found · Synergie Sahel",
  d: ""
};
