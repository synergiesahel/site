// Habillage commun des pages : transitions animées entre sections, en-têtes animés des pages intérieures,
// bloc « Voir aussi » en fin de page. pages.js applique ces fonctions à chaque entrée de PAGES.
import { DATA, CORDIS } from "./donnees.js";
import { esc, typo } from "./outils.js";
import { MOTION, tuile } from "./composants.js";

/* Transitions entre sections : un bloc animé à chaque changement de fond, choisi d'après les deux fonds qu'il relie ;
   entre deux sections de même fond, une transition mécanique (engrenages sur une crémaillère, t9-engrenages). */
const TONS = [
  [/blocs--joint/, "blocsj"],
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
const BANDE_T = (f, cls) =>
  `<div class="motion transition${cls ? " " + cls : ""}" aria-hidden="true"><img src="/assets/motions/${f}.svg" alt="" width="1600" height="160" loading="lazy" decoding="async"></div>`;
/* Jointures propres à la page Projets : bas des blocs de domaines vers les références (une image par mise en page
   de la grille), puis références vers « Voir aussi ». Les tons suffixés « j » valent « blanc » partout ailleurs. */
const JOINT_IMG = (f, cls) =>
  `<img class="${cls}" src="/assets/motions/${f}.svg" alt="" width="1600" height="120" loading="lazy" decoding="async">`;
const JOINTS = {
  "blocsj>blancj": `<div class="motion transition transition--meca transition--joint" aria-hidden="true">${JOINT_IMG("t9-joint-blocs-blanc", "jt-bureau")}${JOINT_IMG("t9-joint-blocs-blanc-tablette", "jt-tablette")}${JOINT_IMG("t9-joint-sable-blanc", "jt-mobile")}</div>`,
  "blancj>sable": BANDE_T("t9-joint-blanc-sable", "transition--meca transition--joint")
};
function liaison(a, b, n) {
  if (JOINTS[a + ">" + b]) return JOINTS[a + ">" + b];
  return liaisonBase(a === "blocsj" || a === "blancj" ? "blanc" : a, b === "blocsj" || b === "blancj" ? "blanc" : b, n);
}
function liaisonBase(a, b, n) {
  const clair = n % 2 ? "t6-arcs" : "t1-dunes";
  const R = {
    "blanc>creme": BANDE_T(clair),
    "creme>blanc": BANDE_T(clair, "transition--inverse"),
    "creme>sombre": BANDE_T("t2-vague"),
    "sombre>creme": BANDE_T(n === 0 ? "t7-lever" : "t2-vague", n === 0 ? "" : "transition--inverse"),
    "blanc>sombre": BANDE_T(clair, "transition--demi") + BANDE_T("t2-vague", "transition--demi"),
    "sombre>blanc":
      BANDE_T("t2-vague", "transition--inverse transition--demi") +
      BANDE_T(clair, "transition--inverse transition--demi"),
    "sombre>brun": "",
    "creme>brun": BANDE_T("t2-vague"),
    "blanc>brun": BANDE_T(clair, "transition--demi") + BANDE_T("t2-vague", "transition--demi"),
    "blanc>rouille": BANDE_T("t9-joint-blanc-rouille", "transition--meca transition--joint"),
    "rouille>sable": BANDE_T("t9-joint-rouille-sable", "transition--meca transition--joint"),
    "sable>sombre": BANDE_T("t9-joint-sable-sombre", "transition--meca transition--joint"),
    "blanc>blanc": BANDE_T("t9-engrenages", "transition--meca"),
    "creme>creme": BANDE_T("t9-engrenages", "transition--meca")
  };
  return R[a + ">" + b] || "";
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
/* Page en aplats joints (Expertises, marquée par la classe page-aplats) : les sections se touchent, séparées par une
   crémaillère, bande dentée qui avance avec le défilement et entraîne un pignon (animations.js, mecanique). */
const PIGNON =
  '<svg class="pignon" viewBox="-20 -20 40 40" focusable="false"><path d="M0.0 -13.5 L2.8 -17.8 L5.6 -17.1 L6.1 -12.0 L7.9 -10.9 L12.7 -12.7 L14.6 -10.6 L12.0 -6.1 L12.8 -4.2 L17.8 -2.8 L18.0 0.0 L13.3 2.1 L12.8 4.2 L16.0 8.2 L14.6 10.6 L9.5 9.5 L7.9 10.9 L8.2 16.0 L5.6 17.1 L2.1 13.3 L0.0 13.5 L-2.8 17.8 L-5.6 17.1 L-6.1 12.0 L-7.9 10.9 L-12.7 12.7 L-14.6 10.6 L-12.0 6.1 L-12.8 4.2 L-17.8 2.8 L-18.0 0.0 L-13.3 -2.1 L-12.8 -4.2 L-16.0 -8.2 L-14.6 -10.6 L-9.5 -9.5 L-7.9 -10.9 L-8.2 -16.0 L-5.6 -17.1 L-2.1 -13.3Z"/><circle r="5"/></svg>';
const CREMAILLERE = n =>
  `<div class="cremaillere${n % 2 ? " cremaillere--inverse" : ""}" aria-hidden="true"><span class="cremaillere-dents"></span>${PIGNON}</div>`;
function transitionsAplats(h) {
  let out = "",
    n = 0;
  decouper(h).forEach((b, i) => {
    if (/^\s*<div class="p[bt]-[a-z]+"><\/div>\s*$/.test(b)) return;
    if (i && /^\s*<(section|article)\b/.test(b)) out += CREMAILLERE(n++);
    out += b;
  });
  return out + CREMAILLERE(n);
}
function transitions(h) {
  if (/class="[^"]*\bpage-aplats\b/.test(h)) return transitionsAplats(h);
  const blocs = decouper(h);
  let out = "",
    prec = null,
    n = 0;
  blocs.forEach(b => {
    const m = /^\s*<(section|article|div)\b[^>]*class="([^"]*)"/.exec(b),
      vide = /^\s*<div class="p[bt]-[a-z]+"><\/div>\s*$/.test(b);
    if (!m || vide) {
      out += b;
      return;
    }
    const t = tonDe(m[2]);
    if (prec) {
      const l = liaison(prec, t, n);
      if (l) {
        out += l;
        n++;
      }
    }
    out += b;
    prec = t;
  });
  return out + (prec ? liaison(prec, "brun", n) : "");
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

/* En-têtes animés des pages intérieures : [fichier, "sombre" ou "clair"] */
export const MOTIONS_PAGES = {
  expertises: ["i2-convergence", "sombre"],
  projets: ["06-piste", "clair"],
  cartographie: ["i8-reseau", "sombre"],
  plateformes: ["i8-reseau", "sombre"],
  impact: ["i6-ligne", "clair"],
  histoire: ["03-braises", "sombre"],
  equipe: ["i3-orbites", "clair"],
  candidature: ["13-constellation", "sombre"],
  contact: ["14-nuit", "sombre"],
  "expertises/etudes-et-enquetes": ["i1-grille", "clair"],
  "expertises/entrepreneuriat-et-incubation": ["08-pousses", "clair"],
  "expertises/assistance-technique": ["i2-convergence", "sombre"],
  "expertises/suivi-evaluation": ["i1-grille", "clair"],
  "expertises/numerique-et-formation": ["12-mosaique", "sombre"],
  "expertises/genre-et-cohesion-sociale": ["i5-arcs", "clair"],
  404: ["07-arbre", "clair"]
};
const TETE = '<section class="sec pt-page pb-md">';
export const avecMotion = (m, r) => q => {
  const h = r(q);
  if (!m || h.indexOf(TETE) < 0) return h;
  return h.replace(
    TETE,
    `<section class="sec pt-page pb-md tete-motion tete-motion--${m[1]}">${MOTION(m[0], "tete-fond", 1)}`
  );
};
