// Habillage commun des pages : transitions animées entre sections, en-têtes animés des pages intérieures,
// bloc « Voir aussi » en fin de page. pages.js applique ces fonctions à chaque entrée de PAGES.
import { DATA, CORDIS } from "./donnees.js";
import { esc, typo } from "./outils.js";
import { tuile } from "./composants.js";

/* Transitions entre sections : une jointure mécanique à chaque changement de fond, dessinée en CSS (site.css,
   « Jointures mécaniques »). Entre deux fonds différents, des dents de crémaillère de la couleur suivante montent
   l'une après l'autre ; entre deux sections de même fond, un pignon tourne sur une crémaillère. Rien n'est animé
   avant que la jointure n'entre dans l'écran (engrener() dans animations.js), rien du tout si le visiteur demande
   moins d'animations. */
const TONS = [
  [/blocs--chaine/, "chaine"],
  [/blocs--joint/, "blocsj"],
  /* Autres grilles de blocs de couleur (Impact) : jointives avec une section sombre, comme sur Expertises. */
  [/^blocs\b/, "chaine"],
  [/joint-blanc/, "blancj"],
  [/band--rouille/, "rouille"],
  [/hero--sombre|\bdiapo\b|band--sombre|cta-band|tete-motion--sombre/, "sombre"],
  [/band--sable/, "sable"],
  [/band--tint|tete-motion--clair/, "creme"]
];
const tonDe = cls => {
  for (const [re, t] of TONS) if (re.test(cls)) return t;
  return "blanc";
};
const DENTS = 8;
const dents = n => "<i></i>".repeat(n);
/** Pignon de z dents, rayon extérieur r, centré sur (0, 0) : contour en un seul chemin. */
function pignon(z, r) {
  const ri = r * 0.78,
    pas = (2 * Math.PI) / z,
    pts = [];
  for (let k = 0; k < z; k++) {
    const a = k * pas;
    [
      [ri, a],
      [r, a + pas * 0.18],
      [r, a + pas * 0.5],
      [ri, a + pas * 0.68]
    ].forEach(([rr, aa]) => pts.push(`${(rr * Math.cos(aa)).toFixed(1)} ${(rr * Math.sin(aa)).toFixed(1)}`));
  }
  return `M${pts.join("L")}Z M${(r * 0.28).toFixed(1)} 0a${(r * 0.28).toFixed(1)} ${(r * 0.28).toFixed(1)} 0 1 0 ${(-r * 0.56).toFixed(1)} 0a${(r * 0.28).toFixed(1)} ${(r * 0.28).toFixed(1)} 0 1 0 ${(r * 0.56).toFixed(1)} 0Z`;
}
const ROUES = `<svg class="joint-roues" viewBox="-40 -40 125 80" focusable="false"><path class="joint-roue joint-roue--1" fill-rule="evenodd" d="${pignon(12, 30)}"/><path class="joint-roue joint-roue--2" fill-rule="evenodd" transform="translate(45 -14)" d="${pignon(8, 20)}"/></svg>`;
const MEME_FOND = { blanc: 1, creme: 1 };
const joint = (a, b) =>
  a === b
    ? MEME_FOND[a]
      ? `<div class="joint joint--meca joint--de-${a}" aria-hidden="true"><span class="joint-cremaillere"></span>${ROUES}</div>`
      : ""
    : `<div class="joint joint--de-${a} joint--vers-${b}" aria-hidden="true"><span class="joint-dents">${dents(DENTS)}</span></div>`;
/* Page Projets : sous les blocs de domaines, les dents pendent de la couleur des blocs de la dernière rangée. */
const JOINTS = {
  "blocsj>blancj": `<div class="joint joint--pendant joint--de-blanc" aria-hidden="true"><span class="joint-dents">${dents(12)}</span></div>`,
  /* Blocs de couleur enchaînés (Expertises) : jointifs entre eux et avec le bandeau rouille qui suit. */
  "sombre>chaine": "",
  "chaine>chaine": "",
  "chaine>rouille": ""
};
const SANS_J = t => (t === "blocsj" || t === "blancj" || t === "chaine" ? "blanc" : t);
function liaison(a, b) {
  if (a + ">" + b in JOINTS) return JOINTS[a + ">" + b];
  return joint(SANS_J(a), SANS_J(b));
}
function decouper(h) {
  const blocs = [],
    re = /<(\/?)(section|article|div)\b[^>]*>/g;
  let p = 0,
    d = 0,
    debut = 0,
    m;
  while ((m = re.exec(h))) {
    if (m[1]) {
      d--;
      if (d === 0) {
        blocs.push(h.slice(debut, re.lastIndex));
        p = re.lastIndex;
      }
    } else {
      if (d === 0) {
        if (h.slice(p, m.index).trim()) blocs.push(h.slice(p, m.index));
        debut = m.index;
      }
      d++;
    }
  }
  if (h.slice(p).trim()) blocs.push(h.slice(p));
  return blocs;
}
function transitions(h) {
  const blocs = decouper(h);
  let out = "",
    prec = null;
  blocs.forEach(b => {
    const m = /^\s*<(section|article|div)\b[^>]*class="([^"]*)"/.exec(b),
      vide = /^\s*<div class="p[bt]-[a-z]+"><\/div>\s*$/.test(b);
    if (!m || vide) {
      out += b;
      return;
    }
    const t = tonDe(m[2]);
    if (prec) out += liaison(prec, t);
    out += b;
    prec = t;
  });
  return out + (prec ? liaison(prec, "brun") : "");
}
export const avecTransitions = r => {
  if (r.__t) return r;
  const f = q => transitions(r(q));
  f.__t = 1;
  return f;
};

/* Voir aussi : trois pages proposées en fin de chaque page, pour qu'une lecture ne s'arrête pas sur une impasse. */
const VERS = {
  expertises: ["Expertises", "Six métiers, de l'enquête de terrain à l'incubation d'entreprises."],
  projets: ["Projets", `${DATA.projets.length} mandats conduits au Tchad, province par province.`],
  cartographie: [
    "Cartographie",
    `${CORDIS.length} projets d'appui à l'entrepreneuriat, filtrables et téléchargeables.`
  ],
  impact: ["Impact", "Les chiffres relevés à la fin de nos missions, avec leur méthode."],
  plateformes: ["Plateformes", "Zottle, HUB JEUNE et le Chad Conflict and Violence Tracker."],
  histoire: ["Notre histoire", "Nos mandats de 2019 à 2026, lieu par lieu."],
  equipe: ["Équipe", "Direction, board consultatif, équipe et consultants associés."],
  candidature: ["Rejoindre le vivier", "Enquêteurs, superviseurs, coachs et consultants dans les 23 provinces."]
};
const SUITES = {
  expertises: ["projets", "impact", "cartographie"],
  projets: ["impact", "cartographie", "histoire"],
  cartographie: ["projets", "plateformes", "impact"],
  impact: ["projets", "expertises", "histoire"],
  plateformes: ["cartographie", "projets", "impact"],
  histoire: ["projets", "impact", "equipe"],
  equipe: ["candidature", "histoire", "projets"],
  candidature: ["equipe", "histoire", "projets"],
  contact: ["projets", "impact", "expertises"],
  "expertises/*": ["projets", "impact", "equipe"],
  "impact/*": ["impact", "projets", "expertises"]
};
const blocSuite = k => {
  const l = SUITES[k] || SUITES[k.split("/")[0] + "/*"];
  if (!l) return "";
  return `<section class="sec band band--sable suite pb-xl"><h2 class="h2 h2--sec">Voir aussi</h2><div class="tiles tiles--3">${l.map(c => tuile(VERS[c][0], esc(typo(VERS[c][1])), `/${c}/`)).join("")}</div></section>`;
};
export const avecSuite = (k, r) => q => {
  const h = r(q),
    b = blocSuite(k);
  if (!b) return h;
  const n = h.lastIndexOf('<section class="cta-band">');
  return n < 0 ? h + b : h.slice(0, n) + b + h.slice(n);
};

/* En-têtes des pages intérieures : aplat sombre ou clair, et à droite six colonnes de couleur qui montent l'une
   après l'autre au chargement, comme les pistons d'une mécanique (CSS seul, figé si le visiteur demande moins
   d'animations). La valeur donne le ton de l'en-tête ; le motif des colonnes change d'une rubrique à l'autre. */
export const MOTIONS_PAGES = {
  expertises: "sombre",
  projets: "clair",
  cartographie: "sombre",
  plateformes: "sombre",
  impact: "clair",
  histoire: "sombre",
  equipe: "clair",
  candidature: "sombre",
  contact: "sombre",
  "expertises/etudes-et-enquetes": "clair",
  "expertises/entrepreneuriat-et-incubation": "clair",
  "expertises/assistance-technique": "sombre",
  "expertises/suivi-evaluation": "clair",
  "expertises/numerique-et-formation": "sombre",
  "expertises/genre-et-cohesion-sociale": "clair",
  404: "clair"
};
const TETE = '<section class="sec pt-page pb-md">';
/** Motif des colonnes (1 à 3) tiré du nom de la page, pour que deux rubriques voisines ne se ressemblent pas. */
const motifDe = k => 1 + ([...String(k)].reduce((s, c) => s + c.charCodeAt(0), 0) % 3);
export const avecMotion = (ton, r, k) => q => {
  const h = r(q);
  if (!ton || h.indexOf(TETE) < 0) return h;
  return h.replace(
    TETE,
    `<section class="sec pt-page pb-md tete-motion tete-motion--${ton}"><div class="tete-fond" aria-hidden="true"><span class="tete-blocs tete-blocs--${motifDe(k)}">${dents(6)}</span></div>`
  );
};
