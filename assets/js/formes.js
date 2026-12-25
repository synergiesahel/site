// Dessins en points des six expertises : une carte, des paliers, un document, une courbe, un téléphone, un cercle.
// Fonctions pures, sans navigateur : la page générée contient le dessin fixe, savoirs.js l'anime sur grand écran.
// Repère de 100 x 100 ; chaque dessin est une liste de points [x, y, vif] (vif : 1 pour la partie mise en avant).
import { MAP } from "./carte-tchad.js";

/** Pas de la trame, commun à tous les dessins. */
export const PAS = 3.4;

/* Point dans un contour « M x,y x,y … Z » (règle pair-impair). */
const CONTOURS = Object.values(MAP.paths).map(d =>
  d
    .split("M")
    .filter(Boolean)
    .map(c => (c.match(/-?[\d.]+,-?[\d.]+/g) || []).map(p => p.split(",").map(Number)))
);
const dans = (x, y) =>
  CONTOURS.some(anneaux => {
    let ok = false;
    for (const a of anneaux)
      for (let i = 0, j = a.length - 1; i < a.length; j = i++)
        if (a[i][1] > y !== a[j][1] > y && x < ((a[j][0] - a[i][0]) * (y - a[i][1])) / (a[j][1] - a[i][1]) + a[i][0])
          ok = !ok;
    return ok;
  });

/** Trame carrée de c colonnes sur l lignes, centrée ; garder(i, j) : -1 sans point, 0 point en retrait, 1 point vif. */
function trame(c, l, garder) {
  const out = [];
  for (let j = 0; j < l; j++)
    for (let i = 0; i < c; i++) {
      const v = garder(i, j);
      if (v >= 0) out.push([50 + (i - (c - 1) / 2) * PAS, 50 + (j - (l - 1) / 2) * PAS, v]);
    }
  return out;
}

/* Études : le Tchad, et un échantillon tiré à intervalle régulier. */
function carte() {
  const k = 98 / MAP.h,
    p = PAS / k,
    out = [];
  for (let l = 0, y = p / 2; y < MAP.h; l++, y += p * 0.866)
    for (let x = l % 2 ? p : p / 2; x < MAP.w; x += p)
      if (dans(x, y) || dans(x + 5, y)) out.push([50 + (x - MAP.w / 2) * k, 1 + y * k, 0]);
  return out.map(([x, y], i) => [x, y, i % 7 === 3 ? 1 : 0]);
}
/* Entrepreneuriat : des paliers qui montent, le dernier atteint. */
const paliers = () =>
  trame(29, 24, (i, j) => {
    const m = Math.floor(i / 6);
    return i % 6 === 5 || 23 - j >= 4 + m * 5 ? -1 : m === 4 ? 1 : 0;
  });
/* Assistance technique : une page, son titre et un passage retenu. */
const LIGNES = [0, 0, 11, 7, 0, 15, 15, 14, 9, 0, 15, 15, 12, 0, 15, 14, 15, 6];
const page = () =>
  trame(21, 27, (i, j) => {
    if (!i || !j || i === 20 || j === 26) return 0;
    const n = LIGNES[Math.floor(j / 1.4)] || 0;
    return i >= 3 && i < 3 + n ? (j < 6 || (j > 13 && j < 19) ? 1 : 0) : -1;
  });
/* Suivi-évaluation : une série de mesures sous sa courbe. */
const HAUT = i => 7 + i * 0.42 + 3.4 * Math.sin(i * 0.55) + 1.6 * Math.sin(i * 1.3);
const courbe = () =>
  trame(28, 24, (i, j) => {
    const h = Math.round(HAUT(i)),
      y = 23 - j;
    return y === h || y === h - 1 ? 1 : y < h - 1 && (i + y) % 2 === 0 ? 0 : -1;
  });
/* Numérique : un téléphone et la leçon prête à être lue. */
const telephone = () =>
  trame(16, 28, (i, j) => {
    const coin = (i < 1 || i > 14) && (j < 1 || j > 26);
    if (coin) return -1;
    if (i < 1 || i > 14 || j < 1 || j > 26) return 0;
    if (j === 24) return i > 5 && i < 10 ? 0 : -1;
    const dy = Math.abs(j - 11.5);
    if (i >= 5 && i <= 11 && dy <= (11 - i) * 0.75 + 0.6) return 1;
    return j > 18 && j < 23 && j % 2 && i > 2 && i < (j === 21 ? 10 : 13) ? 0 : -1;
  });
/* Genre et cohésion sociale : un cercle de discussion, une place sur deux. */
function cercle() {
  const out = [];
  [18, 27, 36, 45].forEach((r, k) => {
    const n = [16, 24, 32, 40][k];
    for (let i = 0; i < n; i++) {
      const a = (2 * Math.PI * (i + (k % 2) / 2)) / n;
      out.push([50 + r * Math.cos(a), 50 + r * Math.sin(a), i % 2]);
    }
  });
  return out;
}

const FORMES = {
  "etudes-et-enquetes": carte(),
  "entrepreneuriat-et-incubation": paliers(),
  "assistance-technique": page(),
  "suivi-evaluation": courbe(),
  "numerique-et-formation": telephone(),
  "genre-et-cohesion-sociale": cercle()
};
/** Points d'une expertise : [[x, y, vif]], dans un carré de 100. La carte sert tant qu'une expertise n'a pas son dessin. */
export const forme = s => FORMES[s] || FORMES["etudes-et-enquetes"];
/** Rayon des points : plus gros quand le dessin en compte peu. */
export const rayon = s => (s === "genre-et-cohesion-sociale" ? 2.1 : PAS * 0.36);

/** Dessin fixe : deux tracés de points ronds (traits de longueur nulle), l'un en retrait, l'autre vif. */
export function dessin(s, cls) {
  const trait = v =>
    forme(s)
      .filter(p => p[2] === v)
      .map(([x, y]) => `M${+x.toFixed(1)} ${+y.toFixed(1)}h0`)
      .join("");
  return `<svg class="${cls}" viewBox="0 0 100 100" style="--ep:${(rayon(s) * 2).toFixed(2)}" aria-hidden="true" focusable="false"><path d="${trait(0)}"/><path class="est-vif" d="${trait(1)}"/></svg>`;
}

/* Ordre dans lequel un dessin se remplit, de 0 à 1 : le geste de chaque expertise. */
const TOUR = 2 * Math.PI;
const ORDRES = {
  /* Du nord au sud, comme une équipe qui avance d'une localité à l'autre. */
  "etudes-et-enquetes": (x, y) => y / 100,
  /* Un palier après l'autre, chacun de bas en haut. */
  "entrepreneuriat-et-incubation": (x, y) => {
    const m = Math.floor(((x - 50) / PAS + 14.2) / 6);
    return (m + (1 - (y - 9) / 82)) / 5;
  },
  /* Ligne à ligne, de gauche à droite. */
  "assistance-technique": (x, y) => (Math.round((y - 5) / PAS) + x / 100) / 27,
  /* Relevé après relevé. */
  "suivi-evaluation": x => x / 100,
  /* La leçon démarre, puis le texte se lit. */
  "numerique-et-formation": (x, y, v) => (v ? (0.45 * (x - 30)) / 40 : y < 60 ? 0.1 : 0.45 + (0.55 * (y - 60)) / 40),
  /* Un tour de parole. */
  "genre-et-cohesion-sociale": (x, y) => ((Math.atan2(y - 50, x - 50) + TOUR * 1.25) % TOUR) / TOUR
};
/** Rang de chaque point dans le geste de l'expertise, de 0 (premier) à 1 (dernier). */
export function ordre(s) {
  const f = ORDRES[s] || ORDRES["etudes-et-enquetes"];
  return forme(s).map(p => Math.min(1, Math.max(0, f(...p))));
}
