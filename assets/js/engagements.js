// Scènes en points de la méthode (page Expertises) : une par engagement de src/data/organisation.json (champ « how »).
// Fonctions pures : la page générée contient l'état final ; la feuille de style allume les points vifs un à un (--i)
// à l'entrée dans l'écran. Repère de 240 x 200.
import { MAP } from "./carte-tchad.js";
import { forme } from "./formes.js";

const n1 = v => +v.toFixed(1);
/** Points en retrait, en un seul tracé : traits de longueur nulle, bouts ronds. */
const fond = (pts, ep) =>
  `<path class="xm-f" style="stroke-width:${ep}" d="${pts.map(([x, y]) => `M${n1(x)} ${n1(y)}h0`).join("")}"/>`;
/** Points vifs, allumés dans l'ordre donné par rang(point, index). */
const vifs = (pts, r, rang = (_, i) => i) =>
  pts.map((p, i) => `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="${r}" style="--i:${rang(p, i)}"/>`).join("");
const scene = (cls, corps) =>
  `<svg class="xm-s xm-s--${cls}" viewBox="0 0 240 200" aria-hidden="true" focusable="false">${corps}</svg>`;

/* 70/30 : cent points, soixante-dix de pratique. */
function part() {
  const p = Array.from({ length: 100 }, (_, i) => [30 + (i % 10) * 20, 10 + Math.floor(i / 10) * 20]);
  return scene("part", fond(p.slice(70), 13) + vifs(p.slice(0, 70), 6.5));
}
/* 23 : le pays, puis un point par province, de proche en proche depuis N'Djaména. */
function provinces() {
  const k = 196 / MAP.h,
    x0 = 120 - (MAP.w * k) / 2,
    c = Object.values(MAP.cent).map(([x, y]) => [x0 + x * k, 2 + y * k]),
    [dx, dy] = MAP.cent["N'Djaména"],
    d = ([x, y]) => Math.hypot(x - (x0 + dx * k), y - (2 + dy * k)),
    rangs = [...c].sort((a, b) => d(a) - d(b)),
    pays = forme("etudes-et-enquetes").map(([x, y]) => [20 + x * 2, y * 2]);
  return scene("pays", fond(pays, 3.2) + vifs(c, 5.4, p => rangs.indexOf(p)));
}
/* J+7 : sept jours de relevés, le septième livré. */
const JOURS = [1, 3, 4, 6, 7, 9, 10];
function semaine() {
  const col = j => Array.from({ length: JOURS[j] }, (_, i) => [24 + j * 32, 190 - i * 20]);
  return scene(
    "jours",
    JOURS.map((_, j) => `<g class="xm-j" style="--i:${j}">${j < 6 ? fond(col(j), 13) : vifs(col(j), 6.5)}</g>`).join("")
  );
}
/* 1:1 : deux cercles se rejoignent, le coach et l'entrepreneur. */
function duo() {
  const rond = x =>
    [56, 38, 20].flatMap((r, k) =>
      Array.from({ length: [22, 15, 8][k] }, (_, i) => {
        const a = (2 * Math.PI * i) / [22, 15, 8][k];
        return [x + r * Math.cos(a), 100 + r * Math.sin(a)];
      })
    );
  return scene("duo", `<g class="xm-g1">${fond(rond(74), 10)}</g><g class="xm-g2">${vifs(rond(166), 5, () => 0)}</g>`);
}

const SCENES = { "70/30": part, 23: provinces, "J+7": semaine, "1:1": duo };
/** Scène de l'engagement b (« 70/30 », « 23 »…) ; vide si le chiffre n'a pas de dessin. */
export const engagement = b => (SCENES[b] ? SCENES[b]() : "");
