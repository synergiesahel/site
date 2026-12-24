// Carte du Tchad en points, sur <canvas> : les points des provinces choisies s'allument en onde depuis leur centre.
// Commune à Notre histoire (parcours.js), à Projets (references.js) et à la Cartographie (registre.js). Navigateur seulement. Le dessin ne tourne que
// pendant une transition ; le Sahel et les frontières voisines sont peints une fois par taille d'écran, puis recopiés.
import { MAP } from "./carte-tchad.js";
import { FRONTIERES, SAHEL } from "./carte-voisins.js";
import { semis, pastilles } from "./scene.js";
import { $, calme } from "./outils.js";

const PAS = 14.8,
  DUREE = 520,
  RETARD = 1.15;
const doux = x => x * x * (3 - 2 * x);
const NOMS = Object.keys(MAP.paths);
export const centre = n => MAP.cent[n];
/** Milieu d'une liste de provinces ; N'Djaména si la liste est vide. */
export const foyer = provs => {
  const c = (provs.length ? provs : ["N'Djaména"]).map(centre);
  return [0, 1].map(i => c.reduce((s, p) => s + p[i], 0) / c.length);
};

/** Hauteur de l'en-tête fixe, donnée au panneau collant de la section (--tete). */
export function poserTete(sec) {
  const e = $(".site-header");
  sec.style.setProperty("--tete", `${getComputedStyle(e).position === "sticky" ? e.offsetHeight : 0}px`);
}

/**
 * scene : élément qui contient le <canvas> ; marges() : { haut, bas } laissés libres pour les textes ;
 * montree() : vrai si la carte est affichée à cette taille d'écran ; pret() : appelé après chaque mesure.
 * Renvoie { montrer, province, arreter } ou null si le navigateur ne sait pas dessiner.
 * montrer({ force, de, noms, ronds, partout }) : force(province) de 0 à 1 ; de : départ de l'onde ; noms : provinces à
 * nommer, ou [province, texte] ; ronds : provinces marquées d'un disque ; partout : vrai pour un mandat à portée nationale.
 */
export function cartePoints(scene, { marges, montree = () => true, pret }) {
  const toile = scene.querySelector("canvas"),
    ctx = toile && toile.getContext("2d");
  if (!ctx || !window.Path2D) return null;
  const fixe = calme(),
    st = getComputedStyle(scene),
    teinte = v => st.getPropertyValue(v).trim(),
    [[terne, vif, sahel]] = pastilles([[teinte("--sable-ombre"), teinte("--orange-clair"), teinte("--orange")]]),
    noir = teinte("--noir"),
    sable = teinte("--sable"),
    front = new Path2D(FRONTIERES),
    formes = Object.values(MAP.paths).map(d => new Path2D(d)),
    fond = document.createElement("canvas");

  let graines = [],
    semees = new Set(),
    L = 0,
    H = 0,
    dpr = 1,
    cam = { x: 0, y: 0, k: 1 },
    vue = null,
    t0 = 0,
    demande = 0;

  function mesurer() {
    if (!montree()) return false;
    if (!graines.length) {
      graines = semis(PAS).map(([x, y, p]) => ({ x, y, p, v: 0, de: 0, a: 0, r: 0 }));
      semees = new Set(graines.map(g => NOMS[g.p]));
    }
    const r = scene.getBoundingClientRect(),
      { haut, bas } = marges(r);
    [L, H] = [r.width, r.height];
    dpr = Math.min(2, window.devicePixelRatio || 1);
    toile.width = Math.round(L * dpr);
    toile.height = Math.round(H * dpr);
    const k = Math.min((L * 0.8) / MAP.w, (H - haut - bas) / MAP.h);
    cam = { k, x: (L - MAP.w * k) / 2, y: haut + (H - haut - bas - MAP.h * k) / 2 };
    peindreFond();
    return true;
  }
  /* Le Sahel et les frontières autour du Tchad, en retrait. */
  function peindreFond() {
    const { x, y, k } = cam,
      c = fond.getContext("2d"),
      r = 3.4 * k;
    fond.width = toile.width;
    fond.height = toile.height;
    c.scale(dpr, dpr);
    c.translate(x, y);
    c.globalAlpha = 0.5;
    for (const [px, py] of SAHEL)
      if (x + px * k > -4 && x + px * k < L + 4) c.drawImage(sahel, px * k - r, py * k - r, 2 * r, 2 * r);
    c.globalAlpha = 0.16;
    c.scale(k, k);
    c.lineWidth = 1.2 / k;
    c.strokeStyle = sable;
    c.stroke(front);
  }

  const disque = (img, [px, py], r) => ctx.drawImage(img, cam.x + px * cam.k - r, cam.y + py * cam.k - r, 2 * r, 2 * r);
  function ecrireNoms() {
    const { x, y, k } = cam;
    ctx.font = `600 15px ${st.fontFamily}`;
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    /* Du haut vers le bas, chaque nom au moins 20 px sous le précédent. */
    let dessus = -99;
    vue.noms.forEach(([n, texte]) => {
      const c = centre(n),
        l = ctx.measureText(texte).width,
        px = x + c[0] * k,
        py = y + c[1] * k,
        tx = px + 16 + l > L - 12 ? px - 22 - l : px + 22,
        ty = Math.max(py, dessus + 20);
      dessus = ty;
      ctx.strokeStyle = noir;
      ctx.lineWidth = 7;
      ctx.strokeText(texte, tx, ty);
      ctx.fillStyle = "#fff";
      ctx.fillText(texte, tx, ty);
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, 7);
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.fill();
    });
  }
  function dessiner(t) {
    demande = 0;
    const k = cam.k;
    let encore = false;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, L, H);
    ctx.globalAlpha = 1;
    ctx.drawImage(fond, 0, 0, L, H);
    for (const g of graines) {
      const q = fixe ? 1 : Math.min(1, Math.max(0, (t - t0 - g.r) / DUREE));
      g.v = g.de + (g.a - g.de) * doux(q);
      if (q < 1) encore = true;
      const bond = fixe || g.a <= g.de ? 0 : Math.sin(Math.PI * q) * 0.16;
      ctx.globalAlpha = 1 - g.v * 0.9;
      disque(terne, [g.x, g.y], PAS * k * 0.25);
      if (g.v > 0.01) {
        ctx.globalAlpha = g.v;
        disque(vif, [g.x, g.y], PAS * k * (0.25 + 0.16 * g.v + bond));
      }
    }
    const p = fixe ? 1 : Math.min(1, Math.max(0, (t - t0) / 900));
    if (p < 1) encore = true;
    ctx.globalAlpha = doux(p);
    /* Province plus petite que la trame (N'Djaména) : un disque la remplace. */
    if (!vue.partout)
      NOMS.forEach(n => !semees.has(n) && vue.force(n) > 0 && disque(vif, centre(n), 15 * Math.min(1, 1.4 * k)));
    vue.ronds.forEach(n => {
      const c = centre(n),
        r = 11 * k + 3;
      ctx.fillStyle = noir;
      ctx.beginPath();
      ctx.arc(cam.x + c[0] * k, cam.y + c[1] * k, r + 4, 0, 7);
      ctx.fill();
      disque(vif, c, r);
    });
    ecrireNoms();
    ctx.globalAlpha = 1;
    if (encore) demande = requestAnimationFrame(dessiner);
  }

  function montrer({ force, de, noms = [], ronds = [], partout = false }) {
    vue = {
      force,
      partout,
      ronds,
      noms: noms.map(n => (Array.isArray(n) ? n : [n, n])).sort((a, b) => centre(a[0])[1] - centre(b[0])[1])
    };
    t0 = performance.now();
    graines.forEach(g => {
      g.de = g.v;
      g.a = force(NOMS[g.p]);
      g.r = Math.hypot(g.x - de[0], g.y - de[1]) * RETARD;
    });
    if (!demande && montree()) demande = requestAnimationFrame(dessiner);
  }
  const oeil = new ResizeObserver(() => {
    if (mesurer()) pret();
  });
  oeil.observe(scene);
  return {
    montrer,
    /** Province sous un point de l'écran, ou null. */
    province(clientX, clientY) {
      const r = toile.getBoundingClientRect(),
        i = formes.findIndex(f =>
          ctx.isPointInPath(f, (clientX - r.left - cam.x) / cam.k, (clientY - r.top - cam.y) / cam.k)
        );
      return i < 0 ? null : NOMS[i];
    },
    arreter() {
      oeil.disconnect();
      cancelAnimationFrame(demande);
    }
  };
}
